# Mentl Space, the editor in the browser

The page runs the compiler itself in your browser. It is `boot/mentl.wasm`,
the pinned compiler, unmodified. Nothing leaves the browser, no server
computes anything, and you install nothing, because the compiler is one
WebAssembly module and the page is its host.

    bash tools/space-stage.sh            # stage the site into .build/space (the page and every file it fetches)
    python3 tools/space-serve.py         # serve it with the two isolation headers at http://127.0.0.1:7397/

## The files

- `index.html` is the page: the editor, and one painter for what the compiler
  answers.
- `host.js` runs the compiler: a fresh run, one session that stays open, a
  program built and started, and the compiler built by itself. The page and
  the checks in node use this one file, so what the checks run is what the
  page runs.
- `wheel-worker.js` is the worker each of those runs in. It holds the
  operations of WASI that the compiler and its programs import.
- `output.js` says what a run wrote from the bytes alone (a sound, a picture, a
  table or text), draws it and plays it.
- `choices.js` shows several runs side by side, one for each answer to a `??`.
- `checks.js` is what the page checks about itself. The page loads it only when
  it is opened at `?check`.
- `tokens.css` holds the colours (docs/DESIGN_SYSTEM.md), `isolate.js` the
  service worker, and `space.manifest` the list of everything the site holds.
- `test-shim.mjs` and `browser-leg.mjs` are the two programs the gate runs.
  `edits.mjs` holds the edits the first one makes to small programs.

`space.manifest` names the compiler, its own source with the library, and the
folders of programs: the course (`examples/pulse/course`), five programs that
each leave one choice open (`examples/choices`), Pulse's renderer, Wasatch's
score (`examples/wasatch`) and the grid controller (`examples/grid`). The page
reads the manifest to know what to fetch, and the staging script copies
exactly those files next to the page. The deploy workflow
(`.github/workflows/deploy-space.yml`) and the gate both serve that staged
directory, so a file the page needs and the site lacks fails the gate first. A
missing file stops the page with a visible error and is never read as an empty
one.

Shared WebAssembly memory needs the document to be cross-origin isolated, which
takes two response headers that a plain static host does not set.
`isolate.js`, a service worker the page registers on every secure host, adds
them to every response and keeps a copy of everything fetched. So the page
works on any static host, and opens again offline. Where the host sets no
headers, the page reloads once under the worker the first time it opens.

## How it answers

One worker runs `mentl session` for as long as the page is open. The page asks
it everything, a command and its words as in a terminal, and hands it the
project's files as they stand. The session holds the program the question is
about, judged once. An edit is judged only where it changed something, and
moving the caret judges nothing. The answer is what the command printed, what
it said beside that and its exit code, so a refusal is an answer like any
other, and a press on run compiles the program the page has already judged.
Over this host in node, on the build container (pin 702, 2026-12-23), the first
question, which starts the session and judges the program, takes 0.4 to 0.7
seconds. After that a caret is answered in 6 to 20 milliseconds, an edit of one
line in 28 to 72 on the lessons and the sound example and in 178 to 212 on the
grid controller, and a press on run has the program compiled and assembled in
109 to 230. `node ide/test-shim.mjs` fails when a caret takes more than 50.

A compiler that stops or does not answer in time is closed. The answer says so,
and the next question starts another over the same files.

The header names the compiler the page runs, as `pin 702 · a7bc67372095`: its
place in `boot/PROVENANCE.md`'s chain and the first 12 hex digits of its
sha256, read from the bytes the page loaded. A compiler no pin names shows as
`candidate · <hash>` (PLAN §4㉓).

## What it shows

Each surface is a view of the compiler's own answer. docs/MENTL_SPACE.md
describes how they fit together.

- **The canvas** is the program, painted from the compiler's reading of it.
  `mentl space FILE:0` answers every token at its place, and each is painted
  in the colour of its role. The page has no lexer: it cuts the text at the
  compiler's places, so every character a person typed is on the screen, and
  it paints only the lines in view. The gutter holds eight cells for each
  line, one for each aspect, then the line's number. τ marks a declaration's
  type, ⬡ a hole, ◇ an effect the line needs from its callers and ◆ one that
  an install provides, ● a parameter that is owned, ✓ ◌ ✗ a claim that is
  proven, open or refuted, ↑ a next step, and ¶ a comment or an accept. A
  press on a cell takes the caret there. Over the text stand the chains of the
  operators, the reach of each `~>`, the claims' marks, the way from an owned
  value to its use, and the references of what the caret names. When the hand
  pauses, `mentl fmt` writes the layout.
- **The aspect ring** shows the eight facts at the caret, the same ones that
  `mentl FILE:LINE:COL` prints. Where several answers fit a `??`, the propose
  row lists each as a button, with the first sentence of the comment above
  the function it names, and below them the question that tells them apart. A
  press writes that answer, and one more button runs the program with each.
- **The strip under the editor** appears at a `??` that one answer fits, and
  Tab writes it. Tab and the ring's buttons both run `mentl accept
  FILE:LINE:COL ANSWER`, so nothing is written that the compiler does not
  offer there. Elsewhere Tab indents, and Escape and then Tab leaves the
  editor for the controls after it.
- **The Lens** lists every report of the compiler at its own place, the
  caret's module first. **The Ledger** lists the declarations nearest the
  caret, the open claims and the clauses that could be written tighter.
  **Refs** lists the references of what the caret names, or of a name typed
  into the find box.
- **Run** builds the program in the editor and runs it in a worker, by the
  button or by Ctrl and Enter. A WAV file is drawn and played, an SVG picture
  is shown, a table of numbers with a line of names is drawn as lines, and
  anything else is shown as text. What the program wrote to standard error
  stands below. The page looks at the bytes the program wrote and never at
  what the compiler printed.
- **Run where the program holds a `??`** runs it once for each answer that fits
  and shows each run in a lane of its own, with the answer's name and the
  sentence its author wrote above it. Sounds play together and the lit lane is
  heard, so a switch compares two answers at the same moment of the piece. The
  keys 1 to 9 or the arrows choose, Space pauses, Enter writes the lit answer,
  and Escape goes back to the text. The lanes play at one loudness, measured
  as ITU-R BS.1770 does, so a louder answer does not win by being louder; a
  button plays each at its own. A table's lines are drawn with the other
  lanes' behind them in grey, and in a text the lines that differ are marked
  where some are the same in every lane.
  Where more than six answers fit, four run and a button runs the rest. You can write an answer of your own, which gets a
  lane too. An answer the compiler refuses is listed below with its reason.
  Where the `??` is a stage a sound flows through, a last lane plays the sound
  without it. One undo brings the `??` and its lanes back, with no new run.
- **The address** names the program and the caret as `mentl` takes them:
  `?at=examples/choices/sound.mn:54:77` opens the sound example at its `??`.
  A file alone opens where you left it, and a line alone puts the caret on its
  first character that is not a space. The address bar follows the caret while
  the editor holds the served text, and names the file alone once you edit it.
  A link to a file you have edited in this browser says so and offers to
  restore the served text. README and SYNTAX link the answers they quote this
  way. `mentl space DIR` opens a folder of your own.
- ⇩ saves the program as a WebAssembly module, ◇ has the compiler build itself
  from its own source in the page and compares the bytes, and ◐ switches
  between the dark and the light ground.

What you write is kept in this browser, for each file, and one undo takes back
each thing the compiler wrote.

## What does not work yet

No sound comes out while a program is still running. Lesson 12's second process,
which resumes the first one's saved memory, does not run in the page; `mentl
run` renders it in the terminal. Both are part of PLAN §11's "the page plays
the course". A program with a second open `??` does not run yet, since a run
needs an answer for each one it would reach.

## The gate

`bash tools/ide-gate.sh` runs four programs side by side and fails when one of
them does.

- `python3 tools/contrast.py` measures every pairing of text and ground in the
  colours against WCAG.
- `node ide/test-shim.mjs` drives `host.js` over the pinned compiler: a program
  compiled, assembled and run, one that holds a `??` started at each answer,
  the caret, the session's answers compared with a fresh compiler's word for
  word, after each edit of `edits.mjs` too, and what `output.js` and `choices.js` say of a run's bytes.
- `node ide/test-shim.mjs seal` has the compiler build itself on V8, the
  JavaScript engine in Chrome and node, and compares the result with the
  pinned bytes. V8 shares no code with wasmtime, which built the pin.
- `node ide/browser-leg.mjs` opens the staged site in headless Chrome. The page
  runs `checks.js`, which uses it as a person does (it types, presses, runs
  every example, keeps an answer and takes it back) and prints one sentence for
  each check saying what it measured. Then a link is opened at its caret, and
  the sound example at a phone's size. It leaves three pictures in `.build`.
