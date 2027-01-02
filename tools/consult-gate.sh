#!/usr/bin/env bash
# The consult gate: a file of the compiler's source is edited only after the
# compiler was asked about it in this session.
#
# tools/hooks/consult.sh reads the hook's payload and calls this script:
# `require` before every Edit or Write, `record` after every Bash command that
# ran a `mentl` verb. .claude/settings.json installs both.
#
#   record <command>   mark every src/ or lib/ path the command names. A command
#                      that names src/main.mn judged the whole compiler, so it
#                      marks every file: a law that spans many files is asked
#                      about once.
#   require <path>     exit 2 unless the path is marked
#   reset              forget every mark
#
# Any verb counts, and so does an answer with errors, since a file in the
# middle of a change does not compile yet.
set -uo pipefail

ledger="${CLAUDE_PROJECT_DIR:-.}/.build/consult"

case "${1:-}" in
  record)
    mkdir -p "$ledger" 2>/dev/null || true
    for p in $(printf '%s' "${2:-}" | grep -oE '(src|lib)/[A-Za-z0-9_/.-]+\.mn' | sort -u || true); do
      touch "$ledger/$(printf '%s' "$p" | tr '/' '%')" 2>/dev/null || true
    done
    exit 0 ;;

  require)
    rel="${2:-}"
    rel="${rel#"${CLAUDE_PROJECT_DIR:-}/"}"
    case "$rel" in
      src/*.mn|lib/*.mn) ;;
      *) exit 0 ;;
    esac
    [ -e "$ledger/src%main.mn" ] && exit 0
    [ -e "$ledger/$(printf '%s' "$rel" | tr '/' '%')" ] && exit 0
    cat >&2 <<REFUSE
mentl-first: the edit to $rel is refused, because the compiler has not been
asked about this file in this session. Ask it, then edit:

  mentl check src/main.mn    the whole compiler, which covers every file
  mentl check $rel
  mentl query src/main.mn "refs of NAME"
  mentl $rel:<line>

An answer with errors counts.
REFUSE
    exit 2 ;;

  reset)
    rm -rf "$ledger" 2>/dev/null || true
    exit 0 ;;

  *)
    echo "usage: consult-gate.sh record <command> | require <path> | reset" >&2
    exit 64 ;;
esac
