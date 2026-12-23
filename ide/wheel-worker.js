/* wheel-worker.js — the wheel's execution host in the browser: a WASI
   preview1 shim around one instance per worker. The terminal's host is a
   stock engine (wasmtime, tools/wt-env.sh); this file is the page's, and
   the two satisfy the same imports.

   The pinned boot imports WASI preview1 and nothing else, and DEFINES its
   own memory (a 32-page minimum, grown on demand by its own allocator) —
   since 2026-10-05, when the exec seam left the wheel and the memory's
   ownership became one proof: a module imports the shared image
   (env.memory) exactly when it spawns, beside wasi.thread-spawn, which the
   boot has not since the judgment stopped spawning (judge once, pin
   7c9dc538). Two substrate facts force this file's shape:

     - memory.atomic.wait32 (a task join, the session's own wait) is
       FORBIDDEN on the browser main thread, so ALL wheel execution lives in
       workers — the page never instantiates the module;
     - wasi.thread-spawn needs a real host thread, so for a module that
       spawns the shim serves each task on a pooled worker. Each task
       instantiates a FRESH instance over the run's shared memory (the
       instance-per-thread convention wasmtime follows; re-writing the
       module's constant data segments over the live image is idempotent —
       identical bytes, the same re-instantiation wasmtime performs per
       spawned thread) and calls the module's own wasi_thread_start(tid, arg).

   One script, two hosts — browser Worker and node worker_threads — so the
   page and the headless gate (ide/test-shim.mjs) drive the SAME execution
   host and cannot drift. Three roles:

     {role:"run", module, memPages?, start?, argv, stdin?, vfs?, binary?}
       (a reply carries `written`: the vfs files the wheel wrote — the
       accept's projection of the module back to its text; `binary` carries
       stdout as `outBytes`, never through a text decoder; `start` names
       the export to call where it is not `_start`: a module built to try the
       answers to a `??` has one export for each)
        -> creates the shared memory, instantiates, calls the start, drains the
           task fan, posts {k:"result", exit, out, err, trapped, tasks}
     {role:"session", module, memPages?, vfs, channel, entry?}
        -> ONE instance running `mentl session` for the session's life, its
           stdin and its answers riding the channel (below)
     {role:"arm", module, memory, tids, q, vfs?}
        -> a pool worker: serves tasks off the run's queue, each through
           wasi_thread_start, posting {k:"task-done", out, err} per task

   Synchronization is the WASM side's own: the task record's completion
   word joined by the wheel's atomic wait. The task-done message only
   carries the worker's captured stdio back; a crashed task never stamps
   its completion word, so the root's join hangs and the CLIENT's run
   timeout reports it loudly — never a fabricated result. */
"use strict";

const NODE = typeof self === "undefined";
const HOST = NODE
  ? (() => {
      const { parentPort, Worker } = require("node:worker_threads");
      return {
        listen(fn) { parentPort.on("message", fn); },
        post(m, transfer) { parentPort.postMessage(m, transfer); },
        spawn() {
          const w = new Worker(__filename);
          return {
            post: (m) => w.postMessage(m),
            listen: (fn) => { w.removeAllListeners("message"); w.on("message", fn); },
            onError: (fn) => { w.removeAllListeners("error"); w.on("error", fn); },
            kill: () => w.terminate(),
          };
        },
        close() { parentPort.removeAllListeners(); parentPort.close(); },
      };
    })()
  : {
      listen(fn) { self.onmessage = (e) => fn(e.data); },
      post(m, transfer) { self.postMessage(m, transfer); },
      spawn() {
        const w = new Worker(self.location.href);
        return {
          post: (m) => w.postMessage(m),
          listen: (fn) => { w.onmessage = (e) => fn(e.data); },
          onError: (fn) => { w.onerror = (e) => fn(e); },
          kill: () => w.terminate(),
        };
      },
      close() { self.close(); },
    };

let DEBUG = false;
const DBG = (m) => { if (DEBUG) console.log("WHEELW " + m); };

const td = new TextDecoder(), te = new TextEncoder();
const cat = (cs) => { const n = cs.reduce((a, c) => a + c.length, 0); const b = new Uint8Array(n); let o = 0; for (const c of cs) { b.set(c, o); o += c.length; } return b; };

/* ── the one WASI shim — the page's two former shims unified ───────────────
   argv [] is compile-stdin (argc 0 -> the wheel's stdin fork); a vfs
   preopens fd 3 as "." (the address transport's --dir). TextDecoder refuses
   SharedArrayBuffer-backed views, so every read COPIES (.slice) before
   decoding — the one shared-memory tax; writes (TypedArray.set into a
   shared view) are allowed. */
function makeShim({ mem, argv, stdin, vfs, spawnFn, pull }) {
  // `mem` is a holder: a module that DEFINES its memory (every module that
  // does not spawn, the boot included) hands it over after instantiation
  // through its "memory" export; a spawning module imports the memory the
  // host made, so the holder is filled before. Every view reads it live.
  const dv = () => new DataView(mem.memory.buffer), u8 = () => new Uint8Array(mem.memory.buffer);
  let out = [], err = [];
  let written = new Set();   // vfs files this instance wrote (the accept's projection)
  // stdin is a byte array served from srcPos; `pull`, when the host owns the
  // session's input, is asked for the NEXT bytes the moment the wheel reads
  // past the end of these (null = EOF) — the resident session's frame.
  let src = stdin, srcPos = 0;
  // The descriptor table: fd 3 is the tree's root, the one preopen, held in
  // the table like every handle so each fd_* op reads it the same way; 0, 1
  // and 2 are the streams.
  const fds = new Map(); let nextFd = 8;
  if (vfs) fds.set(3, { name: ".", pos: 0, dir: 1, preopen: 1 });
  const args = (argv || []).map((s) => te.encode(s + "\0"));
  const argTotal = args.reduce((a, b) => a + b.length, 0);
  const readStr = (p, l) => td.decode(u8().slice(p, p + l));
  const norm = (p) => p.replace(/^\.\//, "").replace(/^\//, "");
  // A path as the tree keys it: relative to the directory handle it was
  // opened under (the root's name is "."), and a directory exists exactly
  // when some file lies under it — the vfs holds files, never directories.
  const under = (dirfd, rel) => { const h = fds.get(dirfd); const base = !h || h.name === "." ? "" : h.name + "/"; return norm(base + norm(rel)); };
  const isDir = (nm) => nm === "" || nm === "." || Object.keys(vfs).some((k) => k.startsWith(nm + "/"));
  const stat = (ptr, ft, sz) => { const v = dv(); for (let i = 0; i < 64; i += 8) v.setBigUint64(ptr + i, 0n, true);
    v.setUint8(ptr + 16, ft); v.setBigUint64(ptr + 24, 1n, true); v.setBigUint64(ptr + 32, BigInt(sz), true); };
  const P = {
    proc_exit(code) { const e = new Error("exit"); e.exitCode = code; throw e; },
    args_sizes_get(a, b) { dv().setUint32(a, args.length, true); dv().setUint32(b, argTotal, true); return 0; },
    args_get(ap, bp) { let p = bp; args.forEach((a, i) => { dv().setUint32(ap + 4 * i, p, true); u8().set(a, p); p += a.length; }); return 0; },
    fd_write(fd, io, n, o) { const v = dv(); let t = 0;
      const h = fds.get(fd);
      if (fd !== 1 && fd !== 2 && (!h || h.dir)) return 8;   // EBADF: no stream and no open file
      for (let i = 0; i < n; i++) { const p = v.getUint32(io + 8 * i, true), l = v.getUint32(io + 8 * i + 4, true), b = u8().slice(p, p + l);
        if (h && !h.dir) {
          // a FILE the wheel writes — `fs_write_file` after `mentl accept`
          // projects the accepted graph back to the module's text. The vfs
          // entry IS the file: splice the bytes in at the fd's position and
          // remember the name, so the reply can hand the page what changed.
          const d = vfs[h.name], nd = new Uint8Array(Math.max(d.length, h.pos + b.length));
          nd.set(d); nd.set(b, h.pos); vfs[h.name] = nd; h.pos += b.length; written.add(h.name);
        } else { (fd === 2 ? err : out).push(b); }
        t += l; }
      v.setUint32(o, t, true); return 0; },
    fd_read(fd, io, n, o) { const v = dv();
      if (fd === 0) {
        if ((!src || srcPos >= src.length) && pull) { src = pull(); srcPos = 0; }
        if (!src) { v.setUint32(o, 0, true); return 0; }
        let t = 0;
        for (let i = 0; i < n && srcPos < src.length; i++) { const p = v.getUint32(io + 8 * i, true), l = v.getUint32(io + 8 * i + 4, true);
          const k = Math.min(l, src.length - srcPos); u8().set(src.subarray(srcPos, srcPos + k), p); srcPos += k; t += k; }
        v.setUint32(o, t, true); return 0;
      }
      const h = fds.get(fd); if (!h || h.dir) return 8; const d = vfs[h.name]; let t = 0;
      for (let i = 0; i < n && h.pos < d.length; i++) { const p = v.getUint32(io + 8 * i, true), l = v.getUint32(io + 8 * i + 4, true);
        const k = Math.min(l, d.length - h.pos); u8().set(d.subarray(h.pos, h.pos + k), p); h.pos += k; t += k; }
      v.setUint32(o, t, true); return 0; },
    fd_close(fd) { fds.delete(fd); return 0; },
    fd_seek(fd, off, w, o) { const h = fds.get(fd); if (!h || h.dir) return 8;
      h.pos = w === 0 ? Number(off) : w === 1 ? h.pos + Number(off) : vfs[h.name].length + Number(off);
      dv().setBigUint64(o, BigInt(h.pos), true); return 0; },
    fd_prestat_get(fd, p) { const h = fds.get(fd); if (h && h.preopen) { dv().setUint8(p, 0); dv().setUint32(p + 4, 1, true); return 0; } return 8; },
    fd_prestat_dir_name(fd, p) { const h = fds.get(fd); if (h && h.preopen) { u8()[p] = 46; return 0; } return 8; },   // "."
    // WASI oflags: CREAT = 1, DIRECTORY = 2, EXCL = 4, TRUNC = 8 — the wheel's
    // fs_write_file opens with CREAT|TRUNC (0x9). A directory opens as a
    // handle readdir can list (a create or truncate of one is EISDIR); a
    // create births a file's entry and a truncate empties it.
    path_open(b, df, pp, pl, of, rb, ri, ff, o) { if (!vfs) return 44; const base = fds.get(b); if (!base || !base.dir) return 8;
      const nm = under(b, readStr(pp, pl));
      if (!(nm in vfs) && isDir(nm)) { if (of & 9) return 31; const fd = nextFd++; fds.set(fd, { name: nm === "" ? "." : nm, pos: 0, dir: 1 }); dv().setUint32(o, fd, true); return 0; }
      if (of & 2) return nm in vfs ? 54 : 44;   // ENOTDIR / ENOENT: a directory was asked for
      if (!(nm in vfs)) { if (!(of & 1)) return 44; vfs[nm] = new Uint8Array(0); }
      if (of & 8) vfs[nm] = new Uint8Array(0);
      const fd = nextFd++; fds.set(fd, { name: nm, pos: 0 }); dv().setUint32(o, fd, true); return 0; },
    path_filestat_get(fd, fl, pp, pl, s) { if (!vfs) return 44; const nm = under(fd, readStr(pp, pl));
      if (nm in vfs) { stat(s, 4, vfs[nm].length); return 0; } if (isDir(nm)) { stat(s, 3, 0); return 0; } return 44; },
    fd_filestat_get(fd, s) { const h = fds.get(fd); if (!h) return 8; stat(s, h.dir ? 3 : 4, h.dir ? 0 : vfs[h.name].length); return 0; },
    // the streams are host buffers, neither a terminal nor a file: filetype
    // unknown (0), so the wheel's terminal test (fd_is_tty, lib/io.mn)
    // reads a pipe: it compiles what stdin holds and draws no live line
    fd_fdstat_get(fd, p) { const h = fds.get(fd); if (h) { dv().setUint8(p, h.dir ? 3 : 4); return 0; } if (fd >= 0 && fd <= 2) { dv().setUint8(p, 0); return 0; } return 8; },
    // A directory read over the vfs keys: the children of the handle's
    // directory, each a preview1 dirent ([d_next u64][d_ino u64][d_namlen
    // u32][d_type u8, 3 pad] + the name), the cookie the next index; a
    // buffer the entries overflow is filled to its length, as the ABI says.
    // It answered success with `bufused` never written until L-C — a lying
    // stub the session never needed, since imports resolve by path_open.
    fd_readdir(fd, buf, len, cookie, used) {
      if (!vfs) return 8;
      const h = fds.get(fd);
      if (!h) return 8;
      if (!h.dir) return 54;
      const prefix = h.name === "." ? "" : h.name.replace(/\/?$/, "/");
      const kids = new Map();
      for (const k of Object.keys(vfs)) {
        if (!k.startsWith(prefix)) continue;
        const rest = k.slice(prefix.length), i = rest.indexOf("/"), nm = i < 0 ? rest : rest.slice(0, i);
        if (nm && !kids.has(nm)) kids.set(nm, i < 0 ? 4 : 3);
      }
      const names = [...kids.keys()].sort(), parts = [];
      for (let i = Number(cookie); i < names.length; i++) {
        const nb = te.encode(names[i]), e = new Uint8Array(24 + nb.length), ev = new DataView(e.buffer);
        ev.setBigUint64(0, BigInt(i + 1), true); ev.setBigUint64(8, BigInt(i + 1), true);
        ev.setUint32(16, nb.length, true); ev.setUint8(20, kids.get(names[i])); e.set(nb, 24);
        parts.push(e);
      }
      const all = cat(parts), n = Math.min(all.length, len);
      u8().set(all.subarray(0, n), buf); dv().setUint32(used, n, true); return 0; },
    environ_sizes_get(a, b) { dv().setUint32(a, 0, true); dv().setUint32(b, 0, true); return 0; },
    environ_get() { return 0; },
    path_create_directory() { return 44; }, path_unlink_file() { return 44; }, path_rename() { return 44; },
  };
  // an op the page does not implement answers ENOSYS (52); the clock and
  // randomness are two, and no program Mentl compiles asks for them yet
  const proxy = new Proxy(P, { get(t, k) { return k in t ? t[k] : () => 52; } });
  const writtenFiles = () => Object.fromEntries([...written].map((n) => [n, vfs[n]]));
  // What the instance said and wrote since the last take — one session
  // answer's stdout, stderr and files — and the slate cleared for the next.
  const take = () => {
    const t = { out: cat(out), err: cat(err), written: writtenFiles() };
    out = []; err = []; written = new Set();
    return t;
  };
  // The imports are preview1, the thread-spawn a spawning module asks for,
  // and the shared memory a spawning module imports; a module that defines
  // its own memory ignores the `env` entry (WebAssembly links by import, so an
  // unasked-for import is not an error). A program the page compiled runs here
  // as the compiler does.
  const imports = { wasi_snapshot_preview1: proxy, wasi: { "thread-spawn": spawnFn } };
  if (mem.memory) imports.env = { memory: mem.memory };
  return { imports,
           get out() { return out; }, get err() { return err; }, writtenFiles, take };
}

/* ── the pre-armed task pool over a shared-memory queue ────────────────────
   TWO HAZARDS THIS SHAPE EXISTS FOR, both measured 2026-07-29 against node
   (which has neither — the identical blob ran 252 tasks there while Chrome
   hung 90s):
     1. Chrome cannot finish LOADING a nested worker's script while its
        parent worker thread is blocked — so the pool is spawned and
        ARM-handshaked (module + memory + vfs delivered) BEFORE _start can
        ever block.
     2. Chrome flushes a worker's OUTGOING postMessages only when the
        sender yields its event loop — and thread-spawn fires mid-wasm,
        after which the root blocks in the join without ever yielding, so
        a postMessage dispatch never leaves the sender (probed: 16 spawns
        logged, zero task starts, pool provably loaded). The dispatch
        channel is therefore SHARED MEMORY: thread-spawn writes (tid, arg)
        into a SharedArrayBuffer ring and bumps a doorbell with
        Atomics.notify — no event loop anywhere on the path. Emscripten's
        pthread pool converged on the same shape for the same reasons.

   Pool workers consume via Atomics.waitAsync, staying event-loop-live, so
   their task-done stdio messages flush; where waitAsync is missing the
   sync-wait fallback degrades only the stdio channel — the compile stays
   correct, because completion rides the wheel's OWN task-record protocol
   in wasm memory, never these messages. One queue serves the whole run:
   a nested fan (a task spawning tasks) qPushes into the same ring and any
   free pool worker picks it up. tid comes from the run-wide shared
   counter (the host allocates tids, the wasi-threads convention).

   Queue layout (Int32Array on one SAB): [0] doorbell · [1] tail · [2] head
   · cells at 8, CAP × 3 words [ready, tid, arg]. Producers claim a tail
   slot (Atomics.add), publish with ready=1 + notify; consumers claim head
   by CAS, await the publish, zero ready (+ notify the wrap-waiter). */
const POOL_N = 12;   // the judge window is 8; width covers it with slack
const Q_CAP = 1024, Q_CELLS = 8;
function qMake() {
  const q = new Int32Array(new SharedArrayBuffer(4 * (Q_CELLS + Q_CAP * 3)));
  return q;
}
function qPush(q, tid, arg) {
  const i = Atomics.add(q, 1, 1);
  const c = Q_CELLS + (i % Q_CAP) * 3;
  while (Atomics.load(q, c) !== 0) Atomics.wait(q, c, 1, 50);   // wrap: wait for the consumer to free the cell
  q[c + 1] = tid; q[c + 2] = arg;
  Atomics.store(q, c, 1); Atomics.notify(q, c, 1);
  Atomics.add(q, 0, 1); Atomics.notify(q, 0, 1);
}
async function qLoop(q, runTask) {
  const cellWait = async (idx, expect) => {
    if (Atomics.waitAsync) { const w = Atomics.waitAsync(q, idx, expect, 500); if (w.async) await w.value; }
    else Atomics.wait(q, idx, expect, 500);
  };
  for (;;) {
    const bell = Atomics.load(q, 0);
    const h = Atomics.load(q, 2), t = Atomics.load(q, 1);
    if (h < t && Atomics.compareExchange(q, 2, h, h + 1) === h) {
      const c = Q_CELLS + (h % Q_CAP) * 3;
      while (Atomics.load(q, c) !== 1) await cellWait(c, 0);    // await the producer's publish
      const tid = q[c + 1], arg = q[c + 2];
      Atomics.store(q, c, 0); Atomics.notify(q, c, 1);
      await runTask(tid, arg);
      continue;
    }
    await cellWait(0, bell);   // doorbell — the pre-read bell closes the missed-notify race
  }
}
function makePool(n, armMsg) {
  const workers = [], armed = [];
  let doneCount = 0; const io = [];
  for (let i = 0; i < n; i++) {
    const w = HOST.spawn();
    armed.push(new Promise((res) => {
      w.listen((m) => {
        if (m.k === "armed") { res(); return; }
        if (m.k === "task-done") { doneCount++; io.push({ out: m.out, err: m.err }); }
      });
      if (w.onError) w.onError((e) => { res(); io.push({ out: "", err: "pool worker error: " + ((e && e.message) || e) + "\n" }); });
    }));
    w.post(armMsg);
    workers.push(w);
  }
  return {
    ready: Promise.race([Promise.all(armed), new Promise((r) => setTimeout(r, 10000))]),
    stdio: () => ({ doneCount, io }),
    killAll() { for (const w of workers) w.kill(); },
  };
}
function makeFan(q, tids, pool) {
  let spawned = 0;
  const spawn = (arg) => {
    const tid = Atomics.add(tids, 0, 1);
    spawned++;
    qPush(q, tid, arg);
    return tid;
  };
  // io drain only — the wasm-side join already proved every task completed;
  // this collects the stdio messages queued while _start held the thread.
  const drain = async () => {
    const t0 = Date.now();
    while (pool.stdio().doneCount < spawned && Date.now() - t0 < 3000)
      await new Promise((r) => setTimeout(r, 20));
    pool.killAll();
    return { spawned, io: pool.stdio().io };
  };
  return { spawn, drain };
}

/* ── the resident session — ONE instance for the session's life (E2) ─────
   `mentl session` with no listener preopened serves on stdin: each line is a
   verb's argv, tab-joined, and the answer is written whole before the
   session reads its next line (src/mcp.mn session_line_loop). This role runs
   that instance and keeps it: the graph is derived once and every answer is
   a read of it, where the role it replaces re-instantiated the module over a
   zero-filled memory per call and re-derived the whole program each time.

   The worker blocks INSIDE fd_read(0) between requests, and a blocked worker
   can neither receive a postMessage nor flush one — so the channel is a
   SharedArrayBuffer, exactly as the task queue's is and for the same reason.
   THE READ IS THE FRAME: when the wheel asks for input past the current
   request's bytes, its answer is whole — the shim publishes what the
   instance said and wrote since the last request, then waits for the next.

   Channel (one SAB, shared with ide/host.js, the other side):
   Int32 words [0] requests written · [1] request bytes · [2] replies
   written · [3] reply bytes · [4] state (1 serving, 2 ended) · [5] request
   region size · [6] reply region size; the request region at byte
   CH_DATA, the reply region after it. Both carry JSON: a request
   {line, delta: {path: text}} or {close: true}; a reply {state, out, err,
   written: {path: text}, memoryBytes, exit?, trapped?}. */
const CH_WORDS = 8, CH_DATA = 4 * CH_WORDS;
function sessionServe({ module, mem, vfs, channel, entry }) {
  const ctl = new Int32Array(channel, 0, CH_WORDS);
  const reqBytes = new Uint8Array(channel, CH_DATA, ctl[5]);
  const repBytes = new Uint8Array(channel, CH_DATA + ctl[5], ctl[6]);
  let served = 0, shim = null;
  const asText = (files) => Object.fromEntries(Object.entries(files).map(([p, b]) => [p, td.decode(b.slice())]));
  const publish = (state, extra) => {
    const t = shim.take();
    let body = te.encode(JSON.stringify(Object.assign({ state, out: td.decode(t.out), err: td.decode(t.err),
      written: asText(t.written), memoryBytes: mem.memory.buffer.byteLength }, extra || {})));
    if (body.length > repBytes.length) {
      // loud, never truncated text dressed as an answer
      body = te.encode(JSON.stringify({ state, out: "", written: {}, memoryBytes: mem.memory.buffer.byteLength, overflow: true,
        err: `the answer (${body.length} bytes) exceeds the session channel's reply region (${repBytes.length} bytes)\n` }));
    }
    repBytes.set(body);
    Atomics.store(ctl, 3, body.length);
    Atomics.store(ctl, 4, state);
    Atomics.add(ctl, 2, 1);
    Atomics.notify(ctl, 2);
  };
  // the wheel asked for more input: its answer is whole
  const pull = () => {
    publish(1);
    while (Atomics.load(ctl, 0) === served) Atomics.wait(ctl, 0, served);
    served = Atomics.load(ctl, 0);
    const req = JSON.parse(td.decode(reqBytes.slice(0, Atomics.load(ctl, 1))));
    for (const [p, text] of Object.entries(req.delta || {})) vfs[p] = te.encode(text);
    return req.close ? null : te.encode(req.line + "\n");
  };
  shim = makeShim({ mem, argv: ["mentl", "session"].concat(entry ? [entry] : []), stdin: null, vfs, pull,
    // the judgment spawns nothing (judge once, pin 7c9dc538), and a module that
    // cannot spawn does not import thread-spawn; a spawn reaching here is
    // refused loudly by the wheel, never served by a pool nobody armed
    spawnFn: () => -1 });
  return WebAssembly.instantiate(module, shim.imports).then((inst) => {
    adopt(mem, inst);
    try { inst.exports._start(); publish(2, { exit: 0 }); }
    catch (e) {
      if (e && e.exitCode !== undefined) publish(2, { exit: e.exitCode });
      else publish(2, { exit: 1, trapped: String((e && e.message) || e) });
    }
  });
}

// Whether a module can spawn at all: the wasi-threads convention imports
// `wasi.thread-spawn`, and the boot has not since the judgment stopped
// spawning — so a run arms a pool only for a module that could use it,
// where it used to arm twelve nested workers for every run of every module.
const spawns = (module) => WebAssembly.Module.imports(module).some((i) => i.module === "wasi" && i.name === "thread-spawn");
// A module that spawns imports the shared memory the host makes (every
// instance reads one image); a module that does not defines its own and
// exports it. The ladder retries a smaller initial reservation on a host
// that refuses the larger one; a defined memory starts at the module's own
// minimum and grows on demand, so no reservation is made for it at all.
const importsMemory = (module) => WebAssembly.Module.imports(module).some((i) => i.module === "env" && i.name === "memory");
function makeMemory(module, memPages) {
  if (!importsMemory(module)) return { memory: null };
  let lastE = null;
  for (const p of [memPages || 16384, 8192]) {
    try { return { memory: new WebAssembly.Memory({ initial: p, maximum: 65536, shared: true }) }; }
    catch (e) { lastE = e; }
  }
  throw lastE;
}
// After instantiation the holder reads the module's own memory where the module defined it.
const adopt = (mem, inst) => { if (!mem.memory) mem.memory = inst.exports.memory; return mem; };

HOST.listen(async (msg) => {
  if (msg.role === "session") {
    const { module, memPages, vfs, channel, dbg, entry } = msg;
    DEBUG = !!dbg;
    let mem = null;
    try { mem = makeMemory(module, memPages); }
    catch (lastE) {
      // no memory, no instance: answer the open with the reason, on the channel
      const ctl = new Int32Array(channel, 0, CH_WORDS);
      const body = te.encode(JSON.stringify({ state: 2, exit: 1, out: "", written: {}, trapped: String((lastE && lastE.message) || lastE) }));
      new Uint8Array(channel, CH_DATA + ctl[5], ctl[6]).set(body);
      Atomics.store(ctl, 3, body.length); Atomics.store(ctl, 4, 2); Atomics.add(ctl, 2, 1); Atomics.notify(ctl, 2);
      return;
    }
    await sessionServe({ module, mem, vfs: Object.assign({}, vfs || {}), channel, entry });
  } else if (msg.role === "run") {
    const { module, memPages, argv, stdin, vfs, binary, start } = msg;
    DEBUG = !!msg.dbg;
    let mem = null, trapped = null, exit = 0, fan = null, shim = null;
    try {
      mem = makeMemory(module, memPages);
      const tids = new Int32Array(new SharedArrayBuffer(4));
      Atomics.store(tids, 0, 1);
      DBG("memory ok, arming pool");
      let q = null;
      if (spawns(module)) {
        q = qMake();
        const pool = makePool(POOL_N, { role: "arm", module, memory: mem.memory, tids, q, vfs: vfs || null, dbg: DEBUG });
        await pool.ready;   // every pool worker LOADED + ARMED before _start can block
        DBG("pool armed");
        fan = makeFan(q, tids, pool);
      }
      shim = makeShim({ mem, argv: argv || [], stdin: stdin || null, vfs: vfs || null,
                        spawnFn: fan ? ((a) => { const t = fan.spawn(a); DBG("spawn tid=" + t); return t; }) : (() => -1) });
      const inst = await WebAssembly.instantiate(module, shim.imports);
      adopt(mem, inst);
      DBG("instantiated, starting");
      try { inst.exports[start || "_start"](); }
      catch (e) { if (e && e.exitCode !== undefined) exit = e.exitCode; else trapped = String((e && e.message) || e); }
      DBG("_start done");
    } catch (e) { trapped = String((e && e.message) || e); }
    let tasks = 0, extraErr = "";
    if (fan) {
      const d = await fan.drain();
      tasks = d.spawned;
      for (const io of d.io) {
        if (io.err) extraErr += io.err;
        if (io.out) extraErr += "[task stdout] " + io.out;   // never interleaved into the wat stream
      }
    }
    // WAT is text, but `mentl asm` writes a binary module.  The host carries
    // that projection as bytes so a U+FFFD substitution can never turn a
    // valid module into a different one before WebAssembly instantiates it.
    const outBytes = shim ? cat(shim.out) : new Uint8Array(0);
    const out = binary ? "" : td.decode(outBytes);
    const err = (shim ? td.decode(cat(shim.err)) : "") + extraErr;
    const result = { k: "result", exit, out, err, trapped, tasks, written: shim ? shim.writtenFiles() : {} };
    if (binary) {
      result.outBytes = outBytes;
      HOST.post(result, [outBytes.buffer]);
    } else {
      HOST.post(result);
    }
  } else if (msg.role === "arm") {
    // a pool worker: hold the run's module/memory/queue, consume tasks
    // until the run's drain kills the pool. Each task gets a FRESH
    // instance over the shared memory (the instance-per-thread convention,
    // here instance-per-task on a pooled thread — identity is stamped per
    // instance by the wheel's own wasi_thread_start). A nested spawn from
    // a task qPushes into the SAME ring — any free pool worker serves it
    // (bounded by the pool where wasmtime's OS threads are unbounded: a
    // fan deeper than the pool would starve, loudly, under the run
    // timeout — unreached by the judgment's stmt-ordered joins).
    const { module, memory, tids, q, vfs } = msg;
    DEBUG = !!msg.dbg;
    const runTask = async (tid, arg) => {
      DBG("task start tid=" + tid);
      const shim = makeShim({ mem: { memory }, argv: [], stdin: null, vfs: vfs || null,
        spawnFn: (a) => { const t = Atomics.add(tids, 0, 1); qPush(q, t, a); return t; } });
      let err0 = "";
      try {
        const inst = await WebAssembly.instantiate(module, shim.imports);
        inst.exports.wasi_thread_start(tid, arg);
      } catch (e) { err0 = "task " + tid + ": " + String((e && e.message) || e) + "\n"; }
      DBG("task end tid=" + tid);
      HOST.post({ k: "task-done", out: td.decode(cat(shim.out)), err: err0 + td.decode(cat(shim.err)) });
    };
    HOST.post({ k: "armed" });   // the pool awaits this before _start can ever block
    qLoop(q, runTask);   // never returns — the drain kills the worker
  }
});
