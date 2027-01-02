# Mentl — PLAN.md

MENTL_MEMORY.md, the memory north star, takes precedence over this document.

> **The four documents.** `MENTL_MEMORY.md` is the north star for memory.
> `CLAUDE.md` says how to work on Mentl. This file holds the design and the
> working plan: the thesis, the kernel, the decisions already made (§4),
> where the code still falls short of the design (§7), and the one list of
> open work (§11), whose §11.B holds the landings in the order they run.
> `docs/SYNTAX.md` is the authority on how Mentl code is written. A session
> reads all four whole when it starts and again when its context has been
> compacted (Morgan, 2026-12-22). `mentl map` lists their parts, for
> finding one again.
>
> **Each fact is written once.** The other documents point to it. History is
> `git log`, and the chain of pins is in `boot/PROVENANCE.md`. A number in
> this file names the pin or the day it was measured on, and the command
> beside it prints today's. When a landing is made, the same commit deletes
> its entry from §11.B and brings §7 up to date, so this file says what is
> decided, what is missing and what comes next, and never how something was
> built.
>
> **The plan lives here and nowhere else** (Morgan, 2026-11-10). No session
> keeps a plan in a tool's plan file, a scratch directory or a
> conversation. What is decided goes into §4, what is open into §11, what
> falls short into §7, and what a session learned about method into
> CLAUDE.md, in the commit that learned it.

## Where the work stands

Every landing's commit keeps this screen current.

- The pin is `adc6b49c0a73` (pin 721: a function's needs are asked of each call), on
  wasmtime 36.0.17. `mentl land --quick` says where the tree stands against it.
- What works. The compiler compiles itself to a fixed point and assembles
  its own output. It infers types, effects, ownership and memory's extents,
  and it checks what an author states: a negation (`with !Network`), a range
  or a label on a value, `!Trap`, `!Alloc`. Handlers resume once, many times
  or never. A running program is saved as an image and resumed. Twelve
  lessons on one audio chain, two scores, a grid controller and five
  programs that each leave one choice open are written in it. The page
  (`mentl space`) edits a program, runs it, and plays, draws or prints what
  it wrote. One process holds a program, judged once, and the page, a
  terminal's session, the gate an agent calls and an editor each ask it.
- What does not. §7 opens with the programs the check accepts and the run
  breaks. A claim the verifier cannot decide is printed and the program
  still builds, until T1 (§4⑮). The label check refuses right programs, such as
  one that logs the names from a list of users who each hold a password (§7).
  Nothing is added to it for them: the evaluator reads what a value depends on,
  and the check leaves (§11.2). A secret is then a promise on its own type,
  `String with !Console` (§4㊸).
- Of MENTL_MEMORY.md's landings, M1 and M3 are built, M2 and M4 have their
  first pieces in place, and M5 to M11 have not started. K7 (§11.B) finishes
  M2 and carries the place facts that M5 to M10 read.
- A program that holds `??` runs once for each answer that fits, and the
  person chooses by what each run does (§4㊲): in turn at a terminal
  (`mentl run FILE:L:C`), and side by side in the page, where sounds play
  together and one is heard.
- What is being built now:
  - First, each value's memory place (§4㉝, §4㊹). K7b writes the place into the
    value's type and deletes the verifier's walk that guessed it. K7d gives each use
    of a value a place of its own, so values that only meet are not made one (§4㊼).
    K7c does the same for a store and deletes the store-age walk: over 4,800 lines of
    walks beside the judgment.
  - Second, Morgan's rule of 2026-12-26 that what a program does not use cannot
    change it (§4㊷). Since pin 720 the graph says of each declaration how the
    program leads to it, and the checks, the values that are computed and the
    lowering read that. Since pin 721 what a function's code demands of its
    parameters is a fact on the function, and each call is asked it. Next,
    lowering and emission key locals, captures, functions, globals, handlers,
    runtime intrinsics and specialized twins by `Node` handle instead of flat
    strings, and an unused addition then leaves the module byte for byte as it was
    (`K3a`). A missing case or operation stops a build only where code that runs
    constructs or performs it (`F5m`), and Mentl writes explicit import lists
    (`F5i`). Then file-local name lookup (`F5c`), renamed import entries (`F5g`),
    handle-keyed types and effects (`F5d`), project-wide graph commands (`F5e`) and
    edge-hole proposals (`L2`) land, so the page's one-line `fn main() =
    print("Hello\n")` runs the same at a terminal, and no file is changed behind
    its author's back.
  - Third, Mentl's surface in its canonical five-operator form, before the
    remaining long files are split: declared field facts travel on every value of
    the type (`T5b`), the formatter preserves every comment (`R12`), `match` and
    its synthetic arm-list wrapper leave for one case-function node piped with
    `|>` or bound with `let` (`R9`), the five operators share one precedence level
    (`R10`), and checked empty-value default arms replace 1,258 constructor
    rosters (`R11`).
  - Fourth, whole numbers (`F15`) and bytes stored by their range (`F11d`), and
    the remaining long files parted by subject (`F17d` to `F17f`). With lowering
    moved onto graph columns and continuations kept as `{frame, node}` records
    (`K3b`), `M6` to `M10` carry `MENTL_MEMORY.md` to allocation at the place a
    value will live and reuse in place with no counts (`M8`, `R6`), layout by
    schedule and clock (`M9`), and persistence checked by each extent's face
    (`M10`).
- Everything is built toward two things (Morgan, 2026-11-12): one
  exploration that proposes proven edits at every place a program lacks
  something, on every core (§4⑰), and audio on his Daisy Seed (§4⑱).
- Sessions run in the build container and on Morgan's own machine, where
  the Daisy Seed and its probe are on the desk (§11.B, N0 to N4).
- Open decisions of Morgan's:
  - the one-line license statement;
  - whether an alias that names itself, `type Tree = [Tree]`, means a
    recursive type. It is refused as an infinite type until he says
    (tests/micros/mn-alias-names-itself.mn);
  - what the grid controller's battery should do when the frequency is high
    (§7, "Claims and proof");
  - whether Escape and then Tab should leave the page's editor, as it does
    since 2026-11-19 so that play, stop and save can be reached by keyboard;
  - what `main` answers to whoever ran it: a number that a shell takes as the exit
    code, as today, or any value, which each host shows in its own way (§4㊻; §11.B,
    R4).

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
   Today a claim the verifier cannot decide is printed and the program still
   builds. T1 makes such a program refuse to build (§4⑮).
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
*ultimate*, what *people* need, and what is best for *the makers*. One rule
answers all three, the Carried-Truth Law (§9): never put a made-up or
recomputed value in place of a fact that can be read live.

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
- **A language announced on 2026-12-22 checks much of this by a list on every
  function** (Blood, by Anomaly; its own page blood-lang.org and Copes's reading,
  flaviocopes.com/blood, both read 2027-01-01; it calls itself early pre-alpha). A
  function writes the services it uses, `needs { std.sys.Fs }`, and the errors it
  raises, `fails { … }`, and `provide { std.sys.MemFs }` chooses the service for a
  block, so a test runs against a file system in memory with faults it plans. A
  borrowed view is checked against where it came from with no lifetime written. A
  range is a type, `type Month = u8 where self >= 1 && self <= 12`, checked at a
  literal when the program is compiled and by `.check` when it runs. Tests draw from
  a tape of random answers, and a failing one is shrunk to the smallest input that
  still fails. A change to one function's body checks in about 0.2 seconds in 3.6
  million lines, and only the tests it can reach run again. Where Mentl differs: it
  infers the list and has the author write the decision alone (`!Network`); a
  handler can resume its caller, once or many times, where a service is a call; a
  claim is to be proven or the program does not build (§4⑮, not built: T1), where
  `.check` runs; and the layout of a list by columns is to follow the schedule (§4⑨,
  not built: M9), where Blood's author writes `@derive(std.SoA)`. What Mentl takes
  from it stands in the boxes it touches: R4,
  F15, K7c and O1 (§11.B), §7's `Month`, and the seeded world (§11.15).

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
CLAUDE.md asks a ninth beside them, **Extent?** (which extent owns the
value, and what crosses its edge), which is the graph's own answer about
memory (§4⑨).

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
does inside its context window. Two limits of this form were measured on
2026-12-31. It checks only the outputs that their author marked, so where a
value may go is to be said on the value (㊸). And it is a walk over the
syntax with a rule for each form of expression, where the evaluator needs
none (㉞, §11.2).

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

By the law the author decides four things: what must never allocate
(`!Alloc` on a stage), the budget the program fits (a claim on main's row),
the depth of a line (`<~ delay(N)`), and `own`/`ref` where inference fails.
Today they also write `~> arena` by hand, until the library's loops own a
loop's extents (§11.16). The medium derives every address, lifetime,
in-place write, layout, memory kind and page. Every mechanism the emitted
runtime still carries is a fact the judgment does not hold yet: a barrier at
every store the walk cannot prove its extent's own and at every store of a
program that yields, a 2 MB global journal, a region kept because a closure
or continuation lacked a movable type, an evacuation copy at an arena exit,
and a fixed 16 MB grow step. §11 orders the landings that replace each
runtime mechanism with a graph fact, lowering a board count each time:
- **Static destination-passing extents and zero-count reuse (`K7`, `M6`,
  `M8`, `R6`).** Once `K7` carries each value's target extent in its type
  (with directed outlives flow so read-only branch comparisons do not force
  young values into older extents, §11.16), values whose lifetime ends at an
  extent's exit reclaim in one pointer reset with no scan, copy or journal.
  Values proven to escape into an outer extent are constructed directly in
  that destination extent's cursor rather than allocated young and copied out
  at exit (`$ar_moved` drops to dynamic data-dependent promotions alone).
  Owned `|>` pipes and `[...xs, x]` spreads (`own` / `Consume`) overwrite or
  extend unique records in place with zero reference-count headers and zero
  count traffic.
- **Schedule- and clock-projected layout (`M9`).** Because `xs >< stage ~>
  schedule` expresses parallel iteration with no exposed pointers, one
  `[Record]` type projects to contiguous row records under
  `sequential_compose` and lane-tiled columns (SoA) under SIMD or GPU
  schedules with no source change, while `<~` clock rates place hot audio
  extents in fast SRAM and outer state in SDRAM (`!Memory@sdram` proven on
  the audio path).
- **Face-keyed extent persistence and live hot-swap (`M10`).** Resident state
  lives in named `~>` handler state records, `<~ delay(N)` lines and `{frame,
  node}` continuations (§11.2). Keying persisted segments by each extent's
  structural type and world face replaces whole-build hash invalidation: an
  edit or upgrade keeps unchanged extents and delay lines in place as raw
  bytes with no serializer, and re-projects or refuses only extents whose
  faces changed.
The first landing shipped on 2026-10-29 (`M1`): a module's memory starts
where its static data ends and its first pages match what `_start` needs,
replacing the fixed 32-page, 1 MB heap floor.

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
further derivative features and further features of the page (㉑ lifts the
last of these).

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

**⑯ The engine is the newest stable release, and a feature is adopted for
what it lets the host enforce or the compiler delete** (Morgan,
2026-11-12; the second engine built 2026-12-23). The gates run on the newest
stable wasmtime, pinned again as releases come, and the compiler must
compile itself to the same bytes under a second, unrelated engine. That
engine is V8, which Chrome and node run (`node ide/test-shim.mjs seal`, a
part of the IDE gate). A feature behind a flag is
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
repository's firmware and no engine (MENTL_MEMORY.md, M11: "Mentl only").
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
compiler states is the memory the board gives it (⑨). A translator from
the emitted WebAssembly was built first and removed on 2026-11-13: it kept
each instruction and dropped the proof, so it tested again on the chip what
the compiler had proved (§11.B, N0).

**⑲ MENTL_MEMORY.md's landings lead, and a foundation is ordered by the
memory landing that reads it** (Morgan, 2026-11-19: the work is
"realizing MENTL_MEMORY.md and exemplifying the 5 topological operators
and Mentl's thesis overall", and the instrument, the buyer's evidence, the
gate for agents and the Daisy "all fall out of doing Mentl the right
way"). A landing reads only what earlier landings carry, and a landing no
memory landing reads does not stand before one.

**⑳ A count that makes new code avoid the language's own forms is paid at
its root before other work** (the builder, 2026-11-19, under ⑲). The first
such count was the values the judgment cannot place. ㉗ stopped its ceiling
from pushing code away from records, options and pipelines, and K7 pays it
at its root (§11.B).

**㉑ Boxes that change no compiler source take turns with the wheel's
boxes** (Morgan, 2026-11-19). A host box changes `ide/`, `examples/`,
documents or pictures, needs no pin and reads only what the pin carries.
This lifts ⑭'s freeze on the page.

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

**㉖ The session builds and lands every box itself, one at a time**
(Morgan, 2026-12-22: "please no more sub agents, do the work yourself").
It writes the box, measures what makes it exact, builds it, writes the
programs meant to break it, lands it and writes its receipt. It starts no
agent, no workflow and no fork of itself. One landing is in flight at a
time, because each pin is built by the one before it. The boxes of one law
are one landing: they are written whole on the session's branch and land
together (Morgan, 2027-01-02; CLAUDE.md, "Boxes").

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
accepting the direction he asked for; not built, §11.B, R2). A function body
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
2026-12-11, accepting the direction's recommendation; not built, a test
of K4, §11.B).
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
  cell early, and an alias keeps a row of its own.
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
The form is ㉞'s: the place is a part of the value's type, carried by the
judgment's own unification, and no pass runs beside it. Four rules hold in
that form. A function's fresh owner is a variable that every call binds to
the extent the call runs in. A module value's place is joined at a call and
never copied. A call through a function value relates its arguments as a
call of a declaration does. And an arena's answer is placed in the
enclosing extent, since its exit leaves there everything that survives.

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
the same defect. It leaves as the value walk does, as an instance of the
evaluator (⑧, §11.2; the builder, 2026-12-31): one evaluation of the lowered
program in the domain of ranges and one in the domain of what a value depends
on, where today a walk for each reads the syntax. In the domain of bytes the
evaluator runs each claim at the edge values of its types, so a false proof
is found by the medium and not by a program someone thought to write. What
the second one costs is measured before it is built.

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
follows K7. Where a spread rebuilds a list inside a loop and the list is
not owned once, every step copies it, and the medium says so at the
literal (the review of 2026-12-21).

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
2,095 places that can trap with no claim (pin 691). A `String`, and a
buffer the host reads, keep one byte for each element by a pin, so their
layout never changes behind the author's back (the review of 2026-12-21).
F11d builds it.

**㊲ A program with a hole is a function of the hole's answer, and a person
chooses between answers by what each run does** (Morgan, 2026-12-21, after
he was told what a yes means: a program that holds `??` can run while it is
being written, and can never be built or shipped that way; the form is the
builder's of 2026-12-22, after Morgan's "carried truth" and "everything as
close as possible to O(1)"; built 2026-12-22 and 23). A hole is a parameter
of the program, and to run the program is to call it with an answer. So:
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

**㊳ An Int is the whole number, and how it is stored follows from what is
proven of it** (Morgan, 2026-12-23, accepting the builder's answer to "What
do you think is the ideal behavior?"; not built). `+`, `-` and `*` answer what
arithmetic answers, at any size, and no author picks a width. For each value
the compiler works out the least and the greatest number it can be: from the
conditions on its path, from the lengths that memory bounds, and from the
ranges an author states. It stores the value in the smallest of 1, 2, 4 and 8
bytes that holds them. This is ㊱'s byte carried to every size, and
MENTL_MEMORY.md's law that a value's type is its layout. Where nothing limits
a number, as in a product repeated in a loop, it takes as many words as it
needs, so the code that makes it performs `Alloc`. `with !Alloc` refuses that
code, names the number that has no limit, and offers the range that would give
it one. A number wraps around only where the author asks for it by name, as a
hash does. Four languages' documents were read for this on 2026-12-23. In Rust
and in Zig the author picks the width, and a fast build that outgrows it wraps
in the first and is undefined in the second. Effekt's Int is whatever its
backend has. Koka's grows, and each operation tests for that while the program
runs. None of the four describes a width worked out by proof (F15).

**㊴ `match` leaves the language** (Morgan, 2026-12-23: "match should go"; not
built). A value is piped into its cases, `s |> { Dot => 0, Line(n) => n }`.
SYNTAX calls that and `match s { Dot => 0, Line(n) => n }` one graph, so one
of the two spellings is the redundant form. The arm list `{ Pat => body, … }`
is already how a function literal is written, and `|>` is already how a value
flows into a stage. Unifying the surface requires unifying the graph node too:
`{ Pat => body, … }` becomes the single case-function node in the graph,
deleting `parse_arm_list`'s synthetic `LambdaExpr` and `al_prefix` `VarRef`
wrapper (`src/parser.mn`), so `s |> { … }` applies its arms directly in place
with no synthetic local or second lowering path. A single-arm product
destructure is written as `let` (or fed directly into open stage parameters
with `((a) >< (b)) |> stage`), as SYNTAX already states (R9, R10).

**㊵ A project is one graph, and no command searches files for what the graph
holds** (Morgan, 2026-12-24, after the builder wrote that a rename "must
search the folders for every program that uses the file": he called that the
thinking of "a legacy database", where the medium is "a new and novel OLAP /
graph". The form is the builder's, and he reverses it by saying so; not
built). A project is the folder a command runs in or a session opens. Each of
its files is a module, which is one node of the project's graph, and each
import line is an edge.
- A module is a scope. A name resolves through what the module writes itself, its
  declarations and the entries of its import lists, then the prelude's words
  (㊷, §11.4).
- The edges form no ring. Files that import each other are one file written
  as two, and a program that holds such files is refused (Morgan, 2026-12-24;
  built the same day, pin 708). So the modules have an order: each can be judged after the modules it
  imports, kept by what it publishes, and judged beside its neighbours on
  another core (§11.8).
- A file with `main` is a root, and an executable is what its root reaches. A
  project may hold many roots.
- Every command that names a file or a place reads the graph that file stands
  in. A rename is one write at a declaration, and every reference in the
  project reads the new name through its edge. `mentl run FILE:L:C` runs the
  roots that reach the `??`. Which files use a file is the edges that lead to
  its node, a read like any other.
- What holds of a declaration whoever calls it stands on its face (⑧). What
  holds of one program alone is settled at that program's root: what its calls
  hand a parameter, and which handlers can answer an operation.
- The graph is kept between commands as an image (④, §11.6), so a command at
  a terminal opens it and judges what changed.
A question about the whole project is then a read of facts the judgment wrote
once, each a column at the node it is about. Pin 707 falls short in each
command that names a file (§7, "What a person meets"). F5a to F5e build it,
and F5f judges a project's roots in one graph, after K4 and the face.

**㊶ An import's list names declarations, and a declaration comes whole**
(Morgan, 2026-12-25, accepting the builder's recommendation; built the next
day, pin 711).
`import shapes {Shape, area}` brings two declarations of shapes.mn and nothing
else of it. A type brings its constructors and an effect its operations, since
each is one declaration: a type without its constructors could be neither
built nor taken apart, and Mentl has no qualified name to reach one by. So a
list never names a constructor or an operation alone.
- The list is a form the language already has. A file's declarations are a
  product keyed by name, and the list is the record pattern that takes one
  apart, `let {name, age} = user`, with each name written once. It is laid out
  as a record is, and written in the order of its names.
- A list is the record of what a name meant when it was written. Nothing else in
  the file says it, so the list is no copy of a fact, and Mentl writes it (㊷; not
  built, F5i). Until then a file writes one to say that it means to depend on
  these declarations alone.
- Import lines only add to what a file sees. A list takes nothing of the
  prelude away, and a file is named on one import line: a second is refused,
  and `mentl fmt` joins the two.
- An entry may give the declaration another name in that file, as a record
  pattern does: `import json {parse: parse_json}` (Morgan, 2026-12-26; not
  built, F5g). It is still the one declaration, and every use is an edge to it.
- A use never writes the file beside the name, as `json.parse` would. An entry
  says it once, where the file is imported.
- The five operators write the shape of a flow of values, and an import line
  writes an edge between two files, so no import is written with an operator.
  What an author states of a flow with the operators, the medium derives of
  the files from their import lines: which are independent of each other, and
  which are shared. So the judgment of files that do not reach each other can
  run as the branches of a `><` under a schedule, with no word from the author
  (§11.8; not built).

**㊷ What a program does not use cannot change it** (Morgan, 2026-12-26: "That does
sound like a good rule". He asked that it be friendly to the person who writes,
that effects and handlers not be forgotten, and that the page's elegance project
just as cleanly to the terminal. The form is the builder's, and he reverses any
part by saying so; its first part built 2027-01-01, pin 720). Whether a program
builds, what is built and what it does depend on the declarations its `main`
reaches, and on nothing else. Fifteen additions that nothing uses were tried on
2026-12-26, and each changed a program that was right. Ten still do (§7). The other half of the rule stands for the most part: a
program's row says what it does to the world, `!E` proves what it never does, and it
acts through the handlers installed in it. The exception is the host's own `WASI`
operations, which any code can perform with no handler (⑫, R3). So a program has two
edges. The names it takes from other files come in at the top of a file, and what it
does to the world goes out at `main`. Mentl writes both edges, and a person writes
what stands between them.
- Names. A person writes `area`. Mentl tries each declaration of that name, in the
  project and in the library, as it tries the answers at a `??` (⑰), and writes
  `import circle {area}` for the one that fits. Where two fit it asks once, and can
  run the program with each. A declaration added later cannot take the name over,
  since the entry says which one was meant. An entry nothing uses is taken out, and
  it is never an error. An import line that brings a whole file leaves the language
  (F5i, L2).
- Effects. An effect that nothing answers is a hole of the same kind. Where the file
  that holds `main` performs it in its own text, the person has asked for it, so
  `print("Hello\n")` gets `~> stdout_console`. Mentl knows that this handler reaches
  the host by its type, whose row holds `WASI`, and by no list of names. A model or a
  recording is offered beside it. Where the effect arrives through another file,
  Mentl writes nothing: it says the path the effect takes, and asks. So no program
  gains a power until a person has said yes (L2).
- Terminal and page share one loop (Morgan, 2026-12-26). Both sit over
  `src/session.mn`'s forked-arena execution (`㊲`). Commands that only verify or
  emit (`mentl check`, `mentl compile`, `mentl query`) never mutate files on disk
  and print the exact edge lines with the `mentl tighten` or `mentl accept` command
  that writes them. At a terminal, `mentl run` treats missing imports and
  unanswered `main`-file effects as edge holes: when every missing edge has one
  unique proven completion (and any `WASI` handler answers an effect performed in
  `main`'s own file), `mentl run` fills those edges in a forked arena, runs the
  program at once without modifying the file on disk, and prints the synthesized
  edge lines with the command to save them. When two candidates tie or a `WASI`
  effect enters through another file, `mentl run` prints the path and the numbered
  proven choices (real host, recording, or pure model) just as the page does (L2).
- Handlers. A handler counts where it is installed and nowhere else. One that nobody
  installs changes no cost, no claim and no type (K4).
- Values and lowering. A module value is computed only where something `main`
  reaches reads it, so importing a file runs nothing, and what a program does first
  is written in `main`. Lowering takes the declarations that a run can reach and no
  other, so unused code that is broken never enters it. Both are built (pin 720). An
  unused addition still moves the numbers that stand in the emitted names. Once a name
  is minted from what it names, the module comes out byte for byte the same (K3a).
- Mistakes and blame. A mistake in what `main` does not use is told in one line, and
  stops nobody. `mentl check FILE` still fails on a mistake anywhere in FILE, and
  `mentl check` on one anywhere in the project (built, pin 720). A mistake in the text
  itself, such as a bracket left open, counts for every line from the declaration above
  it to the next one. The parser reads on behind it by a guess, and what stands there
  may have been meant as a part of that declaration. What a function's code demands of
  its parameters is a fact on that function, and each call is asked it where it stands.
  So a bad caller that nothing uses does not break `main`, and `mentl check` blames the
  call and not the function (built, pin 721).
- Missing cases. SYNTAX asks that every value a case split can meet reach an arm,
  and a value that nothing builds is never met. So a constructor added to a type is
  told at each case split without an arm for it, and refuses a `main` build once
  something `main` reaches builds one, naming where. An operation added to an effect
  is the same at a handler, once something performs it. Under `mentl check FILE`,
  whose reach starts at every declaration of FILE, or in a library with no `main`,
  every constructor counts as built — so adding a `main` smoke test to a module
  never weakens `mentl check`. Any sum type crossing `image_resume` counts all of
  its constructors as built. And lowering (`arm_pat_lowered`, `src/lower.mn`) omits
  the final arm's runtime tag check **only** when the written arms cover every
  declared constructor of the type; whenever `F5m` excuses an unbuilt constructor,
  the final written arm keeps its tag test and an unmatched tag traps, making silent
  tag confusion impossible (F5m). The gain is that nobody writes a made-up value for a
  case that is never met. The cost: where one person builds a `Box` and another,
  elsewhere, writes a match without an arm for it, each of their programs builds, and
  the two together do not.
One gate at the root asks one question: can `main` get there? It refuses a mistake, a
`??`, an open claim (⑮), a row nobody decided (㉛), an effect nobody answers and a
missing case.
What the rule leads to is something no language read for it does. A person or an agent
changes one thing, and Mentl says everything that changed because of it: the names
that are newly used, what the program can newly do and which handler lets it, and the
promises that were gained or lost. It proves that nothing else changed (L8). Then many
people can add to one project all day, no addition breaks a program that does not use
it, and an upgrade is read as what it does to a program. Unison comes nearest,
by its own pages: it names each definition by a hash of what it holds, so it knows
what a change touches. It keeps a program in a database of code and not in text files,
and those pages show no way to state what a program never does. Flix puts a default
handler for the host around `main` without a word, where Mentl writes it on the page.

**㊸ What may be done with a value is said on the value, and letting an answer out is
an effect** (Morgan, 2026-12-31, of a secret written as a promise on its value: "Hmm..
sounds cool.. what's the most Mentl-way to do it?" The form is the builder's answer, and
he reverses any part by saying so; not built). A login page:

```
type Password = String with !Console

handler vault(password: Password) with left = 3 {
  ask(question) => resume(left > 0 && reveal(question(password))) with left = left - 1,
}

fn login(guess) = if ask({ p => p == guess }) {
  print("welcome\n")
} else {
  print("wrong password\n")
}
```

- The promise. `String with !Console` says that the program tells `Console` the same,
  whatever text stands there. A rule behind `where` says what a value is, and whoever
  makes the value owes it. A clause behind `with` says what may be done with it, and
  whoever uses it owes that. It is the clause a function takes, since to use a function
  is to call it, and `ref` is one already: `!Mutate` on one parameter (⑤). It stands in a
  `type` declaration alone, as a rule does, because a `with` behind a function's answer is
  the function's own. No label is made up and no output is marked. `Password` and `String`
  stay interchangeable, so a password is compared, measured and stored as the text it is.
- The proof. The evaluator reads what depends on the value, what a condition chose as well
  (§11.2). It is asked at every operation of `Console` that `main` reaches, so no output
  can be forgotten, and a program that promises nothing pays nothing. `with !WASI` is the
  widest promise: nothing that depends on the value leaves the program by any door,
  whichever handlers are installed.
- Letting an answer out. `reveal(v)` is `v`, freed of what it promised, and it performs
  `Reveal`. The promise then holds as long as each `reveal` answers the same. The effect
  reaches `main` as `Alloc` does, so `with !Reveal` proves that a library lets nothing
  out, and `refs of reveal` lists each place where a person's word stands in for the
  proof. A handler on the way can count such answers or write them down. It cannot hide
  one: an arm that says `reveal(v) => resume(v)` hands back a value that still keeps its
  promise.
- The handler keeps the secret. The rest of the program asks about the password and never
  holds it, so the program has one `reveal`, beside the count that limits it. Without the
  promise and without `reveal` this program runs today, where each question is declared to
  perform nothing (tests/micros/mn-secret-stays-in-its-handler.mn).
- Before anything is promised. The caret says of a value where it goes ("goes to Console,
  through `print` at 12:3"), and `mentl teach` offers a promise that already holds. So
  Mentl never guesses which text is a password.
- What it leaves out. How long a run takes is not covered. A run that stops or never ends
  because of the value says something by that, which `!Trap` and `!Diverge` rule out. And
  what a value was made from is a fact about the value, as with a command that must not
  come from what a stranger typed. So that stays a rule behind `where`, as today's labels
  are (⑥), and no better form of it is chosen yet.
- What others do (read 2026-12-31). Jif writes in a method's head whose authority a
  release uses, and Almeida Matos and Cederquist compute a program's "declassification
  effect" (arXiv 1901.01111), so a release that shows is not new. Rust's `secrecy` and the
  `Classified` type of a Scala 3 library (arXiv 2603.00991) put the text in a box. The
  first opens by a call that no signature shows. The second is worked on by pure functions
  alone, and opens by a `reveal` that needs a permission.

**㊹ A gate serves the design, and a mechanism the design replaces is replaced whole**
(Morgan, 2027-01-01: "If the 'gates' that we've put into place before have now been
outgrown and are now actually just holding back progress on just … getting rid of the
… incorrect implementations of … the architecture and … code that should be making up
this project, and actually just replacing it outright with the proper clean … design as
a whole. Like, then just … do what you need to do". The form is the builder's, and he
reverses any part by saying so.) F5l repaired one rule inside the verifier's walk over
the syntax, which ㉞ deletes, and took about fifty builds. The checks that stopped it
were right: the page's comparison of a session with a fresh compile found two mistakes in
it. What held the work back was the order, which put that repair ahead of the walk's
replacement, and one limit: K7b, which deletes such a walk, was built on 2026-12-17 and
did not land, because it moved the board's count of places that can trap and the limit
could not rise. So:
- A mechanism that ㉞ or §7 names for deletion is not repaired. A wrong answer found in it
  is written into §7 with its program and is a test of what replaces it. A false proof
  that a program in `examples/`, `lib/` or the wheel reaches is still fixed first (§11).
- The replacements stand first in §11.B: each value's place in its type (K7b, K7c), and
  lowering keyed by handle (K3a) ahead of the names that are built on it. Lowering as
  columns with the evaluator over it (K3b, §11.2) and a declaration's face (K2) follow
  as soon as what they read stands.
- The checks that say whether the compiler is right are kept whole: the fixed point,
  every fixture's contract, the crown, a session compared with a fresh compile, the
  formatter and the documents' check. No hook is skipped.
- A count of what a replaced mechanism printed does not refuse its replacement. The
  board's counts of open claims, claims left open at calls, places that can trap and
  values not placed are each what a walk beside the judgment printed. A landing that
  replaces such a walk prints each count before and after, reads the sites that moved,
  and sets the limit at what it measured. Its commit names the count and the mechanism
  on a dated `# replaced` line of tools/verify-baseline.txt, and the commit gate takes
  the rise from that line (CLAUDE.md, "The hooks").
- A box says its law in one sentence, the programs that test it and what it deletes.
  What a build teaches is written into the box before the next build.

**㊺ A store through an address is a store into the value it names, and no file is
exempt from proof** (the builder, 2027-01-02, at Morgan's word that what the most
advanced and powerful system would want decides; he reverses any part by saying so;
not built: K7c, and N1 for its last part). The question was whether a program's own
code may store through an address, or only the library and a file that states it.
Rust's `unsafe` and Blood's `std.Unsafe` take the second form: a marked part of the
source where the compiler stops checking and a person reviews. Inside it nothing is
known, so every proof that touches it rests on that review (§0.1). Measured on pin
721:
- The row already says a raw store. `fn poke(r) = store_i32(addr(r), 0)` is
  published as `poke(ref r: a) with Cast(a) + MemoryWrite + Mutate`, and `with
  !Mutate` and `with !MemoryWrite` each refuse it, naming the store.
- A claim about the value does not read it. Over `let r = {den: 5}`, `poke(r)` and
  then `100 / r.den` check with nothing said, and the run stops with "integer divide
  by zero" (§7).
- The compiler's whole program stores through an address at 79 places: 58 in the
  library (lists 25, strings 11, io 11, json 6, persist 4, fs 1) and 21 in the
  compiler (`mentl query src/main.mn "refs of store_i32"` and the four like it). It
  makes an address from a number at 3 places and takes a value's address at 1.
  Lesson 11, the grid controller and Wasatch name no such operation in their own
  files, and lesson 12 names `addr` twice, for the image it saves.

So:
- No file, folder or keyword is exempt from proof, and none is privileged. What a
  function does to memory stands in its row, as every effect does. The promise that
  it never stores through an address is a negation, `with !MemoryWrite`, on a
  function or on an import line (§11.4), proven through every call.
- An address has the place of the value it was taken from (K7b). A store through it
  is a store into that value, and every claim about the value reads it as it reads a
  `list_set` (K7c).
- An address made from a number names no value of the program. It is read as any
  memory, so the claims around it stay open, and an open claim is to refuse the
  build (T1c). Its final form is MENTL_MEMORY.md's third reading: memory outside the
  program's values, a chip's registers or a buffer the host owns, is a memory kind
  that a handler installs, and the program is handed a value whose place is that
  kind. No program then writes `word_addr`. That form is settled at N1, with the
  board attached.
- The library's stores are where a list's header and a string's bytes are laid out
  by hand. They are judged as any other code is, and M8 and M9 take most of them
  away, since layout is to be a projection.

**㊻ `main`'s head is the program's interface, and each host shows it in its own
way** (the builder, 2027-01-02, at Morgan's word that what the most advanced and
powerful system would want decides; he reverses any part by saying so; not built:
R4). A parameter list is a product with names and defaults (SYNTAX, "Labeled call
arguments"), and a command line is a call of `main` that a person writes at a
shell. So `fn main(moons = 1, rings = false)` is run as `orbit --moons 3 --rings`.
- The text follows the five kinds of value (§3). A product's field is a flag, and
  its default is what a flag left out means. A sum's constructor is a command, as
  `check` is in `mentl check FILE`. A list takes the words that are left, an
  `Option` may be left out, and a `Bool` is a flag with nothing behind it. So
  `main(argv)` is the case of one list of text, and no second form.
- Nobody writes a parser and nothing is annotated. Reading text into a value of a
  type is a fold over the type, the reverse of the fold that prints a value (§5.U).
  The same fold reads JSON, so a program can be offered to an agent as a tool whose
  schema is `main`'s head and whose row says what it can do.
- A word that is no value of its parameter's type, a 13 for a `Month`, ends the run
  before `main` starts. The message names the parameter and its rule, as a missing
  environment variable is named today. This is the one test that the medium writes
  from a type (§4⑮). It stands where text from outside becomes a value, and its
  other arm is fixed: the run does not start.
- `orbit --help` prints the head, with the comment on each parameter.
- A `??` and a parameter of `main` are the same thing (§4㊲): a value chosen from
  outside before the program's first step. A hole is a parameter that has no name
  yet, so `mentl run FILE:L:C ANSWER` and `orbit --moons 3` are one mechanism, and
  the page can draw a parameter that has a range as a dial (H5).
- On the component target `main`'s head is the type of what the program exports, as
  `main`'s row is the list of what it imports (§11.14).

Measured on pin 721: that `main`, printing both values, is refused with
E_ShapeUnprovable twice, since a default does not decide the type of a parameter
that no call fills. 85 fixtures take a `main` parameter whose type nothing decides
(`battery_root_bounds`, src/board.mn). The compiler's own verbs are a sum of 31
constructors (`EntryVerb`, src/cli.mn), and a function written by hand for each
reads its words (`check_verb_args`, `run_verb_args`). What `main` answers to whoever
ran it is still Morgan's question (the opening screen).

**㊼ A use of a value has a place of its own, and the value's place flows into it**
(the builder, 2027-01-02, at Morgan's word of that day that the session judges whether
each mechanism is what the ultimate language would have; he reverses any part by saying
so; not built: K7d). ㉝ joins the places of two values wherever they meet. That is the
right rule where memory is written in place, and the wrong one where a value only meets
another. The whole program, saved as p3.mn, on K7b's candidate (2027-01-02):

```
let shared = [9, 9]

fn pick(c, xs, ys) = if c { xs } else { ys }

fn main() = {
  let a = [1, 2]
  let b = [3, 4]
  let n = len(pick(true, a, b))
  let local = [5, 6]
  let m = if n > 1 { len(local) } else { len(shared) }
  let eq = if local == shared { 1 } else { 0 }
  let _ = list_set(a, 0, 7)
  let _ = list_set(local, 0, 8)
  n + m + eq + len(b)
}
```

The caret at `a` in its store says "Memory: made at p3:8:11, or made at p3:9:11": one
call of `pick` made `a` and `b` one place, so a store into `a` is read as a store into
`b`. At `local` in its store it says "made at p3:1:14, or the module value at p3:1:5, or
made at p3:11:15": one comparison made `local` the module value's place, so a store into
a list that `main` made is read as a store into memory older than `main`. In lesson 3,
lesson 11, the grid controller and Wasatch, 88 to 95 of the 324 to 359 nodes that make
memory share a place with memory from outside their function. That was counted by a
trial question of 2027-01-02, which is not kept, because it ran out of memory on the
compiler's own source. So:
- A reference to a name has a place of its own, and the place of what it names flows
  into it. The places inside, a list's elements or a record's fields, stay the ones the
  name has.
- Two places are joined only among uses, and where memory is written in place, since a
  store through one name must be seen through every other. So a value that only meets
  another is never changed by the meeting: the two uses are joined, and the two values
  are not.
- A place holds what flows into it, so a reader follows the flow back. Whether two
  values can be one memory is whether what flows into them overlaps, and never whether
  they hold one place. The readers K7b built ask it that way already.
- A function's signature says, for each of its places, what the function made there and
  which of its own places flow into it. Each use copies that, as it copies the
  signature's types (㉜).
- Any memory flows forward alone, so a value that met an unknown one stays known.
It is the smallest rule that gives the judgment a direction: unification stays as it is,
and only a use of a name is new. What others do, as the builder recalls it and has not
read again for this: Das joins below the top level and keeps the direction of an
assignment at the top ("Unification-based pointer analysis with directional
assignments", PLDI 2000); Cyclone lets a longer-lived region stand where a shorter one
is expected; and Rust's borrow checker solves subset constraints between the sets of
loans that two lifetimes name. K7d's box reads them before it is built.

Decisions about method are written in CLAUDE.md and not here: the work runs
as boxes, a change that measures wrong is fixed forward, a cost ceiling
bends only by a dated allowance, work kept only on a session's machine is
not kept, main follows every green pin, what a session reads, and the five
operators checked at every landing.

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
· `render` (a type, a row, a reason and a report as a person reads them)
· `lexer`, `parser` (the text boundary) · `infer` and the 39 files under
`infer/` (the judgment, the one writer) · `env` (the scope) · `intern` · `own`
(ownership grades) · `verify` (refinements, the value walk, obligations) ·
`egraph` · `derive` (derivative
readings) · `lower`, `backends/wasm` (the projection to WAT) · `backends/folds` (the
functions that compare, order, hash, print and move a value) · `asm` (WAT to
bytes) · `driver` (the module DAG and layers) · `pipeline` (handler stacks,
diagnostics) · `format` · `query`, `cursor`, `cursor_transport`, `space`,
`mentl` (the reads: the facets, the eight aspects, the View, the gradient) ·
`synth_proposer` (the ??-fan) · `answers` (a program with
each answer written at its `??`) · `rename` (a rename, one write at a
declaration) · `move` (a declaration moved to another file) · `rewrite` (an
edit judged again before it is written, shared by the two) · `order` (the walk
that puts what is needed before what needs it) · `groups` (which declarations
of a file belong together, and what one file uses of another) · `reach` (how a
program leads to each of its declarations, and so what it uses) · `rings` (files
that import each other) · `roots` (where a module's file can stand, and how one
file names another) · `imports` (what a program's import lines lack, and a file's
text with it added) · `board` (the standing bounds) · `sections` (the map that
reads the documents by part) · `cli`, `main` (the verbs) · `session` (one process
holds one program and answers every command from it) · `lsp`, `mcp`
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
2026-11-10 are in this file's history, at commit eefdcaaa. A count written
here names the pin it was read on, and the command beside it prints
today's. A gate that did not run counts as unknown, never as passing.

**Programs the check accepts and the run breaks.** `mentl check` accepts
each program below and `mentl run` shows the break. An entry names the pin
it was last run on and what closes it. Where a program was not kept, the
entry describes it well enough to write it again as the failing test of
the landing that closes it.

- A function that a handler kept, or that another function stored, is not asked for what it
  demands. In each program below `mentl check` says nothing, and the run stops with
  "integer divide by zero" (exit 134; pin 719, 2027-01-01). Each opens with the same three
  declarations and goes on as its line says.

  ```
  type Positive = Int where 0 < self

  fn inv(n: Positive) with !Trap = 100 / n

  fn succ(n) = n + 1
  ```

  - An operation answers it: `effect Pick { pick(one: Bool) -> f }`, `handler picks {
    pick(one) => resume(if one { succ } else { inv }), }` and `fn main() =
    pick(false)(0) ~> picks`. Which handler answers a perform is not asked where the answer
    is called (§11.B, K4).
  - One of two handlers answers it: `effect Give { give() -> f }`, `handler plain { give()
    => resume(succ), }`, `handler strict { give() => resume(inv), }`, `fn call(n) =
    give()(n)` and `fn main() = (call(3) ~> plain) + (call(0) ~> strict)` (K4).
  - A handler keeps it and hands it back: `effect Keep { put(v: a) got() -> a }`, `handler
    keeping with kept = succ { put(v) => resume() with kept = v, got() => resume(kept), }`,
    `fn through(f) = {`, `put(f)`, `got()(0)`, `}` and `fn main() = through(inv) ~>
    keeping` (K4 and K7c).
  - Another function puts it into a list: `fn put_in(cell, f) = list_set(cell, 0, f)` and
    `fn main() = {`, `let cell = [succ]`, `let _ = put_in(cell, inv)`, `cell[0](0)`, `}`.
    Which functions a value can be is asked by a walk of its own (`fn_leaves`,
    src/infer/channel.mn), and it takes the list for what it was built with. A list of
    numbers is told (K7c).
  - The same where the list stands at the top of a file: `let hooks = [succ]`, `fn swap_in()
    = list_set(hooks, 0, inv)`, `fn run_first() = hooks[0](0)` and `fn main() = {`, `let _ =
    swap_in()`, `run_first()`, `}` (K7c).
- Some stores into a list, and every store into a record, still go unseen. In each program
  below `mentl check` says nothing about the 0, and the run stops with "integer divide
  by zero" (exit 134; pin 719, 2027-01-01). A list is asked of the function that made it
  or was handed it, and of every function nested in that one (`memory_frame`,
  src/verify.mn). Nothing says yet which list a function value or a record holds, that a
  function value runs after the function that made it has ended, or which value an address
  names. Where a value's memory was made says each, and that is K7c's fact (§11.B).
  - A function value writes the list that it holds: `fn zero_then(xs, n) = {`, `let _ =
    list_set(xs, 0, 0)`, `n`, `}`, `fn keeping(xs) = zero_then(xs, ??)` and `fn main() =
    {`, `let xs = [4, 5]`, `let f = keeping(xs)`, `let k = f(0)`, `100 / xs[0] + k`, `}`.
    With `fn keeping(xs) = { n => zero_then(xs, n) }` it is the same.
  - A list that a record holds is written by its first name: `type Positive = Int where 0 <
    self`, `type Bag = {items: [Positive], n: Int}`, `fn zero(xs) = {`, `let _ =
    list_set(xs, 0, 0)`, `0`, `}`, `fn share(b: Bag) = if 0 < len(b.items) { 100 /
    b.items[0] } else { 0 }` and `fn main() = {`, `let xs = [4, 5]`, `let b = Bag{items:
    xs, n: 1}`, `let _ = zero(xs)`, `share(b)`, `}`.
  - A caller writes after a function literal took the list: `fn mk(xs: [Positive]) = ()
    => 100 / xs[0]` and `fn main() = {`, `let xs = [1, 2]`, `let share = mk(xs)`, `let _
    = list_set(xs, 0, 0)`, `share()`, `}`.
  - A caller writes into a list it was answered, which a handler's function reads too:
    `effect Keep { keep(f: () -> Int), call() -> Int }`, `handler keeping with kept = ()
    => 1 { keep(f) => resume() with kept = f, call() => resume(kept()), }`, `fn mk() =
    {`, `let xs = [1, 2]`, `keep(() => 100 / xs[0])`, `xs`, `}` and `fn main() = {`, `let
    ys = mk()`, `let _ = list_set(ys, 0, 0)`, `call()`, `} ~> keeping`.
  - A record is written through its address: `import memory` and `fn main() = {`, `let r
    = {den: 5}`, `let _ = store_i32(addr(r), 0)`, `100 / r.den`, `}`. No store into a
    record is looked for at all.
- `with !Mutate` holds over a function that writes the list it was handed. The whole
  program, on pin 719 (2027-01-01):

  ```
  effect Keep {
    put([Int])
    poke()
  }

  handler keeping with kept = [0] {
    put(xs) => resume() with kept = xs,
    poke() => {
      let _ = list_set(kept, 0, 9)
      resume()
    },
  }

  fn quiet(ref xs) with !Mutate = {
    put(xs)
    poke()
  } ~> keeping

  fn main() = {
    let xs = [1, 2]
    quiet(xs)
    xs[0]
  }
  ```

  It checks clean and exits 9, where a function that writes nothing older than itself
  would leave the 1. Whether a state can be older memory is asked of the value the state
  starts at, and never of what an arm writes there (`older_than_frame`,
  src/infer/store_notes.mn; §11.B, K7c).
- A function written into a handler's state is not asked what it demands at a call that
  stands before the write. The whole program, on pin 719 (2027-01-01):

  ```
  type Positive = Int where 0 < self

  effect Ask {
    ask() -> Int
  }

  fn inc(x: Int) -> Int = x + 1

  fn inv(n: Positive) with !Trap = 100 / n

  handler holding with kept = inc {
    ask() => resume(kept(0)) with kept = inv,
  }

  fn main() with !Trap = (ask() + ask()) ~> holding
  ```

  It checks clean, and the run stops with "integer divide by zero" (exit 134).
  `kept(0)` is judged before `inv` is, and nothing asks it again once the arm is judged
  (§11.3, a handler is a judgment unit).
- An `Int` is 32 bits wide, and arithmetic that needs more wraps around with
  nothing said. The whole program, on pin 702 (2026-12-23):

  ```
  import io

  fn factorial(n) = if n <= 1 { 1 } else { n * factorial(n - 1) }

  fn average(a, b) = (a + b) / 2

  fn main() = {
    let squares = range(1, 2001) |> map({ n => n * n }) |> sum
    let month = 30 * 24 * 60 * 60 * 1000
    print_string("{squares} {month} {factorial(13)} {average(2000000000, 2000000002)}\n")
    0
  }
  ```

  It checks clean and prints `-1626300296 -1702967296 1932053504 -147483647`,
  where 2668667000, 2592000000, 6227020800 and 2000000001 are right. The
  verifier reads a sum that can wrap as a word nothing bounds, so no claim is
  proven wrongly by it, and claims that hold of whole numbers are left open
  (§4㊳; §11.B, F15).
- A `!Trap` recursion a million calls deep stops with "call stack
  exhausted": running out of stack is a trap that no row shows (§11.2).
- A handler of `trap` takes `Trap` out of the row while `trap` still stops
  the machine, so `main with !Trap` over a deliberate trap is accepted and
  the run stops (§11.12). Its arm never runs either: `(trap() + 3) ~>
  soft` under `handler soft { trap() => 7 }` builds, `mentl where FILE
  trap` answers `->0`, and the run stops where 7 is the install's value
  (2026-12-18, pins 695 and 696).
- A function that picks a member of its own recursive group in an `if`
  publishes none of that member's effects. With `fn r(n) = { let pick = if n
  > 0 { asking } else { pure_one }`, then `pick(n) }`, and `fn asking(n) =
  ask() + r(n - 1)`, `quiet() with !Ask = r(5)` is accepted, `mentl where`
  prints `quiet() -> Int with Diverge`, and the run performs `ask` (pin
  687, 2026-12-11). The verdict depends on source order: of the four
  orderings of the two declarations and the two branches, only `asking`
  declared first and named in the first branch is refused. The compiler's
  own source holds the same disagreement: `mentl why src/main.mn free_in_ty
  Mutate` follows `free_in_ty` to the store `cell_seen` makes, while
  `mentl why src/main.mn free_in_params Mutate` answers that it never uses
  Mutate, though `free_in_params` calls `free_in_ty`. `row_kept_by_exit`
  (src/infer/unify.mn), the test that keeps a use from binding a member's row,
  covers two open rows and not a member's row meeting a closed one (§11.B,
  T2).
- A refinement claim left pending is assumed by its callee and checked
  nowhere when the program runs, so a read it proves can read outside its
  list; Morgan decided on 2026-11-12 that a program holding such a claim
  does not build (§4⑮), which is not built (§11.B, T1).
  tests/micros/mn-witness-proven-read-stops.mn is such a program: `mentl
  check` tells its claim `0 <= k - 3` as open, and it builds. A sum that
  can wrap was one until pin 721, which refuses the call that wraps it
  (tests/micros/mn-sum-that-wraps-refuses.mn).
- Four wrong programs are told as open and still build, and pin 720 refused the first
  three at their 0 (pin 721, 2027-01-01). The first three open with `type Positive = Int
  where 0 < self` and `fn inv(n: Positive) = 100 / n`, and each run stops with "integer
  divide by zero" (exit 134).
  - `fn main() = [inv] |> map({ f => f(0) }) |> sum` is told "pending comparison 0 < self"
    at the pipeline.
  - `fn main() = [{f: inv}] |> map({ o => o.f(0) }) |> sum` is told the same.
  - Over `type Ops = {f: (Int) -> Int, n: Int}`, `fn succ(n) = n + 1` and `fn with_f(o, g)
    = {...o, f: g}`, `fn main() = [with_f(Ops{f: succ, n: 1}, inv)] |> map({ o => o.f(0) })
    |> sum` is told it twice.
  - `fn share(n) = 100 / n`, `fn when_some(f, x) = if x >= 0 { f(x) } else { 0 }`, `fn
    go(n) = when_some(share, n)` and `fn main() = go(0)` is told "pending precondition n !=
    0 where n >= 0, which `go` needs", at `go(0)`, though the 0 written there breaks it. Its
    run stops with "the divisor is 0" (exit 134). Pin 720 left this one open as well.
  What a function that was handed over needs is told as open wherever the code around its
  call is not sure to run, and a stage may call its function never. The value written
  there is wrong in every run that reaches it, so a refusal is right (§11.3; until then T1c
  refuses the build).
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
  The cause is `apply_put_to_dests` (src/infer/store_calls.mn). It records a store
  whose target is a named fresh list or a parameter, and for the six other
  kinds of target it records nothing and marks no list as changed. The
  compiler's own module is the same under both pins, so the compiler is
  not exposed. The first of the six, whole, on pin 721 (2027-01-01):

  ```
  import arena

  fn main() = {
    let old = [[0]]
    let k = {
      let fresh = [[[9]]]
      let get = () => fresh
      let _ = list_set(get(), 0, old)
      let _ = list_set(fresh[0], 0, [1, 2, 3, 4, 5, 6, 7])
      0
    } ~> arena
    k + len(old[0])
  }
  ```

  `mentl check` says nothing about the store, and the run exits 0. Without the `~>
  arena` it exits 7, which is right: the arena gave back a list that `old` still
  points to, and its memory reads as zero (§11.B, K7c).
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
  what the answering arm resumes with (`answered_targets`,
  src/infer/store_targets.mn).
  Changing those two answers of `root_of_stop` on 2026-12-06 left both
  programs building. Probe lines in the label check (2026-12-07, pin 682)
  showed why: the store's target, the operation's answer, is placed at
  the install, and the arm's parameter `xs` at itself, never at the list
  the perform handed the arm, so the store meets no read and is dropped
  (§11.B, K1b, a test of K4 and K7). Both still build on pin 714 and run to 8.
- The label check misses routes through handlers and stored data
  (found 2026-12-06, each run again on pin 714 on 2026-12-26). The programs
  share five lines: `effect Trust { untrusted(v: String) -> Bool }`, `type
  Untrusted = String where untrusted(self)`, `type Trusted = String where
  !untrusted(self)`, `fn read_cmd() -> Untrusted = "rm -rf /"` and `fn
  exec(cmd: Trusted) = len(cmd)`. Each passes `mentl check` with no message
  about the label, as the two above do. Its run hands `exec` the untrusted
  string (exit 8), or a constant that the untrusted string chose (exit 2):
  - an arm that stores into the list its operation is handed, `put_in(xs,
    v) => { let _ = list_set(xs, 0, v) resume() }` with `put_in(cmds,
    read_cmd())` and then `exec(cmds[0])`, also with the handler
    installed around the whole body (K1b, as the two above, since an arm's
    parameter is placed at itself as memory; the store is K4a's as well);
  - implicit flows through stored data: a state set to "rm" or "ls -l" by
    a branch on `read_cmd()`, in the body through `put` or in the arm,
    and then answered to `exec`; a constant stored over `cmds[0]` with
    `list_set` under such a branch, and `exec(cmds[0])` after it; and an
    arm that resumes the body, which then calls `exec("ls")`, only when
    its configuration or its state, holding the untrusted string, equals
    "rm -rf /" (K1f). The same choice made through a let's value or through
    a record, pair or list built in the branch is refused, and so is a
    resume decided by the operation's argument.
  Seven more are left pending, so they build and their runs leak, until T1c
  makes a pending claim refuse the build (pin 719, 2027-01-01): a sink handed
  to an operation and applied by the arm, `apply_to(f, c) => resume(f(c))`
  with `apply_to(exec, read_cmd()) ~> direct`; a let-bound function literal
  that calls the sink, as `map`'s stage over `[read_cmd()]` or with
  `read_cmd()` piped into it; such a literal in a record's field; such a
  literal as the first branch of a share; a split whose product fills the
  sink's slots; and a function value chosen by a branch on the untrusted
  string.
- A text that states it is a secret can be printed, and nothing says so. The whole
  program, on pin 715 (2026-12-31):

  ```
  import io

  effect Secrecy {
    secret(v: String) -> Bool
  }

  type Secret = String where secret(self)

  fn password() -> Secret = "hunter2"

  fn main() = {
    print("{password()}\n")
    0
  } ~> stdout_console
  ```

  `mentl check` says nothing, and the run prints `hunter2`. The label is asked about
  only where a parameter states its absence, as `log_line(line: Public)` does below, so
  each output that its author did not mark is open. No program in `examples/` states a
  label, and neither does the compiler (asked of 24 programs and of src/main.mn with a
  reporting build). A promise on the value needs no marked output (§4㊸; §11.B, R13).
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
  (§11.B, F9d).
- A field typed through an alias of a function type is read as pure
  (2026-12-07, pins 682 and 683). With `type Thunk = () -> Int` and
  `type Holds = Holds(Thunk)`, `fn call(h) = match h { Holds(f) => f()
  }` has no row, so `fn main() = call(Holds(() => op()))` builds with no
  handler of `E`, and the run stops with "a perform found no handler",
  naming `E`. Written `Holds(() -> Int)`, the program is refused with
  E_EffectUnhandled, which names the reader's call of `f`. No program in
  src/, lib/ or examples/ declares such an alias (§11.B, F9d).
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
  A leak that reaches the stage of a list is told twice as well (pin 719,
  2027-01-01). Over the labels of the next program and its `log_line`, with `type
  Entry = {line: Public, n: Int}`, `fn either(ok, a: Entry, b: Entry) -> Entry =
  if ok { a } else { b }` and `fn show(e: Entry) = log_line(e.line)`, the line
  `[either(password() == "hunter2", yes, no)] |> each(show)` is refused where
  `either` chooses the entry and again at the stage.
  A leak through two functions that call each other is told twice, and then once more
  as open (pin 721, 2027-01-01). Over the same labels and `Entry`, with `fn log_line(line:
  Public) = len(line)`, `fn ping(e, s, k) = if k == 0 { e } else { pong({...e, line: s}, s,
  k - 1) }`, `fn pong(e, s, k) = if k == 0 { e } else { ping({...e, line: s}, s, k - 1) }`
  and `fn main() = log_line(ping(Entry{line: "ok", n: 1}, password(), 2).line)`, `mentl
  check` refuses the value that `pong` writes, refuses the field read in `main`, and tells
  "pending negation !secret(...)" at the call of `ping`.
- A correct program is refused when a line opens with `[` after a `let`
  whose value is a function literal (2026-12-06, pin 681). In `fn main()
  = { let f = (c) => c + 1`, then `[f(2)] |> head }` on the next line,
  the parser reads `[f(2)]` as a subscript of the function literal, and
  `mentl check` prints "E_MissingVariable error: f" and "(Int) -> Int
  with Pure vs [a] — inferred from subscript receiver". After `let n =
  len("ab")` the same line starts a new statement and the program runs to
  2. SYNTAX says a newline separates statements and is transparent only
  around binary operators, so the parser misses a rule (§11.B, R8). The same
  happens below an `if` that has no `else`, with `(` as with `[`. The whole
  program, on pin 710 (2026-12-25):

  ```
  import io

  fn both(n) = {
    if n > 1 { print_string("more\n") }
    (n, n + 1)
  }

  fn main() = match both(2) {
    (a, b) => a + b - 5,
  }
  ```

  It is right and is refused: "E_TypeMismatch error: () vs (Int, Int) -> a
  with e — call to '<expr>'". Below a `match` the same line starts a new
  statement.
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
  enter it (§11.2).
  A program that answers `fail` itself meets this when a file cannot be
  written (2026-12-23, pin 701). The whole program:

  ```
  import fs

  import io

  handler said_as_one {
    fail(msg) => {
      print_string("failed: {msg}\n")
      1
    },
  }

  fn save(path: String) = fs_write_file(path, "x")

  fn report(path: String) = {
    save(path)
    print_string("went on after the failed write\n")
    0
  }

  fn main() = report("no-such-folder/out.txt") ~> wasi_filesystem ~> said_as_one
  ```

  `mentl check` accepts it. Its run prints "went on after the failed
  write", then "failed: cannot write `no-such-folder/out.txt`: no such file
  or directory", and exits 1. Only the second line is right. The call of
  `save` checks nothing, since the arm that answers the write is what
  performs `fail`, and `save`'s row names only the write.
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
  `mentl run` makes, each put under `~> proofs(ProofsWitnessed)`. The count
  is zero for the proofs a witness build checks, and it says nothing of the
  false proofs above, which a witness build does not check (§11.B, T3).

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
- `mentl check` itself stops with "call stack exhausted" (exit 134) on a handler whose arm
  installs the handler again and names what that install answers. The whole program, on
  pin 717 (2026-12-31):

  ```
  effect Ask {
    ask(Int) -> Int
  }

  handler counted {
    ask(n) => if n == 0 {
      [0]
    } else {
      let inner = {
        let _ = ask(n - 1)
        [5]
      } ~> counted
      inner
    },
  }

  fn main() = {
    let answer = {
      let _ = ask(2)
      [7]
    } ~> counted
    answer[0]
  }
  ```

  The walk that asks where a value's memory was made goes from the install to the arm
  and back again (`roots_walk_stops`, src/verify.mn). K7b deletes that walk (§11.B).
- Right programs that are refused, or that leave a claim open. Each opens with the
  `Positive` and the `inv` that head this section, and each was run on pin 719
  (2027-01-01).
  - `type Small = Positive where self < 10`, `fn over(f: (Small) -> Int) = f(5)` and `fn
    main() with !Trap = over(inv) - 20` is refused. No claim is left open, and the `Trap`
    is charged to `main` at the call all the same, since a function's written type keeps
    one row for every use (§11.B, F9d).
  - Over `type Maker = Maker(() -> a)`, `fn divided(m: Maker(Positive)) with !Trap = match m
    { Maker(f) => 100 / f(), }` is refused. What a declared type's argument says inside a
    function's type is asked of nobody, so nobody may rely on it (§11.B, T5b).
  - Over `handler asks(f) { ask(n) => resume(f(n)), }`, `fn main() with !Trap = (ask(5) ~>
    asks(inv)) - 20` is refused, since the arm is asked for every perform at once (pin 721;
    §11.B, K4).
  - `fn share(r) with !Trap = if 0 < r.den { 100 / r.den } else { 0 }` is refused, since a
    guard over a field is no fact about the field. With `let d = r.den` in front, and `d`
    in place of both reads, it is accepted (§11.3).
  - A value that is a choice is asked for the rule where it is chosen, and the condition
    around its use counts for nothing. `fn guarded(c) = {`, `let d = if c { 5 } else { 0
    }`, `if c { inv(d) } else { 0 }`, `}` with `fn main() = guarded(false)` is refused at
    the 0 (pin 721; §11.3). A parameter that stands there, whole or in a record, is asked
    with both conditions since pin 721.
  - Two functions that call each other keep their `Trap`. `fn even_sum(xs, i) = if i >=
    len(xs) { 0 } else { xs[i] + odd_skip(xs, i + 1) }`, `fn odd_skip(xs, i) = if i >=
    len(xs) { 0 } else { even_sum(xs, i + 1) }` and `fn main() with !Trap = even_sum([1,
    2, 3], 0) - 4` is refused, though no claim is left open (pin 721; §11.3).
  - An element is read as any element of its list, also at a place that is written out.
    `fn main() = {`, `let xs = [5, 0]`, `100 / xs[0] - 20`, `}` is refused, and so is
    `at_head(inv, [5, 0]) - 20` over `fn at_head(f, xs) = f(xs[0])`. With `let xs =
    list_set([5, 0], 1, 3)` the claim of `100 / xs[1]` is left open (§11.3).
  - What a call answers loses the condition that its code tests on the way: over `fn
    clamped(n) = if n < 1 { 1 } else { n }`, `inv(clamped(0)) - 100` leaves `0 < self` open
    (§11.3).
  - Any function can write a list that stands at the top of a file, so what is read from it
    is told as open, also in a program that stores nothing into a list. Over `let steps:
    [Positive] = [2, 4, 5]` the claim of `100 / steps[0]` is left open, and over `let table
    = [4, 5]` the function `fn share() with !Trap = 100 / table[0]` is refused (§11.B, K7c).
- A match whose literals cover every value its type allows is refused. The whole
  program, on pin 721 (2027-01-01):

  ```
  type Month = Int where 1 <= self && self <= 12

  fn quarter(m: Month) = match m {
    1 | 2 | 3 => 1,
    4 | 5 | 6 => 2,
    7 | 8 | 9 => 3,
    10 | 11 | 12 => 4,
  }

  fn main() = quarter(5) - 2
  ```

  `mentl check` answers "E_PatternInexhaustive error: match misses `_` — write its
  arm". SYNTAX asks that every value the scrutinee can take reach an arm, and a
  `Month` can take twelve. The check of arms reads the type's base and not its rule,
  so the author writes an arm for values that cannot arrive, and has to make up what
  it answers. Blood accepts this match (blood-lang.org, read 2027-01-01). The range
  that F15 works out for each value is what the check of arms reads (§11.B, F15).
- How a claim is decided is not one mechanism in four places (pin 721, 2027-01-01; K2 owns
  the first three, §11.B).
  - One verdict, `ClaimHanded`, stands for two facts: a claim left to the calls as a need
    (`left_to_calls`, src/infer/needs.mn), and a claim proven only through what the
    program's calls hand (`reask_of`, src/verify.mn). `mentl query FILE traps` says of both
    that the "claim is proven only through what the program's calls hand it".
  - After an edit, a session asks a claim again by another procedure than the one that
    judged it first (`claim_settled`, src/infer/callers.mn, beside `operation_owes`,
    src/infer/needs.mn, and `rule_decided`, src/infer/claims.mn). The two agree after each
    of the page's 93 test edits (`node ide/test-shim.mjs`), and nothing makes them one.
  - What a general function writes into a declared record is kept in a list of its own
    (`FieldWrite`, src/infer/ctx.mn), beside the needs that wait at a function's body,
    though it is a need of the same kind.
  - Whether a comparison in a type's rule is one of whole numbers is read from the types of
    its two sides, and a rule's declaration can be judged after a value was asked the rule.
    A whole constant on either side, or the value that the rule is asked of, says it then
    (`whole_numbers`, src/verify.mn). A rule that compares two other things still depends
    on which was judged first, which is read from the code and was not seen in a program.
    Statements are put in order by the names read off their text (`stmt_groups`,
    src/infer/binding.mn), so a program that declares a function named `list_index`, as the
    library does, has the library's `type WalkAt` judged behind its use (the page's test
    edit `subscript`, ide/edits.mjs; F5c).
- A rule about a length is left open even where the list or the text is written in place,
  so the right program and the wrong one look the same. Over `type Short = [Int] where
  len(self) < 3` and `fn short(xs: Short) = len(xs)`, `mentl check` tells "pending
  comparison len(...) < 3" at `short([1, 2])` and at `short([1, 2, 3, 4])` alike, and
  both build. A text under `type Pin = String where len(self) == 4` does the same (pin
  717, 2026-12-31). The lengths of a value written in place are known where an index is
  checked (`seq_lengths`, src/verify.mn), and a comparison does not read them
  (`LLength`; §11.3).
- A right program is refused where a value holds a secret beside a public part, and a
  match, a length or a stage stands between the value and the public part. The whole
  program, on pins 714 to 717 (2026-12-31):

  ```
  import io

  effect Secrecy {
    secret(v: String) -> Bool
  }

  type Secret = String where secret(self)

  type Public = String where !secret(self)

  type User = {name: Public, password: Secret}

  fn load() = [User{name: "ann", password: "hunter2"}, User{name: "bob", password: "swordfish"}]

  fn log_line(line: Public) = print_string("{line}\n")

  fn main() = {
    load() |> each({ u => log_line(u.name) })
    0
  }
  ```

  It logs two names and no password. `mentl check` refuses it at the `u.name` it logs,
  and says that the secret enters at the password that `load` writes. With one user in
  place of the list it is accepted. Each of these is right and is refused too, over the
  same declarations:
  - `log_line(names |> join(", "))` where `names` is `load() |> map({ u => u.name })`,
    and `log_line(all)` where `all` is `users |> fold("", (acc, u) => "{acc}{u.name} ")`;
  - a walk that logs `u.name` under `[u, ...rest]` and calls itself with `rest`;
  - `log_line("{len(users)} users")`;
  - `match lookup("ann") { Some(u) => log_line(u.name), None => log_line("nobody") }`,
    where `lookup` answers `Some(ann())` or `None`;
  - `log_line(name)` after `let (name, size) = ann() <| ({ u => u.name }, { u =>
    len(u.password) })`;
  - `log_line("fine")` in the first arm of a match over `("ok", password())` whose
    patterns are `("ok", _)` and `(_, _)`;
  - `log_line("{total} years")`, where `total` is `members |> fold(0, (acc, m) => acc +
    m.age)` over members who each hold a password as well;
  - `log_line(found.name)` after `let Some(found) = lookup(load(), "bob")`, where `fn
    lookup(users: [User], name) -> Option(User) = users |> find({ u => u.name == name
    })`; with `fn is_admin(u: User) = u.name == "root"`, `is_admin(found)`, which logs
    nothing; and `log_line(make(one_of_two, 1).name)`, where `fn make(f, n) -> User =
    f(n)` is handed a function that answers a user, since what such a function answers is
    read whole. Pin 715 accepted all three, since it took a written `-> User` for a
    promise about what chose the user. The leaks that pin 716 closed stood on the same
    promise (tests/crown/label-declared.transcript).
  A match learns which constructor stands there, and a length how many elements there
  are. The check counts each as learning everything the value holds (`dispatch_flow`,
  src/verify.mn), and it reads what a stage hands its function whole. Another program is
  refused because a path that grows with each round is read as the whole value: over
  `type Users = Nobody | And(User, Users)`, a function that calls itself down the chain
  and answers the last user's name. And one more logs nothing that the password decided:
  with `fn yes() = Entry{line: "yes", n: 1}` and `fn no() = Entry{line: "no", n: 2}` over
  the `Entry` above, `let picked = if password() == "hunter2" { yes() } else { no() }` and
  then `log_line("done")` is refused at both literals, since a field is asked what decided
  that the code building it runs. All of them are tests of the evaluator's reading of what
  a value depends on (§11.2). Until then a person can say what may be told in a function
  of its own, `fn name_of(u) -> Public = u.name`, and leave the type off a parameter that
  only looks at what it is handed, `fn is_admin(u)`. That is enough for the user whom
  `lookup` finds (tests/crown/sound-label-found-by-name.mn). It is not enough inside a
  stage such as `each`, where the check asks what decided that the stage runs its
  function, and reads the whole list for that.
- A label that a rule states of one field is told as open, whatever stands in the field.
  Over the labels above, `type Row = {line: String, n: Int}`, `type Clean = Row where
  !secret(self.line)` and `fn log_row(r: Clean) = print_string("{r.line}\n")`, the call
  `log_row(Row{line: password(), n: 1})` leaves its claim open, builds and prints the
  password (pin 717, 2026-12-31). A rule that states a number's range is decided there:
  under `type Few = Row where self.n < 5` a row that holds a 9 is refused. The label check
  reads a label of a whole value alone, and nothing is added to it: the evaluator reads
  what a value depends on (§11.2), and until then T1d refuses such a declaration. Today a
  person writes the label on the field's own type, `type Row = {line: Public, n: Int}`.
- A handler whose state starts at `User{name: "", password: ""}` leaves the claim of the
  first `""` open (pin 715, 2026-12-30). The cause has not been traced.
- The verifier reads no range through a division, and no `if` around a
  product. Measured on 2026-12-21 on pin 696 with `type Part = Int where
  0 <= self && self <= 1000`. `fn half(t: Part) -> Part = t / 2` and `fn
  guarded(t: Part) -> Part = if t < 500 { t * 2 } else { 1000 }` are left
  pending, and so are `t * t / 1000` and, over 0 to 30, `if t < 15 { t *
  60 } else { 900 }`. `1000 - t`, a chain of `if` that clamps a value, and
  a product of parameters whose declared ranges bound it are proven. The
  form that proves today gives the guarded value a name with a range of its
  own, `let early: Half = t` under `t < 15` (§11.3).
- Some of the compiler's unproven trap places still end in the library. No
  list stage can trap since F11c (pin 699), and since L5c (pin 700) neither
  can the walks that compare, split, search, sort and hash strings, nor
  `range`. What is left: the byte check in `push` and `list_set`; `head`,
  `rest` and `last` of a list that may be empty; a cut (`slice`, `str_slice`)
  whose bounds nothing states; and `trim`, `parse_int` and `smap_get`, which
  read by an index that no guard proves (§11.B, T1c with R1b). `mentl query
  src/main.mn "census silent-trap"` counts 601 places (pin 705), where pin
  699 counted 958.
- No census shape counts a list walk written by hand in place of a stage,
  nor a let-chain, so a landing can lower one of the board's counts by
  leaving the five operators. Between pins 674 and 679 the `|>` sites fell
  from 1,100 to 1,049 and the `match` sites rose from 6,769 to 7,109
  (`census`; §11.B, P7).
- Two functions stored in one field are accepted in either order since
  F9b (pin 683), when each is stored by a construction.
  tests/frontier/mn-stored-fn-effect-poly.mn, whose two functions' rows
  are unlike in both directions once the library's walk is proven, runs
  to 42, and a pure function stored before an effectful one runs to 43,
  in one function and in two (tests/frontier/mn-field-row-pure-first.mn
  and its twin). Three routes still refuse a correct program by binding
  a field's row too early. A nominal record's field refuses the pure-first
  program, naming the two rows the wrong way round, "the declaration
  says `with E`, and the code here uses Pure" (§11.B, F9d). A
  constructor used as a value, `[() => 1] |> map(Holds)`, or applied
  with a hole, `Cmd("pure", ??)`, before a direct construction of an
  effectful function is refused with "the declaration says `with Pure`,
  and the code here uses E", though no declaration says `with Pure`
  (§11.B, F9d). And a function value joined in an `if` with a pure
  function literal takes the literal's empty row: `fn pick(f, b) = if b
  { f } else { () => 1 }` refuses `pick(() => op(), true)` (§11.B, F9c).
  An arm that answers a function it makes is refused the same way:
  with `handler giver { give() => resume(() => op()) }`, `give()()`
  under handlers of `Give` and `E` is told "the declaration says `with
  E`, and the code here uses Pure" (2026-12-11, pin 687; §11.B, F9d).
  A recursive helper that calls itself with a pure function binds its
  function parameter's row at Pure: with `fn rec(f, n) = if n == 0 {
  f() } else { rec(() => 5, n - 1) }`, the arm `ask() => rec(() =>
  resume(1), 2)` is told "the declaration says `with Pure`, and the code
  here uses Alloc", the record its held resume builds (2026-12-18, pin
  696). The answer is 5, since the arm's function is never called; pin
  695 graded the resume as the stack return and answered 105 (§11.B,
  F9d).
- A claim about a handler's state that is judged before an arm writes that
  state leaves the `Trap` in the row, so `with !Trap` cannot rest on it
  (§11.3). Over
  `effect Count { tick() -> Int }`, the handler `counting with s = {den: 5, n:
  0} { tick() => resume(100 / s.den) with s = {...s, n: s.n + 1}, }` and `fn
  main() = ((tick() + tick()) ~> counting) - 40` leave no claim open and exit
  0, and `main() with !Trap` is refused (pin 719, 2027-01-01). Where an arm
  above the division writes the state, it is accepted
  (tests/micros/mn-part-stands-alone.mn). And so does a claim about a list
  that a nested function reads, or a function handed to a stage, since each
  can run after code that stands below it and the claim waits for that code.
  No claim is left open over `fn shares() with !Trap = {`, `let table = [4,
  5]`, `fn share() = 100 / table[0]`, `share() + share()`, `}`, nor over `fn
  shares(table: [Positive]) with !Trap = [0, 1] |> map({ i => if 0 <= i && i
  < len(table) { 100 / table[i] } else { 0 } }) |> sum`, and each is refused
  (pin 719, 2027-01-01). With the element taken out first, `let low =
  table[0]`, and `low` read in place of it, the first is accepted.
- `i32_or` and a signed shift over a value that is no constant are out of
  the verifier's sight, where a sum, a difference, a product, a mask and
  an unsigned shift carry both ends of their range. A call that answers
  300, passed where a byte is wanted, is left pending where the same
  constant written in place is refused, since a call's answers are read
  as values it may take (a scratch program, 2026-11-12; §11.3).
- Three kinds of program that cannot trap are refused under `!Trap`, because the
  guard that a callee's parameter carries is paid where it need not be (pin 719,
  2027-01-01; §11.3).
  - A rule that only a guard proved is read as owed. With `type Positive = Int
    where 0 < self` and `fn inv(n: Positive) with !Trap = 100 / n`, `fn share(m)
    with !Trap = if 0 < m {`, `let k: Positive = m`, `inv(k)`, `} else { 0 }` is
    refused. So is `fn half(m) with !Trap = inv(at_least_one(m))` over `fn
    at_least_one(n: Int) -> Positive = if n < 1 { 1 } else { n }`. Where the
    value meets the rule by itself, as in `let k: Positive = 5` and in
    `inv(at_least_one(5))`, nothing is paid.
  - A span does not say which operands it was computed from. With `type
    ValidOffset = Int where 0 <= self` and `fn at(xs, i: ValidOffset) = if i <
    len(xs) { list_index(xs, i) } else { 0 }`, `fn back(pos: ValidOffset) with
    !Trap = at([4, 5], pos - 0)` pays `at`'s guard inside `back`, whatever its
    caller proves.
  - A guard belongs to one parameter, so it cannot say that either of two
    preconditions would do. Over the same `at`, in `fn two(q: ValidOffset, r:
    ValidOffset, p) = if q <= p && r <= p { at([4, 5], p) } else { 0 }` the
    guard goes to `r`, and a caller that proves `q` alone is refused.
- What a declared type states of a field is a fact only where the value is a
  parameter of that type. With `type R = {den: Positive, n: Int}` and `fn
  inv(r: R) with !Trap = 100 / r.den`, each of these is right and is refused
  under `!Trap` (pin 721, 2027-01-01): `inv(R{den: 5, n: 1})`, and `100 / k`
  under `Circle(k) =>` over `type Shape = Circle(Positive) | Dot` (§11.B, T5b). A
  handler that keeps a `type Stack = Empty | Push(Positive, Stack)` as its
  state is refused too, at the arm `Push(top, more) => resume(100 / top) with
  st = more` (pin 714, 2026-12-26).
- What a general function writes into a declared record is asked at the use that says
  which record it is (pin 721). One right shape is told as open there: two functions
  that call each other and hand one value on, of which one writes it into the record
  (tests/micros/mn-record-update-between-two-functions.mn). A function that calls
  itself and changes the value in each round is told as open too, which is right for
  `fn walk(r, d, k) = if k == 0 { r } else { walk({...r, den: d}, d - 1, k - 1) }`:
  used once with an `R`, 3 and 5, it writes 3, 2, 1, 0 and -1
  (tests/micros/mn-record-update-by-a-general-function-open.mn; §11.2, the evaluator).
- What a handler's arm is handed is not read over the performs that hand it. Where
  the state `s` of a handler holds an `R`, the arm `put(d) => resume() with s =
  {...s, den: d}` leaves a claim open at `d`, though the program's one perform is
  `put(4)`. With the operation declared as `put(d: Positive)` it is proven (pin 705,
  2026-12-24; §11.3).
- A guard an arm writes over its handler's own state is not read as a
  fact. Inside an arm, `if 0 <= at && at < len(bytes) { byte_at(bytes,
  at) }` over the state field `at` is left pending, and the same guard
  over a local first bound to `at` is proven, as it is over a function's
  parameter (a scratch program, 2026-11-12; §11.3, a handler is a
  judgment unit). Where the value the state starts at breaks the claim,
  the correct program is refused outright (2026-12-31, pin 717). With
  `handler reader with place = -1`, the arm `let xs = [7, 8, 9]` and then
  `resume(if 0 <= place && place < 3 { xs[place] } else { 0 }) with place
  = place + 1` is told "`0 <= place && place < len(xs)` does not hold", at
  the read. Started at 0 it is left pending,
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
  refuses the module the compiler writes for `fn high(n: i64) = n / 65536`
  and for `fn twice(n: i64) = n + n` beside `if twice(3) == 6 { 6 } else { 1
  }`: an `i32` stands where an `i64` is expected (pin 702, 2026-12-23;
  §11.B, F15).
- The compiler's own source calls `str_eq` by name where SYNTAX says a
  developer writes `==` (`mentl query src/main.mn "refs of str_eq"`;
  §11.13).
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
  hole, meaning that its row is not known, and `carries` (src/infer/enters.mn)
  reads `None` as "does not carry" (§11.1).
- A branch that never returns leaves its function's claim open. With `type
  Count = Int where 0 <= self`, `fn or_stop(n: Int) -> Count = if n < 0 {
  trap() } else { n }` is left pending at `Count`, and so it is with
  `exhausted()`. Such a call has no value, so it gives the claim nothing to
  hold for. That an op never returns is known to src/infer/grades.mn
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
  - What a function that stands as the answer answers is not asked at the
    caret (§11.B, L5e; pin 719, 2027-01-01). With `type Positive =
    Int where 0 < self`, `fn inv(n: Positive) -> Int = 100 / n`, `fn zero() -> Int
    = 0`, `fn five() -> Int = 5` and `fn run(f: () -> Int) -> Int = inv(f())`, the
    caret at the hole of `fn main() -> Int = run(??)` offers `zero` as proven
    beside `five`, and `mentl run FILE:L:C` refuses the program with `zero` in it.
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
- Checking a program can double in cost at each level where a function wraps what it was
  handed. Over `fn l0(f) = f(5)`, `fn l1(f) = l0({ x => f(x) }) + l0({ x => f(x) + 1 })` and
  so on, each level handing the one below it two literals made around its own function,
  `l8(inv)` is checked in 0.29 seconds and `l10(inv)` in 0.84 (pin 719, 2027-01-01). Each
  literal is a function of its own, so the code below is asked about it once more. Where a
  function hands on what it was handed, the cost grows with the levels alone (§11.2, the
  evaluator's abstract instance).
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
- A correct program is refused where two functions that call each other pass a
  function on, one of them hands it to a function that forbids an effect, and
  the other performs that effect itself. The whole program, on pin 713
  (2026-12-26):

  ```
  effect E {
    op() -> Int
  }

  handler answers {
    op() => resume(5),
  }

  fn quiet(f) with !E = f()

  fn both(f, n) = if n == 0 { quiet(f) } else { other(f, n - 1) }

  fn other(f, n) = if n == 0 { op() } else { both(f, n) }

  fn main() = (both(() => 1, 2) ~> answers) - 1
  ```

  `mentl check` says at `other` that "a function quiet calls comes from here
  and uses E". The one function `quiet` calls is `() => 1`, so 0 is right. It is
  refused with `other` written first as well, and accepted where `both` calls
  itself in place of `other` (§11.B, T2).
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
  the first answer's filter memory (§11.12, §11.16). It also gets a division
  past the check, since the check reads the code in the order of its text. The
  whole program, on pin 718 (2026-12-31):

  ```
  effect Pick {
    pick() -> Int
  }

  handler both {
    pick() => resume(0) + resume(1),
  }

  fn body() = {
    let xs = [4, 5]
    let step = pick()
    let r = 100 / xs[0]
    let _ = list_set(xs, 0, 0)
    r + step
  }

  fn main() = body() ~> both
  ```

  `mentl check` says nothing, and the run stops with "integer divide by zero"
  (exit 134): the second resumption reads the 0 that the first one stored. With
  a list of its own for each resumption the answer is 51.
- A list built one element at a time costs 36 bytes an element, where a
  buffer filled at a known count costs 4 to 14: a stage's answer since F11c
  (pin 699), `range` and `sort` since L5c (pin 700). M8 writes the list in
  place (§4㉟, `[...out, x]`).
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
  (2026-12-09). One function of 4,000 `let`s took 0.9 seconds, 3.4 at 8,000
  and 19.5 at 16,000 (pin 702, 2026-12-23). No profile of either has been
  read (§11.6).
- Working out the words of a refusal can use up the memory. A declaration of
  src/format.mn was given a `with !Mutate` that its body breaks far below, by
  a call of the reader of text. `mentl query src/rename.mn reports` then
  stopped with "trap: memory is exhausted" (exit 134) while it looked for the
  chain of calls to name (pin 702, 2026-12-23): `carrying_children`
  (src/infer/enters.mn) asks of each part of each body on the way whether it carries
  the effect, and each asking resolves the rows below it again (§11.1(c),
  §5.O).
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
  shared line between two of its own (`$seg_refill` and `$arena_sweep`).
  Keeping is sound, and costs the branch's memory until the instance ends.
  The program, tests/frontier/arena/spawning-module-runs-the-body.mn,
  asserts only what holds on every run, and the landing that gives each
  instance a memory of its own closes it (MENTL_MEMORY.md, "Two
  memories").
- A resume does not restore host resources. Resuming on another machine
  and a session that outlives its process are open (§11.6). An image goes on
  only under the module that saved it, and a session writes a program with
  other node numbers in its names than a compile from nothing does, so an image
  saved by a program the page built is refused by the one a terminal builds
  from the same text (§11.8).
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
- Nor does a handler whose state starts at such a call. The whole program, on pin
  715 (2026-12-31):

  ```
  effect Ask {
    ask() -> Int
  }

  effect Give {
    give() -> Int
  }

  handler gives(n) {
    give() => if n > 0 { resume(n) } else { 7 },
  }

  handler keeps with kept = give() {
    ask() => resume(kept),
  }

  fn main() = (ask() ~> keeps ~> gives(5)) - 5
  ```

  `mentl check` prints nothing, and `mentl run` stops with "no global named
  `$_idx`", where 0 is right. A handler that reads the environment as it starts
  meets this, since `env_from_host` ends one path of its arm with a call and
  resumes on the other (`mentl where FILE env` answers `->*`). So `handler keeps
  with kept = env("WORD")` and `~> keeps(env("WORD"))` both check clean and do not
  build, and `let word = env("WORD")` in front of the install does (§11.2, a
  continuation captured at any position).
- A share that a stage takes apart does not build under `~>
  persist_to_disk` where some handler of the program resumes more than once.
  Measured on 2026-12-23 on pin 701, the whole program:

  ```
  import choice

  import fs

  import io

  import persist

  fn one(n: Int) = n + 1

  fn two(n: Int) = n + 2

  fn both(n: Int) = (n <| (one, two)) |> added

  fn added(parts) = match parts {
    (a, b) => a * 10 + b,
  }

  fn picks() = [choose([1, 2]) * 2]

  fn main() = both(1) + len(picks() ~> every) ~> persist_to_disk ~> wasi_filesystem ~> fail_exit
  ```

  `mentl check` and `mentl run` exit 1 with "internal invariant: the read at
  15798 is not among the captures of its remainder's record", said twice and
  naming `both`'s copy for the schedule. The answer is 25. Without `picks`
  and `every` the program runs to 23 (§11.2, a continuation captured at any
  position).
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
- A type, a `Reason` and the lowered program are value trees, and lowering
  still resolves binders, declarations and twins by string spelling rather
  than graph edges (measured on pin 720, 2027-01-01; §11.B, K3a, K3b, R9;
  §11.2, §11.3):
  - `src/lower.mn` (7,503 lines) builds a parallel `LowExpr` tree while
    performing `GraphWrite`, looks up local registers and captures by source
    string in a shadow frame stack (`ls_resolve`, 8 references; `ref_resolved`,
    5 references, cross-checking `graph_ref_decl` only as a local-shadowing
    patch), keys lowered units by flat string symbol (`LFn`, 35 references
    across `src/lower.mn` and `src/backends/wasm.mn`), names nineteen library
    functions that it or the emitter calls by string (`library_calls`,
    `src/reach.mn`), and copies a block's remaining body into `n` separate
    functions at `n` suspension points (`capture_frame`).
  - Three walks follow what is used: the one that notes how the program leads to
    each declaration (`reach_settle`, `src/reach.mn`), the emitter's over the
    lowered functions and their copies, which keys every table and every copy by
    `String` (`plan_reached`, `src/backends/wasm.mn`), and the derivative
    reading's over the functions an extent calls (`reach_units`,
    `src/derive.mn`).
  - `parse_arm_list` (`src/parser.mn:2553`) wraps an arm-list function literal
    `{ Pat => body, … }` in a synthetic `LambdaExpr` over a fresh `al_prefix`
    parameter and a `MatchExpr(VarRef(fresh), arms)`, so `s |> { … }` and
    `match s { … }` build different subtrees and emit different modules.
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
  (`arm_own_value`, src/infer/installs.mn), and the value walk reads it as one of
  the install's values (`install_arm_tails`, src/graph.mn). The walk
  cannot ask whether the op returns at all: the test of an op declared
  `-> !` (`op_never_returns`) reads the op's scheme through src/infer/grades.mn,
  which src/graph.mn sits below. Since F11b (pin 693) the arena forwards
  `Alloc`'s `exhausted`, so the walk reads an arena install's value as
  its body's or that perform's; no claim measured on 2026-12-17 reads it.
  That an op never returns belongs on its face, where every reader can
  read it (§11.3).
- A call that hands a function to a parameter reads the function's type
  through `chase_deep` (`fn_arg_of`, src/infer/calls.mn), which folds each bound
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
  chain, the race rule, the schedule's demand, the edit cone and `refs of` each
  walk the edges in their own way. The graph has one projection, the WAT emit,
  and no reference meaning to check it against (§11.1, §11.2, §11.3).
- A module's init stores only what one binder names: `let (a, b) = (3, 4)`
  at module scope is refused as an internal invariant. A module value that
  holds a partial, `let inc = plus(1)`, passes the check and stops the
  emitter (§11.2).
- An edit's cone has no cutoff: every declaration whose judgment read a
  rewritten one is judged again, whether or not what it publishes changed.
  After an edit to one line of `ops_met` (src/verify.mn), which the judgment
  itself calls, `mentl compile src/main.mn` judged 1,972 declarations
  again in 23 modules. It took 12.2 seconds and held 434 MB, where a
  compile from nothing took 15.0 seconds and held 262 MB. Both said the same
  and wrote the same program (2026-12-23, pin 702). A session derives its
  graph once each time it opens (§11.3, §11.6).
- How many copies of a library function a program holds can depend on the
  order its callers were judged in. A store that may land in memory older
  than an open arena marks the type of the function it calls (`demand_move`,
  src/infer/store_targets.mn). A generic caller judged after that takes the mark with its
  copy of the type, and one judged before does not, so the lowering keys
  their copies apart. With two callers of `wmap_add`, one generic and one that
  stores inside an arena, a program holds one copy where the second is
  written first and two where it is written last. It does the same either
  way. Over one change of the compiler's own source, 9 of its 11,510
  functions were other copies than a compile from nothing wrote (2026-12-23,
  pin 702; §11.B, K7c).
- A compile that finds a saved image builds the program the image
  holds, whatever entry it was asked for. The image's file is named by a
  32-bit hash of the entry's name (`driver_warm_path`, src/driver.mn),
  and after the restore the entry is read from the restored link. With
  one program's image copied to a second program's file name, `mentl
  compile` of the second printed only "warm: reusing the analysis saved
  by the last run", exited 0 and wrote the first program's module, which
  exits 7 where the second's own exits 9 (2026-12-07, pin 683). Two entry
  names whose hashes collide would do the same with nothing copied
  (§11.6).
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

- What a program does not use can change it (§4㊷). Each program below is right and
  runs to 0. Then a file it imports gains a declaration that nothing uses, and the
  program is refused, or a claim of it is left open. Of fifteen additions tried on
  2026-12-26 these ten still do that (pin 720, 2027-01-01). The eleventh, a call of a
  function from code that nothing uses, left with pin 721. Writing the import lines
  as lists changes none of the answers. Behind each stands the box that owns it.
  - Names. util.mn holds `fn twice(n) = n * 2`, and main.mn imports it and holds `fn
    main() = ([1, 2, 3] |> count({ x => x > 1 })) + twice(-1)`. With `fn count(a, b, c)
    = a + b + c` added to util.mn it is refused, though its `count` is the library's
    (F5c).
  - Names again. shapes.mn holds `type Shape = Dot | Line(Int)` and `fn length(s) =
    match s { Dot => 0, Line(n) => n, }`, zother.mn holds `fn helper(n) = n + 1`, and
    main.mn imports both and holds `fn main() = length(Dot) + helper(-1)`. With `type
    Mark = Dot | Dash(Int)` added to zother.mn, shapes.mn is refused three times, and
    it does not import zother.mn (F5c).
  - Handlers. asks.mn holds `effect Ask { ask() -> Int }` and `handler fives { ask()
    => resume(5), }`, and main.mn imports it. Over `fn body() with !Alloc = ask() + 1`
    and `fn main() = (body() ~> fives) - 6`, `handler asks_twice { ask() => resume(1)
    + resume(2), }` added to asks.mn has `body` refused, and so has `handler gives_up
    { ask() => 7, }`, since the handlers of an operation set its cost together,
    installed or not. Over `fn share() with !Trap = 100 / ask()` and `fn main() =
    (share() ~> fives) - 20`, `handler zeros { ask() => resume(0), }` has `share`
    refused. Where `ask() -> String` is answered by "ls" and handed to `fn exec(cmd:
    Trusted)`, `handler typed_in { ask() => resume(read_cmd()), }` has the call of
    `exec` refused (K4).
  - Missing cases. main.mn holds `fn length(s) = match s { Dot => 0, Line(n) => n, }`
    over the `Shape` of shapes.mn. With `| Box(Int, Int)` added to that type, which
    nothing builds, `length` is refused. With `ask_twice() -> Int` added to `Ask`,
    which nothing performs, a handler of `ask` in main.mn is refused (F5m).
  - A type that a use decides. util.mn holds `let boxes = make_list(2)`, and main.mn
    stores a 5 into it. With `fn unused() = list_set(boxes, 1, "a")` added to util.mn,
    `main` is refused with "Int vs [Byte]" (F5f). And over `type Holds = Holds(() ->
    Int)` and `fn run_it(h) = match h { Holds(f) => f(), }`, `fn unused() = Holds(()
    => ask())` has `fn quiet() with !Ask = run_it(Holds(() => 1))` refused (F9d).
- An effect's argument is known by the place it is written at and not by what it
  names (pins 711 and 712, 2026-12-26; §11.B, K4). Four programs show it.
  - With `let speed = 48000`, `effect Rate(hz: Int) { rate() -> Int }` and `handler
    at_rate(hz) { rate() => resume(hz), }`, the right program `fn half() with
    Rate(speed) = rate() / 2` and `fn main() = (half() ~> at_rate(speed)) - 24000` is
    told to write the line it holds: "nothing handles Rate(speed) … Install one around
    the code that uses it: ~> at_rate(speed)".
  - Over `type Kind = Loud | Soft` and `effect Say(kind: Kind) { say(kind: Kind) ->
    Int }`, `fn f() with !Say(Loud) = say(Soft)` is right and is refused: its clause
    "does not allow Say(Soft), and f uses Say(Soft)".
  - One clause is read in two ways. Where the operation is `say(n: Int) -> Int` and
    `fn soft() with Say(Soft) = say(1)`, `fn f() with !Say(Loud) = soft()` is accepted.
    With the clause given a name, `type Calm = !Say(Loud)` and `fn f() with Calm =
    soft()`, the same function is refused. So is `soft` where it is handed to `fn
    calls(f: () -> Int with !Say(Loud)) = f()`.
  - Where an operation of `Rate(hz: Int)` is `under(f: () -> Int with !Rate(hz)) ->
    Int`, and `calm(hz)` answers both, `under(() => rate()) ~> calm(5)` is refused, as
    it should be. The first of its three messages says that nothing handles `Rate(a,
    e)`, though `calm` is installed.
- An effect's argument is not held to its parameter's type, and a type cannot be
  named as one (pins 711 and 712, 2026-12-26; §11.B, K4). With `effect Sample(rate:
  Int) { tick() -> Int }` and `let rate = "fast"`, `fn inner() with !Sample(rate) = 3`
  checks clean, and so does `fn inner(f: () -> Int with !Sample("fast")) = f()`. Over
  `effect State { get() -> s, set(v: s) }`, whose instance the medium prints as
  `State(Int)`, a function declared `with State(Int)` is told "`State` takes 0
  argument(s), not 1", and then that its clause "does not allow State(Int), and swap
  uses State(Int)". A parameter `f: () -> Int with State(Int)` handed `() => swap(5)`
  is told "the declaration says `with State(Int)`, and the code here uses State(Int),
  which that clause does not allow". Over `effect Run { run_it(f: () -> Int) -> Int }`,
  `with !Run(Ask)` is accepted in a parameter's type and refused on a declaration.
- A first program meets three errors in a row (pin 711, 2026-12-26). `fn main() =
  print("Hello\n")` is told "E_MissingVariable error: print", with no word of `io`.
  With `import io` it is told that nothing handles Console. With `~> stdout_console`
  behind it and the line `import io {Console}`, it is told that the list does not name
  `stdout_console` (§11.B, L2).
- The library's maps are typed as the nested lists they are made of, so a map of
  one kind passes for another. With `import imap`, `fn main() =
  pt_get(wmap_new(8), 3) + 0` checks with no error, and its run stops at
  lists:234:37. A `match` over `smap_get(wmap_new(8), "k")` does the same (pin
  711, 2026-12-26). Each kind of map needs a declared type of its own (§11.4).
- A function's name is one for the whole program, so a user's `fn count` is
  refused as a second declaration of the library's, and the refusal does
  not say where the first one stands. A name that two declarations share
  means the last one in the program's order, in the library as well, so where
  the library uses the name, the library's lines are refused too. `fn rest(a,
  b) = a` brings 2 errors at library lines beside its own, and `fn len(a, b) =
  a` brings 63. `let len = 4` brings 126 there and none at its own line, since
  only a second function is refused where it stands (2026-12-23, pin 702;
  §11.B, F5c).
- Where two files that a file imports each declare a value of one name, a use
  means the one imported last, and nothing says so. The whole program, on pin
  711 (2026-12-26), where table.mn holds `let rate = 3`, and zafter.mn holds `fn
  halved(n) = n / 2` and `let rate = 5`:

  ```
  import table

  import zafter

  fn price(n) = n * rate

  fn main() = price(10) + halved(0)
  ```

  `mentl check` prints nothing and the run exits 50. It exits 30 where zafter.mn
  has no `rate`, and 30 where zafter.mn's text stands in a file named aafter.mn,
  since `mentl fmt` sorts the import lines by name and table.mn then comes last.
  One text can even answer both. Written with its two import lines the other way
  round, compiled, and then put in order by `mentl fmt`, the program above still
  exits 30 from its saved analysis (§11.B, F5c).
- A line can come to mean something else through an edit that does not touch it,
  and nothing says so. In the same program, where zafter.mn has no `rate`, `let
  rate = 5` written below `main` takes the run from 30 to 50. The file's own
  value is the right meaning there (§11.B, L8).
- A name that reaches a file its own file does not import is refused once for
  each place it is written, so one missing import line can bring many
  refusals: tests/frontier/sight-demo/kinds.mn lacks one line and is told twelve
  times (tests/frontier/sight.transcript; §11.5).
- `mentl tighten` applies every kind of fix it has, and a person cannot ask
  it for one kind. On 2026-12-25 a run over the compiler's own source that was
  meant to write 13 import lines also took written types out of 1,012 of
  its heads. It leaves a head on two lines where the shorter head fits one, so
  `mentl fmt` had to be run behind it (13 heads). And one type it took out
  carried a fact: with `t: StringText` gone from `text_from` (src/lexer.mn),
  two claims that `t.from` is no less than 0 were left open, since the
  verifier reads what a declared type states of a field only where a
  parameter is written with that type (§11.B, T5b). The lift is judged by
  what the declaration publishes, which was the same (§11.5).
- The library's heads still write types the judgment derives. Lifting them
  moves lines that fixtures cite (§11.5).
- A command that names a file reads the program that file heads, where it
  should read the graph the file stands in (§4㊵). Three commands show it.
  - A rename. With `b.mn` holding `fn twice(n) = n * 2`, and `a.mn` holding
    `import b` and `fn main() = twice(4)`, `mentl rename b.mn:1:4 double`
    answers "rename: 1 name(s) written in 1 file(s); the program draws every
    edge it drew" and exits 0, and `mentl check a.mn` then says
    "E_MissingVariable error: twice at a:3:13-3:18" (pin 706, 2026-12-24).
    With `a.mn` named `main.mn` the same command writes both files, since an
    edit asked at a terminal looks for one file of that name in the folder it
    runs in (`program_of`, src/driver.mn). That is one case written out where
    the rule is missing.
  - A run. With `rule.mn` holding `fn up(n: Int) -> Int = n + 1`, `fn twice(n:
    Int) -> Int = n * 2` and, on its fifth line, `fn shown(n: Int) -> Int = n
    |> ??`, and `main.mn` importing it and printing `shown(41)`, `mentl run
    rule.mn:5:32` prints `?? = up`, `exit 0`, `?? = twice`, `exit 0`, and
    nothing a program wrote. It ran `rule.mn` as a program of its own, which
    has no `main` (pin 707, 2026-12-24). A session that holds `main.mn` builds
    both answers for the same place.
  - A move of declarations that nothing in the program uses, to a file of
    their own, is refused: no file would import the new one, so what moved
    could not be judged again (tests/frontier/move.transcript).
  No fixture holds the first, since a transcript runs at the repository's
  root, where a battery's copy has no `main.mn` (§11.B, P3). F5e closes all
  three.
- A handler cannot be declared inside a function body. In `fn under(run)
  = { handler asking { ask() => run(() => resume(1)) }`, then `ask() + 1
  ~> asking }`, the parser reads `handler` as a name and stops at the
  arm with "expected `=>`, found `(`" (a scratch program, 2026-12-11, on
  pin 686 and on P10a's candidate). SYNTAX describes no such form.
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
- A correct program is refused where an empty list or `None` is handed to a
  function that prints what it holds. The whole program, on pins 703 and 704
  (2026-12-23):

  ```
  import io

  fn shown(xs) = match xs {
    [] => "nothing",
    [x, ..._] => "{x}",
  }

  fn main() = {
    print_string("{shown([])}\n")
    0
  }
  ```

  `mentl check` answers E_ShapeUnprovable at the `{x}`, since nothing says what
  the list's elements are, and `nothing` is right: no element is ever read.
  `"{shown([])} {shown([1])}"` is refused the same way, and so is `shown(None)`
  over `match o { None => "nothing", Some(x) => "{x}" }` (§11.3).
- Where one signature names one `...r` behind different fields, whether a call may
  hand one parameter a declared record and the other a plain one depends on their
  order. With `type R = {den: Int, n: Int}` and `fn both_of(a: {den: Int, ...r}, b:
  {k: Int, ...r}) = a.den + b.k`, `both_of(R{den: 5, n: 1}, {k: 4, n: 2})` is refused
  with "R vs {den: Int, n: Int}". With the two parameters the other way round it
  runs to 9 (pin 705, 2026-12-24). A call meets its last argument first, and the
  row that a plain record has closed does not say behind which fields it did
  (§11.3).
- The refusal of `xs >< f` for a function that no `fn` declares does not
  say what to write. SYNTAX's rule is that a function held by a parameter
  is written as a literal, `xs >< { x => f(x) }`. Written bare, a
  parameter, a `let` or a constructor (`[1, 2, 3] >< Some`) is paired with
  the list as a value, and `mentl check` refuses the use of the result
  with E_TypeMismatch, `([Int], (Int) -> Int with Pure) vs [a]`, naming
  neither the rule nor the literal (2026-12-21, pin 696; `fanned_list`,
  src/infer/stages.mn; §11.3).
- A refusal of a program with an answer in it (`mentl run FILE:L:C`, `mentl
  compile FILE:L:C`) names each place as it stands once the answer is
  written, so on the `??`'s own line a column after it is off by the letters
  the answer adds. With `mentl accept` the file holds the answer and the
  places are exact (2026-12-22, pin 700; §11.5).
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
- The parser passes over tokens it has no place for, and nothing says so. Each
  of these checks clean on pin 703 (2026-12-23; §11.B, R8). `fn double(x) = x
  2` is `x`. `{ 1 2 }` is 2. `fn f(1, 2) = 3` and `fn f(a, own) = a` are
  declarations. `+ 3 "x"` stands among a handler's arms, `+ - 3` among an
  effect's operations, `3` after `type T = A | B` and after `import io`. Match
  arms and a handler's arms need no comma between them. A handler that the end
  of the file leaves open is closed there. And `total = 5` at the top of a file is
  told twice, that `total` is no name and that `=` stands where nothing expects it,
  where one message would say that the `let` is missing (pin 720, 2027-01-01).
- A file whose name holds a hyphen, or that stands in a folder whose name does,
  cannot be imported. `import unused-demo/util` is read as `import unused` and then
  the line `-demo / util`, and is told that no module `unused` is found and that
  `demo` and `util` are no names (pin 720, 2027-01-01; §11.B, F5i).
- A default arm over a sum is refused, and the refusal says to let `mentl
  tighten` write the roster. The five operators do not share one
  precedence level. A pair does not fill a two-parameter stage (§4⑩, §4⑪,
  §11.13).
- The wheel is not written the way SYNTAX asks. `mentl query src/main.mn
  census` counts its `match` sites, rosters, index walks and operator
  sites; the board bounds the rosters and the index walks and nothing else
  (§11.5, §11.13).
- An effect operation's parameters have no names. A label on a sequence
  primitive's argument is refused as unknown (§11.3, §11.5).
- An alias of an applied sum type is refused where a pattern takes it
  apart: over `type MaybeInt = Option(Int)`, `fn or_zero(m: MaybeInt) =
  match m { Some(v) => v, None => 0 }` is told `E_TypeMismatch error:
  MaybeInt vs Option(a) — lookup Some`, and `fn some(n: Int) -> MaybeInt
  = Some(n)` is told `Option(Int) vs MaybeInt`, though SYNTAX's "Type
  aliases" says an alias and what it names are interchangeable (a scratch
  program, 2026-11-15, on pins d95430724348 and 7b55b5ba47c5; §11.3).
- Forms SYNTAX states that are not built and that no §4 decision holds, each
  run on pin 699 on 2026-12-22. An ownership marker after the colon, `fn
  eat(xs: own [Int])`, is refused with seven errors, where the formatter is to
  move it before the name (§11.5). `mentl fmt` keeps the
  binder of `(x) => x + 1`, since the parser builds the arm list `{ x => x + 1
  }` as a `match` on a parameter of its own (§11.5). `reduce`, `scanl`, `nth`
  and `clamp` take their datum first, so none of them stands as a stage with
  its configuration written (§11.5). `mentl check` warns of redundant braces
  that the formatter is to lift in silence (§11.5). The language server
  answers no formatting request.
- A variable that a handler's arm reads is never asked of the host, and the program
  then says that it is not set. The whole program, on pin 715 (2026-12-31):

  ```
  import environ

  import io

  effect Ask {
    ask() -> String
  }

  handler keeps {
    ask() => {
      let word = env("WORD")
      resume(word)
    },
  }

  fn main() = {
    print("{ask()}\n")
    0
  } ~> keeps ~> env_from_host ~> stdout_console
  ```

  With `WORD=five` in the shell, `mentl run` prints "WORD is read and is not set" and
  exits 1, where `five` is right. With `env_or("WORD", "nothing")` in the arm it prints
  `nothing`, and nothing says why. `mentl query FILE env` lists neither read, so the
  host is not asked for the variable: the list climbs from a read to the install that
  answers it, and ends at a handler's declaration (`serving_up`, src/query.mn; §11.1(a),
  the install that answers each operation).
- A function declared inside another one cannot read a field of a record that it names
  no type for. `fn go(r) = {`, `fn den_of(q) = q.den`, `den_of(r)`, `}` with `fn main() =
  go({den: 5, n: 1}) - 5` is right and is refused with E_FieldOffsetUnprovable, where a
  function literal that does the same builds (pins 720 and 721, 2027-01-01; §11.3).
- The verbs' own defects, found by running each one, are listed in §11.5.
- A tuple pattern written as a parameter of a module-level function builds
  and runs, and its head does not print back as one declaration. Nor does the
  head of a function that hands its parameter to two others which each put a
  rule on it: `fn both(n) = inv(n) + low(n)` prints as `both(ref n: Positive
  where self < 10) -> Int` (pin 719, 2027-01-01). `mentl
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
- A session keeps a little memory for each question, and the same question
  keeps it again. In a session over src/main.mn, ten of thirteen carets kept
  24 bytes each. The caret on `resolve_row` (src/effects.mn:531) kept 2,608
  bytes and the one on `set_contains` (lib/strings.mn:717) kept 176, each of
  the two times it was asked, and the one on `string_in_list` kept 232 (pin
  709, 2026-12-25). A question that changes nothing should leave nothing
  behind (§11.6).
- `sin(3.0)` is 9e-9 from its value (§11.7).
- The page plays a sound once the run that wrote it has ended. It plays none
  while a program is still running, and it cannot run lesson 12's second
  process (§11.6). A link opens an answer at a caret (`?at=FILE:LINE:COL`),
  but the page has no view of what `mentl why`, `where`, `teach` or
  `audit` print, so README links those answers to the declaration they
  name (§11.6).
- A Mentl program runs only as WebAssembly, under an engine with tail
  calls. The landing pass, the march and the batteries' host loop are shell
  scripts under tools/ (§11.9). 8 lines of the frontier gate pipe a
  captured answer into `grep -q`, which exits at its first match. Under
  `set -o pipefail` an answer written in several chunks then reads as
  absent at random: 88 of 2,000 runs on one 19,583-byte answer (2026-11-13).
  They leave with the gate's legs (§11.B, P3).
- A program compiled from stdin can be refused where the same file
  builds. The frontier battery builds tests/frontier/mn-census-verbs.mn
  from its file and runs it to 0, and the same text given to a bare
  `mentl` on stdin is refused with "E_MissingVariable error: map" twice
  and once for `Delay`, and "mentl: 3 error(s), so nothing was built"
  (2026-11-18; §11.4).
- Two scripts key their saved verdict by a list of their inputs kept by
  hand (tools/frontier-gate.sh and tools/verify.sh), so a leg that reads a
  file its list does not name passes on a verdict saved before that file
  changed, and nothing checks a list against what its legs read. A battery
  runs over a copy of exactly what its key names (§11.9).
- Two of the frontier gate's four oracle checks, cfc-rec's and stats',
  print PASS when they skip because the host lacks numpy, as Morgan's
  machine does, so there they check nothing (`bash
  tools/frontier-gate.sh`, 2026-11-17; §11.B, P3).

**Comments and documents.**

- Code in a comment is not judged, an `Hβ.*` label in the source is plain
  text, and a comment can silence a gate. `mentl verify` counts the
  comments that carry coordinates, commit hashes, spec citations, lifecycle
  prose, archaeology, banners and silencers. The banners fall as F17 parts
  the files they mark. The other counts fall only where a landing happens to
  touch a comment (§11.5).
- Some comments have no node to belong to, so `mentl fmt` refuses the file or
  writes the comment somewhere else. Each program was run on pins 700 and 710 and
  on the compiler that became pin 711 (2026-12-25), and all three answer alike.
  - A comment below everything in a block. The whole program:

    ```
    fn one(c) = if c {
      let a = 1
      a + 1
      // the end of the first branch
    } else {
      2
    }

    fn main() = one(true) - 2
    ```

    `mentl fmt` writes the comment behind the word `else`, outside the block it
    ends. Where nothing follows the block in its declaration, as in `fn one(n) =
    {`, `n + 1`, `// the end`, `}`, the file is refused: "the canonical render
    leaves out 1 of the names, literals and comment lines written here". So is
    one below the last arm of a match or of a handler, or below an effect's last
    operation.
  - A comment on a field of a declared record type. `type Spot = {`, `x: Int,
    // how far along`, `y: Int,`, `}` is refused the same way.
  - A comment behind the last stage of a chain written over several lines, as in
    `|> fold(0, plus) // the total`. The file is refused: "the canonical render
    does not parse — the formatter's defect, reported above".
  - A handler arm's comment is written behind its `=>`, where a match arm's is
    written above the arm.
  (§11.B, R12)
- 17 fixtures in tests/micros keep notes about a first compiler that could not
  compile the feature they are named for, and some of them work the feature's
  answer out in arithmetic and never use it, so they pass whatever it does.
  `mn-expect-recover.mn` is named for how the parser goes on after a mistake,
  and adds 1 to a number (2026-12-23; §11.B, H6).
- `tools/doc-truth.sh` checks the pin, the verbs and scripts the documents
  name, their labels, every `§` they cite and the token enumeration's
  count. Nothing checks a number or a "today" sentence in a document
  against the compiler, which is how ten of this file's statements were
  found false on 2026-11-10, each by running the command it named (§11.5).

---

## §8 · Verification surface

```
mentl land [--quick | --board]      # the landing pass: this tree's compiler judged cheapest first, stopping at the first failure — format, verify, march, every test directory beside the frontier gate, the page — every verdict kept by the bytes it judged, pinned once; --quick = where the tree stands; --board = the same board on the pinned boot
mentl verify [path]                 # the standing bounds on the medium's own source (src/board.mn), read off one judged graph; a rise refuses
mentl check [path]                  # every module of the link judged, no emit; no path: the project
mentl query <entry> <question>      # type NAME · effects NAME · ownership NAME · why NAME [Effect] · flow NAME · claim NAME · where NAME · refs of NAME · provider of OP · writes of FIELD · reads of FIELD · variants TYPE · census [<shape>] · text NEEDLE · prose NEEDLE · owed <dir> · written-back · traps · decls · modules · imports · performs · env · heads · ghosts · cost · smt · reports · verification · unresolved · unreferenced · unreachable · orphan-claims · groups [N] · needs in MODULE · needs of OTHER in MODULE; `<question> in MODULE` narrows a site question to one module
mentl move <file>:<line>[-<line>][,…] <module>   # the declarations on those lines moved to another file, with what only they need; the import lines follow, and a move that would make two files import each other is refused with the names that cross
mentl why <file> <fn> [<Effect>]    # the declaration's reason, then where each effect of its row enters
mentl where <file> <name>           # a declaration's head, row, widths and address
mentl <file>:<line>[:<col>]         # the eight aspects at the caret, with the Lede
mentl map [<id, title or word>]     # the read path by part: PLAN and SYNTAX by heading and §11 step; a name serves one
bash tools/march.sh                 # the fixed point: boot→m2→m3, m4 on a difference, TRANSITION or BROKEN; MARCH_REPIN=1 pins
bash tools/frontier-gate.sh         # what no fixture contract names yet: the verbs' text, the authoring workflows, the project routes (a compiler's path after it: that one, not the boot)
wt_battery C.wasm tests/crown       # each leak refuses with its class, each sound twin is accepted
bash tools/ide-gate.sh              # the page: its colours, its host from node, the self-compile on V8, headless Chrome
bash tools/verify.sh                # `mentl verify` and what no command holds yet: raw file calls, heads that read back, modules the compiler never imports, threads, the assembler, the documents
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

1. Read the four documents whole: MENTL_MEMORY.md, CLAUDE.md, this file and
   docs/SYNTAX.md.
2. Run `mentl land --quick`. Where the code and the prose here disagree,
   trust the code and fix the prose.
3. Take the first landing of §11.B. Before any edit, make its box exact:
   run its failing measurement again and ask the medium about every
   structure the box touches (`mentl query`, `where`, `why`,
   `<file:line>`).
4. Build the box exactly as written, prove and pin it with `mentl land`,
   commit and push as CLAUDE.md's working loop says, and delete the box from
   §11.B in that commit. Where the first landing is one law written as
   several boxes, write every one of them before the landing pass.
5. A box starts from a written definition of done and the command that
   proves it, and every claim of progress is a command's output from this
   session, never a memory.

---

## §11 · The program — the one list of open work

This section is the plan. §11.B holds the landings that are open, in the
one order they run. §11.1 to §11.16 are the designs that later landings
build. Each design keeps its number wherever it stands, and it is cut into
boxes when its turn comes. What a box is, what it must say before anyone
builds it and what its landing deletes are CLAUDE.md's ("Boxes").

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

**How a landing is named.** A landing has one name, its letter and
number, and a lowercase letter names one part of it (F3a, F3b). The letters:
P, the gates, the pass and the agent gate; T, what is called proven is
true; F, the foundations the mechanisms stand on; K, the five mechanisms of
§4⑧; M, MENTL_MEMORY.md's landings, by its numbers; R, the language's
surface and its real host; L, the loop at the keyboard (proposals,
refusals, teaching); C, receipts; O, the oracle at scale; N, the native
projection; H, host boxes, which change no compiler source. A pin is named
`pin N · <hash>` (§4㉓), and a design by its §11 number inside PLAN and by
its title outside it.

**One order.** The landings run in the order they stand here, and there is
no other order. Boxes that one law spans are one landing: the final form of
every one is written before any is judged, and the landing pass is run once
they connect (Morgan, 2027-01-02). Stage 1 is such a law. Each landing reads
only facts that earlier landings carry. A landing
that replaces a mechanism the plan deletes stands ahead of one that adds to
what is built on that mechanism (§4㊹). A false
proof that a real program reaches goes first, and nothing moves ahead
because it arrives sooner. A program that gets past a check is a failing
test of the mechanism that owns it, and no landing of its own (§4㉞). Two
entries are written as complete boxes: K7b and P8. The others say what is
measured, and what must be measured before their box is exact.

#### Stage 1 · Every value's memory has a place

Morgan asked on 2026-12-23 whether everything points at the memory work, and it
does (§4⑲). K7b was built on 2026-12-17 and did not land: it added 24 places to
the board's count of places that can trap with no claim, and that limit could not
rise (F11, in Stage 4, has the measurement). On 2027-01-01 Morgan said that a gate
which holds back a replacement is changed (§4㊹), so K7b, K7d and K7c stand first. On
pin 721, `mentl verify` counts 33,229 values whose memory the walk after the
judgment cannot place. The two landings delete over 4,800 lines of such walks
(`roots_walk` to `named_reference` in `src/verify.mn`, all six
`src/infer/store_*.mn` files, `region_tracker` in `src/own.mn`, and `fn_leaves` in
`src/infer/channel.mn`). K7b's build changed 15 files of pin 691's source, with
1,099 lines added and 833 removed, and is carried by hand onto the judgment as it
is parted now. These wait on K7: which list a number is stored into (`F15`,
`F11d`), destination-passing allocation and in-place sequence literals (`M8`,
`R6`), reclaiming a loop's replaced handler states (§11.16), and forks on every
core (`M5`).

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

Seven programs, each a failing test of K7. Each passes `mentl check` on pin
690, and a candidate of 2026-12-12 placed each wrongly while its census
said nothing, since a census shows only whether a value is placed. Line 1 is
the program's first line.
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
K1c, K2b, F3d and the first half of M2 were directions of their own until
K7 took them in. F3d's programs are §7's six second names, and its first is
K7's test with its twin.

K7. A value's place is a part of its type, and the walks that guess it
   leave. Three landings: K7a landed on 2026-12-17 (pin 691), and K7b
   and K7c follow. The measurements the entry of
   2026-12-16 asked for were taken on pin 690 on 2026-12-16 and 17, and
   the design below is the builder's from them (Morgan reverses it by
   saying so).
   - Where the place is kept. `unify` joins two bound types part by part
     and links no cells (`unify_roots` and `unify_types`, src/infer/unify.mn),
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
     `mint_place(Reason) -> Int`. `CellSort` (src/infer/unify.mn) gains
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
     `handed_to_itself` and two literals under src/infer/, and `bound_ty` in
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
     4820 to 5454 on K7a's tree, listed in `readers.md`). The edge from a
     parameter to what its calls hand it (`param_handed`, src/graph.mn) stays,
     since the new reader follows it.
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
     where the three arms owed it three times. It lands under §4㊹: the board's
     counts of places that can trap and of values not placed are set at what the
     candidate measures, with the sites that moved read.
   - Where the build's parts stand on pin 721 (measured 2027-01-01). The build is
     kept as a patch against K7a's tree, and is carried by hand, since the
     judgment was one file then. Of the 98 functions of that file that it adds or
     changes, 70 stand today in eleven files under `src/infer/` (demands 13, walk
     12, schemes 11, calls 9, unify 8, patterns 8, chase 4, instances 2, and one
     each in store_claims, register and fork), 23 are its own new ones, and six
     are gone with the learned rule that T5g and F5l wrote again (`fn_at`,
     `learn_application`, `learn_result_demand`, `argument_fields`, `hand_on`,
     `row_carries_copy`). `TypeDemand` has gained `DemandHeld`, and `DemandCopy`
     takes a `RowCopy`. The printers of a cell stand in `src/render.mn`. The walk
     to delete stands in `src/verify.mn` from `roots_walk` to `named_reference`,
     about 600 lines. Its readers have grown: `roots_of` and `roots_read` are
     called at 14 places of `src/verify.mn` and 3 of `src/query.mn`, where this
     box counts 5 and 3, since T5d and T5i ask which list a store reaches. Each
     is read again and answered by one of the four questions above.
   - What the carry onto pin 721 built (2027-01-02; checkpoints on the session's branch,
     none pinned). Every pointer type holds a place, two types that meet join theirs,
     each use of a module-level function copies the places of its signature, and each
     rule that makes memory writes where the memory comes from. The verifier reads a
     value's memory off that place (`roots_read`, src/verify.mn), and the walk that
     guessed it is deleted with the graph's edge from a parameter to its calls: 684
     lines leave the compiler's source and 153 arrive. The caret says where a value lives on a line of its own (`memory_said`,
     src/space.mn). On the compiler built from that source the board passes: 52 open
     obligations, 526 places that can trap, and 32,659 values that can be any memory,
     where pin 721 counts 33,229 on its own source. Thirteen fixtures hold what the
     caret says for each way a value travels (tests/micros/mn-place-*.mn), and the
     seven programs above are among them. Each difference from the text above is the
     form that lands.
     - The table of the list primitives takes one place, the operand's (`seq_face(cname,
       elem, p)`, src/canon.mn). An answer that a primitive builds new keeps an empty
       slot, which the graph's writer fills where the type is bound, so no second place
       is minted for each call.
     - `str_slice` answers at its operand's place, as `slice` does. A view refers to the
       buffer it was cut from, and a place covers every memory a value can be (§4㉕).
     - A parameter names the memory it was handed and nothing more (§4㉝: "a variable
       that whoever hands the value in fills"). What a call hands is read at the call, by
       the facts each call already has: what it hands each parameter, and what the callee
       stores into it. A reader that went from a parameter to every argument of every
       call ran the board out of memory, and it is not built. The program below is its
       test. Nothing inside `f` says that its two parameters are one list, so the
       division stays open, "pending partiality xs[0] != 0 …", on the pin and on the
       candidate alike, and the run stops at the divisor's check (exit 134,
       tests/micros/mn-place-two-params-one-list.mn).

       ```
       fn f(xs, ys) = {
         let _ = list_set(ys, 0, 0)
         100 / xs[0]
       }

       fn main() = {
         let a = [4, 5]
         f(a, a) - 25
       }
       ```
     - A parameter, a handler's configuration and a state are marked as handed in where
       their function or handler is entered, so a claim judged inside the body reads it.
     - A part that a pattern takes is read by its own place, which is its whole's.
     - An address is read by its place, as a value that holds memory is, so a store
       through one meets the reads of the value it was taken from (§4㊺).
     - A primitive, an operation or a constructor named as a value is a record made
       where it is named. The callee of a call and the stage of a pipe name a function
       and are no value, so neither the census nor the caret speaks of them.
     - The caret's line reads "Memory: made at F:L:C", "static data at", "handed in at",
       "the module value at" or "any memory, said at", joined by "or" where a place holds
       several. It is the ninth fact of the ring, after Effects, printed where there is
       something to say.
     - The two bounds on reads of the syntax are not built. K7c and the evaluator delete
       the code whose reads they would count.
     What the candidate leaves as any memory is mostly what a function answers where it
     answers an operation's answer: `mentl query src/main.mn unplaced-causes` counts them
     by the function and by the operation. Which install answers an operation is K4's.
     What is left before the landing: the count that the next item asks for, the landing
     pass, and the counts set at what it measures.
   - The count that §11.16's third item asked for was taken on the candidate
     (2027-01-02), and it is not near zero: about a quarter of the nodes that make
     memory share a place with memory from outside their function (§4㊼). Joining is
     sound, since it only adds to what a value can be, so K7b lands as built, and the
     direction is K7d, which stands before K7c.
   - That was wrong, and the landing pass said so (2027-01-02). The march refused
     K7b as built: the candidate took about three times as long, and as much memory,
     to compile itself as pin 721 on the same source. Asked about its own source, it
     says that the parameters `a: Ty` and `reason: Reason` of `unify_types`
     (src/infer/unify.mn) have one place, and that this place holds 10,069 origins:
     6,979 pieces of static data, 1,929 nodes that make memory, 915 binders, 236
     unknowns and 9 module values (`no_mask`, src/effects.mn, and `ty_string`,
     src/types.mn, among them). A module value that many functions answer or compare
     with is enough to make nearly every type, reason and text of the compiler one
     place. Each function's exit and each use then reads that list again. So the
     direction is part of this landing: K7b and K7d land as one.

   **K7d. A use of a value has a place of its own, and the value's place flows into
   it** (§4㊼). Built with K7b, as one landing. Written 2027-01-02 from K7b's candidate,
   and built that day on the session's branch (a checkpoint, not pinned). On that
   build the two carets below say what this box asks for, and the parameter `a` of
   `unify_types` (src/infer/unify.mn) has a place of 127 origins where K7b alone
   gave it 10,069.
   - What a person sees. In §4㊼'s program the caret at `a` in its store says "Memory:
     made at p3:8:11", and at `local` in its store "Memory: made at p3:11:15". In
     tests/micros/mn-place-join.mn the caret at the `xs` that `g` answers says "made at
     …:7:12", where K7b says "made at …:7:12, or handed in at …:6:6". `mentl query
     src/main.mn "census unplaced"` falls from the 32,659 that K7b's candidate counts,
     since a value that met an unknown one is no longer unknown.
   - Fails today. The three caret lines above, each kept as a transcript, and the
     count.
   - What it changes.
     - `Origin` (src/types.mn) gains `FlowsFrom`, the place that flows in. A reference
       to a local, a parameter, a pattern's binder, a state, a configuration or a
       module value (`judge_reference`, src/infer/calls.mn) gets the type of what it
       names with a fresh outermost place, and the name's place written there as
       flowing in. Where the name's type is still a variable that nothing has bound,
       the reference shares the variable, as before.
     - A reader follows what flows in (`sources_of`, src/places.mn), and a place met
       again adds nothing. The verifier's reader and the caret read through it
       (`place_roots`, src/verify.mn; `memory_said`, src/space.mn). What is written at
       a place itself is read where a place is copied or joined (`origins_of`).
     - An origin is written once (`place_origin`), also where two places join. A place
       that a module value shares lists which value shares it and whether it can be
       any memory, and nothing else: a value that is joined into it is read as the
       module value's memory, at that value's own node.
     - The members of a group that is still being judged share the places of each
       other's signatures. A use copies a signature's places only once the group has
       ended, as the lowering and every other reader of a live type copy none.
     - Where the judgment of a group of declarations ends, each place of each
       function's signature is settled once (`signature_settled`, src/infer/schemes.mn).
       What flows into it through the places of the bodies is written at the place
       itself, as one origin of each kind: that memory is made on the way, that
       static data reaches it, that any memory does. A use reads each of those as
       its own node, so one of a kind says all that a use copies, and a signature's
       place holds a handful of origins however large the bodies are. A place of the
       signature and a module value's stay flows of their own. A use then copies what
       is written at each place, with each flow from a place of the signature mapped
       to that place's copy (`copy_filled`).
   - Its tests beside the three: a function handed two lists where one of them is
     stored into afterwards; a list that a nested function captured and a second name
     wrote; two-params-one-list, whose claim stays open; and every
     tests/micros/mn-place-*.mn transcript, read line by line for what moved.
   - What it leaves alone: unification, what a rule writes where memory is made, the
     places inside a value, an operation's answer (K4), and a store's own row (K7c).
   - Not yet measured: what a place for each use costs the self-compile (the march's
     line peak), and which uses need none, as the callee of a call does not.
   - Proved by the transcripts, `MENTL_BOOT=<candidate> mentl verify`, and `mentl land`.

   **K7c. A store names the place it writes, and the store-age walk
   leaves.** The second half of MENTL_MEMORY.md's M2. An address has the place
   of the value it was taken from, so a store through it is a store into that
   value, in every file alike (§4㊺). A function's row
   says `Mutate` at each place it writes that it did not make, the
   barrier and an arena's roots read that row, and `targets_of`,
   `target_of_stop`, `alloc_contents`, the store claim's memory fields,
   `ages_close_arms` and `stops_of` leave with their readers. So does
   `region_tracker` (src/own.mn), which says a third time where a value lives,
   by a stack of regions, and whose class `E_RegionEscape` no fixture raises.
   The walk that says which functions a value can be, `fn_leaves`
   (src/infer/channel.mn), leaves for the same place: a function's record is made
   somewhere, so the place of a value that holds functions names them. A reader asks
   the value's own type beside them, since a call of a general function states what
   that one use states, as `wrap(inv)(0)` does over `fn wrap(f) = { x => f(x) }`.
   The check is
   MENTL_MEMORY.md's: the self-compile's journal count falls and the line
   peak does not rise. Tests: F3d's program and its twin, and a buffer that
   passes a step answering either the value it was handed or a copy with one
   field changed. With `type Bag = {items: [Int], wrong: [String]}`, `fn
   put_in(x, bag: Bag) -> Bag = {...bag, items:
   list_set(list_extend_to(bag.items, 1), 0, x)}` and `fn said_in(what: String,
   bag: Bag) -> Bag = if len(bag.wrong) > 0 { bag } else { {...bag, wrong:
   [what]} }`, the walk places what `bag |> put_in(1)` writes in the parameter,
   and says of `bag |> said_in("a") |> put_in(1)` that it "writes memory nothing
   names" (`mentl query FILE "claim of NAME"`, 2026-12-23). More stand in §7: the
   stores that still go unseen, a record's and a function's among them; `quiet`,
   which writes the list it was handed under `with !Mutate`; the right `share` over
   a list at the top of a file; and the right `shares`, whose nested function reads a list. A read in a nested
   function or a function value waits until the function that made the list is
   judged whole, since any code there can run first. Where a store names the place
   it writes, only the stores that reach the list are waited for.

#### Stage 2 · One reach from `main`, handle-keyed lowering, and file scope

On 2026-12-24 Morgan asked that a project be thought of as one graph (§4㊵),
and on 2026-12-26 he accepted the rule that what a program does not use cannot
change it (§4㊷), projected with equal elegance in the page and at a terminal.
Since pin 720 the graph says of each declaration how the program leads to it
(`ReachedBy`, src/types.mn, written by src/reach.mn), and the checks, the values that are
computed and the lowering read that (SYNTAX, "What a program does not use cannot change
it"). K3a comes first here (§4㊹): it keys lowering and emission by `Node` handle, so
what F5m changes in the lowering, and F5c and F5g, which let two files declare one name
or rename an import, are written on handles, and no string-mangling patch is ever built.
F5l read the reach for what a function needs of its calls (pin 721), and F5m reads it for
missing cases; F5i has Mentl write explicit import lists. F5d, F5e and L2
then complete whole-project graph commands and edge-hole execution in both the page and
the terminal.

A module is a scope (§4㊵, §11.4). Since pin 710 a file sees its own
declarations, those of the files its own import lines name, and the prelude's,
and nothing through another file's import lines (SYNTAX, "A file sees what its
own import lines name"). Since pin 711 a line may list the declarations it
brings (SYNTAX, "Selective import"). F5c reads both: which declaration a name
then means.

- K3a. Lowering, derivative reach and WAT emission key every binder, declaration,
  intrinsic and specialized twin by `Node` handle, never by source string (first part
  of §11.2, `Hβ.lower.lowering-is-a-column`). Stands before `F5c` and `F5g` so
  file-local declarations of the same name and renamed imports never collide in
  lowering or require string-mangling patches.
  - Fails today (§7, pin 720): `ls_resolve` (8 sites in
    `src/lower.mn`) and `ref_resolved` (5 sites in `src/lower.mn`) resolve locals,
    captures (`resolve_captures_outer`) and `<~` priors by source identifier string,
    patching local shadowing via `bound_locally`; `LFn` (35 sites across `src/lower.mn`
    and `src/backends/wasm.mn`), `decl_symbol`, `spec_global_name`, `spec_call_name` and
    `arm_symbol` key functions, module globals, handler records and specialized twins by
    flat symbol string; `plan_reached` (`src/backends/wasm.mn`) and `reach_units`
    (`src/derive.mn`) walk string keys; and `vocab_symbol` finds `main` and the library
    functions that the emitter calls by their names.
  - Fails today (pin 720): a declaration that nothing uses changes the module's bytes.
    The names of lambdas, partials and copies hold node numbers, and an addition moves
    those numbers. The compiler writes such a number at 236 places (`int_to_str`, 170 in
    the emitter, 48 in the lowering, 18 in the derivative reading). Each file of the
    link also puts its name into the string data, whether or not anything of it is
    lowered (`project_emit_state`, `src/backends/wasm.mn`). Ten programs were compiled
    before and after such an addition. With the numbers inside names masked, seven pairs
    differ in four comment lines each (`;; fn lambda_N reason: …`), two in nothing, and
    one, which adds an import line, in 218 lines.
  - What it changes.
    1. Every variable reference `h` in `src/lower.mn` reads `graph_ref_decl(h)`
       directly. Local registers, closure capture lists and feedback prior bindings in
       `LowerScope` are keyed by their binder `Node` handle (`Int`), and `ls_resolve`,
       `ref_resolved` and `bound_locally` leave.
    2. Lowered units (`LFn`), module value initializers, handler state/init/arm units
       and specialized twins carry `(decl_handle: Node, twin: TwinKey)` as their
       identity. `plan_reached` (`src/backends/wasm.mn`) and `reach_units`
       (`src/derive.mn`) index units by handle and twin key through `wmap` / `pt`
       tries rather than string lists, cutting the twin-planning memory peak named in
       §11.2.
    3. The library functions that the compiler calls (`library_calls`, `src/reach.mn`)
       and the program's `main` are written by their declarations' handles, and
       `vocab_symbol` and the string searches leave.
    4. WAT `$symbol` text is minted once at the final emitter from `(decl_handle,
       twin)`, qualifying module names where two declarations in a link share a base
       spelling so WAT symbols are deterministic, readable and collision-free. A name
       tells what it stands for and holds no node's number, and only a file with a
       lowered declaration puts its name into the string data. So an unused addition
       leaves the module byte for byte as it was.
  - Proved by `mentl land` (`m3 == m4` transition with the string-keyed tables deleted),
    the ten pairs above compared byte for byte, and a two-module probe declaring two functions, two module values and two handlers
    with identical names once `F5c` opens the scope check.
- F5m. A missing case or handler arm refuses a build only when reached code can
  produce it, and omitting an arm never skips the final runtime tag test (§4㊷,
  "Missing cases").
  - The fact. The walk that notes how the program leads to each declaration
    (`src/reach.mn`) also notes each constructor that the code it follows builds
    (constructors in patterns build nothing; `true` and `false` always count as built;
    a constructor named as a value counts as built). Which operations that code performs
    is noted already, at each operation. An arm whose operation nothing performs is
    still lowered today, with everything it leads to (`ByArm`). It is then lowered as a
    missing arm is, and what it alone leads to is not lowered.
  - Boundaries and roots. Under `mentl check FILE` (rooted at every declaration of
    `FILE`) and in any library with no `main`, every constructor of every sum in sight
    counts as built, so adding a `fn main()` smoke test to a library module never hides
    incomplete case splits from `mentl check`. Any sum type reachable from the root
    header of `image_resume` (`lib/persist.mn`) counts all of its constructors as built,
    since a persisted heap may hold any variant.
  - Tag-test soundness (`src/lower.mn`). Today `lower_match_arms` and
    `arm_pat_lowered` erase the tag test on the final arm of every multi-arm split whose
    pattern extracts no payload (`last_of_exhaustive = n > 1`). With `F5m`,
    `last_of_exhaustive` is `true` **if and only if** the written arms cover **every
    declared constructor** of the scrutinee's sum type. Whenever `F5m` excuses an
    unbuilt constructor (`covered < declared`), the final written arm keeps its tag test
    and an unmatched tag executes Wasm `unreachable`, so no build mode can ever run the
    wrong arm in silence.
  - Incrementality. Each case split with an excused constructor notes an `AwaitedBy`
    edge on that constructor's declaration, so an edit in a session that constructs the
    first `Box` re-checks every partial split over `Box`'s type immediately.
- F5i. Mentl writes each file's import lists. Every outside name a file uses is an
  entry, except for the prelude's words, so a declaration added to another file cannot
  take a line over. A line with no list then brings nothing.
  - What a person sees. Nobody types an import line by hand, and a beginner need not
    know which file holds `print_string`. A person writes `area`; the page writes the
    entry as they type, `mentl run` fills a unique proven entry in a forked arena at a
    terminal (`L2`), and `mentl tighten` writes the file's lists on disk. A file that
    lacks names under `mentl check` is told once per missing module, with the whole
    import line to write, where today it is told at every use (§7). An entry that
    nothing uses is removed by `mentl tighten` and is never an error.
  - Why such a list is no inventory. The effects of a function follow from its
    text and from the faces of what it calls, so a list of them is a copy. Which
    declaration a name meant when it was written follows from nothing in the file,
    so the entry is the one record of it, as a lock file is. §9's first law
    already calls the import block a decision that the medium maintains.
  - Every file has a spelling. One whose name holds a hyphen has none today (§7).
  - The prelude's words need no entry. Because `F5c` resolves file declarations and
    import entries before the prelude, a word added to the prelude cannot hijack any
    file declaration or explicit import entry.
  - What the lists cost. The compiler's program is 92 files, and its 804 import
    lines bring 203,375 names. The files use 10,024 of them, at 41,567 places.
    Written as lists the lines hold 4,702 entries, six on a line and 102 on the
    longest: 60,324 characters beside 4,453,513 bytes of source (a counting build
    of pin 711's source, 2026-12-26). 173 entries stand for a declaration that
    only a comment cites. A list wider than the line is filled to the width, as a
    roster is, where F5b writes one name on a line.
  - What the lists give. A change's import lines show each outside declaration it
    newly uses, to a person who reviews it as plain text. An upgrade compares the
    faces of the listed declarations alone, and a negation on an import line
    (§11.4) is asked of them alone. A declaration that moves or is renamed changes
    one entry in each file that lists it, and no line that uses it.
  - What it changes. The formatter fills a list to the width. `mentl tighten` gives
    each line that has no list one, from the names the file uses, and takes out an
    entry nothing uses. The verb then writes the lists of src, lib, examples and
    tests, and `line_brings` (src/graph.mn) loses its case for a line with no list.
  - What leaves with that case: F5c's last step except for the prelude, and the refusal
    of a name that two files bring.
  - Commands that verify or inspect never mutate files on disk (Go 1.16 stopped mutating
    `go.mod` during read commands such as `go list`, go.dev/blog/go116-module-changes,
    read 2026-12-26); their messages print the exact line and command that writes it.
  - Why others chose as they did, by their own documents (read 2026-12-26). The
    style guides of Python and Google, Go's review guide and the Rust book warn
    against importing a whole file, since a reader cannot see where a name comes
    from, and Rust's adds that a change in the other file can change what is
    brought. Zig took its form out in 0.15.1 for the same reader, and says that
    incremental compilation got simpler. Java 25 added one (JEP 511), so that a
    beginner need not learn where a class stands, and says that many prefer single
    imports in large, mature code. Each weighs the writer against the reader,
    because a person writes the lines. Editors for Go, Haskell and TypeScript
    write them already.
  - The alternatives.
    - Import lines as they are, and a question where two files bring one name. An
      addition can then still stop a line that was right.
    - Overload resolution by argument types on every build, as in Koka, Lean 4 and
      Swift. In Mentl a parameter's type comes from what the body does with it, so the
      name would wait for the type and the type for the name (`fn twice(s) = 2.0 *
      ??(s)` on pin 711), structural map aliases share one underlying type (§7),
      worst-case resolution is exponential, and a fitting declaration added later still
      breaks existing code. Mentl uses types to pick *once* when writing the import
      entry, and the entry locks that choice in plain text.
    - Module prefix at every use (`circle.area`), repeating 41,567 times what import
      lists state 4,702 times and overloading `.` between record fields and files.
    - External hash databases, as in Unison, which prevent plain-text reading and
      merging without the tool.
- F5c. A name means the nearest declaration of it, in three steps, and never the
  newest declaration in the whole program. A binder around the place comes
  first. Then what the file writes itself: its own declarations and the entries
  of its lists. Then the prelude's words. So two files of one program may each
  declare `main`, `count` or `len`, and a file with a `max` of its own reaches the
  library's by an entry that gives it another name (F5g). A name that the file writes
  twice, as a declaration and an entry or as two entries, is refused at the second. A
  declared type's name and a declared effect's name stay one for the whole program
  until F5d.
  - Why nothing else comes along unnamed. Where a whole file is imported, a library
    that gains a function named `len` can take the name over, and nothing says so.
    Kotlin's order of steps has that gap (its specification, "Overload resolution"),
    and the paper on Koka's overloading calls the same gap in its own "not ideal"
    ("Default Implementations"; both read 2026-12-26). F5i closes it before this
    lands, and K3a already keys every lowered declaration and twin by handle.
  - Fails today (§7, "What a person meets"). `fn rest(a, b) = a` in a program
    brings 2 errors at library lines beside its own, `fn len(a, b) = a` brings
    63, and `let len = 4` brings 126 there and none at its own line (pin 702).
    A program's `fn count` beside the library's is refused across the whole
    program (tests/micros/mn-link-name-collision-refuses.mn). On pin 709, a
    file with `fn helper() = 1` that imports a file with its own `fn helper()
    = 2` is refused twice: `E_DuplicateFnName` at the first, and
    `E_MissingImport` inside the imported file, whose own call of `helper` was
    read as the importing file's. Two values of one name are not refused at all,
    and what a use means depends on the names of the files and on what was
    compiled before (§7).
  - Measured on pin 711 (2026-12-26) with programs of two files that declare one
    name and each use it only inside: a function, a value, a handler, a
    constructor, a sum, an effect, an operation and a record type. All eight are
    right and all eight are refused, and six are told to import the other file.
    Of two aliases of one name, `type Count = Int where 0 < self` and `type Count
    = Int where 0 <= self`, the order of the import lines decides which rule both
    files are held to.
  - What is known of the scope (src/env.mn, read 2026-12-25). It is one buffer
    of names, each with the node that declares it, and an index by name.
    `env_resolve(name)` answers the newest entry, a local binder or a
    declaration of any file. 25 places call it and 32 call `env_lookup`, which
    reads what the judgment published there. A type's name is asked for by its
    kind (`env_resolve_type`, `env_resolve_declared`, 4 places each).
  - The form. `env_resolve` takes the file the name is written in, and its one
    answer is a declaration, a declaration the file does not see, or none. An entry
    is found by the edge its list holds, so `first_link` asks nothing more. The index
    by name stays the one index, since a name has one declaration in nearly every
    program. A project's folder of a thousand roots has a thousand declarations of
    `main`, and F5e measures what that costs.
  - `main` needs nothing here. Since pin 720 the program's root is an edge of its link,
    drawn to the entry file's own `main` (`program_main`, src/graph.mn).
  - Places that find a declaration by its letters where a node is in hand:
    an operation's cost in the lowering (`op_disc_holds`,
    `lower_perform_dispatch` and `op_answers_its_driver`, src/lower.mn), an
    arm's grade (`callee_tails` and `callee_grade`, src/infer/grades.mn, and
    `arm_joined`, src/infer/handlers.mn), an effect in a clause
    (`effect_refs`, src/infer/installs.mn), `map` for a sequence fanout
    (`infer_fanout_seq`, src/infer/walk.mn), and the comments' citations
    (src/infer/mentions.mn). Each reads the edge or asks in the file of its
    node. `vocabulary_decl` asks in the prelude's own scope. Of the 5 places that
    read `env_snapshot`, the search at a hole wants one file's scope, `variants
    NAME` and the search for a type's constructors want what the type's own
    declaration holds, and the audit's effects and `unresolved` want the program's
    declarations, which the graph's modules hold.
  - The second declaration of a name inside one file is refused at the second,
    where `pre_register_fn_once` (src/infer/prereg.mn) keeps one list for the
    whole program today. Types, constructors, effects and operations stay
    program-unique until `F5d` keys `TName` and `EffName` by declaration handle.
  - Measured before the box is cut: what `mentl where`, `refs of`, `type of` and
    `mentl why` print when two files in a link declare the same function name
    (accepting `module.name` or file path qualification).
- F5g. An entry of a list may give the declaration another name in that file (§4㊶).
  With `import circle {Circle, area: circle_area}` beside `import square {Square,
  area}`, one file uses both files' `area`.
  - Fails today: the form answers "expected `,`, found `:`" (pin 711).
  - The form. It is the record pattern's. The left side is a written name linked
    to the declaration, as an entry is today, and the right side is what this
    file calls it. A use is linked to the declaration itself (and lowered by its
    handle via K3a), so `refs of area` lists it, and it prints what its own file
    calls it. The caret says both names. `mentl rename` at the declaration writes
    the left side, and at the new name it changes this file alone. `mentl fmt`
    writes the entries in order.
  - Refused where it stands: a new name that the file already has, one
    declaration entered twice, and a new name in the other case (`Shape: shape`).
  - It reads the edge of an entry (`mentl query FILE "refs of NAME"` lists it on
    pin 711), the names a line brings (`line_brings`, src/graph.mn), K3a's
    handle-keyed lowering and F5c's lookup by file. A type's or an effect's new
    name waits for F5d, since every type holds their letters until then.
  - Measured before the box is cut: how many diagnostic and head printers print a
    declaration's own name where they should print the viewing file's local alias.
- F5d. A declared type and a declared effect are known by their declaration.
  A type's value holds the letters of its name today (`TName`, `EffName`), so
  two files cannot declare one type name, and a rename that reaches a name
  written inside a type is refused (SYNTAX, "A rename is one write at the
  declaration"). The value holds the declaration's node instead, and every
  printing reads the name there. Not yet measured: the places that build or
  take apart a `TName` or an `EffName` (`mentl query src/main.mn "refs of
  TName"`), and the places that spell an effect in a text
  (`Hβ.modules.vocabulary-held-by-declaration`, including `effect_yield_facts`,
  `src/lower.mn`). Not yet known: how one file uses two types that share a
  constructor's name, since no list can enter a constructor alone (§4㊶).
- F5e. A command reads the graph its file stands in (§4㊵). The link's walk
  takes every file of the project's folder as a start (`walk_from`,
  src/driver.mn), so the context holds each file as a module with its import
  edges, read once. `mentl rename` and `mentl move` are judged in every module
  that can see the declaration. `mentl run FILE:L:C` and `mentl compile
  FILE:L:C` take the roots that reach the `??`. `mentl check` and `mentl
  teach` with no path read the project of the folder they run in. `program_of`
  and its one file name leave src/driver.mn. §7's three programs are its
  failing tests. A file is then known by one name. Today the file a command
  names is known by the path as typed and every other file by the spelling of
  its import line, so one ring is told with other names, and at another line,
  from each of its files (tests/frontier/rings.transcript, the two checks of
  ring-demo/tangle). Not yet known: how the folder's graph is kept between two
  commands at a terminal (the image, §11.6), and what a folder of a thousand
  roots costs, as tests/micros is. What only one program decides is still
  settled one root at a time, and F5f (Stage 7) judges every root in one
  graph.
- L2. An unbound name and an unhandled effect are edge holes (§4㊷), solved by the
  same forked-arena search that fills a `??` (§4⑰, §4㊲) and projected identically
  in the browser page and at a terminal (Morgan, 2026-12-26).
  - What a person sees. `fn main() = print("Hello\n")` is all a first program needs
    a person to write.
    - In the page (`mentl space`), typing it writes `import io {print}` above and
      `~> stdout_console` behind `main`'s body live.
    - At a terminal, `mentl run hello.mn` fills those unique proven edges in a
      forked arena (`src/session.mn`, `src/answers.mn`), runs the program at once
      without modifying `hello.mn` on disk, and prints on standard error the two
      synthesized edge lines (`+ import io {print}`, `+ ~> stdout_console`) beside
      `mentl tighten hello.mn` (or `mentl accept hello.mn`) to save them.
    - Read-only verification commands (`mentl check`, `mentl compile`, `mentl
      query`, CI) never run with implicit edges and never touch disk: they exit
      nonzero and print the exact proven edge lines and the one command that writes
      them.
  - Fails today: the first program meets three errors in a row, and `area(Circle{r:
    2.0})` beside a `circle.mn` that declares both is told that neither name exists,
    with no word of the file (§7).
  - Names. The candidates are each declaration of that name in the project (`F5e`)
    and in the library, plus in-scope names at edit distance 1 when none exist. Each
    candidate import entry is judged in a fork (`rewritten_judged`,
    `src/driver.mn:714`), and only proven survivors are kept.
  - Effects and capability consent. The candidates are handlers in the project and
    library whose arms answer the unhandled effect. Whether a handler reaches the
    host is read off its inferred row (`WASI` present), never from a hardcoded list
    of names. A `WASI`-reaching handler counts as an automatic single-fit edge
    **only** when the file holding `main` performs that effect in its own written
    text (`written_children`, `src/graph.mn`). When an effect arrives transitively
    through an imported file, Mentl never auto-installs a host capability: both the
    page and `mentl run` print the call path and present the numbered choices (the
    host handler, a recording/replay handler, or a pure model handler), waiting for
    an explicit choice. Where an answering handler introduces a residual effect of
    its own (such as `wasi_filesystem` performing `Fail`), the search chains until
    `main`'s row is closed.
  - Ties. Where two declarations or two non-host handlers both prove, the question
    is raised through one effect operation (`AskEdge`), answered by the page's lane
    runner, by interactive choice or `mentl run FILE:L:C` at a terminal, by
    structured candidates on `mentl mcp`, and by a hard refusal in non-interactive
    builds.
  - Proposals at `??` and `mentl teach` use the same project index so they can offer
    a declaration from an unimported module together with its import entry (removing
    lesson 7's dummy `import dsp/cfc` line).

#### Stage 3 · Canonical five-operator surface

Morgan asked on 2026-12-23 for the best order of the work. R9 to R11 rewrite most
of the compiler's source into Mentl's canonical five-operator form, with `mentl
fmt` and `mentl tighten` doing the mechanical writing. Running Stage 3 before the
remaining 15 long files are split (`F17`) buys two things: `R11` deletes 1,258
constructor rosters (`2,585` lines on pin 702), and `R9` removes 7,123 `match`
keywords and `parse_arm_list`'s synthetic `LambdaExpr` wrapper before `F17` and
`K3b` touch the remaining walks.

- T5b. What a declared type states of a field is a fact of every value of the
  type, records and constructors alike, since every way to make such a value
  claims it. Stands before `R9` to `R11` and `mentl tighten` sweeps because
  lifting a redundant parameter type annotation must never lose a field's
  refinement (§7, `text_from` in `src/lexer.mn`). §7 has the programs that are
  right and refused today; a stage's element and what `find` answers are two more.
  The fact is read off the value's type, so no walk computes it (§4㉞), and a more
  exact reading, such as the constant a literal holds, is still tried first. A
  construction whose claim is not proven pays the `Trap` where it stands, so a
  declared record handed on owes nothing. What a declared type's argument says
  inside a function's type is asked and relied on in the same way: §7's
  `divided`, which takes a `Maker(Positive)`, is right and is refused. Not yet known: the size of the wider
  rule, by which every open claim pays where it is raised and every reader
  relies on it, a `let`'s and a declared return's too.
- R12. Every comment is written back where it stands. R9 to R11 have the
  formatter write most of the compiler's source again, and it refuses a file
  whose comment it would lose, so this stands before them. §7 ("Comments and
  documents") has the shapes it refuses or moves, and their programs are its
  failing tests. The form: a comment belongs to a node of the innermost block it
  stands in, and every place one can stand has a node. A field of a declared
  record type has none today, since `TypeDefStmt` holds a name and a type for
  it. Neither has the end of a block (`parse_block_body`, `src/parser.mn:2813`,
  mints a trailing `LitUnit` only when no final expression stands before `}`).
  The node is found by walking down the statement's tree to where the comment
  stands. Today `comments_placed` (`src/parser.mn`) compares each comment with
  every node made while the statement was parsed, those that no tree holds among
  them. Measured before the box is cut: how a comment after a block's final
  expression and a comment behind a multi-line pipe chain's last stage attach
  without altering the block's value or violating SYNTAX's chain-interior rule.
- R9. `match` leaves the language, and `{ Pat => body, … }` becomes the single
  case-function node in the graph (§4㊴). Measured on pin 714 (2026-12-27): the
  wheel holds 7,123 `match` sites (1,497 single-arm product destructures and 1,824
  `Option` splits) beside 1,833 `|>`, 562 `~>`, 6 `<|`, 4 `><` and 1 `<~`. Today
  `parse_arm_list` (`src/parser.mn:2553`) wraps `{ Dot => 0, Line(n) => n }` in a
  synthetic `LambdaExpr` with a fresh `al_prefix` parameter and a
  `MatchExpr(VarRef(fresh), arms)`, so `s |> { Dot => 0, Line(n) => n }` lowers
  through `lower_applied_in_place` (`src/lower.mn:2726`) with an extra `LLet` and
  emits a different Wasm module from `match s { Dot => 0, Line(n) => n }`.
  - First, make `{ Pat => body, … }` one canonical case-function expression in
    the graph (deleting `arm_list_param`'s synthetic `LambdaExpr`/`VarRef` wrapper
    and `format.mn`'s reverse-detection of `al_prefix`), applied directly in place
    when piped (`s |> { … }`) and minted as a closure when used as a first-class
    value. `mentl fmt` renders a multi-arm split as `s |> { … }`, renders a
    single-arm destructure as `let` where it heads a block or body (and as `|>`
    elsewhere), and parenthesizes a scrutinee that is itself `~>`, `<|`, `><` or
    `<~`.
  - Second, `mentl fmt` rewrites `src/`, `lib/`, `examples/`, `tests/` and
    SYNTAX's fences, and `match` is removed as a keyword (refused once with the
    `s |> { … }` or `let` replacement, the way `for` is refused).
  - Proved by the march and byte-identical emission on `examples/` before and
    after the rewrite.
- R10. The five topological operators share one level (§4⑩). The parser reads
  `|>`, `<|`, `><`, `~>` and `<~` left to right at one precedence level, and
  `mentl fmt` writes the parentheses the new table needs before the parser flips,
  so no existing program changes meaning. A product value fills a stage's open
  parameters when arities match (`pairs |> each(f)` over a two-parameter `f`,
  extending `pipe_merges` in `src/lower.mn:2820` from inline `><`/`<|` products
  to any product value). A chain of two or more stages formats one stage per line.
  Red today: `(1) >< (2) |> inc` parses as `(1, inc(2))`, and `pairs |> each(f)`
  over a two-parameter function is refused.
- R11. A default arm answers the empty value (§4⑪), and the constructor rosters
  leave. `_ => None` stands over a sum, and so do `[]`, `false`, `()` and `""`; any
  non-empty default value over a sum stays refused. `mentl tighten` rewrites
  qualifying wildcard rosters (1,258 arms on pin 714; 669 of 1,383 answered the
  empty value on pin 702 across 2,585 roster-only lines) into `_ => <empty>`, and
  an edit in a session that adds a constructor reports once at each default over
  that sum so no new case goes unread.

#### Stage 4 · Whole numbers, bytes and single-subject files

These read what K7 carries: which list a number is stored into (`F15`, `F11d`).
The long files are parted once K7 has deleted the walks that stand in them
(`F17`).

F15. An Int is the whole number, stored by what is proven of it (§4㊳). §7's
   first program prints four wrong numbers today.
   - Why here. A list stores its numbers at one size, and which list a store
     reaches is what K7 carries. T1 and F11e read F15: the verifier leaves
     `xs[i]` open under `0 <= i && i + 1 <= len(xs)` only because `i + 1` can
     wrap. So does R3, since the host's clock counts in nanoseconds, which need
     8 bytes.
   - The 8-byte form exists in part. The emitter and the lowering name `RI64`
     in 24 places and `RF64`, a Float's, in 35, and a number pinned to `i64`
     passes the check and does not build (§7).
   - Measured first, by a census shape: how many results of `+`, `-` and `*` in
     the compiler's own source are proven to fit 4 bytes today.
   - Not yet known: how a size travels through a function used at several of
     them, as one more fact in the value's type (§4㉞); what a number with no
     limit is made of, a list of words or one word with a list behind it; and
     which operations wrap by name.
   - Two more readers of a value's range, each seen working in Blood (blood-lang.org,
     read 2027-01-01). The check of a match's arms: literals that cover the range
     need no `_` (§7's `Month`). And the layout of a sum: the values a range leaves
     out can say which constructor stands there, so an `Option(Month)` fits in one
     byte with no tag beside it. The second is M9's, a projection of the range.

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
   - F11d. A byte is an `Int` between 0 and 255 (§4㊱): its range is
     proven where a value is stored as a byte, `Byte` meets `Int` as a
     range meets its base, and a store into a list checks nothing a type
     already says (`Hβ.infer.byte-narrowing-ground-discharge`). Measured
     on 2026-12-18 on pin 696, with programs and with a probe compiler
     that reported each place `same_ground` (src/infer/unify.mn) lets a byte and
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
       is paid as the last item here says. It is F15 at one byte, and the two
       are designed together.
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

F17. A source file holds one subject (§4⑲). The pin serves what makes the cuts:
   `mentl move`, the questions `groups`, `needs in MODULE` and `needs of B in
   A`, the refusal of files that import each other, and the board's count of
   long files (CLAUDE.md, "Mentl builds Mentl", has the rule and the reasons).
   The judgment is parted: `src/infer.mn` held 21,556 lines and holds 251, and
   35 files under `src/infer/` hold the rest, each with its subject at its
   head. What is left is to part the other long files.
   - Why here, after `R11`, `K7b` and `K7c`. `R11` removes ~2,585 lines of
     wildcard constructor rosters from the remaining walks before they are
     measured for cuts, and `K7b` and `K7c` delete `roots_walk` to
     `named_reference` in `src/verify.mn`, all six `src/infer/store_*.mn` files
     (4,227 lines), `region_tracker` in `src/own.mn`, and `fn_leaves` in
     `src/infer/channel.mn`. Landing `K7b` and `K7c` first avoids splitting and
     moving condemned code and avoids carrying `K7b` across 15 file cuts by
     hand.
   - The law. A declaration needs each one it refers to. Declarations that need
     each other, directly or through others, are one group, and a group stands
     in one file. Two files that import each other are one file written as two,
     so a cut is right only where the part that leaves never needs the file it
     left. The verb refuses any other cut and names what crosses.
   - Measured. `mentl query src/main.mn "census long-file"` lists 16 files
     longer than 1,500 lines on pin 714, from `format` at 1,820 to
     `backends/wasm` at 9,592 (`lower` 7,897, `verify` 7,453, `types` 6,553,
     `query` 4,204, `parser` 4,051, `graph` 3,520, `derive` 3,384, `asm` 2,745,
     `main` 2,559, `infer/walk` 2,550, `synth_proposer` 2,523, `effects` 2,208,
     `space` 1,972, `pipeline` 1,849). No two files import each other: the pair
     of `types` and `effects` ended when the 85 declarations that print types
     and reports left `types` for `src/render.mn`. Three files hold one walk
     longer than the limit before `R11` removes their rosters: `infer/walk`
     (one group of 46 declarations in 2,080 lines), `lower` (56 in 1,816, pin
     705) and `backends/wasm` (40 in 1,629, pin 705). The parser's longest
     group is 1,443 lines.
   - What a person sees. Each surviving long file is parted into files named
     for their subjects, each with a head comment that says what it holds. The
     count of long files and its ceiling in `src/board.mn` fall with each
     landing from `F17d` on. A drawn-line comment that marks a subject inside a
     long file leaves with the cut (178 stand on pin 714).
   - How a cut is planned. A file's subjects are not ranges of its text. Of 44
     subjects read off the judgment's text in its order, 43 needed each other
     in a ring. `mentl query src/main.mn "needs in MODULE"` lists, for each
     declaration of a file, what it needs of that file. From that list the
     subjects are written lowest first. Where a declaration needs a subject
     above its own, it moves up to that subject or what it needs moves down,
     whichever moves fewer lines, and a group moves whole. For the judgment
     that filed 2,833 of 20,455 lines under another subject than their place in
     the text suggested.
   - The plan is the next verb gap. `F17d` first lets `mentl move` take a whole
     plan, several destinations judged once, and answer a plan that cannot
     stand with the declarations that must stand elsewhere. Not yet known: the
     form a person writes a plan in. Two defects of the verb, found on
     2026-12-24, are `F17d`'s as well. Under `F5c`/`F5g`, `mentl move` updates
     selective import lists — taking a moved name out of one file's import list
     and putting it into the destination's. And text moved to a file that ends
     in a comment no declaration follows no longer takes that comment for its
     own: on pins 707 and 708, with `low.mn` holding `fn one() = 1` and a
     trailing comment below it, `mentl move main.mn:4 low` answered "nothing
     written — the comment on main:3:1 cites the declaration at low:1:1, and
     would cite nothing the program declares in the moved text", naming the
     comment's place one node late (the first parameter, where the function
     stands).
   - How a cut is made. The subjects are moved lowest first, so that what moves
     needs nothing that stays. A refusal names what crosses, and tells a call
     from a citation. A comment cannot cite a declaration of a file that
     imports its own, so such a citation is said in plain words before the
     move.
   - Ownership markers. Before a file is parted, each hand-written `own` and
     `ref` is taken out where `mentl doc FILE` prints the same heads without
     it. `tools/drift-audit.sh` refuses a file's rise only where the count over
     all of `src/` rises too, so a marker that moves is read as a move.
   - How a cut is proved. The verb compares every reference, and every mention
     in a comment, before and after, and writes nothing where one would reach
     another declaration. Then the pinned compiler and the one built from the
     parted source each compile one fixed source, and the two modules are equal
     byte for byte. With `K3a` landed in Stage 2, emitted WebAssembly symbols
     key on `Node` handles rather than file-prefixed string names.
   - What moves with a cut. `tools/verify.sh` names the source files where it
     looks for quoted library names. `PLAN` and `SYNTAX` name a function beside
     its file, as in "(`enforce_row_gate`, src/infer/enters.mn)". Each is
     brought up to date by the landing that moves the function.
   - A cut adds no code to the wheel, so it adds no place that can trap, no
     walk by an index and no list of names. The verb's plan is new code, and
     `F17d`'s box says what pays for it.
   - Three landings. `F17d` builds the plan into the verb and parts the
     surviving declarations of `verify`, `types`, `effects` and `graph`. `F17e`
     parts `lower`, `backends/wasm`, `derive` and `asm`. `F17f` parts `parser`,
     `format`, `query`, `synth_proposer`, `pipeline`, `space`, `main` and
     `mentl`. Each receipt carries `census long-file` and the board's banner
     count before and after.

#### Stage 5 · A program with a hole runs once for each answer

- L5d. The search counts an entry's choices once, when its index is built.
  Today it counts them at every argument of every call it tries (§7).
- L5e. What an answer asks of its caller goes where an argument's demand
  goes. Since pin 721 what an answer needs of a parameter is asked of the calls
  that hand it over, and of their callers in turn
  (tests/proposals/callers-break-it.mn and its three neighbours). What is left
  is §7's program whose answer is a function.
- L5f. An answer is asked about every claim that stands on what the program
  does today. Since L7 a claim whose reading went through a function's calls
  or a handler's arms is noted at each of those places (`AwaitedBy`,
  src/types.mn), and an edit asks it again when one of them changes. An
  answer tried at a `??` asks only the claims that wait for the hole. It
  reads the same edges for the call it adds, and a write into a list needs
  such an edge of its own. §7's next four.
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
- H5, a host box. A number becomes a dial: the page's lanes play
  the program at a half, at one and at two times a literal, then closer
  steps, and a program is heard before and after an edit. A `??` written as
  an argument of a piped stage marks the pipe's slot, so the number needs a
  name of its own first (`let amount = ??`).
- F13. A call asks what a perform asks: whether any handler of an effect its
  callee's row names has an arm that may yield. Today a list stage whose
  function performs such an op answers an empty list, in silence (§7,
  `map [] []`), and a function whose callee could not write its file goes on
  (§7, "went on after the failed write"). First measurement: what the check
  costs the compiler's own module, since F11b's like change took it from
  840,622 lines to 965,131.
- L6. The medium does not stop, or answer about another program, on common
  code (§7 has each program). Two parts, each complete alone:
  - A compile that finds a saved image builds whatever program the image
    holds. The restore leaves the process's own arguments alone, so the
    entry asked for is read again after it and compared with the image's,
    and an image of another entry is not used.
  - The e-graph's pass reads each of 534,608 handles up to six times, once
    for each rule. It reads a node's body once and picks the rule by the
    operator (`apply_rules_at`, src/egraph.mn), about 2.7 million reads
    fewer in a compile of the compiler.

#### Stage 6 · A function's row travels with the function

- F9d. A declared type that holds a function takes the row of that function
  as a parameter, instantiated where the type is used (§4㉜). Today every
  use shares one cell. So a store through a function polymorphic in its row
  leaves a variable nothing joins, and a direct store binds the cell first
  for everyone. What a person sees: §7's programs that store a function
  through `wrap`, through a nominal record, through a constructor used as a
  value or with `??`, and through an alias are each refused where they lose
  an effect and accepted where they are correct. A head shows the row:
  `use_it(ref h: Holds(() -> Int with e)) -> Int with e`. F9b's
  contributions and close (`field_contribution`, src/infer/calls.mn, and
  `field_rows_close`, src/infer.mn) and the declaration's row cell leave. Two
  more tests:
  - `fn under_pause(f) = f() ~> pause`, whose arm stores its continuation
    in a field that `main` resumes after the handler of `Get` has ended: it
    builds and stops for `Get`. It needs the handler's world carried in its
    scheme, as F9h carries its residual (`HandlerKind`).
  - A leak with a closed root: `fn run(g: () -> Int with Pure) = g()` and
    `fn use_it(h) = match h { Holds(f) => run(f) }` over a stored `op`.
  - `fn unused() = Holds(() => ask())`, which nothing calls and which has `fn
    quiet() with !Ask` refused (§7, the fifteen additions).
  Where an edge cannot be joined the store is refused, naming the field, the
  storing function and the store. The landing ends with the root rule as a
  refusal (§4㉛), and its finish line is that the refusal fires on no sound
  program: `mentl query tests/crown census root-open` falls from 2 to 0, and
  tests/micros the same. First measurement: the declared types and the
  aliases with a function field in src/, lib/ and examples/, which no
  question lists (a census shape of this landing), and the heads and
  contracts that change.
- T2. A negation holds through a recursive group. Where a use first meets a
  group member's pre-registered row with a closed one, the bind becomes a
  cap the member's exit judges (§11.1(a)); the site is `unify_row`'s test
  `row_kept_by_exit`. Four fixtures, one for each ordering of §7's program
  whose `pick` chooses a member of its own group, with one contract. A fifth is
  §7's `quiet`, `both` and `other`, which is right and is refused in either
  order. Not yet known: the form of the cap. The attempt of 2026-10-30 refused
  the compiler's own label walk, and its box starts by writing why as a program.
- F9c. A function value that meets another at a branch join keeps the row
  each branch brings. `fn pick(f, b) = if b { f } else { () => 1 }` closes
  the row of `f` to the literal's empty row, so `pick(() => op(), true)`
  under a handler of `E` is refused (pins 681 to 683). It is designed with
  T2 and measured under permutation first. Not yet known: which unify the
  join runs, and whether a join can take the union of its branches' rows, as
  `learn_flow_rows` does for a call's positions.
- R2. A handler declared inside a function body, or written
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
  free-variable walk, for `mentl accept` to write; SYNTAX gains the
  sentence. A handler
  named as a value (`let h = asking(twice)`, then `~> h`, today
  "nothing handles Ask(e, e)") is refused with a message that says
  handler values are not built yet. It leaves alone nested functions,
  handler chains and configuration. Proved by a teach fixture and a
  proposal fixture, then `mentl test tests/teach tests/proposals`.

#### Stage 7 · The mechanisms, and what reads each

- K4. The index of the install that answers each operation (§11.1(a)): an
  effect in a row names its install, and a perform is charged with what the
  answering arm writes and reads what it answers. Its tests, whose programs
  are in §7:
  - the seven in which a handler's arm writes what its operation is handed
    or its configuration (K4a);
  - F9j, two performs that hand one install different functions: the row
    keeps the first of two colliding instances (`row_entry_collides`,
    src/effects.mn), so the second function's effects are lost;
  - F9i, a negation that does not read an instance's arguments (§4㉚), and
    an operation no handler answers, whose thread stops for `E`;
  - F9k, an arm that answers the function it was handed;
  - F9l, a function an arm writes to its handler's state, whose type takes
    its row from the initial function: a state field is one cell per install;
  - K1b, a list handed to an operation and answered back or stored into, of
    which the label check loses sight (with K7);
  - the four handlers that nothing installs and that change a program today,
    `asks_twice`, `gives_up`, `zeros` and `typed_in`: an operation costs and
    answers what the handlers installed over it say, so `with !Alloc` on a
    function that performs one is asked at the install that answers it, and is
    refused there when that handler keeps the continuation;
  - `half() ~> at_rate(speed)` and `fn f() with !Say(Loud) = say(Soft)`: two
    arguments that name one declaration are one argument, and two that name two
    constructors are two, wherever each is written and whether the clause is written
    out, named by an alias or part of a function's type;
  - `under(() => rate()) ~> calm(5)`: in the type of an operation, a name that is a
    parameter of its effect, or its own, means the instance at hand;
  - `with !Sample(rate)` over a `rate` that holds text, which is refused, and
    `with State(Int)`, which means what the medium means when it prints it. A type in
    an effect's argument is read as a type is anywhere else (`frag_arg_same`,
    src/effects.mn, compares such arguments by where they stand).
- K1f, a test of the evaluator's reading of what a value depends on (§11.2): what decides
  whether a store, a state's write or a resume runs (§7's implicit flows). Nothing is
  added to today's label check for it. A label does not ride a value's type: Pottier and
  Simonet write that a directed view of the flow is essential, since it is more precise
  than one that unification builds ("Information Flow Inference for ML", 5.2).
- K2. The face's contract part: each declaration publishes the claim nodes its
  body raised, beside its parameters' stated and learned preconditions, their
  guard rows and the needs that wait at its body (pin 721). One mechanism then
  holds what a caller pays: a need carries the row it guards and travels in a
  function's type, and the learned rule leaves. The read of the whole verdict column, its two filters
  (`in_link_now`, `link_held`) and its read arenas leave with it (§11.10), and
  edit-cone cutoff (`O1`, §11.6) compares faces directly.
- T1b. A call that leaves open a claim its callee's body leans on is
  refused, with the guard that settles it. A callee leans on a parameter's
  claim when a proof in its body stood on it: `guard_stood` (src/infer/rows.mn)
  moves the row the proven claim guards into that parameter's guard, and
  `pay_guard` charges it at a call whose argument does not hold the claim,
  while the check the proof removed never runs. The refusal reads each
  claim's verdict after the settle, since a claim can be proven later
  through what the program's calls hand it, and K2's face lists a
  declaration's claims. Red first:
  tests/micros/mn-witness-proven-read-stops.mn, `at([4, 5], k - 3)`, builds
  today and only its witness build stops. Of the 123 claims open in the
  wheel and the examples on 2026-11-13, 41 were stated refinements a call
  leaves open, and 33 of those lean on nothing; 17 are `ReducibleAngle`
  claims, which wait for a Float range (§11.3).
- T1c. An undecided stated claim refuses the build, once the count of such
  claims in `examples/`, `lib/` and the wheel is zero. It is asked where a mistake is
  (`in_the_way`, src/reach.mn), of the claims in code that runs. R1b lands with it:
  the library's five guards that call `trap` (`make_list`'s size,
  `list_index`, `store_strided`, `list_set`, `slice`) become claims proven
  at the call. A claim at each explicit call of `make_list` proves 81 of
  102 (pin 696), and one on `list_set` leaves 120 of 123 open (pin 691). Its
  tests: §7's fifteen label programs left pending, and a function with a
  precondition stored into a list that also has a writer out of sight. Not
  yet known: how many callers do not prove the claims today.
- T1d. A predicate the verifier cannot decide is refused where its type is
  declared. A bound on the board holds the checks the compiler emits on a
  claim's behalf, so no landing adds one.
- K3b. Lowering writes columns on `Node` handles, and a continuation is
  `{frame_record, resume_node}` (the second half of `K3`, §11.2; `K3a` in Stage
  1 already replaced string-keyed identities in lowering and emission with
  `(Node handle, TwinKey)`). Lowering moves off the 7,503-line `LowExpr` second
  tree and onto columns of the judged graph, read alike by WAT emission, the
  internal evaluator and native Thumb-2 emission (`N0`). `capture_frame`
  (`src/lower.mn`), which today duplicates the rest of a block into a new
  WebAssembly function at every multi-shot or abandoning perform site (`O(N²)`
  emitted instructions and §7's handler-config and share-under-persist capture
  failures), is replaced by a frame record in the image plus a resume-node
  dispatch inside the frame's single function. Module-scope `let` bindings
  become columns on their pattern binders, supporting destructuring (`let (a, b)
  = …`) and partial-application value globals (`let inc = plus(1)`). Proved by
  `m3 == m4` with `LowExpr` and the string-keyed reach walks deleted.
- K1, the reach (§11.1(c)), whose first piece is src/reach.mn (pin 720); K5, the face's row
  and the primitives' faces (§11.3); K6, the whole-truth row (§11.1(b)). Each
  lands first with the answers today's separate walks give, then deletes those
  walks.
- R1. A pipeline over a list passes `!Alloc` and `!Trap`: `fn energy(xs)
  with !Alloc = xs |> map(square) |> fold(0, plus)` is refused today while
  the same sum as an index walk is accepted (§11.13).
- R1c. The walks written by hand to keep a count down become stages again,
  since no stage can trap (pin 699): `pt_keys_below`, `pt_leaves`,
  `put_parents`, `distinct_handles`, `product_filled`, `handed_at` and the
  path-proof, binder-bound and store-contents helpers. One landing for each
  module group, its receipt carrying the module's census on both compilers.
- R5. `xs >< f` runs `f` on each element whatever holds the function. Today
  only a declared function is read as a stage (`declared_arrow`,
  src/infer/stages.mn), and a constructor, an operation, a parameter, a `let` or a
  field is paired with the list as a value (§7). The form reads the type of
  what stands there, judged once. Fixtures in tests/syntax, one for each.
- F5f. A project's roots are judged in one graph (§4㊵; F5a to F5e stand in
  Stage 2). Each module is judged once, after the modules it imports, and
  publishes its declarations' faces. What only one program decides is settled
  at each root over that shared judgment: what its calls hand a parameter, and
  which handlers can answer an operation. It reads K4, since today one
  handler's arm sets an operation's cost for every program that holds the
  handler (§7), and the face (K2, K5). A battery is then a project whose
  fixtures are its roots, which is the form P10 reaches by forks.
  A face must be whole when its declaration's judgment ends, so no use in another
  file can still decide it. `let boxes = make_list(2)` leaves open what its list
  holds, and the first file that stores into it decides for all (§7). So such a value
  is refused where it stands, with the type its uses give it to write: `let boxes:
  [Int] = make_list(2)`. How many module values leave a type open today is not
  measured.
- R4. `main` is decided whole. The board counts 85 fixtures whose `main`
  takes a parameter of a type nothing decides and 7 whose result is a
  variable nothing decides (`battery_root_bounds`, src/board.mn). The
  parameter is the host's `[String]`; a root whose result stays a variable
  is refused or decided, by the rule Morgan chooses (the opening screen).
  First measurement: how many of the 85 read it as something else.
  The command line is `main`'s parameter list (§4㊻, which has the measurements).
  What the landing builds:
  - a default decides the type of a parameter that no call fills;
  - the fold that reads text into a value of a type, beside the fold that prints one
    (src/backends/folds.mn);
  - the start of the module, which reads the words into `main`'s product before
    `main` runs, and ends the run with the head's own text where a word is no value
    of its parameter, as it names a missing environment variable today;
  - `--help`;
  - the compiler's own verbs read by that fold, so that the functions written by hand
    in src/cli.mn leave.
  Not yet known: how a flag is written for a parameter whose name has two words
  (`sample_rate`); how a sum's constructors and a list share one line; and what the
  page and `mentl mcp` draw from the same head (H5, P8). Blood generates the same
  from a record with `@derive(cli.Command)` (blood-lang.org, read 2027-01-01).

#### Stage 8 · The gates and the loop at the keyboard, beside the stages above

These share no reads with the chain, so each lands when its box is exact.

- P13. A false proof is a red fixture the day it is found: a battery reports
  a fixture whose first line states the right verdict and which the pin
  fails without stopping a landing, and the board counts the red ones, a
  count that only falls. Not yet known: how a contract names a red fixture.
- P2. The march is the compiler's own verb, and cost is counted, never
  timed. The wall check refuses at random: sixteen alternating pairs of runs
  put a candidate and its pin 0.2% apart at their medians and 7% apart from
  one run to the next, and P11's candidate was refused three times though it
  executes no more instructions. F17b's, which runs 0.18% more instructions
  than its pin, was refused five times: over ten pairs of readings its time
  stood from 6% under the pin's to 12% over it (2026-12-24). The engine's
  fuel meter reads the same on
  every run (`-W fuel`, with `-W max-wasm-stack=4194304`), so a refusal on
  wall time is settled by fuel until the compiler counts its own work. The
  count of places that can trap is held to the pin on the same source, as
  §4㉗ holds the unplaced values (Morgan, in the review of 2026-12-21).
- P3. What a command prints is a fixture's contract. The frontier gate holds
  68 verdicts that are not transcripts yet. They wait for: a transcript that
  runs `mentl test`; one that runs a program and shows what it printed, and
  the same for two processes over one image; a project folder outside the
  repository; a form for the legs that compare with an outside program, a
  warm image, the terminal's live line or an LSP exchange; and, for the
  relocation pins, K1 and K3. A transcript of a session also states how many
  bytes the session kept, to the byte. That number moves with the compiler's own
  node numbers, so the ten transcripts that state it (pin 712) are written again
  at most landings, and the box says how the line is held without its number.
- P4. A document's quoted output is run again by a command that fails when
  the pin prints something else and rewrites the quote on request (§11.5). The
  README says that every output on it is the pinned compiler's. On pin 711, one of
  the 15 commands it quotes printed something else, and six numbers in its
  sentences were older (2026-12-26). Not yet known: how a number in a sentence is
  held to the command that prints it.
- P7. The board holds the five operators: census shapes for a let-chain and
  for a recursion on a list pattern's rest where a stage says the same, each
  with a ceiling. `mentl check -` reads a program from standard input, and
  `trap-causes` tallies unproven places by the library line they end at.
- P10. A battery judges its library once. Every fixture judges the
  library's six modules again, about 93% of its work (pin 683). The form is
  the fork: the battery judges the library in the outermost instance, and
  each member forks over that version, mints its own modules, is judged,
  planned and read there, and is dropped (§4⑧). An empty fork costs about 36
  microseconds, and a saved image 6.8 MB of reading for each member. Since L7
  a fork keeps new words of its own, and a session serves each command from a
  fork (`in_fork`, src/pipeline.mn). The link walk keeps each held module
  whose text is unchanged (`edit_judged`), and each fork is seeded from the
  root. Measured by `mentl test tests/syntax` against 3.84 seconds. Not yet
  known: whether `infer_program_once`'s settles decide the library's open
  claims again for each fixture; what `emit_context`'s handlers cost; whether
  a contract quotes a node number; how a fixture that declares a library's
  name is refused; and how the witness, propose, teach and transcript steps
  run inside a fork.
- H6, a host box. A fixture uses the feature it is named for. The 17 in
  tests/micros that §7 counts are `mn-cli-dispatch`, `mn-diag-projection`,
  `mn-effarg-node`, `mn-effname-pure`, `mn-egraph-saturate`,
  `mn-expect-recover`, `mn-fanout-persist`, `mn-fanout-simd`,
  `mn-felt-live-read`, `mn-ic-epoch-fixpoint`, `mn-intent-from-node`,
  `mn-labeled-args`, `mn-multishot`, `mn-negation-poly`, `mn-ownership-infer`,
  `mn-param-destructure` and `mn-refine-narrow`. Each is written again as a
  program that uses its feature, or deleted where another fixture already does,
  and its comment says what it tests. First measurement: which of the 17 use the
  feature at all.
- H7, a host box. A part of a document is short enough to ask for by itself.
  CLAUDE.md's "What the work has taught" holds 43 lessons in the order they
  were learned. They are grouped under headings by subject, with none lost:
  the judgment and carried truth; memory and extents; what is lowered and
  emitted; gates, counts and measurements; the surface and prose. SYNTAX's
  longest parts with no heading inside gain headings, so `mentl map` serves
  one rule at a time: refinement types (19 KB), partiality (14 KB), `><` (14
  KB), `~>` (12 KB) and resume discipline (12 KB). Asked for in the review of
  2026-12-21.
- R8. Every token of a program is read, or refused where it stands, once. Each
  program §7 lists under "the parser passes over" checks clean on pin 703, and
  `len([1 2])` is refused with 4 errors, `match (1 2) { (a, b) => a }` with 14.
  - One function reads every comma list: parameters, arguments, elements,
    fields, arms, operations and the rest, where about twenty loops of their own
    do today. A missing comma is one error, and reading goes on as if it stood
    there. A token that can open no item is one error, and the list resumes at
    its next comma or its closer.
  - Two things side by side on one line are refused at the second.
  - A line that opens with `(` or `[` starts a statement of its own, whatever
    stands above it (§7 has the two programs).
  - A statement says its first mistake, and the judgment says nothing about it
    until it is repaired, as it says nothing about a statement whose text the
    lexer refused.
  - A brace nothing closes ends at the next line that opens a declaration at its
    first column, so the declarations below stay the module's. Only a brace that
    the whole rest of the text never closes is read so. In a session a later edit
    far below can close it, so a statement read that way is read again after any
    edit below it (`ends_above`, src/driver.mn). Two things wait for this. A
    quote left out can take a closing brace into its text, and the names below
    are then lost: with one quote taken out at each of 72 places in seven
    programs of examples/, 62 answer one message and 10 answer two to five
    (2026-12-23). And in the page, typing an open brace takes everything below
    it into the declaration being typed.
  - `mentl fmt` fails on a file it did not render. Today it exits 0 (§11.5).
- L8. A change says everything that it did. A person or an agent edits one thing, and
  the answer, in a session, in the page and from `propose`, says what the program now
  does that it did not, and proves that the rest is as it was (§4㊷). Four kinds of
  thing can change without the line that holds them being touched.
  - What a name means. A declaration written below takes over a name used above. `let
    rate = 5` written below `main` takes the answer of a line above it from 30 to 50,
    and nothing says so (§7, pin 711). With F5i only an edit of the same file can move
    such an edge.
  - What a function can do. Its row gains or loses an effect, and another handler
    answers it: "`main` can now reach the network, through `report`, which calls
    `fetch`".
  - What was promised. A claim opens or closes, or is proven on other grounds.
  - What is built. A value, a constructor or an operation is reached that was not, or no
    longer.
  - The form. Each of the four is a fact on a declaration's face (§4⑧), so the answer is
    two versions' faces compared, from the declarations the edit touched to where the
    faces come out equal. `mentl rename` and `mentl move` do it for names today: they
    judge the program again, compare its edges with the edges before (`edges_over`,
    src/rewrite.mn) and refuse where one moves. An edit is compared by the same reader,
    and says what moved where they refuse.
  - It reads the two versions that a session holds (the fork, §4⑧) and the face (K2,
    K5), so its names come first and the rest as the face carries them. Not yet known:
    how a use is found again where the edit moved its line. With a project's graph kept
    between commands (F5e, §11.6), a new version of a library is such an edit too.
- L3. The answer says what was searched: how many candidates were tried and
  how many proved, a question asked at the outermost place the proven ones
  differ and in the program's own names, and a refusal that names the
  argument nothing in scope fills (§11.5).
  A pending claim is said in the developer's words with what would
  discharge it, lesson 7's four lines first. `mentl teach` ranks its steps
  by what each unlocks (§11.5).
- L1c. A call that holds `??` is read by the type the judgment solves
  (§4㉔). It reads what F9d carries for a constructor
  applied with a hole (`Cmd("pure", ??)`). The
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
- L1d. A call of a function whose return type is a type variable is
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
- C1. `mentl audit` writes a receipt: each claim, its verdict, how anyone
  can check it again, the hashes and the commands. It travels inside the
  binary. C2. A module imported with a negation may be emitted as a
  component of its own, so the engine enforces the negation (§4⑯).
- P5. The gates move to the newest stable engine (§4⑯). Wasmtime 47 removed
  wasi-threads, and 51.0.0 is the newest stable release (2026-11-20). The
  gates run 36.0.17, a long-term release that keeps them until 2027-08-20.
  Lesson 10 does not change (§4㉒): where the engine offers no threads,
  `parallel_compose` runs the branches in sequence with the same answers,
  and the module and `mentl audit` say which ran. One leg stays on 36.0.17
  until an engine ships shared-everything-threads.
- P8. `mentl mcp` speaks the current protocol, and claims only the versions
  it serves. Written 2026-11-21 from a probe of pin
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

#### Stage 9 · The memory landings, the evaluator and the world

- M6. Specialized exits per extent, and a closure's type carries the places of
  what it captured (§11.16, item 4), measuring and settling shared-subgraph and
  generic-result moves. Then T4: an extent can end early. A handler answers the
  operation that a guard's other arm performs, or a `Trap` its row admits; the
  extent's memory is reclaimed by cursor reset, its stores into older memory
  are undone from the journal, and the program goes on (§11.12).
- M8. Derived destination-passing allocation and zero-count in-place reuse
  (§4⑨, MENTL_MEMORY.md's M8). Reading `K7`'s directed places, an allocation
  whose result place belongs statically to an enclosing extent constructs
  directly at that destination extent's cursor, so pure inner extents exit in
  `O(1)` by cursor reset with no scan, no journal walk and `$ar_moved` reserved
  for dynamic promotions across open handler arms alone. Along an `own` `|>`
  stage or constructor rebuild whose input dies at the step, the lowering
  reuses the owned buffer or record slots in place without reference counts or
  atomic headers.
- R6. A sequence is built by one literal with parts, `[...a, x, ...b]`, and
  `++` leaves (§4㉟). Landing with `M8`, the literal appends into an owned first
  part's capacity in place, deleting `push` and `lib/lists.mn`'s 4-tag run-time
  `seq_shape` header (§7, "Memory").
- M9. Schedule- and clock-projected layout (§4⑨, MENTL_MEMORY.md's M9). Reading
  `K7c`'s stored ranges (`F11d`, `F15`) and the schedule installed over `xs ><
  stage ~> schedule`, `sequential_compose` lays records out contiguously while
  `simd_compose` and GPU schedules tile fields into lane-width column arrays
  with zero source changes. On hardware targets (`N0` to `N4`), `<~` clock
  rates place sample-rate state in fast on-chip SRAM and block or delay-history
  extents in SDRAM, proving `!Memory@sdram` on the audio sample path.
- M10. One extent exit across forks, arenas and multi-shot versions (§11.16,
  item 2), `{frame_record, resume_node}` continuations in the image (`K3b`),
  and per-extent face-keyed persistence (§4⑨, MENTL_MEMORY.md's M10). Replaces
  pin 701's whole-build hash gate on `image_resume` with per-extent structural
  face comparison (`K2`, `K5`) over `~>` handler state records and `<~
  delay(N)` lines: unchanged extents resume directly across rebuilds and hosts
  with zero serializer code, and changed faces run a typed migration stage or
  refuse naming the extent whose face moved.
- The evaluator (§11.2, its second part). T3 stands on it: a fixture that
  states `// expect: N` is judged once and lowered twice, once trusting the
  proofs and once keeping their checks, and both runs answer its contract,
  so a wrong proof on any fixture turns a landing red. Compiling twice
  instead costs a minute and a half a pass (measured 2026-11-10).
  Its reading of what a value depends on takes the place of the label check,
  and the functions of src/verify.mn that make that check leave with it.
- R13. A value's own type says where it may never go, and `reveal` lets an answer
  out (§4㊸). A person writes `type Password = String with !Console` once, and
  each place where the program would tell `Console` something that depends on a
  password is refused, with the path from the one to the other. Today pin 715
  stops at the `with`, and §7's program that states a secret prints it. It asks
  the evaluator what depends on a value, and it reads the install that answers
  each operation (K4), since `reveal` at a truth value and at a text are two
  instances of one operation. A way out has one name then: `print_string`
  performs `WASI` today where `print` performs `Console`, so a promise about
  `Console` would miss it. Its tests: the login page of §4㊸, which passes; the
  same page without `reveal`; a library that reveals under `with !Reveal`; an arm
  that says `reveal(v) => resume(v)`; a password that is joined into a longer
  text, stored in a list, kept in a handler's state and handed to another
  handler's operation; and a branch, a match and a length that it decides. The
  labels of a secret leave with it, and the label for what came from outside
  stays until its form is chosen.
- The DSP arc (§11.7), before the fork's last pins.
- M5. Two memories. The pinned engine, Chromium 158 and node 22 run a
  module with two, and Safari has not shipped them. A value lives in the
  shared memory exactly when a spawned branch borrows it, and every other
  value in the memory of the instance that allocated it; what `><` hands a
  branch moves in at its start and its result moves out at the join, each by
  its type. So it reads the values' places (K7), the closures' types (M6)
  and which values a branch borrows (M8). Copying cannot serve the
  compiler's own forks: each reads a graph of 172,238,872 bytes (pin 690).
- M7, a handle is {arena, offset}. O1: an edit costs what it changes, on the
  face (K2, K5) and the reach's edit cone (K1). `mentl test` then judges again only the
  fixtures that reach a declaration whose face changed, by the way noted at each
  declaration since pin 720 (`ReachedBy`); Blood's `blood test` does this for each
  test (blood-lang.org, read 2027-01-01). A battery's verdict is kept by the bytes of
  its whole folder today. O2: every position of a
  program is explored, nearest the caret first. O3: forks run on every core
  (§11.8). O4: a session streams its answers as they are proven.
- R3. The host's clock, randomness and sleep are real (§11.11), then the
  component target, where a program's row is its import list and the
  network is real (§11.14). With it comes the first run of the whole medium
  on a small Linux machine. Then a seeded world (§11.15).

#### Stage 10 · The native projection

- N0 to N4, the Daisy Seed (§4⑱), after the keystone, M5, M6, M8 and M9's
  chip part, and then MENTL_MEMORY.md's M11. N0: the native projection
  writes the Thumb-2 instructions of one chip, chosen by a handler, and
  every battery's run fixtures answer their contracts under an ARM emulator
  as they do under the engine.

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
  author's text, and nothing proposed. On pin 697 (2026-12-22): lesson 8, of 41: 6,
  14, 12, 1, 8, 0. src/board.mn, of 250 (25 more unread): 11, 25, 58, 6,
  81, 44. lib/lists.mn, of 647: 6, 162, 255, 3, 218, 3. A fill is the
  compiler saying it is sure, and those three have 1, 6 and 3 wrong ones.
  src/board.mn takes 475 seconds and lib/lists.mn 22 (L5d).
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
group keeps its effects where a use hands it on (built 2026-10-30), but not
where a use first meets its row with a closed one (§7's program; §11.B,
T2). The bind must become a cap the member's exit judges, and it must tell
a use's bind from a Mycroft round's own: a cap taken from an earlier
round's row refused the compiler's own flow walk in verify.mn (`handed_of`,
`slot_flow`, `escape_hand`, `reached_of`, `escape_apply` among them,
2026-10-30). The compiler's own `render_row`, written as `vs |>
map(render_row_edge) |> unique |> join(" + ")`, is still published without
the `GraphRead`, `TypeRender` and `Intern` that `render_row_edge` performs,
so it stays written as a call of `show_list`.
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
digits off a float's bits. A refinement claim left pending is assumed by
its callee and checked nowhere, so `fn at(xs, i: NonNeg) = if i < len(xs) {
list_index(xs, i) } else { 0 }`, called as `at([4, 5], k - 3)` with k = 1,
answers 2, the list's length word. Where no proof leans on it, the type
holds a value it excludes: `fn keep_small(n: Small) = n` under `type Small
= Int where 0 <= self && self < 10`, called as `keep_small(x + 1)` with x =
12, answers 13 (both measured 2026-11-06). T1 refuses both builds (§4⑮).
(c) The reach is one walk (`Hβ.graph.reach-is-one-walk`): `reach(from, edge kinds, stop)`, cached as
columns, answers absence, the effect-enters chain, the race rule, the
schedule's demand, the edit cone, `refs of`, `unreachable` and the
Severance Map's bands, each keyed by edge and none by spelling. Each query
first gives the same answers as its own separate walk on the wheel and the
batteries, and then the separate walks are deleted. `unreachable` is the first:
since pin 720 it reads the way noted at each declaration (src/reach.mn). What a
declaration leads to is a fact of its face, so an edit will follow only what it
changed; today each edit follows the whole program again. Memory's question,
which allocation a value may be, is not among them: K7 makes it a place the
judgment writes (§4㉝). The seven that are left go one landing each. The line `mentl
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
**The label check becomes the evaluator's reading of what a value depends on** (the
builder, 2026-12-31; not built). Three readings follow a value back to what it was made
from today, and each takes the program apart in its own way. The label check and the
value walk read the syntax, with a rule for each form of expression, and the derivative
reading reads the lowered program. What the lowered program loads needs no rule for a
form: a match loads the word that says which constructor stands there, `len` loads a
length, and `u.name` loads that field and not the password beside it. So the right
programs of §7 that the check refuses are its first tests. It reads each value's place
(K7) and the install that answers an operation (K4). One thing is counted here that a
slope does not count: what a condition chose. The slope of `if w > 1.0 { 3.0 } else {
4.0 }` by `w` is 0 (pin 715, 2026-12-31), and what a secret chose is not free of the
secret. Atkey and Perera show that the two readings are one: over the two truth values,
"the Jacobian of a program records which input positions each output position may depend
on" ("Data Provenance as Automatic Differentiation", arXiv 2511.09203), and their paper
does not treat what a condition chose. Flow Caml and Pottier and Simonet decide what a
match and a length learn as the lowered program does: a list has one label for its
elements and one for its structure, and a pair has none of its own ("Flow Caml", 2.1.3;
"Information Flow Inference for ML", 5.1).
A leak can also be shown and not only named. §7's program that prints a text stating it
is a secret checks clean, and so does one whose `main` prints `if password() == "hunter2" {
"welcome\n" } else { "wrong password\n" }`. With `fn password() -> Secret = ??` in it and
two passwords in scope, `mentl run FILE:L:C` prints `welcome` under one and `wrong
password` under the other (2027-01-01). So a battery runs each
accepted program that promises something of a value (§4㊸) once for each of two answers
there and compares what goes out, and a difference fails it. That finds a leak that
nobody thought to write.
What the reading costs is not measured.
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
(`Hβ.verify.part-of-a-call-answer`). A guard over a part is to be a fact of that
part. The conditions on a path are about terms, and a term names a binder, so
`0 < r.den` names nothing today (`term_of_in`, src/verify.mn). A term is to name a
binder and the path into it. A rule that is asked where a value was built is to count
the conditions where the value is used as well. And a rule about a length is to read
what a list or a text written in place holds, as an index's bound does
(`seq_lengths`). What a called function answers is to be asked at each end of its
code with the conditions that lead there, as the value of a let is (`or_let_tails`).
An element at a place that is written out is to be read as that element, where
nothing wrote the list. And an arm is to rely on what its handler's configuration
states, since each install owes it. A state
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
at the claim's node, after the sparse column (§11.B, F2). A claim that the
value beneath it proves by itself is not owed (built 2026-12-26), so `inv(k)`
costs nothing under `let k: Positive = 5`. Three kinds of program that cannot
trap still pay a guard (§7): a rule that only a guard proved is read as owed,
a span does not say which operands it came from, and a guard cannot say that
either of two preconditions would do. The first two close when a claim's
verdict and what it stood on are facts at its node, read by the leaf that
stands under it. The third needs a guard that names a choice of parameters.
Since pin 721 what a function's code needs of its parameters waits at the function's
body, with the conditions on the way to the value and to its use, and each call by name is
asked it (SYNTAX, "Partiality"). Two readings are to move onto such needs, each in a
landing that is measured first. A function that is handed on is asked by what it needs,
where today the code of what is called is read at the call (pins 718 and 719). And what a
call answers keeps what its parameters keep. Until then the members of a group of several
functions keep their `Trap`, and so do a function value, a partial call and a literal that
an operator applies in place. Where a value is a choice made above its use, the local
reading asks it without the conditions around the use (§7). A need that arises in code
entered through a call which itself stands in entered code is whole only where that code
always runs, and is told as open otherwise.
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
`Hβ.modules.a-package-carries-its-judgment`). The files of a project are the
nodes of one graph and its import lines the edges, with no ring among them
(§4㊵; §11.B, F5a to F5m). A name resolves through what its
file writes itself, its declarations and its lists' entries, and then the
prelude's words, never through the newest entry of one flat environment. So a
user's `count` beside lib/lists is legal, a library's own reference never
rebinds to a user's declaration of the same name, and an entry says which of
two is meant (§4㊶, §4㊷). A form of
the language already reaches the library this way: `xs[i]`, `++`, a splice and
a list pattern's rest call the library's own functions whatever the program
declares. Two declarations of one name
inside a module are refused at the
second, which names the first, whatever their kinds. Today a constructor
that shares an effect's name shadows the effect, and every row naming the
effect is refused as naming no effect; two effects of one name merge their
ops; and two types' constructors of one name show up as type mismatches
where they are used (measured 2026-10-15). `mentl query FILE imports` says of
each import line whether it brings anything its file names, and the board holds
the compiler's own lines that bring nothing at zero (pin 711). Such a line, and an
entry the file never uses, is taken out where Mentl writes the lists, and is no
error (F5i). `importers of <module>` is added;
`where` and `query` exit nonzero on "not found"; and no two facets may give
different answers. The compiler's vocabulary is held by declaration: the
effects that a schedule, a derivative reading or an arena reads resolve to
handles once. So a user's own `effect Thread` is an ordinary effect, no
string literal in src spells an effect, and the performs the lowering
writes for a schedule name their ops by edge. An install that absorbs
nothing is reported (`T_InstallAbsorbsNothing`), and an op that nothing
performs is deleted along with its arms. A module splits where its
declarations form groups (`mentl query FILE groups` lists them, `mentl move`
makes the cut, and §11.B's F17 parts the compiler's own files), and
the prefix that a group's names share becomes the module's name. lib/imap.mn is
the library's first case. 62 of its 64 functions begin with the kind of map they
work on, so each kind becomes a file with a declared type of its own, and its
`wmap_get` or `smap_get` becomes a `get` (§7, the maps that pass for each other).
A banner that
a comment draws by hand names the group below it, so it leaves with the split
and never before. The first split of src/types.mn was the part that prints
types and reports (src/render.mn): it reads a row through the row algebra
(src/effects.mn), which reads the types, so it stands above both. The page's collapsed "reports in linked modules" section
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
Two things a package needs have no form yet (found 2026-12-26). A file cannot
keep a declaration to itself. The files mcp, lsp and space together use 8 of the
46 declarations of lib/json.mn (`mentl query src/main.mn "needs of json in
mcp"`), and an importer sees all 46, so every helper is part of what a library
promises. And a rename in a library does not reach the programs that use it,
though each use is an edge to the declaration and its text only a printing of
that edge. A package would have to say what a renamed declaration was called in
the version before. Go rewrites such callers since version 1.26, from a wrapper
that the library keeps under the old name (go.dev/blog/inliner).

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
An accept should take any text, as `mentl run FILE:L:C TEXT` does since L5c.
Since L5b, `mentl accept FILE:L:C TEXT`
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
refused (`E_UnnamedParameter`). A bare install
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
nothing there and says the pipe fills the slot. A parse error's recovery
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
Pure is the row of a function stored first (§11.B, F9d). A function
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
(`mismatch_reason`, src/infer/enters.mn), and `effect_breach` (src/types.mn)
words that reason for a function a gate judged at a call or a
construction. The chain that would name the arm does not enter a
handler's arms (§11.1(c)).
The verbs themselves, each run on lesson 1, lesson 12, the grid controller
and the compiler's own source with its whole answer read (2026-12-12, and
again for pin 702). `mentl check` and `mentl teach` with no path, run in a project
folder that lies under this repository, judge the compiler and never the
project, and `mentl check` on a directory says "module source not found" at
`<link>:0:0-0:0`. A bare `mentl` waits without a word while its input is
open. `mentl --with` finds the handler it is given and says it cannot
install one. `mentl tighten` needs a second run when a clause and a
catch-all both change, and says "NOT written" with exit 0. `mentl resume`
refuses the image lesson 12 saves, as not this build's, though `mentl run`
with `resume` reads it. `mentl repl` judges one line as a program, says the
type of its `main` and ends, so `1 + 2` is answered with an error. `mentl
query` answers an unknown question with exit 0 and cannot list its questions,
and `mentl where FILE NAME` for a name nothing declares prints "error: not
found" with exit 0. `mentl rename` and `mentl tighten` say `fmt: wrote PATH`
beside their own line for each file they write. `mentl edit` prints the
eight aspects in code of its own (`render_cursor_block`,
src/cursor_transport.mn), with a placeholder where its Why belongs, where it
should print the caret's lines (`ring_line`, src/space.mn). `mentl test` and a
bare `mentl` print the library's open obligations again for every program they
compile. At the caret on lesson 12's `main` body, which five installs govern,
Topology repeats one sentence five times and names no handler. `mentl space`
lists three warnings from the library on every program that imports
audio/wav or dsp/feedback. The prelude imports `threading` and uses nothing
from it. Several answers are worded in the voice CLAUDE.md asks to rewrite
("the program draws every edge it drew", "eight tentacles ready"). Sixteen
verbs have a transcript; `asm`, `resume`, `new`, `map`, `verify`, `repl`,
`serve`, `--with` and the bare verb have none. One small box comes first
among these, since gates and sessions read exit codes: `query` on an unknown
question, `where` on a name nothing declares, and `check` on an empty file
or a directory each fail with a nonzero exit, and `mentl test` prints the
library's open obligations once.
Two more were found on 2026-12-23. `mentl query FILE reports` answers "→ 0
report(s)" for a program that `mentl check` refuses while it plans the module, as
it does a printing of a type still open. And `mentl fmt` leaves a correct file
unwritten where each branch of an alternation gives the value one name, `x @ 1.0
| x @ 2.0 => x + 0.5`: it writes the group, `x @ (1.0 | 2.0)`, which means the
same, and then counts the second `x` as a name it lost
(tests/micros/mn-alternation-binds-a-float.mn). A third was found on 2026-12-26:
over `let p = (1, 2)`, `p[5]` is told "`tuple index` takes 2 argument(s), not 5",
where it should say that `p` has two parts and no part 5. A fourth was found on
2026-12-31: `mentl why tests/micros/mn-secret-stays-in-its-handler.mn main Vault`
answers "main never uses Vault: nothing in main, and nothing it calls, performs an
operation of Vault". `main` calls what performs it four times, and installs the handler
that answers, so the sentence should name that install.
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
library's heads the types the judgment derives, as was done for the
course's and, on 2026-12-25, for the compiler's own (`mentl tighten`).
The library's wait, since a head that comes to fit one line moves every line
below it, and fixtures cite library lines. A lift is judged by what the
declaration publishes, and it has to ask the verifier too (§7). The verb
takes one kind of fix where a person asks for one, and it writes a head on
one line where it comes to fit. The Why walk's thin hops name a call argument's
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
coordinates, and ledes that repeat another comment's text fall to zero. Each
comment belongs to one node, by one rule (SYNTAX, "What a comment IS"), and the
places where no node stands to hold one are R12's (§11.B,
`Hβ.parser.expr-interior-comment-attach`). An unresolved mention
is reported at its backticked word, and a declaration's Why walks its comment.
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
binder as `{ Pat => body }` once `R9` (§4㊴) parses both into the one
canonical case-function node, and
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
and across rebuilds (`Hβ.persist.cross-machine-resume`), checked per extent
against each handler state's and `<~` line's published face (`M10`) rather
than a whole-build hash, so the session is a value. A session
already holds the compiler's own source as it holds any program. Over `mentl
session src/main.mn` the first question took 8.5 seconds and the next 0.11.
After an edit of one line of `ops_met` the next answer took 6.1 seconds,
since 1,972 declarations were judged again, and then a caret took 0.22
(2026-12-23, pin 702). What stands between that edit and the caret's time is
the cutoff above.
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
(`Hβ.felt.project-picker-outside-chromium`), what the run in the page still
lacks (`Hβ.felt.ide-run-in-page`: sound while the program runs, and lesson
12's second process), the ambient-world gutter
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
abandon (the session and the agent gate share one loop, `serve_lines` in
src/session.mn, which calls itself once a line; the language server and
`cursor_session` have one each). A fixpoint is a `<~` on a convergence clock that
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
never holds. The key is a host handle whose type promises where it never goes
(§4㊸), and an import's negation proves that a dependency never touches it. The
score then plays in the page as the readings change. The judgment reads any
one-parameter function value on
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
stores nodes into the graph's columns. Which allocation a value belongs to
is K7's place (§4㉝). The next fall is the placement that allocates a
published value where it will live (MENTL_MEMORY.md's M8), after which the
journal holds the unknown-edge residue alone. A handle becomes an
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
binding-group levels are fanouts, the battery judges its library once (P10),
and Pulse renders block by block under `parallel_compose`. Splitting the
fixtures across processes would only spread the library's repeated judgment,
so it is not built. A schedule reaches a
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
What stands between a fork and a second thread. With `~> parallel_compose`
installed over the fanout in `speculate`'s arm (`src/infer/fork.mn`), pin
ed44d08f50e7 refused the compiler's own source four times, each
`E_ThreadedBranchEffect` at that fanout (2026-11-10). `mentl why
src/infer/fork.mn forked <Effect>` names where each effect enters. Two of the
four have left: `StateWalk` with the verifier's ledger (2026-11-13), and
`Fail` with L7, since a fork keeps new words of its own and asks the table
below for none. The parallel run has not been repeated since. The other two
stand. `Progress`: `forked` installs `graph_handler`, whose arm calls `said`.
`Mutate`: `forked` installs `region_tracker`, whose arm stores into its own
table with `pt_set` (src/own.mn; pin 710). `mentl why` names the first chain
it finds, so others may stand behind this one: until pin 710 the chain it
named was a table of the files each file reaches, built again in every fork.
It left when each file's node came to hold an index of the files its own
import lines reach (`sight_of`, src/graph.mn). K7c deletes `region_tracker`. So a fork on
a second thread needs an owner inside the fork for `Progress`, and no store
left that the judgment places in older memory. A fork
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

Built (pins of 2026-11-13 and 675). Where the judgment or the settle decides
a claim, its verdict (open, open until the settle asks again, proven only
through the program's calls, proven, refused) is written at the claim's
node, and a claim names the node where it is stated (`ClaimAt.said_at`).
That column is the only record of the claim. What is left is a
compensation: a reader of the whole program walks every cell the column
ever wrote and filters out the stale ones, each in an arena, because no
face lists a declaration's claims and no reach walks the program. K2
removes it (§11.B).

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
`census iteration` does not count a walk that counts down: of `fn up(xs, i)`,
which calls `up(xs, i + 1)`, and `fn down(xs, i)`, which calls `down(xs, i -
1)`, it lists the first alone (a scratch program, 2026-12-24).
`census wildcard-roster` does not count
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
A failure is made small before it is shown. A model's answers in one run are a
recording, which §4⑫ already gives each capability, and a shorter or smaller
recording is replayed while the run still fails. So the person reads the least
world that breaks the program: one reading, one failed write. No mechanism is
added, since the recorder and the replayer are the two handlers a capability
holds. Blood's tests work this way over a tape of random draws, and its file
system model takes a plan of faults, `faults(.{eio_at: 2, space: 0})`
(blood-lang.org, read 2027-01-01).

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
while it is being written, once for each answer that fits (§4㊲). A seeded
world is what gives such a run its inputs where the program reads any.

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
   and let a recursive call choose new places (Tofte and Talpin). The
   count was taken on K7b's candidate and is not near zero, so a use of a
   value gets a place of its own that the value's place flows into (§4㊼;
   §11.B, K7d).
4. Three smaller ones. A closure's type does not name what it captured,
   which let MLKit's generic code crash until 2023
   (https://melsman.github.io/pdf/gcsafe-pldi23.pdf); M6 adds the captures'
   places to the type. Moving a result "along its type" says nothing of a
   value two parts share, which is copied twice, nor of a generic
   function, which has no type to move along; M6's box measures both. And
   the author decides five things, not four, since `~> arena` is written
   by hand until the first item above lands.
5. What an address is. The law says that a value is never addressed by a bare
   pointer, and lib/memory.mn has `addr`, `word_addr` and five stores through an
   address. §4㊺ has the sentence: an address has the place of the value it was
   taken from, and memory outside the program's values is a memory kind that a
   handler installs.

Where the seven claims of the file's gold standard stand on pin 721 (2027-01-02):
1. No garbage. The self-compile keeps no region at an exit: the board's limit on
   `ArKept` is 0. 17 of the compiler's arenas have roots the judgment cannot name
   (`census arena-unknown`), and a state that is replaced is kept (item 1 above).
2. No dangling. Broken today by a wrong proof: §7's program, whose arena gives back a
   list that older memory still points to, answers 0 where 7 is right. K7c deletes
   the walk that made the proof.
3. No serializer. Holds: lesson 12 saves by copying and goes on in a second process.
   An image goes on only under the module that saved it, until M10.
4. The footprint is stated. Proven only for a program that allocates nothing after
   its start, and no lesson is one (§7).
5. The same layout under any schedule. Not built (M7).
6. In place where owned. Not built (M8): `++` and `push` never write in place.
7. The residue is visible. The counters are printed, and the residue table misses a
   list's header (§7).

The file names the test that decides its first reading: once the barrier follows
the row, the self-compile's journal count falls (M2). That test has not been passed.
The compiler keeps every list-store barrier (§7), and K7c is what runs it.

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
