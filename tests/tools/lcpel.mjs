// Which element was the LCP, and how long did it take, for Lighthouse runs written by t15_lh.sh.
//   node tests/tools/lcpel.mjs <label> [<label> ...]
import fs from 'node:fs';
import { OUT } from './lib/env.mjs';
for (const n of process.argv.slice(2)) {
  for (const f of ['d', 'm1', 'm2', 'm3']) {
    const p = `${OUT}/lh_${n}_${f}.json`;
    if (!fs.existsSync(p)) continue;
    const r = JSON.parse(fs.readFileSync(p));
    const a = r.audits;
    const s = JSON.stringify(a['lcp-breakdown-insight']?.details || {});
    const sel = (s.match(/"selector":"([^"]+)"/) || [])[1] || '?';
    console.log(n, f, 'LCP', (a['largest-contentful-paint'].numericValue / 1000).toFixed(2) + 's', sel,
      '| perf', Math.round(r.categories.performance.score * 100), 'TBT', Math.round(a['total-blocking-time'].numericValue),
      'CLS', a['cumulative-layout-shift'].numericValue.toFixed(3));
  }
}
