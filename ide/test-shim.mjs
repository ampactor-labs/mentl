// The page's host, tested in node: ide/host.js, ide/wheel-worker.js,
// ide/output.js and ide/choices.js are the files the page itself uses. Each leg
// says what it checks and what went wrong where something did.
//   node ide/test-shim.mjs        every leg below
//   node ide/test-shim.mjs seal   the compiler built by itself on V8
import { readFile, readdir } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';

const HERE = new URL('.', import.meta.url);
const REPO = new URL('../', HERE);
const te = new TextEncoder();
const page = createRequire(import.meta.url);
const { Host, inNode } = page('./host.js');
const WASM = process.env.MENTL_IDE_WASM || fileURLToPath(new URL('../boot/mentl.wasm', HERE));
const OWN = new Uint8Array(await readFile(WASM));
const HOST = new Host({ spawn: inNode(Worker, fileURLToPath(new URL('wheel-worker.js', HERE))), module: await WebAssembly.compile(OWN) });
const runWheel = (req, ms) => HOST.run(req, ms);
// every module under `dir`, as the page's tree holds it
async function modules(dir) {
  const under = await readdir(new URL(dir + '/', REPO), { recursive: true });
  const files = under.filter((f) => f.endsWith('.mn')).map((f) => `${dir}/${f}`);
  return Object.fromEntries(await Promise.all(files.map(async (f) => [f, new Uint8Array(await readFile(new URL(f, REPO)))])));
}

// ── `node ide/test-shim.mjs seal`: the compiler built by itself on V8, an
// engine that shares nothing with the wasmtime that built the pin ───────────
if (process.argv[2] === 'seal') {
  const tree = Object.assign(await modules('src'), await modules('lib')), t0 = performance.now();
  const r = await HOST.sealed('src/main.mn', tree, OWN).catch((e) => ({ why: String(e.message || e) }));
  const hash = r.bytes ? createHash('sha256').update(r.bytes).digest('hex').slice(0, 12) : '';
  const seconds = ((performance.now() - t0) / 1000).toFixed(0);
  console.log(r.sealed
    ? `[seal] V8 ${process.versions.v8.split('-')[0]} built the compiler from its source in ${seconds} seconds: ${hash}, ${r.generations === 1 ? 'the bytes of the compiler that built it' : 'the same bytes from its second build on'} -> PASS`
    : `[seal] the compiler built by itself on V8 gives other bytes: ${r.why || hash} -> FAIL`);
  process.exit(r.sealed ? 0 : 1);
}

const PROG = 'fn double(x) = x * 2\nfn main() = double(21)\n';
let bad = 0;

// ── Leg 0: a program on stdin, compiled in the worker ───────────────────────
{
  const r = await runWheel({ argv: [], stdin: te.encode(PROG) });
  const hasDouble = /\(func \$\S*\.double /.test(r.out);
  const ok = !r.trapped && r.out.includes('(module') && hasDouble;
  console.log(`[0] compile-stdin: exit ${r.exit} · has (module ${r.out.includes('(module')} · has $<module>.double ${hasDouble} -> ${ok ? 'PASS' : 'FAIL'}`);
  if (!ok) { bad++; console.log('    err: ' + r.err.trim().split('\n').slice(0, 6).join('\n    ') + (r.trapped ? '\n    trap: ' + r.trapped : '')); }
}
const VFS = await modules('lib');
// A leg that answers what is wrong, or nothing where all is as it says.
async function leg(name, says, wrong) {
  let why;
  try { why = await wrong(); } catch (e) { why = String(e.message || e); }
  console.log(`[${name}] ${says} -> ${why ? 'FAIL' : 'PASS'}`);
  if (why) { bad++; console.log('    ' + why.split('\n').slice(0, 6).join('\n    ')); }
}

// ── A program compiled, assembled by the compiler and run ──────────────────
const built = (words, text) => {
  const vfs = Object.assign({}, VFS, { 'main.mn': te.encode(text) });
  return HOST.build(() => HOST.run({ argv: ['mentl', 'compile', ...words], vfs })).then((b) => Object.assign(b, { run: (start) => HOST.run({ module: b.module, start, argv: ['main.mn'], vfs }) }));
};
await leg('build', 'a program is compiled, assembled and run', async () => {
  const run = await (await built(['main.mn'], 'fn main() = 42\n')).run();
  return run.exit === 42 && !run.trapped ? '' : `exit ${run.exit} ${run.trapped || ''}`;
});
await leg('far', 'a program that has taken more than 2 GB of memory prints', async () => {
  const text = 'import io\n\nfn main() = {\n  let far = [make_list(300000000), make_list(300000000)]\n  print_string("{len(far)} lists\\n")\n  0\n}\n';
  const run = await (await built(['main.mn'], text)).run();
  return run.out === '2 lists\n' && run.exit === 0 && !run.trapped ? '' : `exit ${run.exit}, wrote ${run.out}${run.err} ${run.trapped || ''}`;
});
await leg('answers', 'one module holds every answer to a ??, starts at each, and says why it left one out', async () => {
  const b = await built(['main.mn:5:18', 'double', 'inc', 'nothing'], 'fn double(n: Int) -> Int = n * 2\n\nfn inc(n: Int) -> Int = n + 1\n\nfn main() = 5 |> ??\n');
  const starts = WebAssembly.Module.exports(b.module).filter((e) => e.kind === 'function').map((e) => e.name), exits = [];
  for (const s of ['?? = double', '?? = inc']) exits.push((await b.run(s)).exit);
  return starts.join() === '?? = double,?? = inc' && exits.join() === '10,6' && b.said.includes('E_MissingVariable') ? '' : `${starts.join()} ended with ${exits.join()}; ${b.said}`;
});

// ── What a run wrote, and how the lanes of a sound compare ─────────────────
{
  const Out = page('./output.js'), Lanes = page('./choices.js');
  const tone = (hz, rate, channels, loud, seconds, more = () => 0) => {
    const frames = rate * seconds, pcm = new Int16Array(frames * channels);
    for (let f = 0; f < frames; f++) pcm[f * channels] = Math.round(32767 * (loud * Math.sin(2 * Math.PI * hz * f / rate) + more(f / rate)));
    return { kind: 'sound', rate, channels, frames, pcm };
  };
  const wav = (s) => {   // with a chunk of odd size before the data, as a recorder's own notes are
    const note = Buffer.from('LIST\x03\0\0\0abc\0', 'latin1'), data = Buffer.from(s.pcm.buffer), head = Buffer.alloc(36);
    head.write('RIFF'); head.writeUInt32LE(36 + note.length + data.length, 4); head.write('WAVEfmt ', 8); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20);
    head.writeUInt16LE(s.channels, 22); head.writeUInt32LE(s.rate, 24); head.writeUInt32LE(s.rate * s.channels * 2, 28); head.writeUInt16LE(s.channels * 2, 32); head.writeUInt16LE(16, 34);
    const size = Buffer.alloc(8); size.write('data'); size.writeUInt32LE(data.length, 4);
    return new Uint8Array(Buffer.concat([head, note, size, data]));
  };
  await leg('output', 'a run\'s bytes say whether it wrote a sound, a picture, a table or text', () => {
    const kinds = [wav(tone(220, 48000, 2, 0.5, 1)), '<svg viewBox="0 0 1 1"></svg>\n', '<svg></svg> and more', 'minute,room\n0,0\n1,0.75\n', 'minute,room\n0,0\n1,cold\n', 'a, b\n', ''].map((b) => Out.read(typeof b === 'string' ? te.encode(b) : b));
    const got = kinds.map((k) => k.kind).join(), s = kinds[0];
    return got === 'sound,picture,text,table,text,text,text' && s.frames === 48000 && s.rate === 48000 && s.channels === 2 ? '' : `${got}; ${s.frames} frames at ${s.rate}`;
  });
  // The figure is the standard's own: a 997 Hz wave of full scale in one channel reads -3.01 LUFS.
  await leg('lanes', 'loudness is what ITU-R BS.1770 says it is, and two sounds are the same when no ear could tell', () => {
    const wrong = [], near = (got, want, what) => { if (Math.abs(got - want) > 0.02) wrong.push(`${what}: ${got}, not ${want}`); };
    near(Lanes.loudness(tone(997, 48000, 2, 1, 3)), -3.01, 'full scale at 48,000 a second'); near(Lanes.loudness(tone(997, 44100, 1, 1, 3)), -3.01, 'at 44,100');
    const loud = tone(440, 48000, 1, 0.8, 2), soft = tone(440, 48000, 1, 0.2, 2), other = tone(440, 48000, 1, 0.8, 2, (t) => (t > 1 ? 0.02 * Math.sin(9000 * t) : 0)), none = tone(440, 48000, 1, 0, 2);
    const [a, b] = Lanes.levels([loud, soft]); near(a, 0.25, 'the gain of the louder'); near(b, 1, 'the gain of the quieter');
    if (!Lanes.sameSound(loud, soft)) wrong.push('the same tone at two loudnesses reads as two sounds');
    if (Lanes.sameSound(loud, other)) wrong.push('a tone with a whistle in its second half reads as the tone');
    if (!Lanes.sameSound(none, none) || Lanes.sameSound(none, loud)) wrong.push('silence is compared wrongly');
    const long = tone(220, 8000, 1, 0.5, 30), late = tone(220, 8000, 1, 0.5, 30, (t) => (t >= 20 ? 0.1 : 0)), at = Lanes.round([long, late]);
    near(at.from, 19.75, 'where the round starts'); near(at.to, 27.75, 'where it ends'); near(Lanes.round([loud]).to, 2, 'a short sound goes round whole');
    return wrong.join('\n');
  });
}

// ── The session: one compiler that keeps running ───────────────────────────
// It answers a command as a compiler started over the same files does, with the
// same output, the same words beside it and the same exit code. What a command
// says of its own memory is left out of that.
const { edits } = await import('./edits.mjs');
const files = (state) => Object.fromEntries(Object.entries(typeof state === 'string' ? { 'main.mn': state } : state).map(([f, text]) => [f, te.encode(text)]));
const fresh = (words, state) => HOST.run({ argv: ['mentl', ...words], vfs: { ...VFS, ...files(state) } });
const told = (r) => [r.trapped ? `trapped: ${r.trapped}` : `exit ${r.exit}`, r.out, r.err.replace(/^(heap|arena): .*\n/gm, '')];
// Where the session's answer first parts from the fresh compiler's, or nothing.
function parts(words, kept, other) {
  const [a, b] = [told(kept), told(other)], i = a.findIndex((part, k) => part !== b[k]);
  if (i < 0) return '';
  let n = 0; while (a[i][n] === b[i][n]) n++;
  const near = (text) => JSON.stringify(text.slice(Math.max(0, text.lastIndexOf('\n', n - 1) + 1, n - 80), n + 120));
  return `mentl ${words.join(' ')}: the session has ${near(a[i])} where a fresh compiler has ${near(b[i])}`;
}
const PROGRAM = 'fn double(x) = x * 2\n\nfn main() with Memory + Alloc =\n  [1, 2, 3]\n    |> map(double)\n    |> fold(0, (acc, x) => acc + x)\n';
const HOLE = 'type Positive = Int where 0 < self\n\nfn choose() -> Positive with Pure = ??\n\nfn main() = choose()\n';
const READ_MS = 50;   // how soon a question at the caret is answered
const s = HOST.session(VFS);

await leg('session', 'a session answers each command as a fresh compiler does, and a refusal leaves it running', async () => {
  const wrong = [];
  for (const [state, line, says] of [
    [PROGRAM, 'main.mn:1:4', /^Query: .*double/m], [PROGRAM, 'main.mn:5:11', /^Query: map\([^]*^Effects:/m], [PROGRAM, 'main.mn:0', /^Field: /m],
    [PROGRAM, 'main.mn:999:1', /past the end/], [PROGRAM, 'other.mn:1:1', /other/], [PROGRAM, 'query main.mn nonsense', /nonsense/], [PROGRAM, 'nonsense', /nonsense/],
    [HOLE, 'main.mn:3:37', /^Query: \?\? :[^]*^Propose: \S/m], [HOLE, 'compile main.mn', /E_UnresolvedHole/], [HOLE, 'space main.mn:3:37', /"kind":"propose"/],
    [PROGRAM, 'check main.mn', /^/], [PROGRAM, 'fmt --check main.mn', /not canonical/],
  ]) {
    const words = line.split(' '), [kept, other] = await Promise.all([s.call(['mentl', ...words], files(state)), fresh(words, state)]);
    const why = parts(words, kept, other) || (says.test(kept.out + kept.err) ? '' : `mentl ${line} says ${JSON.stringify((kept.out + kept.err).slice(0, 200))}`);
    if (why) wrong.push(why);
  }
  return wrong.join('\n');
});
await leg('reads', `an edit judges again what it changed, and a question at the caret judges nothing and is answered within ${READ_MS} ms`, async () => {
  await s.call(['mentl', 'main.mn:1:4'], files(PROGRAM));
  const edit = await s.call(['mentl', 'main.mn:1:4'], files(PROGRAM.replace('x * 2', 'x * 3'))), reads = [];
  for (const at of ['main.mn:5:11', 'main.mn:6:12', 'main.mn:1:4']) reads.push(await s.call(['mentl', at]));
  return edit.judged === 2 && reads.every((r) => !r.exit && !r.judged && r.ms < READ_MS) ? '' : `the edit judged ${edit.judged} declarations; ${reads.map((r) => `${r.judged} judged in ${r.ms.toFixed(1)} ms`).join(', ')}`;
});
// A name in the module a session writes holds the node it was made at, so it is what the module does that is compared.
const VALUES = (a) => `let a = ${a}\n\nlet b = 2\n\nlet c = 7\n\nfn main() = a + b * 10 + c\n`;
await leg('press', 'a program built from the session after an edit does what the edited program says', async () => {
  const wrong = [];
  for (const [state, answer] of [[PROGRAM.replace('x * 2', 'x * 3'), 18], [VALUES('b + 1'), 30], [VALUES('1'), 28], [VALUES('c + b'), 36]]) {
    const built = await HOST.build(() => s.call(['mentl', 'compile', 'main.mn'], files(state))), run = await HOST.run({ module: built.module, argv: ['main.mn'] });
    if (run.exit !== answer) wrong.push(`it ended with ${run.trapped || run.exit}, where the program's answer is ${answer}`);
  }
  return wrong.join('\n');
});
// The fresh compiler here is a session over one state, so that one judgment answers every question.
await leg('edits', `after each of ${Object.keys(edits).length} edits a session says what a compiler started there says`, async () => {
  const names = Object.keys(edits), wrong = [];
  const QUESTIONS = ['check main.mn', 'space main.mn:0', 'doc main.mn', 'query main.mn reports', 'query main.mn verification', 'query main.mn traps', 'audit main.mn', 'teach main.mn'];
  await Promise.all(Array.from({ length: availableParallelism() }, async () => {
    for (let name = names.pop(); name; name = names.pop()) {
      const kept = HOST.session(VFS);
      for (const [i, state] of edits[name].entries()) {
        const other = HOST.session(VFS);
        for (const words of QUESTIONS.map((q) => q.split(' '))) {
          const why = parts(words, ...await Promise.all([kept, other].map((c) => c.call(['mentl', ...words], files(state)))));
          if (why) wrong.push(`${name}, state ${i + 1}: ${why}`);
        }
        other.close();
      }
      kept.close();
    }
  }));
  return wrong.join('\n');
});
await leg('accept', 'an accepted answer is written to the file, and a later question still says it was accepted', async () => {
  const r = await s.call(['mentl', 'accept', 'main.mn:3:37'], files(HOLE)), wrote = r.written['main.mn'];
  const later = await s.call(['mentl', 'main.mn:3:37']);
  return wrote && new TextDecoder().decode(wrote) === HOLE.replace('??', '1') && [r, later].every((a) => a.exit === 0 && /^Why: accepted `1`/m.test(a.out)) ? '' : [r, later].map((a) => a.out + a.err + (a.trapped || '')).join('\n');
});
await leg('folder', 'a file the program no longer has leaves the compiler\'s folder, and a text too long to hand over is refused', async () => {
  const two = { 'main.mn': 'import ops\n\nfn main() = twice(21)\n', 'ops.mn': 'fn twice(x) = x * 2\n' }, one = { 'main.mn': two['main.mn'] }, words = ['check', 'main.mn'];
  const both = await s.call(['mentl', ...words], files(two)), alone = parts(words, await s.call(['mentl', ...words], files(one)), await fresh(words, one));
  const long = await s.call(['mentl', ...words], files('// '.repeat(2 << 20))), after = await s.call(['mentl', ...words], files(two));
  return both.exit === 0 && !alone && /too long/.test(long.trapped) && after.exit === 0 && !after.trapped ? '' : alone || JSON.stringify([both.exit, long.trapped, after.exit, after.trapped]);
});

// ── What the page paints: `mentl space` ────────────────────────────────────
const RING = ['query', 'propose', 'topology', 'effects', 'memory', 'ownership', 'verify', 'teach', 'why'];
async function view(state, ...words) {
  const r = await s.call(['mentl', 'space', ...words], files(state));
  if (r.exit || r.trapped) throw new Error(r.trapped || r.err);
  return JSON.parse(r.out);
}
const isSite = (at) => !!at && [at.line, at.col, at.end_line, at.end_col].every(Number.isInteger);
await leg('view', 'the view holds nine facts in order, and each report as the kind it is, at its own line, the errors first', async () => {
  const v = await view('// `nothing_here` is a reference that resolves nowhere\nfn f(x: Int) = x\n\nfn main() = f("x")\n', 'main.mn:2:4');
  const kinds = v.ring.map((f) => f.kind).join(), told = v.lens.filter((f) => f.kind === 'diag').map((f) => `${f.code} ${f.severity} ${isSite(f.site) && f.site.line} ${!!f.lead}`).join();
  return kinds === RING.join() && v.at.module === 'main' && v.at.line === 2 && isSite(v.at.span) && Array.isArray(v.ledger)
    && told === 'E_TypeMismatch error 4 true,W_CommentRefUnresolved Warning 1 true' ? '' : `${kinds}; ${told}; ${JSON.stringify(v.at)}`;
});
await leg('module', 'a question about a module of the program held is answered from the whole program', async () => {
  const v = await view({ 'base.mn': 'fn two() = 2\n', 'ops.mn': 'import base\n\nfn twice(x) = x * two()\n', 'main.mn': 'import ops\n\nfn main() = twice(21)\n' }, 'main.mn:3:4');
  const w = JSON.parse((await s.call(['mentl', 'space', 'ops.mn:3:4'])).out), uses = w.refs.sites.map((r) => r.module).join();
  return v.at.module === 'main' && w.at.module === 'ops' && w.ring[0].text.includes('twice') && uses === 'main' && !w.lens.some((f) => f.severity === 'error') ? '' : `${w.at.module}: ${w.ring[0].text}, used in ${uses}`;
});

// The canvas is the text as the compiler reads it: each token at its span with
// its class, a strip of eight cells for each line, the frames of the chains,
// the marks of the claims and the traces of ownership. Columns count bytes.
const TEXT = [
  '// `double` doubles — the lede',          //  1  a comment, with a character of three bytes
  'fn double(x) = x * 2',                     //  2
  '',                                         //  3
  'effect Ask {',                             //  4
  '  ask() -> Int',                           //  5
  '}',                                        //  6
  '',                                         //  7
  'handler one {',                            //  8
  '  ask() => resume(1),',                    //  9
  '}',                                        // 10
  '',                                         // 11
  'fn needs() = ask() + 1',                   // 12  performs Ask with no install around it, so its callers owe it
  '',                                         // 13
  'fn inv(n) = 100 / n',                      // 14  a claim its one call proves: inv(4) at 22
  '',                                         // 15
  'fn main(argv) = {',                        // 16
  '  let a = (ask() + needs()) ~> one',       // 17  the install that answers Ask
  '  let b = [1, 2, 3]',                      // 18
  '    |> map(double)',                       // 19
  '    |> len',                               // 20
  '  let c = 100 / 5',                        // 21  a proven claim
  '  a + b + c + inv(4) + 100 / (1 - len(argv)) + ("s{a}" |> len)', // 22  a splice, and an open claim
  '}',                                        // 23
  '',
].join('\n');
await leg('canvas', 'the tokens cover the text, the strip says each line\'s facts, and a chain has a frame for each stage', async () => {
  const words = ['space', 'main.mn:0'], kept = await s.call(['mentl', ...words], files(TEXT)), wrong = [parts(words, kept, await fresh(words, TEXT))];
  const { canvas } = JSON.parse(kept.out), bytes = te.encode(TEXT), starts = [0];
  bytes.forEach((b, i) => { if (b === 10) starts.push(i + 1); });
  const CLASSES = ['kw', 'disc', 'verb', 'hole', 'str', 'spl', 'num', 'cm', 'ty', 'fn', 'self', 'neg', 'id', 'op'], times = new Uint8Array(bytes.length);
  for (const [line, col, endLine, endCol, name] of canvas.tokens) {
    if (!CLASSES.includes(name)) wrong.push(`no class is named ${name}`);
    for (let i = starts[line - 1] + col - 1; i < starts[endLine - 1] + endCol - 1; i++) times[i]++;
  }
  bytes.forEach((b, i) => { if (times[i] !== (b === 32 || b === 10 ? times[i] && 1 : 1)) wrong.push(`byte ${i} stands in ${times[i]} tokens`); });
  const strip = new Map(canvas.strip.map((row) => [row.line, row.cells]));
  if (canvas.lines !== 24 || ![...strip.values()].every((cells) => cells.length === 8)) wrong.push(`${canvas.lines} lines, or a line without eight cells`);
  for (const [line, fact, glyph] of [[2, 'query', 'proven'], [2, 'why', 'proven'], [12, 'effects', 'open'], [17, 'effects', 'proven'], [14, 'verify', 'proven'], [22, 'verify', 'open'], [21, 'verify', 'proven'], [14, 'teach', 'open'], [19, 'topology'], [20, 'topology']]) {
    const cell = (strip.get(line) || [])[RING.filter((k) => k !== 'memory').indexOf(fact)];
    if (!cell || (glyph && cell.glyph !== glyph)) wrong.push(`line ${line}: ${fact} is ${cell ? cell.glyph : 'missing'}`);
  }
  const chain = canvas.frames.find((f) => f.verb === '|>' && f.stages.length === 3);
  if (!chain || chain.stages[1].line !== 19 || chain.stages[2].line !== 20) wrong.push(`the frames are ${JSON.stringify(canvas.frames)}`);
  return wrong.filter(Boolean).join('\n');
});
await leg('find', 'a caret on a use finds every use of what it names, and a name in the find box finds its uses', async () => {
  const [caret, box] = [await view(TEXT, 'main.mn:2:16'), await view(TEXT, 'main.mn:22:3', 'double')].map((v) => v.refs), lines = (r) => r.sites.map((u) => `${u.module}:${u.site.line}`);
  return lines(caret).join() === 'main:2' && box.needle === 'double' && lines(box).includes('main:19') ? '' : `${lines(caret)}; ${box.needle}: ${lines(box)}`;
});
s.close();

console.log(bad ? `\n${bad} FAILED` : '\nevery leg passed: the compiler runs in the page\'s host, and a session answers as a fresh one does');
process.exit(bad ? 1 : 0);
