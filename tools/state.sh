#!/usr/bin/env bash
# tools/state.sh orders the checks and holds none: each lives in its own script,
# and the test directories are WT_BATTERIES in tools/wt-env.sh.
#
#   tools/state.sh           judges the pinned boot by the whole board
#   tools/state.sh --quick   where the tree stands: git, the stamps and verify
#   tools/state.sh --land    `mentl land`: builds the compiler this tree compiles
#                            to, judges it by the same board, and pins it. When
#                            it is the pinned boot already, the board judges that.
#
# Each answer is kept under the hash of the bytes it was given, so a run after a
# fix repeats only what the fix changed.
set -u
cd "$(dirname "$0")/.." || exit 2
source tools/wt-env.sh

# Run one check and print its verdict, the lines that matter and its seconds.
gate() {
  local label="$1"; shift
  echo "▸ $label"
  local out rc t0=$SECONDS
  out=$("$@" 2>&1); rc=$?
  GATE_LAST=$(echo "$out" | tail -1)
  if [ "$rc" -eq 0 ]; then
    echo "$out" | grep -E "^· cost:|^· image:" | sed 's/^/    /'
    echo "    ${GATE_LAST:-✓ (green, silent)} · $((SECONDS - t0))s"
  else
    echo "$out" | grep -A4 -E "RED|✗|FAIL" | head -20 | sed 's/^/    /'
    echo "    $GATE_LAST · $((SECONDS - t0))s"
  fi
  return "$rc"
}

# A check that keeps no answer of its own is kept here, under its compiler and
# everything it reads.
kept_gate() {  # kept_gate <label> <name> <compiler> <script> <cmd…>
  local label="$1" leg="$2" compiler="$3" script="$4" key v; shift 4
  key=$(wt_memo_key_run "$compiler" src lib tests ide examples "$script" tools/verify-baseline.txt)
  if v=$(wt_memo_hit "$leg" "$key"); then echo "▸ $label"; echo "    $v (kept: these bytes already passed)"; return 0; fi
  gate "$label" "$@" && wt_memo_put "$leg" "$key" "$GATE_LAST"
}

# Run checks side by side. Each writes what it prints and its exit code to a
# file; `joined` waits, prints them in starting order, and fails if one failed.
SIDE=$(mktemp -d); nside=0; trap 'rm -rf "$SIDE"' EXIT
side() { nside=$((nside + 1)); ( "$@" > "$SIDE/$nside.out" 2>&1; echo $? > "$SIDE/$nside.rc" ) & }
joined() {
  local i failed=0 t0=$SECONDS; wait
  for i in $(seq 1 "$nside"); do cat "$SIDE/$i.out"; [ "$(cat "$SIDE/$i.rc")" -eq 0 ] || failed=$((failed + 1)); done
  echo "▸ $nside checks side by side, $failed failed · $((SECONDS - t0))s"; nside=0
  [ "$failed" -eq 0 ]
}

# The board: everything this repository claims, judged by one compiler, the
# cheapest first. It stops at the first stage that fails, since the work is then
# what that stage measures.
board() {  # board <compiler> [--wheel]
  local d judged="$1"
  kept_gate "FORMAT (every source file as mentl fmt writes it)" format "$1" =format env MENTL_BOOT="$1" mentl fmt --check src lib examples &&
  gate "VERIFY (the bounds, and what no command holds yet)" bash tools/verify.sh ${2:-} &&
  kept_gate "MARCH (the fixed point, and what the self-compile costs)" march "$PWD/boot/mentl.wasm" tools/march.sh bash tools/march.sh || return 1
  # A change to what the compiler writes reaches the compiler itself one build
  # later. The march pins that build, so the rest judges that build.
  if cmp -s "$1" .build/march/m2.wasm && [ -s .build/march/m3.wasm ]; then judged="$PWD/.build/march/m3.wasm"; fi
  for d in "${WT_BATTERIES[@]}"; do side gate "BATTERY $d" wt_battery "$judged" "$d"; done
  side gate "FRONTIER (what no first line and no transcript can state yet)" bash tools/frontier-gate.sh "$judged"
  joined &&
  # The browser part of this gate skips, and says so, on a machine without one.
  kept_gate "IDE (the page's host, the self-compile on V8, headless Chrome)" ide "$judged" tools/ide-gate.sh env MENTL_IDE_WASM="$judged" bash tools/ide-gate.sh
}

if [ "${1:-}" = "--land" ]; then
  C=$(wt_m2_ensure) && wt_m2_place "$C" .build/probe || { echo "✗ the candidate does not build: read .build/m2cache/m2.err"; exit 1; }
  cand="$PWD/.build/probe/m2.wasm"
  if cmp -s "$cand" boot/mentl.wasm; then
    echo "▸ LAND: the boot is what this tree compiles to, so the board judges it"
  else
    board "$cand" --wheel && gate "REPIN (the march blesses the candidate)" env MARCH_REPIN=1 bash tools/march.sh ||
      { echo "▸ LAND STOPPED: the work is what failed above."; exit 1; }
    if grep -q 'NARRATIVE UNWRITTEN' boot/PROVENANCE.md; then
      echo "▸ LANDED at boot $(sha256sum boot/mentl.wasm | cut -c1-12): write the pin's narrative line in boot/PROVENANCE.md"
      echo "  (what landed, the property a person sees, the verb that shows it); \`mentl land\` then reads the board back."
      exit 0
    fi
  fi
fi

echo "▸ GIT"
git log --oneline -3 | sed 's/^/    /'
sc=$(git status --short); echo "    uncommitted: $([ -z "$sc" ] && echo none || echo "$(echo "$sc" | wc -l) file(s)")"
[ -n "$sc" ] && echo "$sc" | sed 's/^/      /'

# Whether the commit hook is installed, and which boot two of the gates judged.
echo "▸ STAMPS"
if [ "$(git config core.hooksPath 2>/dev/null)" = ".githooks" ]; then echo "    commit hook: installed"
else echo "    commit hook: ✗ NOT INSTALLED, so nothing below is asked of a commit: bash tools/setup-git-hooks.sh"; fi
boot_sha=$(sha256sum boot/mentl.wasm | cut -d' ' -f1)
stamped() {  # stamped <what it says> <stamp file> <how to run it>
  if [ "$(cat "$2" 2>/dev/null)" = "$boot_sha" ]; then echo "    $1: holds for this boot (${boot_sha:0:12})"
  else echo "    $1: not run for this boot (${boot_sha:0:12}): $3"; fi
}
stamped "frontier gate" .build/frontier-stamp "bash tools/frontier-gate.sh, which the commit hook asks for"
stamped "same bytes twice (m3 == m4)" .build/gate/fixpoint-stamp "bash tools/march.sh --fixpoint"

if [ "${1:-}" = "--quick" ]; then gate "VERIFY (the bounds, and what no command holds yet)" bash tools/verify.sh; exit; fi
if board "$PWD/boot/mentl.wasm"; then echo "▸ THE BOARD IS WHOLE — every gate green."
else echo "▸ THE BOARD STOPPED at what failed above."; exit 1; fi
