# Lighthouse: one desktop run and three mobile runs against the running site, then a summary.
#   bash tests/tools/t15_lh.sh <port> <label>
# Writes tests/.out/lh_<label>_{d,m1,m2,m3}.json. Needs Chrome (CHROME_PATH or auto-detected).
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../.out"; mkdir -p "$OUT"
if [ -z "$CHROME_PATH" ]; then
  for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" "$(command -v google-chrome)" "$(command -v chromium)"; do
    if [ -n "$c" ] && [ -x "$c" ]; then CHROME_PATH="$c"; break; fi
  done
fi
export CHROME_PATH
L="$HERE/../node_modules/lighthouse/cli/index.js"
port=${1:-5703}; name=${2:-run}
OUTW="$(cd "$OUT" && (pwd -W 2>/dev/null || pwd))"
node "$L" http://127.0.0.1:$port/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="$OUTW/lh_${name}_d.json" --chrome-flags="--headless=new --no-sandbox" --quiet >/dev/null 2>&1
for i in 1 2 3; do node "$L" http://127.0.0.1:$port/ --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="$OUTW/lh_${name}_m$i.json" --chrome-flags="--headless=new --no-sandbox" --quiet >/dev/null 2>&1; done
OUTDIR="$OUTW" NAME="$name" node -e "
const fs=require('fs');const S=process.env.OUTDIR+'/',n=process.env.NAME;const g=f=>JSON.parse(fs.readFileSync(S+'lh_'+n+'_'+f+'.json'));
const row=r=>{const a=r.audits,c=r.categories;return {perf:Math.round(c.performance.score*100),a11y:Math.round(c.accessibility.score*100),bp:Math.round(c['best-practices'].score*100),seo:Math.round(c.seo.score*100),tbt:Math.round(a['total-blocking-time'].numericValue),lcp:+(a['largest-contentful-paint'].numericValue/1000).toFixed(2),fcp:+(a['first-contentful-paint'].numericValue/1000).toFixed(2),cls:+a['cumulative-layout-shift'].numericValue.toFixed(3),si:+(a['speed-index'].numericValue/1000).toFixed(2)}};
console.log(n,'desktop',JSON.stringify(row(g('d'))));
const m=[1,2,3].map(i=>row(g('m'+i)));m.forEach((x,i)=>console.log(n,'mobile run'+(i+1),JSON.stringify(x)));
const med=k=>m.map(x=>x[k]).sort((a,b)=>a-b)[1];console.log(n,'mobile median: perf',med('perf'),'TBT',med('tbt'),'LCP',med('lcp'),'FCP',med('fcp'))"
