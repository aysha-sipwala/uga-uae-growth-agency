# Source this file, then:  run <page.html> <window-width>
# Loads a built page (see rebuild.py) in headless Edge, with a virtual-time budget, dumps the DOM
# and prints the FAIL lines plus a PASS/FAIL count taken from the page's result <pre>.
# Edge was used for the recorded baselines; EDGE_PATH can point at another browser
# (Chrome works, but a few timing-sensitive checks can differ, see README).
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HEREURL="file:///$( (cd "$HERE" && pwd -W 2>/dev/null) || echo "${HERE#/}")/"
E="${EDGE_PATH:-}"
if [ -z "$E" ]; then
  for c in "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" "/c/Program Files/Microsoft/Edge/Application/msedge.exe" \
           "/c/Program Files/Google/Chrome/Application/chrome.exe" "$(command -v microsoft-edge)" "$(command -v google-chrome)" "$(command -v chromium)"; do
    if [ -n "$c" ] && [ -x "$c" ]; then E="$c"; break; fi
  done
fi
[ -n "$E" ] || { echo "No Edge or Chrome found: set EDGE_PATH"; return 2 2>/dev/null || exit 2; }
PY=""
for c in python python3 py; do if "$c" -c "import sys" >/dev/null 2>&1; then PY="$c"; break; fi; done   # skips the Windows Store python3 stub
[ -n "$PY" ] || { echo "No working Python found"; return 2 2>/dev/null || exit 2; }
run(){ "$E" --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=15000 --window-size=$2,900 --dump-dom "$HEREURL$1" 2>/dev/null | "$PY" -I -c "
import sys,re,html
d=sys.stdin.read()
m=re.search(r'<pre id=\"o\"[^>]*>(.*?)</pre>',d,re.S) or re.search(r'<pre id=\"jsresult\"[^>]*>(.*?)</pre>',d,re.S)
o=html.unescape(m.group(1)) if m else 'NO RESULT'
lines=o.strip().split('\n')
print('\n'.join(l for l in lines if not l.startswith('PASS')) ); print('PASS',sum(l.startswith('PASS') for l in lines),'FAIL',sum(l.startswith('FAIL') for l in lines))"; }
