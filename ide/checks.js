/* checks.js — what the page checks about itself when it is opened at ?check, as
   the IDE gate opens it in headless Chrome (ide/browser-leg.mjs).

   Each check uses the page as a person does. It answers one sentence saying
   what it measured, or throws one saying what was wrong. The page prints a
   line for each, CHECK {"name", "ok", "said"}, and CHECKED after the last. The
   checks read and write none of a person's drafts. */
(async () => {
  "use strict";
  saveDraft = saveCaret = () => {};
  caretOf = () => [0, 0];
  draftOr = path => path === "scratch" ? "fn main() = 42\n" : VFS_TEXT[path];
  FMT_IDLE_MS = 0;   // only the formatter's own check lets it write

  const ta = $("src"), tick = ms => new Promise(r => setTimeout(r, ms));
  const need = (ok, words) => { if (!ok) throw new Error(words); };
  const until = async (ok, what) => { for (const t = performance.now(); !ok(); await tick(20)) need(performance.now() - t < 60000, `${what} did not happen in 60 seconds`); };
  const errors = v => v.lens.filter(f => f.kind === "diag" && f.severity === "error");
  const open = async path => { openEntry(path); await settled(); };
  // the editor holding `text`, judged, with the caret at `at`
  const hold = async (text, at = 0) => {
    ta.value = text; ta.focus(); ta.setSelectionRange(at, at); PROJECTED = false;
    programChanged(); await project(true); await settled();
  };
  const caret = async at => { ta.setSelectionRange(at, at); await project(false); await settled(); };
  const undo = () => document.execCommand("undo");
  const lanesOf = panel => panel.lanes.map(l => l.without ? "without it" : l.source).join(", ");
  const press = key => RUN.panel.part(".lane.on").dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));

  // A program with a chain, a handler, a splice, a proven claim and an open one.
  const FIXTURE = [
    "// `double` doubles — the lede", "fn double(x) = x * 2", "", "effect Ask {", "  ask() -> Int", "}", "",
    "handler one {", "  ask() => resume(1),", "}", "", "fn needs() = ask() + 1", "", "fn inv(n) = 100 / n", "",
    "fn main(argv) = {", "  let a = (ask() + needs()) ~> one", "  let b = [1, 2, 3]", "    |> map(double)", "    |> len",
    "  let c = 100 / 5", "  a + b + c + inv(4) + 100 / (1 - len(argv)) + (\"s{a}\" |> len)", "}", ""].join("\n");
  const STAGES = "fn double(n: Int) -> Int = n * 2\n\nfn inc(n: Int) -> Int = n + 1\n\nfn main() = 5 |> ??\n";

  const CHECKS = {
    async "the View"() {
      const at = `${FILE}:${lineColAt(ta.value.indexOf("fn ")).line}:4`, first = await asked(["space", at]), again = await asked(["space", at]);
      const v = JSON.parse(again.out);
      need(!again.judged && again.out === first.out, `asked again, the compiler judged ${again.judged} declarations again`);
      need(v.ring.length === 8 && Array.isArray(v.ledger) && !errors(v).length, `${v.ring.length} facts in the ring, ${errors(v).length} errors`);
      return `lesson 1's comes from the page's session: opened in ${session().opened.ms.toFixed(0)} ms, read again in ${again.ms.toFixed(1)} ms, ${again.out.length} bytes, eight facts and no error`;
    },
    async "a program of two files"() {
      await open("examples/wasatch/inversion.mn");
      need(VIEW && VIEW.ring.length === 8 && !errors(VIEW).length, VIEW ? `${errors(VIEW).length} errors` : REFUSAL);
      return "the score opens in the page's session with the readings it imports from the file beside it, and no error";
    },
    async "the painted page"() {
      await open(ENTRIES[0].key);
      const rows = ta.value.split("\n"), painted = [...document.querySelectorAll("#hl .ln")];
      need(painted.length > 0 && painted.every(el => el.textContent === rows[+el.dataset.n - 1]), "a painted line differs from the text's");
      jump(lineColAt(ta.value.indexOf("fn ")).line); await settled();
      need(document.querySelectorAll(".facet.real").length === 8, "the ring does not show eight facts");
      await hold('// `nothing_here` is a reference that resolves nowhere\nfn f(x: Int) = x\n\nfn main() = f("x")\n');
      need($("plens").querySelector(".diag.sev-Warning[data-l='1']"), "the comment's warning is not at line 1");
      need($("plens").querySelector(".diag.sev-error[data-l='4']"), "the mismatch is not at line 4");
      const chrome = document.body.cloneNode(true);
      chrome.querySelectorAll("#hl, #src, #gutter, script, style").forEach(e => e.remove());
      need(!chrome.innerHTML.includes("undefined"), "a word of the page reads `undefined`");
      return `${painted.length} painted lines hold the text's every character, and a warning and an error each stand at their own line`;
    },
    // every token and every strip cell where the compiler puts it, the chains' frames, the claims' marks, the references a find follows
    async "the canvas"() {
      await hold(FIXTURE);
      need(CANVAS && CANVAS_TEXT === FIXTURE, `the page holds no canvas of its text (${CANVAS_WHY})`);
      const rows = FIXTURE.split("\n"); let tokens = 0, cells = 0;
      for (const el of document.querySelectorAll("#hl .ln")) {
        const row = rows[+el.dataset.n - 1], want = (TOK.get(+el.dataset.n) || []).filter(t => CLS[t[2]]).map(t => row.slice(byteIndex(row, t[0]), byteIndex(row, t[1])));
        need([...el.querySelectorAll("span")].map(s => s.textContent).join("\0") === want.join("\0"), `line ${el.dataset.n} is not painted as the compiler reads it`);
        tokens += want.length;
      }
      for (const g of document.querySelectorAll("#gutter .gl")) {
        const n = +g.querySelector(".num").textContent, want = ARMS.map((arm, k) => { const c = (STRIP.get(n) || [])[k]; return c ? `${arm} st-${c.glyph}` : ""; });
        const got = [...g.querySelectorAll(".cell")].map(c => c.dataset.arm ? `${c.dataset.arm} ${[...c.classList].find(k => k.startsWith("st-"))}` : "");
        need(got.join() === want.join(), `line ${n}'s strip differs from the compiler's`);
        cells += want.filter(Boolean).length;
      }
      const frames = document.querySelectorAll("#topo .frame").length, marks = document.querySelectorAll("#topo .mark").length;
      need(tokens && cells && frames && marks, `${tokens} tokens, ${cells} cells, ${frames} frames, ${marks} marks`);
      jump(2, 16); await settled();   // `x` in `x * 2`
      const here = VIEW.refs.sites.filter(r => r.module === VIEW.at.module).length;
      need(here > 0 && document.querySelectorAll("#topo .ref").length === here, "the references at the caret are not all drawn");
      $("find").value = NEEDLE = "double"; await project(false); await settled();
      const found = VIEW.refs.sites.length + VIEW.refs.texts.length;
      need(found > 0 && $("prefs").querySelectorAll(".item").length === found, "the names a find follows are not all listed");
      $("find").value = ""; NEEDLE = null;
      return `${tokens} tokens and ${cells} strip cells stand where the compiler puts them, with ${frames} frames, ${marks} marks, ${here} references at a caret and ${found} from the find box`;
    },
    async "the formatter"() {
      await hold("fn main()  =  42\n", 4);
      FMT_IDLE_MS = 200; ta.dispatchEvent(new Event("input"));
      try { await until(() => ta.value === "fn main() = 42\n", "the formatter's write"); } finally { FMT_IDLE_MS = 0; }
      return "it writes the program's layout when the hand pauses";
    },
    // the one answer by Tab, one of six by a press, each one step of the undo
    async "an answer written"() {
      const fill = "type Positive = Int where 0 < self\n\nfn choose() -> Positive with Pure = ??\n\nfn main() = choose()\n";
      await hold(fill); await caret(fill.indexOf("??"));
      ta.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", cancelable: true }));
      await until(() => !ta.value.includes("??"), "Tab's write"); await settled(); undo();
      need(ta.value === fill, "one undo did not take Tab's answer back"); await settled();
      need(ta.value.slice(ta.selectionStart, ta.selectionEnd) === "??", "the undo did not leave the caret at the ??");
      const tie = "fn f(a: Int, b: Int) -> Int = {\n  let c = a + b\n  ??\n}\n\nfn main() = f(1, 2)\n";
      await hold(tie); await caret(tie.indexOf("??"));
      const buttons = [...document.querySelectorAll("#facets .answer")];
      need(buttons.length === 6, `${buttons.length} answers are listed where six fit`);
      buttons.find(b => b.querySelector("code").textContent === "c").click();
      await until(() => ta.value === tie.replace("??", "c"), "the pressed answer's write"); await settled(); undo();
      need(ta.value === tie, "one undo did not take the pressed answer back"); await settled();
      // a write replaces only what differs, whatever that is: nothing, a part taken out, or a character of two units
      const wrote = ["a\n", "a\n", "ab 😀\n", "ab 😁\n", "ab \n", "b \n", "b b \n"].map(t => { writeBuffer(t); return ta.value === t; });
      need(wrote.every(Boolean), `a write into the editor went wrong: ${wrote.join()}`);
      return "Tab writes the one that fits and a press one of six, and one undo takes each back";
    },
    async "a sound"() {
      await open("examples/pulse/course/01-tone.mn"); await runProgram();
      const s = RUN.out;
      need(s && s.kind === "sound", RUN.err || RUN.text);
      let up = 0;
      for (let i = 1; i < s.frames; i++) if (s.pcm[(i - 1) * s.channels] < 0 && s.pcm[i * s.channels] >= 0) up++;
      const pitch = up / (s.frames / s.rate);
      need(s.frames === 144000 && s.rate === 48000 && s.channels === 2 && Math.round(pitch) === 220, `${s.frames} frames at ${s.rate} in ${s.channels} channels, ${pitch.toFixed(1)} waves a second`);
      return `lesson 1, run in the page, writes ${s.frames} frames at ${s.rate} a second, a tone of ${pitch.toFixed(1)} waves a second`;
    },
    // each example runs with every answer, and what each run wrote is known for what it is
    async "every example"() {
      const said = [];
      for (const [name, kind, names] of [["motion", "picture", "steady, gentle, settling, bouncing"], ["picture", "picture", "haze, ember, woodcut, forest"], ["words", "text", "plain, warm, brief, formal"], ["heating", "table", "steady, switched, eager, patient"]]) {
        await open(`examples/choices/${name}.mn`); await runProgram();
        const p = RUN.panel;
        need(p, `${name}: ${RUN.err || RUN.text}`);
        need(lanesOf(p) === names && p.lanes.every(l => l.out.kind === kind && !l.exit) && !p.left.length, `${name}: ${lanesOf(p)}; ${p.lanes.map(l => l.out.kind).join(", ")}; left out: ${p.left.map(l => l.source).join(", ")}`);
        said.push(`${name} (${kind})`);
      }
      return `${said.join(", ")}: four lanes each, none left out`;
    },
    // a person's own answer, one that does not fit, the rest of eight answers, and a `??` the formatter moves under the lanes
    async "answers as numbers"() {
      await hold(STAGES.replace("5 |> ??", "5  |>   ??")); await runProgram();
      const p = RUN.panel;
      need(p && p.lanes.map(l => `${l.source} ${l.exit}`).join() === "double 10,inc 6", p ? p.lanes.map(l => `${l.source} ${l.exit}`).join() : RUN.err);
      const own = text => { p.part("input").value = text; p.part("form").requestSubmit(); };
      own("{ n => n * 7 }"); await until(() => p.lanes.length === 3, "the lane of an answer written by hand");
      need(p.lit === 2 && p.lanes[2].exit === 35, `it is lane ${p.lit + 1} and ended with ${p.lanes[2].exit}`);
      own("nothing"); await until(() => p.left.length === 1, "the refusal of an answer that does not fit");
      need(p.left[0].source === "nothing" && /E_MissingVariable/.test(p.left[0].words), p.left[0].words);
      FMT_IDLE_MS = 100; scheduleFmt();
      try { await until(() => ta.value === STAGES, "the formatter's write"); } finally { FMT_IDLE_MS = 0; }
      await settled(); need(RUN.panel === p, "the lanes went away when only the layout changed");
      press("2"); press("Enter"); await until(() => ta.value === STAGES.replace("??", "inc"), "the kept answer's write"); await settled();
      const many = "abcdefgh".split("").map((c, i) => `fn ${c}(n: Int) -> Int = n + ${i}\n\n`).join("") + "fn main() = 5 |> ??\n";
      await hold(many); await runProgram();
      need(RUN.panel.lanes.length === 4 && RUN.panel.waiting === 4, `${RUN.panel.lanes.length} lanes, ${RUN.panel.waiting} waiting`);
      RUN.panel.part('[data-do="more"]').click(); await until(() => RUN.panel.lanes.length === 8, "the rest of the eight answers");
      return "each lane says how its run ended, a person's own text runs beside the others, one that does not fit is refused in the compiler's words, four of eight answers run first, and keep writes at the ?? after the formatter moved it";
    },
    // what the ear is handed: one sound at a time, at its level, and the same moment of the piece after a switch
    async "the switch"() {
      await open("examples/choices/sound.mn"); await runProgram();
      const p = RUN.panel;
      need(p, RUN.err || RUN.text);
      await until(() => p.lanes.length === 5, "the lane without the open stage");
      need(lanesOf(p) === "warm, metal, coarse, muffled, without it" && !p.left.length, `${lanesOf(p)}; left out: ${p.left.map(l => l.source).join(", ")}`);
      const RATE = 48000, LEAD = RATE / 20, TURN = RATE / 100, [a, b] = [p.lanes[0], p.lanes[3]];
      const ctx = new OfflineAudioContext(2, 2 * RATE, RATE), player = new MentlOutput.Player(ctx, p.round);
      p.lanes.forEach(l => player.add(l.out, l.gain)); player.hear(0);
      ctx.suspend(1).then(() => { player.hear(3); ctx.resume(); });
      const heard = (await ctx.startRendering()).getChannelData(0);
      const off = (lane, from, to) => { let m = 0; for (let n = from; n < to; n++) m = Math.max(m, Math.abs(heard[n] - lane.gain * lane.out.pcm[(n - LEAD) * 2] / 32768)); return m; };
      const worst = Math.max(off(a, LEAD + TURN, RATE), off(b, RATE + TURN, 2 * RATE));
      need(worst < 1e-4, `what is heard differs from the lit lane by ${worst.toFixed(5)}`);
      const loud = p.lanes.slice(0, 4).map(l => MentlChoices.loudness(l.out) + 20 * Math.log10(l.gain));
      need(Math.max(...loud) - Math.min(...loud) < 0.1, `the lanes play at ${loud.map(l => l.toFixed(1)).join(", ")} LUFS`);
      return `the sound example's five lanes play one at a time at ${loud[0].toFixed(1)} LUFS, and 10 ms after a switch the other sound is heard at the same moment of the piece`;
    },
    // the keys choose, Enter keeps, and one undo brings the lanes back with no new run
    async "keeping one"() {
      const p = RUN.panel, text = ta.value;
      press("2"); need(p.lit === 1, "the key 2 did not light lane 2");
      press("ArrowDown"); need(p.lit === 2, "the down key did not light the next lane");
      press("5"); press("Enter"); await tick(300); need(ta.value === text, "Enter wrote the lane that stands for no answer");
      press("2"); press("Enter"); await until(() => ta.value === text.replace("??", "metal"), "the kept answer's write"); await settled();
      need(RUN.out === p.lanes[1].out, "the panel does not show the kept run"); undo(); await settled();
      need(ta.value === text && RUN.panel === p, "one undo did not bring the ?? and its lanes back");
      return "the keys choose a lane, Enter writes its answer, and one undo brings the ?? and the lanes back";
    },
  };

  await settled();
  for (const [name, run] of Object.entries(CHECKS)) {
    let ok = true, said;
    try { said = await run(); } catch (e) { ok = false; said = String(e.message || e); }
    console.log("CHECK " + JSON.stringify({ name, ok, said }));
  }
  await until(() => !EXECUTING, "the last run's end");
  RUN.panel && RUN.panel.light(1);
  console.log("CHECKED");
})();
