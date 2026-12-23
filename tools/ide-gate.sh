#!/usr/bin/env bash
# The IDE gate checks the browser page (ide/index.html) on the pinned compiler,
# with four programs that run side by side:
#   tools/contrast.py        every text colour on every ground it may stand on
#                            (ide/tokens.css), in both themes, against WCAG 2
#   ide/test-shim.mjs        the page's host (ide/host.js) and what it says of a
#                            run (ide/output.js, ide/choices.js), from node
#   ide/test-shim.mjs seal   the compiler built by itself on V8, an engine that
#                            shares nothing with the one that built the pin,
#                            and its bytes compared (PLAN §4⑯)
#   ide/browser-leg.mjs      the site as the deploy ships it, staged
#                            (tools/space-stage.sh), served with the isolation
#                            headers (tools/space-serve.py) and opened in
#                            headless Chrome, where the page checks itself
#                            (ide/checks.js)
# Each prints a line for each check and says itself whether it passed. The last
# is skipped, and says so, when no browser is found in $MENTL_CHROME, on PATH or
# under $PLAYWRIGHT_BROWSERS_PATH. MENTL_IDE_WASM names a candidate compiler to
# judge in place of the pinned one.
set -u
cd "$(dirname "$0")/.."
find_browser() {
  if [ -n "${MENTL_CHROME:-}" ] && [ -x "$MENTL_CHROME" ]; then echo "$MENTL_CHROME"; return; fi
  local c
  for c in google-chrome chromium chromium-browser; do
    if command -v "$c" >/dev/null 2>&1; then command -v "$c"; return; fi
  done
  for c in "${PLAYWRIGHT_BROWSERS_PATH:-/opt/pw-browsers}"/chromium-*/chrome-linux*/chrome; do
    if [ -x "$c" ]; then echo "$c"; return; fi
  done
}
in_browser() {
  local browser port="${MENTL_IDE_GATE_PORT:-7397}" stage=".build/space" served code
  browser=$(find_browser)
  [ -n "$browser" ] || { echo "  SKIPPED: no browser found, so set MENTL_CHROME"; return 0; }
  bash tools/space-stage.sh "$stage" || return 1
  if [ -n "${MENTL_IDE_WASM:-}" ]; then cp "$MENTL_IDE_WASM" "$stage/boot/mentl.wasm" || return 1; fi
  python3 tools/space-serve.py "$stage" "$port" >/dev/null 2>&1 &
  served=$!
  sleep 1
  timeout 420 node ide/browser-leg.mjs "$browser" "http://127.0.0.1:$port/" .build
  code=$?
  kill "$served" 2>/dev/null
  return $code
}
out=$(mktemp -d); trap 'rm -rf "$out"' EXIT
set -o pipefail
python3 tools/contrast.py | grep -v '^ok ' > "$out/contrast" 2>&1 & contrast=$!
node ide/test-shim.mjs > "$out/host" 2>&1 & host=$!
node ide/test-shim.mjs seal > "$out/seal" 2>&1 & seal=$!
in_browser > "$out/page" 2>&1 & page=$!
fail=0
for leg in "contrast:$contrast:the page's colours, measured" "host:$host:the page's host, from node" "seal:$seal:the compiler built by itself on V8" "page:$page:the staged site, in headless Chrome"; do
  IFS=: read -r name pid title <<<"$leg"
  wait "$pid" || fail=1
  echo "── ide gate · $title ──"; cat "$out/$name"
done
if [ $fail -eq 0 ]; then echo "ide gate: GREEN"; else echo "ide gate: RED"; fi
exit $fail
