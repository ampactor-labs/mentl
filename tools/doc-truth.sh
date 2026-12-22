#!/usr/bin/env bash
# tools/doc-truth.sh — the mechanical census on the docs' load-bearing claims.
#
# Prose drifts; artifacts do not — so the claims that CAN be checked against
# the artifact ARE, at every verify, zero-tolerance (these are exactly true
# always, never a ratchet):
#
#   1. The PROVENANCE head sha equals sha256(boot/mentl.wasm). A pin claim
#      is a measurement read from the artifact, never typed from memory —
#      the fabrication law (CLAUDE.md ⊕), mechanized.
#   2. Every `bash tools/<x>.sh` and `tools/<x>.py` the reader-facing docs
#      name exists on disk — the verification surface (PLAN §8) and the
#      README's command blocks are the outsider's path; a command that does
#      not exist is a broken promise.
set -u; export LC_ALL=C  # a range such as [0-9] means the same bytes on every machine: under en_US.UTF-8 it also matches a circled digit
cd "$(dirname "$0")/.." || exit 2
fail=0

have=$(sha256sum boot/mentl.wasm | awk '{print $1}')
claimed=$(grep -m1 -oE 'sha256 [0-9a-f]{64}' boot/PROVENANCE.md | awk '{print $2}')
if [ "$have" != "$claimed" ]; then
  echo "doc-truth: PROVENANCE head sha is not the artifact's —"
  echo "  claimed $claimed"
  echo "  boot is $have"
  fail=1
fi

# PLAN names the pin by its hash on its opening screen, and other pins beside
# their numbers. The first must be this artifact's, and each must be a hash.
if ! grep -q "^- The pin is \`${have:0:12}\` " PLAN.md || grep -oE 'pin [0-9]+ · .{12}' PLAN.md | grep -qvE 'pin [0-9]+ · (<hash>|[0-9a-f]{12}$)'; then
  echo "doc-truth: PLAN's opening screen does not name the pin ${have:0:12}, or PLAN names a pin by something that is no hash"; fail=1
fi

# The march writes a pin's measured facts itself and leaves the sentence that
# says what changed as a placeholder, so a pin nobody described is refused.
# The test looks for the entry's own line, since the file's recipe names it too.
if grep -q '^- source: ‹NARRATIVE UNWRITTEN' boot/PROVENANCE.md; then
  echo "doc-truth: the head PROVENANCE entry's narrative is unwritten (the march's placeholder stands)"
  echo "  the pin is not blessed until it says what landed and why — replace the ‹…› line"
  fail=1
fi

# The same refusal at the BOARD. emit_provenance captures every gate the
# repo owns and marks a red one; a pin carrying that marker is not a pin,
# it is a working step. Paid for 2026-08-05: the crown went unreported for
# eleven consecutive ledger entries while a higher-order `!E` leak rode the
# arc — nothing written was false, the gate had merely stopped being
# mentioned, so only a captured board could have caught it.
if grep -q '^- ‹BOARD RED' boot/PROVENANCE.md; then
  echo "doc-truth: the head PROVENANCE entry records a RED gate at its own pin"
  echo "  fix the gate or restore the prior boot — a red board blesses nothing"
  fail=1
fi

plan_present=$(cat PLAN.md)
# The third party's own instruction surfaces are reader-facing docs too:
# hook prose grounded a week of sessions on superseded law and a pre-commit
# gate no-opped against a deleted script behind its -x check (the practice
# scout's 2026-07-30 catch) — so the hooks and git-side gates join the
# named-command sweep. Law and state stay OUT of hooks (the one-home rule);
# this check keeps their command citations real.
for f in $( { printf '%s' "$plan_present"; cat README.md CLAUDE.md docs/SYNTAX.md .claude/hooks/*.sh .githooks/pre-commit 2>/dev/null; } | grep -hoE '(bash )?tools/[a-z0-9_-]+\.(sh|py)' | sed 's/^bash //' | sort -u); do
  if [ ! -f "$f" ]; then
    echo "doc-truth: docs name $f but it does not exist"
    fail=1
  fi
done

# The SAME sweep at the verb namespace. `tools/` commands were checked from
# the start; `mentl <verb>` never was — so the docs could promise a verb the
# CLI does not serve and nothing noticed. Measured 2026-08-05: `mentl where`
# is named six times across SYNTAX and PLAN (it is the badge that returns a
# `><`'s resolved schedule to the site) and does not exist; `mentl why` and
# `mentl verify` likewise. The verb list is READ FROM THE MEDIUM — `mentl
# help` is the one home, so no second list can drift from it (a hand-kept
# roster here would be the very disease this check exists to catch).
verbs=$(mentl help 2>/dev/null | grep -oE '^  mentl [a-z]+' | awk '{print $2}' | sort -u)
if [ -z "$verbs" ]; then
  echo "doc-truth: could not read the verb table from 'mentl help' — the check cannot fail, so it fails"
  fail=1
else
  # Two exclusions, both structural. `mentl voice.mn:9` is an ADDRESS, not a
  # verb — the address form is the CLI's endpoint (drift 38: tentacles fire
  # at-cursor, never as subcommands) — so a word followed by a path or address
  # character is excluded. And "the mentl voice" is a NOUN PHRASE; a doc naming
  # a command puts it in code formatting, so the match must open with a
  # backtick. Both were measured as false positives on this check's first run.
  # SYNTAX is the authority and the CLI is the lathe, so the docs MAY name a
  # verb before `mentl help` serves it — but the lag is a list in one home
  # (SYNTAX §"Verbs this document declares that the CLI has not yet grown"),
  # never an invisible promise. Any verb outside both the served set and that
  # list fails. The list shrinks as verbs land.
  declared=$(awk '/^## Verbs this document declares/{f=1;next} f&&/^## /{exit} f' docs/SYNTAX.md | grep -oP '^- \*\*`mentl \K[a-z]+')
  for v in $( { printf '%s' "$plan_present"; cat README.md CLAUDE.md docs/SYNTAX.md 2>/dev/null; } | grep -hoP '`mentl \K[a-z]+(?![a-z./:_-])' | sort -u); do
    printf '%s\n' "$verbs" | grep -qx "$v" && continue
    printf '%s\n' "$declared" | grep -qx "$v" && continue
    echo "doc-truth: docs name the verb 'mentl $v' but the CLI serves no such verb"
    fail=1
  done
fi

# EVERY `§` A DOCUMENT CITES IS A PART THE MAP SERVES (`mentl map`): a step
# renumbered or a section renamed leaves no citation pointing at nothing.
map=$(mentl map 2>/dev/null)
for c in $( { cat PLAN.md CLAUDE.md README.md AGENTS.md; grep -oE 'PLAN(\.md)?`? §[0-9][0-9.A-Z]*' docs/SYNTAX.md; } | grep -oE '§[0-9]+(\.[0-9]+|\.[A-Z])?' | sort -u); do
  printf '%s\n' "$map" | grep -qE "^ *${c//./\\.} " || { echo "doc-truth: the documents cite $c and the map serves no such part"; fail=1; }
done

# PLAN §11 IS THE ONLY LIST OF OPEN WORK (CLAUDE.md): a `Hβ.*` label names a
# landing's design, so one a document names and PLAN does not is work recorded
# outside the list. Source comments carry labels too, trued module by module
# (PLAN §7); the documents are held here.
for label in $(cat CLAUDE.md README.md docs/*.md ide/README.md lib/dsp/README.md lib/ml/README.md tests/frontier/README.md 2>/dev/null | grep -oE 'Hβ\.[A-Za-z0-9_.-]+' | sed 's/[.]$//' | sort -u); do
  grep -qF -- "$label" PLAN.md || { echo "doc-truth: '$label' is named outside PLAN §11, which is the one list of open work"; fail=1; }
done

# THE SWEEP TURNED AROUND (2026-08-16): the docs' claims about the artifact
# were checked from the start; the SOURCE's claims about the docs never were.
# Measured on this check's first run: 62 comment lines across 15 modules cite
# SUBSTRATE.md, DESIGN.md, ULTIMATE_MEDIUM.md, the docs/specs/simulations
# corpus and a dozen protocol_*.md — every one of them consolidated away into
# the three-document contract on 2026-06-18 and DELETED. A comment is a Reason
# edge (SYNTAX §Comments); an edge to a file that does not exist carries
# nothing, and the comment-ref ratchet could not see it because that ratchet
# resolves backticked NAMES, never document citations. Same law as the two
# sweeps above, read in the other direction.
for c in $(grep -rhoE '[A-Za-z0-9_/-]+\.md' --include='*.mn' src lib 2>/dev/null | sort -u); do
  [ -f "$c" ] && continue
  [ -f "docs/$(basename -- "$c")" ] && continue
  [ -f "$(basename -- "$c")" ] && continue
  echo "doc-truth: source cites $c, which resolves nowhere — the three docs are the read-path"
  fail=1
done

# THE PROJECT'S OWN NAME: a retired identity (`Lux`, `Inka`) in a header is a
# dangling citation; `Inka-era` names a deleted era and stays sayable.
for dead in $(grep -rnoE '\b(Lux|Inka)\b(-era)?' --include='*.mn' src lib 2>/dev/null | grep -v -- '-era' | head -20); do
  echo "doc-truth: source names a retired project identity at $dead — the project is Mentl"
  fail=1
done

# SYNTAX's TokenKind checksum, asserted against the graph's OWN roster.
# SYNTAX calls that number "the hand-maintained stand-in for `mentl audit`
# until the cursor projects it from the graph" — the variants facet IS that
# projection, so the stand-in is discharged here: the number is CHECKED, not
# trusted. Measured on this check's first run (2026-08-16): SYNTAX said 63,
# the graph held 63, and src/lexer.mn carried a THIRD copy saying 64. The
# third copy is deleted; a count has one home and this check keeps it honest.
declared_tokens=$(grep -oE 'Checksum: [0-9]+ variants' docs/SYNTAX.md | grep -oE '[0-9]+' | head -1)
graph_tokens=$(mentl query src/types.mn "variants of TokenKind" 2>/dev/null | grep -cE '^(→|[[:space:]])[[:space:]]*T[A-Za-z]+/[0-9]+$')
if [ -z "$declared_tokens" ] || [ "$graph_tokens" -eq 0 ]; then
  echo "doc-truth: the TokenKind checksum could not be read from both homes — the check cannot fail, so it fails"
  fail=1
elif [ "$declared_tokens" != "$graph_tokens" ]; then
  echo "doc-truth: SYNTAX's checksum claims $declared_tokens TokenKind variants; the graph holds $graph_tokens"
  fail=1
fi

# THE STANDING CURSOR IS READ AS CURRENT, so it may carry no board count.
# §7's own header states the law — "THE BOARD'S NUMBERS LIVE IN state.sh, NOT
# HERE" — and it states it because §7 paid for the bug itself: a `frontier
# 71/0` sat in that header against a live 332/0. §11's selector then grew the
# same disease one section down, where it is worse: every loop iteration reads
# the STANDING CURSOR as the current state before choosing work, and it said
# `crown 33/0` against a measured 39/0.
cursor_block=$(awk '/^\*\*THE STANDING CURSOR/{f=1} f{print} f && /^---$/{exit}' PLAN.md)
if [ -z "$cursor_block" ]; then
  echo "doc-truth: PLAN §11's STANDING CURSOR block did not parse — the check cannot fail, so it fails"
  fail=1
elif printf '%s' "$cursor_block" | grep -qE '(crown|frontier|proof-exactness|micros|census) [0-9]+/[0-9]+'; then
  echo "doc-truth: PLAN §11's STANDING CURSOR carries a hard-coded board count —"
  echo "  the selector is read as CURRENT every iteration; the numbers live in state.sh (§7's law)"
  fail=1
fi

# THE TOOLCHAIN'S VARIABLES HAVE ONE HOME — the table in tools/wt-env.sh's
# header (E1, 2026-10-06). Thirteen MENTL_ names were read across a dozen
# scripts with their defaults stated nowhere together; every one the host
# side reads must be a row of that table, so a new variable lands with its
# default and its reader or the verify refuses it. A doc file's name
# (docs/MENTL_SPACE.md) is a path, never a variable.
env_table=$(awk '/^# THE TOOLCHAIN.S OWN VARIABLES/{f=1; next} f && /^#   MENTL_/{print $2} f && !/^#/{exit}' tools/wt-env.sh)
if [ -z "$env_table" ]; then
  echo "doc-truth: tools/wt-env.sh's toolchain-variable table did not parse — the check cannot fail, so it fails"
  fail=1
else
  for v in $(grep -rhoE 'MENTL_[A-Z0-9_]+(\.md)?' tools ide .githooks 2>/dev/null | grep -v '\.md$' | sort -u); do
    if ! printf '%s\n' "$env_table" | grep -qx "$v"; then
      echo "doc-truth: $v is read by the toolchain ($(grep -rlE "\\b$v\\b" tools ide .githooks | head -3 | tr '\n' ' '))and is not a row of tools/wt-env.sh's variable table"
      fail=1
    fi
  done
fi

# THE DOORS LEAD WITH THE THESIS (Morgan, 2026-10-09). The thesis has one
# home — PLAN §0's first bold sentence — and every reader-facing door states
# it verbatim, the README as its first words. The headline stood inverted
# from 2026-06-18 to 2026-10-09 ("humanity's verification substrate for the
# age of machine-generated code") while §0 itself kept "the developer is the
# telos" two paragraphs down: prose holding a thesis is edited like state,
# one citable argument at a time, so the doors are read against the home
# here. And the inverted framings are refused in every door: trustworthy
# machine-written code is what falls out of the thesis, never its headline.
flat() { tr '\n' ' ' | sed -e 's/\*\*//g' -e 's/  */ /g'; }
thesis=$(awk '/^## §0 /{f=1; next} f && /^\*\*/{t=1} t{print} t && /\.\*\*/{exit}' PLAN.md | flat | sed -e 's/\(\.\) .*/\1/' -e 's/ *$//')
if [ -z "$thesis" ]; then
  echo "doc-truth: PLAN §0's thesis sentence did not parse — the check cannot fail, so it fails"
  fail=1
else
  lead=$(awk 'NR>1 && NF{print; exit}' README.md | flat)
  case "$lead" in
    "$thesis"*) ;;
    *) echo "doc-truth: README.md does not open with PLAN §0's thesis: \"$thesis\""; fail=1 ;;
  esac
fi
for door in PLAN.md README.md docs/MENTL_SPACE.md docs/DESIGN_SYSTEM.md ide/index.html ide/README.md; do
  inverted=$(flat < "$door" | grep -oiE 'verification substrate|age of machine-generated|let anything write|is unemployed|no LLM advantageous' | sort -u | tr '\n' ';')
  if [ -n "$inverted" ]; then
    echo "doc-truth: $door leads with machines where PLAN §0 leads with the person: $inverted"
    fail=1
  fi
done

if [ $fail -eq 0 ]; then
  echo "doc-truth: the docs' checkable claims verify against the artifact"
fi
exit $fail
