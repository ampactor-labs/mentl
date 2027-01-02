# How to work on Mentl

## Write in plain English

This rule comes first because every model copies the voice of what it reads.
Much of this repository is written in a compressed, slogan-like voice that a
newcomer cannot follow: older parts of PLAN.md and SYNTAX.md, the commit
history, and the compiler's printed messages. Do not imitate it. When you
edit a passage written that way, rewrite that passage plainly.

Write for a capable engineer who has never opened this repository.

- Say who or what does what, and why it matters: subject, verb, object.
- Put one idea in each sentence. Prefer short sentences and common words.
- Use a term this project coined only after saying what it means in ordinary
  words, or point to where it is defined. The glossary below covers the
  common ones.
- Keep exact technical terms. Effect, row, handler, refinement, ownership
  and the five pipe operators are precise. Plain English is not vague.
- No slogans, no aphorisms, no inverted or poetic word order, and no chains
  of abstract nouns.
- Say it literally. A metaphor in place of a plain statement, such as "the
  reflex" for the fast decision, makes the reader decode it. When a literal
  phrase exists, use it.
- Avoid the habits that mark machine-written text: a "not X but Y" contrast
  that only adds weight, a one-line closer that repeats the point, ideas
  forced into threes, bold on every list item, and dashes where a period,
  comma, colon or parentheses would do.
- Give every number its unit and say what it measures.

This covers everything a person reads: commit messages, comments,
documentation, chat replies, and the messages the compiler prints. A printed
message says what is wrong, where, and what to do about it. When you change
one, update the fixtures that cite its text in the same commit.

Before and after, from this repository:

- Before: "The negative is provable at a sink: information flow is the
  verifier's own walk." After: "`mentl check` now refuses code where an
  untrusted value can reach a trusted output, even through a branch, and says
  where the value came from."
- Before: "severs beyond the module: Alloc — unlocks Real-time safe (proven
  zero allocation)". After: "This function never allocates memory, so it is
  safe to call from a real-time loop."
- Before: "A gate is obeyed, never satisfied." After: "When a check fails,
  fix what it measures. Do not change the check so that it passes."
- Before: "Intent is lossless across a rename." After: "`mentl rename`
  updates every use, label and comment that refers to a declaration, and
  refuses a rename that would change what any of them refers to."

Before you commit text, reread it as that newcomer. If they could not say
back what changed and why after one reading, rewrite it.

### Glossary

- **Box:** one bounded piece of work, written out in PLAN §11.B before
  anyone builds it ("Boxes", below). It carries the name of the landing it
  is, never a number of its own.
- **A landing's name:** its letter and number in PLAN §11.B's order, with a
  lowercase letter for one part (F3a, F3b). The top of §11.B says what each
  letter covers.
- **Landing:** one complete, committed piece of work: a box that passed
  `mentl land`.
- **The wheel:** the compiler's own source, `src/` and `lib/`.
- **The boot, a pin:** the pinned compiler binary, `boot/mentl.wasm`. Each
  pin is one entry in its chain, recorded in `boot/PROVENANCE.md`, and is
  written `pin N · <hash>`: its place in the chain since first light, and
  the first 12 hex digits of its sha256.
- **The version:** the pin. It is the only version the medium states, and
  nothing is bumped by hand (PLAN §4㉓). A compiler no pin names is
  `candidate · <hash>`.
- **The candidate:** the compiler built from the source in your working tree.
- **The march:** the self-compile check. The boot compiles the wheel into m2,
  m2 compiles it into m3, and m2 must equal m3 byte for byte.
- **The board:** the limits `mentl verify` checks, kept in `src/board.mn`.
- **The judgment:** the type and effect checker.
- **The medium:** Mentl's compiler together with its `mentl` commands.
- **Edge, projection:** a fact the compiler records in its graph, and a view
  of the graph that something prints or uses.
- **A gate:** a check that must pass before a commit or a pin.
- **Red:** failing.

## How to talk about Mentl

One standard for every sentence about Mentl, in three registers that share
the facts and differ in the first sentence and the depth: everyone (the
README's first screen), the buyer (HUM's one-pager and its `MENTL_BRIEF.md`)
and the engineer (the README's "What Mentl is", then SYNTAX and PLAN).

- Open with the listener's situation, never with Mentl. Name Mentl once
  they have a reason to want it. "Mentl is a language that…" never opens.
- Name a program and a promise. "The grid controller's decision never
  reaches the network" beats "software that never does X", and the example
  is real and ran today.
- "Proves" never stands alone. Beside it, every time: the rule is written
  into the code, the compiler checks it through every function the code
  calls on every build, and a version that breaks it does not build.
- Say what changes for the listener: that property is never reviewed for
  again, whoever or whatever edits the code next.
- Evidence is the thing itself: the command and what it printed,
  regenerated from the pin. A number carries its unit and what it measures.
- Say the limit in the same breath, with its PLAN §11 step.
- Credit what is not Mentl's: WebAssembly's import list, the engine's
  sandbox, sonido's measurements.
- No "such as" that shrinks the claim, no chain of abstract nouns, no
  closing line that repeats the point.

Before a sentence is sent or published, five questions: can the reader say
it back in one sentence; does it name a program and a command; does it say
what changes for them; does it say what is not proven; is any sentence only
a slogan. Four yes and one no, or it is rewritten.

Every example of the syntax, anywhere, is a real program in this repository
that runs, shown in its canonical layout, with the compiler's answer at
that site quoted beside it, one plain sentence saying the shape, and the
fact the operator proves or refuses named. SYNTAX's "Composing the five" is
the canon of the five operators: the north star for each, and today's
distance from it.

## What to read

Four documents guide the work, and a session keeps all four whole in its
context while it works (Morgan, 2026-12-22). The three lines at the end of
this section load the other three with this file, when a session starts and
again after its context has been compacted. In a tool that does not load
them, read them whole before anything else.

- `MENTL_MEMORY.md`, the north star for memory. It takes precedence over
  every other document, this one included, and is never edited: the
  pre-commit hook refuses a commit that changes it. PLAN §11.16 says where
  it is out of date.
- `CLAUDE.md`, this file: how the work is done.
- `PLAN.md` holds the design and the working plan: the thesis, the kernel,
  the decisions (§4), where the code falls short (§7) and the only list of
  open work (§11), whose §11.B holds the landings in the order they run. No
  plan is kept anywhere else: no tool's plan file, no scratch document.
- `docs/SYNTAX.md` is the authority on how Mentl code is written.

The four must fit in one context, so they stay short. Each fact stands in
one of them, and history stands in none: it is `git log`, and the chain of
pins is `boot/PROVENANCE.md`. A landing that adds a passage takes out what
the passage replaces. Until this rule was made PLAN alone held 448,652
bytes, and 130,936 of them were accounts of finished landings, repeats, and
rules a later decision had replaced. A contradiction is fixed when it is
seen: MENTL_MEMORY.md decides, then Morgan's newest word, then what a
command prints on the pin.

`mentl map` lists every heading with its line and its size, and `mentl map
<id, title or word>` prints one part, such as `mentl map §11.1` or `mentl
map "Resume discipline"`, for finding a passage again. `mentl mcp` serves
the same reads. Nothing else is required reading.

@MENTL_MEMORY.md
@PLAN.md
@docs/SYNTAX.md

## The main design rule

The compiler keeps one graph of facts about the program. Only the judgment
writes to it, by adding an edge when it decides something. Everything else,
from diagnostics to the editor to code generation, reads the graph and
presents a view of it.

So a fact is never computed a second time, copied, cached, stored under a
name, or re-derived anywhere it could be read from the graph. Each of those
is a bug, and its fix is less code. Code that holds a node follows the node's
edges. A name is looked up once: by the writer, in the scope where it
resolves, or at the text boundary where a person typed it.

Five mechanisms implement this rule, described in PLAN §4⑧: a declaration's
face, the reach, the fork, the whole-truth row and the two projections.
Anything new, such as a summary, a traversal, a trial run, an exit that goes
unreported, or a backend, is built as a reader of one of these five. A sixth
mechanism built beside them is drift.

## When a change is done

Mentl's goal (PLAN §0) is to close the gap between what a person means and
what a language forces them to write. A landing is done when a person at the
keyboard can see the difference: a `mentl` command run on a real program
shows one of five benefits. PLAN gives them short names. In commits and docs,
use the plain words.

- "Proof beats review": the compiler proves a property, so nobody has to
  check it by reading the code.
- "The negative is provable": you can prove what a program never does, such
  as never touching the network.
- "Intent is lossless": what you meant survives edits and renames exactly.
- "Computation is durable": a running program can be saved and resumed.
- "Systems explain themselves": the compiler can say why any fact about the
  program holds.

The real program is a course lesson (`examples/pulse/course`, twelve programs on
one audio chain) or one of the two scores (`examples/pulse/render`,
`examples/wasatch`), whichever can show the benefit. `mentl verify` counts
the lessons the compiler cannot yet check cleanly (the `QOwed` bounds in
`src/board.mn`). A landing that makes one pass lowers that limit and names
the lesson in its commit.

A commit message's first line says, in plain words, what a person can now do
or see. The body names the command that shows it, the measurement that
failed before the change, and the new pin. A change that no person can
notice at the keyboard must be groundwork that a named PLAN §11 landing
depends on. Otherwise it is not done.

## The hooks

`.claude/settings.json` installs the hooks. Each refusal states its rule and
the way past it. No flag skips any of them.

- Searching `.mn` source by hand, or writing to it from the shell, is refused
  (`tools/hooks/medium_first.py`). Ask the compiler instead, as the working
  loop below shows. Passing a `mentl` answer through a filter is refused
  too: write the whole answer to a file and read the file whole. Reading
  the saved file through `head`, `cut` or `grep` is the same filter by
  another route (Morgan, 2026-11-11). Where the whole answer is too long
  to read, ask a narrower question, such as `<question> in MODULE` or
  `mentl why FILE FN Effect`. One door is open for a shell write: a command
  that deletes or rewrites, at many places, a mechanism the plan replaces
  whole carries `# replaced: <the mechanism that leaves>`. It is logged in
  `.build/replaced.log`, and the commit gate still formats and drift-checks
  each staged file (Morgan, 2027-01-02).
- A wheel file can be edited only after a `mentl` command naming its path has
  run in this session (`tools/consult-gate.sh`). A command that names
  `src/main.mn` judged the whole compiler, so it covers every file.
- Every edited `.mn` file is checked for drift
  (`tools/hooks/post_edit_drift.sh`).
- A session starts by printing the map.

At commit time `.githooks/pre-commit` runs. Install it with
`tools/setup-git-hooks.sh`, and never commit with `--no-verify`.

- A commit that changes, renames or deletes MENTL_MEMORY.md is refused.
- The obey gate (`tools/obey-gate.py`) refuses a commit that raises a limit,
  deletes a bound, adds a silencer, records a partly
  finished landing, adds a script or a `.md` file, or adds lines under
  `tools/`. One rise passes: a count whose mechanism the landing replaces
  (PLAN §4㊹), named on a dated line of `tools/verify-baseline.txt`, `#
  replaced 2027-01-02 (QCensus(CsSilentTrap)): the verifier's walk for a
  value's memory`. The next commit deletes that line.
- It formats each staged file in `src/` and `lib/`, and drift-checks each
  staged `.mn` file.
- When compiler source or the boot is staged, it has the boot build the
  source, and the compiler that comes out says what the commit is. Where it
  is the boot itself, byte for byte, the commit is a pin: the hook runs
  `tools/verify.sh`, judges every test directory with the boot, and requires
  `.build/frontier-stamp` to equal the boot's hash. Only a passing
  `tools/frontier-gate.sh` writes that stamp. A landing pass leaves these
  answers kept, so after one the hook takes seconds. Where it is another
  compiler, or the source does not build yet, the commit is a checkpoint of
  work in flight, and nothing more is asked of it. A checkpoint that does not
  build is taken on the session's branch and never on main, so the final form
  of a law that spans several boxes is kept while it is written.
- A commit that changes only documentation runs the obey gate alone, so run
  `bash tools/doc-truth.sh` yourself.

At push time `.githooks/pre-push` runs. Main takes a commit only where the
boot it holds is the compiler that its own source builds. So main always
holds a pinned compiler, and a checkpoint stays on the session's branch.
Morgan asked for both on 2027-01-01: work in flight is pushed as soon as it
builds, so that nothing is kept only on the session's machine, and a check
that holds the work back is changed.

## Testing with the candidate

`mentl` runs the boot. A change to the wheel is judged by the compiler that
the changed source builds:

```
source tools/wt-env.sh; C=$(wt_m2_ensure) && wt_m2_place "$C" .build/probe
MENTL_BOOT=$PWD/.build/probe/m2.wasm mentl check src/main.mn
wt_battery "$PWD/.build/probe/m2.wasm" tests/micros   # compiled, run and judged
```

- A failed build empties `.build/m2cache/key` and leaves `.build/probe` out
  of date. Read `.build/m2cache/m2.err` before anything else.
- `mentl check FILE` refuses what compiling FILE refuses, and a mistake in any
  other declaration of FILE as well. `mentl run` and `mentl compile` pass by a
  mistake in what the program does not use and say so in one line. An effect that
  reaches `main`, or a module value's initializer, with no handler is
  `E_EffectUnhandled`, and the error names where the effect enters. So check
  `src/main.mn` to find a compiler effect that nothing handles. Building alone
  does not show it.
- A fixture states what it expects on its first line. `// expect: N` is an
  exit code below 126, where 134 means a trap. Otherwise the first line names
  the class of error that should refuse it. Where the mistake stands in a
  declaration that the fixture's `main` does not use, only its check is refused,
  and the first line says so: `// check: refuse CLASS`. `mentl query src/main.mn
  "variants Expect"` lists every form a first line can take.
- Every test directory is a battery, run by `wt_battery <compiler> <dir>`.
  `WT_BATTERIES` in tools/wt-env.sh is the one list of them, and `mentl land`
  judges each on the candidate and on the new boot. A battery
  runs over a copy of its directory, `lib/` and `examples/` and nothing
  else, and its saved verdict is keyed by those, so a fixture or a
  transcript reads only them: a command on another battery's program
  belongs in that battery's transcript. A program
  imports what it uses and builds as written. `mentl test` checks a directory and
  prints each fixture's RUN line, and the host runs it. `tests/crown` is a
  battery too: a leak-* crucible's first line names the class that must
  refuse it (`// check: refuse E_EffectMismatch`), and its sound twin's says
  it must be accepted (`// check: accepted`). `tests/proposals`, `tests/teach` and
  `tests/frontier` state their contract on the first line, where
  `// propose L:C:` and `// teach N:` refer to lines of the fixture itself, and
  `// run L:C: N with ANSWER` says that the program exits N when it runs with
  ANSWER at its `??`.
- What a command prints is a transcript's contract: `<name>.transcript`
  beside a battery's fixtures holds each command as typed at the
  repository's root and what it printed, `mentl test` replays it, and
  `mentl test --write <path>` writes the answers (never by hand). A
  fixture whose first line is `// transcript` has the transcript of its
  name as its contract. What a command writes is kept in the transcript's
  memory and shown in its answer under `[wrote PATH]`, and the commands
  after it read it, so `fmt`, `tighten`, `accept`, `rename`, `move` and `new`
  run in a transcript and the repository is never written. A command's input
  is its answer's lines after `< `, each one line, shown where the command
  read it, so `edit` and a `-` target run in a transcript too. A file that
  changes between two of a command's reads is a block among those lines,
  `[changed PATH]` and then the file's new text, each line after `> `,
  laid in the transcript's memory when the command's next read reaches it,
  so a `session` or an `mcp` server over a named project (`mentl session
  tests/frontier/mn-session-project.mn`) runs in a transcript too, and so
  does an mcp proposal that proves, whose module is written through the
  `Filesystem` capability and kept in memory. A hidden path, one with a
  part whose name starts with a dot, such as `.build/mcp/last.wat`, holds
  what the medium keeps for itself: a transcript keeps what its commands
  write there without showing it, and never reads one from the
  repository's directory, so it answers the same on every machine.
  `mentl compile FILE:L:C`, which builds the answers to a `??`, runs in a
  transcript and shows its module as the one line `[module]`. Every other
  verb that emits a module is refused, and so is `serve`, whose frames go
  to stdout past the transcript's writers. A program's run is its battery's
  contract, by its first line; a run whose contract is what it prints, a
  program a verb writes, and an LSP exchange are still checked by a leg of
  `tools/frontier-gate.sh`. A leg and a
  transcript refer to fixture line numbers, so a line added near the top
  of a fixture shifts them. Add history at the end.
- `mentl fmt --check` on a fixture that uses syntax the boot cannot parse
  must run through the candidate. A probe (`.build/probe/m2.wat`) can be
  compared only with output of the same binary. Patch probes there, never
  the wheel.
- `mentl land` runs every check through the candidate. By hand: `bash
  tools/frontier-gate.sh <candidate>`, `wt_battery <candidate>
  tests/crown`, `MENTL_BOOT=… mentl verify`. `bash tools/verify.sh` always
  judges the compiler that the tree compiles to. A change to what the
  compiler writes reaches the compiler itself one build later. The march
  calls that a TRANSITION and pins the later build, so the test directories,
  the frontier gate and the page judge that build.

## Boxes

Morgan runs the work as boxes (2026-11-10). PLAN §11.B holds them in the
order they run.

- A box is one bounded piece of work, written out before anyone builds it:
  what a person will see, the measurement that fails today, the files and
  functions it touches with their signatures, the edge cases, what it
  refuses and how, what it leaves alone, and the command that proves it.
- No box is written without a number, measured on the compiler's own
  source, that shows what the box buys.
- A box lists every fact it reads. Beside each, it names the mechanism that
  carries the fact, one of PLAN §4⑧'s five or a foundation the order has
  already built, and a command whose answer on the pin shows it carried.
  A read with no such command means the box is not ready: the box that
  carries the fact is written and built first. A read through none of the
  five is refused here. Walking a whole store and filtering out what is
  stale is the shape that fails: the verdict-column landing's whole-program
  read of claims did it because no face listed a declaration's claims and no reach walked the
  program, and three compensations followed in one landing (2026-11-13).
- A box names the compensations its landing lets leave, and the landing
  deletes them.
- PLAN §11.B holds one order, derived from these lists of reads. A box is
  never moved ahead because it arrives sooner.
- A box that adds code to the wheel says what pays for it. The board's
  count of places that can trap with no claim grows with code, and its
  limit may not rise, so the box names the code that leaves or the places
  that gain a claim, with the count measured on a candidate
  (`MENTL_BOOT=<candidate> mentl verify`). The count of values the memory
  walk cannot place grows with code too, so the march holds it to the
  pin's count on the same source (PLAN §4㉗): code alone cannot move it,
  and a box that places less than the pin names the dated allowance it
  needs.
- Before a box is built, make it exact: run its failing measurement, read
  the code it names, and remove every guess. Morgan gated each box himself
  until 2026-11-12, when he gave the builder full permission to shape,
  design and implement the medium. Since then the builder decides, each
  landing's receipt is his to review, and he reverses a landing by saying
  so. A question about what the language should mean is still his.
- A box is built exactly as written. Design happens in the box's text and
  never during the build. Where a box turns out unclear or wrong, its text is
  rewritten and the build goes on from the new text. That is never a reason
  to go back to the older form, or to leave the other boxes of its law
  unwritten.
- Boxes are built and landed by the session itself (Morgan, 2026-12-22:
  "please no more sub agents, do the work yourself"; before that day agents
  built them, PLAN §4㉖). The session writes the box, builds it, runs `mentl
  land`, writes the receipt, commits and pushes. One landing is in flight at
  a time, because each pin is built by the one before it. The soundness
  chain lands in §11.B's order; a box that shares no reads with it lands
  whenever it is ready.
- The boxes of one law are written whole before any of them is judged
  (Morgan, 2027-01-02: "write the dream code. If it doesn't work, just keep
  writing the dream code", until "all of the final forms are written and
  they actually all connect and it actually all works as one", and "You
  can't … unit test your way into success with this kind of thing"). Where
  one law spans several boxes, as a value's memory place does (K7b, K7d,
  K7c and K4's part of it), the session writes the final form of every one
  on its branch, each state that builds pushed as a checkpoint, and runs the
  landing pass once they connect. They land as one. A check that fails on a
  part is read for what it shows. It is never a reason to keep the older
  form, to land the part alone, to add a rule that makes the part pass, or
  to put the rest off. That day the first half of the memory design was
  built alone and sent to a landing pass, with its second half written into
  the plan as a later box. The pass refused it: without the second half,
  nearly every value of the compiler had become one place.
- A box that changes no compiler source is a host box: the page's code in
  `ide/`, an example program, a document or a picture. It needs no pin and
  reads only what the pin carries. MENTL_MEMORY.md's landings lead the
  wheel's order (PLAN §4⑲).
- When a box lands, its commit deletes it from PLAN §11.B and brings §7 up
  to date, and its message is the receipt: the files changed, the output of
  the command that proves it, and anything that was unclear.

## The working loop

1. **Choose the work and check the ground.** The work is the first landing
   of PLAN §11.B's order, unless a failing gate comes first,
   or a measured false proof that a real program hits, in `examples/`, in
   `lib/` or in the wheel. A problem that only a test fixture shows joins
   the §11 design that owns its mechanism, and the fixture becomes that
   design's failing test. Run `mentl land --quick`
   to see where the tree stands: git, the stamps and verify. Then ask the
   compiler about every file you will touch: `mentl check <file>`,
   `mentl <file>:<line>`, `mentl query src/main.mn "refs of NAME"`,
   `mentl where src/main.mn NAME`, `mentl why <file> <fn> [<Effect>]`, and
   the queries `"census <shape>"`, `"provider of OP"`, `"writes of FIELD"`,
   `"text NEEDLE"`, `"prose NEEDLE"`, `unreachable`, `heads`, `env` and
   `reports`.
2. **Show the failure first.** Before the change, measure the fixture or
   bound failing on the boot, and put its output in the commit message. Any
   claim about behavior that goes into a document, a comment or a commit
   comes from a probe's output, a scratch `.mn` file run through
   `mentl check` and `mentl run`, never from memory.
3. **Build the box in `.mn`, exactly as it is written,** hardest piece
   first. If it needs something the box does not name, write that into the
   box and go on. Where the box is one of several that make up one law, write
   the final form of every one of them before any is judged ("Boxes"), and
   push each state to the session's branch as a checkpoint, whether or not
   it builds yet.
4. **Prove it with `mentl land`,** once for a law, when all of its boxes are
   written and connect. It builds the candidate and checks it
   cheapest first, stopping at the first failure: `mentl fmt --check src lib
   examples`, since on 2026-10-16 the boot's check passed a formatter that
   dropped every handler arm's comments; `tools/verify.sh`, which asks
   `mentl verify` for the bounds and checks what no command holds yet; the
   march's limits and fixed point; every test directory beside the frontier
   gate; and the page. The same function judges the new boot afterwards. Each
   result is kept with the exact bytes it checked, so a run after a fix redoes
   only what the fix changed.
   It runs in the background, one compiler-sized run at a time. Read its
   output; never predict it. When a count falls, it stops at the bounds:
   lower that limit, in `src/board.mn` or, for the cost keys, in
   `tools/verify-baseline.txt`, say why in the commit's message, and run it
   again. If a count would rise, reshape the landing, unless the landing
   replaces the mechanism that the count reads (PLAN §4㊹).
5. **Pin once, with `mentl land`, when every gate passes.** The march reports
   CLEAN (m2 equals m3, pin m2), TRANSITION (m3 equals m4, pin m3) or BROKEN.
   It also requires the candidate's peak arena memory, the "line peak" its
   self-compile prints, the most entries its journal held, and its
   wall-clock time to stay within the boot's on the same wheel. On a trap, diff the two emitted modules first (PLAN §8,
   forensics). It then stops for you to replace its placeholder line in
   `boot/PROVENANCE.md` with one sentence describing the change. Running
   `mentl land` again reads the results back on the new boot.
6. **Record it.** Remove the finished box from PLAN §11.B and bring §7 up to
   date. Update SYNTAX if the language's surface changed. Check every
   changed claim against the artifact with a command. A file outside PLAN
   names a §11 design by its title, never its number.
7. **Commit through the hooks and push,** on the session's branch. Main
   follows every green pin (Morgan, 2026-11-12): once a landing has passed
   every gate, is pinned and is pushed, fast-forward main to it, so the
   public repository and the browser page show the current compiler. Work in
   flight is pushed to the session's branch as checkpoints, and main does not
   take one ("The hooks", above). No pull request is opened unless he
   asks. Leave the tree clean when the session ends, and end with a message
   that says what changed and what was measured.

## Performance

PLAN §5.O sets the rule: an operation costs no more than the size of the
answer it was asked for. A fact is computed once and then only read, so
deriving it costs a constant amount over time, and delivering an answer
costs in proportion to what was asked.

Whenever you write code, ask what it reads each time it runs, and whether
any of that is a fact the graph already carries. These patterns break the
main design rule at the performance level, and the fix for each is to follow
an edge instead:

- indexing a list inside a loop;
- looking up a name when you already hold a handle to the thing;
- copying a type where an edge between the two belongs;
- rerunning a fixpoint for every reader;
- folding over a whole subtree for every node.

Measure before you claim a cause. `bash tools/profile-self.sh` samples the
compiler compiling itself, and `tools/guest-profile.py` names the callers.
Eight read-throughs once missed a cost that one profile found in a minute. A
change justified by a number but by no rule is the wrong change. The board's
cost limits only go down. The line peak and the journal's high-water are
compared with the boot compiling the same wheel, so they measure the
compiler rather than the size of its source, and nothing a commit writes
can move them. A count of residue events, such as the regions the
self-compile kept at exits, does not grow with the source, so it is a board
bound at its measured value.

## Mentl builds Mentl

The hooks and gates enforce these rules. They are not suggestions.

- **Every question about the program has a `mentl` command:** `query`,
  `where`, `why`, `check`, `audit`, `teach`, `verify`, `test` and
  `<file:line>`. Where a question has none, record the gap with
  `# verb-gap:` and add the query to `src/` in the same landing.
- **New capabilities go into the compiler's own source.** No new scripts, no
  new documents and no growth of `tools/`. The scripts that remain are
  scaffolding the compiler has not absorbed yet, and turning one into a
  `mentl` command is always in scope.
- **The wheel is the first real Mentl program.** Write it the way SYNTAX asks
  anyone to write Mentl: the five pipe operators instead of index loops,
  handlers instead of flags, edges instead of name lookups. The written source
  holds the decisions, and the compiler derives the rest. Delete dead code,
  side indexes, workarounds, decoration and leftovers from history on sight
  (`mentl query src/main.mn unreachable`, `census`, `mentl verify`).
- **A source file holds one subject, and no two files import each other.**
  `mentl query src/main.mn groups` says how a long file comes apart, `"needs
  in MODULE"` lists what each declaration of a file needs of that file, and
  `mentl move` makes the cut and writes the import lines. A program whose files
  import each other is refused (`E_ImportCycle`, in any program and not only
  the compiler's), and `"needs of B in A"` lists what one file uses of
  another. The board counts the files longer than 1,500 lines, and the count
  may not rise. Code for a new subject goes into a new file, whose
  head comment says what the file holds. Morgan asked for this on 2026-12-24.
  No study gives a right length, and every guide says to cut a file by
  subject. Over 660 runs, cleaner code took an agent 7 to 8% fewer tokens and
  34% fewer readings of a file again (arXiv 2605.20049), and asking an agent
  for quality did not slow how fast its code got worse (arXiv 2603.24755), so
  the limit is a count that is checked.
- **The session does the work itself and starts no agent.** Morgan,
  2026-12-22: "please no more sub agents, do the work yourself". That ends
  the permissions of 2026-11-11, 2026-12-06 and 2026-12-17, so no agent, no
  workflow and no fork of the session is started for any part of the work.
  The session designs and builds each box, measures what makes it exact,
  writes the programs meant to break a claim, runs them on the pin and on
  the candidate, and lands. It asks the compiler many questions in one
  `mentl session`, runs checks that do not depend on each other in the free
  slots, and writes the plan's text while a landing pass runs. Running the
  artifact is what proves a design wrong.
- **Ask whether a better design exists, whatever is written down.** Morgan,
  2026-12-22: "Whatever documentation and code/comments say, ask yourself"
  whether you can think of a better design, and "Just cause a comment
  argues doesn't mean it's what's best". A document, a comment or a box
  that defends its form is a claim to test like any other. Take the form
  out, run the programs it was meant for and programs written to break it,
  and keep what the answers show.
- **The session judges the design at every landing, in its own opinion.** Morgan,
  2027-01-02: the session's role is "to constantly verify that the syntax of this
  novel language is actually what the ultimate deterministic programming language
  would look like in your opinion (for humans and agents alike)", and that the
  mechanisms are how it would work "in every facet/domain". So each landing's
  receipt says where the form it built falls short of that, with the landing that
  closes the gap, or says that nothing better was found. A shortfall in what the
  language means or looks like is a question for Morgan, with the alternatives
  run.

## No unfinished work

- **A landing reaches main whole.** No first pass and no list of what remains.
  Split work too large for one landing into boxes that are each complete,
  and write each one into PLAN §11.B. Boxes that make up one law are one
  landing ("Boxes"). While a landing is built, each state of it is committed
  and pushed to the session's branch as a checkpoint. Its first line says
  which landing it is a part of, and that it is not pinned.
- **Build foundations first.** Before a landing starts, every fact it reads
  must already be carried by an edge from earlier work. A fact it needs that
  nothing carries yet is the landing to build first. Order the work so that
  nothing is left pending, half done or marked "may" while it waits for
  something later.
- **Never build on a flawed foundation that could be improved first**
  (Morgan, 2026-12-26). Before building on something that stands, ask whether
  it is itself wrong, and improve it before anything is added. That day about
  ten functions each read a piece of what a type states, and a division by
  zero got past them in 22 ways. The box that would have patched each of them
  became the landings that gave the question one place.
- **PLAN §11 is the only list of open work.** A gap found inside a box is a
  stop, never a second piece of work done on the side: record it in §11
  under the design that owns it, and never park it anywhere else.
- **When a gate fails, fix what it measures.** Deleting the symptom when its
  cause can be fixed is the same as raising the limit.
- **A mechanism the plan deletes is replaced whole, never repaired first**
  (Morgan, 2027-01-01; PLAN §4㊹). A wrong answer found in it goes into PLAN §7
  with its program, as a test of what replaces it. A count that only reads what
  the old mechanism printed does not refuse the replacement: the landing prints
  the count before and after, reads the sites that moved, and sets the limit at
  what it measured. The checks that say whether the compiler is right stay
  whole, and no hook is skipped.
- **A limit above zero is a landing's failing test, never a resting place.**
  An expected-failure entry, a silenced warning, an error class that is named
  but never produced, and a landing named outside PLAN §11 are one problem in
  four forms. Attach each to the landing that brings it to zero.
- **Running the artifact settles it.** Measure before you claim a cause. If
  the cause cannot be measured yet, build the tool that measures it.

## Writing Mentl code

The five pipe operators name the shape of every flow. Use them in code, and
use them to describe a flow in prose, by their names.

- Pipe, `|>`, runs stages in sequence.
- Share, `<|`, sends one input to several branches, each borrowing it.
- Split, `><`, runs independent pipelines side by side, each owning its input.
- Install, `~>`, puts a handler over everything to its left.
- Feedback, `<~`, feeds back a value from the previous step.

Always write a sequence with `|>`: `y |> f |> g`, never
`let x = f(y); g(x)`.
SYNTAX's "Composing the five" says how the five are used together, with
the compiler's answer at each operator.

The five are checked at every landing, not left to memory (Morgan,
2026-11-12). Before a commit that touches the wheel, ask the census for
each module the landing touched, on the candidate and on the pin: `mentl
query src/main.mn "census iteration in MODULE"` and `"census match in
MODULE"`. A landing adds no index walk, let-chain or roster, and its
commit message carries the counts.

Ask nine questions at every line you write:

- **Graph:** does an edge already carry this fact?
- **Handler:** which handler produces it, and how many times does it resume?
- **Verb:** which of the five operators is this flow?
- **Row:** which effects does it have (`+ - & ! Pure`)?
- **Ownership:** is the value owned (`own`) or borrowed (`ref`)?
- **Refinement:** what range or property must the value keep?
- **Gradient:** which annotation would unlock a capability?
- **Reason:** which edge does `mentl why` follow to explain it?
- **Extent:** which extent owns this value, and what crosses its edge?

Signs of drift, each a break of the main design rule:

- a closure used as a vtable;
- scope modeled as a stack of frames;
- effect names kept as plain strings;
- a handler chain treated as a monad stack;
- `__closure` and `__ev` kept side by side instead of as one state;
- a primitive special-cased because it is small;
- several parallel lists where one record belongs;
- a flag stored as an integer (`mode == 0/1/2`) instead of a type with named
  cases;
- calling work done while parts of it are uncommitted;
- a `_ =>` match arm that invents a value.

Phrases that mean stop and restructure: "for now", "a later pass", "the
smallest correct change", "the ultimate form is reachable now", "option A
versus the safer option B" (decide it instead), "look X up by name" when an
edge already connects it, and any fix that adds code to compensate instead
of deleting what made the compensation necessary.

Before a decision is recorded or a landing is built, put it to the test of
the ultimate form (Morgan, 2026-11-12, after the builder proposed a check
made when the program runs and then offered him options). It fails if it
does any of these:

- adds a run-time mechanism where a compile-time fact could stand;
- lets anything unproven run, or be assumed;
- adds a state between proven and refused in a built program;
- offers options where a form can be decided from the kernel;
- names a resting place above zero.

A decision that fails is derived again from MENTL_MEMORY.md's law and PLAN
§0, never borrowed from another language. Every commit message says which
count on the board fell or which run-time mechanism left, or names the
landing it is groundwork for.

## What the work has taught

Each rule here was paid for by a stop or a wrong answer.

- Before a count is reported as moved, read the sites that moved. A count
  that fell because code was deleted measured nothing, and a limit is never
  paid for by trimming what the count happens to include.
- Before a check is deleted or weakened, list the facts it covered and the
  edge that now carries each, then run the old check's own fixtures and the
  case it guarded.
- Before a box decides what a form of the language means, read in other
  languages' own documents how each decides it, and try each one's known
  failure on the box and on the pin. On 2026-12-26 that reading showed that
  the order of steps written for names would have let a library take a
  built-in name over in silence, and running the same cases showed that the
  pin already does so between two files (PLAN §7). The form is still derived
  from the kernel.
- A fixture whose first line expects a refusal passes on any refusal of
  that class, so read the refusal's text before trusting it, and keep its
  text as a transcript's contract. On 2026-12-05 two fixtures that test a
  handed function's precondition had passed since 2026-10-22 on the trap
  of the library's own list walk, never naming the handed function, and
  the wrong proof they were written to catch stood all that time. A test
  that compares two answers passes the same way when both are one mistake,
  so read the first answer. On 2026-12-26 two lists of edits agreed because
  their program did not parse, and found their bug once it did.
- A step that adds work per claim, per node or per call runs the
  self-compile by hand and reads its arena line before the landing pass.
- Before a failing gate is fixed, name the design that owns its mechanism.
  If the fix extends a form that design deletes, do not make it.
- A change that measures wrong is fixed forward. A revert only restores
  soundness while the forward form is built.
- A cost ceiling bends only by a dated allowance that the next commit
  closes: at most 5%, and one open at a time.
- Check that a name is free before declaring it (`mentl where src/main.mn
  NAME`). The whole link is one namespace until a module is a scope.
- The builder's own fixtures pass. After a landing that changes what the
  compiler proves, write programs meant to break the claim and run them.
- Work kept only on the session's machine is not kept. Commit and push each
  state that builds: a finished landing to main, and work in flight to the
  session's branch as a checkpoint.
- Run `mentl verify` and `mentl query src/main.mn heads` on the candidate
  before the landing pass. New code raises the counts that grow with code,
  and a form the wheel has not used before (a pattern as a parameter) can
  fail a check that only the pin step runs.
- Before a board limit is paid by reshaping new code, ask what the new
  sites trace to (`mentl why FILE FN Trap`). Three print calls over the
  limit traced to one library check that could not fire; removing it took
  162 places off the count and made printing trap-free in every program.
- A census shape can see one library stage and miss another, so a
  reshape can move a count without moving what can trap. On 2026-12-18 a
  walk over a match's arms counted one place that can trap when written
  with `fold` and none with `all`, though both hand the library the same
  function. Ask `mentl why FILE FN Trap` of the old code and the new, keep
  the form the pinned code already has, and record the shape the census
  misses in PLAN §7.
- A line added to a library file goes below every line a fixture cites,
  since contracts name library lines.
- A stored ceiling on a count that grows with the code it reads pushes
  code away from the language's own forms. From 2026-11-12 to 2026-12-05
  the ceiling on values the memory walk cannot place made landings hand
  words instead of pairs and options and walk lists by hand instead of
  with stages, and on 2026-12-05 it refused a fix for a wrong proof
  because the fix was new code: the pin counted the same 30,033 values on
  the fix's source as the fix's compiler did. Such a count is held to the
  pin compiling the same source (PLAN §4㉗).
- Before a route is built, read every passage that describes the same
  mechanism, and build the one they agree on. On 2026-11-12 one decision
  (PLAN §4⑱) chose to translate the emitted WebAssembly for the Daisy Seed,
  so the board would be reached before the keystone, while PLAN §4⑧,
  §11.9, docs/NATIVE.md and MENTL_MEMORY.md's landings all make native
  code a projection of the lowering. A module reader and a translator were
  built before Morgan asked whether the work stood on something the plan
  replaces, and on 2026-11-13 they were removed. What arrives sooner does
  not choose a route.
- When a check fails on a landing, compare what the pinned compiler writes
  for the same program before changing anything. A check that fails on the
  same bytes from both compilers is unreliable, and an unreliable check is
  measured (how often, on which condition) and recorded before it is run
  again.
- Never guess a name. `mentl where FILE NAME` says only where a name
  stands, so a guess that misses costs a run and teaches nothing (Morgan,
  2026-11-12, after three such misses in a row). Ask what the compiler
  holds: `"refs of CONSTRUCTOR in MODULE"` for every place a shape is
  taken apart, `"variants TYPE"`, `"decls in MODULE"`, `mentl doc MODULE`,
  or a `??` at the place the value is wanted, read at the caret. Where none
  of them can answer, the question is a verb gap: record it and build it
  ("Mentl builds Mentl", above).
- When a fact moves into the graph, the store it lived in leaves in the
  same landing, with every reader of that store. The verdict-column
  landing's first form wrote
  each claim's verdict at its node and kept the ledger's lists beside the
  column, so every open claim was stored twice and six readers still
  scanned the lists for a matching position. Morgan asked whether it was a
  band-aid (2026-11-13). It was, and the box was rewritten before it
  landed.
- To read the sites that moved a count, ask the candidate about both
  sources instead of comparing two whole answers by hand. Run it in a
  worktree of the committed source for the before side. `mentl query
  src/main.mn "census in MODULE"` gives every shape's count in one module,
  and `"census SHAPE in MODULE.NAME"` the sites in one declaration. The pin
  beside the candidate on the committed source shows what the judgment
  itself changed (2026-11-13).
- A march reading is compared with the boot compiling the same source,
  because the boot's own reading moves when the source does. On 2026-11-13
  seven probe compilers were built to find why the candidate's journal held
  4 entries more than the boot's 13,564. The boot compiling the same source
  held 13,568, as the candidate did: the 13,564 came from a march on an
  earlier form of the source. Before hunting a difference, run both
  compilers on the one source, as the march does (`wt_wheel_root` in
  tools/wt-env.sh).
- Before a chain of boxes for one law, write the law in one sentence and
  one short program for each way the fact can travel, and run them all.
  On 2026-12-11 twelve such programs ran in seconds and found a carrier,
  a function handed to an operation, that the four F9 boxes did not name
  (PLAN §11.B, F9h).
- Measure with the CLI before estimating, and read its whole output.
  Whether F9d to F9g were one missing fact was answered in 15 seconds by
  the caret and `mentl where`, where an hour had been guessed (Morgan,
  2026-12-11).
- Permutation is a standard attack: run a program with its declarations,
  its branches and its handlers in each order. T2's verdict flips with
  the order of two declarations and two branches (2026-12-11). Addition is
  another: add a declaration that nothing uses to a file the program imports,
  and run it again. Each of fifteen tried on 2026-12-26 changed a program that
  was right (PLAN §7, "What a person meets").
- An operator and the operation it lowers to give one verdict. Under
  `with !E`, `([1, 2] >< noisy)` is refused and `fanout_threaded(noisy,
  [1, 2])` builds and leaks (2026-12-11); a charge only the operator
  keeps is a compensation.
- When the right form is declined because the compiler's own source
  makes it costly, that cost is the finding, and the source is what
  changes. On 2026-12-12 a value's place was kept out of its type because
  the compiler names `TList` in 394 places. A pass with a union-find, an
  instantiation and a list of carriers of its own was built beside the
  judgment instead, 1,574 lines with no walk deleted, and was set aside
  (PLAN §4㉞).
- A check that compares two answers is never loosened until it reads 0.
  That candidate's first gate went from 2,722 to 0 partly by rules its
  pass was missing and partly by allowances added to the gate itself
  ("within four links" was one). A gate that has to be shaped before it
  passes is measuring a design that is wrong.
- A session that resumes after a compaction reads what "What to read"
  names before it touches the landing in flight. On 2026-12-13 a session
  resumed from its summary alone and spent a day on the wording,
  transcripts and cost lines of that candidate, whose form
  MENTL_MEMORY.md already calls drift: "a memory landing that adds a
  mechanism is drift".
- A change of one shape at thousands of places is cut into site lists
  that the compiler's own `refs of` writes, one list for each module, and
  each list is worked by one written rule. The session then reads every
  place a value is built, from the patch. K7a changed 3,079 places that way
  on 2026-12-17, and the pin's check found 14 that had been missed, each as
  wide as the wildcard the lists were sorted by.
- A blanket replacement of a constructor's bare name also rewrites a
  string that prints the name. K7a's turned `"TAddr"` into `"TAddr(_)"`
  in one function, and only a read of the patch for changed strings
  found it, since both forms compile.
- A proof says what a program never does, and only running it says what it
  does. On 2026-12-21 the grid controller, whose every claim is proven on
  each build, was run at steady frequencies and was found to cancel its own
  response when the frequency is high (PLAN §7). Before an example is
  shown to anyone, run it at the values its comments name and compare.
- A comment that argues for its code is tested, never reworded. Until
  2026-12-22 one in the verifier said that a value already typed with an
  alias needs no claim where it is used. That is right for a range, which
  was owed where the value was made. It is wrong for a label, since what
  chooses between two values can carry a label that neither of them states:
  `log_line(if password() == "hunter2" { yes() } else { no() })` checked
  clean and logged what the password decided. One test on what the claim
  says replaced the test on the alias's name, and it covers more programs
  with less code.
- A false proof is kept as a fixture from the day it is found, its first
  line stating the right verdict (PLAN §11.B, P13). Until P13 lands, its
  program goes into PLAN §7 whole: programs kept only in a build
  container or a sandbox were lost three times.
- A file's subjects are read from what its declarations need, never from
  the order of its text. On 2026-12-24 a plan for the judgment's file named
  44 subjects by their place in the text, and 43 of them needed each other
  in a ring. `mentl query src/main.mn "needs in MODULE"` gave the plan that
  held.
- Try a replacement at one place before making it at every place. On
  2026-12-24 all 64 hand-written ownership markers of one file were taken
  out at once. 15 of them carried a decision, which `mentl doc FILE` showed
  by printing other heads, and each was put back by hand.
- A check that compares two lists place by place names the first place that
  differs, and the cause can stand far from it. On 2026-12-24 `mentl move`
  refused a cut by naming a comment in the verifier and a library function.
  The cause was a comment at the end of the file the text moved to, which no
  declaration followed: the moved text took it for its own, and every place
  behind it shifted by one. Where a refusal names a place the change cannot
  have touched, look for what moved every place behind it. The verb now lists
  each warning the moved program would newly give, with the word it is about.
- Before a function is called inside an arena, ask `mentl query src/main.mn
  "claim of NAME"`. A function that stores through a stage, as the ring
  finder's did, makes the arena one the judgment cannot prove clean, and the
  board's count of such arenas may not rise. The walk over import lines
  already met each ring, so reading the ring there cost nothing and moved no
  count.
- A refusal that is said once for each of something is tried on two of them
  that overlap, and from each place a person can come in by. Pin 708 found a
  ring of files where its walk over import lines happened to close one. Three
  files that import each other in two rings were then told as a ring of two
  from one file and as two refusals from another, and a ring was said twice
  where one of its import lines was written twice. Pin 709 has the walk work
  out the groups, which are the same from every file (2026-12-25).
- A verb that writes files is run on one file, or in a scratch worktree,
  before it is run on a whole program. On 2026-12-25 `mentl tighten
  src/main.mn` was run to write 13 import lines. The verb applies every
  kind of fix it has, so it also took the written types out of 1,012 heads
  in 68 files, and one of those types carried a proof (PLAN §7).
- Before a function's answer is narrowed, ask `refs of` it and run what each
  reader feeds. The function that listed the files a file reaches had four
  readers. One of them chose the refinements `mentl teach` offers, so
  lesson 7 lost the question the README opens with, until the lesson
  imported the file that declares what it teaches (2026-12-25).
- Nothing edits the tree while a comparison reads it. A before-and-after
  reading of 76 files once reported 21 differences, and most were one
  half-made edit (2026-12-25).
- A rule about a fact is asked where the fact is written, never where it is
  read. Pin 710's first form asked whether a file sees a name at each place
  the name was judged. It refused a handler chain installed from another
  file, since the judgment copies a chain's members for each install, and it
  passed a chain named at an install and a declared record's name, which
  other paths link. Asked where the link is drawn (`first_link`,
  src/infer/ctx.mn), each name is asked once. `mentl query src/main.mn "refs
  of graph_ref_link"` lists every writer (2026-12-25).
- A message that names a command as the fix is tried with that command, on every
  shape the message covers. The refusal of a second import line said to let
  `mentl fmt` delete it, and `mentl fmt` would not write the file where that line
  listed names. The rule behind the message was wrong: the two lines now add up,
  and the formatter joins them (2026-12-26).
- A number written into a box so that a walk ends stands where a rule is
  missing. T5d's box read a path of more than eight steps as the whole value.
  The rule it lacked was that a value met again at a deeper part is unknown
  there, which ends every such walk and needs no number (2026-12-26).
- Before a rule is added to a check, write the simplest program a person would
  write, and try taking a rule out. On 2026-12-30 seven leaks got past the check
  of secrets, and their box gave it one more rule. Morgan asked whether that was
  a bolt-on. The next day one promise taken out of the check closed all seven.
  And a password printed straight to the terminal, which none of the 55 programs
  written against the check had tried, was found to pass.
- "It refuses no right program" speaks of programs that nobody has written yet.
  On 2026-12-31 Morgan was told so of that change, after 66 programs. Then five
  right programs were written that take a user out of a list or out of a function
  handed in, and all five were refused. A smaller form of the change accepted two
  of them, and it was silent on one of the seven leaks. Two forms are compared
  program by program, each named, and never by how many each gets right.
- A box that is found wrong is rewritten before the next build. F5l's box was found wrong
  on its first day. Thirty-eight builds followed against a design that stood in no
  document, and the later ones each added a rule after one program broke: which code is
  sure to run, which chain of calls is shortest. Morgan asked whether that was a bolt-on
  (2027-01-01). The fact at the centre was right, a demand recorded once on the function.
  What grew around it was a second reading of the source, shape by shape, of the kind that
  PLAN §4㉞ deletes. The sign to stop on: a new build refuses a right program that the pin
  accepts, and the fix in hand is one more rule.
- Before a pass is called hung, time the same work with the compiler that
  passed before. On 2027-01-01 a landing pass was stopped in its eleventh
  minute because an earlier pass had judged the same folder in six. The
  machine had slowed after a restart, both compilers took nine minutes there,
  and the pass had to be run again.
- Weigh a repair of a mechanism that the plan deletes against replacing it.
  F5l repaired one rule inside the verifier's walk over the syntax. It took
  about fifty builds and left four places where a claim is decided in two ways
  (PLAN §7). K7b, which deletes two such walks, had stood built since
  2026-12-17 behind a count whose limit could not rise (PLAN §4㊹).

## Conventions

- Never credit an AI model in a commit, and never put a model identifier in
  any file.
- Comments say what the code does and why, in plain English, as the
  developer would explain it. A name in backticks is a reference and must
  resolve to a declaration visible from that module. Leave history to git.
- Run nothing beside a landing pass or a profile, because they measure.
  The session runs every pass as `flock -x /tmp/mentl-gate flock -x
  /tmp/mentl-quiet mentl land`. Every other compiler-sized command starts with `flock -s -n -E 75 /tmp/mentl-gate
  true && flock -s -w 540 -E 75 /tmp/mentl-quiet flock -w 540 -E 75
  /tmp/mentl-slot-$((RANDOM % 4 + 1))`: four slots outside a pass, none
  during one, and exit 75 means wait. A slot is one core. The largest
  compile, `mentl check src/main.mn`, keeps one core busy for 13.5
  seconds and peaks at 812 MB resident (the build container, 2026-12-07).
  That container has 4 cores and 15.0 GiB free of 15.7 GiB, so four slots
  fit in it with 11 GiB to spare. Morgan's machine has 4 cores and 1.9 GiB
  free of 7.6 GiB with two browsers open (2026-12-06), so only two fit
  there, and a session on it writes `% 2` in place of `% 4`.
- Decide what a measurement can decide: answer a design question with the
  nine questions and by running the artifact, and write the answer into the
  box. A question about what the language should mean is
  Morgan's. Ask it with the alternatives and the measurements, and never
  write it down as decided.
