# Mentl — PLAN.md

MENTL_MEMORY.md, the memory north star, takes precedence over this document.

> **The three documents.** `CLAUDE.md` says how to work on Mentl. This file
> holds the design and the working plan: the thesis, the kernel, the
> decisions already made (§4), where the code still falls short of the
> design (§7) and the one list of open work (§11), which opens with the
> boxes in the order they run. `docs/SYNTAX.md` is the authority on how
> Mentl code is written. Each fact is written in one document, and the
> others point to it. CLAUDE.md is read whole. This file and SYNTAX are read
> in parts, through the map that `mentl map` builds from their headings.
> History is `git log`, and the chain of pins is in `boot/PROVENANCE.md`.
> The board's numbers come from the compiler's own commands (`mentl land`,
> `mentl verify`) and are never written in this file. When a box lands, the
> same commit deletes it from §11 and brings §7 up to date.
>
> **The plan lives here and nowhere else** (Morgan, 2026-11-10). No session
> keeps a plan in a tool's plan file, a scratch directory or a
> conversation. What is decided goes into §4, what is open into §11, what
> falls short into §7, and what a session learned about method into
> CLAUDE.md, in the commit that learned it. MENTL_MEMORY.md is never
> edited, so its list of landings is read with §7 beside it: of that list,
> M1 and M3 are built, M2 and M4 in part, and both of its "other open
> landings" are built.

## Where the work stands

Every landing's commit keeps this screen current. A session that has lost
its context reads it first, then the parts CLAUDE.md's "What to read" names.

- The pin is `25b1787540f3` (pin 699, F11c: a list stage has nothing in it that
  can stop a program, and a join of two lists keeps every value), on
  wasmtime 36.0.17. `mentl land --quick` says where the tree stands against
  it.
- The pin was reviewed on 2026-12-05, after five landings another model
  made (F1, F5a, F2, F8 and F3c, pins 675 to 679), with 51 programs
  written to break them. F5a and F8 held. Five checks let a program past
  today (§7): a negation through a recursive pair, information flow
  through an operation's answer or a handler's state, a list an arena
  frees while older memory points to it (F3c's own, in six programs), a
  handler arm's write, and a stated range. The wheel also moved away from
  the five operators: `|>` sites fell from 1,100 to 1,049 and `match`
  sites rose from 6,769 to 7,109 between pins 674 and 679, and the board's
  comments say counts were paid by walking lists by hand. An L1b build
  the same model left in the working tree is held as a stash and is not
  landed. §11.B holds the order Morgan approved that day, which closes
  the wrong proofs first. Its first landing, R1a (the library's walks
  state their position), was built and measured the same day and held:
  its landing pass showed a sixth wrong proof, a function with a
  precondition handed through a handler, which the trap of the library's
  own walk had hidden since 2026-10-22, and a correct program the row
  check refuses. T5 closed the first on 2026-12-06 (pin 681). On
  2026-12-07 six more programs that `mentl check` accepts and the run
  breaks were found while F9 was measured. Two hand a function whose row
  is still free to a parameter whose type closes its row, and F9a closed
  them the same day (pin 682). Four store a function in a field through a
  function polymorphic in its row. F9b and R1a landed together the same
  day (pin 683): every function a constructor stores in a field adds its
  row to the field's row, in any order, so the correct program is
  accepted, and the first of the four is refused. The other three wait
  for F9d and F9e. The cells those rows are kept in cost the compiler
  compiling itself 5 KB at its peak, and the same landing pays for them:
  the e-graph's saturation pass reclaims its scratch when it ends, so that
  peak falls by about 8 MB (§7). While F9b was built, four more programs were found,
  each judged the same way on pin 682: two that build and break when
  run, and two correct programs that are still refused (§7, §11.B). On
  2026-12-06
  Morgan asked for the boxes to be built by agents, at most ten at a
  time, with the session designing and landing them one at a time (§4㉖),
  and for the count of values the verifier cannot place to be held
  against the pin on the same source (§4㉗, built as P9, pin 680). The
  same day, programs written to break the label check found sixteen that
  `mentl check` accepts on pin 681 while the run hands the untrusted
  string to the trusted sink, and fourteen it leaves pending (§7). On
  2026-12-07 ten of them were measured again with probe lines in the
  label check, which showed where each loses the untrusted value, and
  K1b, K1d, K1e, K1f, K4a and T1c own them (§11.B). P10 was measured the
  same day, and its box holds the design Morgan sees before it is built:
  a battery judges the library once and each fixture in a fork over it.
  On 2026-12-08 the oracle was asked for each expression of two of the
  compiler's own modules as a hole: it writes back 2 of src/board.mn's
  201 and 48 of lib/lists.mn's 634, and it never offers a call that takes
  arguments. L1b, which builds those calls, was built side by side with
  the soundness chain (§11.B). Its first build stopped the same day,
  since it failed three of the box's own measures, and the box was
  rewritten with the decisions its first text left open, the one about
  effects by Morgan (§4㉘). The same
  day the format check that every landing pass
  runs fell from 93 seconds to 5 for src, lib and examples (P11, pin
  684). The library's `join` now packs its parts into one flat string,
  and `replace`, `split` and `str_contains` read a string built by `++`
  once. Before, the formatter's own render was a tree as deep as the file
  had statements, and the lexer descended that tree at every byte it read
  back. On 2026-12-09 L1b's second build stopped again, at three of its
  measures, and one of its trial compilers could not start. The cause
  was the compiler's own size: its per-function records, laid from
  address 4,096, had 81 places left before the strings at 65,536, and
  nothing checked that limit. F10 (pin 685) lays the records after the
  strings and walks a module's declarations in one stack frame, so
  programs of 7,801, 12,001 and 40,001 functions build and run. L1b's
  third build landed the same day (pin 686). At a hole the compiler now
  offers calls and constructions with their arguments. Asked for each
  expression of lesson 8, src/board.mn and lib/lists.mn, it fills none
  with something the author did not write, where pin 685 filled 4, 9
  and 59 wrongly, and tests/proposals/written-back.mn's `speed(d, t)` is
  written back. A candidate that adds effects to a function that states
  none says which, and names the clause that would keep them out. On
  2026-12-10, measuring P10a found one more program that `mentl check`
  accepts and the run breaks: an arm that calls its own parameter was
  graded by a module function of the same name, and the program ran to
  3 where its value is 4. It also showed a session grading an arm from a
  rewrite it had dropped. P10a landed on 2026-12-11 (pin 687) and closed
  both: an arm is graded once, and the functions it calls are the ones
  their names resolve to where it stands, so the program runs to 4 and
  the session's caret says what a cold compile says. A fork may now mint
  a module node, which P10c needs. On 2026-12-11 Morgan delegated the
  direction of the next stretch, and its order stands in §11.B: a root
  that ends in an unknown variable is held on the board (P12); the
  carrier the direction found, a function handed to an operation, which
  loses its effects with a fully known root, is closed (F9h); F9d is
  built whole, ending with that root as a refusal; then F9f, T2, and F9e
  with F9g. F3d, R2 and P13 are built beside the chain. Each of the
  direction's measurements was repeated on pin 687 under wasmtime and
  holds. P12 landed the same day (pin 688): the board counts the
  programs the judgment accepts while their `main` holds a variable it
  never decided, by the place it stands, and each battery holds its own
  fixtures to a ceiling. Four correct fixtures end in an open tail, the
  finish line F9d reads; measuring them found a fourth place, a
  parameter of `main` nothing decides (R3), and the compiler's own
  collectors of free variables publishing rows that disagree (§7, T2).
  F9h landed on 2026-12-12 (pin 690): a handler's type carries what its
  arms perform, `Handler(Run(e), a, () -> () with e)`, and each install
  reads its own copy, so `fn main() = run_it(() => op()) ~> runner` is
  refused, naming the install, where pin 689 built it and the run
  stopped for E. Building it found that `unify` passed over every join
  with a row cell on its first side, 8,335 of them over the wheel and the
  batteries, and five routes of the same leak it does not close, each a
  box of its own (F9i to F9l, §7).
- An audit on 2026-12-12 measured the work's course on pin 690. The
  compiler compiling itself peaks at 277,684 KB in 10.6 seconds, where
  August's pins peaked at a median of 2,292,764 KB, though the module it
  emits grew from 415,923 lines to 838,971. Its arena line peak rose from
  270,312 KB at the end of October to 292,162 KB, one small dated
  allowance at a time. The open work
  grows faster than landings close it: §11.B held 26 items on 2026-12-05
  and 41 on 2026-12-12, while 11 pins landed, and §7 held 45 entries
  on 2026-11-10 and 81 now. Of the 39 pins since 2026-11-06, 13 close a
  wrong proof, 10 more make what the compiler proves more precise, and
  none is one of MENTL_MEMORY.md's landings: M1,
  M3, M4 and part of M2 landed between 2026-10-29 and 2026-11-05, and M5
  to M11 have not started. The verbs' defects §11.5 recorded on
  2026-11-09 are still open, and no box owns them (§7 has the profile and
  the cost of a question).
- The same day the session measured why the compiler cannot place 30,336
  of its own values (§7). The judgment never records where a value's
  memory lives, and a walk after it rebuilds that from the syntax, giving
  up at a part of a parameter, an operation's answer and what a function
  argument returns. That covers the library's own stages, such as `fold`.
  Morgan decided that where a value's memory lives is a fact the judgment
  writes (§4㉝) and asked for it to be planned and built. Its chain, K7,
  stands first in §11.B, ahead of F9j, and replaces K1c, K2b, the first
  half of M2, F3d and the memory half of K1b. Two candidates were built
  as a pass that runs after the judgment, and both were set aside. A
  review showed that the first placed values wrongly where its census
  could not see. The second (2026-12-13) placed every value of the
  compiler's source with both of its own gates at 0, and on 2026-12-16
  it was set aside before it was pinned: it was a second copy of what the
  judgment's unification already does, 1,574 lines added with no walk
  deleted (§4㉞). K7 is cut again in the judgment's own form (§11.B).
  On 2026-12-17 its measurements were taken and its box written: a place
  is a part of each of the eight types whose value is a pointer, carried
  by the judgment's own unification, in three landings. K7a, the slot for
  the place, landed the same day (pin 691). K7b, which fills it and
  deletes the verifier's walk, was built the same day and lands after F11
  (§11.B): its code calls list stages that are charged for checks the
  library makes inside its own bodies, where no caller can prove them, and
  the same library formed a list's length with no check at all. F11a
  landed the same day (pin 692): the compiler projects `Alloc`'s
  `exhausted`, the stop a list's length past what memory holds performs.
  F11b followed (pin 693): a list's length is checked in one place where
  it is formed, so a list doubled by `++` 28 times stops the run saying
  memory is exhausted, where pin 692 built it under `!Trap` and wrote past
  an 8-byte allocation. Its landing made every call that may allocate a
  place where the run checks whether to unwind, in every program that
  opens an arena: the compiler's own module grew from 840,622 lines to
  965,131. The arena answers `exhausted` by forwarding it, an arm that
  never ends, and the compiler graded such an arm as one that abandons
  its body. F12 landed the same day (pin 694): an arm each of whose paths
  calls an op the compiler projects as the machine's stop is graded
  `Stops` (`->!`) and unwinds nothing, so the compiler's module is 841,209
  lines again, it executes 5.3% fewer instructions compiling itself than
  pin 693, and lesson 11, whose only handler of `fail` stops the run,
  compiles with no unwinding check where pin 693 wrote 70. L4 followed
  (pin 695): `mentl query FILE unwinds` names each op whose perform may
  unwind and each handler's arm for it with that arm's own mark, the
  question F12 had answered by reading the emitted module by hand. On the
  compiler's own source it names `fail`, `choose` and `asm_refuse`. F12b
  followed on 2026-12-18 (pin 696): an arm that gives its install a value
  on one path and resumes on another keeps its continuation as a record,
  so `(ask(true) + 100)` under `ask(c) => if c { 7 } else { resume(1) }`
  answers 7 where pins 693 to 695 answered 107; making or naming a
  function no longer counts as calling it, so the arms pin 694 refused
  with an internal error run to 42; and a helper called at an arm's tail
  is read in the scope each of its tails stands in, so a local that
  shadows its parameter no longer passes for it. Of 228 programs written
  to break the new grading, pin 696 answers 208 as their first lines
  state, 66 of them ones pin 695 answers wrongly. It answers the other 20
  as pin 695 does: 7 state an answer the language does not give or
  accept a refusal it gives, and 13 meet four older defects that §7 now
  holds with their programs (a row the F9 family binds too early, a
  default read in the caller's scope, a handler of `trap` whose arm never
  runs, and an unwind that crosses a frame which does not check for it).
- Sessions run in the build container and, since 2026-11-12, on Morgan's
  own machine, where the Daisy Seed and its probe are on the desk. §11.B's
  N0 to N4 say what each machine holds.
- A Mentl-written image runs on Morgan's spare
  Daisy Seed since 2026-11-12, loaded into its memory by the probe: the
  first step of N1 (§11.B). The chip's code comes from the native
  projection, after the keystone and the memory landings (§4⑱); a
  translator from WebAssembly, built first, was removed on 2026-11-13.
  Since that day each battery writes its modules under the fixtures' own
  paths and runs in a lane of its own. The work is T1 (a stated claim is
  proven or the program does not build). Its first step, the debt
  measured by kind, was taken on 2026-11-13 and found eight calls in the
  compiler's own lexer that hand an unproven position to a read with no
  check. The same day the graph came to hold the only record of a claim
  (§11.10): each claim's verdict is written at its node, and the caret,
  the editor, the audit, teach and the gate read it there. That evening
  the plan's three orders became one (§11.B), in which every landing reads
  only what earlier landings carry. Its first two landings came on
  2026-11-14. F4: a sum that can wrap proves nothing. G1: a proof says
  what it stood on, so the guard a held claim carries goes to each
  parameter whose precondition the proof needed, and `!Trap` is refused
  where a caller does not prove one. F6 and F7 followed on 2026-11-15: an
  alias may name another alias in any order of declaration, and a claim
  about an `if` or a `match` is decided at each branch for one part of the
  value and through a `let`. T1a followed the same day: the lexer states
  its positions where they are made, and eleven of its twelve open
  position claims are proven; the twelfth closed with F8. The gates came
  next. P3a landed the same day: a verb says its answer through the two
  writers its caller installs, so `mentl test` can run a verb and keep
  its text. P3b followed: what a command prints is a fixture's contract,
  kept in a transcript that `mentl test` replays and `mentl test --write`
  writes. P3c moved the frontier gate's 56 legs that read a verb's text
  on one fixture into 17 transcripts. P3d followed on 2026-11-16: the
  filesystem is installed once, at `main`, and a transcript keeps what
  its commands write in memory, so `fmt`, `tighten`, `accept`, `rename`
  and `new` run in one. P3e followed the same day: a program reads its
  input through the `Stdin` effect, and a transcript gives a command its
  input, so `mentl edit` runs in one. P3f followed on 2026-11-17: `mentl
  session` and `mentl mcp` serve the project a person names, and a
  transcript changes a file between two of a command's reads, so a
  session that follows an edit runs in one. P3g followed the same day: a
  module is written through the `Filesystem` capability, so a transcript
  keeps the module an mcp proposal proves and never reads the medium's
  hidden files from the host. P3h followed the same day: every program the
  frontier gate compiled and ran for its exit is judged by a battery from
  its own first line, and builds as written. P3i followed the same day:
  what the gate read off a command's answer on a committed program is a
  transcript, and no leg is declared failing in advance. P3j followed on
  2026-11-18: a battery runs over only the files its saved verdict is
  keyed by, so a change to an example one of its transcripts reads is
  judged again. P3k followed the same day: three of the gate's checks of
  the compiler itself are carried by the medium, the march's bound, a test
  program and a transcript. The rest of P3 waits on what its legs need
  (§11.B, P3); P4, P7 and P5 follow.
- Morgan's word of 2026-11-19: the work is led by MENTL_MEMORY.md, the
  five operators and the thesis, and the instrument, the buyer's evidence,
  the gate and the Daisy follow from doing those right (§4⑲ to ㉑). That
  day the board's largest count was read on pin c866711ba72e, and it is
  one missing fact. `mentl query src/main.mn "census unplaced"` lists
  31,998 values, which trace to 16,563 distinct places where the walk
  stops: 12,927 values are parts of a value taken apart (4,653 places),
  12,763 are answers of calls (7,692 places, 2,107 callees), 2,669 are
  answers of effect operations, 1,408 are field reads, 1,264 are out of
  sight and 759 are answers of stages. The calls lead with `list_index`
  (661 values), `fold` (392) and `flat_map` (376), and `mentl query
  src/main.mn "claim of list_index"` answers `returns: older` and `holds:
  older`, as it does for `fold`, `flat_map`, `find`, `drop_last`,
  `wmap_get` and `pt_get`. A list's element has no place, so everything
  read out of a list, and every pattern over it, is unplaced. Because that
  limit may not rise, landings since 2026-11-12 have avoided records,
  options and pipelines (CLAUDE.md, "Hand words"), and the wheel holds
  6,755 `match` sites against 1,100 `|>`, 5 `<|`, 5 `><` and 1 `<~`
  (`census`). So §11.B's F3, in which a list says what it holds, is the
  next wheel box to make exact, and no reader of stage 5 stands before a
  memory landing that does not read it. The same day's `mentl march`
  printed the columns: 74,351 leaves of 64 cells, about 19.6 MB of the
  286,203 KB line peak, of which the eight sparse columns (verdicts,
  claims, late, instances, gates, perform_installs, arena_roots, births)
  hold 2,087 leaves, about 0.55 MB. That is what F2 buys today, so F2
  comes before F3 only if F3's own column measures over the line-peak
  limit on a probe compiler. It also printed 56,868 arena exits, 0 kept,
  302,606 KB moved at exits and a journal high of 13,707 entries.
- H1, the first host box, landed on 2026-11-19: a lesson plays in the
  page. Run on lesson 1 compiles, assembles and runs it in the browser,
  then plays the WAV file it wrote and draws its wave, with play, stop and
  a saved file. `bash tools/ide-gate.sh` holds it with a sound leg:
  144,000 frames at 48,000 a second in 2 channels, the left channel
  crossing zero upward 220.0 times a second. Three testers ran 40 cases
  against the built page and found five defects, all closed: a run that
  trapped was called a run that finished; Run pressed during the editor's
  check did nothing and said nothing; the idle formatter erased a shown
  refusal; play, stop and save could not be reached by keyboard, so Escape
  and then Tab now leaves the editor (new behavior, Morgan's to confirm);
  and ide/README.md quoted timings the page does not show. The documents
  that said the page cannot run a program, and the three wrong counts of
  the course's lessons, are corrected.
- F3a landed on 2026-11-20 (pin 67e006a75b26): the judgment reads soundly
  what a value may hold inside an arena. Programs written to break F3's
  first step had shown the pinned compiler's memory proof wrong in nine
  shapes. In two, a list stored into older memory was freed at the
  arena's exit and the program ran to a wrong value with no message; in
  seven, the run stopped at the arena's own check. Ten fixtures in
  tests/micros now run as they state. The values the verifier's walk
  cannot place fell from 31,998 to 31,240. Testers ran 313 programs
  against three probe compilers, and found two older shapes of the same
  false proof, a handler's arm that writes what its operation is handed
  and a closure called from a fanout branch, which stand first in §11.B's
  order now (§7). The sound reading refuses six of their programs that the
  pin built, each declaring `!Mutate` or a race-free parallel fill over
  rows its own function built, until F3's column records what a store
  put there (§7).
- H3, a host box, landed on 2026-11-21: one convention for versions and
  names. The medium's version is its pin, `pin 674 · 8a201af57d54`, and the
  page's header shows it for the compiler it loaded, or `candidate ·
  <hash>` for one no pin names (`bash tools/ide-gate.sh`, its pin leg). A
  landing has one name, its letter and number, and the letters are listed
  at the top of §11.B: Box 1 is T3, Box 2 is L1b, Box 6 is P8, and the
  module-value fix is F5a. A thread is a projection of the schedule (§4㉒),
  so P5 moves the gates to the newest engine with lesson 10 unchanged.
  Every command README quotes was run again on the pin; one answer had
  gained a line and is updated.
- F5a landed on 2026-11-27 (pin 676 · 187f32d249fb): module values initialize
  in dependency order along the shared reference reach walk moved into
  src/graph.mn (`ur_walk`, K1 step 1), ties kept in source order, and cycles
  are refused with `E_ModuleValueCycle` naming every step of the path,
  since L5a at the reference that closes the circle
  (`tests/micros/mn-module-let-order-*.mn`,
  `mn-module-let-closure-no-cycle.mn`, `mn-module-let-cycle-*.mn`,
  `mn-module-let-self-cycle.mn`, and
  `mn-module-let-cycle-through-fn.transcript`). Rest patterns (`PartRest`)
  place as their own allocation joined with their whole's memory
  (`part_roots`), `str_concat_all` proves its index reads through `xs[i]` and
  stops using `Trap` (upgrading `tests/frontier/mcp.transcript`'s library
  proposal from `PENDING` to `PROVEN`), and `compute_value_let_order` and
  `root_settle` reclaim their scratch in root-free arenas (`CsCallClaim`
  644 -> 642, `CsSilentTrap` 3,088 -> 3,068, `CsUnplaced` 30,392 -> 30,200,
  line peak 288,494 KB against boot 288,586 KB).
- F1 landed on 2026-11-27 (pin 675 · 7ce245201fd2): a claim names the node
  where it is stated (`ClaimAt.said_at`), so no reader compares spans to find
  a node's claims and a `let` annotation attributes its claim to its
  annotation node (matching return annotations). `mentl query
  tests/micros/mn-claim-said-at-let-div.mn traps` reports the division as
  proven through calls instead of conflating it with the `let` annotation's
  open claim, and the values the walk cannot place fell from 30,404 to 30,392.
- F3b landed on 2026-11-21 (pin 8a201af57d54): an element read out of a list
  is a part of the list. `mentl query src/main.mn "claim of list_index"`
  answers `returns: part of parameters 0` where it answered `older`, and
  the values the walk cannot place fell from 31,240 to 30,404. An answer
  that names one of the first four parameters is a shared value, which
  keeps the claims' memory under the line ratchet. The testers' 313
  programs answer as before. `fold`, `flat_map` and `find` still answer
  `older` on pin `40d32798f19e`, after F3c built the column of what a
  store puts into a list; a stage's answer is placed when its summary is
  read with its function argument's (§11.B, K2b). Building F3b also met a
  false proof, a module value read before it is set, which F5a closed.
- The fanout branch's fix landed on 2026-11-20 (pin 087e88858d71): a closure called from a `><`
  or `<|` branch inside an arena roots the arena its write predates. On the
  pin before it, `mentl check` accepted such a program and `mentl run`
  stopped at the arena's own check, and a function whose closure wrote its
  parameter from a branch had a claim saying it wrote nothing. Six
  fixtures in tests/micros run as they state, and the testers' 313
  programs judged again on both compilers changed in exactly the seven of
  this shape, each from wrong to right. The handler arm's shape of the same
  false proof waits for K4 (§7).
- H2, a host box, landed on 2026-11-20: a quoted answer opens in the page
  at its caret. `?at=` and the argument `mentl` takes opens a program in
  Mentl Space with the caret there, the address bar follows the caret, and
  a visit with no link opens lesson 1. README and SYNTAX link the eight
  answers they quote at a caret, and the page serves the grid controller
  and its refused twin. `bash tools/ide-gate.sh` holds it with a link leg.
  Building it showed that the page's session had been started on no file,
  so it served only a main.mn and every lesson was answered by a fresh
  compile, about 260 ms a caret move; the session is now started on the
  program in the editor, and a lesson's caret move takes 5 to 11 ms.
- The two things everything is built toward (Morgan, 2026-11-12): one
  exploration that proposes proven edits at every place a program lacks
  something, on every core (§4⑰), and audio on his Daisy Seed (§4⑱).
- Morgan's word of 2026-11-12: the builder has full permission to shape,
  design and implement the medium; main follows every green pin; the
  engine is the newest stable release; work that serves none of the five
  properties of §4⑭ waits.
- Decided by Morgan on 2026-11-21: a thread is a projection of the
  schedule, read from what the target offers (§4㉒), so wasmtime 47's
  removal of wasi-threads changes no program; and the medium's version is
  its pin, written `pin 674 · 8a201af57d54` (§4㉓).
- Decided by Morgan on 2026-12-05, by accepting the builder's
  recommendation: a call that holds `??` is read by the type the judgment
  solves for it (§4㉔), which settles `??` in a constructor's field.
- Decided by Morgan on 2026-12-08, by accepting the builder's
  recommendation: only what the author states limits a proposal, so a
  hole in a function that states no row admits any row, and a candidate
  that adds effects to the function's row says which and names the
  clause that would keep them out (§4㉘, built as L1b, pin 686).
- Decided by Morgan on 2026-12-11, by accepting the direction he asked
  for: a handler is declared at module level, and one written in a
  function body is refused with the module-level form proposed (§4㉙,
  R2); a negation reads an effect instance's arguments, so `with !E`
  does not hold over a row that carries `Run(E)` (§4㉚, F9i); and `main`
  owes nothing the judgment has not decided (§4㉛, P12 and F9d).
- Decided by the builder on 2026-12-12, after Morgan said to design the
  next stretch here rather than in a second session: a function's row is
  instantiated wherever the function is used (§4㉜). A declared type's
  function field takes its row as a parameter of the type, which changes
  a sentence of SYNTAX and folds F9e, F9f and F9g into F9d, and a
  handler's scheme is instantiated at each install from the performs it
  answers (its residual's half built as F9h, pin 690). Morgan reverses it
  by saying so.
- Decided by Morgan on 2026-12-16 ("yes make them tests, now build K7
  the right way"): a program that gets past a check is a failing test of
  the mechanism that owns it, and no box of its own, as §11's rule for a
  false proof no real program reaches already said (§4㉞). F9i to F9l and
  K4a are tests of K4, the index of the install that answers each
  operation. K1b, K1d and K1e are tests of K4 and K7. K1f is a test of
  the label check's own form. §11.B keeps each entry's programs and
  builds none of them as a box. K7 is built first, in ㉞'s form.
- Decided by the builder on 2026-12-17, at Morgan's word that the most
  elegant and developer-friendly form, and what the ultimate language
  would do, decide: a sequence is built by one literal with parts,
  `[...a, x, ...b]`, and `++` leaves the language (§4㉟); a byte is an
  `Int` that stays between 0 and 255, stored by that range, with no
  conversion and no run-time check (§4㊱). Morgan reverses either by
  saying so.
- Decided by Morgan on 2026-12-21: a program that holds `??` runs while it
  is being written, once for each answer that fits, and the person chooses
  by listening, looking or comparing (§4㊲). The compiler's part is L5a to
  L5c and the page's is H4 (§11.B). The same day he asked for the memory
  design to be checked against programs written to break it and against
  published work. MENTL_MEMORY.md's law stands, and it lacks three
  sentences, each found by a program (§11.16). The programs are in §7,
  "Memory".
- L5a landed on 2026-12-22 (pin 697 · d123159b83bc): an answer the compiler
  offers at a `??` is called proven only when every claim that waited for
  the answer, and every claim the answer raises itself, holds with it
  there. In `let power: Percent = gap |> ??`, a rule that can answer 2000
  is refused, and the refusal names the claim and the line that states it.
  66 programs were written, one for each way a `??`'s answer can reach a
  limit, a promise or a type. Pin 696 offers a wrong answer as proven in
  43 of them where `mentl check` itself can tell that it is wrong; this
  pin refuses it in 30, and §7 holds the other 13. The same landing closed
  two older gaps. A value that two branches choose between is asked for
  its label again where it is used, so a password that picks which of two
  public texts is logged is refused. And module values that define each
  other are refused at the reference that closes the circle, where pin 696
  stopped with a trap of its own on some of them.
- L5b landed on 2026-12-22 (pin 698 · 0df7e716e1a5): a person can keep any
  answer the compiler offers. Where several fit a `??`, `mentl accept
  FILE:L:C` lists every one and `mentl accept FILE:L:C ANSWER` writes the
  one that is named; where a declaration's next annotation is a choice, the
  same command takes it. The page shows each answer as a button beside what
  its function is for. The caret and the page of pin 697 showed at most five
  of them, as prose, and no command wrote one where several fit. `mentl
  edit` and `mentl accept` had each decided an accept in code of their own
  and disagreed at a tie; both now call one function.
- F11c landed on 2026-12-22 (pin 699 · 25b1787540f3): `map`, `filter`,
  `enumerate`, `zip`, `take`, `drop`, `unique`, `flat_map` and `partition`
  never use `Trap`, so a function that pipes a list through them can promise
  `with !Trap`, which pin 698 refused. Each adds to one list with `++`, where
  it filled a buffer at a count the library checked. The compiler's own
  places that can trap with no claim fell from 2,095 to 958. The same
  landing closes a wrong answer: a list of `Float` that a stage made, joined
  with a written one, was read at the wrong width by the next stage, so
  `made() ++ [3.5] |> find({ x => x == 3.5 })` answered `None`.
- Open decisions of Morgan's: the one-line license statement; the
  direction's proposal that one rule at the root refuse an unknown row
  variable, a pending claim and a hole alike, which would make §4㉛ and
  T1 one check; and whether an alias that names itself, `type Tree =
  [Tree]`, means a recursive type. Such
  an alias is refused as an infinite type since 2026-11-15
  (tests/micros/mn-alias-names-itself.mn), and stays refused until he
  says. One more since 2026-12-21: what the grid controller's battery
  should do when the frequency is high (§7, "Claims and proof").

---

## §0 · What Mentl IS — the thesis (the north star)

**Mentl closes the gap between what a person means and what they are forced to
write.** The bugs, the complexity and the frustration of programming come
from that gap. The first manifesto named it on 2026-03-15, and the goal has
stayed the same since. A programmer thinks *"this reads a file, parses it, and
might fail"*, and the language makes them write out async-ness, borrows, error
boxes and lifetimes. The language requires this ceremony to make up for what
its compiler could have worked out. Mentl does not close the gap by hiding the
complexity or by dropping the types. It closes it with better inference. The
medium records every fact it can prove (the types, the effects, the
ownership, the refinements, and the reason for each), and the author writes
only their decisions: what this code must never do, what bound a value keeps,
and what width a number needs. The aim is a tool that helps people think and
does not make them write more than they mean.

Mentl is designed as a **medium**, not as a programming language with a list
of good features: a developer working in it should see their program and not
have to think about the language. At any position in the code, the medium
says what is true there and why. At a hole, it proposes the next edit it can
prove. When two proven edits mean different things, it asks the one question
that tells them apart instead of picking one. Learning Mentl also teaches
programming. The programs are the means, and the aim is to make the person a
better developer.

Closing the gap means reaching five properties:

1. **Proof beats review**: the medium either proves what you claim or refuses
   it, and nothing unproven runs. So whether a program does what its author
   meant never depends on someone reading it closely. Review can give
   assurance only up to some limit, and proof has no such limit. A person
   sees it as `mentl check examples/grid/station.mn` printing nothing: every
   claim the grid controller states is checked on each build, through every
   function it calls. `main` declares `!Trap`, so nothing from reading a
   line to printing its decision can stop the program with a failed check,
   and `mentl audit examples/grid/station.mn` opens by saying the module is
   trap-free. The same line says it is not proven to always finish, and
   running out of stack or of memory is outside what `!Trap` covers (§7).
   The copy that reads a price inside the decision does not build.
2. **The negative is provable**: people often mean "this never touches the
   network" or "this never allocates", and no mainstream language lets them
   say it. `!E` says it, and it holds under polymorphism. The absence it
   proves takes the identity of each handler and install into account, holds
   under modality and over time, and is proven per instance
   (`!Sample(44100)`). This is the most underrated part of Mentl. A person
   sees it as `mentl why examples/grid/station.mn decide Network` answering
   that `decide` never uses Network, and as lesson 6 of the course refusing a
   44.1 kHz stage reached from a 48 kHz chain, naming the declaration where
   the other rate enters.
3. **Intent is lossless**: the Reason chain records why every fact holds, and
   it can be followed back to the decision that produced the fact. Nothing the
   author meant is lost between the source text and the machine code. A
   person sees it as `mentl why` walking any effect in a row back to the
   operation and the calls that carry it, and as `mentl rename` rewriting
   every use, label and comment mention through the same edges.
4. **Computation is durable**: a running computation is a value. It is a
   multi-shot continuation, and it is saved by copying the memory image. A
   person sees it in the course's twelfth lesson: `mentl run
   examples/pulse/course/12-resume.mn` renders two seconds of a piece and
   saves its image, and the same command with `resume` reads the image back
   in a second process, whose clock stands where the first one stopped, and
   prints a file byte for byte equal to lesson 11's one-process render. The
   frontier gate's arena leg saves from inside an open arena and resumes the
   arithmetic it was in the middle of
   (tests/frontier/arena/persist-resumes-outside.mn).
5. **Systems explain themselves**: at any point in the code, the cursor shows
   what is currently true there, so the medium answers the question and the
   author does not have to work the answer out. A person sees it at a hole:
   `mentl examples/pulse/course/08-hole.mn:50:76` proposes the one stage that
   fits, `mentl accept` writes it, and where two candidates both prove, the
   cursor asks which one the position means instead of picking.

**What follows, but is never the goal.** A medium that proves what it runs
and never loses intent does both for every author. Code that a person did not
write (a teammate's, a dependency's, a plugin's, a model's) goes through the
same proofs and the same refusals. So trustworthy machine-generated code is a
consequence of building the ultimate language for people. It is never a goal
beside that one, and never the headline (Morgan, 2026-10-09). The same design
choices keep coming out of three separate questions: what makes Mentl
*ultimate*, what *people* need, and what is best for *the makers*. The
Carried-Truth Law applies at three scales. Mentl's kernel never substitutes a
made-up or recomputed value for a fact it can read live. Software must never
act on an intent its author did not state. Claude must report the reasoning
it actually has, and never claim more confidence than that reasoning
supports.

**Origin and purpose.** Everything in the design is generated from the
kernel: one graph, two operations, and `!Outside`. The purpose of the design
is the person. When proof conflicts with convenience, proof wins, because a
proof serves the developer better than a convenient but false answer. Every
description of Mentl starts from the developer at the keyboard. A sentence
that leads with machines has turned the thesis upside down, and
`tools/doc-truth.sh` checks every document a reader meets first against §0's
first sentence.

**The scope of `!Outside`** (§1) is **toolchain reflexivity**: every means of
improving the medium is already inside it. It does not cover the **intent
space**, because specifications start in a person's head. Nor does it cover
the **capability space**: by Rice's theorem the checker can only be sound and
incomplete, and it records what it cannot decide as explicit `V_Pending`
debt. One named piece is still outside: the correctness oracle, which becomes
internal as §11.2's evaluator. An external solver does not count as outside.
Verify's search is the medium's own (§11.8), and a solver outside the medium
is only a proposer whose certificate the kernel checks, just as it checks a
model working behind `Synth`.

`!Outside` is not a runtime effect like `Alloc`, `Thread`, or `Flow`. It is
the verdict on whether the existing medium is closed: if improving Mentl
still requires a tool, server, verifier, proposer, transport, memory model,
or build step outside Mentl, that gap is still open. Closing it means moving
that piece into the graph, the rows, `~>` handlers, `TCont` worlds, `mentl
space` or image columns, and never adding a separate feature named Outside.

---

## §1 · The fixed point — `!Outside`

A tool can be surpassed when the means of improving it lie *outside* it: to
beat X, you write Y. The ultimate medium has nothing outside it. The compiler
is a handler on its own graph (it is self-hosting). The IDE is a projection.
The proof system is the kernel. The oracle is incremental computation plus one
cached value. Even *designing* the medium is a `<~` loop that feeds back into
its documents.

- **Unsurpassability is `!Outside`**: the medium's own negation primitive,
  applied to the toolchain as a whole. Just as `!E` proves that a capability
  is absent, the fixed point proves that nothing outside is needed.
- **Closed over proposers**: any proposer (a script, a library's tool, a
  model) plugs in as a `Synth` handler. Each candidate it offers must pass
  version, infer, Verify and restore before the person at the keyboard sees
  it. A stronger proposer makes the medium stronger and can never surpass it.
  The person and the medium exchange **constraints**, which lose nothing,
  only accumulate and build on each other, rather than tokens, which lose
  information and fade. Proof is a monotone filter: it only removes
  candidates and never generates them. The person's intent, or a ranker
  placed after the proof check, chooses among the candidates that pass.
- **The medium is the best next-move proposer.** At the cursor, it proposes by
  a guided search over the typed graph (rows, Reasons, refinements, ownership,
  proximity), and proof prunes the search at every step. That structure gives
  the search more to work from than a window of tokens does. When surviving
  candidates tie, the medium shows the one missing constraint that would
  separate them (the teaching tie-break) instead of picking one.
- **The closed loop** (Morgan, 2026-07-28): the loop is the person and the
  medium, and nothing else is needed at any scope. It has three parts. The
  medium proposes the best next move (guided search, extraction-optimal per
  §5). Asking a question is better than choosing arbitrarily: the teaching
  tie-break turns the cases the constraints leave open into proven next moves.
  And the loop is fast enough to work in: the fused oracle makes each cycle
  feel instant. The `Synth` port stays open to any proposer by construction,
  and the target is that nothing ever needs to come through it.
- **Validated from six directions.** Each of six existing systems has one of
  Mentl's parts and lacks another. Faust has verbs but no effects. JAX has
  handlers but no graph. Temporal has continuations but no types. Rust has
  ownership but no effect row. Effect-TS has effects, on a host language
  without native support for them. Solid has feedback but no proof. Mentl
  combines these parts in one system, which none of the six does.
- **Also validated by what existing tools cannot do** (surveyed 2026-09-21).
  *The soundiness ceiling:* tools that analyze a whole codebase rely on call
  graphs recovered by parsing, and that recovery loses information. Static
  call graphs on real Java had a median recall of 0.884 against a dynamic
  oracle (Sui et al., ICSE 2020). Thirteen static tools missed 61% of the
  methods that actually ran, across 1,000 Android apps (ISSTA 2024). The field
  calls this accepted gap "soundiness". In Mentl, inference draws every edge,
  and `!Outside` leaves no dynamic escape hatch for an analysis to miss. That
  is a different foundation, not a better algorithm. *The decidability line:*
  Google's Capslock answers "what can this Go dependency do?". It reduces
  reflection, cgo and `os/exec` to `ARBITRARY_EXECUTION`, and it never reports
  a capability as absent, because it cannot prove absence. WASI's component
  model types capabilities as declared, at the host boundary, for a whole
  module. `!E` proves absence under polymorphism, transitively and per
  instance, which neither of them can do.
- **Two systems already check a negation, and Mentl's credit to them**
  (read 2026-11-21). Flix's effect exclusion lets a higher-order function
  accept an argument with any effect except the ones it names, written
  `listener: KeyEvent -> Unit \ (ef - Block)`, and the paper that
  introduced it proves, for its core calculus, that an excluded effect is
  never performed (Lutze, Madsen, Schuster and Brachthäuser, "With or
  Without You: Programming with Effect Exclusion", ICFP 2023). That is the
  promise a negation on a Mentl parameter makes. Clang 20 checks
  `[[clang::nonallocating]]` and `[[clang::nonblocking]]` through calls
  when `-Wfunction-effects` is passed, which neither the default nor
  `-Wall` does: a marked function warns when it calls one Clang cannot
  verify, the check stays inside one translation unit, and a call through
  a pointer, a virtual call or a call to a function defined elsewhere must
  be marked by hand. That is the promise `with !Alloc` makes. Mentl checks
  it on every build through every function the program calls, closures and
  handler arms included, since the compiler holds the whole program.

---

## §2 · The kernel — one graph, two operations, eight arms

> **The kernel is one graph and two operations: drawing an edge (a write) and
> projecting (a read). There is no third operation.** The universal audit asks
> of every fact: *is it computed, copied, snapshotted, or re-derived anywhere
> it could be read live? If so, that is the bug.* The fix always leads to less
> code.
>
> **A verb draws an edge.** `~> h` connects the install to the node of handler
> `h`, `|>` connects one stage to the next, and `<~` closes a cycle. The
> standard re-derivation bug is reading what an edge already connects by name
> (through a ledger, an index, or a second environment lookup) instead of
> following the edge. Follow the edge and read the live node. Look a name up
> once: at the writer, in the scope where it resolves, or at the text boundary
> where a person typed it.

At bottom, the kernel is not eight things. It is the **graph** (nodes carry
values; typed edges carry types, effects, ownership, refinement and Reasons)
and two operations. **Write** is inference: the one writer, which justifies
every edge with a Reason. **Read** is the cursor projecting the graph at a
position. The graph is the program, and the source, WAT, docs, the IDE and
error messages are projections of it.

The kernel's eight arms are aspects of one mechanism, not eight mechanisms.
The eight primitives are the **eight aspects of every cursor read**, also
called the eight interrogations and the eight tentacles. Three of them
(ownership, refinement and gradient) are built from the others: ownership is
an effect, the gradient is derived, and refinement is `Verify` plus a
predicate. That gives fewer axioms with the same reach.

Every subsystem is the same cursor read in a different mode, and there is no
second mechanism:

| Subsystem | = cursor-read mode |
|---|---|
| compile order | sequential cursor |
| incrementality | cached cursor |
| multi-shot exploration / durable execution | forked cursor |
| truth / the Why engine | reasoned cursor (a Reason edge per read) |
| proof | verified cursor (`~> verify`) |
| multithreading | parallel cursor (Thread handler) |
| infer / lower / emit / native / GPU | projected cursor ("the handler IS the backend") |
| the felt surface / propose / reactivity | proposing cursor (gradient at `??`) |

Five mechanisms implement the table in code: the face, the reach, the fork,
the whole-truth row and two projections (§4⑧). A subsystem is built as a
reader of them, never as a sixth mechanism beside them.

The three deepest capabilities are the three **axes** of the one read, and
every primitive is checked against them. This is the generative audit, which
runs alongside the reductive one:
- **Memory is the substrate.** One flat linear-memory image. Every node and
  value is a record addressed by a handle, and arenas reclaim extents. The
  **unified heap record** gives a handler, its state, a closure, evidence and
  a continuation one shape. So a continuation is a contiguous record, and
  durable execution follows directly from the memory model
  (`persist = memcpy`).
- **Multi-shot is time.** It covers the fork (a version of the graph, taken
  in O(1)), the cache (the cursor memoizes live reads: "read live" is the
  meaning, and "cached" is how it is done) and persist (a continuation
  written to disk). Search, the cached cursor and durable execution are one
  primitive, told apart by which handler catches the resume (§4④).
- **Threading is space.** Parallel cursors read the shared image and fork
  into per-thread versions. Compiling, the IDE, the prover and the oracle's
  search all read the same graph at many positions.

Projecting the cursor through substrate, time and space gives the subsystem
table above. The oracle combines all three: N forked cursors on N threads
over one shared graph, each fork with a version of its own. The version, the
threads and continuation reification are built, and combining them is §11.8.

**The eight arms** are the eight questions to answer at the cursor before
writing a line: **Graph?** (handle, edge, Reason) · **Handler?** (which
handler projects this, with what resume cardinality) · **Verb?**
(`\|> <\| >< ~> <~`) · **Row?** (`+ - & ! Pure`) · **Ownership?**
(`own`/`ref`, `Consume`/`!Alloc`/`!Mutate`) · **Refinement?** (predicate,
`Verify`) · **Gradient?** (an annotation, given as input, that unlocks a
capability) · **Reason?** (the edge the Why engine follows).

---

## §3 · The bottom-up construction — every layer a mode of the one read

Each layer's shape is fixed by the layer below it, so a foundation that is
not in its ultimate form damages every layer above it.

- **L0 · The graph.** Nodes and typed edges, kept live. Every fact is a
  column keyed by the handle itself (a four-level trie, so a lookup is an
  O(1) chase), and the graph is a value. A version is taken in O(1) by
  remembering the column roots. A fork is an instance of the graph handler
  seeded with a version: its own columns hold what it writes, and a read
  falls through to the versions below. A speculation keeps the fork by
  merging its cells into the instance below, or drops it along with its
  extent. *Only inference writes.*
- **L1 · The value ontology.** There are **five node-kinds**: *word*,
  *sequence*, *product* (a record; a tuple is a positional product), *sum*,
  and *function* (a closure with evidence). Everything else is a **view**
  (§4①).
- **L2 · Topology and cost.** The five verbs draw the shape of the program,
  and the Boolean effect row says what crossing an edge requires or forbids
  (§4②, §4③).
- **L3 · The dynamics.** Handlers with typed resume are the one mechanism.
  They are graph content themselves: installed with `~>`, typed by inference,
  and projected to a backend. Multi-shot is the substrate under all of it
  (§4④).
- **L4 · The write.** HM inference in one walk, which continues past an error
  and records a Reason for every binding. Ownership, the effect row and
  refinements are all inferred. Annotations an author writes are
  constraints, verified against what was inferred (§4⑤).
- **L5 · The surface.** The minimal text that makes each aspect of the
  kernel reachable; `SYNTAX.md` covers it. Annotations are inputs to the
  cursor, never the emergent property itself.
- **L6 · The felt experience.** The cursor acts as the gradient's argmax.
  The Why walk, `mentl where`, the verification dashboard and fine-grained
  reactivity are all the graph projected for a person. This layer has equal
  standing with the others and is never an afterthought (§4⑦).
- **L7 · The closure.** `!Outside` and self-hosting. The fixed point is the
  medium reproducing itself exactly, `m_n.wat == m_{n+1}.wat`, checked
  together with correctness: a buggy compiler can reproduce itself and reach
  a *wrong* fixed point, so the micros and the frontier are the other half of
  the check. §6 describes how it works.

---

## §4 · The resolved decisions — the kernel, not questions

*Decided 2026-06-18. They can still be questioned, and whoever challenges one
has to prove the case.*

**① Value ontology: five node-kinds, and everything else derived.** `Bool` is
`False | True` (a derived ADT). `Int`/`Float` is a *word* plus the
representation gradient. `String` is a *sequence of byte* plus a text and
interpolation view. There is one sequence concatenation, and the read picks
the representation ("the proof becomes the dispatch").

**② The verbs: five, confirmed from outside by Faust.** Faust has four of
them: split `<:` ≡ `<|`, recursive `~` ≡ `<~`, sequential `:` ≡ `|>`, and
parallel `,` ≡ `><`. Faust's merge becomes `|> merge_fn`. `~>` is the one
Faust lacks, so Mentl is Faust's topology plus handlers.

**③ The crown: rows with negation. The modal form is the target, and the
graph is the way to reach it.** Never give up `!E`. The modal synthesis (the
line of work by Tang and Lindley, POPL 2026, arXiv 2507.10301, which proves
rows equivalent to capabilities) is the target for the unsurpassable tier.
What it still leaves open is the negation half. Rows are represented as
`EfRow(present, absent, tail)` with `EffTail = EtClosed | EtOpen | EtAll`, and
negation is the absent field. The crown battery (`tests/crown/`, run by
`wt_battery` like every test directory) is the soundness gate. The time axis is
`TCont(R, S, ResumeDiscipline, EffRow)`: the continuation carries its effect
world, unified as a row, and a mismatch in resume discipline is refused
(`E_ResumeWorldMismatch`). The modality is inferred and shown at the cursor,
never written by an author.

**④ Multi-shot is one substrate for five things.** Search (the oracle),
sampling, backtracking *and durable execution* are one primitive: a resumable
continuation. They differ only in which handler catches the resume, so making
a computation persistent means swapping one handler for another.

**⑤ Ownership: `own`/`ref` are inferred, and must stay as unobtrusive as in
Hylo.** Ownership is an inferred effect: `own` performs `Consume`, `ref` is a
row constraint, and both are filled in from the use count. If the developer
has to think about ownership, the inference has failed.

**⑥ Information flow is the influence walk, not a row element** (decided
2026-10-02, built 2026-10-16). `!E` with `~>` already covers capability
security. Flow adds which value may reach a sink, and the graph already
records that relation. A refinement is read along a value's flow edges, a
handler's state is every value written into it, memory holds what was stored
there, and the parent edge gives control dependence. So a label is an op
named in a refinement over `self`
(`type Untrusted = String where untrusted(self)`). A source states the label
in its declared type (`-> Untrusted`). A sink requires the label's absence on
a parameter (`exec(cmd: Trusted)`). A leak is refused with
`E_RefinementRejected` at the sink's claim, naming where the label entered.
Endorsement is a function whose declared return type states the absence. An
implicit flow is whatever decides whether the code that reaches the sink
runs: a branch, a call made under a condition, or an abandon. Each declared
function's reading is a summary over its own parameters, read once per
settle. A `Flow(Src, Sink)` row element beside it would store the same fact
in a second place. The proof says where output may go, never what a model
does inside its context window.

**⑦ The felt experience has equal standing, and reactivity is the cursor's
`<~`.** When the graph changes, the cursor projects again at the boundary
with the person, and that re-projection is fine-grained reactivity,
incremental compilation and collaboration.

**⑧ Five mechanisms carry the one read into every subsystem** (decided
2026-10-23). Every open item needs the same five mechanisms, so each one is
built once and the items become its readers (§11 orders them by dependency):

- **The face.** Every declaration publishes one summary where its judgment
  ends: its scheme as edges, its row with each effect at the install that
  answers it, its contract (preconditions stated and learned, and
  postconditions), its store claim, its flow summary, its resume grades and
  its latency. Every caller reads the face instead of deriving it again.
  Re-judging after an edit stops wherever a face comes out equal. A module's
  interface is its exports' faces. Compatibility between versions is computed
  by comparing faces. A library ships with its faces already judged.
- **The reach.** One walk over the edges inference drew, `reach(from, edge
  kinds, stop)`: absence (`!E`), import capabilities, the Severance Map, the
  effect-enters chain, the race rule, the edit cone, `refs of`, `unreachable`
  and the schedule's demand are all questions it answers. Its answers are
  exact because the one writer drew every edge, so one function removes §1's
  soundiness ceiling.
- **The fork.** One speculative primitive on every core: take a version in
  O(1), run an instance over it, then keep or drop it. The ??-fan (the
  candidates offered at a hole), a diagnostic's fixes, accept, tighten,
  teach, the solver's case splits, the judgment's rounds, undo and time
  travel all use it. **A refusal is a hole**: where the program lacks a
  proof, the medium forks candidate edits, judges them, and shows the proven
  ones or asks the one question that separates them.
- **The whole-truth row.** Every way a computation can stop or reach outside
  itself is a row fact that the crown can negate: a trap, a failure,
  divergence, allocation and running out of memory, a store into older
  memory, a host resource, a secret. A recursion deeper than its stack moves
  the rest of its work to the heap, so depth costs `Alloc` and never causes
  an unreported trap.
- **Two projections.** Lowering is a column on the program's own handles, and
  every backend is a handler over it: the WAT emit, the native emit, and an
  evaluator that gives the graph's reference meaning. The evaluator is the
  correctness oracle, the second path of diverse double compilation, the
  runtime witness of every static `!E`, and the instant run in the page. The
  value walk and the derivative reading are its abstract and tangent
  instances.

**⑨ Memory is a projection of the graph** (decided 2026-10-29). The compiler
keeps one graph of facts, and a program's memory is one more view of it. A
value is the record of a node. A lifetime is the extent that owns the node,
where an extent is one run of a handler's body, from its install to its
exit. One extent is five things at once. It is a region, where its values
are allocated. It is a version, the instance a fork runs over. It is a
world, the segment of the install chain a continuation carries. It is a
checkpoint, the image at its boundary. And it is a transaction: its stores
into memory older than itself are its journal, and its exit keeps or drops
them. At the exit, what the result reaches survives and moves out along its
own type, by the reach the judgment drew; everything else is reclaimed and
zeroed in one step, so memory holds a value or zero and never garbage. A
value is written in place where the judgment proves it is owned once. A
value is named by its extent and its offset in it, never by a bare pointer,
and carries no header, count, generation or capability: its type is its
layout. The whole of a program's memory is one image, copied to save,
re-entered to resume, moved to any host and read back as facts.

Five readings follow, and each is a landing's check rather than a claim.
(1) The row is the memory boundary: an extent whose row proves no store
past its own region needs no barrier and no journal, and memory safety and
effect safety are one proof. Built in part on 2026-10-29. The store-age
walk marks a list store into a list its own extent allocated, on the call's
shape, and records what may root each arena's extent, on the install's
shape, so neither fact needs a column of its own. The emitter writes the
marked store with no barrier where no arena can suspend, and the exit of an
extent proven root-free checks that no barrier journaled inside it, so
every run checks the walk. (2) Layout is a projection, as SYNTAX S2.1 says
of text: no author writes a struct, an alignment or a placement, and the
compiler arranges fields by their readers and by the schedule. (3) The
install chain is the memory hierarchy: the arena is the nearest handler
that answers `Alloc`, nesting is locality, and a memory kind (SRAM, SDRAM,
flash, a store on another machine) is a handler of `Memory` that the clock
calculus places. (4) Time is memory's only axis and `<~` names it: a line
keeps a stage's last N values, handler state keeps the past across
resumes, the image keeps everything, and a program that recomputes only
the cone an input changed is the cursor's reactivity (⑦) applied to every
program. (5) One evaluator, many domains: a run-time value is a node the
evaluator writes, as a fact is a column the judgment writes, so `mentl why`
holds for a running program and the debugger is the cursor.

The author decides four things: what must never allocate (`!Alloc` on a
stage), the budget the program fits (a claim on main's row), the depth of a
line (`<~ delay(N)`), and `own`/`ref` where inference fails. The medium
derives every address, lifetime, in-place write, layout, memory kind and
page. Every mechanism the emitted runtime still carries is a fact the
judgment does not hold yet: a barrier at every store the walk cannot prove
its extent's own and at every store of a program that yields, a journal of
one fixed size, a region kept because a root's type was not visible, a
move at an exit, a fixed grow step. §11 orders the landings that replace
each with the fact, and each lowers a count that only falls. The first
landed on 2026-10-29: a module's memory starts where its static data ends
and its first pages are what its start needs, where every module began in
32 pages with its heap at 1 MB.

**⑩ The five operators read left to right at one level** (Morgan,
2026-11-05; not built). `|>`, `<|`, `><`, `~>` and `<~` share one
precedence level and associate to the left, so each operator takes the
whole flow written before it, and parentheses make a sub-flow. All five
bind looser than arithmetic, comparison and logic. Today `|>` binds tighter
than `<|`, `><` and `<~`, and `~>` is loosest (SYNTAX's precedence table,
which states the parser as built), so a fanout piped onward needs
parentheses. The change parses by the old table and prints by the new
one's parentheses, so no tree changes and the march proves it. A product
fills a stage's parameters when the stage takes as many as the product has
parts, so a pair flowing into a two-parameter stage needs no function that
takes it apart. Today that holds for a merge's parts (`((l) >< (r)) |>
mix(0.35)`) and is refused for a value (§7). The formatter writes a chain
one stage per line where it holds a fanout or has two or more stages; where
`<~` sits and how a comment stands beside a stage are settled when it is
built.

**⑪ A default arm answers the empty value, and nothing else** (Morgan,
2026-11-05; not built). A match that asks about one constructor may answer
every other with a default arm whose value is the empty value of the
match's type: `[]`, `None`, `false`, `()` or `""`. A default that answers
anything else stays refused. When an edit adds a constructor to a sum,
`mentl check` says so once at each default over it, so nothing is absorbed
unread. A product of more than two fields is a record, so a pattern names
the fields it reads. A fact the graph can hold is read off an edge, never
matched out of the tree. `mentl tighten` writes defaults and never rosters
(§11.13).

**⑫ Each capability is a module, and no handler stands in for the host**
(Morgan, 2026-11-05; the modules built 2026-11-06, the host's handlers
not). A capability (files, the network, the clock, randomness, the
environment, the console) is one library module that holds its effect and
up to four kinds of handler: the host's own, a recorder that keeps every
answer, a replayer that answers from a recording, and models that say they
are models. No handler answers from a hand-written table in place of the
host. The host target is ordered by what it unlocks: WASI 0.1's (preview 1's)
clock, randomness and sleep first (§11.11), then the WASI 0.3 component
target with a real network (§11.14). Continuations the engine owns are left
out, because a continuation the engine holds cannot be saved into the
image.

**⑬ Seven things a program can say or do join the plan** (Morgan,
2026-11-05; none built). A row names the one directory or host a function
may touch (§11.11, §11.14). `mentl audit` calls a function that reaches no
host input deterministic (§11.11). A resource closes when the extent that
opened it ends (§11.11). A program runs against a seeded model of its whole
world, and any failure replays from its seed (§11.15). A unit of measure is
part of a type (§11.7). A failed or timed-out branch of a split stops its
siblings (§11.8, §11.12). And a host call that waits is a perform resumed
later, so no function is marked asynchronous (§11.14).

**⑭ The finished medium is five properties, and work that serves none of
them waits** (the builder, under Morgan's permission of 2026-11-12, which
he reverses by saying so). What the medium calls proven is true. Anyone
can check that without trusting the compiler. Real programs can be written
in it. It tells whoever is at the keyboard, a person or a model, the next
edit it can prove. Memory and time are facts it states (⑨). Frozen until a
use asks for them: the SIMD and GPU schedules, the e-graph's optimizer,
further derivative features and further features of the page. Forks on
every core and a native route stood on this list for a few hours, until
Morgan asked for both the same day (⑰, ⑱).

**⑮ A stated claim is proven, or the program does not build** (Morgan,
2026-11-12; not built). In a built program a claim has two states and no
third: a claim the verifier has not decided is a hole in the program's
proof, and a program with a hole does not build, as one with `??` does not
(`E_UnresolvedHole`). The compiler inserts no test on a claim's behalf and
assumes nothing. The only tests that run are the ones the source holds: a
value from outside gets its range from a guard its author wrote or
accepted, and the guard's other arm says what happens to a bad value. A
partial operation its author left unguarded and unclaimed is `Trap` in the
row, said honestly, and `!Trap` forbids it; that is the bottom of the
gradient and no claim being checked. A claim is decidable where it is
written: a predicate outside what the verifier decides is refused at the
type's declaration, as a delay whose depth cannot be read is refused. Each
claim is checked against the facts stated at the binders around it, and
where one is missing the medium names the binder and offers the edit,
judged in a fork (⑰). So the verifier's limits appear only as a question
to the author, never as something unproven that runs. The builder first
wrote this decision as a check made when the program runs, another
language's answer, and Morgan refused it twice: "I thought that the
ultimate form of Mentl didn't do runtime checks". SYNTAX and
MENTL_MEMORY.md had said so all along. A label, whose predicate is an
effect's operation, stays a claim the flow walk decides (§11.B, T1).

**⑰ One exploration serves every place a program lacks something**
(Morgan, 2026-11-12: "multithreaded multi-cursor multi-shot multi-verse
exploration of possibilities given to the developer of a .mn program as a
proposal/s at dynamic scale/scope"; built in part). A position is any
place where a program lacks something: a hole, a refusal, a pending claim,
a declaration with a next step on the gradient, or a shape the census
counts as a costume. At a position the medium tries moves: an expression
that fits, a refinement or a guard on a binder, a handler installed, an
import added, a negation that already holds, a shape rewritten with the
five operators. Each move is an edit judged in a fork of the graph. The
candidates are the resumptions of one `choose` (multi-shot), and each is
judged in a version of its own (multi-verse). Only an edit that leaves the
program proven is shown. What is shown is ranked by what it unlocks: the
claims it settles, the effects it takes out of rows, the capabilities it
opens. A tie between two meanings is one question. The exploration runs at
every position of a program at once (multi-cursor) and on every core
(§11.8). It widens while its budget lasts: from the expression to the
statement, the declaration, the module and the program, and from one name
to a call inside a call. Its first answer comes within the caret's budget,
and better ones follow as they are proven. It speaks in the program's own
names. It never shows what it has not proven, and that is what lets a
developer trust what the gradient offers. Built today: the fork and its
judge at a hole, one name at a time, on one core, and `teach`'s step for
each declaration (§11.B).

**⑱ The first board is the Daisy Seed, reached by Mentl alone** (Morgan,
2026-11-12: "I wanna run Mentl on my Daisy Seed Rev 7 doing audio DSP";
the board's first image built 2026-11-12, the route not built). The Seed
is a Cortex-M7 board with an audio codec. The path holds no other
repository's firmware and no engine (MENTL_MEMORY.md's standing rule).
The chip's code is the native projection, a handler over the lowering
column beside the WAT emit (⑧, §11.9, docs/NATIVE.md), so the facts the
judgment holds reach the chip and a check the verifier discharged is left
out of the code. It is built after the keystone (§11.2) and after the
memory landings that place each extent in the chip memory its clock needs
(MENTL_MEMORY.md, M5 to M9). Every fixture runs both ways, under the
engine and under an ARM emulator, and the two must agree. On the board an
address is the chip's own address. So the board's clock tree, its audio
port and its codec are handlers written in Mentl that store into the
chip's registers, installed over `main` (§11.9), and a model of the board
answers the same operations on a desk (⑫). The audio path keeps its
claims on the chip: `!Alloc` holds for every frame, and the footprint the
compiler states is the memory the board gives it (⑨). The builder first
chose to translate the emitted WebAssembly into Thumb-2, to reach the
board before the keystone. Morgan asked on 2026-11-13 whether the work
stood on something the plan replaces, and it did: WebAssembly keeps an
instruction and drops the proof, so the translator tested again on the
chip what the compiler had proved. It was removed (§11.B, N0 to N4, holds
the measurement).

**⑯ The engine is the newest stable release, and a feature is adopted for
what it lets the host enforce or the compiler delete** (Morgan,
2026-11-12; not built). The gates run on the newest stable wasmtime,
pinned again as releases come, and the compiler must compile itself to the
same bytes under a second, unrelated engine. A feature behind a flag is
used only as an opt-in for one program, or once a second engine also runs
it. Exception handling ends an extent early (§11.12). Multiple memories
hold the image and the heap apart (MENTL_MEMORY.md, "Two memories"). WASI
0.3 components make a program's row its import list (§11.14), and a module
imported with a negation may be emitted as a component of its own, so the
engine enforces what the judgment proved and anyone can read it off the
import list. Garbage collection by the engine and continuations the engine
owns stay out (⑨, ⑫). A host that lacks a feature the medium emits gets no
second, lesser form of the module (Morgan, 2026-12-12): Safari, which has
not shipped multiple memories, is not served a one-memory page.

**⑲ MENTL_MEMORY.md's landings lead, and a foundation is ordered by the
memory landing that reads it** (Morgan, 2026-11-19: the work is
"realizing MENTL_MEMORY.md and exemplifying the 5 topological operators
and Mentl's thesis overall", and the instrument, the buyer's evidence, the
gate for agents and the Daisy "all fall out of doing Mentl the right
way"; not built). §11.B's rule stays: a landing reads only what earlier
landings carry. A reader of stage 5 no longer stands before a memory
landing that does not read it.

**⑳ A count that makes new code avoid the language's own forms is paid at
its root before other work** (the builder, 2026-11-19, under ⑲; not
built). The first such count is the values the judgment cannot place:
while a list's element has no place, a record, an option, a pattern and a
pipeline each raise a limit that may not rise. The opening screen holds
the measurement.

**㉒ A thread is a projection of the schedule** (Morgan, 2026-11-21). A
program says which work is independent with `><` and which schedule runs
it with `~> parallel_compose` or `~> sequential_compose`, and never names a
thread. The compiler projects the schedule onto what the target offers:
WebAssembly threads where the engine provides them, the page's workers,
the cores of a chip, or the branches in sequence where nothing else is
offered, with the same answers since each branch owns its input. The way
to every core is MENTL_MEMORY's M5 and M7 and §11.8. So an engine that
removes a thread facility, as wasmtime 47 removed wasi-threads, changes a
projection and no program.

**㉓ The medium's version is its pin** (Morgan, 2026-11-21). A pin is
written `pin N · <hash>`: N its place in boot/PROVENANCE.md's chain since
first light, the hash the first 12 hex digits of the boot's sha256. It is
the only version the medium states: the page's header, the verb P8 adds
to the command line, and both servers, and nothing is bumped by hand. A compiler no pin names is
`candidate · <hash>`. Outside versions keep their owners' numbers: WASI
0.1 (preview 1), 0.2 and 0.3, wasmtime 36.0.17, and the Model Context
Protocol by its revision date. `first-light` names the bootstrap tag, never
a version.

**㉑ Boxes that change no compiler source take turns with the wheel's
boxes** (Morgan, 2026-11-19). A host box changes `ide/`, `examples/`,
documents or pictures, needs no pin and reads only what the pin carries.
One landing is in flight at a time; since 2026-12-06 several boxes are
built side by side (㉖). This lifts ⑭'s freeze on the page.

**㉔ A call that holds `??` is read by the type the judgment solves for
it** (Morgan, 2026-12-05, accepting the builder's recommendation; not
built). SYNTAX's Call-Hole Law makes `f(a, ??)` a function of the missing
argument. Where the position wants what the call answers, the person
means a call with an argument still missing, and the compiler proposes
fills for it. Where the position wants a function, they mean the function.
The solved type tells the two apart, for a constructor as for any call:
`unbox(Box(??))` is a `Box` with a missing field, and `xs |> map(Box(??))`
is the function that makes a `Box`. Naming the call with `let` never
changes its meaning, since the type is read after the uses are judged.
Where neither reading is decided, the program is refused with that one
question. Measured on 2026-12-05: pin `40d32798f19e` refuses
`unbox(Box(??))` with "(Int) -> Box with Alloc vs Box", and a build that
decided by where the call is written took the direct form as a hole and
still refused `let b = Box(??)` followed by `unbox(b)` (§11.B, L1c).

**㉕ A place the compiler names for a value's memory is a claim about
every list the value can be** (the builder, 2026-12-05, under Morgan's
permission of 2026-11-12; not built). The board counts the values whose
memory the verifier cannot place, and landings lowered that count by
naming a place. Nothing checked that the place was right. Two placements
were not: an operation's answer read as "memory the install holds"
(2026-11-06), which lets an untrusted value past the label check, and a
list's recorded contents trusted after a store the record never saw
(2026-12-04), which frees a list older memory still points to (§7). So a
reader of where a value's memory can be answers with places that include
every list the value can be, or answers "any memory". A landing that
places a class of values commits programs written to break the
placement, and the count is reported with the places that moved read.

**㉖ Boxes are built side by side and landed one at a time** (Morgan,
2026-12-06, asking for implementation by agents, "no more than 10 agents
at a time"). The session writes every box, decides every design question,
lands every change and writes every receipt. An agent builds one box
exactly as written in a worktree of its own and hands back a patch,
measures what makes a box exact, or writes programs meant to break a claim
and runs them on the pin and the candidate. One landing is in flight at a
time, because each pin is built by the one before it, and a patch whose
base moved is built again on the new pin. A landing pass has the machine
to itself, and agents' compiler runs share two slots outside it
(CLAUDE.md, Conventions). This replaces ㉑'s one box in flight. Since
2026-12-22 the session builds, measures and lands every box itself and
starts no agent (Morgan: "please no more sub agents, do the work
yourself").

**㉗ A count that grows with the source it reads is held against the pin
compiling the same source** (Morgan, 2026-12-06: "make it meet its own
rule"; built the same day, pin 680 · 91d1ab6fb95c). A stored ceiling on
such a count is a copy of what one
pin measured on one source, so it reads new code as a compiler that knows
less, and it pushed the wheel away from the language's own forms (§4⑳).
The march already holds the line peak and the journal this way. The count
of values the verifier cannot place is the first held so (P9, pin 680). A
landing that truthfully knows less than the pin pays the difference on one
dated line, closed by the next commit. Counts an author closes at the site
(open claims, unproven trap places, index walks, rosters) keep their
stored ceilings.

**㉘ Only what the author states limits a proposal** (Morgan,
2026-12-08, accepting the builder's recommendation; built 2026-12-09,
pin 686). A
hole in a declaration that states a clause admits what the clause
allows, with every effect that a `~>` between the hole and the body
absorbs. A hole in a declaration that states no clause admits any row:
an inferred row is derived from the code and states no decision of the
author's (SYNTAX, "A signature is not an inventory"). Each candidate is
still judged in a fork with the whole program, so a negation stated on
the declaration or on any caller refuses what reaches it. A proposal
never widens a function's row silently: a candidate whose row adds
effects to the declaration's inferred row says which (`fresh()  — adds
Alloc to f's row`), and the answer names the clause that would keep
them out (`with !Alloc` on `f`). Measured on 2026-12-08 on pin 684:
with `fn fresh() -> [Int] = [1, 2, 3]`, the hole in `fn f() -> [Int] =
??`, which states nothing, refuses `fresh()` "by the target row Pure",
as the hole in `fn g() -> [Int] with !Alloc = ??` does, while the list
shapes `[]` and `[??]`, which allocate too, pass at both, since the
enumerator's shapes read no row.

**㉙ A handler is declared at module level** (Morgan, 2026-12-11,
accepting the direction he asked for; built as R2). A function body
declares no handler, and no handler is written anonymously at an
install. A handler that needs a function's locals takes them as
configuration parameters and is installed with them (`handler
asking(run) { … }`, then `~> asking(run)`), and the refusal of a body's
handler proposes that declaration for `mentl accept` to write. Every arm
is graded once, before any body is judged (P10a); a handler closing over
a function's locals could be graded only with that body, which would
make an operation's discipline depend on source order again, as it did
until 2026-09-27. SYNTAX's thesis says no body says how an effect is
handled, and two spellings of one handler would be options where the
kernel decides one form. A handler passed as a value, which is how a
caller chooses one, waits for F9d and F9l: it is one more carrier of a
function's row.

**㉚ A negation reads an effect instance's arguments** (Morgan,
2026-12-11, accepting the direction's recommendation; to be built as
F9i).
`with !E` does not hold over a row that carries `Run(E)`, an instance
whose argument is a function that performs `E`, since the function can
be applied while the claiming function runs: on pin 687, `fn quiet()
with !E = run_it(() => op())` carries `Run(E)`, builds, and with the
handler of `E` outside `runner` runs to 7. The install index (§11.1(a))
may relax this where it proves the argument is applied outside the
claiming function.

**㉛ `main` owes nothing the judgment has not decided** (Morgan,
2026-12-11, accepting the direction). `main` has no caller, so a row
variable left in its row is a fact the judgment never decided, and
§0.1 runs nothing unproven. Since F9h (pin 690) a row argument of an
instance is the row of the functions handed to the operations each
install answers, so a variable left in one at `main` is an argument no
install bound. It is held on the board first
(P12), since a refusal today would turn four sound fixtures red, and it
becomes a refusal at the end of F9d, whose finish line is that the
refusal fires on no sound program. It does not stand in for the edges:
a function stored through a generic wrapper also leaks with a fully
known root.

**㉝ Where a value's memory lives is a fact the judgment writes** (Morgan,
2026-12-12, after §7's measurement of why 30,336 values cannot be placed:
"plan it all out … and then get to work"; not built). When the judgment
judges a value, it writes the value's place: the extent that owns its
memory, named by the install whose `Alloc` made it (§11.1(a)'s index,
`Alloc@h`); static data; or a variable that whoever hands the value in
fills. A place has contents, the place its parts point into, so a part
read off a value, by a pattern or by a cut, lives in its whole's
contents. Places are classes the judgment joins where two values meet, as
it joins types. A declaration's face publishes how the places of its
answer, its state, its captures and what it stores relate to its
parameters' places and to its own `Alloc`. This replaces the store
claim's `returns` and `holds`, with a variable where they say "older",
and every use instantiates the relation (㉜). A store's row fact names the
place it writes (`Mutate@h`; MENTL_MEMORY.md's first reading says "the
store-age walk is the modal row"). Every reader of where memory can be
reads these facts: the label check, the census, `!Mutate`, the store
barrier, arena roots, the race rule, and after them M5 to M8. The walk
over `stops_of` leaves, with its two readers `root_of_stop` and
`target_of_stop`, with `alloc_contents`, and with the store claim's memory
fields. A class holds every value that can flow into it, so a place
covers every list a value can be (㉕). The cost is that a join holds on
every path: a value that reaches older memory on one path is placed there
on all of them, and the board's counts of journal entries, barriers and
arena roots show what that costs. An address made from a word
(`word_addr`) or read out of memory (`load_addr`) is any memory, as it is
today. The chain is K7 (§11.B).
Amended the same day by the builder, after a second session reviewed the
first candidate with a probe that prints each value's owners and the
session measured the same places again (§11.B, K7):
- The judgment's pass reads `stops_of`, the one step of where a value's
  memory comes from that the walk reads today, and gives every stop a
  rule. A value it cannot place is "any memory". It is never left in a
  class with no owner, which would take on the owners of whatever it
  meets.
- A function's fresh owner is a variable that every call binds to the
  extent the call runs in, a call inside its group as much as one
  outside. A lambda and a nested function have their own.
- A class a module value can reach is joined at a call, never copied, as
  Hindley-Milner leaves a type variable of a `let` in the environment
  free.
- A function value's class carries a signature: a class for each
  parameter, one for the answer and a fresh owner. A call through a value
  relates its arguments as a call of a declaration does, and needs no
  row of the use, so it waits for no F9 box. A partial application and a
  lambda are records that hold what they were given and what they
  captured.
- An arena's answer is placed in the enclosing extent, since its exit
  leaves there everything that survives.
- Places stay per value and do not move into types. MENTL_MEMORY.md's
  handle names the memory a load reads, so a place decides only where
  the emitter can name the memory directly.
- The walk's readers move to places one landing at a time, each behind a
  gate that compares the two answers (§11.1(c)). `stops_of` stays as the
  step the pass reads; the walks over it leave with their last reader.
㉞ sets this amendment's form aside (2026-12-16): the place is carried by
the judgment's own unification, and no pass runs beside it.

**㉜ A function's row is instantiated wherever the function is used**
(the builder's decision, 2026-12-12, after Morgan took the design back
from a second session: "do it yourself"). The open F9 boxes are one law:
a row variable a declaration leaves free is instantiated at each use, and
no cell keeps a function's row for every use to share. Two places keep
one today, and every measured leak goes through one of them:
- A declared type that holds a function keeps one row for the whole
  declaration (SYNTAX's "Type declaration", F9b's close), so a store
  through a function generic in its row leaves a variable no use joins
  (F9d), a nominal record and a constructor used as a value bind that
  cell early (F9e, F9g), and an alias keeps a row of its own (F9f).
  Written with a type parameter, `type Holds = Holds(a)`, F9d's first
  program is refused on pin 689 by ordinary instantiation. So the row a
  function field leaves unfixed, written as nothing or as a row variable,
  is a parameter of its type, instantiated where the type is used, and an
  alias's the same; F9b's close and cell leave, `DemandFeeds` is not
  built, and a head shows the row (`Holds(() -> Int with E)`).
- A handler's scheme keeps the row its arms perform through an
  operation's function parameter, and the world its arms resume into, as
  the declaration's own variables, so no install binds them (F9h, and the
  continuation a handler stores in F9d's third program). So a handler's
  scheme is generic in the arguments of each effect instance it absorbs
  and in its world, and each install instantiates it from the instances
  the performs it answers carry, read through the edge from perform to
  install (§11.1(a)), and from the body's row. F9h built the residual's
  half on 2026-12-12 (pin 690): a handler's type is `Handler(P, A, () ->
  () with R)`, each install reads R off its own copy, and a row argument
  of the instance is joined, at each install, with the union of the rows
  the body's performs hand it. The world's half waits for F9d's third
  program.
A recursive group publishes one row for all its members in any order of
declaration (T2). The first point changes a sentence SYNTAX states; it is
decided because the kernel's instantiation decides it, and Morgan
reverses it by saying so.

**㉞ A fact that travels with a value is carried by the judgment's own
unification, and no walk beside the judgment computes it** (the builder,
2026-12-16, after Morgan asked what must be done for the whole and said
the work was turning into separate features bolted on; he reverses it by
saying so). Three chains of boxes found the same defect. A function's
effects were lost where the function travelled inside another value (F9a
to F9l). The memory a value lives in was lost at a part of a parameter,
a call through a function value, a closure's capture and a handler's arm
(F3a to F3d, K7). An untrusted value was lost through an operation's
answer, a handler's state and a store (K1b to K1f). In the second and
third, the fact is computed by a walk over the syntax after the judgment,
and each walk keeps its own list of the ways a value travels: a `let`, a
parameter, a part taken by a pattern, a field, an element, a call, a
function value, a partial application, a capture, an operation's answer,
an arm's parameter, a handler's configuration and state, a module value,
a stage's function. A value's type already travels through every one of
them, since the judgment unifies types wherever a value flows, and a
program whose types did not meet would not build. The first chain's fixes
went into the judgment's own types and unification, and held. So:
- What is true of a value is a part of its type: for a function its row
  (㉜), and for a value that holds memory the extent it lives in, which
  is the install whose `Alloc` made it (§11.1(a)) or a variable. The
  judgment's unification joins it, a scheme generalizes it, each use
  instantiates it and the declaration's face publishes it (⑧). What is
  true of a computation is its row, each effect at the install that
  answers it, so a store is `Mutate` at its target's extent
  (MENTL_MEMORY.md's first reading). What is true of one declaration, an
  arm's grade or a stage's latency, is a column at its node.
- A walk that computes such a fact beside the judgment is deleted in the
  landing that carries the fact, with every reader, and is never
  repaired. A program that gets past a walk is a failing test of the
  mechanism that owns the fact, and no box of its own (§11, "What comes
  before any order").
- Where the compiler's own source makes the right form costly, the
  source is what changes. ㉝'s second candidate kept the place out of the
  type because the compiler names `TList` in 394 places (`mentl query
  src/main.mn "refs of TList"`, pin 690), and built a union-find, an
  instantiation and a list of carriers of its own instead. Its first
  gate fell from 2,722 to 0 partly by rules the pass was missing and
  partly by loosening what the gate compared, which CLAUDE.md forbids.
- The five operators are where the rules live. `|>`, `<|`, `><`, `~>`
  and `<~` are the only shapes a flow has, so a fact needs one rule for
  each of them and one for each of the five kinds of value (§3), and
  none for an index loop, a flag or a tuple built by hand. The
  compiler's source holds 7,213 `match` sites, 362 functions that thread
  an index through their own call, 1,143 `|>`, 6 `<|`, 4 `><` and 1 `<~`
  (`mentl query src/main.mn census`, pin 690). So most of what the
  judgment reasons about in its own source is the style the language
  replaces, and each walk that leaves is written again as stages over
  facts the judgment wrote.
The label check loses its value at the same carriers, which marks it as
the same defect. ⑥ decided the label's form, so whether a label rides
the type or its walk reads the classes unification made is measured when
K1b is cut, before either is built. The value walk leaves the same way,
as the evaluator's abstract instance (⑧, §11.2): one evaluation of the
lowered program in the domain of ranges, where today a walk reads the
syntax, and in the domain of bytes it runs each claim at the edge values
of its types, so a false proof is found by the medium and not by a
program someone thought to write.

**㉟ A sequence is built by one literal with parts, and `++` leaves the
language** (the builder, 2026-12-17, at Morgan's word that the most
elegant and developer-friendly form decides; he reverses it by saying
so). `[...a, x, ...b]` is the list that holds `a`'s elements, then `x`,
then `b`'s, and `"…{s}…"` already builds text from parts. The literal is
the dual of the pattern that takes a list apart, `[head, ...rest]`, and
a record is already copied the same way, `{...user, age: user.age + 1}`,
so one spelling builds and takes apart lists, records and text. Each of
today's forms is a narrower case of it: `a ++ b` is `[...a, ...b]`,
`push(xs, x)` is `[...xs, x]`, and a literal with no spread is today's
literal, so the rule of one form per meaning (SYNTAX, "No redundant
form") keeps the literal alone. The literal states the whole value at
once, so the medium lays the value out from parts it can see: one
allocation of the summed length, the later parts written in place after
a first part the graph proves owned once (MENTL_MEMORY.md's M8), and no
list built at all where the value is only walked. `++`'s node, and the run-time shapes that it
and `push` keep in every list's header (§7), leave with it. Developers
know the spread from JavaScript, TypeScript and Dart, and Python writes
it `[*a, *b]`. The landing that builds it reads each value's place, so it
follows K7.

**㊱ A byte is an `Int` that stays between 0 and 255, and how it is
stored follows from that range** (the builder, 2026-12-17, at Morgan's
word that what the ultimate language would do decides; he reverses it by
saying so). `Byte` names a range, `type Byte = Int where 0 <= self &&
self <= 255`, as SYNTAX's refinements write any range, and a `String` is
a list of them. Arithmetic on bytes is integer arithmetic, so `s[0] +
200` is an `Int` that can be 455 and never wraps. Where a `Byte` is
wanted, as a string's element or a parameter typed `Byte`, the value
carries the claim that it is in range, proven where the value is made
or refused when the program is checked; nothing checks or truncates it
while the program runs. A `Byte` stands wherever an `Int` does, so
`[..."ab", 300]` is a list of `Int` whose first two elements are the
bytes widened, where `"ab" ++ [300]` stores the 300 as 44 on pin 691
(§7). How a value is stored is a projection of its proven range, which
is MENTL_MEMORY.md's law that a value's type is its layout: a list whose
elements stay between 0 and 255 is stored one byte each, and where such
a list is read as a list of `Int`, the lowering widens it once or reads
it at its own width, never the author. No conversion function, no
wrapping arithmetic and no run-time byte check exists. The byte check
that every `push` and `list_set` makes today leaves with it: 146 of the
2,095 places that can trap with no claim (pin 691). F11d builds it.

**㊲ A program with a hole is a function of the hole's answer, and a person
chooses between answers by what each run does** (Morgan, 2026-12-21, after
he was told what a yes means: a program that holds `??` can run while it is
being written, and can never be built or shipped that way; the form is the
builder's of 2026-12-22, after Morgan's "carried truth" and "everything as
close as possible to O(1)"; built in part, L5a and L5b). A hole is a
parameter of the program, and to run the program is to call it with an
answer. So:
- What a place demands of its answer is written at the `??` once, when the
  place is judged, as the claims that wait for the answer. What an answer
  gives is on its own declaration's face. Whether it fits is the two
  meeting. An answer is called proven only when every claim that waited for
  it, and every claim it raises itself, holds with it there. The enclosing
  function is never judged again for an answer.
- The program is judged and compiled once, with every answer that fits in
  the one module, and each run is handed the answer it plays. To try
  another answer costs its run and nothing else.
- `mentl compile` refuses a program that holds `??` as before, nothing
  unproven runs, and SYNTAX's rule that a hole is never executed stands:
  the module built to try answers has no start of its own, and runs only
  when it is handed one.
- The answer is chosen once for the whole run and from outside it, where a
  handler of `choose` (lib/choice.mn) answers in the middle of a run, as
  often as the run asks.
Three kinds of knowledge meet at a hole. What holds for every run, the
compiler knows, and it crosses into the program as its layout, an import it
does not have or a check it does not make. What happened in one run crosses
back only as an example a person can keep, never as a proof. Which answer
was meant, the person knows, and says by keeping one. A difference the runs
show is certain, and finding none proves nothing.

Four decisions of 2026-11-05 to 2026-11-10 are about method and are
written in CLAUDE.md: the work runs as boxes (2026-11-10), a change that
measures wrong is fixed forward, a cost ceiling bends only by a dated
allowance, and work kept only on a session's machine is not kept. Three
more of 2026-11-12 are there too: main follows every green pin, what a
session reads after it loses its context, and the five operators checked
at every landing.

---

## §5 · real · felt · unsurpassable — three aspects of one ultimate form

These three are not stages done one after another. They are three aspects of
the one form, and each is written out in full. The `.mn` code is judged by one
question only: what is the ultimate form?

1. **REAL — it works.** Compilation works end to end, the test battery
   passes, and the wheel emits correct WAT at its own fixed point.
2. **FELT — the human surface (L6).** `mentl where`, `mentl why`, the eight
   aspects at the caret, the gradient and reactivity. These are projections of
   the graph, never add-ons.
3. **UNSURPASSABLE — the frontier.** Modal effect synthesis (§4③), durable
   execution as a handler (§4④), Verify's own solver, native and GPU backends,
   and the e-graph. Each one is built *within* the medium.

**The felt endpoint.** A `??` is a typed constraint. The cursor forks a finite
set of candidates within a latency budget and runs each one through version,
infer, Verify and restore against its own version. Only the proven survivors
are shown. The ranker reads local intent (Reason chains, proximity, in-scope
vocabulary), and the tie-break teaches. Verify either decides a claim within
its decidable fragment or records explicit `V_Pending` debt. It never
silently assumes a claim is true.

**The optimality half** (Morgan, 2026-07-28): a proposal is optimal by
extraction. Each survivor is an equality class that the e-graph saturates
under effect-aware rewrites. Extraction picks the member with the lowest cost,
and the representation gradient fixes the widths. The aim is that
superoptimization is the default whenever an author writes code.

**The fork/merge duality.** The space of meanings is explored by forking:
candidates conflict, so each needs isolation. The space of forms is explored
by merging: the members of an e-graph class mean the same thing, so
saturation needs no isolation. Proof filters meanings, and cost orders forms.
When two forms tie, either one can be picked at no cost. When two meanings
tie, the medium has to ask the person. This is where the person cannot be
replaced, and it follows from the design rather than being assumed. Proving
first and extracting second is the only sound order. The effect row serves
both halves: it decides which rewrites are legal and which candidates are.

### §5.V · The verbs at the north star — three layers, and the medium derives the rest

A program is written in three layers and nothing else. The shape of every
flow is written with the five operators: `|>` runs stages in sequence, `<|`
sends one input to several branches, `><` runs independent pipelines side by
side, `~>` installs a handler over everything to its left, and `<~` feeds a
value back from the previous step. So the shape on the page is the shape the
medium holds. The claims are written on the stages: what a stage must never
do (`with !Alloc`) and what range its values keep (`-> SpinW`). What the
effects do is written at the right edge, as handlers, and no body says how
an effect is handled. The medium derives the rest: each stage's row, the
ownership of every value, the schedule of every fanout, the clock and the
memory of every cycle, the width of every number, and the proof that every
claim holds through every call and every handler installed anywhere, over
time. At any operator the cursor says the shape in one plain sentence and
names the fact it carries: the borrow at `<|`, the ownership and the
schedule at `><`, the stage completed and the slots the product fills at
`|>`, the handler and the effects its arms answer at `~>`, the depth and the
owner of the line at `<~` (built 2026-10-29; `mentl
examples/pulse/course/03-bus.mn:49:30` answers "the <| shares `dry` with 2
branches, borrowed, so they cannot race").

SYNTAX §«Composing the five» is the canon: one shape per operator with what
the medium derives when it is written, twelve rules for writing with the
five, lesson 3 of the course as the whole program with the cursor's answer
at each operator, and the distance between this picture and the artifact,
each row citing the §11 step that closes it. Every example of the syntax,
anywhere, is a real program in this repository, in canonical layout, with
the medium's answer at that site quoted from the pin (CLAUDE.md, "How to
talk about Mentl"). The wheel is the first program held to this canon. Much
of it was written before the canon and reads as its counter-example: index
loops where a pipeline over a sequence belongs, flags where a handler
belongs, tuples built by hand and taken apart on the next line. The census
measures that drift, steps 5 and 13 rewrite it (§11.5, §11.13), and none of
it is a style to copy into new code.

### §5.U · The value layer — one record read at four altitudes

A handler, its state, a closure, evidence, a continuation, a branch thunk, a
fold target and a representation host are all one contiguous record. The
record is addressed by a handle and read by one emit-time read,
`match lookup_ty(h)`.

- **Representation gradient**: `repr_of(Ty) -> Repr` (`RI32 | RI64 | RF64 |
  RF32 | RV128`, with widths chosen by a match). i32 is the smallest width;
  the gradient infers the rest, and a `repr` pin is an input, never a
  requirement. A record pointer stays one word, so the record can still be
  serialized with memcpy.
- **Multi-shot continuation**: the same record, frozen at a resume site. A
  tail resume returns. A held or multi-shot resume reifies the remainder.
  Persisting is a copy of the image.
- **Parallel topology**: the same record, forked as N branch thunks. The verb
  states only the topology, and a `~> Schedule` handler picks
  `Seq | Thread | Simd | Gpu`.
- **Structural fold**: `==`, compare, hash and show are folds over the five
  node-kinds. Equality is defined all the way down, sums included.
- **The keystone**, `TCont(R, S, ResumeDiscipline, EffRow)`, carries the
  effect world on the continuation, so `!E` also holds over time. A
  continuation resumed under a changed set of handlers is refused instead of
  running in a corrupted state.

### §5.O · The cost law — performance IS the Carried-Truth Law

**The cost of an operation is the size of the answer it was asked for, and
nothing else.** There are two costs, and they must never be confused.
*Derivation*, computing a fact, is O(1) amortized: a fact is computed once and
only read after that. Deriving it again in a later run breaks the rule just as
deriving it again at another call site does, and the image is what lets a
fact outlive a run. *Delivery*, handing over a value, costs O(what was asked
for), and it is the only cost that cannot be removed. The test is
falsifiable, and it is a gate: change nothing, compile again, and measure. A
compiler that works out its own earlier conclusions again should not be
called incremental.

Measure the hot path, and never trust an estimate made by reading code. Eight
readers missed the largest cost in the 2026-07-13 self-compile: the
resume-cardinality classifier, 98% of a sample under host `perf`. Profiling
the fixed compiler then took the self-compile from 1,400 s to 10 s. Running
`wasm-opt -O2` gave a measured 4% regression, because the cost is in the
algorithms, never in wasteful instructions. A change justified by a number
and by no rule is the wrong change.

Cost is on the board. The march's m3 leg ratchets its peak RSS. It also
compares the image's own high-water mark and its wall time with the pinned
boot compiling the same wheel in the same march, so each ratchet measures the
compiler, never the wheel's size or the machine's load. A ceiling never
rises, and a landing whose cost goes over one must bring the cost back down.
The work is built in this order, each layer making the next one O(1): (1) a
name is a handle from the lexer on; (2) every read is an O(1) chase: the
environment, the reach walks (§11.1), and instantiation shared instead of
cloned (§11.3); (3) the arena: every extent reclaims at its exit whatever its
published result does not reach (built); (4) parallel cursors on
deterministic `{arena, offset}` handles (§11.8).

Memory is this law's own account (§4⑨). The image is the memo of every
extent kept: a fact kept is bytes, and deriving it again is a miss. So a
module's memory is sized from what the compiler already knows when it
emits, never from a constant. Since 2026-10-29 the heap begins where the
static data ends and the declared pages are the ones `_start` fills, so a
course lesson with no arena begins in two 64 KiB pages and the grid
controller in 34, where every module began in 32 and held 288 after its
first allocation past them. Since 2026-10-30 a program that allocates
nothing after its start declares those pages as its maximum too. The
constants that remain for a program that does allocate, a 2 MB journal, a
256-page grow step and a 4 GB ceiling, are the residue that §11.8's budget
and §11.1's exhaustion fact replace.

---

## §6 · The bootstrap — the boot is the compiler

`boot/mentl.wasm` is the compiler: the pinned wheel at its fixed point, with
its chain of pins in `boot/PROVENANCE.md`. The throwaway seed that first
built it was deleted on 2026-07-10 (7401c4b), and the recipe for
bootstrapping from scratch is kept at tag `first-light`.

- **The fixed point.** `bash tools/march.sh` compiles the wheel with the boot
  to get m2, compiles the wheel with m2 to get m3, and checks that m2 == m3.
  If they differ, it builds m4 itself. If m3 == m4, the verdict is
  TRANSITION: the wheel's own output changed, and the pin is taken from m3.
  Anything else is BROKEN. `MARCH_REPIN=1` pins. Every pin pairs the fixed
  point with correctness: the micro battery, the frontier and the crown.
- **The substrate.** One WASM linear memory, allocated by a bump line in
  which every extent runs in an arena. A landing names its extents instead of
  inheriting a heap that only grows. Strings are `[len][bytes]`, with the
  `[−1][buf][start][len]` view. Lists are tagged flat, snoc, concat or slice.
  The boot imports only WASI preview1 and defines its own memory, so any
  preview1 engine can host it. The gates use the stock wasmtime release,
  pinned by version and digest (`bash tools/wasmtime-get.sh`). `mentl asm`
  assembles the wheel's own output.
- **Handler elimination** ("the proof becomes the dispatch": what is proven
  about a handler decides how it is called). A tail-resumptive handler
  becomes a direct call. A static singleton becomes a direct call with the
  record taken from the live world chain. A polymorphic handler becomes
  `call_indirect` through the record (evidence passing, never a vtable). A
  held or multi-shot handler becomes a heap continuation record. A handler,
  its state and a closure are one record, `[fn_ptr][nstate][state…][arms]`,
  and dispatch reads the install chain.

**The wheel's modules** (`src/`): `graph` (the graph: the versioned columns,
union-find, the forking handlers) · `types` (the metaschema: `Ty`, `Reason`,
`NodeBody`, `DiagKind`, the compiler's effects) · `effects` (the row algebra)
· `lexer`, `parser` (the text boundary) · `infer` (the judgment, the one
writer) · `env` (the scope) · `intern` · `own` (ownership grades) · `verify`
(refinements, the value walk, obligations) · `egraph` · `derive` (derivative
readings) · `lower`, `backends/wasm` (the projection to WAT) · `asm` (WAT to
bytes) · `driver` (the module DAG and layers) · `pipeline` (handler stacks,
diagnostics) · `format` · `query`, `cursor`, `cursor_transport`, `space`,
`mentl` (the reads: the facets, the eight aspects, the View, the gradient) ·
`synth_proposer` (the ??-fan) · `rename` (a rename, one write at a
declaration) · `board` (the standing bounds) · `sections` (the map that reads
the documents by part) · `cli`, `main` (the verbs) · `lsp`, `mcp`
(transports) · `canon`. The runtime library is `lib/`, which never imports
the compiler.

---

## §7 · What the artifact has not reached

§4 and §5 describe the target in the present tense. This section says where
the pinned compiler falls short of it, and where the two disagree, this
section is correct. Each entry says what is missing or false, the command or
program that shows it, and the §11 design that closes it. An entry leaves
when its design lands. What was built, and when, is `git log` and
`boot/PROVENANCE.md`; the accounts of landings that stood here until
2026-11-10 are in this file's history, at commit eefdcaaa. A count is read
from the command that prints it and is not written here. A gate that did
not run counts as unknown, never as passing.

**Programs the check accepts and the run breaks.** Four false proofs were
open on 2026-11-10, each run again that day on pin b46b71133838, and a
fifth was found on 2026-11-20. Two more were measured on 2026-12-05 on
pin `40d32798f19e`: a list an arena frees while older memory points to
it, and an untrusted value that reaches a trusted input. A third found
that day, a function with a precondition handed through a handler to a
callback that breaks it, was closed by T5 on 2026-12-06 (pin 681), and
its programs are fixtures (tests/micros/mn-handon-*.mn). Six more were
measured on 2026-12-07 on pin 681. F9a closed two of them the same day
(pin 682), and they are fixtures (tests/crown/leak-cap-*.mn). The other
four are below. One more was found on 2026-12-10 on pin 686: an arm that
calls its own parameter was graded by a module function of the same
name. P10a closed it on 2026-12-11 (pin 687), and its programs are
fixtures (tests/micros/mn-arm-callee-*.mn). Eight more were measured
on 2026-12-11 on pin 687, each a function handed to an operation
(below). One more, a list longer than any memory holds, was measured
on 2026-12-17 on pin 691 and closed by F11b the same day (pin 693), and
its programs are fixtures (tests/micros/mn-list-concat-past-memory-stops.mn,
mn-list-length-never-wraps.mn). Two more were measured that day: a list
and a string of different element widths joined (below). One more was
found the same day on pin 693, an arm that gives its install a value on
one path and resumes on another, and F12b closed it on 2026-12-18 (pin
696), with the arms F12 had graded wrongly and the helpers whose
parameters a local shadows; their programs are fixtures
(tests/micros/mn-arm-value-or-resume.mn, mn-arm-makes-stopping-fn.mn,
mn-tail-helper-*.mn and arm-grades.transcript). Programs written to break
it found two older ones the same day (below): an unwind that crosses a
frame which does not check for it, and a default read in the caller's
scope.
`mentl check` accepts each program below and `mentl run` shows the break. The
programs of 2026-12-05 were not kept, so each entry describes its
program well enough to write it again as the failing test of the
landing that closes it (§11.B).

- A `!Trap` recursion a million calls deep stops with "call stack
  exhausted": running out of stack is a trap that no row shows (§11.2).
- A handler of `trap` takes `Trap` out of the row while `trap` still stops
  the machine, so `main with !Trap` over a deliberate trap is accepted and
  the run stops (§11.12). Its arm never runs either: `(trap() + 3) ~>
  soft` under `handler soft { trap() => 7 }` builds, `mentl where FILE
  trap` answers `->0`, and the run stops where 7 is the install's value
  (2026-12-18, pins 695 and 696).
- A function that picks a member of its own recursive group in an `if`
  publishes none of that member's effects, so `fn quiet() with !Name =
  r(5)` is accepted and the run performs `ask` (§11.1). Measured again on
  2026-12-05: a 20-line program in which `quiet() with !Ask` calls `r`,
  and `r` picks between a pure function and one that calls `ask` and then
  `r`, builds with no message. The test that keeps a use from binding a
  member's row, `row_kept_by_exit` (src/infer.mn), covers two open rows
  and not a member's row meeting a closed one (§11.B, T2). Written again
  on 2026-12-11 and run on pin 687 under wasmtime: with `fn r(n) = { let
  pick = if n > 0 { asking } else { pure_one }`, then `pick(n) }`, and
  `fn asking(n) = ask() + r(n - 1)`, `mentl where` prints `quiet() ->
  Int with Diverge` under `with !Ask`, and the run performs `ask`. The
  verdict depends on source order: of the four orderings of the two
  declarations and the two branches, three build and run, and only
  `asking` declared first and named in the first branch is refused,
  naming the function value `pick`. `main`'s row is known whole in all
  four (`Alloc + Diverge`). The compiler's own source holds the same
  disagreement (2026-12-11, pin 687): `mentl why src/main.mn free_in_ty
  Mutate` follows `free_in_ty` through `free_in_row` to the store
  `cell_seen` makes, while `mentl why src/main.mn free_in_params Mutate`
  and `… row_carried_by Mutate` answer that each never uses Mutate,
  though `free_in_params` calls `free_in_ty` from the function it hands
  `map` and `row_carried_by` calls `free_in_row`. Members of one group
  publish different rows, so one of the two answers is wrong. The query
  layer's `with !Mutate` over `value_where` rests on those rows through
  `judgment_ty`, and the root census P12 adds rests on them through
  `free_in_params` and `free_in_eff_names`.
- A refinement claim left pending is assumed by its callee and checked
  nowhere when the program runs, so a read it proves can read outside its
  list; Morgan decided on 2026-11-12 that a program holding such a claim
  does not build (§4⑮), which is not built (§11.B, T1). The compiler's
  own lexer closed its last open position claim with F8 (pin 38ff3ab2de5f,
  2026-12-04). A sum that can
  wrap is such a claim since 2026-11-14:
  tests/micros/mn-sum-that-wraps-stays-open.mn prints its claim as
  pending, builds, and `mentl run` exits 4 after reading its list at the
  index -2147483648.
- The judgment's proof that an arena's exit needs no journal is still
  wrong in one shape, found on 2026-11-20 by programs written to break
  F3a's probe, and older than F3a: it fails the same way on pin
  c866711ba72e. A list built before an arena opens receives a list built
  inside it, `mentl check` accepts the program, and the run stops at the
  arena's own check, "a barrier journaled inside an extent the judgment
  proved root-free". None of the seven programs ran to a wrong value.
  They were kept only in the build container, so the shape is described
  here well enough to write them again as K4's failing tests. A handler's
  arm that writes into memory its operation is handed, or into its own
  configuration, roots no arena opened under the install. With `handler keeper { put_in(h, v) => { let _ = list_set(h, 0, v)
  resume() } }` installed around an arena, `put_in(old, build(10))` inside
  the arena stops the run: the arm's write is charged where the handler is
  installed, outside the arena, and the perform inside it charges nothing.
  The seven: the operation's argument whole and through a part, the
  configuration whole, through a part and through a record's field, a
  closure as the configuration, and the install around a function that
  opens the arena (§11.1(a), the install that answers each operation).
- F3c (2026-12-04, pin `40d32798f19e`) made the judgment record what each
  store puts into a list it built, so a function that fills a grid of its
  own is accepted under `with !Mutate`
  (`tests/micros/mn-alloc-contents-*.mn`). The record is wrong when the
  list has a second name the judgment does not follow. Six programs,
  written on 2026-12-05, each build a list inside an arena, give it a
  second name, store an older list through that name, and then store a new
  list into what the first name holds. `mentl check` accepts each. Each
  answers 7 on pins 674 to 678 and 0 on pin `40d32798f19e`, and 7 again
  with the arena removed. The six second names: a closure that returns
  the list, a closure that stores into the list it captured, an
  operation whose handler answers its argument, a handler's state, an
  `each` stage whose function stores into each element, and a `map` stage
  that returns each element. For the first, the two pins' modules differ
  in one call: the store is journaled on pin 678 and plain on pin
  `40d32798f19e`, so the arena frees a list the older one still points to.
  The cause is `apply_put_to_dests` (src/infer.mn). It records a store
  whose target is a named fresh list or a parameter, and for the six other
  kinds of target it records nothing and marks no list as changed. The
  compiler's own module is the same under both pins, so the compiler is
  not exposed. F3c did not change what a stage answers: `mentl query
  src/main.mn "claim of fold"` still says `returns: older` (§11.B, F3d).
  The first of the six, written again on 2026-12-11 (a closure that
  returns the list, `let get = () => fresh`, then `list_set(get(), 0,
  old)` inside the arena), builds on pin 687 and runs to 0 where 7 is
  right.
- An untrusted value reaches a trusted input through a handler, on pins
  `8a201af57d54` and `40d32798f19e` (2026-12-05). A list is handed to an
  operation whose handler answers it back, an untrusted string is stored
  through the answer, and `exec(cmds[0])` reads it through the first name:
  the 26-line program builds with no message. A second program does the
  same through a handler's state, `put(cmds)` and then `got()`. The same
  store through a closure's answer, a closure's capture, an `each` stage
  or a `map` stage is refused. The verifier reads an operation's answer as
  "memory the install holds" (`root_of_stop`, src/verify.mn) and a state
  field as its own memory, and the judgment reads the same perform by
  what the answering arm resumes with (`answered_targets`, src/infer.mn).
  Changing those two answers of `root_of_stop` on 2026-12-06 left both
  programs building. Probe lines in the label check (2026-12-07, pin 682)
  showed why: the store's target, the operation's answer, is placed at
  the install, and the arm's parameter `xs` at itself, never at the list
  the perform handed the arm, so the store meets no read and is dropped
  (§11.B, K1b). Both still build on pin 683 and run to 8.
- The label check misses routes through patterns, handlers and stored
  data (2026-12-06). Agents wrote programs to break it on pin 679, and
  the session ran each again on pin 681. All share five lines: `effect
  Trust { untrusted(v: String) -> Bool }`, `type Untrusted = String where
  untrusted(self)`, `type Trusted = String where !untrusted(self)`, `fn
  read_cmd() -> Untrusted = "rm -rf /"` and `fn exec(cmd: Trusted) =
  len(cmd)`. Sixteen, the two above among them, pass `mentl check` with
  no message about the label, and each run hands `exec` the untrusted
  string (exit 8) or a constant the untrusted string chose (exit 2 or 3):
  - a pair nested in a pair and taken apart two levels deep, `match
    (("ls", read_cmd()), "x") { ((_, c), _) => exec(c) }`, and the same
    through `let ((a, b), d) = …` and `exec(b)`;
  - a handler's state that starts as its configuration, `handler
    held(src: String) with kept = src { ask() => resume(kept) }` with
    `exec(ask()) ~> held(read_cmd())`, or as a call of the source, `with
    kept = read_cmd()`;
  - an arm that stores into the list its operation is handed, `put_in(xs,
    v) => { let _ = list_set(xs, 0, v) resume() }` with `put_in(cmds,
    read_cmd())` and then `exec(cmds[0])`, also with the handler
    installed around the whole body;
  - a sink handed to an operation and applied by the arm, `apply_to(f, c)
    => resume(f(c))` with `apply_to(exec, read_cmd()) ~> direct`, which
    pins 682 and 683 report as a pending claim, and which still builds;
  - implicit flows through stored data: a state set to "rm" or "ls -l" by
    a branch on `read_cmd()`, in the body through `put` or in the arm,
    and then answered to `exec`; a constant stored over `cmds[0]` with
    `list_set` under such a branch, and `exec(cmds[0])` after it; and an
    arm that resumes the body, which then calls `exec("ls")`, only when
    its configuration or its state, holding the untrusted string, equals
    "rm -rf /". The same choice made through a let's value or through a
    record, pair or list built in the branch is refused, and so is a
    resume decided by the operation's argument.
  Measured again on 2026-12-07 with probe lines in the label check, they
  split by where the source is lost (§11.B). The operation's answer, the
  state passed through `put` and `got`, and the arm's store into what it
  is handed are K1b's failing tests, since an arm's parameter is placed
  at itself as memory; the arm's store is K4a's charge as well. The state
  that starts as its configuration or as a call is K1d's, the nested pair
  K1e's, and the list store under a branch K1f's. The sink the arm
  applies waits for T1c. Fourteen more are left
  pending, so they build and their runs leak, until T1c makes a pending
  claim refuse the build: the sink as `map`'s stage over `[read_cmd()]`,
  by name or through a let-bound function literal; the sink composed
  behind a closure; the sink as a handler's configuration that the arm
  applies; a function value chosen by a branch on the untrusted string;
  a share whose first branch calls the sink; a split whose product fills
  the sink's slots; recursion that wraps the sink in closures; an arm
  that resumes with the sink as a function value; a record field holding
  a function literal that calls the sink; a let-bound function literal
  the untrusted value is piped into; `fold` starting from the untrusted
  value; `find` and `any` whose predicates compare with it. A list of
  sinks that a `map` stage applies to the untrusted value is refused,
  naming where the label entered. On pin 679 a refusal in a file with
  several functions named another function's call of the source as where
  the label entered (not run again on pin 681).
  One more route was found on 2026-12-22, on pins 696 and 697: a secret
  that chooses which pair is handed on whole, each pair answered by a call
  that states no secret is in it. The whole program checks clean, and what
  it logs depends on the password:

  ```
  effect Secrecy {
    secret(v: String) -> Bool
  }

  type Secret = String where secret(self)

  type Public = String where !secret(self)

  fn password() -> Secret = "hunter2"

  fn pair_yes() -> (Public, Int) = ("yes", 1)

  fn pair_no() -> (Public, Int) = ("no", 2)

  fn log_pair(entry: (Public, Int)) = match entry {
    (line, _) => len(line),
  }

  fn main() = log_pair(if password() == "hunter2" { pair_yes() } else { pair_no() })
  ```

  A claim's subject is a whole value, so for a part of a value built out of
  sight the check would have to ask about the whole, and that refuses a
  correct program whose pair holds a secret beside a public line. The form
  is a claim whose subject is a part (K1f). L5a closed the routes where the
  chosen value is claimed directly
  (tests/crown/leak-label-branch-picks-*.mn): until then a value already
  typed `Public` was never asked again where it was used.
- A function stored in a field by a function polymorphic in its row is
  lost to the field's readers (2026-12-07, pin 681). With `type Holds =
  Holds(() -> Int)` and `fn wrap(g) = Holds(() => g())`, `fn use_it(h)
  with !E = match h { Holds(f) => f() }` performed `op` when `main`
  called `use_it(wrap(() => op()))`; since F9b (pin 683) that program is
  refused, naming `use_it`'s clause. Through a function judged before
  `use_it` that calls `wrap(() => op())`, `use_it` still performs `op` on
  pin 683. With no clause and no handler, `use_it(wrap(() => op()))`
  builds and the run stops with "a perform found no handler", naming
  `E`; so does the same store into a nominal record's field. A handler
  installed inside such a function loses its world the same way: with
  `fn under_pause(f) = f() ~> pause`, a continuation that `pause`'s arm
  stores in a field, and that `main` resumes after the handler of `Get`
  has ended, builds, and the run stops naming `Get` (pins 682 and 683).
  The row variable of the polymorphic function stays in the field's row
  as an open edge, and the copy each caller makes of it joins nothing
  (§11.B: F9d and F9e).
- A field typed through an alias of a function type is read as pure
  (2026-12-07, pins 682 and 683). With `type Thunk = () -> Int` and
  `type Holds = Holds(Thunk)`, `fn call(h) = match h { Holds(f) => f()
  }` has no row, so `fn main() = call(Holds(() => op()))` builds with no
  handler of `E`, and the run stops with "a perform found no handler",
  naming `E`. Written `Holds(() -> Int)`, the program is refused with
  E_EffectUnhandled, which names the reader's call of `f`. No program in
  src/, lib/ or examples/ declares such an alias (§11.B, F9f).
- A function handed to an operation can still lose its effects on five
  routes, each judged on pin 690 (§11.B). Since F9h (pin 690) an arm
  that applies the function, a function the arm calls to apply it, and
  the library's `fanout_persisted` and `fanout_threaded` carry its row to
  each install, and the programs pin 689 built are refused
  (tests/crown/leak-op-arg-*.mn). With `effect Run { run_it(() -> Int)
  -> Int }` and `handler runner { run_it(thunk) => resume(thunk()) }`:
  `fn main() = (run_it(() => 2) + run_it(() => op())) ~> runner` builds
  and its run stops with "a perform found no handler", naming E, while
  the same two performs in the other order are refused (F9j); `fn quiet()
  with !E = run_it(() => op())` builds and, with the handler of E outside
  `runner`, runs to 7 (F9i). With `effect Echo { echo(() -> Int) -> () ->
  Int }` and `handler echoer { echo(f) => resume(f) }`, `fn main() =
  echo(() => op())() ~> echoer` builds and stops for E (F9k). With
  `handler runner with kept = () => 1 { run_it(thunk) => resume(kept())
  with kept = thunk }`, `fn main() = (run_it(() => op()) + run_it(() =>
  2)) ~> runner` builds and stops for E (F9l). And `fn main() =
  join_task(spawn_task(() => op()))`, whose operation no handler
  answers, builds with `main() -> a with Alloc + WasiThreads(Int, E)`,
  and its thread stops for E (F9i).
- Where an effect reaches `main` through a function handed to an
  operation, `mentl why FILE main E` stops at the install ("main uses E:
  at …, the install of `runner`", tests/crown/op-arg.transcript), and
  names neither the arm that applies the function nor the perform that
  hands it.
- One violation is refused twice when a function handed to an operation
  breaks the operation's own clause: once at the argument and again at
  the install that answers the perform, since the handler's instance
  carries the operation's gate and the install joins the function's row
  into it (tests/frontier/mn-persist-branch-external.mn, whose second
  line in tests/frontier/refusal-words.transcript is the install's).
  A `with !Alloc` over a perform whose op keeps its continuation as a
  record is refused twice the same way, and the second refusal names
  another handler's install as "the resume at 23:11-23:31" (a program of
  2026-12-18 on pin 696: `fn quiet(c) with !Alloc = ask(c) + 100` under
  a handler that resumes at its tail, with a second handler of `ask`
  installed elsewhere that gives its install a value on one path).
- A correct program is refused when a line opens with `[` after a `let`
  whose value is a function literal (2026-12-06, pin 681). In `fn main()
  = { let f = (c) => c + 1`, then `[f(2)] |> head }` on the next line,
  the parser reads `[f(2)]` as a subscript of the function literal, and
  `mentl check` prints "E_MissingVariable error: f" and "(Int) -> Int
  with Pure vs [a] — inferred from subscript receiver". After `let n =
  len("ab")` the same line starts a new statement and the program runs to
  2. SYNTAX says a newline separates statements and is transparent only
  around binary operators, so the parser misses a rule (§11.6, where the
  parser learns the rules it misses).
- No type tells a byte from an `Int`, so a store into a list is checked
  while the program runs. `s[0] + 200` over a String is typed `Byte` and its
  value can be 297. So `push` and `list_set` check that what goes into a
  String is between 0 and 255 (`store_strided`, lib/lists.mn), and that
  check charges them whatever the list holds: a `push` onto an `[Int]`
  cannot be `!Trap`, though `xs ++ [n]` can. What a byte is was decided on
  2026-12-17 (§4㊱): an `Int` between 0 and 255, stored by its range. F11d
  builds it. The join of a String and a list of `Int` was wrong for the same
  reason until F11c (pin 699) joined two widths as a list of words. What a
  stage answers over a String is typed as text and holds words, so it prints
  as numbers: `"abc" |> filter({ b => b != 98 })` in an interpolation prints
  `[97, 99]` (pins 698 and 699).
- An unwind can cross a frame that does not check for it. Measured on
  2026-12-18 on pins 695 and 696, the whole program:

  ```
  effect Ask {
    ask() -> Int
  }

  effect Bail {
    bail() -> Int
  }

  handler catcher {
    bail() => 7,
  }

  handler h {
    ask() => {
      let x = bail()
      resume(x)
    },
  }

  fn inner() = ask() + 1

  fn outer() = {
    let v = inner()
    trap()
  }

  fn main() = (outer() ~> h) ~> catcher
  ```

  `mentl check` reports no error and `mentl run` stops at `outer`'s
  `trap()` (exit 134), where 7, the value `catcher` gives its install,
  is right. The arm of `ask` performs `bail`, and `catcher`, outside the
  install of `h`, unwinds through the arm, the perform in `inner` and
  the call of `inner` in `outer`. A call checks for an unwind when its
  callee's row carries an effect one of whose ops may unwind (`can_yield`,
  src/lower.mn), and `inner`'s row carries only `Ask`, whose arm's own
  `bail` is charged at the install of `h`. Without the frame between, a
  perform's own site checks, and the run answers 7. The arm `{ let x =
  bail() trap() }` does the same, and so does `{ let x = foo() trap() }`
  with `fn foo() = bail()`; `mentl where` marks both `->!`, and `mentl
  query FILE unwinds` says nothing unwinds there, since the grade is
  drawn before any body is judged and the ops a callee performs do not
  enter it. The compiler's own `intern_view` arm has such a path, `None
  => fail(...)`, and `fail`'s handler `fail_said` gives its install a
  value (§11.2).
  A list stage loses a continuation the same way (2026-12-22, pins 698 and
  699). Where one handler of an op keeps the op's continuation as a record,
  a stage whose function performs that op answers an empty list or 0, with no
  message, under every handler of the op. The whole program:

  ```
  import io

  effect Pick {
    pick(Int) -> Int
  }

  handler tail {
    pick(x) => resume(x * 10),
  }

  handler held {
    pick(x) => {
      let answer = resume(x * 10)
      answer
    },
  }

  fn chosen() = [1, 2, 3] |> map({ x => pick(x) })

  fn summed() = [1, 2, 3] |> fold(0, (acc, x) => acc + pick(x))

  fn walked(n) = if n == 0 { [] } else { [pick(n)] ++ walked(n - 1) }

  fn main() = {
    let a = chosen() ~> tail
    let b = chosen() ~> held
    let c = summed() ~> tail
    let d = summed() ~> held
    let e = walked(3) ~> tail
    let f = walked(3) ~> held
    print_string("map {a} {b}, fold {c} {d}, recursion {e} {f}\n")
    0
  }
  ```

  It prints `map [] [], fold 0 0, recursion [30, 20, 10] [30, 20, 10]`,
  where `[10, 20, 30]` twice and 60 twice are right. The stage is not the
  cause. A handler written in a program does it too:

  ```
  import io

  effect Ask {
    ask(Int) -> Int
  }

  effect Sum {
    add(Int) -> ()
    total() -> Int
  }

  handler held {
    ask(n) => {
      let answer = resume(n * 10)
      answer
    },
  }

  handler summing(f) with sum = 0 {
    add(n) => resume() with sum = sum + f(n),
    total() => resume(sum),
  }

  fn walk(xs, i) = if 0 <= i && i < len(xs) {
    add(xs[i])
    walk(xs, i + 1)
  } else {
    ()
  }

  fn body() = {
    add(1)
    add(2)
    total()
  }

  fn looped(xs) = {
    walk(xs, 0)
    total()
  }

  fn main() = {
    let a = (body() ~> summing({ n => ask(n) })) ~> held
    let b = (looped([1, 2]) ~> summing({ n => ask(n) })) ~> held
    print_string("{a} {b}\n")
    0
  }
  ```

  It prints `30 0`, and 30 is right for both. `body` performs `add` itself,
  and a perform's own site asks whether some handler's arm may yield.
  `looped` calls `walk`, whose row names only `Sum`, whose own ops never
  yield, so the call checks nothing and the rest of `walk` is lost. The arm
  of `add` calls the function it was given, and that function performs
  `ask`. So a call must ask what a perform asks: whether any handler of an
  effect its callee's row names has an arm that may yield. That charges
  every call under such a handler, so what it costs the compiler's own
  module is measured first: F11b's like change took it from 840,622 lines to
  965,131.
- A default that names an earlier parameter reads the caller's binding
  of the name. Measured on 2026-12-18 on pin 695, the whole program:

  ```
  fn calle(f, g = f) = g()

  fn main() = {
    let f = () => 9
    calle(() => 5)
  }
  ```

  `mentl check` prints nothing and `mentl run` exits 9, where SYNTAX
  («Default parameter values») says the default is evaluated in the
  callee's parameter scope, so `g` is `calle`'s own `f` and the answer is
  5. With no `f` where the call stands, `fn main() = calle(() => 7)` is
  refused with "E_MissingVariable error: f" at the default (§11.3).
- A wrong proof is caught only where a fixture asks for a witness build
  with `// witness: N` on its first line, as
  tests/micros/mn-witness-proven-read-stops.mn does. No battery builds its
  other fixtures that way, and no verb builds a witness outside a battery
  (§11.B). A witness build keeps the checks of reads, cuts, divisions and
  conversions. It does not check a pattern's claim or a refinement, and its
  stop names the library's line and not the proven place (§11.10).
- The one count of wrong proofs is a single night's, taken with probe
  compilers that nothing keeps (2026-11-10, on the source pin ed44d08f50e7
  was built from). Built as witnesses, all 640 fixtures
  that state `// expect: N` answered their contracts (465 in tests/micros,
  154 in tests/frontier, 21 in tests/syntax). The twelve lessons, the two
  scores and the two hello programs each exited as their plain build does
  and wrote the same bytes. The compiler built as a witness compiled itself
  without stopping, and the module it wrote equals the one that built it.
  The probes: the compile in `battery_step`'s `ExpectRun` arm, then the one
  in `compile_run`, each put under `~> proofs(ProofsWitnessed)`. The count
  is zero for the proofs a witness build checks, and it says nothing of the
  four false proofs above, which a witness build does not check (§11.B).

**Claims and proof.**

- The course and the two scores do not check clean: `mentl verify` counts
  the programs the medium owes in each. A Nyquist bound that reads the
  installed rate inside its predicate is left pending (lesson 6). A
  division by a value nothing bounds charges `Trap` (lesson 7, Pulse). A
  frequency computed from a sine or a product is a claim the verifier
  cannot decide, since it decides integer ranges and no Float range
  (§11.3).
- The compiler's own claims are mostly open. `mentl check src/main.mn`
  prints its pending claims, nearly all of them the bounds of an index read
  or a cut. `mentl verify` prints three counts of that debt: open
  obligations, claims left open at explicit calls, and places that can trap
  with no claim. No command says how the counts relate (§11.3, §11.10,
  §11.13).
- `mentl check` itself stops with "call stack exhausted" (exit 134) on a
  function that stores into a list's slot a value computed from that slot
  and reads the slot afterwards. Found on 2026-12-21 on pin 696, the whole
  program:

  ```
  fn bump(cells) = {
    list_set(cells, 0, cells[0] + 1)
    cells[0]
  }

  fn main() = bump([41])
  ```

  A swap of two slots does the same:

  ```
  fn swap(cells) = {
    let first = cells[0]
    list_set(cells, 0, cells[1])
    list_set(cells, 1, first)
    cells[0] * 10 + cells[1]
  }

  fn main() = swap([4, 2])
  ```

  To say what `cells[0]` is, the verifier reads what was stored there, and
  that value is made from `cells[0]`: `path_leaves`, `operand_leaves`,
  `value_leaves` and `path_leaves` again (src/verify.mn), with nothing that
  remembers it has been there. With the slot read first, `let was =
  cells[0]`, and `was + 1` stored, the first program checks and runs to 42.
  It also checks when nothing reads the slot after the store (§11.3).
- The verifier reads no range through a division, and no `if` around a
  product. Measured on 2026-12-21 on pin 696 with `type Part = Int where
  0 <= self && self <= 1000`. `fn half(t: Part) -> Part = t / 2` and `fn
  guarded(t: Part) -> Part = if t < 500 { t * 2 } else { 1000 }` are left
  pending, and so are `t * t / 1000` and, over 0 to 30, `if t < 15 { t *
  60 } else { 900 }`. `1000 - t`, a chain of `if` that clamps a value, and
  a product of parameters whose declared ranges bound it are proven. The
  form that proves today gives the guarded value a name with a range of its
  own, `let early: Half = t` under `t < 15` (§11.3).
- Many of the compiler's unproven trap places still end in the library.
  Since F11c (pin 699) no list stage can trap, and `mentl query src/main.mn
  "census silent-trap"` counts 958 places, where pin 698 counted 2,095. The
  places left in three modules (format, cursor and pipeline, 69 of them) were
  read, and those that end in the library end at a cut of a string (`split`,
  `ends_with`), a byte read by an index (the string hash, which every map
  keyed by text runs, `hex_nibble`, `after_last_slash`), a call of
  `make_list` (`range`, and through it `str_contains`), the byte check in
  `push`, or `head`, `rest` and `last` of a list that may be empty. Most of
  the walks among them know their bounds and do not state them (§11.B, T1c
  with R1b).
- The wheel moved away from the five operators between pins
  `8a201af57d54` and `40d32798f19e`: `|>` sites 1,100 to 1,049, `match`
  sites 6,769 to 7,109 (`census`). The board's comments of 2026-11-27 to
  2026-12-04 say counts were lowered by walking lists "by pattern rather
  than through the library's trapping list stages", and `str_eq_loop`
  (lib/strings.mn) gained three tests it runs on every byte and an answer
  of `true` on a branch that cannot run. No census shape counts a list
  walk written by hand in place of a stage, or a let-chain (§11.B, P7).
- Two functions stored in one field are accepted in either order since
  F9b (pin 683), when each is stored by a construction.
  tests/frontier/mn-stored-fn-effect-poly.mn, whose two functions' rows
  are unlike in both directions once the library's walk is proven, runs
  to 42, and a pure function stored before an effectful one runs to 43,
  in one function and in two (tests/frontier/mn-field-row-pure-first.mn
  and its twin). Three routes still refuse a correct program by binding
  a field's row too early. A nominal record's field refuses the pure-first
  program, naming the two rows the wrong way round, "the declaration
  says `with E`, and the code here uses Pure" (§11.B, F9e). A
  constructor used as a value, `[() => 1] |> map(Holds)`, or applied
  with a hole, `Cmd("pure", ??)`, before a direct construction of an
  effectful function is refused with "the declaration says `with Pure`,
  and the code here uses E", though no declaration says `with Pure`
  (§11.B, F9g). And a function value joined in an `if` with a pure
  function literal takes the literal's empty row: `fn pick(f, b) = if b
  { f } else { () => 1 }` refuses `pick(() => op(), true)` (§11.B, F9c).
  An arm that answers a function it makes is refused the same way:
  with `handler giver { give() => resume(() => op()) }`, `give()()`
  under handlers of `Give` and `E` is told "the declaration says `with
  E`, and the code here uses Pure" (2026-12-11, pin 687; §11.B, F9e).
  A recursive helper that calls itself with a pure function binds its
  function parameter's row at Pure: with `fn rec(f, n) = if n == 0 {
  f() } else { rec(() => 5, n - 1) }`, the arm `ask() => rec(() =>
  resume(1), 2)` is told "the declaration says `with Pure`, and the code
  here uses Alloc", the record its held resume builds (2026-12-18, pin
  696). The answer is 5, since the arm's function is never called; pin
  695 graded the resume as the stack return and answered 105 (§11.B,
  F9d).
- A claim proven only through the program's calls leaves the `Trap` in the
  row, so `with !Trap` cannot rest on it yet (§11.3).
- `i32_or` and a signed shift over a value that is no constant are out of
  the verifier's sight, where a sum, a difference, a product, a mask and
  an unsigned shift carry both ends of their range. A call that answers
  300, passed where a byte is wanted, is left pending where the same
  constant written in place is refused, since a call's answers are read
  as values it may take (a scratch program, 2026-11-12; §11.3).
- Three programs that cannot trap are refused under `!Trap`, because the
  guard a callee's parameter carries is paid where it need not be. A
  let's claim that was proven is still read as owed: `let k: Positive =
  5`, then `inv(k)` over `fn inv(d: Positive) = 100 / d`, pays `Trap` at
  the call. A span does not say which operands it was computed from: `fn
  back(pos: ValidOffset) = at([4, 5], pos - 0)` pays `at`'s guard inside
  `back` whatever its caller proves. And a guard belongs to one parameter,
  so it cannot say that either of two preconditions would do: in `fn
  two(q: ValidOffset, r: ValidOffset, p) = if q <= p && r <= p { at([4,
  5], p) } else { 0 }` the guard goes to `r`, and a caller that proves `q`
  alone is refused (three scratch programs, 2026-11-14; §11.3).
- A guard an arm writes over its handler's own state is not read as a
  fact. Inside an arm, `if 0 <= at && at < len(bytes) { byte_at(bytes,
  at) }` over the state field `at` is left pending, and the same guard
  over a local first bound to `at` is proven, as it is over a function's
  parameter (a scratch program, 2026-11-12; §11.3, a handler is a
  judgment unit). Where the value the state starts at breaks the claim,
  the correct program is refused outright (2026-12-21, pin 696). With
  `handler reader with place = -1`, the arm `let xs = [7, 8, 9]` and then
  `resume(if 0 <= place && place < 3 { xs[place] } else { 0 }) with place
  = place + 1` is told "refinement predicate proven false at compile
  time: 0 <= place && place < len(xs)". Started at 0 it is left pending,
  and with `let here = place` read in its place it checks and runs to 7.
- A rule that relates two values is left pending, so the right formula and
  a wrong one look the same. Measured on 2026-12-21 on pin 696, the whole
  program:

  ```
  type Plan = {draw: Int, pulse: Int, spin: Int}

  type Balance = Plan where self.pulse + self.spin == self.draw

  fn right(draw: Int, spin: Int) -> Balance = Plan{draw: draw, pulse: draw - spin, spin: spin}

  fn wrong(draw: Int, spin: Int) -> Balance = Plan{draw: draw, pulse: spin, spin: spin}

  fn main() = wrong(3, 1).pulse
  ```

  `mentl check` leaves both claims pending and the program builds and
  runs. With every number known, the claim is decided both ways. No other
  spelling states the rule: a `where` after a function's answer type and
  one after a record type written in place are parse errors, and a guard
  that calls `trap()` under `with !Trap` is refused for the right formula
  too (§11.3; §11.8, linear arithmetic beyond the difference bounds).
- A parameter pinned to 64 bits passes `mentl check`, and the engine
  refuses the module the compiler writes for `fn high(n: i64) = n /
  65536`: "type mismatch: expected i64, found i32" (a scratch program,
  2026-11-12; §11.2).
- The judgment charges `Trap` at a call of `str_eq` and none at `==` on two
  strings, which runs the same function. `mentl why FILE F Trap` says a
  function that compares with `==` never uses `Trap`, and the module it
  compiles to calls `str_eq` (a scratch program, 2026-11-10). The
  comparison cannot stop a run, since `str_eq` reads only below the two
  lengths it found equal, but the judgment has not proven that, so one of
  its two answers is unproven. The compiler's own source still calls
  `str_eq` by name where SYNTAX says a developer writes `==` (`mentl query
  src/main.mn "refs of str_eq"`; §11.13).
- The traps facet does not follow the arms of a handler a function
  installs. Where a handler's arm reads a list by an index nothing bounds,
  `mentl query FILE traps` calls the place `main`'s own, with no claim and
  no path, while `mentl check` prints the arm's pending claim at its line
  and `mentl why FILE main Trap` follows the install into the arm (a
  scratch program, 2026-11-11; the grid controller showed it until its
  printing stopped trapping; §11.1). The census of places that can trap
  with no claim does not follow them either: when P3b deleted the two
  battery steps that called the query module's `reach_report` and
  `back_counts` directly, their 24 places left the compiler's count,
  while `mentl query FILE unreachable` and `written-back` still reach them
  through the query handler's arms (a candidate compiler, 2026-11-15).
- The list of places that can trap does not follow a function that a
  pipe's stage hands on, so every count read from it is too low: the
  board's, the one `mentl check` prints and `mentl query FILE traps`
  itself. It was seen on 2026-11-13 and 2026-12-18, when a walk written
  with `fold` or `all` took places out of the compiler's count though none
  had gained a claim, and its cause was found on 2026-12-22 on pin 696.
  With `fn risky(n: Int) -> Int = 100 / n`, the pipe `[1, 2, 0] |>
  map(risky) |> sum` lists one place, the `map` stage with no claim, and
  not the division that stops the program, while `sum(map(risky, [1, 2,
  0]))` lists the division. `trap_call` (src/query.mn)
  reads what a call hands on from the node's children. A `|>`'s children
  are its two sides, so the arguments of its stage are never read, and a
  function literal as a stage, the step of a `<~` and the function a `><`
  runs are missed the same way. `mentl why` does read them (`stage_entry`,
  src/infer.mn), so the two answers disagree about one pipe. The fix was
  built, measured and taken out again, because it raises the board's count
  on the compiler's own source from 2,095 to 2,320: the bound has been
  missing 225 places. That was measured before F11c took the check in
  `make_list` out of the stages, which was behind most of them, so it is
  measured again before it lands (§11.B). It reads
  the slots the call's judgment wrote, and follows an operator to the
  function it runs. In `trap_call`, `let handed = applied_args(h) |>
  filter(value_carries(trap_effect(), ??))` takes the place of the read of
  the children, `hands_trap` leaves, and two functions change:

  ```
  fn trap_place(acc, h) = match graph_node_body(h) {
    NExpr(PipeExpr(PFanout(_), _, runs)) | NExpr(PipeExpr(PFeedback, runs, _)) => trap_handed(acc, runs),
    NExpr(PipeExpr(PForward, _, stage)) => match called_decl(stage) {
      Some(d) => trap_call(acc, h, d),
      None => trap_handed(acc, stage),
    },
    NExpr(_) | NStmt(_) | NPat(_) | NHole(_) | NModule(_) | NLink(_) | NTypeAnn(_) | NName(_)
    | NRow(_) | NParam(_) => match called_decl(h) {
      Some(d) => trap_call(acc, h, d),
      None => trap_found(acc, h, None),
    },
  }

  fn trap_handed(acc, v) = match called_decl(v) {
    Some(d) => trap_call(acc, v, d),
    None => match graph_node_body(v) {
      NExpr(LambdaExpr(_, _)) => node_children(v) |> fold(acc, trap_walk),
      NExpr(_) | NStmt(_) | NPat(_) | NHole(_) | NModule(_) | NLink(_) | NTypeAnn(_) | NName(_)
      | NRow(_) | NParam(_) => trap_found(acc, v, None),
    },
  }
  ```

  One route is left with it: `ns >< third` still lists the `><`, since
  after the judgment the node calls the operation the operator lowers to,
  which has no body, so `trap_call`'s arm for such a callee must follow
  what is handed on too (§11.1).
- A `??` anywhere in a function's body hides every place in that body that
  can trap, and `mentl why` then says something false about it. Measured on
  2026-12-22 on pin 698, the whole program:

  ```
  fn power(n: Int) -> Int = {
    let picked: Int = ??
    100 / n
  }

  fn main() = power(3)
  ```

  `mentl query FILE traps` lists the call of `power` in `main` and not the
  division, and `mentl why FILE power Trap` answers "the body's row without a site — a
  guard a callee's precondition hands to its caller". Without the hole's
  line the first lists the division and the second names the operator `/`.
  `row_of_subtree` (src/graph.mn) answers `None` for a body that holds a
  hole, meaning that its row is not known, and `carries` (src/infer.mn)
  reads `None` as "does not carry" (§11.1).
- A branch that never returns leaves its function's claim open. With `type
  Count = Int where 0 <= self`, `fn or_stop(n: Int) -> Count = if n < 0 {
  trap() } else { n }` is left pending at `Count`, and so it is with
  `exhausted()`. Such a call has no value, so it gives the claim nothing to
  hold for. That an op never returns is known to src/infer.mn
  (`op_never_returns`) and out of src/verify.mn's sight (2026-12-22, pin
  698; §11.3, an op's face).
- `mentl teach` proposes locks, preconditions and lifts and little else,
  and lists every function's step in source order with nothing ranked
  (`mentl teach examples/pulse/course/07-bounds.mn`; §11.5).
- A refusal offers no fix. A dropped value goes unreported outside the
  stage of `each`. Accepting a proposal is not one write at the hole's
  node, and its provenance does not outlive its process (§11.5, §11.6).
- A proposal can be text that does not check. `mentl accept` writes
  `Box(??)` where `tests/proposals/box-fill.mn` says the hole fills with
  it, and `mentl check` refuses the file that results, since a call that
  still holds `??` is a function waiting for that argument (pin 686;
  §11.B, L1c).
- An answer offered at a `??` as proven can still break what its program
  states. Each program below was asked at its `??` on pin 697
  (2026-12-22), and the answer named after it was offered as proven.
  Written in, that answer makes `mentl check` print an error, or leave open
  a claim that a right answer proves. Shared by all: `type Percent = Int
  where 0 <= self && self <= 100`, `fn takes(p: Percent) -> Int = p`, `fn
  plain(n: Int) -> Int = n`, `fn said(n: Int) -> String = "{n}"`, and `fn
  kept(n: Int) -> Percent = if n < 0 { 0 } else if n > 100 { 100 } else { n
  }`.
  - What the answer asks of the function's callers is not asked of them
    (§11.B, L5e). `fn power(n) = n |> ??` with `fn main() = power(300)`
    offers `takes`, and so it does through `fn outer(m) = power(m)` with
    `fn main() = outer(300)`. The same gap refuses a right answer: `fn
    power(n) = takes(??)` with `fn main() = 0` refuses `n`, though nothing
    calls `power`.
  - A claim proven from what the program does today is not asked again when
    the answer adds to that (L5f). `fn loose(n: Int) -> Int = 100 / n`, `fn
    power(n: Int) -> Int = n |> ??` and `fn main() = loose(5) + power(0)`
    offer `loose`, whose division is proven because its one call hands it
    5. `fn loose(n: Int) -> Int = 0`, `fn share(n: Int) -> Int = 100 / n`,
    `fn power(n: Int) -> Int = share(??)` and `fn main() = share(4) +
    power(3)` offer `loose(n)`. With `fn stamp(xs: [Int]) -> Int` whose
    body is `list_set(xs, 0, 0)` and then `5`, a function that reads `let
    xs = [4, 2]`, `let a = xs |> ??` and `a + 100 / xs[0]` offers `stamp`,
    and with `let a: Int = ??` it offers `stamp(xs)`. Either writes the
    zero that the next line divides by.
  - What the answer decides about the function's type does not reach the
    function's other uses (L5g). `fn power(n: Int) = n |> ??` with `fn
    main() = 1 + power(3)` offers `said`, which answers text, and so it
    does through `fn inner(n: Int) = n |> ??` and `fn power(n: Int) =
    inner(n)`. With `fn main() = len(["a"] ++ power(3)) + len([true] ++
    power(3))` it offers `plain`, where only `fn empty(n: Int) = []` fits.
    With `import clock` and `fn ticks(n: Int) -> Int = match clock_now() {
    Instant(now) => n + now, }`, the functions `fn power(n: Int) = n |> ??`,
    `fn quiet(n: Int) with !Clock = power(n)` and `fn main() = quiet(3)`
    offer `ticks`, which reads the clock.
  - An answer uses up a value the next line needs (L5h). With `fn spend(own
    xs: [Int]) -> [Int] = xs`, a function over `own xs: [Int]` that reads
    `let first = xs |> ??`, `let second = spend(xs)` and `[len(first),
    len(second)]` offers `spend`, and so does `let first = ??(xs)`. Before
    any hole the pipe itself is judged wrongly there: with `fn look(ref xs:
    [Int]) -> [Int] = [len(xs)]`, `xs |> look` in that place is refused
    with "'xs' consumed twice", though `look` only borrows, and `look(xs)`
    checks clean.
  - A claim whose reading stops before it meets the hole does not wait for
    the answer (L5i). With `fn loose(n: Int) -> Int = 1000`, the function
    `helper(cell: [Int], x)` whose body is `list_set(cell, 0, 1)` and then
    `if cell[0] == 0 { x } else { x |> ?? }`, and `fn power(n: Int) ->
    Percent = helper([0], 50)`, the hole offers `loose`.
- The caret offers answers at a slot that a pipe already fills. In `fn
  main() = 9 |> less(??, 2) |> ??` over `fn less(a: Int, b: Int) -> Int = a
  - b`, the first `??` is where 9 goes, and `mentl FILE:L:C` there says "3
  proven survivors — a tie: 0, 1, -1", though each of the three written in
  is refused, since the pipe then has no slot to fill. `hole_is_open_slot`
  (src/graph.mn) tells such a slot from a hole, and the proposer does not
  ask it (2026-12-22, pin 698; §11.B, L5c).
- Where the verifier cannot decide a claim even with the right answer
  written in, an answer is offered beside the claim it leaves open
  (2026-12-22, pin 697). The routes: a limit on the elements of `ns |>
  map(??)`, on a handler's state, on one part of a share `n <| (??, f)`,
  on a field of the record the hole builds, on `xs[0]` or `xs[1]` of the
  list the hole builds, and on what a function that is handed the hole
  answers (`fn applied(f, n) = f(n)`, `applied(??, n)`). The same gap shows
  with no hole: `fn power(n: Int, f) -> Percent = n |> f` with `fn main() =
  power(3, kept)` leaves its claim open, though `kept` answers a `Percent`
  (§11.3).
- A session can call a claim proven after an edit that breaks it. Measured
  on 2026-12-22 on pins 696 and 697, the whole program:

  ```
  fn loose(n: Int) -> Int = 100 / n

  fn kept(n: Int) -> Int = 7

  fn main() = loose(5) + kept(0)
  ```

  In one `mentl session`, change `loose(5)` to `loose(0)`. The caret on the
  division then shows no open claim, while a cold `mentl check` of the
  changed file says `n != 0` is pending. An edit asks again the statements
  it changed and the ones that refer to them (`edit_judged`,
  src/driver.mn), and never a function whose claim was proven from the
  call that changed (§11.B, L5f).
- An effect's operation is never offered at a hole, nor is a constructor
  that takes no fields offered as an argument. `vocabulary_step`
  (src/synth_proposer.mn) passes every operation by, though a call of one
  has a type and a row like a function's. So at the grid controller's nine
  `because(…)` lines, which say why it decided, the one answer left is
  `()`, "do nothing", and the medium fills it. Pin 696 asked there only
  because it called a loop proven whose own position claim was open
  (2026-12-22; §11.B, L1d).
- Asking what else could stand at an expression can run out of memory.
  `mentl query src/own.mn written-back` stops with "trap: memory is
  exhausted" (exit 134) after 81 seconds on pin 697, and on pin 696 as
  well (2026-12-22). In a profile of it, 88.8% of 11,271 samples taken
  every 10 ms stand under `times_leaves` (src/synth_proposer.mn): at each
  argument of each call it tries, the search counts again how many choices
  every function in its index could make (§11.B, L5d).
- Compiling a chain of named branches doubles in cost at each step. With
  `type Percent = Int where 0 <= self && self <= 100` and `fn takes(p:
  Percent) -> Int = p`, take a function `power(n: Int, c: Bool)` that says
  `let a0 = n`, then `let a1 = if c { a0 } else { a0 + 1 }` and so on to
  `aK`, and ends with `takes(aK)`. On pin 696 (2026-12-22) it compiles in
  0.28 seconds and 57 MB at K = 4, 0.46 and 69 MB at 10, 0.95 and 148 MB at
  12, and 3.89 and 465 MB at 14. Read from the code and not measured
  further: the verifier reads a let's value again on every path that leads
  to it (`leaves_at_binder` and `or_let_tails`, src/verify.mn), and only a
  loop stops it. A value read once and kept at its node would cost one
  visit for each let (§11.2, the evaluator's abstract instance).
- A hole with one answer left is filled with something the author did not
  write about one time in four. Asked for each of the 717 expressions of
  the twelve lessons and the 475 of the grid controller (2026-12-22, pin
  697, `mentl query FILE written-back`), the oracle fills 94, and 22 of
  those are wrong; the query names each as "filled with". Nine of the 22
  are `()` at the controller's `because(…)` lines, where the right text is
  an effect's operation. Pin 696 filled 67, and 12 were wrong. Two of
  those 12 left claims open that the author's text proves, and the
  author's text is written back there now (`soft_clip` in lessons 1 and
  7). Of the other ten, 4 written in do not build and 6 build with nothing
  said, such as `addr(buf)` filled with `buf` in lesson 12. One answer
  left is therefore no sign that it is the right one, and `mentl accept`
  writes it without a question (§11.B, L1c and L1d; §11.5).
- The oracle leaves most of a program's expressions unwritten. Asked for
  each of lesson 8's 41 expressions, pin 697 writes back 6, puts the
  author's text first at 14 and among the proven at 12, fills 1 with
  something else and asks without the author's text at 8; on
  src/board.mn's 250 it asks without it at 81 and proposes nothing at 44
  (`mentl query FILE written-back`). It builds no operator expression,
  index read or literal argument, and no call of a function whose return
  is a type variable (§11.B, L1d; §11.5). Asking is slow on a compiler
  module: 475 seconds for src/board.mn, where pin 685, which built no
  calls, took 46 (§11.8).
- A build whose claim the verifier could not decide is called proven.
  Given such a program, `mentl mcp` builds it to `.build/mcp/last.wat`,
  and a refusal that follows says that file "is the previous proven
  build, not this program" (a transcript on pin c866711ba72e,
  2026-11-17). Once a program holding an open claim does not build
  (§11.B, T1), every build at that path is proven.
- Every claim a program states can hold while the program does the wrong
  thing, and nothing in the medium says so. The grid controller is such a
  program (2026-12-21, pin 696). In an ordinary hour at a steady 59.7 Hz
  its flywheel gives 100 kW and its battery nothing, so the grid gets 100
  kW. At 60.3 Hz the flywheel takes 100 kW and the battery gives 100 kW,
  so the grid gets nothing. The comment above
  examples/grid/station.mn:259 says the battery covers the flywheel's
  top-up; the line covers whatever the flywheel takes, and `&& fast == 0`
  added to its condition does what the comment says. A second pair
  disagrees: the header says the flywheel pushes against a fast change,
  and `reflex` pushes against the deviation, so a frequency falling fast
  from 60.03 Hz is pushed further down for its first five readings. Which
  text is right is Morgan's to say, and the program is unchanged. The
  gate cannot help, since it judges the program it is given and never says
  what a change does: `propose` answers "PROVEN — every claim in the
  program is proven" for the controller as written, for the repaired line
  and for four versions changed to be dangerous, one of which empties the
  battery in the hour meant for charging it. How little a program's claims
  settle can be measured: asked at each expression, the oracle is left
  with the author's own text alone at 66 of the lessons' 717 and at 6 of
  the controller's 475 (2026-12-22, pin 697, `mentl query FILE
  written-back`; §11.15).

**The row.**

- A program builds while its `main` holds a variable the judgment never
  decided (§4㉛). Since P12 the board counts such roots by the place the
  variable stands, asked as `mentl query FILE "census root-open"` and
  likewise `root-instance`, `root-param` and `root-result`: the
  compiler's own root ends `Cast(() -> a with e)`, course lesson 10
  holds `WasiThreads(a, e)` and lesson 12 takes `argv: [a]`, and each
  battery holds its fixtures to the ceilings in src/board.mn. None of
  the four is refused yet: the row's tail becomes a refusal at the end
  of F9d (§11.B), and since F9h (pin 690) a variable in an instance's
  arguments at `main` is an argument no install bound. A parameter of
  `main` is the host's arguments, and nothing
  yet says that `argv` is `[String]`.
- Absence is proven per effect and per instance, never per install. Two
  installs of one instance are one fact to a negation, and no row reads
  the link from a perform to the install that answers it (§11.1).
- Every list stage that builds a list carries `Alloc`, and every one
  carries `Diverge`, so a pipeline over a list is refused under `!Alloc`
  where the same work as an index walk is accepted:
  `fn energy(xs) with !Alloc = xs |> map(square) |> fold(0, plus)`
  (§11.13). Early exit cannot be written: `any`, `all`, `find` and `take`
  visit every element (§11.7).
- A recursion by a counter, a cycle of two functions, a loop that ends when
  a handler's state reaches a bound, and the float printer's walks perform
  `Diverge` (§11.1).
- A handler of `Alloc` is always lowered as an arena, and its arms never
  run (§11.12).
- No Mentl program can reach a network, so every `!Network` is true by
  construction: `mentl query examples/grid/station.mn "provider of fetch"`
  answers that no handler declares an arm for it (§11.14). The clock's real
  handlers do not build, and its test handlers answer the same values on
  every run (§11.11).

**Memory.**

- Every list carries a header word naming its run-time shape, and every
  read of an element dispatches on it (`seq_shape`, lib/lists.mn): flat, a
  node `push` makes, a node `++` makes, or a view that `slice` or a rest
  pattern makes. MENTL_MEMORY.md's law says a value carries no header and
  its type is its layout, and its residue table says no header exists but
  the closure's, so the table misses this one. `++` and `push` never write
  in place, since the library cannot see ownership, and a `++` node keeps
  both operands alive as long as the result, which is why K7b joins their
  places. The law's form: "this sequence, then that one" is a value the
  author states; where the graph proves the first part owned once, the
  rest is written after it in its own storage, otherwise the value is made
  once, and a sequence that is only walked is never built; a view is its
  base, a start and a length carried as a value. MENTL_MEMORY.md's M8
  (reuse in place where owned) and M9 (layout as projection) delete the
  header and the four shapes, after K7, whose places they read. The
  surface was decided on 2026-12-17 (§4㉟): a literal with parts,
  `[...a, ...b]`, the dual of the pattern `[h, ...rest]`, and `++`
  leaves the language.
- A handler's state that is replaced at every step is never given back
  while the handler stands. Measured on 2026-12-21 on pin 696, the whole
  program:

  ```
  import arena

  import io

  import memory

  effect Keep {
    keep(Int) -> Int
  }

  handler window with last = [0, 0, 0, 0] {
    keep(x) => {
      let next = [x, last[0], last[1], last[2]]
      resume(next[0] + next[3]) with last = next
    },
  }

  fn step(i) = keep(i) ~> arena

  fn steps(i, n, acc) = if i >= n { acc } else { steps(i + 1, n, (acc + step(i)) % 1000) }

  fn run(n) = {
    let before = addr_diff(heap_mark(), null_addr())
    let answer = steps(0, n, 0) ~> window
    let after = addr_diff(heap_mark(), null_addr())
    print_string("{n} steps: answer {answer}, {after - before} bytes kept, {memory_pages()} pages\n")
  }

  fn main() = {
    run(1000)
    run(10000)
    run(100000)
    run(1000000)
    0
  }
  ```

  It keeps 24,064 bytes after 1,000 steps, 240,064 after 10,000,
  2,400,064 after 100,000 and 24,000,064 after 1,000,000, though only the
  newest list is ever read, and that is 24 bytes. A line of text held the
  same way keeps 48 bytes a step. A function held the same way (`handler
  rule with next = { x => x } { keep(x) => resume(next(x)) with next = { y
  => y + x }, }`) keeps 16 bytes a step, and every step's region is kept
  whole. The grid controller holds numbers in its state and keeps
  nothing. The same loop written as a tree of arenas, with no change to
  the compiler, keeps 304 bytes after 1,023 steps, 400 after 16,383, 472
  after 131,071 and 544 after 1,048,575, and answers the same:

  ```
  fn block(size, i, acc) = {
    if size <= 1 {
      (acc + keep(i)) % 1000
    } else {
      let half = size / 2
      block(half, i + half, block(half, i, acc))
    }
  } ~> arena

  fn steps(size, i, n, acc) = if i >= n { acc } else { steps(size * 2, i + size, n, block(size, i, acc)) }
  ```

  It is called as `steps(1, 0, n, 0) ~> window`. The loop with one arena
  for each step keeps 25,165,864 bytes after 1,048,575 steps (§11.16).
- Two resumptions of one perform share what the computation made before
  it. Measured on 2026-12-21 on pin 696, the whole program:

  ```
  import io

  effect Pick {
    pick() -> Int
  }

  handler both {
    pick() => 100 * resume(1) + resume(1),
  }

  fn body(cells) = {
    let step = pick()
    let was = cells[0]
    list_set(cells, 0, was + step)
    cells[0]
  }

  fn main() = {
    let answer = body([0]) ~> both
    print_string("{answer}\n")
    0
  }
  ```

  It prints 102, where each resumption reading the list as it stood at the
  perform gives 101. A feedback line does the same: with `fn counted(x) =
  { p => p + x } <~ delay(1)` and a `body()` that picks a step and calls
  `counted(step)` twice, the program prints 204, where a line of its own
  for each resumption gives 202. So does a handler installed between the
  two: 1224 instead of 1222. This is why a choice in an audio chain cannot
  be made by resuming twice today: the second answer would play through
  the first answer's filter memory (§11.12, §11.16).
- Without a footprint claim on `main`, the arena journal (2 MB), the grow
  step (256 pages) and the ceiling (4 GB) are the compiler's own constants.
  A program that opens an arena starts in 34 pages for that reason; `mentl
  < FILE` prints a program's footprint line (§11.8).
- A module's string literals start at address 65,536 whatever the
  program, so the first page of every program holds nothing above the
  first 4,096 bytes: until pin 685 the static closure records stood
  there, and they now follow the strings (`string_literal_collector`,
  src/backends/wasm.mn; §11.8).
- Compiling grows faster than the program. A program of functions in a
  binary tree, compiled from stdin on pin 685's candidate, took 2.90
  seconds at 7,801 functions, 5.05 at 12,001 and 35.80 at 40,001
  (2026-12-09). No profile of it has been read (§11.6).
- No course lesson has a constant footprint. Each allocates its file's
  buffer after the start, at a size it computes when it runs (§11.2).
- The compiler yields, so it keeps every list-store barrier, and none of
  its arena exits is proven root-free. `mentl query src/main.mn "census
  arena-unknown"` lists the installs whose roots the judgment left unknown,
  each with the write it could not place (§11.8).
- A part read off a value out of sight, a list's element above all, is
  read as older memory, because the judgment keeps nothing of what a store
  put into an allocation. `mentl verify` counts the values the verifier's
  walk cannot place (§11.8). A walk that takes a parameter apart by
  pattern adds to that count where the same walk by cuts does not: over a
  string parameter `rest`, `match rest { [_, ...tail] => search(tail, i +
  1), [] => -1 }` leaves `tail` unplaced, "part of the value taken apart",
  and `search(str_slice(rest, 1, byte_len(rest)), i + 1)` leaves nothing
  (a scratch program, 2026-11-13).
- Why the memory walk cannot place 30,336 values in the compiler's source
  (pin 690, 2026-12-12). The judgment does not record where a value's
  memory lives. After the judgment, a separate walk (`roots_of` in
  src/verify.mn, over `stops_of` in src/graph.mn) traces each value back
  to the allocations it may be, and reads a call through the callee's
  store claim. Its answers name allocations it can see, so memory older
  than the function has no name in them, and the walk gives up at three
  kinds of value. The first is a part of a parameter: a scratch function
  `match sh { Leaf(s) => s, Pair(_, _) => "pair" }`, whose only call hands
  it `Leaf("z")`, has the claim "returns: older". The second is an effect
  operation's answer, unless the handler is installed in the same
  function. The third is what a function argument returns. The library's
  stages carry every value through a handler's state and a call of `f`
  (`fn fold(init, f, xs) = { iterate(xs); result() } ~> fold_handler(f,
  init)`), so `fold`'s claim says "returns: older" and every value a stage
  builds is unplaced where it is used. Generic code adds values whose type
  is a type variable, which the census counts as memory (`resume(h + 1)`
  in a generic handler has type `a`). By the node that stopped the walk
  (`mentl query src/main.mn unplaced-causes`): 12,719 parts of a value
  taken apart, 11,016 answers of named functions (`fold` 351, `flat_map`
  343), 2,453 answers of effect operations (`graph_node_body` 637), 1,571
  field reads, 1,274 nodes out of sight, and fewer than 800 of each other
  kind. The judgment already relates each such value to where it came
  from: at the unplaced `s`, the caret says its type flows from the field
  of the `Leaf` that `shape_at` answered. It keeps no slot for the extent
  that memory belongs to. §4㉝ is the design that closes this (K7, §11.B).
- What the second places candidate measured before it was set aside
  (2026-12-13 to 2026-12-16, §4㉞). Its patch is kept outside the
  repository and its measurements stay true of the language, so any form
  of K7 carries them. `++` builds a value that refers to both of its
  operands, so its answer is each operand's memory as well as fresh
  memory. A rest pattern (`[x, ...more]`) is a view of its whole's
  memory. A record type applied as its own constructor builds a value
  that holds the record. A constructor that takes no fields is static
  data. A parameter's default is evaluated in the function's own scope at
  each call that leaves the parameter out. A type variable that
  arithmetic demands a number of can hold only an integer, a float or a
  byte, and `holds_memory` (src/verify.mn) answers that it may hold
  memory. The candidate read the raw library's bodies again at every
  call, and 45,056 of the 86,191 values of the compiler's source that
  have parts came out as their own contents: `list_index` reads a view's
  base list with `load_addr` and calls itself on it, so a list met what
  it stores. A primitive read through its declared face has no body to
  read (§11.3).
- An arena opened inside a spawned branch sometimes keeps its region, in 10
  of 200 runs on 2026-11-11, when the other branch takes a chunk of the
  shared line between two of its own (§11.B, "Three checks that failed at
  random").
  The program, tests/frontier/arena/spawning-module-runs-the-body.mn,
  asserts only what holds on every run, and the landing that gives each
  instance a memory of its own closes it (MENTL_MEMORY.md, "Two
  memories").
- A resume does not restore host resources. Resuming on another machine
  and a session that outlives its process are open (§11.6).
- SIMD and GPU schedules run their branches one after another. A branch
  that answers a Float traps at a thread's join (§11.2). The compile is
  sequential, and forks run one at a time (§11.8).

**The graph and the lowering.**

- A handler applied to a configuration whose call may suspend does not
  build. Measured on 2026-12-18 on pins 695 and 696, the whole program:

  ```
  effect Choice {
    choose() -> Int
  }

  effect Get {
    get() -> Int
  }

  handler every {
    choose() => resume(1) + resume(2),
  }

  handler holds(k) {
    get() => resume(k),
  }

  fn base() = choose() * 10

  fn body() = get() + 5

  fn main() = (body() ~> holds(base())) ~> every
  ```

  `mentl check` prints nothing, and `mentl run` stops at assembly with
  "no global named `$<module>.holds`": where the configuration's call may
  suspend, the lowering holds the handler in a temporary read as a module
  value, which no handler is. The answer is 40, (10 + 5) + (20 + 5). The
  compiler's own `~> flow_summaries(flow_stores())` in src/verify.mn
  failed the same way in a probe compiler of 2026-12-18 that graded the
  Intern ops `->*` (§11.2, a continuation captured at any position).
- An arm that gives its install a value on one path and resumes at its
  tail on another keeps its continuation as a record (`->*`), so a
  perform of its op allocates and `with !Alloc` refuses it: `fn body()
  with !Alloc = ask(false) + ask(true) + 100` under `ask(c) => if c { 7 }
  else { resume(1) }` is refused with E_EffectMismatch (2026-12-18, pin
  696). Such an arm resumes at most once and only at its tail, so its
  perform could be a call that returns the resume's value or unwinds with
  the arm's, with no record. The same holds of an op answered by one
  handler that abandons and one that resumes at its tail. No arm in src/,
  lib/ or examples/ has either shape (`mentl query src/main.mn unwinds`
  names only `fail`, `choose` and `asm_refuse`) (§11.2).
- Two resumptions of one continuation share the state of the handlers
  inside it. Measured on 2026-12-21 on pin 696, the whole program:

  ```
  import io

  effect Pick {
    pick() -> Int
  }

  effect Count {
    tick() -> Int
  }

  handler counter with n = 0 {
    tick() => resume(n + 1) with n = n + 1,
  }

  handler both {
    pick() => 100 * resume(10) + resume(20),
  }

  fn body() = {
    let base = pick()
    tick()
    tick() + base
  }

  fn main() = {
    let inside = body() ~> counter ~> both
    let outside = body() ~> both ~> counter
    print_string("{inside} {outside}\n")
    0
  }
  ```

  It prints `1224 1224`. In the first line `counter` stands inside the
  part of the program that `both` resumes twice, and the second resumption
  counts on from where the first one stopped, so the order of the two
  installs changes nothing. If each resumption had a count of its own, the
  first number would be 1222. SYNTAX says that a handler's state record
  "outlives every resume" (the `~>` row of "Composing the five") and never
  says what a second resume finds in it. MENTL_MEMORY.md's law makes an
  extent a version as well as a region, which gives each resumption its
  own (§11.2).
- A type, a `Reason` and the lowered program are value trees. The lowered
  program is identified by its symbol, so the emit's reach walks key their
  units by spelling (§11.2, §11.3).
- A Reason names a line and column and no file. `mentl why
  tests/frontier/mn-where-badges.mn gain` answers "at 9:5-9:9: let gain =
  inferred from pattern", and `mentl query FILE "type of NAME"` gives its
  Reason the same way, since a located Reason holds a span and not the
  node it names (tests/frontier/where-badges.transcript; §11.2).
- A callee's tail facts are derived again from its body each time an arm
  that calls it is graded, and a function an arm declares is found by
  its spelling among the arm's own declarations (§11.3). The grader runs
  before the judgment writes a call's product, so it matches arguments
  to parameters by position only: a call with a label, a default left out
  or a hole reads none of the callee's tail facts, and the arm holds what
  it hands (tests/micros/mn-tail-helper-by-label.mn). A parameter whose
  name a binder on the way to one tail writes again is not kept at all,
  though only that tail calls something else. The emit cuts a
  list rest, names an arm's kind and writes a schedule's performs by
  spelling (§11.2, §11.3, §11.4).
- A scheme is a value: a declaration's type is frozen at its exit and
  copied at each use (§11.3).
- Two readers of an arm's value disagree about a tail that performs the
  arm's own op again. The caret's reason skips such a tail
  (`arm_own_value`, src/infer.mn), and the value walk reads it as one of
  the install's values (`install_arm_tails`, src/graph.mn). The walk
  cannot ask whether the op returns at all: the test of an op declared
  `-> !` (`op_never_returns`) reads the op's scheme through src/infer.mn,
  which src/graph.mn sits below. Since F11b (pin 693) the arena forwards
  `Alloc`'s `exhausted`, so the walk reads an arena install's value as
  its body's or that perform's; no claim measured on 2026-12-17 reads it.
  That an op never returns belongs on its face, where every reader can
  read it (§11.3).
- A call that hands a function to a parameter reads the function's type
  through `chase_deep` (`fn_arg_of`, src/infer.mn), which folds each bound
  row into a new row value. The parameter's cell, or the cell of a field's
  contribution, is bound to that copy where an edge to the function's own
  row belongs. A probe compiler that reads the type through `chase_ty`
  instead held 952 bytes less when it had planned its own module, moved 5
  KB less out of its arenas, and allocated 221 KB more that its arenas
  reclaimed (2026-12-07; §11.3).
- The e-graph's saturation tries its six rules at every handle the graph
  holds, the judgment's own cells among them: 534,608 handles when the
  compiler compiles itself, where it draws no equivalence edge (`canon 0
  entries` on the columns line that `march` prints, 2026-12-07). Since pin
  683 what the pass allocates is reclaimed when it ends, so the walk costs
  time and no memory (§11.7).
- Each mechanism is built more than once. Every interprocedural fact keeps
  a ledger of its own, some keyed by spelling. Absence, the effect-enters
  chain, the race rule, the schedule's demand, the edit cone, `refs of` and
  `unreachable` each walk the edges in their own way. The graph has one
  projection, the WAT emit, and no reference meaning to check it against
  (§11.1, §11.2, §11.3).
- A module's init stores only what one binder names: `let (a, b) = (3, 4)`
  at module scope is refused as an internal invariant. A module value that
  holds a partial, `let inc = plus(1)`, passes the check and stops the
  emitter (§11.2).
- An edit's cone has no cutoff: every declaration whose judgment read a
  rewritten one is judged again, whether or not what it publishes changed.
  A session derives its graph once each time it opens (§11.6). A
  proposal's candidates stay in the session's graph, and a declaration
  one of them calls is judged again with the hole's own: after one
  proposal and one edit, tests/frontier/mcp.transcript's session judges
  4 declarations again where pin 685 judged 2 (pin 686; §11.6).
- A compile that reuses the analysis saved by the last one can refuse a
  program the cold compile builds. After one edit to src/verify.mn, a
  second `mentl compile src/main.mn` judged 2,439 declarations again in 20
  modules and reported 83 `E_EffectMismatch` errors; with the saved
  analysis removed, the same source compiled (2026-11-13; the gates
  compile in a fresh directory and never reuse one; §11.6).
- A compile that finds a saved image builds the program the image
  holds, whatever entry it was asked for. The image's file is named by a
  32-bit hash of the entry's name (`driver_warm_path`, src/driver.mn),
  and after the restore the entry is read from the restored link. With
  one program's image copied to a second program's file name, `mentl
  compile` of the second printed only "warm: reusing the analysis saved
  by the last run", exited 0 and wrote the first program's module, which
  exits 7 where the second's own exits 9 (2026-12-07, pin 683). Two entry
  names whose hashes collide would do the same with nothing copied. On
  the same route a refusal can name the wrong module: a program that
  declares `fn len` is refused cold with E_DuplicateFnName at its own
  first line, and warm with the same 44 errors but this one placed at
  `prelude:1:1-1:15` (§11.6).
- Where the compiler's time goes, measured with the guest profiler on pin
  690 (2026-12-12; `bash tools/profile-self.sh boot/mentl.wasm`, 1,330
  samples at 10 ms over a 13.3-second self-compile): the judgment holds 55%
  of the samples and the lowering and emission 42%. Judging each group of
  declarations inside a fork (`infer.forked`) holds 33%, of which the
  judgment itself (`infer_fn`) is 31%. A quarter of the self time reads
  lists: `list_index_unchecked` 12.9%, `seq_shape` 6.7%, `list_index`
  4.2% and `len` 2.9%, most of it through the graph's column reads
  (`graph.col_get` 7.6% inclusive). The lowering's reach from `main`
  (9.9%) and the emitter's reach (5.8%) are two walks, neither inside the
  other. Writing the WAT file takes 5.3%, most of it `byte_len` of each
  fragment the file stream writes. In `mentl check src/main.mn` (1,592
  samples), the line that counts the places that can trap takes 20%, and
  every sample of `infer.carries` and `graph.row_of_child` falls inside it;
  planning the program as though it were compiled takes 22% (§5.O).

**What a person meets.**

- A module sees its whole import closure, so a user's `fn count` is
  refused as a second declaration of the library's, and the refusal does
  not say where the first one stands (§11.4).
- A handler cannot be declared inside a function body. In `fn under(run)
  = { handler asking { ask() => run(() => resume(1)) }`, then `ask() + 1
  ~> asking }`, the parser reads `handler` as a name and stops at the
  arm with "expected `=>`, found `(`" (a scratch program, 2026-12-11, on
  pin 686 and on P10a's candidate). SYNTAX describes no such form, while
  the judgment's registration of a handler (`register_handler`,
  src/infer.mn) keeps three fallbacks for one that was never
  pre-registered, each minting what pre-registration would have read.
  The forms beside it, on pin 687: a function declared in a body runs
  (`fn adder(k) = { fn add(x) = x + k`, then `add }`, and `adder(3)(4)`
  answers 7); a handler held as a value is refused (`let h =
  asking(twice)`, then `ask(twice) + 1 ~> h`: "nothing handles Ask(e,
  e)"); an anonymous handler at an install stops the parser as above;
  and one handler's arm sets an operation's discipline for every install
  of it, since a second handler that resumes twice turns `mentl where
  FILE ask` from `->1` into `->*` and makes `ask` the place a function
  installing the first handler uses `Alloc`. Morgan decided on
  2026-12-11 that a body declares no handler (§4㉙). What falls short is
  the refusal: six diagnostics, the last advising the author to install
  the handler they wrote (§11.B, R2).
- A question about a function that much of the compiler calls runs out of
  memory. `mentl session src/main.mn` given the one caret
  lib/prelude.mn:377 stops with "trap: memory is exhausted" (exit 134),
  and so do lib/prelude.mn:390 and lib/lists.mn:159, while fourteen carets
  at ten other places are all answered in one session (2026-12-21, pin
  696; the entry of 2026-12-18 blamed the number of questions, which is
  not the cause). The trap is 28 to 47 calls of `standing_at` deep. To say which
  clauses rest on a function, the caret's teaching line walks up through
  its callers (`standing_clauses`, src/mentl.mn), and the list of callers
  already seen is handed down one path only, so a caller reached by many
  paths is walked once for each. That cause is read from the code, and no
  fix has been measured yet. Asked with only its own modules linked,
  `mentl lib/prelude.mn:377` answers (§11.6).
- The refusal of `xs >< f` for a function that no `fn` declares does not
  say what to write. SYNTAX's rule is that a function held by a parameter
  is written as a literal, `xs >< { x => f(x) }`. Written bare, a
  parameter, a `let` or a constructor (`[1, 2, 3] >< Some`) is paired with
  the list as a value, and `mentl check` refuses the use of the result
  with E_TypeMismatch, `([Int], (Int) -> Int with Pure) vs [a]`, naming
  neither the rule nor the literal (2026-12-21, pin 696; `fanned_list`,
  src/infer.mn; §11.3).
- `mentl fmt` can change what a program means. In a block whose line `let c
  = a + b` is followed by `(-1)` on a line of its own, `mentl check` prints
  nothing, and `mentl fmt` writes `let c = a + b - 1`: it drops the
  parentheses, and a line that begins with `-` continues the line above. So
  `mentl accept tests/proposals/scope-binder-tie.mn:7:3 -1` writes a program
  that does not check (2026-12-22, pin 698; §11.B, L5c, which writes the
  parentheses).
- `mentl where` marks an op `->*` when an arm resumes more than once and
  also when an arm resumes once and keeps its continuation as a record:
  a resume with code after it, or an arm that gives its install a value
  on one path and resumes at its tail on another. SYNTAX calls `->*`
  multi-shot, so the mark does not say how many times an arm resumes
  (tests/micros/mn-oneshot-nontail-resume.mn and mn-arm-value-or-resume.mn
  both read `->*`; §11.5).
- A parse error's recovery is reported as a hole the author wrote. With
  `type Holds(e) = Holds(() -> Int with e)`, a form SYNTAX does not have,
  `mentl check` prints five parser errors, and `mentl run` adds "this
  program has a hole (??) at 5:15" and offers `mentl accept`, once for
  each of four places, though the file holds no `??` (pin 689; §11.5).
- A refusal names what is wrong and stops there. A program that calls
  `print_string` without `import io` is told `E_MissingVariable error:
  print_string`, with no module that declares the name and no nearest name
  in scope. `import strngs` is told the three paths searched, at
  `<link>:0:0`, with no line of the file and no word of `strings`. `with
  Pure` over a body that prints is told the six effects the body has and
  no call that brings them, where a negation's refusal names the path call
  by call (three scratch programs, 2026-11-11; §11.5). `let resume = …`
  in an arm is told "unexpected token in pattern position", with no word
  that `resume` is reserved (2026-12-18, pin 695).
- The caret on an unannotated pipeline over a list, `fn process(xs) = xs
  |> filter(positive) |> map(double) |> sum`, answers 48 lines, 42 of them
  six chains into the library's list walk, and `mentl teach` on the same
  file says there is nothing to unlock. On an empty file `mentl teach`
  says "All functions are at maximum annotation density." (scratch
  programs, 2026-11-11; §11.5, §11.13).
- No question takes a type. Asked which declarations take a function type
  apart, the medium lists the places its constructor is matched (`mentl
  query src/main.mn "refs of TFun in types"`, 28 places) and the names a
  module declares (`"decls in types"`, 1,358 names, each with its position
  and no type). It cannot list the declarations that take a `Ty` or the
  ones that give one, so a builder who does not know a name guesses it.
  A hole is meant to be that question, and since L1b (pin 686) a hole
  offers calls with their arguments, though only for the type the
  position already fixes (§11.B, the oracle; §11.5).
- A default arm over a sum is refused, and the refusal says to let `mentl
  tighten` write the roster. The five operators do not share one
  precedence level. A pair does not fill a two-parameter stage (§4⑩, §4⑪,
  §11.13).
- The wheel is not written the way SYNTAX asks. `mentl query src/main.mn
  census` counts its `match` sites, rosters, index walks and operator
  sites; the board bounds the rosters and the index walks and nothing else
  (§11.5, §11.13).
- An effect operation's parameters have no names. A type name that
  resolves nowhere is refused as arithmetic on it. A label on a sequence
  primitive's argument is refused as unknown (§11.3, §11.5).
- An alias of an applied sum type is refused where a pattern takes it
  apart: over `type MaybeInt = Option(Int)`, `fn or_zero(m: MaybeInt) =
  match m { Some(v) => v, None => 0 }` is told `E_TypeMismatch error:
  MaybeInt vs Option(a) — lookup Some`, and `fn some(n: Int) -> MaybeInt
  = Some(n)` is told `Option(Int) vs MaybeInt`, though SYNTAX's "Type
  aliases" says an alias and what it names are interchangeable (a scratch
  program, 2026-11-15, on pins d95430724348 and 7b55b5ba47c5; §11.3).
- The verbs' own defects, found by running each one, are listed in §11.5.
- A tuple pattern written as a parameter of a module-level function builds
  and runs, and its head does not print back as one declaration. `mentl
  query FILE heads` counts it, and the landing pass refuses a pin over it
  (§11.5).
- A question about the compiler's own source costs the whole judgment each
  time it is asked as a command: `mentl where src/main.mn unify` takes 6.6
  seconds and 214 MB, `mentl check src/main.mn` 12.9 seconds and 758 MB,
  `mentl query src/main.mn census` 12.6 seconds and 1.29 GB, `mentl
  verify` 22 seconds and 1.32 GB, and `mentl teach src/main.mn` 90 seconds
  and 1.35 GB (pin 690, 2026-12-12). A session judges once and answers each
  later question in about 80 ms: five questions took 6.9 seconds and one
  took 6.6. On a lesson every verb answers in 0.07 to 0.9 seconds at about
  57 MB (§11.6).
- `sin(3.0)` is 9e-9 from its value (§11.7).
- The page plays a lesson's WAV file after the run ends (`bash
  tools/ide-gate.sh`, its sound leg). It plays no sound while the program
  is still running, and it cannot run lesson 12's second process (§11.6).
  A link opens an answer at a caret (`?at=FILE:LINE:COL`, the link leg),
  but the page has no view of what `mentl why`, `where`, `teach` or
  `audit` print, so README links those answers to the declaration they
  name (§11.6).
- A Mentl program runs only as WebAssembly, under an engine with tail
  calls. The landing pass, the march and the batteries' host loop are shell
  scripts under tools/ (§11.9). 8 lines of the frontier gate pipe a
  captured answer into `grep -q` (144 before P3c moved 56 legs into
  transcripts, 2026-11-15, 38 before P3d moved 20 more, 36 before P3e
  moved 31 more, 2026-11-16, 24 before P3f moved 6 more, 19 before P3g
  moved 6 more, 16 before P3i moved 13 more, 2026-11-17, and 10 before
  P3k moved 2 more, 2026-11-18),
  which can read a present answer as absent at
  random (§11.B, "Three checks that failed at random"); P3's later
  batches move them.
- A program compiled from stdin can be refused where the same file
  builds. The frontier battery builds tests/frontier/mn-census-verbs.mn
  from its file and runs it to 0, and the same text given to a bare
  `mentl` on stdin is refused with "E_MissingVariable error: map" twice
  and once for `Delay`, and "mentl: 3 error(s), so nothing was built"
  (2026-11-18; §11.4).
- Every gate but the batteries keys its saved verdict by a list of its
  inputs kept by hand in its script (tools/frontier-gate.sh,
  tools/proof-exactness-gate.sh, tools/effect-identity-gate.sh,
  tools/verify.sh), so a leg that reads a file its list does not name
  passes on a verdict saved before that file changed, and nothing checks
  a list against what its legs read. A battery runs over a copy of
  exactly what its key names (§11.9).
- Two of the frontier gate's four oracle checks, cfc-rec's and stats',
  print PASS when they skip because the host lacks numpy, as Morgan's
  machine does, so there they check nothing (`bash
  tools/frontier-gate.sh`, 2026-11-17; §11.B, P3).

**Comments and documents.**

- Code in a comment is not judged, an `Hβ.*` label in the source is plain
  text, and a comment can silence a gate. `mentl verify` counts the
  comments that carry coordinates, commit hashes, spec citations, lifecycle
  prose, archaeology, banners and silencers, and none of those counts is
  falling (§11.5).
- `tools/doc-truth.sh` checks the pin, the verbs and scripts the documents
  name, their labels, every `§` they cite and the token enumeration's
  count. Nothing checks a number or a "today" sentence in a document
  against the compiler, which is how ten of this file's statements were
  found false on 2026-11-10, each by running the command it named (§11.5).
- SYNTAX describes the present state beside the language's surface, in
  sentences that say "today" and "not yet", although this section is the
  authority on the state (§11.5).

---

## §8 · Verification surface

```
mentl land [--quick | --board]      # the landing pass: this tree's compiler judged cheapest first, stopping at the first red — verify, march, frontier, proof-exactness, crown, effect identity, threads, ide — every verdict kept by the bytes it judged, pinned once; --quick = verify only; --board = the board on the pinned boot
mentl verify [path]                 # the standing bounds on the medium's own source (src/board.mn), read off one judged graph; a rise refuses
mentl check [path]                  # every module of the link judged, no emit; no path: the project
mentl query <entry> <question>      # type NAME · effects NAME · ownership NAME · why NAME [Effect] · flow NAME · claim NAME · where NAME · refs of NAME · provider of OP · writes of FIELD · reads of FIELD · variants TYPE · census [<shape>] · text NEEDLE · prose NEEDLE · owed <dir> · written-back · traps · decls · modules · imports · performs · env · heads · ghosts · cost · smt · reports · verification · unresolved · unreferenced · unreachable · orphan-claims; `<question> in MODULE` narrows a site question to one module
mentl why <file> <fn> [<Effect>]    # the declaration's reason, then where each effect of its row enters
mentl where <file> <name>           # a declaration's head, row, widths and address
mentl <file>:<line>[:<col>]         # the eight aspects at the caret, with the Lede
mentl map [<id, title or word>]     # the read path by part: PLAN and SYNTAX by heading and §11 step; a name serves one
bash tools/march.sh                 # the fixed point: boot→m2→m3, m4 on a difference, TRANSITION or BROKEN; MARCH_REPIN=1 pins
bash tools/march-gate.sh --micros   # the rungs and the micro battery through the boot's m2
bash tools/frontier-gate.sh         # what no fixture contract names yet: the verbs' text, the authoring workflows, the project routes (--compiler fresh for the current wheel)
wt_battery C.wasm tests/crown       # each leak refuses with its class, each sound twin is accepted
bash tools/proof-exactness-gate.sh  # a hole refuses, debt surfaces, a suspension runs
bash tools/ide-gate.sh              # the resident session: the node twin, then headless Chrome over the page
bash tools/verify.sh                # what no verb has absorbed: micros through the host, the sha chain, doc-truth
mentl test tests/proposals          # each fixture's first line is its contract at the hole
mentl test tests/teach              # each fixture's first line is its contract at the declaration
mentl test tests/frontier           # each fixture's first line is its contract: the exit it answers, the class it refuses, or what the hole proposes
source tools/wt-env.sh; wt_battery C.wasm tests/micros   # a battery compiled, run and judged by compiler C; `mentl test` judges and lists the RUN lines, the host runs them
mentl space                         # the page, localhost:7397
python3 tools/emit-diff.py A.wat B.wat [--trap]   # the divergence pinner — first on any m3 trap
bash tools/profile-self.sh          # the self-compile under the guest profiler; tools/guest-profile.py names callers
```

**Forensics.** On any m3 trap, diff the emitted modules first
(`tools/emit-diff.py`), then run `wasm-tools validate --features all` on the
module and `wasm-tools shrink` to get a minimal repro. Patch a probe into
`.build/probe/m2.wat` rather than the wheel's source, because editing the
source changes the rows and layout under test. A probe can be compared only
with output of the same binary. Read a value through its representation,
never at a raw offset. The guest profiler and host `perf` find the hot path;
`wasm-opt` does not fix it.

---

## §9 · The laws

1. **The Carried-Truth Law, at four scales.** Every bug is the same bug: the
   graph proved X, and some consumer re-derived X, discarded it, replaced it
   with a made-up value or cached it, instead of reading it live. Keep the
   handle and read live; the fix is less code. At the performance scale, an
   operation that costs more than a constant re-derives what an edge already
   connects (§5.O). At the surface scale, the text an author writes holds the
   developer's decisions, and the medium projects and maintains every fact
   the graph computes instead of a copy kept by hand. A positive row is
   inferred (the source keeps negations, pins and `Pure`), parameter names are
   a decision, layout is a projection, the import block is a decision the
   medium maintains, and the diagnostic catalog is projected from its
   constructors. At the collaboration scale, report the reasoning you
   actually have, and never claim more confidence than it supports.
2. **Don't patch — restructure.** If a fix fits in a patch, the architecture is
   wrong. A fallback that silently gives up (`_ => 0`, `_ => str_concat`) is
   deleted, never wrapped.
3. **Dream-code first, and the dream is invariant to the substrate.** Write the
   final form. When the substrate cannot express it, the substrate is
   incomplete, so complete it. "Reachable now", "realistic ultimate" and "a
   later follow-up" each mean the target has been lowered. Order the steps of
   the work, but never lower the target. Also run the generative audit (§2),
   so that each change finds a better ultimate form than the last one.
4. **Mentl solves Mentl.** Needing an outside framework means a primitive is
   missing.
5. **Build the wheel; never wrap the axle.** Build each capability into the
   compiler itself, never as a wrapper around it.
6. **Audit before the symptom; probe before the hypothesis.** Any work starts
   with the universal audit of the structures it touches. When a probe
   disproves your hypothesis, do not promote the next symptom to the cause. No
   edit, record or commit acts on a cause that running the code has not shown.
   When the cause has not been measured, the next thing to build is the tool
   that measures it.
7. **Prove a new path with a gate; never defer the ultimate form for it.**
8. **No bolts onto non-ultimate forms, and none onto condemned ones.** Do not
   improve a structure that a §11 landing deletes.
9. **Interrogate, don't absorb**: these documents are the current best answer,
   and so is the code beside them. That a structure exists is no evidence
   that it should, and often a comment exists only because of a defect in the
   code it describes.
10. **The artifact is the refuter; report, don't perform.** When you find
    that the artifact could be better, build the improvement; the build and
    the gates show a wrong form within seconds. A turn ends with what changed
    and the measured result, and any work not done is stated first.
11. **A gate is not trusted until it has been seen red; a carried-truth fix
    deletes.** A recorded expectation is a hypothesis about the time when it
    was recorded. When a correct fix turns old gates red, work out each
    expected result again by hand before recording it again.

**Bug classes that cost hours:** a `match … with _` hiding a type error ·
duplicate top-level names · flat-array ops in snoc paths · printing inside a
report arm, which corrupts the WAT on stdout · `acc ++ [x]` in a loop · a flag
stored as an int · a diagnostic whose name does not describe its error · a
stack pushed at one end and popped at the other · phantom captures ·
one-operand dispatch (a binop reading one operand's type) · a token walk that
consumes, without checking, sibling items that have no comma between them.

---

## §10 · How to resume

1. Read `MENTL_MEMORY.md` and `CLAUDE.md` whole and the map the session
   starts with (`mentl map`), then PLAN §0, the first box of §11.B and every
   part of PLAN and SYNTAX that box names (`mentl map <id>`). That is the
   entire required context.
2. Run `mentl land --quick`. Where the code and the prose here disagree,
   trust the code and fix the prose.
3. Take the first box of §11.B. If Morgan has not gated it, the work is to
   get it gated: run its failing measurement again, sharpen what is
   unclear, and ask. Before any edit, ask the medium about every structure
   the box touches (`mentl query`, `where`, `why`, `<file:line>`).
4. Build the box exactly as written, prove and pin it with `mentl land`,
   commit and push as CLAUDE.md's working loop says, and delete the box from
   §11.B in that commit.
5. A box starts from a written definition of done and the command that
   proves it, and every claim of progress is a command's output from this
   session, never a memory.

---

## §11 · The program — the one list of open work

This section is the plan. §11.B says what is done next, as boxes in the
order they run. §11.1 to §11.15 are the designs that later work builds.
Each design keeps its number wherever it stands, and it is cut into boxes
when its turn comes.

**How the list works** (Morgan's method, 2026-11-10). A box is one bounded
piece of work, fully specified in text before anyone builds it: what a
person will see, the measurement that fails today, every fact it reads,
the files and functions it touches with their signatures, the edge cases,
what it refuses and how, what it leaves alone, and the command that proves
it. Beside each fact it reads, a box names the mechanism that carries the
fact and a command whose answer on the pin shows it carried; a fact no
command shows is not carried, and the box that carries it comes first
(§11.B). Since 2026-11-12 the builder gates each box, under Morgan's word.
A box is built exactly as written. A box that turns out unclear or wrong
is a stop: the builder reports it and rewrites the box before building
again. One box is in flight at a time. When a box lands, its commit
deletes it from §11.B, brings §7 up to date, and carries the receipt in
its message: the files changed, the output of the command that proves it,
and anything that was unclear.

**What comes before any order.** A false proof that a user can hit (§0's
property 2 failing on code that a real program contains) is fixed before
anything else, and the checks that verify every landing must stay reliable.
A real program is one in `examples/`, `lib/` or the wheel. A false proof
that only a probe or a test fixture reaches is measured and joins the design
that owns its mechanism, and its fixture becomes that design's failing
test. So finding a new case never moves it ahead in the order. A gap found
inside a box is a stop, never a second piece of work done on the side.

**The designs' own order** is the dependency order of the five mechanisms
(§4⑧; Morgan, 2026-10-23): each design reads only what an earlier one
built. The DSP arc runs before the fused oracle's last pin (Morgan,
2026-10-21), so §11.7 comes before §11.8. Each `Hβ.*` label names a design
as git records it. A file outside PLAN cites a design by its name (`PLAN
§11, the keystone`), never by its number.

**The definition of done**: one statement per §0 property, each one a final
gate. (1) *Proof beats review*: the crown is sound under polymorphism, the
row records every way a computation stops, Verify decides its fragment with
explicit `V_Pending`, its search is the medium's own, and every diagnostic
class is actually raised. (2) *The negative is provable*: an `Untrusted` value
that reaches a `Trusted` sink is refused, implicit flows included. (3)
*Intent is lossless*: the Why walk is total, provenance is projected at every
surface, the formatter's fixed point is canonical, every comment's code is
judged, and every mention in a comment is an edge. (4) *Computation is
durable*: persist extends to resuming on another machine, and the session is
a value. (5) *Systems explain themselves*: `mentl audit` is live, the docs
are a projection, and a refusal is answered by the same proposer loop as a
`??`. (6) *The oracle at its limits*: the fused multi-cursor multi-shot
search is the default judge. (7) *`!Outside` closed*: the native backend,
diverse double compilation, and the correctness oracle absorbed into the
wheel's own evaluator. (8) *Nothing owed*: every ceiling on the board is at
zero or at a decision the author made, the course and the two scores check
clean (the `QOwed` bounds at zero), and there is no expected red, no
silencer, no diagnostic class that is named but never raised, and no landing
named outside this list. The end point is §1's closed loop: the person and
the medium, with nothing else needed at any scope.

**Five forms of one violation.** The largest open items are all the same
violation: a materialized view stored where an edge belongs. It takes five
forms. Structure (already fixed: a node is its handle). References (already
fixed: a name is a node linked to what it names, and a binder is declared
where it is written). Schemes (a declaration's type is frozen at its exit).
Provenance (a `Reason` is a value tree that copies handles, structure, types
and spans into every node). And the lowered program (`LowExpr`, a second tree
whose walks read names). The keystone (§11.2) and the face (§11.3) remove
the last three.

**THE STANDING CURSOR**: the first box of §11.B is the next thing to do.

### §11.B · The boxes, in the order they run

On 2026-11-12 Morgan gave the builder full permission to shape, design and
implement the medium from the bottom up, and asked for a faster process
and the newest engine (§4⑭ to ⑯). Each landing's receipt is his to
review, and a landing he did not mean is reverted on his word. Four
boxes are written out below the order.

**How a landing is named.** A landing has one name, its letter and
number, and a lowercase letter names one part of it (F3a, F3b). A box is a
landing written out below, so it carries the landing's name. The letters:
P, the gates, the pass and the agent gate; T, what is called proven is
true; F, the foundations the mechanisms stand on; K, the five mechanisms of
§4⑧; M, MENTL_MEMORY.md's landings, by its numbers; R, the language's
surface and its real host; L, the loop at the keyboard (proposals,
refusals, teaching); C, receipts; O, the oracle at scale; N, the native
projection; H, host boxes, which change no compiler source. A pin is named
`pin N · <hash>` (§4㉓), and a design by its §11 number inside PLAN and by
its title outside it.

**The order from 2026-11-13.** This is the only order. Every landing in it
reads only facts that earlier landings carry, so no landing is built to
make up for a foundation that does not exist yet. It replaces three lists
that disagreed: the order of 2026-11-12, its "first stretch", and a list of
what came next. All three ran readers before the mechanisms they read.
The verdict-column landing showed the cost on 2026-11-13: its whole-program read of claims walks
every cell the verdict column wrote and filters out the stale ones
(`current_at`, then a set of the link's modules), with an arena at each
caller, because neither the reach (§11.1(c)) nor the face's contract part
(§11.3) was built. A reading of the commits since 2026-10-26 traced
nearly every compensation to the same cause: a reader built before its
foundation.

A box lists every fact it reads. Beside each it names the mechanism that
carries the fact, one of §4⑧'s five or a foundation this order has
already built, and a command whose answer on the pin shows it carried. A
read with no such command means the box is not ready, and the box that
carries the fact is written and built first. A read through none of the
five is refused at the box stage: walking a whole store and filtering it is
the shape that fails. A box names the compensations its landing lets
leave, and the landing deletes them.

1. Before any order, by §11's rule. F4 landed on 2026-11-14 (pin
   2fef21d48743): a sum, a difference and a product are bounded at both
   ends, and a result that can wrap is a word nothing bounds. G1 landed
   the same day (pin d95430724348): a proof says what it stood on at the
   step that reads it, and the row a held claim guards goes to each
   parameter whose precondition the proof does not hold without, which
   closed the false proof that stood first in §7. F6 landed on
   2026-11-15 (pin 7b55b5ba47c5): an alias may name another alias in any
   order of declaration, and a refinement inside it keeps its bound where
   a signature reads it. F7 landed the same day (pin f23b73575a76): a
   claim about a value that is an `if` or a `match` is decided at each of
   its branches when the claim is about one part of the value, and when it
   reaches the value through a `let`. T1a landed the same day (pin
   acd7790de7bd): the lexer states its positions where they are made, as
   declared returns (`type LexAt = (ValidOffset, Int, Int, [Token], Int)`
   on the seven scanners that answer five parts) and on `scan_number`'s
   constructors, and `mentl check src/lexer.mn` prints one open position
   claim where it printed twelve. The one left needs the bound a `let` has
   by its value inside the path's proof, which F8 brings.
   F5a landed on 2026-11-27 (pin 676 · 187f32d249fb): module values initialize
   in dependency order along the shared reference reach walk moved into
   src/graph.mn (K1 step 1), and cycles are refused with `E_ModuleValueCycle`
   naming every step of the path, since L5a at the reference that closes
   the circle.
   Two false proofs were found on 2026-11-20 (§7). The fanout branch's
   landed the same day (pin 087e88858d71): a closure called from a `><`
   or `<|` branch inside an arena roots the arena its write predates, since
   one step of the ages walk no longer writes back a copy of its scope that
   is out of date. The handler arm's waits for K4: a perform can be charged with what its arm writes only once the
   judgment knows which install answers it, and a charge built before K4
   would be a compensation K4 deletes. Its seven programs are K4's failing
   tests.
2. The gates tell the truth, because every receipt is judged by them. P3:
   what a command prints is a fixture's contract, and the frontier gate's
   legs move into fixtures with their 144 lines that pipe into `grep -q`.
   Its first part, P3a, landed on 2026-11-15 (pin 5328358b48d8): a verb
   says its answer through the writers its caller installs. P3b landed the
   same day (pin 1818fc1554e0): what a command prints is a fixture's
   contract, kept in a transcript. P3c landed the same day: the gate's 56
   legs that read a verb's text on one fixture are 17 transcripts. P3d
   landed on 2026-11-16 (pin 6546ad532797): the filesystem is installed once,
   at `main`, and a transcript keeps what its commands write in memory.
   P3e landed the same day (pin f370f81f024b): a program reads its input
   through the `Stdin` effect, and a transcript gives a command its input,
   so `mentl edit` runs in one. P3f landed on 2026-11-17 (pin
   5c6e47d47ec2): `mentl session` and `mentl mcp` serve the project a
   person names, and a transcript changes a file between two of a
   command's reads. P3g landed the same day (pin c866711ba72e): a module
   is written through the `Filesystem` capability, so a transcript keeps
   the module an mcp proposal proves and never reads the medium's hidden
   files from the host. P3h landed the same day: every program the frontier
   gate compiled and ran for its exit is judged by a battery from its own
   first line, and builds as written. P3i landed the same day: what the
   gate read off a command's answer on a committed program is a
   transcript, and no leg is declared failing in advance. P3j landed on
   2026-11-18: a battery runs over only the files its saved verdict is
   keyed by. P3k landed the same day: three of the gate's checks of the
   compiler itself are carried by the medium.
   P3's later batches are cut into boxes as their groundwork comes. Then P4, P7
   and P5, the newest engine, which T4 needs for exception handling. M5 does
   not need it: the pinned engine already runs two memories (the M5 entry
   below).
3. Leaves that read only carried facts. F1 landed on 2026-11-27 (pin 675 ·
   7ce245201fd2): a claim names the node where it is stated (`ClaimAt.said_at`),
   so `col_put_verdict` and `trap_claim` compare handles instead of spans and
   `let` annotations attribute claims to their annotation node (§11.10). F2
   landed on 2026-11-27 (pin 677 · 9cc38a0aca32): fourteen sparse graph
   columns (`arena_roots`, `births`, `boundaries`, `canon`, `claims`,
   `comments`, `demands`, `gates`, `instances`, `late`, `perform_installs`,
   `store_claims`, `superseded`, `verdicts`) live on open-addressed
   `SparseCol` (`lib/imap.mn`) sized by written entries rather than 64-word
   trie pages (the column part of MENTL_MEMORY's M9), dropping the
   self-compile line peak from 288,416 KB to 286,324 KB (0 kept arenas) and
   shrinking resident session image edits; `F8` and `F3c` can now add their
   sparse columns on `SparseCol`. F3
   starts from the count of unplaced values by what stopped the walk,
   which no verb gives yet and which F3 grows as a census facet. Tallied
   by hand from `census unplaced` on pin 476f3912620b, of 32,055 values:
   12,947 are parts of a value taken apart, 12,803 are answers of calls
   (`list_index` 668, `fold` 393, `flat_map` 370), 2,675 are answers of
   effect operations, 1,407 are field reads, 1,233 are out of sight and
   783 are answers of stages. F3 is the column of what
   each store puts into an allocation (§11.8), so the memory walk can place
   what later boxes add. Its first box, F3a, landed on 2026-11-20 (pin
   67e006a75b26): memory the extent allocated is named among a value's
   targets, a claim says which parameters a function writes through their
   parts and whether its answer may also be fresh, a `let` an arena does
   not own is also its value's memory, and a closure's write into a
   capture roots the arenas the capture predates. F3b landed on
   2026-11-21 (pin 8a201af57d54): a load answers a part of the memory its address
   names, so `list_index` answers a part of its list, and a perform of an
   operation that never returns adds no answer; the unplaced values fell
   from 31,240 to 30,404. F3c landed on 2026-12-04 (pin `40d32798f19e`):
   `alloc_contents` on `SparseCol` (`1,402` entries), `StoreClaim.puts`,
   `ReturnsMix`, `Freshness` / `ReturnsDeepFresh`, typed `seq_face` holds and
   puts, and the `unplaced-causes` query facet place stores into fresh
   allocations across calls while retiring `col_push` on `Version.rows` with
   a pure-row identity guard (`CsUnplaced` 30,188 -> 30,014, `CsSilentTrap`
   3,015 -> 3,005, `CsWildcardRoster` 1,346 -> 1,316, `CsEffectfulLambda`
   122 -> 121, line peak 291,107 KB vs boot 291,110 KB on the same wheel, and
   13 `tests/micros/mn-alloc-contents-*.mn` fixtures covering fresh grids,
   parallel rows, arena escape, and sound `!Mutate` refusals). F5:
   a module is a scope (§11.4's first part).
   F8 landed on 2026-12-04 (pin 678 · 38ff3ab2de5f): integer bounds of a `let`
   or destructured pattern binder sit in the sparse `binder_bounds` column
   (`SparseCol`) with parameter/owed provenance (`admit_owed` keeping owed
   postconditions out of `!Trap` row proofs) and cycle-guarded `term_of`,
   closing T1a's twelfth and last open claim in `src/lexer.mn`; the same
   landing retires `col_newest` and the unread history-list wrappers on
   `binders` and `published`, dropping the self-compile line peak to 281,755 KB
   (peak RSS 267 MB). L1b, the second half of L1, landed on
   2026-12-09 (pin 686).
4. The mechanisms. Each lands first with the answers that today's separate
   walks give, then deletes those walks. K1: the reach (§11.1(c)). K2: the
   face's contract part, in which each declaration publishes the claim
   nodes its body raised, beside its parameters' guard rows, which are
   already carried; the verdict-column landing's walk over the column, its two filters
   and its read arenas leave with K2. K3: the lowering column (§11.2, its
   first part). K4: the index of the install that answers each operation
   (§11.1(a)), whose failing tests are §7's seven programs in which a
   handler's arm writes what its operation is handed or its configuration.
   K5: the face's row and the primitives' faces (§11.3). K6:
   the whole-truth row (§11.1(b)). P2: the march is the compiler's own
   verb, and cost is counted, never timed. It also prints how far the
   line peak has risen since the end of October, when it was 270,312 KB,
   so a rise made one dated allowance at a time shows at every landing.
5. Readers of the mechanisms. T1b: a call that leaves open a claim its
   callee's body leans on is refused (reads K1, K2 and F1). T1c: an
   undecided stated claim refuses the build. T1d: a predicate the verifier
   cannot decide is refused where its type is declared. Then T2, R1, L1,
   L2, L3, C1, C2, O1 and O2.
6. The memory landings and the evaluator. M2, M6, T4 as the early form of
   an extent's own exit, and M10; M8; the evaluator (§11.2, its second
   part), with T3 as the agreement between the evaluator and the WAT emit;
   the DSP arc (§11.7), before the fork's last pins, as §11's opening
   requires; M5, M7, O3 and O4; R3; a seeded world (§11.15).
7. The native projection, last: the chip part of M9, N0 to N4, and
   MENTL_MEMORY's M11.

**The order from 2026-12-05** (Morgan approved it that day). The review
of pin `40d32798f19e` found five checks a program gets past (§7) and a
wheel that had moved away from the five operators. This order takes those
first. It replaces the sequence of stages 2 to 5 above for the landings it
names, and every landing it does not name keeps its place. No landing is
moved because it arrives sooner: each move is a wrong proof taken first,
or a landing whose reads are already carried. Each entry says what is not
yet known, and its box is made exact from that before it is built.

Two things changed the same day, when R1a was built. It was taken before
P7: P7 adds code to the compiler, and until the stages lose their trap,
that code could use none without adding to a count that cannot rise. And
R1a was held. With the library's walk proven, three fixtures broke their
contracts in its landing pass. They showed a sixth wrong proof and the
refusal of a correct program (§7). Both are older than R1a, and the walk's
own trap had hidden them. T5 closed the first (pin 681), and F9b the
second, in one landing with R1a (pin 683).

Two more changed on 2026-12-06, with Morgan's word. The count of values the
verifier cannot place is held against the pin compiling the same source
rather than against a stored number (P9, §4㉗), since its ceiling refused
T5 for being new code. And boxes are built side by side by agents and
landed one at a time (§4㉖), so a box that shares no reads with the
soundness chain lands whenever its patch is ready. P10 moved up for the
same reason: every later landing runs the batteries it speeds. P9 landed
that day (pin 680), and T5 after it (pin 681).

On 2026-12-07 the session measured what F9 left unknown, on pin 681, and
found six programs that `mentl check` accepts and the run breaks (§7).
F9 became five landings. F9a holds a function handed to a parameter
whose type states its effects to that row. F9b joins every function a
constructor stores into the field's row, F9d adds the rows a function
polymorphic in its row stores through its callers, and F9e does for a
nominal record's field what F9b does for a constructor's. F9c holds a
correct program that a branch join refuses. F9a landed the same day (pin
682). A session that judges a construction an edit moved meets the row
the first judgment bound, and refuses what `mentl check` accepts; K2c
makes the session judge the type's readers again when that row moves.
F9b landed with R1a the same day (pin 683). Programs written to break it
found a handler installed inside a function polymorphic in its row, which
joins F9d, and two forms of construction that still fix the field's row
at the first store, which became F9g. A field typed through an alias of a
function type, found the same day, became F9f. K1b was measured again
the same day, with probe lines in the label check, and split by where
each of its programs loses the untrusted value: K1b, K1d, K1e and K1f.
On 2026-12-08 the oracle was measured on the compiler's own source and
L1b's box made exact against pin 683. L1b changed the proposer, the row a
hole admits and one query's answer, and read nothing the soundness chain
carries, so it was built side by side with it (§4㉖). Two builds stopped
at the box's own measures, each cause a decision the box had left open;
Morgan decided the row a hole admits (§4㉘), and the third build landed
on 2026-12-09 (pin 686). L1c, the judgment's reading of a call that
holds `??`, keeps L1b's old place, and L1d, a call of a function whose
return is a type variable, joins it. P10a, the first of P10's three
boxes, was measured on 2026-12-10 and found a program that `mentl
check` accepted and the run broke, an arm graded by a function of its
parameter's name; it landed on 2026-12-11 (pin 687).

F9d, F9e, F9f and F9g were put to the compiler together on 2026-12-11 on
pin 687: each box's programs, with the caret at the reader's call of
the stored function and `mentl where` on the reader and on `main`, in
15 seconds for all ten. They are one law with three missing edges. The
law: a field's row is the join of every function stored in it, and
every reader reads that row. First, a store through a function
polymorphic in its row leaves the reader a free row variable: the caret
says `f : () -> Int with e`, "whatever `f` performs when called", and
`main` keeps it, `main() -> Int with Alloc + e`, in F9d's three
programs, in F9e's store through `wrap`, and in their correct twin that
stores `() => 5` and runs to 5. Second, a store that is not a direct
construction binds the field's cell at the first store, so a correct
program is refused with "the declaration says `with Pure`" or "`with
E`": F9e's record literal and F9g's constructor used as a value and
with `??`. Third, a read through an alias reads the alias's own row:
the caret at F9f's reader says `f : Thunk`, "Effects: Pure", where the
field written `() -> Int` gives `f : () -> Int with E`. No real
program's `main` ends in a free row variable: the twelve lessons, both
scores, the grid controller and the compiler each print a closed row
(`mentl where FILE main`). The mark holds one way only: every root
that ends in a variable stores a function in a field, but the first edge
also leaks with a closed root (F9d below), so refusing such a root
would not close the edge, and it would refuse four sound fixtures (P12
below).

On 2026-12-11 Morgan delegated the direction of the next stretch, and
the order below is that direction's; each of its measurements was
repeated on pin 687 under wasmtime the same day. It found a carrier the
F9 boxes did not name: a function handed to an operation and applied by
the answering arm lost its effects, with a fully known root. F9h closed
it on 2026-12-12 (pin 690) for an arm that applies the function, a
function the arm calls, and the library's `fanout_persisted` and
`fanout_threaded`; F9i to F9l are the routes it left. So a
root that ends in an unknown variable is held on the board first, which
P12 built the same day, and refused only at the end of F9d, when no
sound program has one. F9f
goes before F9e and F9g, since it lets a wrong program run where they
refuse right ones. T2 moves up, since its verdict depends on the order
two declarations and two branches are written in. F3d, a silent wrong
value since F3c, R2, the refusal §4㉙ decided, and P13, which keeps a
false proof as a red fixture from the day it is found, are built beside
the chain, as P10b and P10c are. K1b to K1f are measured again, now
that F9h has landed, before any of them is built.

**The order from 2026-12-21** (Morgan, §4㊲). A person who leaves `??` in a
program hears, sees or reads what each answer does. L5 and H4 build that
and go before K7b. Every landing below keeps its place after them. Since
2026-12-22 the session builds each box itself, one after another, and
starts no agent (Morgan: "please no more sub agents, do the work
yourself").

- L5a landed on 2026-12-22 (pin 697 · d123159b83bc). A claim that cannot be decided
  while a hole is open is written at that hole, as an in-edge of the hole's
  node (`AwaitedBy`, src/types.mn), by the reading that met the hole. An
  answer is judged at the `??` itself, in a fork, and is called proven when
  the claims that waited there and the claims it raised are proven. The
  refusal of an answer names the claim, its place and, where another hole
  stands in the way, that hole. tests/proposals/limit-*.mn hold one program
  for each way found so far in which a hole's answer reaches a limit.
- L5b landed on 2026-12-22 (pin 698 · 0df7e716e1a5). Every answer at a `??` is
  data: its source text, why it is offered, and the first sentence of the
  comment above the function it names. An answer is named by its own text,
  in `mentl accept FILE:L:C ANSWER`, in the page and in the module L5c
  builds, so nothing keeps numbers in step.
- F11c landed on 2026-12-22 (pin 699 · 25b1787540f3), ahead of L5c: a list stage
  cannot stop a program, so L5c's own code fits the board.
- L5c. One module runs any answer (§4㊲). The answers stand in the program
  as one choice, and the program is judged, lowered and assembled once. The
  module has no start: it exports one function for each answer, named by
  the answer's text, and calling that function runs the program with that
  answer.
  - What a person sees. `mentl run FILE:L:C` runs a program that holds `??`
    once for each answer that fits there, and prints each run under its
    answer. `mentl run FILE:L:C ANSWER [words]` runs it with one, which may
    be any text a person types, and exits as that run does. `mentl compile
    FILE:L:C [ANSWER…]` writes the one module, whose starts are named `?? =
    ANSWER`.
  - What fails today. Pin 699 reads the address as a file's name: `mentl
    compile tests/proposals/run-a-stage.mn:8:18` answers "module source not
    found: tests/proposals/run-a-stage.mn:8:18". Without the address it
    refuses the program for its hole.
  - What it buys. Asked at every expression, a hole ends in a question at
    164 of the 250 expressions of src/board.mn, 599 of the lessons' 717 and
    436 of the grid controller's 475 (pin 697). At each of those the proofs
    leave several answers standing, and what the program does is what tells
    them apart. One module for the four answers of an audio chain takes
    0.77 seconds to compile and is 207,474 bytes of text. Four modules take
    3.0 seconds and are 698,238 bytes.
  - Where the choice stands. Over the body of the innermost function,
    function literal, handler's arm or module value that holds the hole,
    each arm of the choice being that body with one answer written in. In
    the 30 programs of tests/proposals/limit-*.mn a choice at the stage
    itself loses the right answer's proof in 18, a choice at the expression
    around it in 3, and this one in 1 (limit-by-calls.mn, whose claim rests
    on what its callers pass). All 29 wrong answers are caught there.
  - What the choice reads. The hole at its head, which the host hands the
    number of the answer. A hole is a parameter of the program, so no name
    is invented for it (`handed_in`, src/graph.mn).
  - Files and functions. src/answers.mn, new: the hole at an address, the
    text with its answers in it, and what is said of an answer the program
    is refused with. src/pipeline.mn: one gate judges, plans and writes a
    program for `mentl compile`, for a battery and for these answers
    (`gated_record`). src/backends/wasm.mn: `emit_trials` writes the starts.
    src/cli.mn and src/main.mn: the address and the answers of `mentl
    compile`, and a fixture's first line `// run L:C: N with ANSWER`.
    tools/install.sh: `mentl run`'s two forms.
  - Edge cases. One answer needs no choice. An answer `main` never reaches
    is said, and every start runs the same program. A second `??` that a
    run would read refuses the whole. An answer that is a negative number on
    a line of its own keeps its parentheses. Where every answer together is
    refused, each is judged alone, the ones the program is refused with are
    left out under that refusal, and the rest are built: N + 1 judgments,
    only then. A place named after the hole on its line counts the answer's
    letters, since the program that is refused holds the answer.
  - What it refuses. `mentl compile` and `mentl run` of a program with a
    `??` still refuse, and the refusal names the command that runs its
    answers. An address with no `??`, or one a pipe already fills.
  - What it leaves alone. A claim an answer leaves open is said and still
    builds, until T1. The saved analysis of the last compile is neither read
    nor written. The search that finds the answers is L5d's.
  - What it reads. A hole that a pipe fills, from the product of its call
    (`mentl FILE:L:C` at `9 |> less(??, 2)` offers three answers on pin 699,
    each of which is refused). The answers, as data (`mentl accept
    FILE:L:C`, L5b). The body around a hole, by parent edges. The claims
    left open, by the verdicts at their nodes.
  - What leaves. The constant 0 that stood for a hole in the emitted module,
    four of the five places that installed the writer of standard output, a
    second search for a declaration's top (`top_declaration_of`), and the
    index loops of the library's string walks.
  - What pays for it. The library's walks over strings state their bounds
    and are proven never to stop a program, and the list of places that can
    follows the function that `|>`, `<|`, `><` and `<~` run (§7). On a test
    compiler the places that can trap with no claim fall from 958 to 702.
  - Its tests. tests/proposals/run-*.mn, tests/micros/mn-negative-line.mn,
    mn-string-walks-cannot-trap.mn and mn-traps-follow-a-pipe.mn.
- H4, a host box. The page plays, draws or prints what each answer does,
  switches between them while a sound plays, and writes the one that is
  kept.
- L5d. The search counts an entry's choices once, when its index is built.
  Today it counts them at every argument of every call it tries (§7).
- L5e. What an answer asks of its caller goes where an argument's demand
  goes. A contract claimed at a hole is raised on the hole alone, while an
  argument's contract is learned by a parameter that states none
  (`discharge_arg`, src/infer.mn) and is owed by each call of the function
  (`learned_calls_owe`). §7's first three programs.
- L5f. A proof that stands on what a program does today keeps an edge to
  what it stood on: the calls of a function, the writes into a list. A new
  call or a new write asks the claim again. §7's next four, and the
  session's false proof beside them.
- L5g. What an answer decides about a function's type reaches every use of
  the function that was judged before it. §7's next four.
- L5h. A pipe consumes what its stage consumes and no more, as the call it
  stands for does. §7's next two.
- L5i. A verdict says what it waits for. A claim is answered today by
  `Option(Bool)`, and `None` drops the place that stopped the reading, so
  L5a adds that place beside the verdict at each reading that can meet a
  hole. §7's last program is one reading it missed. The form that cannot
  forget it has four cases: proven, refuted, waiting for these places, and
  undecided with nothing missing. "And" is refuted if a part is; otherwise
  undecided if a part is, since no answer can then prove it; otherwise
  waiting for the places of both; otherwise proven. "Or" is proven if a
  part is, otherwise waiting, otherwise undecided, otherwise refuted. An
  answer is then to blame exactly where a claim comes out refuted or
  undecided. It replaces the noting effect and the questions L5a asks part
  by part (`asked_by_part`, `values_under`, src/verify.mn), and the caret
  can say from it what a claim waits for (§11.3).

**K7 first** (Morgan, 2026-12-12; cut again on 2026-12-16, §4㉞). After
§7's measurement of why the compiler cannot place 30,336 of its own
values, Morgan asked for the design to be planned and built. K7 builds
§4㉝ in the form ㉞ gives it and goes ahead of the F9 entries below. It
replaces three directions written below: K1c (one reader of where memory
can be), K2b (one summary per declaration) and the first half of M2 (a
store's row names extents). It also replaces two
repairs of the walk, F3d and the memory half of K1b. Their programs
become K7's tests, since a repair that extends a form the design deletes
is not made (CLAUDE.md, "What the work has taught").

The law, in one sentence: every value's memory has a place, which is
either the extent that owns it or a variable that whoever hands the value
in fills, and the place travels with the value through every flow the
judgment draws. It was measured on pin 690 with one function for each way
a value can travel, using `mentl query FILE "claim of NAME"` and `"census
unplaced in MODULE"` on a scratch program (2026-12-12).
- Twelve ways are placed: a fresh value, a string literal, a `let`, a
  parameter, a field or an element read off a parameter, a part of a value
  built in sight, a call of a declared function, a list store read back,
  an arena's value, and a generic identity.
- Seven are not:
  - a part of a parameter taken apart by a pattern: `match sh { Leaf(s)
    => s, … }` claims "returns: older", where `r.name` claims "part of
    parameters 0";
  - a call of a function value;
  - an operation's answer, with the handler installed outside the
    function and with it installed inside;
  - `fold`'s answer;
  - a value a closure captured;
  - a module value.

The first candidate and its review (2026-12-12). A first build held the
place columns and a pass at the end of `trial_judge_group` that placed
each group's values; its patch, 552 lines over four modules, was set
aside. It placed the part of a parameter, the lambda's capture and the
module value, and its census counted 48,952 unplaced values on the
compiler's source where the pin counts 30,336, 33,737 of them operations'
answers. A second session reviewed it with a probe that prints, for every
value that holds memory, the owners of its class and of its contents
(`mentl query FILE "census unplaced in MODULE"` on a build whose census
lists every such value). The session ran the probe again on wasmtime, and
every place printed below is the same.
- The census cannot show a wrong place. It says only whether a value is
  placed, and a wrong owner reads as placed. The first candidate places
  values wrongly in seven ways, each shown by a program below.
- On its own source the first candidate raises four of the board's limits
  (`mentl verify`): 2,096 places that can trap (limit 2,095), 363
  iteration costumes (362), 1,320 roster arms (1,304) and 252 decoration
  comments (250). Its roster arms repeat the node kinds that `stops_of`
  (src/graph.mn) already sorts into fourteen kinds of stop, the one step
  of where a value's memory comes from. `stops_of` gives every node a
  stop, and a node it cannot place is `StopBeyond`, memory out of sight.
- A second candidate (2026-12-13) read `stops_of`, gave each stop a
  rule, and placed every value of the compiler's source with two gates
  of its own at 0. It was set aside on 2026-12-16 (§4㉞): a pass after
  the judgment with a union-find, an instantiation and a list of
  carriers of its own, built to avoid changing the type. §7 keeps what
  it measured.

The seven programs, each with what the first candidate printed. Each
passes `mentl check` on pin 690. Line 1 is the program's first line.
- S1, a handler's arm and its configuration: `effect Pick { pick(x: [Int])
  -> [Int] }`, `handler keeper(prev) { pick(x) => prev, }`, `fn f(p) = {
  let _ = pick([1]) [2] } ~> keeper(p)` (lines 9 to 12) and `fn main() =
  len(f([7, 7, 7]))`. The arm abandons, so `f` answers its own parameter,
  and the run exits 3. The candidate places `f`'s install as fresh in
  `f`'s extent and `p` as `f`'s parameter, in another class. The arm is
  not walked, so `prev` never meets its binder and the install's argument
  never meets the configuration.
- S2, a store into a module value through a function: `import arena`,
  `let table = make_list(1)`, `fn stash(x) = list_set(table, 0, x)` and
  `fn main() = { let n = { let _ = stash([9, 9]) 0 } ~> arena n +
  len(list_index(table, 0)) }`. `list_index(table, 0)` holds the arena's
  list, and the candidate gives it `table`'s own allocation and
  `stash`'s parameter, with no arena owner: the call copied the class of
  `table` that `stash` joined `x` into, instead of joining it.
- S3, the fresh owner fixed where a function is written: `fn f(old) = {
  let g = () => [1, 2] let n = { let t = g() let _ = list_set(old, 0, t)
  len(t) } ~> arena n }`, called with a list `keep` made in `main`. The
  lambda's body runs inside the arena, so `[1, 2]` is the arena's, and the
  candidate places it fresh in `f`'s extent. The same with recursion:
  `fn walk(n, old) = if n == 0 { [0] } else { let k = { let t = walk(n -
  1, old) let _ = list_set(old, 0, t) len(t) } ~> arena [k] }`, where the
  pin's census counts nothing either.
- S4, a partial application placed as the full call: `fn pick(p, i) = p`
  and `fn f(old, xs) = { let g = pick(xs, ??) let _ = list_set(old, 0, g)
  0 } ~> arena`. `g` is a record made in the arena; the candidate puts it
  in `xs`'s class.
- S5, a class with no owner: `fn launder(p, c) = if c {
  word_addr(addr_word(addr(p)) + 0) } else { addr([1]) }`. Read from the
  patch, since the census does not count an address: the sum has no
  owner, and the `if` joins it with a fresh list, so the address reads as
  fresh. `stops_of` already answers `StopBeyond` for `word_addr` of a
  computed word.
- S6, a closure that does not hold what it captured: `fn mk(p) = () => p`
  and `fn main() = { let k = mk([1, 2]) len(k()) }`. The lambda's record
  and `mk([1, 2])` have no contents.
- S7, a store through a function value: `fn put(box, v) = list_set(box, 0,
  v)`, `fn apply2(f, a, b) = f(a, b)` and `fn main() = { let keep =
  make_list(1) let n = { let _ = apply2(put, keep, [1, 2]) 0 } ~> arena n
  + len(list_index(keep, 0)) }`. `keep` holds the arena's list. The
  candidate places the read as `keep`'s own allocation only, and the
  pin's census does not list it either. With `fn exec(cmd: Trusted)`,
  `apply2(put, cmds, read_cmd())` and `exec(cmds[0])`, pin 690 refuses
  the program, naming where the untrusted string enters, so the label
  check is not fooled by this route.
- A join that costs a proof: `fn g(p, c) = { let xs = [1, 2] let n =
  len(if c { xs } else { p }) let _ = list_set(xs, 0, n) xs }`. Every `xs`
  shares a class with `p`, so the store into `xs` reads as a store into
  memory a caller may own. In the carrier program `make_list(1)` is its
  own contents: the substrate rules join a list's elements with the list.

F11. A list's facts are stated once, where they are formed, so the
   judgment decides them and no caller is charged for a check it cannot
   fail. Found on 2026-12-17 while K7b was measured.
   - Why. SYNTAX («Partiality») says a primitive's precondition is a claim.
     `list_index`, `byte_at`, `slice` and `str_slice` raise theirs at an
     explicit call, and a proven call uses the form beneath the check.
     `make_list`'s count and `list_set`'s index are still checked inside
     their bodies, and `store_strided` checks a byte's range on every
     store into any list, so no caller can prove them and every caller is
     charged. `++` and `push` formed counts with no check at all until
     F11b (pin 693) checked every count in one place.
   - Measured on 2026-12-17 on pin 691 over the committed source, with
     the checks removed in a scratch copy, so each number bounds what
     deciding the checks can gain: 2,095 places can trap with no claim
     checked there; 2,042 without `make_list`'s check; 1,875 without
     those of `make_list`, `list_set`, `list_index` and `slice`; 509
     without `store_strided`'s byte check as well, and then `mentl why
     lib/prelude.mn map Trap` answers that `map` never uses `Trap`. With
     `++` and `push` checking their sums as a `Trap` instead, 4,941. The
     link holds 102 explicit calls of `make_list` and 123 of `list_set`.
   - F11c landed on 2026-12-22 (pin 699 · 25b1787540f3). A list stage adds to
     one list with `++`, which checks nothing, and a join of two lists of
     different widths is a list of words. Its old text, which made
     `make_list`'s count and `list_set`'s index claims at an explicit call,
     is T1c's. A `map` over 200,000 elements allocates 36 bytes an element
     where it allocated 14, until M8 writes the list in place (§4㉟, `[...out,
     x]`).
   - F11d. A byte is an `Int` between 0 and 255 (§4㊱): its range is
     proven where a value is stored as a byte, `Byte` meets `Int` as a
     range meets its base, and a store into a list checks nothing a type
     already says (`Hβ.infer.byte-narrowing-ground-discharge`). Measured
     on 2026-12-18 on pin 696, with programs and with a probe compiler
     that reported each place `same_ground` (src/infer.mn) lets a byte and
     an `Int` meet:
     - Only the check inside `store_strided` (lib/lists.mn) stops a value
       outside 0 to 255 from entering a byte list: `list_set("ab", 0,
       300)`, `push("ab", 300)` and a String handed to a parameter typed
       `[Int]` that stores 300 each stop the run there. `same_ground` lets
       the two meet either way and binds nothing, so the type that reaches
       a variable first stays: `s[0] + 200` is typed `Byte` though its
       value is 297, and `"ab" ++ [300]` is a list of `Byte`. A list's
       width is read from its header while the program runs
       (`decode_stride`), and a join takes its left operand's
       (`list_concat`).
     - On the compiler's own source the two meet at 30 places, each a
       whole String meeting a list, a function or a handler typed over
       `Int`, and none an `Int` stored into a byte slot. In 27 a String
       goes where `[Int]` is read: 9 parameters inference typed `[Int]`
       (`str_escape`'s among them), 13 prelude stages whose element a
       function argument bound to `Int`, and 5 handlers typed `Iterate(Int,
       …)` over a String. In 3 a list of `Int` goes where a String is
       wanted: `map(ascii_lower_byte, s)` in `ascii_lowered`, and the text
       `assemble` and `asm_write` read from a file, inferred `[Int]`. The
       course has none. The grid controller has one each way, an `if`
       typed `Byte` whose other branch is -1 (examples/grid/station.mn:327).
     - The name `Byte` resolves to no declaration, so `fn f(b: Byte) -> Int
       = b + 1` is refused with "`+` on Byte". A store into a list of a
       range type raises no claim: with `type Small = Int where 0 <= self
       && self <= 255` and `xs: [Small]`, `list_set(xs, 0, 300)` is
       accepted, and a later `pick(xs[0]) - 200` over `fn pick(s: Small)`
       leaves its claim pending and exits 100, so `pick` was handed 300
       (T1).
     - What it needs. The check leaves only when every store's list width
       is known before the program runs and every stored value is proven
       to fit it, so that a list of `Int` is never a list of bytes
       underneath. Unification has no direction (the probe's order flips
       where a type variable stands between the two), so where a byte and
       an `Int` meet, a byte read as an `Int` and an `Int` stored as a byte
       cannot be told apart. ㊱'s form is one type whose range is a fact of
       each value, with a list's width a projection of the range of what is
       stored into it (MENTL_MEMORY.md's M9), so `TByte` and its 357
       references leave. That projection reads every store into an
       allocation by its place, which is K7c, so F11d follows K7c, and K7b
       is paid as the last item here says.
   - F11e. A handler's state is read in its own arms with the invariant
     every write to it keeps (`Hβ.verify.state-reads-its-invariant`).
     Measured on 2026-12-17: a collector's index into its own buffer needs
     four facts beside the invariant (its count is at most its buffer's
     length, `list_extend_to` answers a list of the length asked,
     `list_set` answers the list it was handed, and a list's length is
     bounded), and the graph's mint `0 <= next` needs an upper bound as
     well, since `next + 1` can wrap. A collector that held one list,
     written in place where it is owned once (MENTL_MEMORY.md's M8),
     would have no index and no relation to prove.
   - Measured before F11c to F11e are written exact: how many of the 225
     explicit calls each claim proves, and how an open one moves from the
     count of silent traps to the count of open call claims.
   - K7b's landing reads F11. Measured on 2026-12-18 on a K7b candidate
     built on pin 691's source: K7b adds 24 places that can trap with no
     claim and removes 4. Of the 24, 21 reach `make_list`'s count check
     first, 1 `store_strided`'s byte check (through `unique`), and 2 a trap
     in the wheel through a closure. With every `make_list` count and
     `list_set` index proven, all 24 still trap, through `list_index` in
     `list_copy_into`, `slice`, `list_set`'s tag stop and `store_strided`'s
     byte check. 20 leave only when that byte check leaves, and 2 also need
     `zip_with_fill`'s index bounded. So no part of F11 before F11d takes
     K7b's places away one by one, and K7b is paid in the board's total.
     F11c (pin 699) took the check of `make_list` out of the stages, so
     the 24 are measured again before K7b lands. What a claim at each
     explicit call of `make_list` would prove was measured on pin 696: 81 of
     102 calls. Of the other 21, 3 are parameters with no precondition, 8
     are counts formed by arithmetic that can wrap, which need the verifier
     to read a list's length as at most what one list can hold
     (`count_most`), 5 are increments of a local, 3 are answers of
     `sp_cap_for`, and 3 are not yet read. The same claim on `list_set` left
     120 of its 123 calls open on pin 691 (T1c).

K7. A value's place is a part of its type, and the walks that guess it
   leave. Three landings: K7a landed on 2026-12-17 (pin 691), and K7b
   and K7c follow. The measurements the entry of
   2026-12-16 asked for were taken on pin 690 on 2026-12-16 and 17, and
   the design below is the builder's from them (Morgan reverses it by
   saying so).
   - Where the place is kept. `unify` joins two bound types part by part
     and links no cells (`unify_roots` and `unify_types`, src/infer.mn),
     and a scheme is its type with every bound cell written out
     (`chase_deep`, called by `generalize_signature`). A fact kept at a
     cell is lost at both, so the place is a part of the type itself.
   - Which types carry one. `Ty` (src/types.mn) has eight constructors
     whose value is a pointer: `TAddr`, `TList`, `TTuple`, `TFun`, `TName`,
     `TRecord`, `TRecordOpen` and `TCont`. Each gains the place as its last
     part. An address needs one because the library builds strings from
     addresses: `mentl query src/main.mn "claim of str_of_buf"` answers
     "returns: parameters 0", and "claim of join" answers fresh only by
     following that address back to its `alloc`.
   - What the compiler's own source pays. The eight are named in 3,079
     places in 21 modules (`mentl query src/main.mn "refs of TList"` and
     the seven like it): 2,386 are one line of a roster, spelled one way
     for each constructor (`TList(_)`, `TFun(_, _, _)`), and 693 build a
     type or take one apart by name. By module: infer 1,279, lower 422,
     backends/wasm 391, types 247, verify 165, synth_proposer 115, mentl
     114, query 89, graph 76, derive 32, format 26, cursor 25, effects 25,
     canon 23, parser 20, space 16, main 8, own 2, env 2, cursor_transport
     1 and rename 1.
   - What a place is. A cell of the graph of a sort of its own, minted as
     a type variable is. So the judgment's own machinery carries it and
     nothing is built beside it: `unify_types` joins the places of two
     types of one constructor by pointing one cell at the other; what is
     known of a place moves to the cell that stays, as a type demand does
     (`demands_ride`); `generalize` quantifies a place the declaration
     minted that no module value reaches; `instantiate` mints a fresh one,
     copies what is known (`demands_copy`) and notes the copy under the
     original (`graph_instance_note`), so a reader goes from a function's
     place to the places its uses filled it with. `place_none`, the handle
     -1, stands where a type states a shape and no memory: a sum whose
     constructors take no fields, and a type a rule only compares with.
     A type that holds memory and states no place is read as any memory.
   - What is known of a place. The nodes that made memory in it: a list,
     tuple or record literal, a constructor applied to fields, a function
     literal, a string built here, `++`, a fanout's product, `alloc`, and
     a call of a primitive that builds a list. The binders that hand
     memory in: a parameter, a handler's configuration and a state field.
     Static data: a string literal, a constructor that takes no fields and
     a declared function. And "any memory", said at a node: an operation's
     answer with no install in the function, `word_addr` and `load_addr`.
     A copy made by `instantiate` keeps static data, drops a parameter's
     binder, since the argument's place brings its own, and names the
     reference in place of each node inside the declaration.
   - A declared type has one place. Every place inside the fields a type
     declaration writes is the type's own, so a field read off a value by
     a pattern lives in the value's class; a type parameter keeps the
     places of what fills it. This is the part of a parameter taken apart
     by a pattern, which the walk reads as "older" (§7).
   - A primitive is read by its face (`seq_face`, src/canon.mn), which
     takes the operand's place and a second one for a fresh answer. Only
     a flat list is written in place: `list_set` (lib/lists.mn:175) stops
     the program for a view, as five scratch programs that store through
     `push`, `slice`, `++`, `drop_last` and a rest pattern showed, each
     stopping at lists:185. A view reads its base's memory, so `slice`,
     `push`, `drop_last`, `++`, `list_to_flat` and a rest pattern answer
     their operand's place.
   - K4 does not have to land first. K7 keeps today's reading of an
     operation's answer (the install in the function, or any memory) and
     of an arm's parameter (itself). An effect instance that carries its
     operations' places, joined at each install as F9h joins its rows, is
     K4's, and K1b's programs stay its tests.
   - Who reads the walk today. Five calls of `roots_of` (src/verify.mn
     lines 4237, 4598, 5568, 5685 and 5882), the list of the program's
     stores (`callee_stores`), and the census (`roots_read`, src/query.mn
     lines 1726, 1850 and 2344). Each asks one of four questions: can two
     values be one memory, did this frame make it, is it any memory, and
     is it a parameter's alone. The store-age walk is read by the verifier
     in ten places (`graph_store_claim_of`) and reads nothing of the
     verifier's walk, so the verifier's walk is the first to leave whole.
   - What joining on every path costs is read on the candidate: the open
     obligations and the unplaced count against the pin on the same
     source in K7b, and the barriers, journal entries and arena roots in
     K7c. A place cell costs what a type variable costs, and Morgan's
     word of 2026-12-13 stands over the march's ceilings: a number that
     moves does not stop the change, and each is paid on its dated line.

   **K7b. The judgment places every value, and the verifier's walk
   leaves.** Made exact on 2026-12-17 from eight maps of the code it
   touches, read on K7a's tree (kept under `.build/queue/K7b/maps/`).
   - What a person sees. The caret says where a value's memory lives, on
     a line of its own after Effects: "Memory: made at 12:5", "what a
     caller hands `p`", "static data at 3:9", or "any memory: the answer
     of `ask` at 8:3". `mentl query FILE "census unplaced"` counts only
     the values that are any memory, and a part of a parameter taken
     apart by a pattern, `fold`'s answer, a call of a function value and a
     closure's capture are placed. `mentl verify` holds two new bounds
     that only fall: the places in the verifier and in the query module
     that take a syntax node apart (`mentl query src/main.mn "refs of
     graph_node_body in verify"`: 130 on K7a's tree; in query 75).
   - The words (src/types.mn). `NodeKind` gains `NPlace(Int)`, a place
     cell minted free with its epoch, joined to another by a link
     `NBound(TVar(root))` as a type cell is. `type Origin = MadeAt(Int) |
     HandedBy(Int) | StaticAt(Int) | SharedBy(Int) | AnyAt(Int) |
     CopiedAt(Int, Int)`, and `TypeDemand` gains `DemandOrigin(Origin)`,
     so what is known of a place rides, copies and is read by the
     demand mechanism the judgment already has. `GraphWrite` gains
     `graph_fresh_place(Reason) -> Handle` and `FreshHandle` gains
     `mint_place(Reason) -> Int`. `CellSort` (src/infer.mn) gains
     `CellPlace`. Every exhaustive match over these types gains its arm:
     34 over `NodeKind` and 17 over `TypeDemand`, listed in the map
     `cells.md`.
   - Reading a place (src/types.mn, so the verifier can read it).
     `place_of(ty)` answers the last part of a pointer constructor, read
     through a bound variable, an alias, a refinement and a pin, and
     `place_none` for a word or a free variable; `place_at(h) =
     place_of(TVar(h))`; `place_origin(p, o)` adds `DemandOrigin(o)` at
     p's root unless p is `place_none`; `origins_of(r)` reads a root's
     origins; `places_in_ty(ty)` lists the place roots a type holds at
     every level; `forget_places(ty)` writes `place_none` in every slot.
   - Every place is filled by the one writer. The graph's bind arm
     (`graph_bind`, src/graph.mn) replaces each `place_none` slot of the
     type it stores with a place cell it mints, after `shape_of`, so
     every type in a cell has a place at every pointer constructor. A
     sum with no fields gets one too and nothing reads it. A row's
     payload types are not walked.
   - Joining. `unify_place(p, q, span, reason)` does nothing when either
     is `place_none`, and otherwise calls `unify(p, q, ...)`; the arm
     `CellPlace` with `CellPlace` in `unify_roots` calls `join_places`,
     which links the younger root to the older (the larger handle to the
     smaller, so a place minted inside a function and joined with one
     minted before it keeps the older as its root), rides its demands
     (`demands_ride`) and its noted copies (`graph_instances_of` of the
     younger noted under the older), and binds the younger `TVar(older)`.
     A place meeting any other sort is reported as an internal
     invariant. Each arm of `unify_types` where two types of one pointer
     constructor meet joins their places: TList, TTuple, TFun, TName with
     the same name, TName with an open record, the four pairs of record
     forms, TCont, and a new two-sided arm for TAddr in place of
     `expect_same`.
   - Places at specific rules, where the place must be one that exists:
     a constructor's instantiated scheme gets one fresh place for its
     result and every slot its fields write (`ctor_placed`, at
     `judge_reference` for `ConstructorScheme`, `record_ctor_arrow_view`
     and both arms of `infer_pat`'s PCon); a nominal record's declared
     fields read at a literal and at a field read take the record's place
     (`fields_placed`, in `check_nominal_record_fields` and in
     `unify_types`' TName-with-open-record arm); a list pattern's rest
     binder takes the pattern node's type, so it is the scrutinee's
     place; `seq_face(cname, elem, p, q)` writes the operand's place p
     and a fresh answer's q, and a view (`push`, `slice`, `drop_last`,
     `list_concat`, `list_to_flat`, `str_concat`) answers p;
     `str_payload` and `str_of_buf` keep p across the address; `addr` and
     `addr_at` join their answer's place with argument 0's.
   - Origins at rules. `MadeAt(node)` where a rule makes memory: the
     list, tuple, record, nominal record and update literals, a partial
     application, a function literal and a nested function, `++`, an
     interpolated string and a show, the two fanout products with their
     carriers, thunks and tickets, a held continuation, a record
     pattern's rest, a constructor applied, `alloc` and `heap_mark`, and a
     face that builds. `StaticAt(node)` for a string literal, a bare
     constructor with no fields, and a module-level function's own
     function value. `AnyAt(node)` for `word_addr`, `load_addr` and
     `image_restore`, and for an operation's answer where no install in
     the function answers it; where one does, `MadeAt(install)`.
     `HandedBy(b)` on every place of each parameter's type at a function's
     and a lambda's exit, and of each configuration parameter's and state
     field's type at a handler's. `SharedBy(d)` on every place of a module
     value's type where it is judged.
   - Schemes. `generalize_signature`'s TFun and TCont arms quantify the
     places of the signature (`places_in_ty`) when the declaration stands
     at module level (`at_module_level`), leaving out a place with a
     `SharedBy` origin; a nested function keeps its places, since they
     can be its enclosing function's. `instantiate(scheme, at)` takes the
     node of the use (12 call sites, listed in `schemes.md`).
     `build_inst_mapping` copies a place root with `mint_place`, writes
     `CopiedAt(at, root)` on the copy and always notes the copy under the
     root; it copies no gate or other demand for a place.
     `subst_changes` and `subst_ty_build` map a place slot through the
     mapping by its root. `fn_at_stated` hands back the function's place
     with its parts, so `applied_with`, `demanded_with` and `unknown_with`
     rebuild a function type with the place it had.
   - Types stay one identity wherever they are compared. Measured on K7a's
     emitted compiler: the compiler compares two types with `==` in five
     functions (`argument_field`, `check_one_instance_arg`,
     `handed_to_itself` and two literals in src/infer.mn, and `bound_ty` in
     src/verify.mn), compares rows in `gate_present` and `owes_more`, and
     effect names in `row_alpha_shallow`, `same_said_edge`,
     `same_eff_name` and `names_alloc`. Each compares what
     `forget_places` leaves; a row's payload type is stored without
     places where it is built; and `lookup_ty` (src/graph.mn), the
     lowering's reader, answers types without places, so the emitter
     never sees one.
   - The read (src/verify.mn). `roots_read(memo, h)` answers from the
     place at h's type, with the memo indexed by the place's root: a
     value whose type holds no memory is `RootsAt([])`; a pointer type
     with no place, or a place with no origin, is `RootsBeyond(h)`;
     otherwise the join of its origins: `MadeAt(n)` and `StaticAt(n)` are
     `n`; `AnyAt(n)` is `RootsBeyond(n)`; `SharedBy` adds nothing beside
     the initializer's own origins; `HandedBy(b)` is the join of the
     classes of the copies noted under the place, or `[b]` before every
     reference is linked, where no copy is noted, or where one is any
     memory (the rule `param_roots` keeps today); `CopiedAt(at, root)` is
     the original's origins read at the use: `MadeAt` is `at`, `StaticAt`
     stays, `AnyAt` is `RootsBeyond(at)`, `HandedBy` adds nothing (the use
     joined its arguments), and a further `CopiedAt` is read the same way
     at `at`. A root already being read adds nothing. `roots_of(h) =
     roots_read([], h)`; `slot_roots`, `roots_join`, `roots_has` and
     `roots_union` stay.
   - What leaves: the walk from `roots_walk` to `roots_of_found` and
     `named_reference` (src/verify.mn, 44 functions, from about line
     4820 to 5454 on K7a's tree, listed in `readers.md`) and
     `param_handed` with its walk (`handed_at`, `handed_walk`,
     src/graph.mn).
   - The census and the caret. `census_note`, `unplaced_cause_add` and
     `census_matches` read `roots_read` as before; `beyond_said(n)` and
     `unplaced_cause_of(n)` name the node where any memory was said.
     `cursor_view_of` gains a ninth stage, `CursorView` a field, `Aspect`
     the constructor `AMemory(String)`, `ring_of` its line after Effects,
     printed only when not empty (the sites in `readers.md` §5).
   - What it leaves alone: the store-age walk and its claims, `stops_of`
     and the function-value walk `fn_leaves` (K7c), the value walk's own
     reading of parts, and an operation's instance (K4).
   - Tests: the seven programs above, the carrier program and the join
     that costs a proof, each a fixture in tests/micros whose transcript
     is the caret's Memory line; §7's facts from the second candidate as
     fixtures of their own. Measured on the candidate against the pin on
     the same source: the unplaced count (the march holds it), the open
     obligations, the places that can trap, the line peak and the wall.
   - Built in three phases in one worktree, each compiled before the
     next: the words (A), the judgment (B), the readers (C).
   - Built on 2026-12-17 against pin 691 and not yet landed. The build
     departed from the text above in three measured places. A copy's
     origins are written when the copy is made, read at the use
     (`origins_at_use`), and `CopiedAt` left: read lazily, the copies'
     chains ran the self-compile out of memory, and a walk with a visited
     set spent 72% of its time testing membership. A free type variable is
     the place of the values it types (`ty_place` answers its root), since
     generic values otherwise had no place. A signature's places are
     joined with those of the nodes its parameters and result stand for
     (`published_joined`), since a declared type written as a value got
     unconnected places at each cell it was bound to. On the candidate,
     `mentl verify` counted 30,297 values the walk could not place; the
     march compares that with the pin on the same source. Its new place
     mint was the graph's third copy of one arm, so the three became one
     operation (`graph_fresh`), whose `resume(next)` owes `0 <= next` once
     where the three arms owed it three times.

   **K7c. A store names the place it writes, and the store-age walk
   leaves.** The second half of MENTL_MEMORY.md's M2. A function's row
   says `Mutate` at each place it writes that it did not make, the
   barrier and an arena's roots read that row, and `targets_of`,
   `target_of_stop`, `alloc_contents`, the store claim's memory fields,
   `ages_close_arms` and `stops_of` leave with their readers. The check is
   MENTL_MEMORY.md's: the self-compile's journal count falls and the line
   peak does not rise. Tests: F3d's program and its twin.

**The order from 2026-12-16** (Morgan). K7 is built first, in the form
§4㉞ gives it, and since 2026-12-17 F11 stands between K7a and K7b,
whose landing reads it. Since 2026-12-21 L5 and H4 (above) stand before
K7b. Nine entries below name a program that gets past a check:
F9j, F9i, F9k, F9l, K1b, K1d, K1e, K1f and K4a. Each is kept for its
measured programs, as a failing test of the mechanism its first line now
names, and none is built as a box. F9d stays a box, since it is §4㉜'s law
for a type that holds a function, built whole, and so does T2, which the
compiler's own collectors of free variables hit (§7).

1. F9j, a test of K4 and no box. Two performs that hand one install
   different functions keep both functions' rows. Measured on pin 690
   with `effect Run {
   run_it(() -> Int) -> Int }` and `handler runner { run_it(thunk) =>
   resume(thunk()) }`: `fn main() = (run_it(() => 2) + run_it(() =>
   op())) ~> runner` builds with `main() -> Int with Alloc`, and the run
   stops with "a perform found no handler", naming E. With the two
   performs in the other order the program is refused with
   E_EffectUnhandled. A row keeps one entry for each effect whose
   instances it cannot prove distinct (`row_entry_collides`,
   src/effects.mn) and keeps the first of two that collide, so the second
   `Run` leaves the row, with its function's row, before any install
   reads it. Since F9h a row position of an instance is the row of a
   function an operation was handed, and each install joins every
   fragment's row into its handler's (`join_instance_position`,
   src/infer.mn); it can join only the fragments the row kept. The
   design: where two instances of one effect collide in a frame, a row
   position holds a row cell bound to the union of the two, written where
   a frame adds a row (`inf_add_row_unified`), in every frame, since two
   functions meet the same way in any frame; a type position collides as
   it does now. The set algebra (`name_set_union`) stays free of graph
   writes. First measurements: how many collisions over the wheel and the
   batteries meet two different rows at one position, and whether a
   recursive group's fixpoint settles over such a cell, since its rounds
   instantiate the group's schemes again. Fixtures in tests/crown: the
   program above and its reversed order, both refused, and the twin with
   the handler of E outside `runner`, accepted
   (tests/crown/sound-op-arg-two-functions.mn, which runs to 9).
2. F9i, a test of K4 and no box. A negation reads an effect instance's arguments (§4㉚). Measured
   on pin 690: `fn quiet() with !E = run_it(() => op())` builds, and with
   the handler of E outside `runner` (`fn main() = quiet() ~> runner ~>
   seven`) the run answers 7. `quiet`'s clause says E never happens while
   `quiet` runs, and E happens in `runner`'s arm, which answers `quiet`'s
   perform inside its extent. `quiet` carries `Run(E)`, and a gate judges
   a row's present names and pushes onto its open tail (`gate_judge`,
   `gate_push`, src/effects.mn) without reading an instance's arguments.
   The design: a negation's gate also judges the row each row position of
   an instance holds, and pushes onto those rows' free terminals as onto
   the row's own. It leaves alone an instance whose function argument is
   never applied, as a cast's is (the compiler's own root carries
   `Cast(() -> a with e)`): §4㉚ says the install index may relax the rule
   where it proves the argument is applied outside the claiming function,
   so the first measurement is which effects in the wheel, the library and
   the batteries take a function in a row position, and which of their
   handlers apply it. The same reading decides an operation no handler
   answers: `fn main() = join_task(spawn_task(() => op()))` builds with
   `main() -> a with Alloc + WasiThreads(Int, E)` on pin 690, and its
   thread stops for E, since the host runs what the instance carries. So
   the root refuses an effect an unanswered instance's row position holds
   as it refuses the row's own. Fixtures: the program above, refused,
   naming `quiet`'s clause, and its twin without the clause, accepted and
   running to 7; the raw spawn, refused with E_EffectUnhandled. The same
   program written with `echo` becomes a fixture once F9k lands.
3. F9k, a test of K4 and no box. An arm that answers a handed function back carries its row to
   where the body applies it. Measured on pin 690: with `effect Echo {
   echo(() -> Int) -> () -> Int }` and `handler echoer { echo(f) =>
   resume(f) }`, `fn main() = echo(() => op())() ~> echoer` builds, and
   the run stops for E. The operation's scheme gives its argument and its
   answer two row variables, `echo : (() -> Int with e) -> (() -> Int)
   with Echo(e, e1)`, and `mentl query FILE "type of echoer"` answers
   `Handler(Echo(e, e1), a, () -> ())`, so the arm's `resume(f)` never
   joined the two in the scheme each install copies. First measurement:
   the caret at `resume(f)` and at `f`, and where a resume meets the
   operation's declared answer (`ResumeExpr`, src/infer.mn, the
   continuation's input). Fixtures: the program above, refused, and its
   twin with a handler of E outside `echoer`, accepted.
4. F9l, a test of K4 and no box. A function an arm writes to its handler's state carries its row
   to the arm that applies it. Measured on pin 690 with `handler runner
   with kept = () => 1 { run_it(thunk) => resume(kept()) with kept =
   thunk }`: `fn main() = (run_it(() => op()) + run_it(() => 2)) ~>
   runner` builds, and the second perform's arm calls the first one's
   thunk, so the run stops for E. The caret at `kept()` says `kept : () ->
   Int`, "Effects: Pure when called": the state's type takes its row from
   its initial function, and each update unifies the written value with a
   fresh copy of the state field's scheme (`instantiate`, in the state
   updates of `ResumeExpr`), so the state's own row never learns what is
   written. By §4㉜ a state field is one cell per install: inside the
   handler's judgment its type is one type for every arm, and the
   handler's scheme quantifies it with the instance, so each install's
   copy holds what that install's performs store. First measurement: the
   state fields in the wheel, the library and the batteries whose type
   holds a function. Fixtures: the program above, refused, and its twin
   storing a pure function, accepted.
5. F9d. A function polymorphic in its row that stores a closure over
   its parameter adds the row each caller hands it to the field's row.
   Two of the four programs in §7 that store a function through such a
   function, each judged the same way on pins 682 and 683: with `fn
   wrap(g) = Holds(() => g())`, a function `make` that calls `wrap(() =>
   op())` is judged before `fn use_it(h) with !E = match h { Holds(f) =>
   f() }`, and `use_it(make())` performs `op` (exit 7); and with no
   clause and no handler, `use_it(wrap(() => op()))` builds and stops
   when run with "a perform found no handler", naming `E`. Since F9b
   (pin 683) the construction in `wrap` is a contribution whose row is
   the variable of `wrap`'s parameter row. A gate installed on the field
   reaches that variable and every copy instantiation makes after it,
   but a copy made before the gate is installed is reached by nothing,
   and the close (`field_rows_close`, src/infer.mn) keeps the variable
   in the field's row as an open edge that no copy joins. A handler
   installed inside such a function stores the same kind of variable.
   With `type Step = Done(Int) | Paused((Int) -> Step)`, `handler pause
   { ask() => Paused({ x => resume(x) }) }` and `fn under_pause(f) = f()
   ~> pause`, where `body` performs `ask` and then `get`, `match
   under_pause(body) ~> const_get(10) { Paused(k) => k(1) |> val,
   Done(n) => n }` builds on both pins, and the run stops with "a perform
   found no handler", naming `Get`: `k(1)` resumes `body` after
   `const_get`'s extent has ended. The install's world is the row
   variable of `under_pause`'s parameter, the stored continuation puts
   that variable into `Paused`'s field, and `main`'s copy of it joins
   nothing. Written as `fn under_pause() = body() ~> pause`, the same
   program is refused with E_EffectUnhandled, and resumed under
   `const_get(5)` it runs to 6. The box (§4㉜, replacing a demand that
   fed the close, `DemandFeeds`, which is not built): the row a declared
   type's function field leaves unfixed, written as nothing or as a row
   variable, is a parameter of the type, instantiated where the type is
   used, as a type parameter is today; an alias's unfixed row the same.
   F9b's contributions and close (`field_contribution`,
   `field_rows_close`) and the declaration's row cell leave. It closes
   F9e's and F9g's routes, since no shared cell is bound first, and F9f's,
   since the alias's row is instantiated, so their programs are this
   box's fixtures and their boxes leave with it. The third program also
   needs the handler's world carried in its scheme, as F9h carries its
   residual (pin 690); the world still stands beside the scheme, in
   `HandlerKind`. A head shows the row:
   `use_it(ref h: Holds(() -> Int with e)) -> Int with e`. First
   measurement: the declared types with a function field in src/, lib/
   and examples/, which no question lists (a census shape built in this
   landing), and the heads and fixture contracts that change. What a person sees: the three programs are
   refused, the first naming `use_it`'s clause, the second saying that
   nothing handles `E` and the third that nothing handles `Get`. New
   fixtures: the three as leaks in tests/crown with sound twins. Not yet
   known: whether the `row_gate` install can read a cell's demands at
   every row write without moving the line peak, since today it reads
   only gates and instance notes; whether a demand reaches a copy minted
   while `wrap` was still open; whether `row_keep_completion` keeps a
   free part that carries the demand; whether a demand on an install's
   world reaches the copy each call of `under_pause` makes, since the
   install's frame mints the world, and not an instantiation.
   Added by the direction of 2026-12-11. Where the close cannot join an
   edge it refuses at the store, naming the field, the storing function
   and the store site, and never keeps the variable. The box's fourth
   unknown, a demand on an install's world, is in scope: three of the
   four sound fixtures whose root ends in a variable store a
   continuation from an install in `main` itself (P12). A leak of this
   edge with a closed root joins the failing tests: with `fn run(g: () ->
   Int with Pure) = g()` and `fn use_it(h) = match h { Holds(f) => run(f)
   }` over `make()`, `main() -> Int with Alloc` builds and the run stops
   for E (pin 687, wasmtime). The landing ends with the root rule as a
   refusal (§4㉛): a program whose root ends in an unknown variable does
   not build, and the finish line is that the refusal fires on no sound
   program, with P12's count of roots whose row ends in a variable, 4
   fixtures the judgment accepts, 2 in tests/crown and 2 in tests/micros
   (`mentl query tests/crown census root-open`), falling to 0. First measurement: a census shape counting the
   field cells whose close keeps an edge no copy joins, over the
   batteries, the real programs and the wheel; `mentl where FILE Holds`
   prints the declared variable whatever is stored, so no verb shows the
   close today. Measured on pin 689 with the first program's shape:
   written with a type parameter, `type Holds = Holds(a)`, it is refused
   today, with `use_it(ref h: Holds(() -> a with e)) -> a with e` and "use_it
   is declared `with !E`, and a function use_it calls comes from here and
   uses E"; written `Holds(() -> Int with e)`, it builds and runs to 7,
   since a row variable written in a field is read as the declaration's
   one row, though SYNTAX says a type's parameters are the lowercase names
   in its field positions. Whether the row a function field leaves unfixed
   should be a parameter of its type, which would make this box, F9e, F9f
   and F9g one rule and retire F9b's close, is a question of meaning for
   Morgan; it went to the direction's second session on 2026-12-12.
6. (Since §4㉜ this route is F9d's: its programs are F9d's fixtures and
   the box leaves with F9d.) F9f. A reader of a field typed through an alias of a function type
   takes the field's row. Measured on 2026-12-07 on pin 682 and on F9b's
   candidate, with `type Thunk = () -> Int`, `type Holds =
   Holds(Thunk)` and `fn call(h) = match h { Holds(f) => f() }`: `mentl
   where` prints `call(ref h: Holds) -> Int`, with no row, and `main` as
   `main() -> Int with Alloc`, so `fn main() = call(Holds(() => op()))`
   builds with no handler of `E`, and the run stops with "a perform found
   no handler", naming `E`. With the field written `Holds(() -> Int)`,
   the same program is refused with E_EffectUnhandled, naming the
   function value `f`. The constructions do meet through the alias:
   storing `() => 2` and then `() => op() + 1` under a handler of `E` is
   refused on pin 682 and accepted on F9b's candidate, which runs it to
   43. So the reader's call of `f` reads a row that is not the field's
   cell. No program in src/, lib/ or examples/ declares an alias whose
   body holds a function type, by a search logged as a verb gap on
   2026-12-07: no census shape lists such aliases, and F9f adds that
   shape. Not yet known: whether the call reads the alias's own row
   (`TAlias` around the function type) or a copy that `instantiate` made;
   where the match's pattern gives `f` its type.
   Moved ahead of F9e and F9g on 2026-12-11: it lets a wrong program run,
   where those two refuse right ones.
7. T2. A negation holds through a recursive group. Where a use first
   meets a group member's pre-registered row with a closed one, the bind
   becomes a cap the member's exit judges (§11.1(a)); the site is
   `unify_row`'s test `row_kept_by_exit`. Not yet known: the form of the
   cap. The attempt of 2026-10-30 refused the compiler's own label walk,
   and its box starts by reading why.
   Moved up on 2026-12-11, since its verdict depends on source order.
   Measured that day on pin 687 under wasmtime: of the four orderings of
   its program (`r` or `asking` declared first; `asking` or `pure_one`
   in the first branch of `let pick = if … { … } else { … }`), three
   accept `quiet` under `with !Ask` and run to 9, and only `asking`
   declared first and named in the first branch is refused, naming the
   function value `pick`. Four fixtures, one per ordering, with one
   contract: permutation is the test. F9c, the same join of function
   values at a branch erring the other way, is designed in the same
   reading, though it may land apart; it is measured under permutation
   first. Not yet known: what the cap of 2026-10-30 refused in the flow
   walk, written as a program.
8. (Since §4㉜ this route is F9d's: its programs are F9d's fixtures and
   the box leaves with F9d.) F9e. A nominal record's function field adds each stored function's
   row to the field's row, as a constructor's field does since F9b.
   Measured on 2026-12-07 on pin 682 and again on F9b's candidate, with
   `type Ops = Ops({f: (Int) -> Int})`: building `Ops{f: (n) => n + 1}`
   and then `Ops{f: (n) => op() + n}` is refused with "the declaration
   says `with E`, and the code here uses Pure, which that clause does
   not allow: operator record field constrains inferred from declared
   with inferred from provided", since `check_nominal_record_loop`
   (src/infer.mn) unifies each provided field with the declared one; and
   `fn wrap(g) = Ops{f: (n) => g(n)}` with `use_it(wrap((n) => op() +
   n))` and no handler builds and stops when run with "a perform found
   no handler", naming `E` (the fourth of the four programs in §7). The
   box: a function-typed declared field takes a contribution
   (`field_contribution`) in place of the unify of its row, in
   `check_nominal_record_loop` and in the call of a record's constructor
   with a record literal (`Ops({f: …})`, which `record_ctor_arrow_view`
   turns into a call), and the close reads each record's declared fields
   from its face (`RecordSchemeKind`), where today it reads only each
   type's variants (`TypeVariants`). What a person sees: the pure-first
   record program runs to 43, and with F9d the store through `wrap` is
   refused. Not yet known: where a record literal's fields meet the
   declared ones in the `Ops({…})` form.
   Lands with F9g as one landing. Measure with them an arm that answers
   a function it makes: with `handler giver { give() => resume(() =>
   op()) }`, `fn main() = give()() ~> giver ~> seven` is refused with
   "the declaration says `with E`, and the code here uses Pure … inferred
   from resume carries the continuation input" (pin 687), a correct
   program whose value is 7. Fix it where its mechanism is, here or in
   F9k.
9. (Since §4㉜ this route is F9d's: its programs are F9d's fixtures and
   the box leaves with F9d.) F9g. A constructor used as a value adds the row of each function it
   stores to the field's row, as a direct construction does since F9b.
   Measured on 2026-12-07 on pin 682 and on F9b's candidate, each program
   with a `main` under a handler of `E`. With `type Holds = Holds(() ->
   Int)`, `[() => 1] |> map(Holds)` before a direct construction
   `Holds(() => op())` is refused at the direct construction with "the
   declaration says `with Pure`, and the code here uses E". So is `let m
   = Cmd("pure", ??)` with `m(() => 1)` before `Cmd("ask", () => op())`,
   for `type Cmd = Cmd(String, () -> Int)`. No declaration says `with
   Pure`: the Pure is the row of the function stored first, which the
   first use binds into the field's cell. Written as a pipe stage, `g |>
   Holds`, the store is a construction, and the candidate accepts the
   program and runs it to 8, where pin 682 refused it. A reader declared
   `with !E` of a function stored through either form is refused on both
   compilers, so the two forms refuse correct programs and let no wrong
   one through. The box, made exact before it is built: where a
   constructor is a value, or a construction leaves a function-typed
   position open with `??`, the value's type carries a cell of its own in
   place of the field's cell, gated and noted under the field's cell as
   `field_contribution` (src/infer.mn) does at a direct construction.
   Not yet known: where a constructor named as a value is instantiated;
   whether a partial's hole reaches `flows_learned`; what a constructor
   stored in a list or in a field carries further.
10. F3d. A list's record is trusted only where every store into it was
   recorded. In `apply_put_to_dests` (src/infer.mn) a store whose target
   is neither a named fresh list nor a parameter may have gone into any
   list whose handle has left the judgment's sight, and those lists'
   records are marked opaque through `mark_targets_opaque`. A call that
   ends in "wrote memory nothing names" (`ages_mutate_older`) marks its
   arguments opaque, as the three kept paths of `mutation_masked` already
   do. A closure that writes a part of its capture marks the capture's
   record in the frame that declared it (`closure_target_in_declarer`).
   The six arena programs of §7 answer 7, and F3c's 13 fixtures are run
   again. Not yet known: which lists "have left sight" can be named
   without a new record; whether any of the 13 stops passing; the
   candidate's unplaced count, which the verifier reads from the same
   column. Since P9 that count is held against the pin on the same source,
   so a landing that truthfully places less pays the difference on one
   dated line of tools/verify-baseline.txt (`unplaced_over_boot_max`),
   closed by the next commit.
   Built beside the chain from 2026-12-11: it shares no reads with it,
   and it is the one open fault here that came from a recent landing.
   Its first program, written again that day: inside an arena, `let
   fresh = make_list(1)`, `let get = () => fresh`, `list_set(get(), 0,
   old)` and `list_set(fresh[0], 0, [7, 8, 9])` over an older `old`,
   and `old[0][0]` read after the arena. `mentl check` passes and the
   run exits 0 where 7 is right; without the arena, or with the store
   written `list_set(fresh, 0, old)`, it runs to 7 (pin 687, wasmtime).
   First measurement: which of F3c's 13 fixtures fail under it, and the
   unplaced count before and after.
   Since §4㉝ (2026-12-12) this repair is not built: it extends the
   record K7 deletes. Its program and its twin are K7's tests.
11. R2. A handler declared inside a function body, or written
   anonymously at an install, is refused with one message that teaches
   the module-level form (§4㉙). Measured on pin 687: `fn under(run) = {
   handler asking { ask() => run(() => resume(1)) }`, then `ask() + 1 ~>
   asking }`, prints six errors, the first "expected `=>`, found `(`" and
   the last advising to "Declare a handler for Ask and install it with
   `~>`", which is what the author wrote; `ask() + 1 ~> handler { ask()
   => resume(1) }` stops the parser the same way. The lifted form,
   `handler asking(run) { ask() => run(() => resume(1)) }` with `~>
   asking(run)`, builds and runs to 4. The box: one refusal at the
   parse, naming the rule, which proposes the lifted declaration with
   the locals it captures as configuration parameters, chosen by the
   free-variable walk, for `mentl accept` to write; the three fallbacks
   `register_handler` (src/infer.mn) keeps for a handler never
   pre-registered are deleted; SYNTAX gains the sentence. A handler
   named as a value (`let h = asking(twice)`, then `~> h`, today
   "nothing handles Ask(e, e)") is refused with a message that says
   handler values are not built yet. It leaves alone nested functions,
   handler chains and configuration. Proved by a teach fixture and a
   proposal fixture, then `mentl test tests/teach tests/proposals`.
   Built beside the chain: it shares no reads with it.
12. P13. A false proof is a red fixture the day it is found. A fixture
   whose first line states the right verdict and which the pin fails is
   kept in the tree from the day it is found, the battery reports its
   verdict without stopping a landing, the board counts the red ones,
   and the count only falls. The programs of 2026-12-05 and 2026-12-07
   were kept only in build containers, and the direction's were kept in
   its own sandbox; this keeps them where every landing judges them.
   Built beside the chain. Not yet known: how a battery's contract names
   a red fixture, by a first-line form or by its directory.
13. P10. A battery judges its library once. Every landing runs the
   batteries, which is why this box stands here: R1a's landing pass of
   2026-12-05, on Morgan's machine, spent 396 seconds on tests/micros,
   231 on tests/frontier, 148 on tests/crown, 55 on tests/frontier/arena,
   51 on tests/proposals, 45 on tests/teach, 41 on tests/syntax and 202
   on the format check. P11 (pin 684) took the format check of src, lib
   and examples from 92.92 to 4.90 seconds in the build container, with
   no saved stamp. Measured again on 2026-12-07 on pin 683, in the
   build container, by three agents; the one that timed had the machine
   to itself:
   - Every fixture does the library's work again. `mentl check` of `fn
     main() = 7` takes 0.23 to 0.26 seconds, as long as a cold `mentl
     compile`, where `mentl help` takes 0.06 to 0.07. The program links
     six modules and 2,610 lines (`mentl query FILE cost`). Guest
     profiles taken every millisecond put about 93% of the work above the
     engine's start in the library: finding its modules (3%), parsing
     them (7%), judging its functions (40%), each function group in a
     fork of its own whose set-up, merge and close take another 18%, the
     verifier asking its open obligations again (9%), and the rest of the
     judgment's own work (12%). A check then plans the program as a
     compile does, on purpose (`pipeline_check`, src/pipeline.mn; 6%),
     and never reads the warm image a compile keeps
     (`driver_compile_entry`, src/driver.mn, is its only reader).
     `mentl test` takes 0.18 seconds per one-line fixture above the
     engine's start, the same work: each fixture's arena frees the
     judged library, 3.97 MB, which the next fixture builds again, and
     each prints the library's 74 open obligations again. `mentl test
     tests/syntax` takes 3.84 seconds for its 21 fixtures. `cost` has no
     form that counts one module, so the library's share of the nodes
     was measured by difference, a verb gap this box closes.
   - The image route. The warm image is the whole memory below the heap
     line and every mutable global, taken once the link is judged and
     before lowering (`driver_warm_persist`; 6.8 MB for `fn main() =
     7`). Restoring it costs about 2.5 ms of guest time, where judging
     the library costs about 180 ms, and the restored graph is the
     outermost one, so its edit route (`edit_judged`, src/driver.mn)
     mints a module the image never held and judges only what changed: a
     new sibling module was judged as 3 declarations in 2 modules, and
     two tests/syntax fixtures, each in a process of its own, took 124
     to 183 ms against 241 to 325 ms cold. Serving a battery this way
     needs an entry that survives the restore, which zeroes the caller's
     heap (`$image_restore`); an image keyed by the build and the
     handler world alone; a battery compile that installs no fresh
     `compile_context`; the restore in place of each member's arena; a
     way to keep the handler state the restore would bring back from
     another run, for the witness, propose, teach and transcript steps;
     the diagnostics scope set again; no write-back; and a read of the
     6.8 MB file for every member.
   - The fork route. `fork_seed` (src/infer.mn) copies nothing: a probe
     compiler made 10,000 empty forks over the judged library, about 36
     microseconds each, and kept 256 bytes of heap across all of them.
     Since P10a (pin 687) a fork may mint a module node: the modules by
     path are a list each instance continues from its seed, and the tail
     facts by function name, the other table written in place, are gone.
     What a fork still lacks: the intern table, which a fork reads
     through `intern_view` and cannot add to; the link walk
     (`driver_judge_link`), which mints every module of the link again;
     and `fork_seed` itself, which reads `infer_ctx` and `store_ages`,
     installed only inside a judgment. The fork's other handlers already
     serve a fixture: `diag_branch` keeps a fork's reports and answers
     the bank's reads, and `no_state_walked` holds no state.
   The design, which Morgan sees before it is built, is the fork route.
   The battery judges the library once, in the outermost instance. Each
   member then forks over that version, mints its own module and any
   library module it imports that the library did not hold, judges only
   those statements (`infer_program_once` over them, as `edit_round`
   does at the root), lowers and plans inside the fork with
   `emit_context` installed there, reads its verdict and its reports
   from the fork, and drops it. Why this route: the fork is the kernel's
   own way to try a program over a version and keep or drop it, and a
   battery tries one program per fixture over one library as the
   proposer tries one candidate per fork (§4⑧); a fork costs
   microseconds where a restore reads and copies 6.8
   MB; nothing leaves the process; and each fix makes the fork follow its
   own rule, that every fact lives in the version and is read through
   `below`, which the intern table breaks today. The image route keeps
   serving `compile` from one process to the next. Two boxes, each
   complete:
   - P10b. A fork interns a new word over the table below, as the env's
     view extends the env (src/env.mn). A probe compiler that parsed a
     word the table lacked inside a fork ran 453.5 seconds and stopped at
     "memory is exhausted" (4.38 GB), where `intern_view` means to refuse
     with a message. With every word already interned the same parse
     answered, though that run took 2.31 seconds and 203 MB against 0.63
     seconds and 52 MB for a fork that only minted, which was not traced.
     No verb a person runs reaches this today (measured 2026-12-11 on pin
     687). `mentl rename FILE:1:4 zqxwvbrandnewname` renames a function
     to a word no program used and answers "2 name(s) written in 1
     file(s)", since the new name is interned where the person typed it;
     the written-back question writes only `??`; and the proposal gate
     compiles in a chain of its own (`gated_compile`, src/pipeline.mn).
     So P10b changes nothing a person sees until P10c parses a fixture
     inside a fork, and it is P10c's groundwork, with P10c's first
     member whose text holds a word the library lacks as its failing
     test. The design it needs: the view keeps the words it mints after
     the table's count, as the env's view keeps its own entries;
     `intern_table_view` answers the table together with those words, so
     a fork inside a fork reads both; and a kept fork's words are
     interned again below in the order minted (`branch_join`), so each
     keeps its handle, since nothing below interns while the fork runs.
     Not yet known: why the probe ran out of memory where `intern_view`
     calls `fail`.
   - P10c. The battery route above, with the link walk keeping each held
     module node whose text is unchanged and minting only new paths, as
     `edit_judged` does, and each member's fork seeded from the root
     seeds (`ctx_root`, `ages_root`). What a person sees: each battery of
     the landing pass takes a fraction of its time, and prints the
     library's open obligations once. Measured by `mentl test
     tests/syntax` against its 3.84 seconds today.
   Not yet known: whether the settles at the end of `infer_program_once`
   (`reask_settle`, `flow_settle`, `root_settle`) decide the library's
   open obligations again for every fixture; what lowering and planning
   cost a fixture, since each lowers what its `main` reaches; what
   installing `emit_context`'s nine handlers costs; whether any battery
   contract quotes a node number, since a fork numbers a fixture's nodes
   after the library's; how a fixture that declares a library name, such
   as `fn len`, is refused inside a fork, since on the warm route the
   same refusal names the wrong module (§7); whether the index of
   emitted functions, which a read grows in place (`graph_emitfn_at`,
   src/graph.mn), ever covers an entry in the version a member forks
   from, since a member's read would then write the table below it; how
   the witness, propose,
   teach and transcript steps run inside a fork; and the battery's
   diagnostics scope, which every fork would set in the one instance
   outside it.
14. K1b, a test of K4 and K7 and no box. The label check places an arm's parameter at what each perform
   hands it. Four programs that `mentl check` accepts with no message
   about the label, each with §7's five shared lines, and each run hands
   `exec` the untrusted string (exit 8, on pins 682 and 683, 2026-12-07).
   In the first, `echo(xs) => resume(xs)` answers the list a perform
   hands it, `main` takes `let a = echo(cmds)`, stores `list_set(a, 0,
   read_cmd())` and calls `exec(cmds[0])`. The second passes the list
   through a handler's state, `put(xs) => resume() with kept = xs` and
   `got() => resume(kept)`, with `put(cmds)` and then `let a = got()`. In
   the third and fourth an arm stores into the list it is handed,
   `put_in(xs, v) => { let _ = list_set(xs, 0, v) resume() }`, with
   `put_in(cmds, read_cmd())` and then `exec(cmds[0])`, the handler
   installed around the call in one and around the whole body in the
   other. Measured with probe lines in src/verify.mn on 2026-12-07: the
   label check (`flow_settle`) reads `cmds[0]` through `part_flow` and
   then `stores_flow`, which keeps a store only when `store_meets` finds
   a node the store's roots share with the read's. The read's roots are
   the list literal `["ls"]`. The store's target is an operation's
   answer, which `root_of_stop`'s perform arm places at the install, or
   an arm's parameter, which `stops_of_binder` (src/graph.mn) gives as a
   configuration stop and `root_of_stop` places at the parameter itself.
   Neither is the list the perform handed the arm, so the store is
   dropped and the claim is decided as proven. The first form of this
   box, built on 2026-12-06, changed only the perform and state arms. By
   the probe's reading, which explains that attempt and did not rebuild
   it, the store's roots then move from the install to the parameter,
   which still meets nothing. So the box: an arm's parameter, read as memory, is what
   every perform hands it at its position, as `handler_param_flow`
   (src/verify.mn) already reads it as a value, and the perform and state
   arms read what the serving arm resumes with and what the state was
   given. Each program has a sound twin that must stay accepted:
   `echo(_) => resume(["pwd"])`, and `put(_) => resume()` with the state
   keeping `["pwd"]`, where the store stays local and each run answers 2.
   Not yet known: whether `param_roots` can carry an arm's parameter
   while the walk is not linked, as it is not during the settle
   (`walk_linked`); what the count of values the verifier cannot place
   and the unproven trap places do; how the box meets K4a's charge, which
   reads the same writes of an arm for `!Mutate`.
   Measured again before it is built, now that F9h has landed (pin 690),
   as are K1d, K1e and K1f: some of the label leaks travel through the
   carrier F9h closed.
   Since §4㉝ (2026-12-12) this box is K7's: where an arm's parameter and
   a perform's answer live is a place the install's relation gives. Its
   four programs and their twins are K7's tests.
15. K1d, a test of K7 and no box. The label check reads a handler state's initializer. Two
   programs build with no message and run to 8 (pins 682 and 683,
   2026-12-07): `handler held(src: String) with kept = src { ask() =>
   resume(kept) }` with `exec(ask()) ~> held(read_cmd())`, and `handler
   held with kept = read_cmd()` with `exec(ask()) ~> held`. The state's
   binder is the node of its own initializer
   (`bind_handler_state_name`, src/infer.mn), listed first among the
   state's writes. `binder_flow` (src/verify.mn) marks the binder as met
   before it reads the writes, so it finds the initializer already met
   and reads nothing from it. Not yet known: whether the binder can be a
   node of its own, apart from its initializer; whether reading `src`
   then reaches `read_cmd()` at the install through `config_flow`, which
   is expected and not measured.
16. K1e, a test of K7 and no box. The label check follows a nested pattern to the value it takes
   apart. Two programs build with no message and run to 8 (pins 682 and
   683, 2026-12-07): `match (("ls", read_cmd()), "x") { ((_, c), _) =>
   exec(c) }`, and `let ((a, b), d) = (("ls", read_cmd()), "x")` with
   `exec(b)`. The binder's whole is the inner pattern `(_, c)`, and
   `part_flow_at` (src/verify.mn) does not follow a pattern to its whole,
   so `built_flow` finds no construction and the value walk's pattern arm
   answers nothing. The memory walk and the value walk's `path_read` both
   follow that edge (`PartFact`) to the inner tuple. Not yet known:
   whether `part_flow_at` can read the whole through the edge the memory
   walk follows; what else reads `part_flow_at`.
17. K1f, a test of the label check's form (§4⑥) and no box. The label check reads what decides whether a store runs. One
   program builds with no message (pins 682 and 683, 2026-12-07): `if
   read_cmd() == "rm -rf /" { list_set(cmds, 0, "rm") } else { cmds }`
   and then `exec(cmds[0])`, whose run answers 2, the length of the
   constant the untrusted string chose. The store meets the read
   (`store_meets`), but `write_atoms` (src/verify.mn) reads only what the
   store writes, here constants. A `let`'s value takes an `if`'s
   condition into its walk (`expr_flow`), and calls and installs take
   what decides them through `reach_flow`, but nothing does so for a
   store `flow_stores` gathers. Not yet known: the two other implicit
   flows of §7, a state set under such a branch and an arm that resumes
   only when its configuration or state equals the untrusted string,
   which the box measures first.
   The tenth program of the measurement, a sink an arm applies,
   `apply_to(f, c) => resume(f(c))` with `apply_to(exec, read_cmd()) ~>
   direct`, is reported as a pending claim since pin 682 and still
   builds. It waits for T1c, after which a program that holds a pending
   claim does not build.
18. F9c. A function value that meets another at a branch join keeps the
   row each branch brings. Measured on 2026-12-07 on pin 681: `fn pick(f,
   b) = if b { f } else { () => 1 }` closes the row of `pick`'s parameter
   to the pure function's empty row, so `pick(() => op(), true)` under a
   handler of `E` was refused with "the declaration says `with E`, and the
   code here uses Pure", and on pins 682 and 683 with "the declaration
   says `with Pure`, and the code here uses E". The same join over a
   function taken out of a field binds the field's cell for the whole
   program: `match h { Holds(f) => if b { f } else { () => 1 } }` refuses
   a later `Holds(() => op())` with the same text on both pins, since the
   close F9b built holds every function stored in a field to a row that
   another route bound (`contribution_capped`). Not yet known: whether the pure function's row is
   closed at its own exit or by the join; which unify the join runs;
   whether a join can take the union of its branches' rows, as
   `learn_flow_rows` takes the union of a call's positions.
19. K2c. A type's face holds each function field's row, and a session
   judges again what reads that row when it moves. Measured on
   2026-12-07 on pin 682, before F9b: a session re-judges only the
   declarations an edit reads again, so a construction the edit moved
   meets the field's row as the first judgment left it, and the session
   refuses an edit that `mentl check` of the same text accepts. Since
   F9b (pin 683) the cell holds the union the close bound, so the session
   refuses any edit that stores a function whose row holds an effect the
   union lacks: on F9b's candidate the edit above, which makes `make_a`
   store `() => fop()`, is refused with the same text. Two facts the box stands on are carried today: a session's
   cone (`cone_of`, src/driver.mn) is its seeds and every statement
   holding a reference into one of them, so a type declaration as a seed
   brings every construction and every pattern that names its
   constructors; and `edit_round` already judges a second round when a
   replaced handler grades an operation differently (`served_moved`,
   src/infer.mn). The box, made exact before it is built: a construction
   whose field cell an earlier judgment bound is a contribution, as
   `field_contribution` (src/infer.mn) makes one, and at the end of the round a contribution whose row holds
   an effect the cell's row lacks makes the type declaration the seed of
   a round of its own, in which the type registers again with fresh cells
   and every construction and reader is judged again. Not yet known: how
   to tell a bind an earlier judgment made from one this round made;
   whether a refusal made in the first round is withdrawn when the second
   round judges its statement again; what the second round costs over
   `VerbSpec`'s 29 constructions.
20. P8a, the protocol part of the P8 box below: the versions the gate
   serves, `server/discover`, and the fields the 2026-07-28 revision
   requires of every result. P8b, the two projections, follows once the
   compact form of each tool's answer is written into the box.
21. P7. The board holds the five operators. Two census shapes join
   `CsIterationCostume` in src/query.mn, which counts only a walk that
   threads an index: a let-chain, and a function that recurses on a list
   pattern's rest where a stage says the same. Each gets a ceiling in
   src/board.mn at its measured count. `mentl verify` enforces a ceiling
   inside the landing pass and in the commit hook, so it binds any author,
   and nothing is added under `tools/`, which the commit gate does not let
   grow (`mentl land` is tools/state.sh). The same landing closes two verb
   gaps logged on 2026-12-05: `mentl check -` reads a program from
   standard input, and a `trap-causes` facet beside `unplaced-causes`
   tallies unproven trap places by the library line they end at. Not yet
   known: the test that tells a restated stage from a recursion no stage
   expresses, and its count; what pays for the code on the board. P7's
   older wording asks the pass to print the places that moved against the
   pin. That needs the pin's reading of the committed source, so a verb
   that reads a second source tree or a line swapped inside
   tools/state.sh, and it joins this landing only in a form that adds
   nothing under `tools/`.
22. R1c. The walks written by hand to keep the board's counts down become
   stages again, now that R1a states the library walk's position (pin
   683): `pt_keys_below`, `pt_leaves`, `smap_retain`, `link_held`,
   `put_parents`, `distinct_handles`, `product_filled`, `handed_at`,
   and the path-proof, binder-bound and store-contents
   helpers the board's comments of 2026-11-27 to 2026-12-05 name. Every
   stage can come back since F11c (pin 699), since none of them can trap.
   One box per module group, each receipt
   carrying the module's census on the pin beside the candidate's.
23. K4a, a test of K4 and no box. A perform is charged with what the answering arm writes. The
    judgment already reads the answering arm's resume values
    (`answered_targets`), by the install where one stands in the function
    and by every provider of the operation where none does. This reads the
    arm's writes into what it is handed by the same two routes. §7's seven
    programs are written again in its box, and the label check reads the
    same charge, so §7's two programs whose arm stores the untrusted
    string into the list its operation is handed are its failing tests
    too. Not yet known: whether such a
    charge is the compensation the 2026-11-20 note says K4 would delete.
    If it is, this landing is K4 and moves behind K1c.
24. K2a, the face's contract part, then 25. T1b, both as described below.
    The range program of §7 is T1b's failing test.
26. K1c. One reader says where a value's memory can be. One walk finds
    where a value's memory can come from (`stops_of`, src/graph.mn, 14
    kinds of stop). Two readers interpret it: `root_of_stop` in
    src/verify.mn, which the label check and the unplaced count ask, and
    `target_of_stop` in src/infer.mn, which `!Mutate`, the store barrier
    and arena roots ask. F3d and K1b close two disagreements between
    them. This landing makes them one reading, of which each question is a
    projection. It first gives the answers both give on the wheel, the
    batteries and the programs of §7, with each difference read, and then
    one reader is deleted. The two modules hold 10,285 of the 30,014
    values the board counts as unplaced, and 543 of its 1,316 roster arms
    (pin `40d32798f19e`). This entry is a direction. Not yet known:
    whether the verifier's answer can be a projection of the judgment's,
    which is taken against a scope and one of three views the verifier
    does not have; what the merge costs the self-compile's memory; how a
    call keeps its own answer apart from other calls of the same
    function. Its box is the design, written after F3d, K1b, T2 and K4a,
    and Morgan sees it before it is built.
    Since §4㉝ (2026-12-12) this direction is K7: the judgment writes the
    place, so the two readers leave instead of becoming one.
27. K2b. One flow summary per declaration replaces the store claim's 12
    fields and the label walk's summary: where each parameter, capture
    and state field can go. A stage's summary is read with its function
    argument's at each call, so `fold`, `flat_map` and `find` stop
    answering `older`, which §11.8 names as what stands between a fork
    and a second thread. Written with K1c's box.
    Since §4㉞ (2026-12-16) this is the scheme itself: a function's type
    carries the extents of its parameters and its answer, and a stage
    instantiates its function argument's as it does any type (K7).
28. M2, MENTL_MEMORY.md's landing: a store's row fact names the extents
    its target may belong to. Its check is MENTL_MEMORY's: the
    self-compile's journal count falls and the line peak does not rise.
    The compiler's module journals 231 of its 2,870 list stores (pin
    `40d32798f19e`). Written with K1c's box.
    Since §4㉝ (2026-12-12) its first half is K7, and its second, the
    barrier reading the row, follows K7.
29. T1c, with R1b and the library's guards as claims. R1b: each library
    walk that carries its list's length as a separate number reads the
    length itself and states its position, as R1a's five do, measured by
    the library's 74 open reads. Five guards in lib/lists.mn call `trap`:
    `make_list`'s size (1,411 of the trap places R1a's first build left,
    on 2026-12-05), `list_index`'s (201), `store_strided`'s (143),
    `list_set`'s (54) and `slice`'s (53). Each becomes a claim on its parameter, proven at the
    call. This is sound only after T1b, since before it a caller that left
    the claim open would run unchecked. T5 (pin 681) left one hand-off
    open that the trap in every list store hides today: a function with a
    precondition stored into a list that also has a writer out of sight.
    When `list_set`'s guard becomes a claim, that program is this
    landing's failing test. So are §7's fourteen label programs that are
    left pending today, since T1c makes an undecided stated claim refuse
    the build. Not yet known: how many callers do not prove the claim
    today.
30. The wheel in its own idiom: after T1c the stages that keep a buffer
    come back, and §4⑩ and §4⑪ are built (R1's other parts, below).
31. P8b, then L1c and L1d, from their box below.
32. R3. `main` is decided whole. Since P12 the board counts, among the
    fixtures the judgment accepts, 97 whose `main` takes a parameter of a
    type nothing decides and 8 whose result is a variable nothing decides
    (src/board.mn, `battery_root_bounds`); course lesson 12's `main(ref
    argv: [a])` is one of the first. The host hands `main` its arguments
    as a list of strings, and nothing in the judgment says so. A result
    nothing decides is a hole's (tests/micros/mn-refuse-hole.mn), a
    spawned task's (tests/frontier/mn-spawn-module-buffer.mn) or a
    parameter's (tests/micros/mn-payload4.mn, `main(q: a) -> b`). The box,
    to be made exact: `main`'s parameter is decided as the host's
    `[String]` where the root is settled (`root_settle`, src/infer.mn), so
    a fixture that reads it as anything else is refused, naming the read;
    and a root whose result is still a variable is refused or decided, by
    the rule Morgan chooses among the direction's proposal (one root rule
    for a variable, a pending claim and a hole) and its alternatives. Both
    counts fall to 0 and their lines retire. First measurement: how many
    of the 97 read their parameter as something other than strings, on a
    candidate that decides it. Not yet known: whether a `main` that never
    returns keeps a free result, which is the same question of meaning.

Then the keystone (K3) and the rest of stages 6 and 7 as written above.

The landings are described once below, by letter. A letter names a landing
in this list alone. T3, L1c with L1d, and P8 are written out as boxes
after the three checks that failed at random.

The P landings make the pass truthful, then fast. A cold
pass took 12 to 16 minutes on 2026-11-11, read from file times, since no
stage prints its own. The six batteries took 3.4 minutes, compiling their
1,277 fixtures one after another in one process. The frontier gate's 370
legs took 110 seconds in one serial loop, and run twice at a pin. A
wall-time breach cost 55 seconds, in 2 of 8 passes. Any edit, even to one
fixture, discards every kept result. The targets are a cold pass under 6
minutes on four cores, a re-run after a fixture or document edit under 1
minute, and no expectation kept by hand.

- P2. Cost is counted, never timed ("Three checks that failed at random",
  below). An instrumented build counts the calls the compiler makes while
  it compiles itself, by the route the arena's counters take, and the
  march compares the candidate's count with the pin's. The same counts
  kept per function are the profiler, so the two profiling scripts leave
  `tools/`.
- P3. What a command prints is a fixture's contract, replayed by `mentl
  test`. The legs of `tools/frontier-gate.sh` move into such fixtures in
  batches, each batch proven by running the old leg and the new contract
  on one compiler, until the script is empty (§11.9). The legs run in one
  serial loop, which took 361 seconds on Morgan's machine on 2026-11-12,
  more than any battery but the micros, and 337 seconds in the landing
  pass of 2026-11-15. On that day the gate held 370 legs, and 144 of its
  lines piped captured text into `grep -q`.

  The contract is a transcript: a file `<name>.transcript` beside the
  fixtures, holding each command as a person types it at the repository's
  root (`$ mentl tests/frontier/caret-facets/walk.mn:15:16`), each
  followed by what it printed. The quote cannot stand in the fixture's
  own comments, because every comment is graph content: `mentl doc`, the
  caret's lede and `check`'s backtick gate would read the quote as part
  of the program it describes. `mentl test` runs each command inside
  itself, through `verb_answer`, under a handler that keeps what the verb
  printed, and compares. `mentl test --write` writes each answer under its
  command, so no expectation is kept by hand. A document's quoted command
  (P4) has the same form, so P4 replays it with the same reader.

  P3 lands in parts. P3a, built 2026-11-15, lets a caller keep a verb's
  text: `main` is `verb_answer` under the process's two writers, no verb
  runner installs its own stdout console, the wheel's src/ writes text
  only through `print` and `said`, and `fail_said` answers exit 1. P3b,
  built the same day, made a transcript a battery member: `mentl test`
  replays its commands through `verb_answer` and `mentl test --write`
  writes their answers, and the battery's seven forms of an answer written
  by hand became 35 transcripts, whose steps' deletion paid for its code.
  A transcript refuses each verb that reads stdin or emits a module, with
  that verb's reason. P3c, built the same day, moved the frontier gate's
  first batch: the 56 legs that read a verb's text on one fixture became
  17 transcripts in tests/frontier. P3d, built 2026-11-16, installed the
  filesystem once, at `main`, where 39 routes had each installed their
  own, and a replayed command runs over `files_kept ~> memory_files`
  (lib/fs.mn), the in-memory filesystem the rename verb also judges its
  rewritten program over: what a command writes is shown in its answer
  under `[wrote PATH]` and read by the commands after it, and the
  repository is never written. So `fmt`, `tighten`, `accept`, `rename`
  and `new` run in a transcript; 20 legs became three transcripts, and the
  battery's rename contract became the transcripts of its 11 fixtures. The
  gate fell to 295 legs, 3,142 lines and 36 lines that pipe into `grep
  -q`. A project folder needs nothing more: its imports resolve from the
  repository's root. P3e, built the same day, made the process's input
  the `Stdin` effect (lib/io.mn), which `main` installs as `wasi_stdin`
  as it installs `stdout_console` for output, since a handler of `WASI`
  is never consulted (§11.12). A transcript gives a command its input as
  lines after `< `, and the answer shows each line where the command read
  it, so the edit session, its person's `y` and the file its accept
  writes are a contract (tests/frontier/edit.transcript). The five verb
  runners that installed their own stderr writer say what they say
  through their caller's, and the edit session names its position as
  `module:line:col`. 31 legs left the gate, which fell to 264 legs, 2,789
  lines and 24 lines that pipe into `grep -q`. P3f, built 2026-11-17, gave
  `session` and `mcp` the path of the project they serve, where both
  linked whatever `main` names where they run, the compiler itself at the
  repository's root: their reads, the mcp `at` tool and the living check
  follow the entry the link holds, and a name that resolves to no file is
  refused. A transcript says a file that changes between two of a
  command's reads as a block among the `<` lines, `[changed PATH]` and the
  file's new text after `> `, which `mentl test` lays in the transcript's
  memory when the command's next read reaches it. The given stays the
  transcript's own text, read by slices, since a form that parsed it into
  records left 77 values the memory walk cannot place. Inside a
  transcript, the session's cost line counts what the transcript keeps of
  an answer, so it reads more than at a terminal. Six legs left the gate
  for tests/frontier/session.transcript and mcp.transcript; it fell to 258
  legs, 2,614 lines and 19 lines that pipe into `grep -q`. P3g, built
  the same day, gave the capability an op that writes to a stream,
  `fs_stream`, and made the handle `fs_create` answers a `FileStream`
  that carries the file's path, so a module a compile writes goes through
  the capability: the host writes it to the file, a transcript keeps it in
  memory, and no raw host write takes the handle. A transcript never reads
  a hidden path, one with a part whose name starts with a dot, from the
  host, so a refusal that names an earlier build names only one the
  transcript's own commands made. Six legs left the gate for three
  sessions in tests/frontier/mcp.transcript; it fell to 252 legs, 2,508
  lines and 16 lines that pipe into `grep -q`. P3h, built the same day,
  made the gate's programs battery members. Each of the 47 it compiled and
  ran for its exit, 33 in tests/frontier/arena and 14 in nine crucible
  directories, states its contract on its first line and imports what it
  uses, so it builds as written, and each directory is a battery that
  `mentl land` judges on the candidate and on the new boot, as it now
  judges every battery. 25 verdicts that re-ran the frontier battery's
  own contracts left as well, and what three of them asserted beyond an
  exit stands in tests/frontier/check.transcript. With them went every
  shadow the compile legs compared against but the persist legs', each of
  which normalized to one line and saw a program's errors alone (the
  persist legs' does the same). The gate fell to 84 verdicts,
  1,485 lines and 16 lines that pipe into `grep -q`, and from 218 s to
  142 s on the boot. P3i, built the same day, made each fact the gate
  read off a command's answer on a committed program that command in a
  transcript: the caret on a declaration's name, the order of `type of`,
  two compiles' open claims, `why`, the LSP query, lesson 7's accept, three
  env queries, and the 23 information-flow programs, whose second-line
  contract became tests/micros/flow.transcript. The one leg declared red,
  `why`'s answer without a file, became that answer in a transcript, and
  the machinery that declared it left the gate, the march, the commit
  hook and the obey gate, so no leg is declared failing in advance. The
  gate fell to 71 verdicts, 1,216 lines and 10 lines that pipe into `grep
  -q`, and starts 59 fewer compiler processes. P3j, built 2026-11-18,
  runs each battery over a copy of its directory, `lib/` and `examples/`
  and nothing else, and keys its saved verdict by those three. Seven of
  the frontier battery's 25 transcripts read files its key did not name,
  so a comment changed in examples/hello/five.mn was answered green from
  the saved verdict while `mentl test` refused the lede transcript. The
  commands on other batteries' programs moved into those batteries, and
  the frontier gate's key names src/ and tools/install.sh, which its legs
  read. P3k, built the same day, moved three of the gate's checks of the
  compiler itself into the medium: the arena census, whose compile refused
  its program on the stdin route while the check passed on the arena line
  it printed, is the march's bound on the self-compile; extract_chase's
  row is tests/micros/mn-trap-call-is-in-the-row.mn, whose `main with
  !Trap` over a deliberate trap is refused; and the one renderer is
  tests/frontier/prelude-doc.transcript, what `mentl doc lib/prelude.mn`
  prints. The gate fell to 68 verdicts, 1,163 lines and 8 lines that pipe
  into `grep -q`. The prelude floor's check stays until F3: a question
  that carries it to the board, `cost PROGRAM`, judging the program on a
  chain of its own and listing every node it mints at its module and
  place, measured 11,925 nodes on a candidate (lib/strings 5,047,
  lib/prelude 3,163, lib/lists 2,233, the program's own module 1,075, of
  them 1,072 at no place in its text, lib/threading 229, lib/memory 177,
  the link 1) and added 9 values the memory walk cannot place, which the
  board refuses until F3 teaches the walk to place them. The relocation
  pins wait for the reach as one walk (K1) and the lowering as a column
  (K3). Each later batch brings
  what its legs need: a transcript that may run
  `mentl test`, for the teach battery's refusal; a form in which a
  transcript runs a program and shows what it printed, for the runs whose
  contract is a program's output or a program a verb wrote (the accepted
  fill, tighten's roster, fmt's renders, a spawned module's init); the
  same for two processes over one image; a user's project folder outside
  the repository, for the user link and the installed command; and a form
  for the legs that compare against an outside program, a warm image,
  which `files_kept` cannot keep yet (its `fs_write_image` answers
  false), the terminal's live line, or an LSP exchange, whose frames
  `serve` writes past the transcript's writers. Two of the four oracle
  checks pass without running where numpy is missing (§7).
- P4. A document's quoted output is re-run by a command that fails when
  the pin prints something else and rewrites the quote on request (§11.5).
- P5. The gates move to the newest stable engine (wasmtime 50.0.1 on
  2026-11-12, where exception handling and multiple memories are on by
  default), and the compiler compiles itself to the same bytes under a
  second engine (§4⑯). Measured first, on 2026-11-21: wasmtime 47
  (released 2026-07-20) removed wasi-threads, as the Bytecode Alliance's
  accepted RFC "Remove wasi-threads and wasi-common from Wasmtime" set out,
  and the newest stable release is 51.0.0 (2026-11-20). The gates run
  36.0.17 (tools/wasmtime-get.sh), a long-term-support release that keeps
  wasi-threads and is supported until 2027-08-20. Lesson 10 imports
  `wasi.thread-spawn` (`mentl compile examples/pulse/course/10-voices.mn`),
  and no engine release from 47 provides it. The program does not change
  for this (§4㉒): lesson 10 says its voices are independent with `><`,
  and `~> parallel_compose` asks for them to run side by side. P5's box
  makes the schedule read what the target offers. Where the engine offers
  threads, `parallel_compose` runs on them; where it offers none, it runs
  the branches in sequence, which gives the same answers since each branch
  owns its input, and the module and `mentl audit` say which ran. The
  gates move to the newest engine, and one leg stays on 36.0.17 until an
  engine ships the shared-everything-threads proposal, the RFC's named
  successor, so a real second thread stays measured. The page runs
  threads on its own workers, and a chip runs them on its cores (N).
- P7. `mentl land` prints the census of the five operators, index walks,
  let-chains and rosters for the modules a landing touched, against the
  pin's. A landing adds no index walk, let-chain or roster.

- T1. A stated claim is proven or the program does not build (§4⑮), in
  four steps. The first, the debt measured by kind, was taken on
  2026-11-13 on pin f106490d4d8a over the twelve lessons, both scores,
  the grid controller and the wheel. A probe compiler reported every call
  whose argument did not prove its callee's refinement, and each report
  was read against `mentl query FILE verification`, which lists what stays
  open after the settle. Of 123 distinct open claims, 69 are partial
  operations nobody claimed (a read, a cut, a division or a pattern; 57 of
  them in the wheel), 13 are stated refinements away from any call, and
  41 are stated refinements a call leaves open, with two more that are
  parts of a structured contract. The claims open at explicit calls of a
  partial primitive are counted apart (`census call-claims`, 652 in the
  wheel's link). Ten of the open calls are to a callee that leans on the
  claim. Two of those call `float_to_int`, a primitive whose check stays
  at the call: a scratch program that hands it 1000000000000.0 stops with
  "a precondition failed … the operand is outside the word". The other
  eight are in src/lexer.mn. There `lex_from`, `scan_string` and
  `triple_common_indent` read the source without a check, because a
  position's `ValidOffset` says it is at least 0, and the position handed
  in comes out of a scanner's answer, or a parameter, that states
  nothing. That is §11.1(b)'s false proof inside the compiler. Another 257
  calls hold their callee's claim only on a part nothing proves: a sum
  whose bound ignores the word wrapping, a callee's stated return, which
  the verifier reads as still owed, or a let's own claim. The callee leans
  on the claim in 73 of them. T1a states the lexer's positions where they
  are made (built 2026-11-15): of the twelve open position claims in
  src/lexer.mn, eleven proved at T1a and the twelfth closed with F8. T1b refuses a call that leaves open a
  claim its callee's body leans on, with the guard that settles it. A
  callee leans on a parameter's claim when a proof in its body stood on it:
  the proof says so as it runs, `guard_stood` (src/infer.mn) moves the
  row the proven claim guards into that parameter's guard, and
  `pay_guard` charges the guard at a call whose argument does not hold
  the claim, while the check the proof removed never runs. The refusal reads each claim's verdict after the settle,
  because a claim open where the judgment meets it can be proven later
  through what the program's calls hand it (a scratch program,
  2026-11-13); §11.10's verdict column holds that verdict at the claim's
  node, and K2's face lists a declaration's claims. Red first:
  tests/micros/mn-witness-proven-read-stops.mn is `at([4, 5], k - 3)`;
  it builds today and only its witness build stops.
  It becomes a fixture that must refuse, beside a guarded twin that must
  build and run. `keep_small(x + 1)`, where nothing leans on the claim,
  is refused with the 33 open calls of that kind once the verifier
  decides a Float range (§11.3), since 17 of them are `ReducibleAngle`
  claims, in the library, lesson 7 and the two scores. T1c: an undecided
  stated claim refuses the build, once the first step's count of such
  claims in `examples/`, `lib/` and the wheel is zero; R1 and §11.3 bring
  it there, most claims first. T1d: a predicate the verifier cannot decide
  is refused where its type is declared. A new
  bound on the board holds the checks the compiler emits on a claim's
  behalf at their measured count, so the commit hook refuses a landing
  that adds one.
- T2. An effect no longer slips past a negation through a recursive group
  (§11.1(a)).
- T3. Every battery runs each `// expect` fixture both ways (written out below).
- T4. An extent can end early. A handler answers the operation that a
  guard's other arm performs, or a `Trap` its row admits; the extent's
  memory is reclaimed, its stores into older memory are undone, and the
  program goes on, by the engine's exception handling (§11.12).
- M5, M6, M8. MENTL_MEMORY.md's landings: two memories, exits per extent
  with closures carrying their type, and a value allocated where it will
  live.

  M5 was measured on 2026-12-12 on pin 690, and its box is not ready.
  The hosts are ready. The pinned engine, wasmtime 36.0.17, runs a
  module that imports a shared memory and defines a second one under
  wasi-threads, and each spawned instance gets a second memory of its
  own. In a probe the spawned instance wrote 40 into its own memory and
  published 42 through the shared one, while the parent's memory kept
  the 1 it had written, and the run exited 43. Chromium 158 and node 22
  validate and run a module with two memories. Safari has not shipped
  multiple memories in a stable release (caniuse lists them unsupported
  through Safari 26.5), and the page gets no one-memory form for it
  (§4⑯). Today a spawning module imports one shared memory.
  Each instance takes its heap from it in chunks of 64 KB, through a
  frontier cell at address 64 that every instance updates
  (`$seg_refill` and `$seg_extend`, written by `src/backends/wasm.mn`
  lines 5415 to 5422). A spawned instance reads its task record, its
  closure, its input and the install chain where the parent allocated
  them: `mentl compile` of tests/frontier/mn-real-spawn.mn, with `import
  threading` added as the thread gate adds it, shows each.

  The facts it would read are not carried. SYNTAX's `><` section lets a
  spawned branch read memory older than itself: its input, what its
  closure captured, the records of the handlers installed at the
  fanout's frame, and the module values the root built. Under
  wasi-threads one instance cannot read another's own memory. So in a
  module with two memories, each such read must either name the shared
  memory at the load or move the value into the branch's memory when the
  branch starts. Naming the memory at each load needs the memory walk to
  place what the load reads. `mentl verify` counts 30,336 values in the
  compiler's source that the walk cannot place, and `mentl query
  examples/pulse/course/10-voices.mn "census unplaced"` counts 253 in
  lesson 10's link, among them the results of its own fanout at line 65.
  Moving a value into a branch needs its type, and a closure's captures
  have no type the move can follow: `mentl doc lib/arena.mn` says an
  arena's exit keeps the whole region of a function or a continuation,
  since it never moves a value whose type it does not know. Giving a
  closure its type is M6. Copying cannot serve the compiler's own forks
  (§11.8): each reads the graph built before it, which holds 172,238,872
  bytes when the judgment ends (the heap line `mentl verify` prints). So
  M5 waits for M6, and for the memory walk to place the values a spawned
  branch reads, which F3 and M8 build toward. Stage 6 of the order of
  2026-11-13 already puts M5 after both. No measurement shows what M5
  buys today: `bash tools/thread-gate.sh` reads that the compiler starts
  no thread, and lesson 10 is the only lesson that installs
  `parallel_compose` (`mentl query examples/pulse/course "refs of
  parallel_compose"`).

  MENTL_MEMORY.md's text for M5 puts the root's heap in a memory of its
  own as well. Then a spawned branch could not read two things SYNTAX
  lets it read, because both live in the root's heap: the input a `<|`
  lends it, and a module buffer the root updated in place. MENTL_MEMORY.md
  also says where each value lives: `><` shares nothing, `<|` copies
  nothing, and an allocation stays in the nearest extent that owns it.
  Read together, they decide the box once its reads are carried. A value
  lives in the shared memory exactly when a spawned branch borrows it,
  and every other value lives in the memory of the instance that
  allocated it. What `><` hands a branch moves into the branch's memory
  when the branch starts, and the branch's result moves out at the join,
  each by its type, as an arena's exit moves its survivors. A load reads
  the memory that its address's extent names. Deciding which values a
  branch borrows is the placement M8 builds, and an address that names
  its extent is the handle M7 makes.
- R1. A pipeline over a list passes `!Alloc` and `!Trap`; a default arm
  answers the empty value; the five operators share one level; a pair
  fills a two-parameter stage (§4⑩, §4⑪, §11.13).
- R2 is divided by what each part reads: a module is a scope (F5), every
  declaration publishes one face (K2, then K5), and an edit judges again
  only what it changed (O1) (§11.3, §11.4, §11.6).
- R3. The clock, randomness and sleep are real, then the component
  target, where a program's row is its import list and the network is
  real (§11.11, §11.14).
- C1. `mentl audit` writes a receipt: each claim, its verdict, how anyone
  can check it again, the hashes and the commands. It travels inside the
  binary.
- C2. A module imported with a negation may be emitted as a component of
  its own, so the engine enforces the negation (§4⑯).
- L1. Search by type: one index of what each declaration takes and gives,
  read by a query, by the hole and by the refusal of a name that resolves
  nowhere. A proposal is a whole expression and never a wrong fill (Box
  2).
- L2. A refusal offers the fix the compiler has already proven (§11.5).
- L3. `teach` ranks its steps, an undecided claim is refused in the
  developer's words with the edit that settles it, and every verb answers
  narrowly (§11.5).
- O1 to O4. The exploration of §4⑰ at scale, each on the one before. O1:
  an edit costs what it changes, which stands on the face (K2, K5) and on
  the reach's edit cone (K1). O2: every position of
  a program is explored, nearest the caret first, and each proposal says
  what it unlocks. O3: forks run on every core (§11.8). O4: a resident
  session streams its answers as they are proven (§11.6).
- The keystone (§11.2) comes in two parts: lowering as a column (K3), and
  later the evaluator as a second reading of every program, with deep
  recursion moved to the heap (stage 6).
- N0 to N4. The Daisy Seed (§4⑱). The chip's code is the native
  projection: a handler over the lowering column beside the WAT emit
  (§4⑧, §11.9, docs/NATIVE.md). It is built after the keystone above, and
  after the memory landings MENTL_MEMORY.md orders before its own native
  projection: two memories (M5), exits per extent (M6), a value allocated
  where it will live (M8), and layout and placement read from the program
  (M9), which put each extent in the chip memory its clock needs. N0: the
  native projection writes the Thumb-2 instructions of one chip, chosen by
  a handler, and every battery's run fixtures answer their contracts under
  an ARM emulator as they do under the engine.

  A translator from the emitted WebAssembly to Thumb-2 was built first,
  on 2026-11-12, and removed on 2026-11-13. It took whole numbers, locals,
  control flow and calls, and 21 modules written by hand for it each
  answered the same under the engine and, translated, under the emulator.
  Morgan asked whether the work stood on something the plan replaces, and
  it did. WebAssembly keeps an instruction and drops the proof. The
  division in tests/micros/mn-call-reads-the-callee.mn, `100 / five()`,
  is proven total, so the compiler writes a bare `i32.div_s` for it, and
  WebAssembly defines that instruction to trap; the translator therefore
  tested for zero and for the least number divided by -1 before every
  division, proven or not. Its next step would have tested every load and
  store against the memory's size: lesson 1's module (`mentl compile
  examples/pulse/course/01-tone.mn`, pin 39f3181a46eb) holds 141 loads,
  109 stores and 8 calls through the table, each a check made when the
  program runs where the compiler holds the fact or is to hold it
  (MENTL_MEMORY.md's law). And a store to a chip register, such as
  0x58024400, is in WebAssembly a store that far into the module's own
  memory, so "an address is the chip's own address" (§4⑱) cannot hold
  through a translator. The translator came first only to reach the board
  before the keystone, and what arrives sooner does not choose a route.

  What stays in `native/`, a battery of the landing pass: the Thumb-2
  encoders (`native/thumb.mn`), each field of each instruction a refined
  parameter, so `mentl check` proves it fits; `native/encodes-thumb.mn`,
  which holds a program `qemu-arm -cpu cortex-m7` ran to exit 89 and every
  other instruction form the encoders write, each as `llvm-objdump` reads
  it back; the ELF writer (`native/elf.mn`); `native/exit42.mn`, a 90-byte
  Linux program the emulator runs to exit 42; and the board's first image,
  below. In docs/NATIVE.md the encoder is a handler on the lowering
  (`~> NativeOut`), and these encoders are the instructions it writes.

  The emulator is `qemu-arm`. The build container holds version 8.2.2
  since 2026-11-12, and its setup script installs it. Morgan's machine
  holds version 11.1.3 since the same day, from Fedora's `qemu-user`
  package. It runs a file only if the file has its execute bit, and says
  "Exec format error" otherwise. It tells the chips apart (measured
  2026-11-12 on version 11.1.3). Under `-cpu cortex-m7` and under `-cpu
  cortex-m0`, the three 16-bit instructions of `exit42` run to exit 42. A
  copy that opens with the 32-bit instruction `movw r0, #42` runs to exit
  42 under `cortex-m7`, and under `cortex-m0` it stops with an illegal
  instruction (exit 132). So N0's fixtures run under `-cpu cortex-m7`,
  where an instruction the Seed lacks stops the run, and the RP2040's
  handler is §11.9's.

  N1: a bare image starts on the Seed and blinks its light at a stated rate.
  Its first step is built (2026-11-12): `mentl run native/blink.mn` writes
  a 460-byte file, a table of vectors and a program of 71 instructions
  written as lines in `native/thumb.mn`, and `probe-rs run --chip
  STM32H750IB` puts it in the chip's memory at 0x24000000 and starts it
  there, so the flash is untouched. Read back through the probe on Morgan's
  spare Seed: the chip runs from its crystal, the vector base is the
  image's, and the word at 0x20000000 counts 8.008 ticks a second where
  the program says 8, over 40 seconds. Two things were measured on the
  way. That board's internal oscillator gives 53.3 MHz where ST names 64
  MHz, read from the processor's cycle counter against the crystal's
  15.98 MHz, so a stated rate is counted from the crystal. And the probe
  tool starts an image from memory only when the file names a section
  `.vector_table` and its section headers stand a multiple of four bytes
  into the file. The image's instructions are still chosen by hand. The
  step that remains is the same blink as Mentl source: a light and a
  timer as effects, their handlers storing into the chip's registers,
  through the native projection.
  N2: lesson 1's tone leaves the codec, and a tuner reads 220 Hz. N3:
  sound passes through lesson 3's chain with `!Alloc` held, and the
  program prints the share of each block's time it used. N4: the footprint
  the compiler states is the memory the image is given. The build
  container cannot reach the board. Morgan's machine can, and sessions run
  there too since 2026-11-12. His bench holds the Seed, an ST-Link V3
  Mini, a Seeed RP2040 board, a breadboard, jumpers and LEDs (his word,
  2026-11-12), and an R36S clone, a handheld he names a target, whose chip
  and operating system are not yet read (his word, 2026-11-18). His machine holds `probe-rs` 0.32.0, which drives the
  probe, and `dfu-util` 0.11, which writes over the Seed's own USB socket.
  Its udev rules open the probe's USB ids to his user, and the id the Seed
  shows while it waits for an image (`0483:df11`). No board was plugged in
  that day (`lsusb`). So from N1 a session on his machine loads the image
  and reads the chip's memory back over the debug port itself, and the
  landing's check is a command's output. Morgan plugs the board in and
  reports what no command reads: the light and the sound. Text can come
  back over the probe's serial line or the debug port. That wiring, and
  the memory the first image is loaded into, are worked out at N1 with the
  board attached.

The boxes build one instrument. A false proof used to be found only when
someone thought to write the program that exposes it (§7). A witness build
keeps the checks the compiler proved away, so every program we already run
becomes such a program. Two boxes landed on 2026-11-10. The first built it
for one fixture at a time: a fixture whose first line is `// witness: N` is
built with every proven check kept. The second ran it over everything we
have and counted the programs that answer differently: none of 640
fixtures, none of the sixteen example programs, and not the compiler
compiling itself (§7 holds the count and its commands). The box below
makes that run part of every landing. The arena already works this way: an
extent the judgment proved root-free checks, at its exit, that no barrier
journaled inside it (§4⑨).

**What a box does to the board.** A box that adds code to the wheel raises
the two counts that grow with code: the values the memory walk cannot place
and the places that can trap with no claim (`src/board.mn`). Neither limit
may rise, so a box names what pays for its code before it is built: a class
of values the walk learns to place, or code that leaves because the new
form made it unnecessary. `MENTL_BOOT=<candidate> mentl verify` shows both
counts before the landing pass, and `mentl query src/main.mn "census
unplaced"` says beside each value what stopped the walk. The witness box
stopped at this on its first landing pass. It paid by teaching the walk
that a constructor with no fields is a word, which placed 890 values. The
written-back query paid with the join (2026-11-11): the walk reads `xs ++
ys` by `list_concat`'s own claim, which placed 1,732 values. A count can
also fall at its root. That landing's three new print calls were over the
second limit, and each traced to one check in the library that could not
fire, a byte copied between two byte slots and range-checked as though it
were a new value. With the copy written as a copy, printing cannot trap in
any program, and 162 places left the compiler's own count.

**Three checks that failed at random.** The first is settled. One leg of the
frontier gate, `tests/frontier/arena/spawning-module-runs-the-body.mn`,
exited 1 where it expected 42 in about one run in thirty, on every compiler
since they write the same module for it: 36 of 1,000 runs on 2026-11-10,
and 10 of 200 on pin 11389157fa42 the next day, when it marked that pin's
board red and the landing pass had to run again. In the failing runs an
arena opened inside a spawned branch kept its region, and the leg asserted
that no region was kept.

The cause, read from the module the leg compiles to. In a module that
spawns, every instance takes its memory from one shared line, a chunk at a
time (`$seg_refill`: 64 KB, or the size asked for where that is larger). An
arena's exit reclaims only a region that is one span of the instance's own
chunks, and `$arena_sweep` keeps the region in two cases that depend on the
other instances: the instance took a chunk during the arena that did not
follow its last one, because another instance had taken a chunk in between
(`m < $seg_base`); or the exit's copy space does not fit and the chunk
cannot be extended, for the same reason (`$seg_extend` answers 0). The leg
met the first case by construction. The first arena an instance opens
allocates its 2 MB journal, which is one chunk filled exactly, so the
arena's mark stands at the chunk's end and the body's first allocation
takes a new chunk. When the other branch takes a chunk between those two
allocations, the region is kept. Keeping is sound, and it costs the
branch's memory until the instance ends. SYNTAX says as much of an arena
whose run cannot be extended.

Since 2026-11-11 the program asserts what holds on every run: each branch
counts an exit and answers the right sum, and the root, which runs alone
after the join, counts an exit, keeps nothing and frees memory. Run 400
times on that pin, it answered 42 every time. §7 holds that a spawned
branch's arena can keep its region, closed by the landing that gives each
instance a memory of its own (MENTL_MEMORY.md, "Two memories"). The other
form considered, a fresh chunk taken before an arena's mark, would have
grown the shared line's mechanism, which that landing deletes, and left the
property untrue for an arena larger than a chunk. The builder made this
choice under the reins of 2026-11-10 after the leg had stopped two
landings, and Morgan reverses it by saying so.

The second check fails by chance on this machine. The march holds the
candidate's wall time on the wheel to 103% of the pin's, each read as the
minimum of four runs. On 2026-11-11 the landing pass refused one candidate
twice (8.89 s against 8.63 s, then 9.26 s against 8.68 s), and the march
run alone passed the same bytes (8.59 s against 8.69 s). Sixteen
alternating pairs of runs read 8.52 to 9.69 s for the pin and 8.56 to
9.81 s for the candidate, with their minimums 0.5% apart and their medians
0.2% apart. wasmtime's fuel meter counts executed instructions and reads
the same on every run: it puts that candidate 0.3% over the pin (82.41
against 82.16 billion units, found by bisection, since the engine reports
fuel only by stopping when it runs out). One run varies by 7% here, so a
3% limit on four readings refuses a candidate that costs nothing. The
count of instructions is the reading no machine moves. It replaces the
wall time when the march is the compiler's own verb and the compiler
counts its own work (§11.9). Until then a wall refusal is read against the
march run alone before any code changes. On 2026-12-08 the check
refused P11's candidate three times, at 104.1%, 103.8% and 106.7% of
the pin, the last in the march run alone. The fuel meter put the pin
above 88.625 billion units and the candidate at or below it, so the
candidate executes no more than the pin. The pin's own runs read 10.86
to 13.23 seconds within the same hour, so two groups of four of its own
runs can differ by 9% at their minimums. The meter now needs `-W
max-wasm-stack=4194304`: with fuel on, each frame is larger, and the
emitter's recursion in `alloc_walk_list` exhausts the engine's default
512 KiB stack at about 6,500 frames.

The third is settled, and its cause is open in 144 more lines. On
2026-11-13 the frontier leg for the decls facet
(tests/frontier/mn-decls-facet.mn) marked the verdict-column landing's pass red, while
the pin and the candidate wrote the same 19,583-byte answer. The leg piped
that answer into `grep -q`, which exits at its first match. The shell
writes the answer in several chunks, so a later chunk can meet a closed
pipe, and under `set -o pipefail` the writer's SIGPIPE made the condition
read false: 88 of 2,000 runs on that one answer. The leg now reads the
answer from a file, as the gate's relocation legs already did, and read
false in none of 2,000 runs. On 2026-11-15 the frontier gate held 144
lines that pipe a captured answer into `grep -q`, 38 after P3c the same
day, 36 after P3d on 2026-11-16, 24 after P3e the same day, 19 after P3f
on 2026-11-17, 16 after P3g the same day, 10 after P3i, and 8 after P3k on
2026-11-18. Any of them whose answer
is written in more than one chunk can read false the same way, and a
negated one, `! printf … | grep -q`, can read true, which passes a leg
that should fail.
They leave when the gate's legs are read by the medium instead of the
shell, as transcripts (P3, §11.9).

1. **T3 · Every battery runs each `// expect` fixture both ways.**
   Written 2026-11-10; it is T3, in stage 6 of the order, because its
   single-judgment form needs the lowering column and the evaluator
   (below), and built before them it would write into the `LowExpr`
   walkers §11.2 deletes. The count it waited on is zero (§7), and the
   first check that failed at random is settled. Two parts of its form
   changed after it was written, by what was measured that night, and are
   marked "for the gate" below.

   What a person sees. `mentl land` turns red when a proof is wrong on any
   fixture: every fixture that states `// expect: N` is built twice, once
   trusting the proofs and once keeping their checks, and both runs must
   answer its contract.

   Fails today. A wrong proof on a fixture passes every gate unless the
   fixture's answer happens to depend on it.

   The form. In `battery_step`'s `ExpectRun` arm (`src/main.mn`), after the
   trusted compile, the module is compiled again under `~>
   proofs(ProofsWitnessed)` to `battery_wat_path` of the fixture's module
   path followed by `~w`, and a second line `RUN <stem>~w` follows the first, with the same
   exit and the same line a stop must say. In `tools/wt-env.sh`,
   `wt_battery`'s count of the fixtures it saw leaves out the verdicts
   whose stem ends in `~w`: one line replaced and none added, so the count
   still equals the directory's files and a failing witness run still
   counts as broken.

   For the gate: the box first said the second run happens only "where the
   two texts differ". Of the 670 modules the micro, frontier and syntax
   directories compile, 639 differ between the two builds, because the
   library every program links holds proven reads. Comparing two texts to
   skip one run in twenty is code the measurement does not pay for, so the
   form above runs both builds always.

   What it costs, measured 2026-11-10 on the micro battery: 1 min 54 s with
   either build alone, of which the compile step is 1 min 42 s and the
   host's assemble and run step 12 s. 470 of its 779 fixtures are run
   fixtures, so building those twice brings it to about 3 minutes, and the
   landing pass gains about a minute and a half over its three batteries
   that run programs. The second compile judges the fixture a second time.
   Judging once and lowering twice would cost less, and it is not this
   box: it needs the lowering to be a column of the graph (§11.2).

   What pays for its code on the board. For the gate: the join, which this
   box first named as its payment, pays for L1b, which is built first.
   This box adds one compile and one printed line. Its candidate's `mentl
   verify` says what that raises, and the payment is named here before the
   box is built.

   Left alone. A proof on a fixture that states another contract (`//
   check:`, `// expect: refuse`) is not built as a witness. No verb builds
   a witness outside a battery.

   Proves it. `wt_battery` on each test directory reports the same count of
   fixtures as before, and a fixture with a wrong proof, placed in a scratch
   directory, prints `FAIL(run)` for its `~w` stem.

**The oracle, measured** (the first four on pin ed44d08f50e7, 2026-11-10;
the fifth on pin 11389157fa42, 2026-11-11). At a hole the compiler tries
candidates, judges each in a fork of the graph, and shows only the ones it
proved (§5, the felt endpoint). Five measurements say where that stands.

- A fork is cheap. A hole with 13 proven candidates and one with 103 both
  answer in 0.18 s (two scratch programs with ten and a hundred `Int`
  values in scope around one hole), so ninety more forks cost under 10 ms,
  and one core judges thousands of candidates a second.
- Since L1b (pin 686) the proposer builds calls and constructions with
  their arguments, each argument a value in scope, a call with no
  arguments, or a call of those. Where `speed(d, t)` is the one
  expression the program's own names give for a `Speed`, it writes it.
  It builds no operator expression, no index read, no literal as an
  argument, no call nested in a call of the same function, and no call
  of a function whose return is a type variable (L1d). Where the hole's
  type is still unbound it reads only the developer's own modules. A tie
  names its first five members in rank order and says how many more
  proved, so a call is shown beside the values the question names; the
  question's own sentence still speaks of values and literals alone
  where a call stands among them (§11.5).
- A proposal can be text that does not check. `tests/proposals/box-fill.mn`
  holds the contract `fill Box(??)`. Accepted into a copy of that file,
  the text is refused by `mentl check`: `(Int) -> Box with Alloc vs Box`.
  Written in source, a call that still holds `??` is the function waiting
  for that argument (SYNTAX, "Partial application"), and the proposer's
  gate judged its own hole as a value.
- No fork runs on a second thread, and the compiler refuses its own source
  four times when one is asked to (§11.8 holds the four chains).
- `mentl query FILE written-back` asks the proposer for each of a program's
  own expressions. It replaces one call or one name at a time with `??`,
  judges the edited file in a fork, asks at that hole, and compares the
  answer with what the author wrote. The six numbers below are written
  back, first, among, filled with something else, asked without the
  author's text, and nothing proposed. Lesson 8, of 41: 5, 12, 6, 4, 12, 2
  on pin 685, 6, 14, 12, 0, 9, 0 on pin 686 (2026-12-09) and 6, 14, 12, 1,
  8, 0 on pin 697 (2026-12-22). src/board.mn, of 201 (20 more unread):
  2, 17, 47, 9, 70, 36 and 10, 21, 47, 0, 67, 36; and of 250 (25 more
  unread) on pin 697, 11, 25, 58, 6, 81, 44. lib/lists.mn, of 634: 48,
  112, 248, 59, 158, 9 and 5, 156, 256, 0, 217, 0; and of 647 on pin
  697, 6, 162, 255, 3, 218, 3. A fill is the compiler saying it is
  sure. On pin 686 none of the three files had a wrong one, and on pin
  697 they have 1, 6 and 3. On lib/lists.mn 43 expressions that pin 685
  wrote back are asked about with the author's value first since L1b,
  because a complete call proves beside it. The search costs time:
  src/board.mn took 46 seconds on pin 685 and 188 on pin 686, and takes
  475 on pin 697; lib/lists.mn took 4 and 11, and takes 22 (§11.B, L5d).
  tests/proposals/written-back.transcript holds what `mentl query
  tests/proposals/written-back.mn written-back` prints, its counts and
  each expression's answer, so the proposals battery fails when they
  move.

So the search is short of candidates long before it is short of time, and
it is sure in places where it should ask. The order that follows is:
proposals that are whole expressions and never a wrong fill, then what the
answer says, then the same search under a refusal, then forks on every
core. `written-back` on lesson 8 and on the proposals fixture measures the
first two.

2. **L1c and L1d · What the oracle does next.** L1b landed on 2026-12-09
   (pin 686): at a hole the compiler offers calls and constructions
   complete, with their arguments, each judged in a fork of its own, and
   it fills a hole only where one complete expression proves and the
   hole's type is known (§4㉘ for the row a hole admits). §7 holds what
   it measured and what it does not build yet.

   L1c · A call that holds `??` is read by the type the judgment solves
   (§4㉔). It keeps L1b's old place in the order, after F9g, whose
   constructor applied with a hole (`Cmd("pure", ??)`) it reads. The
   judgment reads a call with an argument missing where its answer is
   wanted, the function of that argument where a function is wanted, and
   a refusal with the one question where neither is decided. `unbox(Box(??))`
   and `let b = Box(??)` followed by `unbox(b)` answer the same. Red
   today: the caret on tests/proposals/box-fill.mn's hole proposes
   `Box(??)` (pin 683), and `mentl accept` writes it, which `mentl check`
   refuses, since a call that still holds `??` is read as a function
   waiting for that argument (§7). Since L1b (pin 686) the answer there
   also says that `Box(??)` adds `Alloc` to `f`'s row. On src/board.mn,
   each of its 36 `Bound({…})` constructions answered "nothing proposed"
   (pin 683), not yet traced to this reading. Not yet known: where the
   choice waits until the type is solved; the graph's `late` column is the
   first place to read.

   L1d · A call of a function whose return type is a type variable is
   offered where it does not mean one of its own arguments. The e-graph
   decides that: `id(d)` and `d` belong to one class, so
   `distinct_by_canon` collapses their tie, while `min(d, t)` stays a
   meaning of its own. An effect's operation is offered as a call too,
   where the hole's row admits it, and a constructor that takes no fields
   as an argument, since their absence is why the grid controller's nine
   `because(…)` lines are filled with `()` (§7, 2026-12-22). L1b's first
   build measured why the e-graph is needed: at one
   hole such functions (`id`, `min`, `max`, `clamp`, `unwrap_or`,
   `tangent_of`) were refused 58 times, and `speed(d, t)` tied with
   `speed(id(d), t)` and two more. Not yet known: which identity laws the
   e-graph must hold; today its rules match binary shapes only, and its
   extraction moves no proposal.

3. **P8 · `mentl mcp` speaks the current protocol, and claims only the
   versions it serves.** Written 2026-11-21 from a probe of pin
   087e88858d71 and the Model Context Protocol's revision of 2026-07-28,
   the current one (modelcontextprotocol.io, "Versioning"; the released
   revisions are 2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25 and
   2026-07-28).

   What a person sees. An agent whose client speaks the 2026-07-28 revision
   can find the gate with `server/discover` and call `propose` on it. A
   client of the handshake revisions keeps working. A client that asks for
   a version the gate does not serve is told which versions it serves,
   instead of being told yes.

   Fails today, measured with `mentl mcp` on stdio:
   - `initialize` with `"protocolVersion":"2099-01-01"` answers
     `"protocolVersion":"2099-01-01"`. `mcp_initialize_result`
     (src/mcp.mn) echoes whatever the client asks.
   - `server/discover` answers `-32601` "method not found:
     server/discover". The revision says a server must implement it.
   - `tools/list` carrying the revision's `_meta` fields answers without
     `resultType`, `ttlMs` or `cacheScope`, which the revision requires of
     every result and of a tool list.
   - The server names itself `"version":"first-light"`, the name of a tag
     (§6), while the language server names itself `"0.1.0"` (src/lsp.mn).
     That is one fact stored twice, differently.

   What the revision asks of a server that serves only tools over stdio:
   - `server/discover`, answering the supported versions, the
     capabilities, the server's identity in `_meta`, `ttlMs` and
     `cacheScope`.
   - Every request carries `io.modelcontextprotocol/protocolVersion` and
     `io.modelcontextprotocol/clientCapabilities` in `params._meta`. A
     request missing one is refused with `-32602`, and a version the
     server does not serve with `-32022`, whose data names the supported
     versions and the one requested.
   - Every result carries `resultType`, here always `"complete"`. A tool
     list also carries `ttlMs` and `cacheScope`, in an order that does not
     change, the same for every connection.
   - The server writes no request to stdout. A server may still answer
     `initialize` with the handshake revisions' meaning.

   The form, in src/mcp.mn. One list of the versions the gate serves, read
   by every answer that names a version: `2025-06-18`, which
   tests/frontier/mcp.transcript exercises today, and `2026-07-28`. A
   version joins the list only with a transcript that exercises it.
   - `initialize` answers the requested version when it is on the list and
     the newest handshake version on it otherwise, as the handshake
     revisions specify.
   - A request in the 2026-07-28 form is read by its `_meta`, and
     `server/discover` answers from the list.
   - The results gain the fields the revision requires.
   - Both servers read the server's version from one value.

   One answer, two projections (Morgan's idea of 2026-12-05). The gate
   serves two readers at once: the agent that called, which wants the most
   exact form in the fewest tokens, and the person watching, who wants
   what `mentl` prints at a terminal. A verb already says its answer
   through the writers its caller installs (P3a). The server installs two
   over each tool call. One fills the result's `structuredContent` with a
   compact form: handles, positions and counts, with no prose. The other
   fills a text block whose annotation names the person
   (`"audience": ["user"]`) with the terminal's text. Neither is computed
   from the other, so they cannot disagree. The box lists the compact form
   of each tool before it is built.

   What it reads. Nothing from the graph. The JSON reader and writer
   (lib/json.mn) and the session the gate already holds.

   Edge cases. A request whose `_meta` names a version not on the list. A
   request with no `_meta` after an `initialize`, which keeps the handshake
   meaning for that process. An unknown method keeps `-32601`. A `propose`
   that is refused still answers its refusal as today, now with
   `resultType`.

   Left alone. `InputRequiredResult` and retries, since `propose` never
   needs to ask the client anything. Tasks, roots, sampling and logging,
   which the revision moved out or deprecated.

   The version both servers print is the pin, `pin 674 · 8a201af57d54`
   (§4㉓). The compiler cannot hold its own hash, so the `mentl` launcher
   passes it: it hashes the boot it runs, finds that hash's place in
   boot/PROVENANCE.md, and passes `candidate · <hash>` for a compiler no
   block names. A `version` verb prints the same, with the pin's line from
   boot/PROVENANCE.md, and the launcher's added lines are paid by shorter
   comments under tools/.

   Proves it. tests/frontier/mcp.transcript gains the three requests above,
   each red on the pin, and `mentl land`.

**What some landings must make true.** Until 2026-11-13 this was a list of
what came next, in an order of its own. Each item now stands in the order
above under the letter at its start, and is cut into boxes when its turn
comes.

- L1c and L1d. A call that still holds `??` is read by the type the
  judgment solves (§4㉔), and a call of a function whose return is a type
  variable is offered where it does not mean one of its own arguments
  (their box, above; §11.5).
- L3. The answer says what was searched: how many candidates were tried and
  how many proved, a question asked at the outermost place the proven ones
  differ and in the program's own names, and a refusal that names the
  argument nothing in scope fills (§11.5).
- L2. A refusal offers its proven fix, one class first: a name that resolves
  nowhere. The candidates are the nearest names in scope and the import of
  each library module that declares the name. Each is an edit judged in a
  fork by the route `written-back` uses (`rewritten_judged`), and the ones
  that leave the program with no error are shown, or the one question that
  separates them. Red today: a program that calls `print_string` without
  `import io` is told `E_MissingVariable error: print_string` and nothing
  else. Of the 413 promises seven readers drew from the old documents on
  2026-11-11, this is the one made most often: a refusal answered by a fix
  the compiler has already proven (§11.5).
- R1. The library's list walk is settled once, so a pipeline stands where a
  claim is checked. The failing test is `fn energy(xs) with !Alloc = xs |>
  map(square) |> fold(0, plus)`, refused today while the same sum as an
  index walk is accepted (§11.13). The boards and the rewrite of the wheel
  in its own idiom both wait on it.
- O3. A fork runs on a second thread: an owner inside the fork for `Fail` and
  `Progress`, and a store walk that proves a fork's judgment stores only
  into memory the fork allocated (§11.8).
- R1. A default arm answers the empty value, and `mentl tighten` stops writing
  rosters (§4⑪, §11.13).
- R1. A pair fills a two-parameter stage, the five operators share one level,
  and the formatter writes one stage per line (§4⑩).
- L3. A pending claim is said in the developer's words with what would
  discharge it, lesson 7's four lines first. `mentl teach` ranks its steps
  by what each unlocks, and the refusal classes after the first each offer
  their proven fix (§11.5).
- R3. The host's clock, randomness and sleep are real (§11.11). With it comes
  the first run of the whole medium on a small Linux machine: the engine's
  probe (`bash tools/wasmtime-get.sh probe <engine>`), the compiler
  compiling itself, and a lesson through the speaker.

Morgan decided on 2026-11-12 that nothing is checked on a claim's behalf
when a program runs: a stated claim is proven or the program does not
build (§4⑮), and T1 above builds it.

### §11.1 · The soundness core: the crown modal, the row whole, the reach one walk

(a) The crown, made modal (`Hβ.effects.modal-world-index`). A row
names effects: `EffName` carries a name and its arguments, and a
`RowEdge`'s mask names effects. Since 2026-11-06 an install's frame mark
carries the install's node and a perform is linked to the install that
answers it, but no row reads that link. So absence is proven per
effect, never per install. The form: an effect in a row is indexed by
the install that answers it (`E@h`, the install node the judgment resolves when it draws the
op edge; `E@?` where a caller's install answers). A mask names the installs
it subtracts, and a row variable bound at a `~>` edge is that install's
lexical capability. This is Tang and Lindley's synthesis, with the negation
half carried through. The facts that need an install's identity then follow
directly: a handler held as a value (its record is the install's
identity), two installs of one instance with a negation between them, and a
closure created under one install and called under another. A call
carries the index too: for each effect the callee leaves unhandled, the
install in the caller that answers it, or `E@?` again, so an operation
performed several calls below its install (the compiler's
`graph_node_body` under the driver's `graph_handler`) is answered by a
known install (K4, §11.B). The index is
written once, where the op edge is drawn, and it is read by
`row_subsumes`, `diff_row`, the gate's mask, the Why walk and `mentl
where`. `inter_row`'s silent arm is deleted, a world mismatch names its two
worlds, and a persisted continuation's world is checked where the image is
resumed. A generic op is quantified per perform, so two instantiations of
one effect do not join at an install
(`Hβ.effects.two-instances-of-one-effect-do-not-join`). Each modal rule
gets one crucible fixture, red first, with its sound twin. The page's
hop-by-hop unrolling of a `!E` under polymorphism is part of this step
(`Hβ.effects.sound-neg-under-poly`). A negation binds the handlers that
answer the function's own operations while it runs (built
2026-10-30); the install finds the negating declarations by a climb of its own,
which the reach (c) replaces. A function of the caller's own recursive
group keeps its effects where a use hands it on (built 2026-10-30),
but not where a use first meets its row with a closed one: in `fn r(x) =
{ let g = if x > 100 { plain } else { e }; g(x) }`, with `plain` Pure
and e, which calls r back, asking for a name, the `if` binds e's
pre-registered row to `plain`'s and e's judgment replaces it unchecked,
so `fn quiet() with !Name = r(5)` checks, where the same `if` is
refused when e is not in a group with r (a list `[plain, e]` likewise).
The bind must become a cap the member's exit judges, and it must tell a
use's bind from a Mycroft round's own: a cap taken from an earlier
round's row refused the compiler's own flow walk in verify.mn
(`handed_of`, `slot_flow`, `escape_hand`, `reached_of`, `escape_apply`
among them, measured 2026-10-30). The compiler's own `render_row`,
written as `vs |> map(render_row_edge) |> unique |> join(" + ")`, is
still published without the `GraphRead`, `TypeRender` and `Intern`
that `render_row_edge` performs (measured 2026-10-30 on the group of
`show_reason` and `enters_tail`), so it stays written as a call of
`show_list`.
(b) The row is complete: every way a computation can stop or reach outside
itself is a row fact the crown can negate. An executable's row is the row
of `main` and of its initializers; each op belongs to the effect that
matches what it does, the ops of a `*Read` effect write nothing (held at
zero by a census), word arithmetic is `Pure`, memory's writes are an
effect of their own, `MemoryWrite`, and a recursion that is no descent
performs `Diverge` (all built 2026-10-30). The measure reads part
edges alone. A cycle of two or more functions, a loop that ends when an
effect's state reaches a bound (the course's `play`, which runs until the
clock reaches its frame count), a list halved by slices (the prelude's
`sort`), an interval narrowed by a search (the sorted-set helpers in
lib/strings.mn), a counter (`split_walk`, the float printer's walk by
decades and its power countdowns), and every list stage's walk by an
index still perform `Diverge`. The list walk's index goes when a stage
reuses the owned list it consumes, and the float printer's when it reads
digits off a float's bits. A refinement claim left pending is assumed,
and nothing checks it when the program runs. Inside a function a
parameter's refinement is assumed, so a read or a cut it proves runs
without its check, and a caller that cannot prove the refinement carries
the read's `Trap` (2026-11-06); but the run never stops there, so
with no `!Trap` promise it reads outside the list:
`fn at(xs, i: NonNeg) = if i < len(xs) { list_index(xs, i) } else { 0 }`
called as `at([4, 5], k - 3)` with k = 1 answers 2, the list's length
word. Where no proof leans on the refinement, the type holds a value it
excludes: `fn keep_small(n: Small) = n` under `type Small = Int where 0
<= self && self < 10`, called as `keep_small(x + 1)` with x = 12, answers
13, and `mentl query FILE traps` says nothing can trap (both measured
2026-11-06). Morgan decided on 2026-11-12 that nothing is checked on a
pending claim's behalf when the program runs, as SYNTAX's refinement
section says: a stated claim is proven or the program does not build,
and a call that does not prove what its callee relies on is refused
(§4⑮; §11.B, T1). A label, whose predicate is an effect's operation,
stays a claim the flow walk decides.
A refusal or a query renders a row by folding each row variable's
content itself (`render_var`, src/types.mn), where it should read the row
whole. Over a reader whose body calls a function taken out of a field and
`op` directly, pin 682 printed the reader's row as `with E + E`, in `mentl
where` and in a type refusal. On pin 683 `mentl where` prints `with E`,
since `value_where` reads the type through `chase_deep`, and the type
refusal, printed while the judgment runs and before the close binds the
field's row, prints `with E + e` (2026-12-07).
(c) The reach is one walk (`Hβ.graph.reach-is-one-walk`): `reach(from, edge kinds, stop)`, cached as
columns, answers absence, the effect-enters chain, the race rule, the
schedule's demand, the edit cone, `refs of`, `unreachable` and the
Severance Map's bands, each keyed by edge and none by spelling. Each query
first gives the same answers as its own separate walk on the wheel and the
batteries, and then the separate walks are deleted. Memory's question,
which allocation a value may be, was one walk from 2026-11-05. By §4㉝ it
becomes a place the judgment writes at each value (K7), and that walk
leaves. The eight queries follow, one landing each. The line `mentl
check` prints about the places that can trap is a separate walk of the
same kind: on pin 690 it takes 20.3% of the check's 1,592 profile
samples, and every sample of `infer.carries` and `graph.row_of_child`
falls inside it (`trap_walk`). It becomes a reader of the rows the
judgment wrote; a review of 2026-12-12 asks for that box first among the
audit's findings, since it is small. A merge stage's slots are the
fanout's boundary result cells, not the parts' own values, so a claim
over them prints as `<expr>` and nothing proves it: `fn m(xs) with !Trap
= if len(xs) > 5 { ((xs) >< (5)) |> list_index } else { 0 }` is refused
although the guard proves the read (measured 2026-11-06); the walk
follows a boundary result cell to the value its branch answers. The
traps facet (2026-11-06)
is a ninth: it walks a function's body and not the arms of the handlers
it installs, so a trap reached through an installed handler counts as
the installing function's own, with no path into the library (`mentl
query FILE traps` says so of `main` in a scratch program whose handler
arm reads a list by an unbounded index, where `mentl why FILE main Trap`
follows the install into the arm; 2026-11-11). Nor does it follow a
partial application handed to a stage: `hands_trap` asks the value
whether it carries `Trap`, and a partial `f(a, ??)` answers no, so the
code `f` runs is never walked. On a build of 2026-12-13, handing a
binding group's judgment to `each` that way took the count of unguarded
places from 2,097 to 1,733 with nothing made safer.
The effect-enters chain finds no site for an effect that reaches `main`
through a continuation stored in a field. With `pause`'s arm storing `{ x
=> resume(x) }` in `Paused`, and `main` resuming it after the handler of
`Get` has ended, the refusal says "main uses Get: the body's row without a
site — a guard a callee's precondition hands to its caller" (pins 682 and
683, 2026-12-07), though no precondition is involved. Nor does the chain
enter a handler's arms, so a handler's own clause is refused naming its
declaration alone (§11.5).

### §11.2 · The keystone: lowering is a column, and the graph gains its evaluator

(`Hβ.lower.lowering-is-a-column`, `Hβ.lower.the-evaluator-is-a-projection`).
Lowering becomes columns on the program's own handles, and the `LowExpr`
tree and its walkers are deleted. A lowered unit becomes a column on its
declaration's handle. Today its identity is the symbol `LFn(String, …)`
carries, and the reach walks of the emit and of the reading
(`plan_reached`, `reach_units`) key their units by that symbol. The gate
is m3 == m4 with the symbol-keyed walks deleted. The self-compile's memory
peaks where the emit plans the module, at the list of twin records
`plan_reached` builds (the place the march's arena line named on
2026-11-05), so twins keyed by handle are where that peak falls. A `Reason` becomes an
edge to the node it names, never a copied tree. A continuation becomes its
frame's record in the image plus the node it stopped at, captured by a
copy and resumed by entering the frame's one function at that node. Today
the lowering copies the frame's tail into a separate function at each
place the frame can suspend (`capture_frame`), so a block with n such
places writes its tail n times. A module value becomes a column on its
binder. Then a module-scope let binds every binder its pattern writes,
each at a global of its own, and runs its value for effect when it binds
none; today any pattern other than one binder is refused. The derived
compare becomes a node that a generic function calls, the 3-way fold that
`<` on an aggregate already runs. Then `sort` orders a Float in the folds'
total order, and a NaN sorts above +inf. Today `sort` reads `<` and
answers `[-0.0, 0.0, 1.0, NaN, 2.0]` for `[1.0, NaN, -0.0, 0.0, 2.0]`
(measured 2026-10-24).
**The stack spills** (`Hβ.lower.deep-stack-spills-to-heap`). A recursive
call is a place where its frame may suspend. Past a depth bound, the rest
of the work moves to the heap and resumes on a fresh stack. So depth is
bounded by memory, which `Alloc` shows, `!Trap` holds over any recursion,
and `!Alloc` limits real-time code to recursion it bounds. The red test: a
`!Trap` recursion a million calls deep traps today.
**The evaluator** is a handler over the lowering column. It gives the
graph's reference meaning beside the WAT emit, and it brings the
correctness oracle into the medium
(`Hβ.closure.correctness-oracle-internal`). Every fixture runs through both
projections, and the two must agree. A trace handler records every
perform, so a run that performs an effect its declaration negates fails
the battery. The witness searches as well as replays. Each declaration
that states a negation or a refinement is run at the boundary values its
parameters' types admit (zero, −1, the Int extremes, NaN and the
infinities, the empty sequence, a deeply nested value), under the trace
handler and the heap mark. So a claim that some input breaks fails the
battery and names the input; today a false proof is found only by a probe
that someone thought to write. The page runs straight from the session's
graph. The value walk and the derivative reading become the evaluator's
abstract and tangent instances, and arithmetic on a user type comes from a
numeric projection's rules (`Hβ.lower.ad-is-a-demanded-projection`).
**Every value crosses at its own width, and every record lives where its
extent does** (`Hβ.lower.install-record-in-the-frame`,
`Hβ.lower.captureless-nested-fn-is-static`,
`Hβ.lower.held-resume-record-is-not-reclaimed`,
`Hβ.arena.closure-evac-face`, `Hβ.arena.extent-spanning-a-spawn-keeps`,
`Hβ.value.seq-element-stride-carrier`,
`Hβ.lower.parameter-product-calling-convention`,
`Hβ.effects.handler-value-is-its-record`). An install whose record never
outlives its extent lives in the frame and costs nothing. A nested fn that
captures nothing is the module's static record. A held resume's record is
dropped after its one call. An arena's exit moves a value whose type the
store cannot see, and reclaims across a spawn its instance makes. A list's
element crosses its slot at its own width, so a Float is never boxed to
cross a word slot. A thread's task record holds a Float answer as a
double, and the schedule's arms are twinned at the install's answer; today
a `><` that answers a Float under `parallel_compose` traps at its
join. A pair passed to a one-parameter literal and two arguments passed to
a two-parameter function use one calling convention. A handler named as a
value is its record: `let h = one` binds it, a parameter holds it, and an
install of a value pushes the record it holds and absorbs the effect its
`Handler(P, A, R)` type names. Today the value's emit names a global that
nothing defines. Each charge follows the representation from the day the
lowering builds it, so `!Alloc` accepts code that allocates nothing.
A module value that holds a partial of a declared function, `let inc =
plus(1)`, makes the emitter stop with a trap ("a precondition failed at
backends/wasm:4533:11") while `mentl check` accepts it: the emitter
writes a static closure record for it as though it were a function of
the table, and it is a value global. A partial of a sequence primitive
written with a `??`, `let cut = slice(??, 0, 2)`, is never built as a
closure, so its hole is refused as unresolved while `mentl check`
offers proposals for it (both measured 2026-11-06).

### §11.3 · The face: every declaration publishes one, and verification reads it

(`Hβ.graph.every-declaration-publishes-a-face`). A declaration's face is
one column written where its judgment ends: its scheme, its row with each
effect at its install, its contract (preconditions stated and learned, and
postconditions), its store claim, its flow summary, its resume grades and
its latency. Every caller reads it. Schemes become edges
(`Hβ.infer.schemes-are-edges`): instantiation is a correspondence edge,
never a clone, which pays down the rest of a recursive group's cost
(`Hβ.infer.update-relations-multiply`). Today the relation is copied onto
fresh cells at every instantiation (`relation_copy_one`), a reference
substitutes a row's edges (`subst_row_build`), and the flow walk builds its
context as a record literal (`ctx_at`), although the update form is the one
SYNTAX asks a person to write. An arm's resume grade is a column at the
arm since P10a (pin 687), written once where its handler draws its op
edges, and every reader reads the cell. A callee's tail facts become a
column on the declaration its name resolves to
(`Hβ.cost.arm-grade-is-a-column`). Today they are derived again from the
callee's body each time an arm that calls it is graded. A substrate
primitive's face moves onto its declaration
(`Hβ.infer.seq-op-signature-driven`). Today the faces
are a table in the judgment (`seq_op_sig`). Each becomes the primitive's
own signature, with its body typed through it, once a list's element
crosses its slot at its own width (step 2). Its precondition is a claim on
that face, owed at every explicit call the way `xs[i]`'s is (a read's and
a cut's). `make_list`'s count and `list_set`'s index raise no claim
yet. A stage a pipe completes owes its call's claims since 2026-11-06.
A call's answer
read off a tee (a fold's accumulator, a handler's answer) is placed by the
install's arms, as the value walk already reads them
(`Hβ.effects.tee-answer-is-the-arms`). Today a function threading a table
through a fold's result owes `Mutate` it could prove.
**Verification reads the face.** The verifier decides a predicate's
expression directly. The `Predicate` projection, `node_to_predicate` and
the copy frozen into `TRefined` are deleted, and the value walk reads the
predicate's nodes and a called function's contract and body. So a
predicate that calls a function, or that performs an op answered by an
install in sight (lesson 6's Nyquist bound), is decided. A parameter is
read as what its calls pass it (`Hβ.verify.parameter-is-what-its-calls-hand`),
and a claim every call proves leaves the program's debt. What
remains is the row, which still carries the `Trap` the judgment charged
where the claim was open, so a `with !Trap` cannot yet rest on a proof
through the calls. A label's
claim on a part read off a call's answer is read through the callee's
return tails. It is proven where the callee built the part in sight, and
owed, naming the site, where it did not
(`Hβ.verify.part-of-a-call-answer`). A refinement that a callback requires
of the values a callee passes it is judged where the callee passes them
(`Hβ.verify.higher-order-refinement`), with its stage face built. A state
write is read as the claim's own hypothesis, an inductive invariant
(`Hβ.verify.state-reads-its-invariant`). A handler is a judgment unit: a
claim an arm makes about its own state's parts is decided once every arm
is judged, together with its row fact. Today the claim is owed and the
`Trap` it guards is charged at the install
(`Hβ.verify.handler-is-a-judgment-unit`). A Float carries its range (a
sine's [-1, 1], affine combinations, a clamp), so a frequency computed from
a sine or a product is decided (Pulse, Wasatch). A masked or shifted
word carries both ends of its range (built 2026-11-12). A sum, a
difference and a product of bounded values carry both ends the same way
(built 2026-11-14): each lies between the corners of its operands' spans
where no corner leaves the word, so two bytes added are proven to fit
sixteen bits, and a result that can wrap is a word nothing bounds.
A proof says what it stood on (built 2026-11-14). Each step that reads a
parameter's precondition, a stated return, a let's claim or a computed
span says so as it proves, and the row a held claim guards goes to the
parameters the proof does not hold without, or onto the site where it
stood on a claim still owed. What it said lives for one claim and is kept
nowhere, so the caret cannot yet say why a claim holds; that is a column
at the claim's node, after the sparse column (§11.B, F2). Three programs
that cannot trap still pay a guard (§7): a let's claim that was proven is
read as owed, a span does not say which operands it came from, and a
guard cannot say that either of two preconditions would do. The first
two close when a claim's verdict and what it stood on are facts at its
node, read by the leaf that stands under it; the third needs a guard
that names a choice of parameters.
An alias is registered as the type it declares with every name in it
already read (built 2026-11-15), in the order its names depend on, so an
alias may name another alias and a refinement inside it keeps its bound
where a signature reads it. An alias of an applied sum type is still
refused where a pattern takes it apart (§7).
The four sequence primitives' face carries parameters with no names, so
`slice([1, 2, 3], start = 0, end = 2)` is refused with "no parameter
named `start` on `slice`" while `mentl where` prints the declaration's
names; the face takes its names from the declaration it stands for. A
list parameter's stated length is not read when a cut's or a read's
bounds are decided: `fn cut(xs: Big) with !Trap = slice(xs, 5, 9)` over
`type Big = [Int] where len(self) >= 9` is refused, and a caller's
ten-element literal leaves `9 <= len(...)` pending. A parameter's default
is judged and run in the caller's frame: `fn g(a, b = a * 2)` is refused
with E_MissingVariable at `a`, and a held partial runs its defaults
once, where it is built; a default belongs to the callee, with the
earlier parameters in scope (SYNTAX's "Default parameter values"). All
three measured 2026-11-06.
The step's gate is that the
course and the two scores check clean, the `QOwed` bounds fall to zero,
and the wheel's open obligations fall with each piece.

### §11.4 · A module is a scope, and a package carries its judgment

(`Hβ.driver.per-module-env-overlay`, `Hβ.query.facets-read-the-link`,
`Hβ.modules.import-block-is-maintained`,
`Hβ.modules.vocabulary-held-by-declaration`,
`Hβ.effects.unperformed-effects-delete`, `Hβ.space.nothing-is-collapsed`,
`Hβ.modules.capability-units-by-clusters`,
`Hβ.modules.compatibility-is-computed`,
`Hβ.modules.a-package-carries-its-judgment`). A name resolves through its
module's own declarations, its direct imports' and the prelude's, never
through the newest entry of one flat environment. So a user's `count`
beside lib/lists is legal, a library's own reference never rebinds to a
user's declaration of the same name, and a collision is settled at the
import edge by a selective import set (`E_ImportNameCollision`, active from
the start). Two declarations of one name inside a module are refused at the
second, which names the first, whatever their kinds. Today a constructor
that shares an effect's name shadows the effect, and every row naming the
effect is refused as naming no effect; two effects of one name merge their
ops; and two types' constructors of one name show up as type mismatches
where they are used (measured 2026-10-15). The medium proposes a missing
edge at the reference, writes a conduit as a direct import and reports a
dead one (`T_DeadImport`); fmt removes duplicates and orders the import
block. The facets follow: `imports` prints what crosses each edge and marks
it `conduit`, `DEAD` or `DUPLICATE`; `importers of <module>` is added;
`where` and `query` exit nonzero on "not found"; and no two facets may give
different answers. The compiler's vocabulary is held by declaration: the
effects that a schedule, a derivative reading or an arena reads resolve to
handles once. So a user's own `effect Thread` is an ordinary effect, no
string literal in src spells an effect, and the performs the lowering
writes for a schedule name their ops by edge. An install that absorbs
nothing is reported (`T_InstallAbsorbsNothing`), and an op that nothing
performs is deleted along with its arms. A module splits along its
reference clusters (a `clusters` facet; lib/strings and src/types first),
and its prefixes become module names. A decoration banner drawn by hand is
read as the cluster it marks: the facet proposes the split the banner
names, and the banner is removed with the split, never before it, so the
grouping is kept. The page's collapsed "reports in linked modules" section
is deleted, since a library judged clean at its own boundary produces
nothing in a user's link.
Handlers are package management, so there is no package manager. An
`import` performs `resolve(path)`, and the handler installed over the link
answers it: today from the project's folder and the library, and later
also from a content-addressed store or a registry. So a version is that
handler's configuration, the lock is the hashes that the link's import
edges resolved to (kept in the image), and a dependency's capabilities are
a negation that its import edge states
(`import vendor/json with !Network`), proven over everything the module
exports by step 1's reach. Compatibility is computed, never declared. A
version whose exported faces equal the last one is a patch. One whose
faces only widen what callers may rely on is compatible. Any other is
breaking, and the resolve handler refuses an upgrade that breaks a caller's
use and names the call. A package carries its judgment: its faces and
lowering columns are a content-addressed segment of image, judged once by
its author and read by every link that resolves to it. The kernel
re-checks the segment wherever it does not trust it, so the segment is
treated as a certificate that is always checked and never taken on trust.
The root table (`module_roots`) is deleted and its job moves into the
handler, and a module's layer is what the handler reports about where it
found the module.

### §11.5 · A refusal is a hole

(`Hβ.diag.a-refusal-is-a-hole`). One proposer loop
runs under the diagnostics, Teach, accept, tighten and fmt. Where the
program lacks a proof, the medium forks candidate edits, judges each in its
own instance, and shows the proven ones or asks the one question that
separates them. So `mentl check` runs the same loop that a `??` runs. The
catalog is a projection (`Hβ.diag.catalog-as-projection`):
`mentl diagnostics` projects it from the `DiagKind` constructors, and
SYNTAX's tables become its text. Each class the docs name that no
constructor declares is either added with its fixture or struck. Each
class is tested: its fixture is refused, and its fix, applied in a fork,
passes. Accepting a proposal rewrites the hole's node in place
(`Hβ.graph.positions-are-cells`), and the position-keyed accept column
(`Hβ.synth.accepted-edge-keyed-by-position`) is deleted.
An accept should take any text. Since L5b, `mentl accept FILE:L:C TEXT`
writes an answer the search offers there and refuses any other text,
though the search is bounded and never offers an effect's operation
(§7). The form to build judges the module with the text standing at the
`??`, or over the declaration's head, in a fork, as `mentl query FILE
written-back` does already (`rewritten_judged`, src/driver.mn). It writes
the text when it proves and otherwise names the claim it breaks (thought
through on 2026-12-22, not measured). The gradient keeps a type of its
own, `AnnotationSuggestion`, because the caret ranks positions by what a
suggestion unlocks before anything is offered (`suggestion_gains`,
src/cursor.mn), and only an accept turns one into an answer.
An effect op's parameters are named the way a function's are
(`Hβ.syntax.parameter-product-has-identity`). The medium proposes each
name from what its handlers' arms bind and asks where they disagree, `mentl
tighten` applies the names everywhere, and the positional form is then
refused (`E_UnnamedParameter`). A type name that resolves nowhere is
refused with `E_MissingVariable` at the name; today `fn f(x: Nope) = x + 1`
is refused as arithmetic on `Nope` (measured 2026-10-21). A bare install
of a handler whose configuration parameter has no default is refused with
the arity text "function arity mismatch: 1 param(s) vs 0 param(s)", where
the refusal should name the parameter and say to write its value
(tests/micros/mn-install-config-without-default-refuses.mn, 2026-11-06).
An install written with an argument list that leaves a configuration
slot open, `twice() ~> counting()` where `counting` takes `step`, is
judged as an ordinary partial, and the emitter stops at an internal
invariant naming a shape number; it is refused where it stands, as the
bare install is. Labels at a call whose callee is a function value
resolve against whatever parameter names the value's type carries, the
first function unified into it, and are dropped without a word when it
carries none: `fn app(f) = f(b = 3, a = 10)` hands minus 3 and 10 in
written order. Labels there are refused (E_UnknownArgLabel), as they are
on a held partial. Two labels for one parameter are accepted, the second
replacing the first, and the parameter nobody named becomes an open slot
(`plus(a = 1, a = 2)`); the second is refused where it stands. A function
spliced into a string prints its raw machine word (`"{double}"` prints
4456), and `"{double(??)}"` builds and prints a closure's address; a
splice of a function value is refused, which refuses the hole too. The
proposer offers fills at a slot a pipe or a share fills, though writing
one turns the stage into a complete call the pipe refuses; it offers
nothing there and says the pipe fills the slot. It also lists the
parameter the parser mints for an arm-list literal (`__al` and a number)
as a value in scope, which no source can name. A parse error's recovery
makes the node an authored `??` makes, so the compile reports holes at a
`=>` and a `}` nobody wrote, with `mentl accept` offered there. A share's
bare `??` branch and a merge's `??` part are reported twice, once for
each time the lowering reaches them. `mentl why` names "a guard a
callee's precondition hands to its caller" whenever the body does not
show the effect, even where the effect comes from a default argument or
the body still holds a hole, and says a function never uses an effect
when its row, to which a hole adds nothing, lacks it; at a hole it says
the hole's row is not known yet. All measured on 2026-11-06 by running
programs against the pin.
Four refusals of a function's row say the wrong thing, each measured on
2026-12-07 on pin 682 and on F9b's candidate. A refusal at a construction
says "the declaration says `with Pure`" where no declaration says it: the
Pure is the row of a function stored first (§11.B, F9g). A function
stored in a field whose row a declared return type, a join or a list
binds later is refused at its construction with "inferred from the type
of the parameter this function is passed to", though no parameter is
involved and the text names none of the three
(tests/crown/field-row.transcript keeps one, where the row comes from
`take_fn`'s return type). Where the clause is a parameter's type, the
refusal says "the declaration says" and names neither the function nor
the parameter. And a handler declared `with !F` whose own arm performs
`fop` is refused at its declaration with "h is declared `with !F`, and a
function h calls comes from here and uses F" (pin 682: "and the function
passed to it here uses F"), though no function is passed or called: at a
handler's exit the reason carries the declaration alone
(`mismatch_reason`, src/infer.mn), and `effect_breach` (src/types.mn)
words that reason for a function a gate judged at a call or a
construction. The chain that would name the arm does not enter a
handler's arms (§11.1(c)).
The verbs themselves, each run on pin b46b71133838 with its whole answer
read (2026-11-09). `mentl teach src/main.mn` stops after 67 seconds
saying memory is exhausted, at 4.2 GB. `mentl check` and `mentl teach`
with no path, run in a project folder that lies under this repository,
judge the compiler and never the project. A bare `mentl` waits without a
word while its input is open. `mentl --with` finds the handler it is
given and says it cannot install one. `mentl tighten` needs a second run
when a clause and a catch-all both change, and says "NOT written" with
exit 0. `mentl resume` refuses the image lesson 12 saves, as not this
build's, though `mentl run` with `resume` reads it. `mentl repl` prints
no answers. `mentl query` answers an unknown question with exit 0 and
cannot list its questions; `ownership NAME` answers a count of
parameters, and `unresolved` a count with no sites. `mentl rename`
reports two names written for three changed lines. `mentl rename` and
`mentl tighten` say `fmt: wrote PATH` beside their own line for each file
they write, a second report naming a verb nobody ran
(tests/micros/mn-rename-fn.transcript, 2026-11-16, on pin 1818fc1554e0 as
on the candidate). `mentl edit` prints a
placeholder where its Why belongs. It prints the eight aspects in code of
its own (`render_cursor_block`, src/cursor_transport.mn), beside the lines
the caret prints (`ring_line`, src/space.mn); it should print the caret's
lines. The gate's server names its version
"first-light", agrees to any protocol version a client asks for, and has
no `server/discover` (§11.B, P8). A session answers `where` and `query` and misses on
`why`. The prelude imports `threading` and uses nothing from it, which
`query imports` marks DEAD.
Run again on pin 690 (2026-12-12), each verb on lesson 1, lesson 12, the
grid controller and the compiler's own source with its whole answer read:
`--with`, `resume`, `repl`, the unknown question's exit 0 and the extra
`fmt: wrote PATH` line are as above. `mentl where FILE NAME` for a name
nothing declares also prints "error: not found" with exit 0. `mentl teach
src/main.mn` now finishes, in 90 seconds at 1.35 GB. `mentl check` on a
directory says "module source not found" at `<link>:0:0-0:0`. `mentl
test` and a bare `mentl` print the library's 71 open obligations again
for every program they judge, so tests/syntax's 21 fixtures print 1,586
lines, where `mentl check` prints one summary line. At the caret on
lesson 12's `main` body, which five installs govern, the session's
Topology repeats "inside the body the ~> governs at 12-resume:124:17"
five times and names no handler. `mentl space` lists three warnings from
the library on every program that imports audio/wav or dsp/feedback:
their comments name `Sample` in backticks, which resolves nowhere from
them. Several answers are worded in the voice CLAUDE.md asks to rewrite:
`mentl rename` ("the program draws every edge it drew"), `mentl tighten`
("the medium authored these"), `mentl edit` ("eight tentacles ready") and
`mentl teach` ("nothing to unlock in seconds, frame, main"), and `mentl
doc lib/prelude.mn` prints the prelude's comments, written the same way.
Sixteen verbs have a transcript that holds their answer; `run`,
`compile`, `asm`, `resume`, `new`, `map`, `verify`, `repl`, `serve`,
`--with` and the bare verb have none. One small box comes first
among these, since gates and sessions read exit codes: `query` on an
unknown question, `where` on a name nothing declares, and `check` on an
empty file or a directory each fail with a nonzero exit, and `mentl
test` prints the library's open obligations once per run, not once per
fixture.
A dropped value
is reported (`Hβ.infer.statement-value-is-dropped-silently`). A block's
non-final statement whose value is a function is refused
(`E_DroppedValue`). A non-unit word or aggregate is reported without being
refused until the wheel's census reaches zero, and refused after that.
`let _ = e` is the explicit discard.
Teach lists what the program still owes
(`Hβ.teach.teaches-what-the-program-owes`). It works out the next step
for every function, which is what choosing among the steps needs, and
ranks them by what each unlocks, as the gradient was designed (DESIGN.md
of 2026-03-23, the gradient walkthrough of 2026-04-22): the step that
unlocks the most for the code at the caret comes first, and nothing is
offered where no step unlocks anything. Today `mentl teach` lists every
function's step in the order the functions are written, with nothing
ranked (`mentl teach examples/pulse/course/07-bounds.mn`). It proposes a refinement at a
part (walked back through `PartFact` to its producer, and ranked by the
obligations it discharges). A declaration with an authored clause is still
offered the further locks its dependents rely on. Teach reads a lexical
ring up the parent edge, builds calls with argument holes, and proposes a
record for a positional product. One obligation value is rendered once for
the caret, teach, audit and smt (smt asserts the negation along with its
declarations). A declaration's Why is its signature's, and a module gets a
lede of its own. The step also covers the self-proposal benchmark,
topology proposed under the race rule's proof, and removing from the
wheel's own heads the types the judgment derives, as was done for the
course's (`mentl tighten`). The Why walk's thin hops name a call argument's
flow (`Hβ.why.flow-naming-at-call`) and a refined alias's provenance
(`Hβ.why.refinement-provenance`), and the trivial hops are left out
(`Hβ.viz.why-walk-elides-trivial-hops`).
A comment is held to what it says (`Hβ.comment.a-fence-is-judged`,
`Hβ.comment.a-label-is-a-mention`,
`Hβ.voice.comment-mass-absorbs-into-projections`). A fenced block in a
comment is judged as a module of its own, within the reach of the module
that holds the comment. A refusal there is reported at the fence, and the
block's names are mention edges, so a rename rewrites them. SYNTAX's
fences are judged the same way, each tagged with the contract it holds, so
the examples of the language's surface are compiled. An `Hβ.*` label is a
mention of the §11 paragraph that names it. It resolves, or raises
`W_CommentRefUnresolved`, as a backticked name does, so one rule covers the
documents and the source, and doc-truth's label check is folded into it.
The silencer markers are removed with the drift-audit scaffold they
silence, and its modes move into the census, so no comment changes a
verdict. The voice (the explanations Mentl derives from the graph) takes
over the comments that only state mechanism. No counter can tell a comment
that states mechanism from one that states intent, so each landing carries
the rule: it applies SYNTAX's deletion test to the comments of every module
it touches, and its commit names the projection that now answers each
comment it deleted. Archaeology, lifecycle prose, commit hashes,
coordinates, and ledes that repeat another comment's text fall to zero. A
comment inside an expression attaches by the span rule that the gate
measures (`Hβ.parser.expr-interior-comment-attach`). An unresolved mention
is reported at its backticked word, a declaration's Why walks its comment,
and fmt keeps a trailing comment beside its code where it fits.
The documents become projections that the medium holds to the code
(`Hβ.docs.tables-are-projections`, `Hβ.docs.a-rule-has-an-id`,
`Hβ.docs.a-name-in-a-document-is-an-edge`). Each is the medium's own
reading, never a documentation tool beside it: there is no site generator
(the page and `mentl doc` render the documents) and no decision-record
directory (§4 is the register of decisions). SYNTAX's tables are rendered
from what they describe, as the catalog is rendered from the `DiagKind`
constructors (above). Each class there also carries its explanation and a
site that constructs it, and a constructor that nothing constructs is
struck. The precedence table is rendered from `binop_prec` and
`pipe_prec`, and the token enumeration from `TokenKind`, whose hand-kept
checksum is deleted. Each normative sentence of SYNTAX carries an id, a
fixture names the ids it witnesses, and `mentl verify` bounds the number
of sentences that no fixture witnesses, a ceiling that only falls. A §4
decision carries an id that a comment or a commit cites as a mention. A
backticked name in the three documents is a mention resolved against the
wheel and the library, so `mentl rename` rewrites the documents along with
the source, and a name that nothing declares raises a warning. SYNTAX
states the surface and §7 the state: each "today" and "not yet" in SYNTAX
moves to the §7 line it describes, and leaves its label where the form
will stand.
The medium writes the wheel's migration itself
(`Hβ.wheel.iteration-is-topology`). The costume detector flags index flow
(a parameter threaded ±k into an index read), and treats as shapes to
rewrite let-chains, nested-call pipes, places that call for `<|`/`><`,
repeated install suffixes and partial eta (`(row) => dot(row, x)`). The
multi-parameter lambda is replaced by a reference
(`Hβ.syntax.multi-param-lambda-is-a-reference`). A `match` whose one arm
takes a product apart is written as the `let` it is, and a `match` over
`Some`/`None` as the stage or handler that answers the absence (the census
counts both: `match-destructure`, `match-option`; there were 6,123 `match`
sites against 857 `|>` on 2026-10-27). Tighten rewrites by edge, and keeps
each rewrite as a candidate only when every declaration it touches
publishes the same face as before; the prelude's datum-first signatures
(`reduce`, `scanl`, `nth`, `clamp`) are among the rewrites. Recursion that
survives is priced by a signature. Handlers are installed once: one install
per extent, a handler's start state its own, a chain named once, and
nothing installed only to swallow an op that no code reads.
The project is canonical, and a render that changes the tree is not
written (`Hβ.fmt.the-project-is-canonical`,
`Hβ.fmt.render-must-parse-to-the-same-tree`). fmt removes every
redundancy that leaves the graph unchanged: `-> ()`, box-drawing
decoration in comments (a banner, once its module has split along the
cluster it marks, step 4), `0 - <literal>` where exact, the sole-parameter
binder as an arm list once the parser builds one `LambdaExpr` for both, and
the ownership marker before the name. A render whose re-parse is a
different tree (compared by a structural fingerprint over both parses) is
refused, and the heads round-trip count falls to zero as the parser learns
the rules it misses. The batteries address a hole and a declaration by
identity, never by `L:C`, so every fixture can be canonical.
`mentl fmt --check` at zero over src, lib, examples and tests is a line on
the board. fmt
writes the sequence fanout `xs >< f` without branch parentheses where
its own module declares `f`, since it reads the parse and no judgment;
a stage the module only imports (`xs >< int_to_str`) keeps the branch
layout `(xs) >< (int_to_str)` until fmt reads the judged graph's
boundary cell, which decides the form.

### §11.6 · Edits cost what they change, and the page plays the course

The
edit's cone gets a cutoff (`Hβ.session.edit-cone-cutoff`): a declaration
whose rewritten dependency publishes the same face is not judged again.
Today an edit to `chain_spelling`, which a third of the wheel's functions
read transitively, judges 1,767 declarations, about what a cold judgment
costs, while an edit to a leaf judges seventeen. The
delta between two versions is read by comparing the two versions
(`Hβ.graph.delta-is-two-versions`). The session pays only for what an edit
changed (`Hβ.session.edit-pays-for-the-program`) and outlives its process
(`Hβ.felt.accept-outlives-the-process`). Persist resumes across machines
(`Hβ.persist.cross-machine-resume`), so the session is a value. The
resident session cannot yet hold the compiler's own source: it links
`main` from the directory it starts in (`session_run`, src/mcp.mn), and
started in src/, where the wheel's entry is, the link looks for the
backend's imports under backends/ and the session stops with a trap
(measured 2026-11-13). Until it takes its entry as the CLI does, every
question about the wheel costs a whole judgment.
The hot path is measured (`bash tools/profile-self.sh`,
`tools/guest-profile.py`), and each top caller is removed by fixing the
rule it breaks, never by chasing a number (`Hβ.cost.hot-path-by-law`).
These costs are measured and named, for the profile to rank. The dispatch
memo answers from a hashed table, where a dense index per (effect, op)
would answer inline from two loads. `fold` and `each` index their flat list
through the typed bounds check for every element. `instantiate(Live(h))`
re-generalizes the declaration at every use. `env_snapshot` fills an index
per call, and each `??` segment installs a fresh env. `row_of_subtree` is
a whole-subtree fold, not memoized, called for every node.
`set_canonicalize` re-sorts a growing accumulator in the
`effects_of_edges` loop. The `wmap` columns have fixed bucket counts, so a
graph read scans a bucket of hundreds of entries. `ls_find_str_local` and
`name_set_prefix_contains` scan on every lookup. The
self-compile's wall time and peak memory ratchet down. The wall time is
read as a share of the boot's on the same wheel, since a single wall-time
reading reflects the machine's load as much as the compiler.
The page plays the course (`Hβ.space.the-canvas`,
`Hβ.emit.the-medium-assembles-its-output`, `Hβ.viz.severance-map`). The
course is written: `examples/pulse/course` holds twelve lessons on one
growing chain that a developer hears, each a program that `mentl run`
renders. The page opens the folder as a project, and `mentl verify` counts
the lessons the medium cannot yet judge clean (the `QOwed` bounds,
src/board.mn). The canvas paints the wheel's own tokens at their spans,
the aspect strip and the ambient-world glyphs, obligation marks, the
ownership trace, fmt on idle, and a version as undo. The page runs what it
compiles: immediately through step 2's evaluator, and through the bytes
that `mentl asm` writes when speed matters. A lesson plays to the speaker,
and the fixpoint seal runs in the page.
The page's remaining parts are named: the View as graph content
(`Hβ.space.view-is-graph-content`), a folder pick outside Chromium
(`Hβ.felt.project-picker-outside-chromium`), the run in the page
(`Hβ.felt.ide-run-in-page`), the ambient-world gutter
(`Hβ.viz.ambient-world-gutter`), the living runtime's render loop
(`Hβ.felt.mentl-edit-runtime`), typed demand-driven reactivity
(`Hβ.felt.reactivity-typed-demand-driven`), time travel over the forks
(`Hβ.felt.time-travel-debug-forked-cursor`), and the terminal session
reading more than one action (`Hβ.felt.edit-session-reads-one-action`).
The compile reports its steps to the page as it does to a terminal: the
page's handler of the `Progress` effect paints them, and MCP sends them as
notifications while a long request runs.
The Severance Map is step 1's reach, projected over the module and
declaration tree in three colours: provably absent, present, and not yet
provable. The third colour is counted, and the count must fall. The map
ships only after its known false greens are fixed, or once it counts them
in the third colour. Its demo is Wasatch's network twin turning a green
band red, with the refusal naming the call. Then comes the stranger test:
someone who has never seen the repository installs the medium and
finishes lesson 1 from the README alone.

### §11.7 · The verbs are whole, and the DSP arc

(`Hβ.verbs.the-verbs-are-whole`).
Early exit is a resume grade, so `any`, `all`, `find`, `take` and
`position` stop at the first hit, and `iterate` yields lazily: `any` over
five elements under a counting handler counts 3. Every cycle has a driver.
An input loop is a fold over an `Iterate` source, with quitting as the
abandon (`mcp_loop` and `session_line_loop` become one; `cursor_session`
folds over its actions). A fixpoint is a `<~` on a convergence clock that
refuses rather than return a non-fixpoint. List pipelines are `~>` stage
chains that yield their results outward in one pass, and deforestation is
an e-graph rewrite in the `Iterate` algebra, legal where the rows allow it.
A `<~` cycle's clock is inferred, so a cycle that nothing advances is
refused as a measurement (`Hβ.dataflow.clock-calculus-sample-rate`). Its
depth may be a value the ring reads at run time
(`Hβ.dataflow.delay-line-runtime-depth`). The delay spec is the static
depth the emit already treats it as, never an expression judged in a
dropped frame (`Hβ.effects.feedback-row-substitutes`). The line can be
read at a moving, fractional tap (for a chorus, a flanger or a pitch shift)
as well as at its oldest slot. A decaying line flushes a denormal in its
tick, since wasm has no flush-to-zero mode. A stage's coefficient is
computed when its input changes, never once per sample (today
`compute_alpha`'s `exp` runs per tick in every filter). `sin` and `cos`
reach f64 precision on their reduced range: today eight terms on [-π, π)
leave `sin(3.0)` 9.4e-9 from its value (measured 2026-11-04, 337 million
units in the last place), so the reduction narrows to a quarter turn
before the series, which moves every render by that error. A `<|` or `><`
join aligns branches of known latency, with latency part of each stage's
face, or refuses the misaligned merge (measured 2026-10-21, after a survey
of Sonido). The prelude takes the datum last in every stage-shaped
signature, through step 5's reorder.
A unit of measure is part of a type (§4⑬). `Hz`, `Seconds`, `Samples` and
`Gain` no longer unify with each other, a product or quotient of units is
the unit it means (seconds times hertz is a count), adding hertz to a gain
is refused at the `+` with both units named, and a plain literal takes the
unit its slot wants. Today the course's and the scores' units live in names
and comments (`elevation_ft`, a 35 ms time constant written `0.035`), and
the judgment reads an alias as its base, so an `Hz` passes where a `Gain`
is wanted (measured 2026-11-05).
The derivative reading's remaining parts (`Hβ.derive.vector-forward`,
`Hβ.derive.gradient-as-a-value`, `Hβ.derive.transpose-through-iteration`,
`Hβ.derive.transpose-through-the-record`,
`Hβ.derive.bptt-priced-by-the-row`, `Hβ.derive.closure-line-tangent`). A
product seed is answered through a call made through a value, a perform, a
`<~` line, a record carrying a tangent, an install, an early return, a
query inside a callee and a recursion; today the reverse projection refuses
these and says to seed one Float at a time. A gradient held as a value is a
record the row sees. The transpose crosses iteration and the record. A
`<~` line's history is priced by the row. And a line that a closure record
owns carries its tangent.
Wasatch "Inversion"'s live half (`Hβ.wasatch.keyed-sources`,
`Hβ.env.configuration-is-an-effect`). Today the score renders from its
snapshot (`examples/wasatch`: every parameter is a reading of Salt Lake
on the evening of 2026-10-20; per-sample path: `!Network + !Filesystem +
!Alloc + !Sample(44100)`). What remains is the keyed sources (UTA's
real-time TRAX first, then the gauges and the observation the snapshot was
read from), reached through a key that the host applies and the guest
never holds. A secret is a label on an opaque host handle: the flow walk
proves it never reaches output, and an import's negation proves that a
dependency never touches it. The score then plays in the page as the
readings change. The judgment reads any one-parameter function value on
the left of `<~` as the recurrence, typing the site as its result, while
the lowering applies only a function literal there, so `acc(x = x) <~
delay(1)` is typed Int and compiled as a closure (measured 2026-11-06);
the left side is read as SYNTAX's `<~` part says, where a literal binds
the prior and any other value is fed forward.

### §11.8 · Forks on every core

(`Hβ.oracle.forks-on-threads`,
`Hβ.driver.level-set-par-walk`, `Hβ.native.deterministic-handle-partition`,
`Hβ.lower.schedule-through-a-value`, `Hβ.verify.the-solver-is-the-search`).
The compiler is still emitted as a module without threads (a defined
memory, a bump allocator, no spawn import), and this is the one pin the
fused oracle still needs. The module's memory is sized by the program.
The heap base sits where the static data ends and the first pages are
what the start needs (built 2026-10-29: a lesson with no arena begins in
two 64 KiB pages, the grid controller in 34). A program's memory budget
is a claim on main (built 2026-10-30: `with Footprint(bytes)` caps the
memory at the pages that cover the claim, gives the arenas' journal a
quarter of it up to 2 MB, and refuses a claim the start already
exceeds). A program that allocates nothing after its start declares
the pages its start needs as its maximum, so its claim is proven (built
2026-10-30). Still open: the journal is sized to the program's own arenas,
and a program that cannot prove its whole run fits its claim is refused
when it is built; today a run that outgrows its claim stops saying
memory is exhausted. Without a claim the journal (2 MB), the grow step
(256 pages, 16 MB) and the ceiling (4 GB) are the wheel's constants
(`src/backends/wasm.mn`), sized for a compile of the compiler. In a
module that spawns, an arena's exit copies its survivors past its region
and asks the shared frontier to extend its instance's run; when another
instance holds the next chunk, the extension fails and the exit keeps
its region (measured 2026-10-30: tests/frontier/arena/
spawning-module-runs-the-body.mn keeps in 3 of 40 runs of one module,
`kept 1, freed 0` in both branches, the answer unchanged). A private
memory per instance with one shared image removes the shared frontier
and this keep with it. A store keeps its barrier wherever the store-age walk
cannot prove its target is its own extent's, which today includes every
store in a module that yields: the judgment does not yet know which
frames can suspend between an allocation and a store, so the compiler,
which yields, keeps all of its list-store barriers. A handler's state
above an extent is read at the exit off the install chain, so it never
roots an extent through the journal (built 2026-11-05); an extent is
root-free through the journal when no list-slot or raw store it makes
targets older memory, and no arena in the compiler is yet, since each
stores nodes into the graph's columns. Placement first needs what each
allocation holds: the judgment decides every store into an allocation
and keeps nothing of what the store put there, so a list's element out
of sight reads as older memory (§7); a column of the values each store
puts into an allocation, written where the store is judged, places the
element and lets `list_index` answer a part of its list. Since §4㉝ the
judgment writes each value's place and its contents for this (K7), and
that column (`alloc_contents`, F3c) leaves with the walk. The next fall
is the placement that allocates a published value where it will live
(MENTL_MEMORY's M8), after which the journal holds the unknown-edge
residue alone. A handle becomes an
`{arena, offset}` product
(one word, by a repr pin) that is deterministic under any order. The
demand walk that twins a direct callee by the install's schedule follows a
`~> h` in the demanded reach into `h`'s arms. The arm twins are keyed by
the schedule letter and created only where the schedule changes the
lowering. `parallel_compose` becomes a pool sized to the cores: a fanout
enqueues its branches as task records in the image's shared queue, a
nested fanout inside a worker enqueues instead of spawning, and the join
reads results by option index. The pool stands over the judgment at every
verb entry. `sequential_compose` stands at one site: `mentl march`'s
determinism leg, which compiles the wheel twice in-process, once under
each schedule, checks that the two WATs are byte-identical, and prints
both wall times. When the emit finds `spawn_task` reached, it emits the
spawning module. The page's resident session activates the pool that its
run role has. Emission, the classifier rounds and the judgment's
binding-group levels are fanouts, the battery judges its library once, and
Pulse renders block by block under `parallel_compose`. The battery's part
was measured on Morgan's machine on 2026-11-12, pin 11389157fa42: the
micro battery compiled 787 fixtures in 350 seconds, 0.445 seconds each,
and a fixture that says only `fn main() = 3` took about 0.5 seconds, so
nearly all of a fixture's compile is the library judged again. Splitting
the fixtures across processes would spread that repeated judgment, so it
is not built. A schedule reaches a
fanout through a function value created under it. Two branches that write
disjoint ranges of one buffer run, each owning its slice of the memory the
fanout passes it. Today they are refused as one buffer written from every
instance, and the refusal's advice names a stateless handler for an effect
with no ops.
A split can be cancelled (§4⑬). When one branch of a `><` fails, or a
deadline passes, the schedule's handler stops the branch's siblings at
their next perform or allocation and reclaims their extents as an arena's
exit does, the split answers the failure, and the row says which branches
may be stopped. Today under `parallel_compose` every branch starts, the
join raises the first failure again, and the other branches keep running
and are never joined; no operation cancels a branch (read from the emitter
on 2026-11-05, not run as a program).
Verify's own solver is the search: union-find and the e-graph serve as
congruence closure, the chain of forked instances as the assignment stack,
a fork as a case split, and the first divergence of two forks' write sets
as conflict analysis. The fragment grows in the order that the wheel's own
debt calls for: overflow-aware intervals, linear arithmetic beyond the
difference bounds the path is read in, and equality from the e-graph. An
external solver plugs in only as a proposer whose certificate the kernel
checks. Every step is gated by m3 under `sequential_compose` being
byte-identical to m3 under `parallel_compose`, with the two wall times on
the board.
What stands between a fork and a second thread, measured on pin
ed44d08f50e7 (2026-11-10). With `~> parallel_compose` installed over the
fanout in `speculate`'s arm (`src/infer.mn`), the compiler refuses its own
source four times, each `E_ThreadedBranchEffect` at that fanout, and
`mentl why src/infer.mn forked <Effect>` names where each effect enters.
`Fail`: `forked` installs `intern_view`, whose arm calls `fail`.
`Progress`: `forked` installs `graph_handler`, whose arm calls `said`.
`StateWalk`: `forked` installed `verify_ledger`, which reached
`walking_state` through `decide_noting` and `noting_unsettled`. The ledger
left with §11.10 (2026-11-13), and on that day `mentl why src/infer.mn
forked StateWalk` answers that nothing in `forked`, and nothing it calls,
performs an operation of `StateWalk`; the parallel run has not been
repeated since. `Mutate`:
`forked` installs `infer_ctx`, whose `module_reach_table` builds a table
by a fold over `reach_table_add`, `wmap_add` and `list_set`. The table is
memory that function allocated, but its store claim is lost at the
partial application handed to `fold`: `mentl query src/main.mn "claim of
fold"` says `fold` applies its second parameter and hands it nothing
known. So a fork on a second thread needs an owner inside the fork for
each effect its handlers still perform outward, `Fail` and `Progress`, and
a store walk
that follows a partial application into the stage that applies it. A fork
itself is cheap (§11.B, the oracle's measurements), so proposals that are
whole expressions come before forks on every core.

### §11.9 · `!Outside` closes

The native backend (`docs/NATIVE.md`, whose second
keystone is the deterministic band) is one more projection of step 2's
lowering column. Diverse double compilation
(`Hβ.closure.diverse-double-compilation`) compiles the wheel through two
independent projections and compares the results. Two projections that
the pin itself compiled check each other for defects, and neither can
vouch for the pin: a boot that was tampered with compiles both
(Thompson, "Reflections on Trusting Trust", 1984). What vouches for the
pin is a path from the source to the same bytes that the pin did not
build. The repository holds one: the chain of pins from the hand-written
seed at tag `first-light`, replayed pin by pin on a second engine and
compared with the hashes in boot/PROVENANCE.md. The keystone gives a
second. The pin writes out the judged graph of the compiler's own source
as a certificate. A checker of that certificate and an evaluator of its
lowering column, each small enough to be written a second time by hand
in another language, check it against the source and run it, and the
compiler they produce must equal the pin byte for byte. This is
Wheeler's diverse double-compiling (2005) with the second compiler
replaced by a checker and an evaluator, and it is why the kernel must
stay small enough to write twice. Neither path is built, no box holds
either, and how small the checker and the evaluator can be is not
measured (the builder's reading, 2026-12-16). Every scaffold under
tools/ is absorbed into a verb: the march is `mentl march`, the board is
`mentl verify` and the landing pass is `mentl land`, so the working loop
names no script. The gates that `mentl land` runs in sequence on the host
are next. The run and refusal legs of the frontier gate are fixture
contracts, run as a battery of the landing pass (2026-10-27, `mentl test
tests/frontier`). The gate keeps what no contract covers yet (a verb's
text, an edit workflow, a project route), and each of these becomes a
contract that the battery gains, until the gate is empty.
The proof travels to the host, and `docs/NATIVE.md`'s hardware handlers
are its final form. A module the compiler emits needs an engine with tail
calls and bulk memory, and threads only when the program starts one. The
board path is Mentl's own: no other repository's firmware and no outside
engine stands between the compiler and the chip. The native projection
emits the same lowering column as Thumb instructions for the Daisy Seed's
Cortex-M7 and the RP2040's Cortex-M0+, chosen per chip by a handler. The
two chips do not run the same instructions: the emulator's Cortex-M0,
whose instruction set (ARM's ARMv6-M) is the M0+'s, stops at a 32-bit
Thumb-2 instruction that its Cortex-M7 runs (§11.B, N0, measured
2026-11-12). The board's clock, codec and serial line are
handlers installed over `main`, one import per operation, the mechanism
step 7 names for configuration, and the reading reaches `decide` as a
record through those arms, never as text to parse. The first measurement
on a board, before any other change, is microseconds per reading and
memory after 300,000 readings, read by the program itself. The RP2040
(264 KB of SRAM, no FPU, 133 MHz) needs the memory landings first: a
module's memory sized from what its start needs (built 2026-10-29), the
journal and the grow step sized by a budget the program declares (step
8), and a proven constant footprint where the row says `!Alloc` past the
start (built 2026-10-30 for a program that allocates nothing after its
start; a size the program computes waits for step 2's evaluator, and
running out of memory as a row fact is step 1's).

### §11.10 · A claim's verdict is a fact at its node

Built 2026-11-13. Where the judgment or the settle decides a claim, its
verdict (open, open until the settle asks again, proven only through the
program's calls, proven, refused) is written at the claim's node, beside
the contract the graph already keeps there (`graph_claim_note`). That
column is the only record of the claim. A reader that holds a node reads
the verdicts at it and below it (`verdicts_below`, src/graph.mn); a reader
of the whole program reads the column (`graph_verdicts_written`) at the
nodes that are current and born in a module the link holds now
(`in_link_now`), since an edit can leave a module out of the link without
replacing any of its statements. That read is a compensation: it walks
every cell the column ever wrote and filters out the stale ones, and each
caller holds it in an arena, because no face lists a declaration's claims
and no reach walks the program. K2 in §11.B's order removes it, with
`in_link_now`, `link_held` and the read arenas.

Built 2026-11-27 (F1, pin 675 · 7ce245201fd2): a claim names the node where it
is stated (`ClaimAt.said_at`), read through `graph_span_of` only where the
claim is printed, so `col_put_verdict` (`src/graph.mn`) and `trap_claim`
(`src/query.mn`) match claims by node handle rather than comparing spans, and
`let` annotations attribute claims to their annotation node.

### §11.11 · The host's clock, randomness and sleep are real

The WASI boundary
leaves lib/io.mn for a module of its own. The emitter imports
`clock_time_get`, `random_get` and `poll_oneoff`; `clock_host` reads the
hour, `sleep` waits, and a deadline counts down from the clock it reads.
lib/random.mn gives the host's randomness and a seeded generator that
names its algorithm. Every capability module holds the host's handler, a
recorder, a replayer and models that say they are models, and no handler
answers from a table in place of the host. `mentl audit` calls a
function whose row reaches no host input deterministic. A row can name
the directory a function may touch (`with Filesystem("data")`), and a
file is an owned handle closed when the extent that opened it ends.

### §11.12 · An extent can end early, and leaves older memory as it found it

A
perform is answered by its nearest install, and the machine is only the
root: one fact says who answers each operation, read by the judgment and
by the lowering alike. A handler of `Trap` ends its extent: the memory
the extent allocated is reclaimed, its stores into older memory are
undone from the journal, which then keeps each old value, and the
install answers its value. So `main with !Trap` holds over a request
that fails, and the state the request wrote is the state before it. A
passed deadline and a failed branch of a split end their extents the
same way. The first measurement is in hand: the pinned engine does not
run WebAssembly's exception handling, which would cost nothing when
nothing fails (`bash tools/wasmtime-get.sh probe`, 2026-11-10), so on that
engine an early end cannot be an engine exception. Red today: a handler of
`trap` takes `Trap` out of the row while `trap` still stops the machine,
so `!Trap` is accepted and the run stops. And a handler of `Alloc` is
always lowered as an arena, its arms never run, so a program cannot write
an allocator of its own; the one fact about who answers an operation
covers that too. So does a handler of `WASI`, which `mentl check`
accepts and the lowering never consults, since every WASI operation is
the host's import: a scratch program whose handler drops each write to
fd 1 passes the check and prints what it wrote (2026-11-16). The
process's input is the `Stdin` effect for that reason (lib/io.mn).

### §11.13 · The roster leaves the page, and the index walks become stages

A
default arm over a sum is accepted where it answers the empty value of
the match's type, and refused otherwise. When an edit adds a
constructor, `mentl check` says so once at each default over it, and
`mentl tighten` writes defaults instead of rosters. The syntax tree's
products of more than two fields become records. Each sequence stage of
the library keeps its index walk in a nested function whose claims
settle at the stage's close, so its face says it never traps, and the
functions `census iteration` names become pipelines over their
sequences. The board's counts of rosters and of iteration costumes fall
with it.
Measured on pin b46b71133838 (2026-11-10): a pipeline cannot stand
where a claim is checked. `fn energy(xs) with !Alloc = xs |> map(square)
|> fold(0, plus)` is refused, because every stage walks its list through
`iterate` (lib/prelude.mn), which first calls `list_to_flat`, a copy for
any list not stored flat, and then reads each element by an index whose
bounds claim is pending wherever the prelude is linked; the same sum
written as an index walk is accepted. A pair cannot flow into a
two-parameter stage: `pairs |> each(f)` is refused with "function arity
mismatch: 2 param(s) vs 1 param(s)", though a pattern parameter, `fn
g((a, b))`, is accepted.
`census iteration` does not count a walk that counts down
(`branch_replay_verify`, src/infer.mn). `census wildcard-roster` does not count
an arm that binds a name over three or more constructors with only `_`
arguments, `shown @ (TInt | TFloat | … )`: `value_type` and
`width_badge` in src/query.mn each hold one, and the census counts 0 in
each (2026-12-07). The wheel's `match` sites rose
from 6,123 on 2026-10-27 to 6,748, against 1,044 `|>`, 5 `><`, 2 `<|`
and 1 `<~`; the board bounds rosters and costumes, and nothing bounds
the total.

### §11.14 · The WASI 0.3 component target, and a real network

WASI 0.3.0 was released on 2026-06-11, after the WASI Subgroup voted to
ratify it, and the Bytecode Alliance calls it stable (bytecodealliance.org,
"WASI 0.3"; wasi.dev, "WASI P3"). It rebases WASI on the component model's
own async types, and it holds the outbound network: `wasi:sockets` connects
a TCP socket, and `wasi:http`'s client sends a request. Wasmtime 46 is the
first release that implements it. Mentl emits the
component itself, the canonical ABI's lifting and lowering included, one
effect per WASI interface, and imports exactly what `main`'s row
reaches. `fetch` is answered over `wasi:http`, so a program can reach the
network and a negation of `Network` means something. A row names the
hosts a function may reach (`with Network("api.weather.gov")`), a socket
and a body are owned handles, and an asynchronous host call is a perform
resumed later.

### §11.15 · A seeded world

Each capability has a model that takes a seed and a
fault plan (delays, skew, failures). A verb runs `main` under the
models, checks the program's claims and stated properties at each step,
and on a failure prints the seed that replays the run exactly.

What running a program this way would show, measured on 2026-12-21 on pin
696 with scripts in place of the verb. The program is the grid
controller, whose mistake §7 holds, and each version of it below was
compiled by the pin and run.

- Made-up readings find what a change does. Twenty streams of 600 random
  readings went to the controller and to four versions changed to be
  dangerous. Each of the four decided differently from the original in at
  least 17 of the streams, and the first reading where it did is the
  moment to show a person. A ten-second recording had missed one of the
  four, whose battery differs only when the grid goes in a rush hour.
- A question about a number separates answers that a question about names
  does not. With `??` as the battery's order at line 259, the oracle
  proves 71 answers and asks which of 23 names and literals the position
  means. Run at a steady 60.3 Hz, the 71 do 17 different things, and the
  question becomes how many kilowatts the battery should give. The line
  as written answers 100 there, and the comment above it answers 0. None
  of the 71 gives both 0 at 60.3 Hz and the right 20 kW at 60.0 Hz, so
  the question finds the mistake and does not repair it.
- One answer and the smallest change repair it. Of 243 edits of that line
  that change one thing each, 242 are proven. 114 of them give 0 at 60.3
  Hz. Ordered by how few of 13 other situations they change, the first
  nine all do what the comment says in every situation.
- An answered question makes a wider search affordable. In the island
  rule the right text is `draw - spin_w`, which the oracle does not offer,
  since it builds no arithmetic. Among 1,452 sums, differences and
  products of the values in scope, two answered questions leave that text
  alone.
- A program saved at a perform goes on once in each process that reads
  the image back, each with a memory of its own. The whole program:

  ```
  import choice

  import fs

  import io

  import memory

  import persist

  let paused = [{ i => [i] }]

  fn option_at(xs, i) = if 0 <= i && i < len(xs) { xs[i] } else { 0 }

  handler audition with picked = -1 {
    choose(options) => if picked < 0 {
      list_set(paused, 0, { i => resume(option_at(options, i)) with picked = i })
      persist(image_header(null_addr()), "choice.img")
      []
    } else {
      resume(option_at(options, picked))
    },
  }

  fn program() = {
    let battery = choose([200, 100, 300])
    print_string("the battery gives {battery} kW\n")
    [battery]
  }

  fn world(i) = {
    let _k = image_resume("choice.img")
    let go_on = list_index(paused, 0)
    go_on(i)
  }

  fn main(argv) = {
    let _ran = if len(argv) > 1 { world(len(argv) - 2) } else { program() ~> audition }
    0
  } ~> persist_to_disk ~> wasi_filesystem ~> fail_exit
  ```

  `mentl run FILE` saves it at the choice and prints nothing. `mentl run
  FILE x`, `FILE x x` and `FILE x x x` then print 200, 100 and 300 kW.

A difference found this way is certain. Finding none is evidence and no
proof. Morgan decided on 2026-12-21 that a program that holds `??` runs
while it is being written, once for each answer that fits (§4㊲; L5b, L5c
and H4, §11.B). A seeded world is what gives such a run its inputs where
the program reads any.

### §11.16 · What the memory law still lacks

On 2026-12-21 Morgan asked whether the memory design and the line between
what the compiler decides and what a program does while it runs are the
best there can be. MENTL_MEMORY.md's law was tried with programs written
to break it on pin 696 and read against about thirty published systems.

What stands. Nothing found contradicts the law: one extent is at once a
region, a version, a continuation's segment, a checkpoint and a
transaction. No system was found in which one extent has all five parts.
The nearest is the choice point of Warren's Prolog machine (1983), which
has four of them, on the failure path only. Most of the law's single
mechanisms are known. A value's place in its type is Tofte and Talpin's
(1997). Moving out what a result reaches, freeing the rest and logging
only stores into older memory are Warren's. A program kept as one image is
Motoko's. "Never allocates", checked through every call, is ReML's and
OxCaml's. What was not found elsewhere is one inferred row that decides at
once whether code may allocate, which install owns the memory and whether
a store needs a barrier. So a sentence about Mentl says "we found none",
and never "the first".

What it lacks, worst first. Each is a sentence the law does not have and a
program in §7 ("Memory") that shows it missing.

1. A state has an extent of its own, which ends when the state is
   replaced. The law gives memory back at an extent's exit. A handler's
   state, and a `<~` line's, lives as long as its install, so in a program
   that runs for a year every list the state ever held is kept for a year.
   Region systems without a collector have leaked the same way since 1997
   (MLKit's retrospective, https://elsman.com/mlkit/pdf/retro.pdf). The
   form: a loop is a tree of extents. A block of two steps is an extent
   around two extents of one step, a block of four is an extent around two
   of those, and so on. A state is moved out of the block that made it and
   out of each larger block that ends while it is still the state, so
   after n steps about log2 n copies of a state are held, and a value that
   lives for k steps is moved about log2 k times. §7 has it measured: 544
   bytes after 1,048,575 steps, where the same loop keeps 25,165,864. It
   asks for no new mechanism, no new type and nothing at run time but the
   arena exits the program already makes, about two for each step. The
   library's loops own it (a sound's frames, a controller's readings, a
   server's requests), so an author writes the step and never the tree,
   and `mentl teach` proposes the library's loop where a loop's handler
   replaces a state that holds memory. The same tree is a list of
   checkpoints 1, 2, 4 and 8 steps back and on, which is what going back
   in a recording, replaying a failure (§11.15) and the reverse pass of a
   long derivative each read. The published answer gives each state two
   extents and swaps them at each step (Krishnaswami, 2013,
   https://www.cl.cam.ac.uk/~nk480/simple-frp.pdf). It holds one copy of
   the state and moves all of it at every step, so it is the better form
   for a small state, and it needs a type that says the two extents do not
   nest. Which one a loop uses is measured after K7, whose places both
   read.
2. An extent can be suspended, and has then neither kept its result nor
   been undone. The law gives an exit two outcomes. A perform whose
   handler may resume it more than once needs the third, since the memory
   between the install and the perform belongs to every resumption. The
   form: that memory is a version. A resumption's stores into it keep the
   old value in the journal, and every resumption but the last is undone
   when it ends, so each starts from memory as it stood at the perform.
   Warren's trail is this. It is also the entry §11.12 needs for an early
   end, so §11.12 and M10 build it once, and a fork on another core
   (§11.8) is the same version read by another thread. The order of two
   handlers then decides what is shared: `body() ~> counter ~> both`
   counts anew in each resumption, and `body() ~> both ~> counter` counts
   across them.
3. A place is older or younger than another, and two places become one
   only where nothing tells them apart. K7 joins the places of two values
   wherever they meet, so a value that lives for one step is kept as long
   as the oldest value it is ever compared or listed with. Later region
   systems order places instead, so an older value fits where a younger
   one is expected (Kiselyov and Shan, 2008,
   https://okmij.org/ftp/Computation/resource-aware-prog/region-io.pdf),
   and let a recursive call choose new places (Tofte and Talpin). Before
   K7b lands, its candidate counts the values whose joined place is older
   than every value they came from, on the compiler's own source and on
   the course. A count that is not near zero makes the order part of K7b.
4. Three smaller ones. A closure's type does not name what it captured,
   which let MLKit's generic code crash until 2023
   (https://melsman.github.io/pdf/gcsafe-pldi23.pdf); M6 adds the captures'
   places to the type. Moving a result "along its type" says nothing of a
   value two parts share, which is copied twice, nor of a generic
   function, which has no type to move along; M6's box measures both. And
   the author decides five things, not four, since `~> arena` is written
   by hand until the first item above lands.

Where the file is out of date, since it cannot be edited: MLKit paid in
leaked memory and not at run time; an ASAP was built and judged not ready
(Corbyn, 2020, https://nathancorbyn.com/nc513.pdf); Safari does not list
multiple memories, which M5 needs (https://webassembly.org/features.json,
2026-12-21); Vale's page gives one figure, 10.84%.

The line between compiling and running follows from the same reading. A
fact that holds for every run crosses into the program, as its layout, an
import it does not have or a check it does not make. A fact seen in one
run crosses back only as an example, never as a proof. A hole is where the
two meet the person (§4㊲). This check decided three things for a program
run with a hole in it. The answer is chosen before the program's first
step and never in the middle of a run, because two resumptions of one
place still share memory (the second item). Each answer is run in an
instance of its own, for the same reason. And the work before the hole is
done once for all answers only when a suspended extent exists, so until
then each answer runs from the start.

---

Excluded: MI300X execution and shared-everything threads, because of
hardware limits; and continuations the engine owns (wasmFX), because the
image cannot hold them (§4⑫).
