/* host.js — the compiler's host in JavaScript, one file for the page
   (ide/index.html) and for node (ide/test-shim.mjs), so what the test runs is
   what the page runs.

   `Host` runs the compiler in workers over ide/wheel-worker.js. `run` starts a
   fresh instance and runs it to its end. `build` turns a program into a module
   the engine can start: the compiler writes text, its own assembler writes
   bytes, and the engine checks them. `sealed` has the compiler build itself.
   `session` keeps one compiler running.

   A session is one instance running `mentl session` for the page's life
   (src/session.mn). It holds the program that the last command named, judged
   once, and answers every command from it as a fresh compiler would, refusals
   included. An edit judges again only what it changed. A request is a command's
   words and the files that changed since the last request. The answer is what
   the command printed and what it said beside that, whose last line gives the
   exit code.

   The session's worker waits inside the compiler's own read between requests,
   so it can neither receive nor send a message then. The two sides meet in a
   SharedArrayBuffer (laid out in ide/wheel-worker.js), and this side waits on
   it with Atomics.waitAsync, since a page's main thread may never block. */
(function (root, make) {
  if (typeof module === "object" && module.exports) module.exports = make();
  else root.MentlHost = make();
})(typeof self !== "undefined" ? self : globalThis, function () {
  "use strict";
  const CH_WORDS = 8, CH_DATA = 4 * CH_WORDS;
  const REQ_BYTES = 4 << 20, REP_BYTES = 16 << 20;
  // the last line of an answer, which is the session's own: the command's exit
  // code, what the answer left in memory, and what was judged again before it
  const EXIT = /^session: exit (\d+), (\d+) bytes kept(?:, (\d+) declaration\(s\) in \d+ module\(s\) judged again)?\n$/;
  const lastLine = (t) => t.slice(t.lastIndexOf("\n", t.length - 2) + 1);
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
    // vfs: the files that stand whatever program is asked about, the library's.
    constructor({ spawn, module, vfs, memPages, openMs, callMs }) {
      this.spawn = spawn; this.module = module; this.memPages = memPages || 16384;
      this.openMs = openMs || 120000; this.callMs = callMs || 60000;
      this.vfs = Object.assign({}, vfs || {});   // every file the compiler can read
      this.own = [];                             // those among them that are the program's
      this.unsent = {};                          // what the compiler has not been sent
      this.worker = null; this.opened = null; this.died = null;
      this.chain = Promise.resolve();            // the one ask in flight; the next waits behind it
    }

    // Start the compiler over the files as they stand.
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
      this.worker.post({ role: "session", module: this.module, memPages: this.memPages, vfs: Object.assign({}, this.vfs), channel: this.channel });
      this.unsent = {};
      const r = await this.reply(this.openMs);
      if (r && r.state === 1) { this.opened = { ms: now() - t0, memoryBytes: r.memoryBytes }; return null; }
      this.close();
      return this.died || (r ? r.trapped || r.err || `it ended with exit code ${r.exit}` : "it did not start in time");
    }

    async reply(ms) {
      if (!(await moved(this.ctl, 2, this.replies, ms))) return null;
      this.replies = Atomics.load(this.ctl, 2);
      return JSON.parse(td.decode(this.rep.slice(0, Atomics.load(this.ctl, 3))));
    }

    // One command, its words as the command line takes them (["mentl", ...]),
    // over `files`, the program's own files as they stand, each a text or its
    // bytes. One that is no longer among them leaves the compiler's folder.
    // Without `files` the folder stays as it is. The answer is a run's: `exit`,
    // `out`, `err`, `written` and, where the compiler could not answer,
    // `trapped`, with `ms`, how long it took, and `judged`, how many
    // declarations were judged again before it.
    //
    // ONE ASK IN FLIGHT. The channel is one request slot and one reply slot
    // with a counter and no id, so two asks in flight read one answer and
    // leave the other's for whoever asks next, and every later answer is the
    // one before it. A call waits behind the one before it, whatever that one
    // answered.
    call(argv, files) {
      const run = () => this.ask(argv, files);
      const p = this.chain.then(run, run);
      this.chain = p.then(() => undefined, () => undefined);
      return p;
    }

    async ask(argv, files) {
      // a file is news to the compiler only where its bytes differ from those it holds
      if (files) {
        for (const p of this.own) if (!(p in files)) { delete this.vfs[p]; this.unsent[p] = null; }
        this.own = Object.keys(files);
        for (const [p, v] of Object.entries(files)) if (!sameBytes(this.vfs[p], asBytes(v))) { this.vfs[p] = asBytes(v); this.unsent[p] = asText(v); }
      }
      const t0 = now(), stopped = (why) => ({ exit: 1, out: "", err: "", trapped: why, tasks: 0, written: {}, judged: 0, ms: now() - t0 });
      if (!this.worker) {
        const why = await this.open();
        if (why) return stopped(`the compiler did not start: ${why}`);
      }
      const body = te.encode(JSON.stringify({ line: argv.slice(1).join("\t"), files: this.unsent }));
      if (body.length > this.req.length) return stopped(`the text is too long for the compiler to be handed it here (${body.length} bytes)`);
      this.unsent = {};
      this.req.set(body);
      Atomics.store(this.ctl, 1, body.length);
      Atomics.add(this.ctl, 0, 1);
      Atomics.notify(this.ctl, 0);
      const r = await this.reply(this.callMs);
      if (!r || r.state !== 1) {
        // the compiler hung or ended: it is closed, this answer says why, and
        // the next question starts another over the same files
        this.close();
        return Object.assign(stopped(!r ? "the compiler did not answer in time" : r.trapped || `the compiler ended with exit code ${r.exit}`), r ? { err: r.err } : {});
      }
      const written = Object.fromEntries(Object.entries(r.written).map(([p, text]) => [p, te.encode(text)]));
      Object.assign(this.vfs, written);
      const end = lastLine(r.err), last = EXIT.exec(end);
      return { exit: last ? Number(last[1]) : 1, out: r.out, err: last ? r.err.slice(0, -end.length) : r.err, trapped: null, tasks: 0, written,
               kept: last ? Number(last[2]) : 0, judged: last ? Number(last[3] || 0) : 0, ms: now() - t0, memoryBytes: r.memoryBytes };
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

    session(vfs) { return new Session({ spawn: this.spawn, module: this.module, memPages: this.memPages, vfs }); }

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

  return { Host, Session, inBrowser, inNode };
});
