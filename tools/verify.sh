#!/usr/bin/env bash
# tools/verify.sh holds what no command of the compiler holds yet about this
# tree. The compiler under test is m2, the one this tree's source compiles to,
# which is the pinned boot again when the source has not moved. The test
# directories are judged elsewhere, one battery each (WT_BATTERIES in
# tools/wt-env.sh).
#
# `mentl land` runs it before the march, the march before a pin, and the commit
# hook when compiler source is staged. A green run is kept under the hash of all
# it read, so the same tree answers at once; FORCE_GATES=1 measures again.
#
# Usage: tools/verify.sh [--wheel | --preflight]
#   --wheel      leaves out the documents, whose line for the new pin is unwritten
#   --preflight  only the counts read from text, before any compiler runs
# Exit: 0 all of it holds, 1 something does not.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
source tools/wt-env.sh
BASELINE=tools/verify-baseline.txt
mode="${1:-}"; fail=0
say() { printf '%s\n' "$*"; }
red() { say "✗ $*"; fail=1; }
ceiling() { sed -nE "s/^$1: *([0-9]+) *$/\1/p" "$BASELINE" | head -1; }

# A count may not pass its ceiling, and where it fell the ceiling follows it down
# in the same commit, so either one is a failure here.
held() {  # held <key> <count> <what it counts>
  local max; max=$(ceiling "$1")
  say "· $2 $3"
  if [ "$2" -gt "$max" ]; then red "$1 rose from $max to $2"
  elif [ "$2" -lt "$max" ]; then red "$1 fell from $max to $2: lower it in $BASELINE"; fi
}

# Ownership is inferred, so each marker written in the compiler's source is a
# place where the inference fell short (PLAN §4⑤).
held authored_own_max "$(grep -roE '[(,] *own [a-z_]' src/ | wc -l)" "authored own marker(s) in src/"
held authored_ref_max "$(grep -roE '[(,] *ref [a-z_]' src/ | wc -l)" "authored ref marker(s) in src/"

# The compiler writes some names of lib/ into a program by itself, for a `++`, a
# subscript or an interpolation. This counts the names lib/ declares that those
# modules quote. When it moves, a dependency on the library by name came or went.
quoted=$(comm -12 \
  <({ grep -hoE '^fn [a-z_][A-Za-z0-9_]*' lib/*.mn | sed 's/^fn //'
      grep -hoE '^type [A-Z][A-Za-z0-9_]*|^  = [A-Z][A-Za-z0-9_]*|^  \| [A-Z][A-Za-z0-9_]*' lib/*.mn | sed -E 's/^(type|  = |  \| )//'; } | sort -u) \
  <(grep -hoE '"[A-Za-z_][A-Za-z0-9_]*"' src/lower.mn src/backends/wasm.mn src/backends/folds.mn src/parser.mn src/infer.mn src/infer/*.mn src/pipeline.mn src/types.mn src/render.mn src/canon.mn | tr -d '"' | sort -u) | wc -l)
say "· $quoted name(s) of lib/ that the compiler's source quotes"
[ "$quoted" = "$(ceiling desugar_vocabulary)" ] || red "desugar_vocabulary moved from $(ceiling desugar_vocabulary) to $quoted: read which name came or went, and move the number in the same commit"

if [ "$mode" = --preflight ]; then exit "$fail"; fi

C=$(wt_m2_ensure) || { red "this tree's compiler did not build: read $WT_M2CACHE/m2.err"; exit 1; }
M="$PWD/$C/m2.wasm"
if cmp -s "$M" boot/mentl.wasm; then say "· the pinned boot is what this tree compiles to"
else say "· this tree compiles to a new compiler: a check that runs the boot judges the pin before it"; fi

ask() { wt_run --dir . --dir /tmp --dir "$PWD::/mentl-home" "$M" "$@"; }

wheel_checks() {
  local T fail=0 f m name; T=$(mktemp -d)
  # The bounds the compiler keeps about its own source (src/board.mn) take the
  # longest, so the rest is asked beside them: first, in one session, the
  # questions that have no bound of their own.
  ask verify src/main.mn > "$T/board" 2> "$T/board.err" & local board=$!
  printf 'query\tsrc/main.mn\t%s\n' heads modules 'type of main' \
    "refs of "{path_open,path_filestat_get,path_create_directory,path_unlink_file,path_rename,fd_readdir,fd_prestat_get,fd_prestat_dir_name} \
    | ask session src/main.mn > "$T/said" 2> "$T/said.err"

  # Every raw call into the host's file system stands in lib/fs, whose handler
  # answers the Filesystem effect. A call anywhere else would reach a file while
  # its function's row says nothing of files, and `with !Filesystem` would lie.
  local asked outside; asked=$(grep -c '^→ [0-9]* reference' "$T/said"); outside=$(grep -E '^  at [a-z_/]+:' "$T/said" | grep -vc '^  at fs:')
  say "· $outside raw file system call(s) outside lib/fs"
  [ "$asked" = 8 ] && [ "$outside" = 0 ] || { red "a module reaches the file system past the Filesystem effect ($asked of 8 questions answered):"; grep -E '^  at [a-z_/]+:' "$T/said" | grep -v '^  at fs:'; }

  # A declaration's head, printed, parses back as the declaration it spells.
  local heads; heads=$(grep -E '^→ [0-9]+ head' "$T/said")
  say "· ${heads#→ }"
  case "$heads" in *" 0 that do not round-trip"*) ;; *) red "a declaration's head does not read back: mentl query src/main.mn heads" ;; esac

  # The modules a program may import and the compiler does not (dsp, ml, audio
  # and others) are in none of the answers above, so each is checked as a root.
  local n=0
  for f in $(find src lib -name '*.mn' | sort); do
    name=${f#*/}; name=${name%.mn}
    grep -qE "^  $name  (compiler|library)$" "$T/said" && continue
    n=$((n + 1)); ask check "$f" > "$T/root" 2>&1 || { red "$f does not check:"; grep ' error: ' "$T/root" | head -4; }
  done
  say "· $n module(s) the compiler never imports, each checked by itself"

  # A refused program leaves no byte of a module, and the exit says so.
  if ask compile tests/micros/mn-refuse-hole.mn > "$T/refused" 2> /dev/null || [ -s "$T/refused" ]; then red "mentl compile writes a module for tests/micros/mn-refuse-hole.mn, which it refuses"; fi

  # The compiler runs on one thread, in a memory of its own: its row says so, and
  # so does its module. The same reading of a program that starts threads finds
  # them, so a reading that finds none has looked (PLAN §11.8 changes this).
  threads() { grep -qE '^ *\(import "(wasi" "thread-spawn|env" "memory)"' "$1"; }
  ask compile tests/frontier/mn-real-spawn.mn > "$T/spawns" 2> /dev/null
  if threads "$C/m2.wat" || ! threads "$T/spawns"; then red "the compiler's module asks the host for threads, or a module that asks for them is not recognized"; fi
  local row; row=$(grep -E '^→ \(.*\) -> .* with ' "$T/said")
  case "$row" in ''|*WasiThreads*) red "the compiler's main starts threads, or gave no answer: mentl query src/main.mn \"type of main\"" ;; esac

  # The assembler writes a module of every form it knows as recorded (the bytes
  # WABT 1.0.39 wrote from the same text), and refuses each malformed one with
  # the words its first line states.
  WT_ASM="$M" wt_asm tests/asm/coverage.wat "$T/c.wasm" 2> "$T/asm.err" && cmp -s "$T/c.wasm" tests/asm/coverage.wasm || red "mentl asm writes tests/asm/coverage.wat to other bytes than tests/asm/coverage.wasm"
  n=0
  for f in tests/asm/refuse-*.wat; do
    n=$((n + 1)); m=$(sed -n '1s/^;; refuse: //p' "$f")
    if WT_ASM="$M" wt_asm "$f" "$T/r.wasm" 2> "$T/asm.err" || ! grep -qF -- "$m" "$T/asm.err"; then red "mentl asm does not refuse $f with \"$m\""; fi
  done
  say "· mentl asm: every form as recorded, $n malformed module(s) refused by name"

  if ! wait "$board"; then red "mentl verify src/main.mn refused:"; cat "$T/board.err" "$T/board" | grep -E ' error: |RAISED|ROSE' | head -8
  elif ! grep -q 'bound(s) hold' "$T/board"; then red "mentl verify src/main.mn answered no bounds"; fi
  grep '^  · ' "$T/board"
  local low; low=$(awk '/ — within / && $2 + 0 < $NF + 0' "$T/board")
  [ -z "$low" ] || { red "a count fell below its ceiling: lower the ceiling in src/board.mn, and say why in the commit's message"; say "$low"; }
  if ask verify src/absent.mn > /dev/null 2>&1; then red "mentl verify answers green about a module it never read"; fi
  rm -rf "$T"; return "$fail"
}

# What the answers above depend on. The tree's file names are among them, since
# the board counts comments that name a file no longer there.
key=$(wt_memo_key_run "$M" boot/mentl.wasm src lib examples tests/asm tests/micros/mn-refuse-hole.mn tests/frontier/mn-real-spawn.mn \
  "$BASELINE" tools/verify.sh "=$(git ls-files -co --exclude-standard)")
if kept=$(wt_memo_hit wheel-checks "$key"); then say "$kept"; say "· (kept: this compiler already answered for these bytes)"
elif out=$(wheel_checks); then say "$out"; wt_memo_put wheel-checks "$key" "$out"
else say "$out"; fail=1; fi

# The documents: the pin they name, the commands and labels they cite.
if [ "$mode" != --wheel ]; then
  if docs=$(bash tools/doc-truth.sh 2>&1); then say "· the documents agree with the compiler they describe"
  else red "a document says what the compiler does not:"; say "$docs"; fi
fi

[ "$fail" -eq 0 ] && say "verify: all of it holds."
exit "$fail"
