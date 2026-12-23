/* host.js — the compiler's host in JavaScript, one file for the page
   (ide/index.html) and for node (ide/test-shim.mjs), so what the test runs is
   what the page runs.

   `Host` runs the compiler in workers over ide/wheel-worker.js. `run` starts a
   fresh instance and runs it to its end. `build` turns a program into a module
   the engine can start: the compiler writes text, its own assembler writes
   bytes, and the engine checks them. `sealed` has the compiler build itself.
   `session` keeps one compiler running.

   A session is one instance running `mentl session` for the page's life. It
   judges the program once, and each answer after that reads the graph it
   holds; an edit judges again only what it changed (src/mcp.mn,
   session_current). A request is a verb's words and the files that changed
   since the last request, and the answer is what the verb printed. The session
   says a verb only when it can say it whole (src/main.mn, session_whole). For
   any other verb, and for every refusal, it answers the MISS word, and the
   request runs in a fresh instance, whose reply carries stderr and the exit
   code.

   The session's worker waits inside the compiler's own read between requests,
   so it can neither receive nor send a message then. The two sides meet in a
   SharedArrayBuffer (laid out in ide/wheel-worker.js), and this side waits on
   it with Atomics.waitAsync, since a page's main thread may never block.

   Every answer says how long it took (`ms`) and whether the session gave it
   (`resident`). */
(function (root, make) {
  if (typeof module === "object" && module.exports) module.exports = make();
  else root.MentlHost = make();
})(typeof self !== "undefined" ? self : globalThis, function () {
  "use strict";
  const CH_WORDS = 8, CH_DATA = 4 * CH_WORDS;
  const REQ_BYTES = 4 << 20, REP_BYTES = 16 << 20;
  const MISS = "MENTL-SESSION-MISS";
  const td = new TextDecoder(), te = new TextEncoder();
  const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
  const asText = (v) => (typeof v === "string" ? v : td.decode(v));
  const asBytes = (v) => (typeof v === "string" ? te.encode(v) : v);
  const sameBytes = (a, b) => {
    if (!a || !b || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  };

  // Wait until word `i` moves off `seen`, up to `ms`. waitAsync where the host
  // has it (node, Chrome); a 1 ms poll where it does not.
  async function moved(ctl, i, seen, ms) {
    const deadline = now() + ms;
    while (Atomics.load(ctl, i) === seen) {
      const left = deadline - now();
      if (left <= 0) return false;
      if (Atomics.waitAsync) {
        const w = Atomics.waitAsync(ctl, i, seen, left);
        if (w.async) await w.value;
      } else {
        await new Promise((r) => setTimeout(r, 1));
      }
    }
    return true;
  }

  class Session {
    // spawn() -> a fresh worker, as `inBrowser` and `inNode` below make one.
    // runCold({argv, vfs}) -> the `run` role's reply, for MISS and refusals.
    // entry: the file the session is opened on, as `mentl session FILE` names
    // it; every module of that file's link answers from the session's graph.
    constructor({ spawn, module, vfs, runCold, memPages, openMs, callMs, entry }) {
      this.spawn = spawn; this.module = module; this.runCold = runCold; this.entry = entry || null;
      this.memPages = memPages || 16384;
      this.openMs = openMs || 120000; this.callMs = callMs || 60000;
      this.vfs = Object.assign({}, vfs || {});   // the tree as the host knows it
      this.unsent = {};                          // files the session has not seen
      this.worker = null; this.opened = null; this.died = null; this.unavailable = null;
      this.chain = Promise.resolve();            // the one ask in flight; the next waits behind it
    }

    // Open the session over the tree as it stands: one derivation, timed.
    async open() {
      this.channel = new SharedArrayBuffer(CH_DATA + REQ_BYTES + REP_BYTES);
      this.ctl = new Int32Array(this.channel, 0, CH_WORDS);
      this.ctl[5] = REQ_BYTES; this.ctl[6] = REP_BYTES;
      this.req = new Uint8Array(this.channel, CH_DATA, REQ_BYTES);
      this.rep = new Uint8Array(this.channel, CH_DATA + REQ_BYTES, REP_BYTES);
      this.replies = 0;
      this.died = null;
      const t0 = now();
      this.worker = this.spawn();
      this.worker.onError((e) => { this.died = String((e && e.message) || e); });
      // the session starts over the host's whole tree, so nothing is unsent
      this.worker.post({ role: "session", module: this.module, memPages: this.memPages,
                         vfs: Object.assign({}, this.vfs), channel: this.channel, entry: this.entry });
      this.unsent = {};
      const r = await this.reply(this.openMs);
      if (!r || r.state !== 1) {
        this.close();
        return { ok: false, ms: now() - t0, why: this.died || (r ? (r.trapped || r.err || `the session ended (exit ${r.exit})`) : "no answer before the open timed out") };
      }
      this.opened = { ms: now() - t0, err: r.err, memoryBytes: r.memoryBytes };
      return { ok: true, ms: this.opened.ms, err: r.err, memoryBytes: r.memoryBytes };
    }

    async reply(ms) {
      if (!(await moved(this.ctl, 2, this.replies, ms))) return null;
      this.replies = Atomics.load(this.ctl, 2);
      return JSON.parse(td.decode(this.rep.slice(0, Atomics.load(this.ctl, 3))));
    }

    // Ask the session: argv as the CLI spells it (["mentl", ...]), plus the
    // files that changed. Resolves to the `run` role's reply shape with `ms`,
    // `resident` and, when the session could not answer, `why`.
    //
    // ONE ASK IN FLIGHT. The channel is one request slot and one reply slot
    // with a counter and no id, so two asks in flight read one answer and
    // leave the other's for whoever asks next — every later answer is the
    // previous ask's. Measured 2026-10-13 on the page: the formatter's idle
    // timer asked beside a projection, and from then on the module read
    // (`space FILE:0`) received the caret's View (no canvas), the gate read
    // tokens=0, and on another run a smaller program's canvas (26 tokens)
    // stood for the fixture's (115). A call waits behind the one before it,
    // whatever that one answered.
    call(argv, delta) {
      const run = () => this.ask(argv, delta);
      const p = this.chain.then(run, run);
      this.chain = p.then(() => undefined, () => undefined);
      return p;
    }

    async ask(argv, delta) {
      // a file is news to the session only when its bytes differ from the
      // tree the session already holds; an unchanged one rides no request
      for (const [p, v] of Object.entries(delta || {})) {
        const b = asBytes(v);
        if (!sameBytes(this.vfs[p], b)) { this.vfs[p] = b; this.unsent[p] = asText(v); }
      }
      const t0 = now();
      if (this.unavailable) return this.cold(argv, t0, this.unavailable);
      if (!this.worker) {
        const o = await this.open();
        // a module that cannot serve a session (one older than the stdin
        // transport) refuses the same way every time: say so once, then
        // answer cold without paying the attempt on every call
        if (!o.ok) { this.unavailable = "the session did not open: " + o.why; return this.cold(argv, t0, this.unavailable); }
      }
      const body = te.encode(JSON.stringify({ line: argv.slice(1).join("\t"), delta: this.unsent }));
      if (body.length > this.req.length) return this.cold(argv, t0, `the request (${body.length} bytes) exceeds the channel`);
      this.unsent = {};
      this.req.set(body);
      Atomics.store(this.ctl, 1, body.length);
      Atomics.add(this.ctl, 0, 1);
      Atomics.notify(this.ctl, 0);
      const r = await this.reply(this.callMs);
      if (!r || r.state !== 1) {
        // a session that hangs or ends mid-answer is closed loudly; this call
        // answers cold and the next one opens a fresh session
        const why = !r ? "the session did not answer in time" : (r.trapped || `the session ended (exit ${r.exit})`);
        this.close();
        return this.cold(argv, t0, why);
      }
      // what the session wrote is already in its tree; the host's follows
      for (const [p, text] of Object.entries(r.written || {})) this.vfs[p] = te.encode(text);
      if (r.out.startsWith(MISS)) return this.cold(argv, t0, null);
      const written = Object.fromEntries(Object.entries(r.written || {}).map(([p, text]) => [p, te.encode(text)]));
      return { exit: 0, out: r.out, err: r.err, trapped: null, tasks: 0, written,
               ms: now() - t0, resident: true, memoryBytes: r.memoryBytes };
    }

    async cold(argv, t0, why) {
      const r = await this.runCold({ argv, vfs: Object.assign({}, this.vfs) });
      // a cold write is news to the session: it rides the next request
      for (const [p, v] of Object.entries(r.written || {})) { this.vfs[p] = v; this.unsent[p] = asText(v); }
      return Object.assign({}, r, { ms: now() - t0, resident: false, why });
    }

    close() {
      if (this.worker) this.worker.terminate();
      this.worker = null;
    }
  }
  // A worker over ide/wheel-worker.js, as each side starts one.
  const inBrowser = (url) => () => {
    const w = new Worker(url);
    return { post: (m) => w.postMessage(m), terminate: () => w.terminate(),
             onMessage: (fn) => { w.onmessage = (e) => fn(e.data); }, onError: (fn) => { w.onerror = (e) => fn(e.message || e); } };
  };
  const inNode = (Thread, path) => () => {
    const w = new Thread(path);
    return { post: (m) => w.postMessage(m), terminate: () => w.terminate(),
             onMessage: (fn) => w.on("message", fn), onError: (fn) => w.on("error", fn) };
  };

  // What a run that did not do its work says: the trap, its stderr, or its exit code.
  const reason = (r) => ((r && (r.trapped || r.err || `exit ${r.exit}`)) || "no result").trim();
  const isModule = (b) => !!b && b.length > 8 && b[0] === 0 && b[1] === 97 && b[2] === 115 && b[3] === 109;

  class Host {
    // `module` is the compiler, already compiled by the engine.
    constructor({ spawn, module, memPages }) { this.spawn = spawn; this.module = module; this.memPages = memPages; }

    // One fresh instance run to its end, for at most `ms` milliseconds. `req`
    // is the worker's `run` request: argv, stdin, vfs, and `module` and `start`
    // where it is not the compiler's own `_start` that runs.
    run(req, ms = 120000) {
      return new Promise((done) => {
        const w = this.spawn();
        const end = (r) => { clearTimeout(t); w.terminate(); done(r); };
        const stopped = (why) => ({ exit: 1, out: "", err: "", trapped: why, tasks: 0, written: {} });
        const t = setTimeout(() => end(stopped(`it was stopped after ${ms / 1000} seconds`)), ms);
        w.onMessage((m) => { if (m.k === "result") end(m); });
        w.onError((e) => end(stopped(String((e && e.message) || e))));
        w.post(Object.assign({ role: "run", module: this.module, memPages: this.memPages }, req));
      });
    }

    session(vfs, entry) {
      return new Session({ spawn: this.spawn, module: this.module, memPages: this.memPages, vfs, entry, runCold: (req) => this.run(req) });
    }

    // A module built from the text that `compile` answers. It throws the
    // compiler's own words where nothing was built.
    async build(compile, said = () => {}) {
      const t0 = now();
      said("compiling the program…");
      const c = await compile();
      if (c.exit !== 0 || c.trapped) throw new Error(reason(c));
      const t1 = now();
      said("assembling it…");
      const a = await this.run({ argv: ["mentl", "asm"], stdin: te.encode(c.out), binary: true });
      if (a.exit !== 0 || a.trapped || !isModule(a.outBytes)) throw new Error(reason(a));
      const module = await WebAssembly.compile(a.outBytes);
      return { bytes: a.outBytes, module, said: (c.err || "").trim(), ms: { compile: t1 - t0, assemble: now() - t1 } };
    }

    // The compiler built by itself on this engine, from the source in `vfs`:
    // whether the result equals `own`, the bytes of the compiler that built it.
    // Where it differs, the new compiler builds itself once more, since a change
    // in what the compiler writes shows one generation late.
    async sealed(entry, vfs, own, said = () => {}) {
      const by = (module) => this.build(() => this.run({ module, argv: ["mentl", "compile", entry], vfs }, 240000), said);
      const first = await by(this.module);
      if (sameBytes(first.bytes, own)) return { sealed: true, generations: 1, bytes: first.bytes };
      const second = await by(first.module);
      return { sealed: sameBytes(second.bytes, first.bytes), generations: 2, bytes: second.bytes };
    }
  }

  return { Host, Session, MISS, inBrowser, inNode };
});
