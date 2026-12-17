import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const lum = c => { const [r, g, bl] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const parse = s => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const COPY = {
  h2: 'Growing in the UAE is full of opportunity. It is also getting harder to stand out.',
  p1: 'Dubai, Abu Dhabi and the wider UAE attract ambitious businesses from around the world. That creates opportunity. It also creates more competition for the same customers. More businesses are advertising. More companies are investing in SEO. Customers compare more options before making a decision. Paid acquisition gets more expensive. Strong digital experiences are becoming expected. And response speed can determine who wins the lead.',
  p2: 'The challenge is no longer simply getting online. The challenge is becoming the business customers choose.' };
for (const W of [2560, 1440, 1024, 768, 390, 320]) {
  const p = await b.newPage(); await p.setViewport({ width: W, height: 900 });
  await p.evaluateOnNewDocument(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  const d = await p.evaluate(() => {
    const n = s => s.replace(/\s+/g, ' ').trim();
    const card = document.querySelector('.pain__intro'), cs = getComputedStyle(card), h2 = card.querySelector('h2'), ps = [...card.querySelectorAll('.pain__text > p')];
    const rc = card.getBoundingClientRect(), kids = [...card.querySelectorAll('h2, .pain__text > p')].map(e => e.getBoundingClientRect());
    const sec = document.getElementById('market');
    const order = [...card.querySelectorAll('h1,h2,h3,h4,p')].map(e => e.tagName + ':' + (e.classList.contains('pain__challenge') ? 'challenge' : ''));
    const bgOf = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
    const col = e => getComputedStyle(e).color;
    // widest rendered line of text inside the card
    const rg = document.createRange(); let maxR = 0; const walk = document.createTreeWalker(card, NodeFilter.SHOW_TEXT); let t; while ((t = walk.nextNode())) { rg.selectNodeContents(t); for (const r of rg.getClientRects()) maxR = Math.max(maxR, r.right); }
    return { copy: [n(h2.textContent), n(ps[0].textContent), n(ps[1].textContent)], tag: h2.tagName, order, bg: cs.backgroundColor, bgAll: bgOf(h2), bw: cs.borderTopWidth, bc: cs.borderTopColor, rad: cs.borderTopLeftRadius, pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft], sh: cs.boxShadow, bi: cs.backgroundImage, fl: cs.filter,
      card: { l: rc.left, r: rc.right, w: rc.width, h: rc.height }, kidsLeft: [...new Set(kids.map(r => Math.round(r.left)))], stacked: kids.every((r, i) => i === 0 || r.top >= kids[i - 1].bottom - 0.5),
      inCard: kids.every(r => r.left >= rc.left && r.right <= rc.right + 0.5), blankRight: rc.right - parseFloat(cs.paddingRight) - maxR, colors: [col(h2), col(ps[0]), col(ps[1])], sw: document.documentElement.scrollWidth, secTop: sec.getBoundingClientRect().top + scrollY, nextIsQ: card.nextElementSibling && card.nextElementSibling.className, grid: cs.display, bar: (() => { const b = getComputedStyle(card.querySelector('.pain__challenge'), '::before'); return [b.content, b.width, b.height, b.backgroundColor, b.borderTopLeftRadius]; })(), kr: kids.map(r => ({ l: r.left, t: r.top, b: r.bottom, r: r.right })) };
  });
  ok(d.copy[0] === COPY.h2 && d.copy[1] === COPY.p1 && d.copy[2] === COPY.p2, `@${W} heading, body and pullquote text exactly unchanged`);
  ok(d.tag === 'H2' && JSON.stringify(d.order) === JSON.stringify(['H2:', 'P:', 'P:challenge']), `@${W} still an h2, DOM order heading, body, pullquote`, d.order);
  if (W > 1024) {
    // Above 1024px (min-width 64.0625rem): heading on top across the card, then the body paragraph (left) and the pullquote (right) side by side
    const [kh, kb, kq] = d.kr;
    ok(d.grid === 'grid' && kb.t >= kh.b - 0.5 && kq.t >= kh.b - 0.5 && kq.t >= kb.t && kq.l >= kb.r + 24 && Math.abs(kb.l - kh.l) < 0.6, `@${W} two columns under a full-width heading: body left, pullquote right`, d.kr);
    ok(Math.abs(kq.b - kb.b) <= 3 && (kq.b - kq.t) <= (kb.b - kb.t), `@${W} pullquote closes the paragraph: bottoms level within 3px, and it is not taller than the paragraph (${Math.round(kq.b - kq.t)}px vs ${Math.round(kb.b - kb.t)}px)`, [kq.b, kb.b]);
    ok(Math.abs(kq.r - (d.card.r - 1 - parseFloat(d.pad[1]))) < 0.6, `@${W} pullquote column ends at the card's inner padding (right padding ${d.pad[1]} = left padding ${d.pad[3]})`, [kq.r, d.card.r]);
    ok(d.bar[1] === '24px' && d.bar[2] === '3px' && d.bar[3] === 'rgb(252, 163, 17)' && d.bar[4] === '2px', `@${W} amber bar above the pullquote uses the hub centre values (24px x 3px, --amber, 2px radius)`, d.bar);
    ok(W < 1216 || Math.abs((kb.r - kb.l) - 660) < 0.6, `@${W} body paragraph keeps its 660px line length (33em at 1.25rem)`, kb.r - kb.l);
  } else {
    ok(d.stacked && d.kidsLeft.length === 1 && d.grid === 'block', `@${W} one column: heading, body and pullquote stack at one left edge in reading order`, d.kidsLeft);
  }
  const exp = W >= 768 ? '24px' : '16px';
  ok(d.bg === 'rgb(245, 245, 245)' && d.bw === '1px' && d.bc === 'rgba(20, 33, 61, 0.14)' && d.rad === exp && d.sh === 'none' && d.bi === 'none' && d.fl === 'none', `@${W} card uses the existing tokens: paper fill, 1px --hairline, ${exp} radius, no shadow or gradient`, [d.bg, d.bw, d.bc, d.rad]);
  const stepPad = Math.min(Math.max(24, W * 0.052), 56);
  ok(d.pad.every(x => Math.abs(parseFloat(x) - stepPad) < 0.6), `@${W} padding = --step-pad (${stepPad.toFixed(1)}px)`, d.pad);
  ok(d.inCard && d.card.l >= 19.9 && d.sw <= W, `@${W} text inside the card, no horizontal overflow (card ${Math.round(d.card.w)}px wide at x ${Math.round(d.card.l)})`, d.sw);
  const fill = Math.min(1320, W - 2 * Math.min(64, Math.max(20, W * 0.05)));
  const mx = W > 1024 ? null : W >= 896 ? 896 : null;
  if (W > 1024) ok(Math.abs(d.card.w - fill) < 0.6, `@${W} card fills the container (${Math.round(fill)}px), no 56rem cap`, d.card.w);
  else ok(mx ? Math.abs(d.card.w - mx) < 0.6 : d.card.w <= W, `@${W} card ${mx ? 'is capped at 56rem (896px)' : 'fills the content width'}`, d.card.w);
  const bgc = parse(d.bgAll);
  const cons = d.colors.map(c => cr(parse(c), bgc)); ok(cons.every(c => c >= 4.5), `@${W} contrast on the paper card: heading ${cons[0].toFixed(2)}, body ${cons[1].toFixed(2)}, pullquote ${cons[2].toFixed(2)} (min 4.5)`);
  ok(true, `INFO @${W} card ${Math.round(d.card.h)}px tall; blank room right of the widest text line inside the card: ${Math.round(d.blankRight)}px`);
  await p.evaluate(async () => { for (let y = 0; y < 3000; y += 250) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, 0); });
  const cls = await p.evaluate(() => window.__cls); ok(cls === 0, `@${W} CLS ${cls}`);
  await p.close();
}
await b.close();
console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
