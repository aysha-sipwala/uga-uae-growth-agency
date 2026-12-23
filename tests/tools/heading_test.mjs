// Sections 05, 07, 09, 11 and 13: the lead sits directly under its heading, both flush left.
import { BASE, CHROME } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--hide-scrollbars'] });
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + JSON.stringify(d) + ']' : ''));

const LEADS = {
  'growth-model': 'A proven, holistic 6-step framework designed to eliminate leakage between attention, conversion, and sales.',
  'services': 'Not a collection of disconnected services. Three capabilities built around the same commercial goal.',
  'why-us': 'Our perspective comes from real execution, continuous optimization, and deep regional understanding.',
  'cases': 'That is why our case studies focus on the business problem first.',
  'process': 'A disciplined, step-by-step methodology focused strictly on measurable business momentum.',
};

for (const [W, H] of [[1920, 950], [1440, 865], [1366, 641], [1280, 720], [1024, 768], [768, 1024], [390, 844], [320, 700]]) {
  const p = await b.newPage(); await p.setViewport({ width: W, height: H }); await p.goto(BASE, { waitUntil: 'networkidle0' });
  await p.evaluate('document.fonts.ready');
  const got = await p.evaluate((ids) => ids.map((id) => {
    const h = document.querySelector('#' + id + ' h2'), l = h.nextElementSibling, a = h.getBoundingClientRect(), z = l.getBoundingClientRect();
    const rgb = (s) => s.match(/[\d.]+/g).map(Number);
    let e = l, bg = null;
    while (e && !bg) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0) bg = c.slice(0, 3); e = e.parentElement; }
    const lum = (c) => { const v = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const x = lum(rgb(getComputedStyle(l).color).slice(0, 3)), y = lum(bg || [255, 255, 255]);
    return { id, tag: l.tagName, text: l.textContent.replace(/\s+/g, ' ').trim(), dx: Math.round(z.left - a.left), gap: Math.round(z.top - a.bottom),
      size: getComputedStyle(l).fontSize, align: getComputedStyle(l).textAlign, cr: Math.round((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) * 100) / 100,
      out: Math.round(Math.max(0, z.right - document.documentElement.clientWidth)) };
  }), Object.keys(LEADS));
  for (const g of got) {
    ok(g.tag === 'P' && g.text === LEADS[g.id], `@${W}x${H} #${g.id} the lead follows the heading, copy unchanged`, g.text.slice(0, 40));
    const compact = g.id === 'services' && W >= 1024 && (H < 900 || (W <= 1365 && H <= 1088));
    ok(g.dx === 0 && (g.align === 'start' || g.align === 'left') && g.gap >= 8 && g.gap <= 12 && g.size === (W >= 768 && !compact ? '18px' : '16px') && g.out === 0,
      `@${W}x${H} #${g.id} flush left, ${g.gap}px under the heading, ${g.size}, inside the window`, [g.dx, g.gap, g.size, g.align, g.out]);
    ok(g.cr >= 4.5, `@${W}x${H} #${g.id} lead contrast ${g.cr}:1`);
  }
  await p.close();
}
await b.close();
console.log(R.join('\n'));
console.log('total', R.filter((r) => r.startsWith('PASS')).length, 'pass,', R.filter((r) => r.startsWith('FAIL')).length, 'fail');
