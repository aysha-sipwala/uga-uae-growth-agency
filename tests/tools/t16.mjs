import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const URL = BASE;
const FINAL = ['9+', '165+', '150+', '50+', '25+'];
async function open(W, H, opts = {}) {
  const p = await b.newPage();
  await p.setViewport({ width: W, height: H });
  if (opts.reduce) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  if (opts.nojs) await p.setJavaScriptEnabled(false);
  await p.evaluateOnNewDocument(() => {
    window.__cls = 0;
    new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  });
  await p.goto(URL + (opts.hash || ''), { waitUntil: opts.early ? 'domcontentloaded' : 'networkidle0' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  return p;
}
const scrollRow = (p, frac) => p.evaluate(f => { // put row at visible fraction f of its height, entering from the bottom
  const r = document.querySelector('.trust__stats'); const rect = r.getBoundingClientRect();
  const targetTop = innerHeight - f * rect.height; window.scrollTo(0, scrollY + rect.top - targetTop); }, frac);

// ---------- COUNTERS ----------
async function snap(p) {
  return p.evaluate(() => [...document.querySelectorAll('.stat__num')].map(e => {
    const shown = e.querySelector('[aria-hidden="true"]'), nowEl = e.querySelector('.stat__now');
    return { vis: shown ? nowEl.textContent + shown.textContent.slice(shown.querySelector('.stat__count').textContent.length) : e.textContent.trim(), hasCount: !!e.querySelector('.stat__count'), tc: e.textContent.trim() };
  }));
}
// no JS
{
  const p = await open(1440, 900, { nojs: true });
  const s = await snap(p);
  ok(s.map(x => x.tc).join() === FINAL.join() && s.every(x => !x.hasCount), 'no JS: final numbers shown, untouched', s.map(x => x.tc));
  await p.close();
}
// reduced motion
{
  const p = await open(1440, 900, { reduce: true });
  await scrollRow(p, 1); await sleep(300);
  const s = await snap(p);
  ok(s.map(x => x.tc).join() === FINAL.join() && s.every(x => !x.hasCount), 'reduced motion: final numbers straight away, no wrapper added', s.map(x => x.tc));
  await p.close();
}
// jumped past
{
  const p = await open(1440, 900, { hash: '#industries' }); await sleep(3000);
  const s = await snap(p);
  ok(s.map(x => x.tc).join() === FINAL.join() && s.every(x => !x.hasCount), 'landing below the row (#industries): finals shown, never stuck at 0', s.map(x => x.vis));
  await p.close();
}
for (const [W, H] of [[1440, 560], [1024, 560], [768, 700], [390, 700]]) {
  const p = await open(W, H);
  const before = await snap(p);
  const geo = () => p.evaluate(() => { const li = [...document.querySelectorAll('.trust__stats li')]; return { h: li.map(l => Math.round(l.getBoundingClientRect().height * 100) / 100), lab: li.map(l => Math.round((l.querySelector('.stat__label').getBoundingClientRect().top + scrollY) * 100) / 100), num: li.map(l => Math.round(l.querySelector('.stat__num').getBoundingClientRect().width * 100) / 100), sect: document.querySelector('.trust').getBoundingClientRect().height, below: document.getElementById('market').getBoundingClientRect().top + scrollY }; });
  const plusX = () => p.evaluate(() => [...document.querySelectorAll('.stat__num')].map(e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, last; while ((n = w.nextNode())) { if (n.parentElement.closest('.visually-hidden')) continue; last = n; } const rg = document.createRange(); rg.setStart(last, last.length - 1); rg.setEnd(last, last.length); return Math.round(rg.getBoundingClientRect().left * 100) / 100; }));
  ok(before.every((x, i) => x.hasCount && x.vis === '0' + FINAL[i].replace(/^\d+/, '')), `@${W} before counting: each shows 0 with its +`, before.map(x => x.vis));
  const hiddenOk = before.every((x, i) => x.tc === FINAL[i] || x.tc.endsWith(FINAL[i]));
  const g0 = await geo(), px0 = await plusX();
  // 30% visible: must not start
  await scrollRow(p, 0.3); await sleep(900);
  const s30 = await snap(p);
  ok(s30.every(x => x.vis.startsWith('0')) && s30.every(x => x.hasCount), `@${W} at about 30% visible the count has not started`, s30.map(x => x.vis));
  // 55%: starts
  await p.evaluate(() => { window.__log = []; const t0 = performance.now(); window.__t0 = t0; (function f() { window.__log.push([performance.now() - t0, [...document.querySelectorAll('.stat__num')].map(e => { const s = e.querySelector('[aria-hidden="true"]'); return s ? e.querySelector('.stat__now').textContent + s.textContent.slice(s.querySelector('.stat__count').textContent.length) : e.textContent.trim(); }), [...document.querySelectorAll('.stat__num')].map(e => !!e.querySelector('.stat__count'))]); if (performance.now() - t0 < 4500) requestAnimationFrame(f); })(); });
  await p.evaluate(() => { window.__start = performance.now() - window.__t0; });
  await scrollRow(p, 0.55);
  await sleep(700);
  // mid-count checks
  const mid = await snap(p), gm = await geo(), pxm = await plusX();
  const a11y = await p.evaluate(() => [...document.querySelectorAll('.stat__num')].map(e => { const spoken = [...e.childNodes].filter(n => !(n.nodeType === 1 && n.getAttribute('aria-hidden') === 'true')).map(n => n.textContent).join('').trim(); return spoken; }));
  const tree = await p.accessibility.snapshot({ root: await p.$('.trust__stats') });
  const names = []; (function w(n) { if (n.name) names.push(n.name); (n.children || []).forEach(w); })(tree);
  await sleep(2600);
  const end = await snap(p), ge = await geo(), pxe = await plusX();
  ok(mid.some(x => !x.vis.startsWith('0')) && mid.some((x, i) => x.vis.replace('+', '') !== FINAL[i].replace('+', '')), `@${W} mid-count shows in-between numbers`, mid.map(x => x.vis));
  ok(JSON.stringify(a11y) === JSON.stringify(FINAL), `@${W} mid-count: what a screen reader gets is the final value only`, a11y);
  ok(!names.some(n => /^\d+\+?$/.test(n) && !FINAL.includes(n)), `@${W} mid-count accessibility tree has no intermediate numbers`, names.filter(n => /\d/.test(n)).join('|'));
  ok(end.map(x => x.tc).join() === FINAL.join() && end.every(x => !x.hasCount), `@${W} ends on the exact finals as plain text`, end.map(x => x.tc));
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  ok(same(g0.h, gm.h) && same(g0.h, ge.h) && same(g0.lab, gm.lab) && same(g0.lab, ge.lab) && same(g0.num, gm.num) && same(g0.num, ge.num) && g0.sect === gm.sect && g0.sect === ge.sect, `@${W} no layout change before, during or after (item heights, label tops, number widths, section height)`, [g0.sect, gm.sect, ge.sect]);
  ok(pxm.every((v, i) => Math.abs(v - px0[i]) < 0.6) && pxe.every((v, i) => Math.abs(v - px0[i]) < 0.6), `@${W} the "+" never moves (before / mid / after)`, [px0, pxm, pxe]);
  const log = await p.evaluate(() => window.__log);
  // timing from the log
  const start = await p.evaluate(() => window.__start);
  const endT = FINAL.map((f, k) => { const e = log.find(l => !l[2][k]); return e ? e[0] : null; });
  const durs = endT.map((t, k) => t === null ? null : Math.round(t - start - k * 100));
  ok(durs.every(d => d !== null && d > 1550 && d < 1900), `@${W} each number takes about 1.6s (scroll to wrapper removed, minus the 100ms stagger steps)`, durs);
  const stag = endT.slice(1).map((t, k) => Math.round(t - endT[k]));
  ok(stag.every(s => s > 60 && s < 160), `@${W} numbers finish about 100ms apart`, stag);
  // ease-out: 165 at 50% of its time is above half of 165
  const k = 1, tm = start + 100 + 800; const row = log.reduce((a, c) => Math.abs(c[0] - tm) < Math.abs(a[0] - tm) ? c : a);
  const v = parseInt(row[1][k]);
  ok(v > 165 * 0.75 && v < 165 * 0.97, `@${W} ease-out: 165 is already ${v} at half time`);
  // monotonic
  let mono = true; for (let kk = 0; kk < 5; kk++) { let prev = -1; for (const l of log) { const n = parseInt(l[1][kk]); if (n < prev) mono = false; prev = n; } }
  ok(mono, `@${W} every number only goes up`);
  // runs once: scroll away and back, observe mutations
  const muts = await p.evaluate(async () => { let n = 0; const mo = new MutationObserver(m => n += m.length); mo.observe(document.querySelector('.trust__stats'), { subtree: true, childList: true, characterData: true, attributes: true }); window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 600)); const r = document.querySelector('.trust__stats').getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - 100); await new Promise(r => setTimeout(r, 2500)); window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 400)); window.scrollTo(0, scrollY + document.querySelector('.trust__stats').getBoundingClientRect().top - 100); await new Promise(r => setTimeout(r, 2500)); mo.disconnect(); return n; });
  ok(muts === 0, `@${W} scrolling away and back replays nothing (0 DOM changes)`, muts);
  const cls = await p.evaluate(() => window.__cls);
  ok(cls === 0, `@${W} CLS ${cls} after load, counting and scrolling`);
  await p.close();
}
// CLS whole page scroll, both widths
for (const [W, H] of [[1440, 900], [390, 844]]) {
  const p = await open(W, H);
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 300) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); await new Promise(r => setTimeout(r, 500)); });
  const cls = await p.evaluate(() => window.__cls);
  ok(cls === 0, `@${W} CLS over a full-page scroll = ${cls}`);
  await p.close();
}
await b.close();
console.log(R.join('\n'));
console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
