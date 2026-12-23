import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const URL = process.env.URL || BASE;
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const R = [];
const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const NOSMOOTH = 'html{scroll-behavior:auto !important} .wa,.sticky{display:none !important}';
const lum = c => { const [r, g, bl] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const parse = s => s.match(/[\d.]+/g).slice(0, 3).map(Number);

async function open(w, h, o = {}) {
  const p = await b.newPage();
  const FM = process.env.FONTS || '';
  if (FM) { await p.setRequestInterception(true); p.on('request', r => /\/fonts\//.test(r.url()) ? r.abort() : r.continue()); }
  await p.setViewport(o.touch ? { width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { width: w, height: h });
  if (o.reduce) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(URL, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: NOSMOOTH });
  if (FM === 'alt') await p.addStyleTag({ content: ":root{--font-heading:'Oswald Fallback Arial',sans-serif;--font-body:'Sentient Fallback Times',serif}" });
  await p.evaluate('document.fonts.ready');
  return p;
}
const info = p => p.evaluate(() => {
  const cs = [...document.querySelectorAll('.stage')];
  const c0 = getComputedStyle(cs[0]);
  const H = cs.map(x => Math.round(x.getBoundingClientRect().height * 10) / 10);
  const over = cs.map(x => x.scrollHeight > x.clientHeight + 1);
  return { pos: c0.position, minH: c0.minHeight, H, over, vh: innerHeight, vw: innerWidth, tops: cs.map(x => getComputedStyle(x).top), gap: getComputedStyle(cs[1]).marginTop };
});
const near = (a, b, t = 1) => Math.abs(a - b) <= t;

// ================= 1. dense width sweep, stacking active (tall viewport) =================
{
  const p = await open(1440, 1100);
  const bad = [], badOver = [], modes = {};
  for (let W = 320; W <= 1920; W += (W < 1100 ? 2 : 20)) {
    await p.setViewport({ width: W, height: 1100 }); await sleep(30);
    const i = await info(p);
    modes[i.pos] = (modes[i.pos] || 0) + 1;
    if (i.pos !== 'sticky') { bad.push(W + ':not sticky'); continue; }
    if (!i.H.every(h => near(h, i.H[0], 0.6))) bad.push(W + ':heights ' + i.H.join('/'));
    if (i.over.some(Boolean)) badOver.push(W);
  }
  ok(bad.length === 0, `sweep 320..1920 at 1100px tall: stacking on at every width, all six cards the same height (${JSON.stringify(modes)})`, bad.slice(0, 8));
  ok(badOver.length === 0, 'sweep: no card content is cut off (scrollHeight <= clientHeight) at any width', badOver.slice(0, 8));
  // exact card height equals min-height in every band (so heights are deliberate, not content driven)
  await p.close();
}

// ================= 2. fit rule across viewport sizes =================
{
  const p = await open(1440, 1100);
  const cases = [];
  for (const W of [320, 360, 375, 390, 414, 430, 480, 540, 600, 700, 767, 768, 820, 900, 960, 1024, 1280, 1440, 1920]) for (const H of [480, 568, 600, 640, 667, 699, 700, 736, 760, 812, 844, 900, 1080]) cases.push([W, H]);
  const wrong = [], stats = { on: 0, off: 0 };
  for (const [W, H] of cases) {
    await p.setViewport({ width: W, height: H }); await sleep(25);
    const r = await p.evaluate(() => {
      const cs = [...document.querySelectorAll('.stage')], c = getComputedStyle(cs[0]);
      const stack = c.position === 'sticky';
      const last = cs[5], lt = parseFloat(getComputedStyle(last).top), lh = last.getBoundingClientRect().height;
      return { stack, lastTop: lt, lh, vh: innerHeight, desktop: innerWidth >= 768 };
    });
    if (r.stack) { stats.on++; if (r.lastTop + r.lh > r.vh + 0.5) wrong.push(`${W}x${H}: stacked but card does not fit (${Math.round(r.lastTop + r.lh)} > ${r.vh})`); if (r.desktop && H < 700) wrong.push(`${W}x${H}: desktop stacked under 700px tall`); }
    else { stats.off++; if (r.desktop && H >= 700) wrong.push(`${W}x${H}: desktop should stack at 700px tall or more`); }
  }
  ok(wrong.length === 0, `fit rule over ${cases.length} viewports (${stats.on} stacked, ${stats.off} flowing): stacking only when the lowest card fits the viewport, always on desktop from 700px tall`, wrong.slice(0, 10));
  await p.close();
}

// ================= 3. flow fallback =================
for (const [W, H, why] of [[1440, 650, 'desktop under 700px tall'], [390, 667, 'phone too short'], [320, 568, 'small phone']]) {
  const p = await open(W, H);
  const i = await info(p);
  const g = await p.evaluate(() => { const cs = [...document.querySelectorAll('.stage')]; return { overlap: cs.some((x, k) => k && x.getBoundingClientRect().top < cs[k - 1].getBoundingClientRect().bottom - 0.5), gaps: cs.slice(1).map((x, k) => Math.round(x.getBoundingClientRect().top - cs[k].getBoundingClientRect().bottom)), natural: cs.map(x => Math.round(x.getBoundingClientRect().height)) }; });
  ok(i.pos === 'static' && i.minH === '0px' && !g.overlap && g.gaps.every(x => x >= 8), `@${W}x${H} (${why}): normal flowing cards, ${g.gaps[0]}px spacing, no overlap, no sticky`, { pos: i.pos, gaps: g.gaps });
  const gg = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  ok(gg.sw <= gg.cw, `@${W}x${H} no horizontal overflow`, gg);
  await p.close();
}

// ================= 4. real scrolling: desktop 1440x900 and phone 390x844 =================
for (const [W, H, touch] of [[1440, 900, false], [1024, 800, false], [768, 900, false], [390, 844, true]]) {
  const tag = `@${W}x${H}`;
  const p = await open(W, H, { touch });
  const m = await p.evaluate(() => { const cs = [...document.querySelectorAll('.stage')], c = getComputedStyle(cs[0]); return { pos: c.position, gap: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stack-gap')), step: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stack-step')), nav: document.querySelector('.nav').getBoundingClientRect().bottom }; });
  ok(m.pos === 'sticky', `${tag} stacking is on`, m);
  const exp = i => m.nav + m.gap + i * m.step;
  const rects = () => p.evaluate(() => [...document.querySelectorAll('.stage')].map(x => { const r = x.getBoundingClientRect(); return [r.top, r.bottom]; }));
  // natural (unstuck) top of card i = top of the list + i x (card height + flow gap); scroll so that natural top sits at viewport y
  const geo = () => p.evaluate(() => { const ol = document.querySelector('.stages'), cs = document.querySelectorAll('.stage'); const H = cs[0].getBoundingClientRect().height, g = parseFloat(getComputedStyle(cs[1]).marginTop); return { olTop: ol.getBoundingClientRect().top + scrollY, step: H + g, H, olH: ol.getBoundingClientRect().height }; });
  const scrollNat = async (i, y) => { const g = await geo(); await p.evaluate(v => window.scrollTo(0, v), g.olTop + i * g.step - y); await sleep(140); };
  // everything scrolled until card 5 reaches its place: all six should now be stuck
  await scrollNat(5, exp(5)); // card 6 has just reached its place
  let r = await rects();
  ok(r.every((x, i) => near(x[0], exp(i), 1.2)), `${tag} all six stuck: tops ${r.map(x => Math.round(x[0])).join(', ')} = header + gap + n x step (${m.nav + m.gap} + n x ${m.step})`, { expected: [0, 1, 2, 3, 4, 5].map(exp) });
  ok(r.every((x, i) => i === 0 || near(x[0] - r[i - 1][0], m.step, 1.2)), `${tag} stack peek: a ${m.step}px strip of each earlier card stays visible above the next`);
  ok(r.every((x, i) => near(x[1] - x[0], r[0][1] - r[0][0], 1)), `${tag} all cards the same height (${Math.round(r[0][1] - r[0][0])}px), each lower card ends ${m.step}px below the one above`);
  // later card covers earlier card's content (elementFromPoint)
  const cover = await p.evaluate(() => {
    const cs = [...document.querySelectorAll('.stage')]; const res = [];
    for (let i = 0; i < 5; i++) { const t = cs[i].querySelector('h3').getBoundingClientRect(); const x = t.left + t.width / 2, y = t.top + t.height / 2; const hit = document.elementFromPoint(x, y); const owner = hit && hit.closest('.stage'); res.push({ i, covered: !!owner && owner !== cs[i], by: owner ? [...cs].indexOf(owner) : -1, top: t.top }); }
    const tops = cs.map(x => x.querySelector('h3').getBoundingClientRect().top);
    return res;
  });
  ok(cover.every(c => c.covered), `${tag} each earlier card's title is covered by a later card (nothing of the earlier content shows through)`, cover.map(c => c.i + '>' + c.by).join(' '));
  // only the 16px strip of the covered card is visible: card top padding must be larger than the strip
  const strip = await p.evaluate(() => { const c = document.querySelectorAll('.stage')[0]; const t = c.querySelector('.stage__n').getBoundingClientRect(); return t.top - c.getBoundingClientRect().top; });
  ok(strip > m.step + 4, `${tag} the peek strip shows only card background (content starts ${Math.round(strip)}px into the card, strip is ${m.step}px)`);
  // resting room: the complete stack stays put for a stretch of scrolling before it leaves
  { const g = await geo(); let held = 0; for (let d = 0; d <= 300; d += 10) { await p.evaluate(v => window.scrollTo(0, v), g.olTop + 5 * g.step - exp(5) + d); await sleep(30); const q = await rects(); if (q.every((x, i) => near(x[0], exp(i), 1.2))) held = d; }
    const rest = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.stages'), '::after').height));
    ok(held >= rest - 12 && rest >= 150, `${tag} the finished stack (all six peek strips) holds still for ${held}px of scrolling (spacer ${Math.round(rest)}px) before it scrolls away`); }
  // mid-scroll: two or three cards overlapping
  await scrollNat(2, exp(2) - 30); r = await rects();
  const stuck = r.filter((x, i) => near(x[0], exp(i), 1.2)).length;
  console.log(`INFO ${tag} mid-scroll: tops ${r.map(x => Math.round(x[0])).join(' ')} -> ${stuck} cards stuck`);
  // space after the last card: scroll to the CTA
  await p.evaluate(() => { window.scrollTo(0, document.querySelector('.growth__cta').getBoundingClientRect().top + scrollY - innerHeight * 0.6); }); await sleep(150);
  const end = await p.evaluate(() => { const cs = [...document.querySelectorAll('.stage')], cta = document.querySelector('.growth__cta').getBoundingClientRect(), sec = document.getElementById('growth-model').getBoundingClientRect(), nxt = document.getElementById('core-message').getBoundingClientRect(); return { lastBottom: cs[5].getBoundingClientRect().bottom, ctaTop: cta.top, secBottom: sec.bottom, nxtTop: nxt.top, ctaBottom: cta.bottom }; });
  ok(end.ctaTop - end.lastBottom >= 40, `${tag} space between the last card and the CTA: ${Math.round(end.ctaTop - end.lastBottom)}px`, end);
  ok(near(end.secBottom, end.nxtTop, 1) && end.ctaBottom < end.secBottom, `${tag} the next section starts right after the growth section, no collision`);
  // while the last card is leaving, the stack is not overlapped by the CTA
  const ctaClear = await p.evaluate(() => { const cs = [...document.querySelectorAll('.stage')], cta = document.querySelector('.growth__cta'); let bad = 0; for (const y of [0.1, 0.3, 0.5, 0.7, 0.9]) { window.scrollTo(0, cta.getBoundingClientRect().top + scrollY - innerHeight * y); const c = cta.getBoundingClientRect(), l = cs[5].getBoundingClientRect(); if (c.top < l.bottom - 0.5 && c.bottom > l.top) bad++; } return bad; });
  ok(ctaClear === 0, `${tag} the CTA never overlaps the stack at any scroll position`);
  await p.close();
}

// ================= 5. surface, contrast, radius =================
for (const [W, H] of [[1440, 900], [390, 844]]) {
  const p = await open(W, H);
  const d = await p.evaluate(() => { const c = document.querySelectorAll('.stage')[1], cs = getComputedStyle(c); const col = sel => getComputedStyle(c.querySelector(sel)).color; const tag = c.querySelector('.tags li'); return { bg: cs.backgroundColor, bw: cs.borderTopWidth, bc: cs.borderTopColor, rad: cs.borderTopLeftRadius, sh: cs.boxShadow, bi: cs.backgroundImage, fl: cs.filter, bf: cs.backdropFilter, h3: col('h3'), n: col('.stage__n'), lab: col('.stage__label'), sub: col('.stage__subtitle'), body: col('.stage__body > p'), tags: getComputedStyle(tag).color, sep: getComputedStyle(tag, '::after').color }; });
  const bg = parse(d.bg);
  ok(d.bg === 'rgb(245, 245, 245)' && d.bw === '1px' && d.rad === (W >= 768 ? '24px' : '16px') && d.sh === 'none' && d.bi === 'none' && d.fl === 'none' && d.bf === 'none', `@${W} card: flat paper surface, 1px hairline border, ${W >= 768 ? 24 : 16}px radius, no shadow, gradient, glow or blur`, { bg: d.bg, bc: d.bc, rad: d.rad });
  for (const [n, c] of [['title', d.h3], ['number', d.n], ['label', d.lab], ['one-line summary', d.sub], ['description', d.body], ['tag list', d.tags], ['tag separators', d.sep]]) { const v = cr(parse(c), bg); ok(v >= 4.5, `@${W} contrast ${n} ${c} on the card = ${v.toFixed(2)}:1 (AA 4.5)`); }
  await p.close();
}

// ================= 6. content, order, a11y =================
{
  const p = await open(1440, 900);
  const c = await p.evaluate(() => { const st = [...document.querySelectorAll('.stage')]; return { n: st.length, nums: st.map(x => x.querySelector('.stage__n').textContent).join(), titles: st.map(x => x.querySelector('h3').textContent).join('|'), labels: st.map(x => x.querySelector('.stage__label').textContent).join(), tags: st.map(x => x.querySelectorAll('.tags li').length).join(), hidden: st.filter(x => x.closest('[aria-hidden=true],[hidden],[inert]')).length, ol: document.querySelector('.stages').tagName, id: document.getElementById('growth-model') ? 1 : 0, nav: !!document.querySelector('a[href="#growth-model"]') }; });
  ok(c.n === 6 && c.nums === '01,02,03,04,05,06' && c.titles === 'Get found|Get chosen|Get the lead|Get the sale|Grow faster|Scale beyond' && c.labels === 'Attention,Credibility,Conversion,Revenue,Technology,Expansion' && c.hidden === 0 && c.ol === 'OL' && c.id === 1, 'six steps in order 01 to 06 in an ordered list, headings and labels intact, nothing hidden from screen readers', c);
  const doc = await p.evaluate(() => { const order = [...document.querySelectorAll('.stage')].map(x => x.getBoundingClientRect().top + scrollY); return order.every((v, i) => i === 0 || v > order[i - 1]); });
  ok(doc, 'DOM order equals visual order (top to bottom)');
  await p.close();
}

// ================= 7. reduced motion identical, ancestors =================
{
  const a = await open(1440, 900), r = await open(1440, 900, { reduce: true });
  const f = async p => { await p.evaluate(() => { const el = document.querySelectorAll('.stage')[3]; window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 300); }); await sleep(120); return p.evaluate(() => [...document.querySelectorAll('.stage')].map(x => Math.round(x.getBoundingClientRect().top)).join()); };
  const x = await f(a), y = await f(r);
  ok(x === y, 'prefers-reduced-motion: positions identical (the effect has no animation of its own)', { normal: x, reduced: y });
  const an = await a.evaluate(() => document.getAnimations().filter(z => z.effect && z.effect.target && z.effect.target.closest && z.effect.target.closest('.stages')).length);
  ok(an === 0, 'no animations or transitions run on the cards');
  const anc = await a.evaluate(() => { const bad = []; for (let e = document.querySelector('.stage').parentElement; e && e !== document.documentElement; e = e.parentElement) { const s = getComputedStyle(e); if ([s.overflowX, s.overflowY].some(v => v !== 'visible')) bad.push(e.tagName + ':' + s.overflowX + '/' + s.overflowY); } return { bad, html: getComputedStyle(document.documentElement).overflow, scrollsWindow: document.scrollingElement === document.documentElement }; });
  ok(anc.bad.every(x => x.startsWith('BODY')) && anc.html === 'visible', 'sticky pitfall: the only ancestor with overflow is body (overflow-x hidden, propagated to the viewport) and html is visible; the cards really do stick', anc);
  await a.close(); await r.close();
}

// ================= 8. overflow =================
for (const W of [320, 390, 768, 1440]) for (const H of [700, 1000]) {
  const p = await open(W, H); const g = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, st: Math.max(...[...document.querySelectorAll('.stage')].map(x => x.getBoundingClientRect().right)) }));
  ok(g.sw <= g.cw && g.st <= g.cw + 0.5, `overflow @${W}x${H}: scrollWidth ${g.sw} <= ${g.cw}, cards end at ${Math.round(g.st)}`); await p.close();
}

// ================= 9. Ticket 13: bigger, easier to read =================
for (const W of [1440, 1024, 768, 390]) {
  const p = await open(W, 1100); const tag = `@${W}`;
  const d = await p.evaluate(() => {
    const c = document.querySelectorAll('.stage')[1], g = (sel, pr) => parseFloat(getComputedStyle(c.querySelector(sel))[pr]), cs = getComputedStyle(c);
    const pl = q => ({ left: q.left, right: q.right, top: q.top, bottom: q.bottom }); const r = sel => pl(c.querySelector(sel).getBoundingClientRect()), cr = pl(c.getBoundingClientRect()); cr.height = c.getBoundingClientRect().height;
    const tag = c.querySelector('.tags li'), tgs = getComputedStyle(tag);
    return { pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(parseFloat), H: cr.height, W: cr.width,
      num: g('.stage__n', 'fontSize'), numW: getComputedStyle(c.querySelector('.stage__n')).fontWeight, title: g('h3', 'fontSize'), titleW: getComputedStyle(c.querySelector('h3')).fontWeight, sum: g('.stage__subtitle', 'fontSize'), sumLH: g('.stage__subtitle', 'lineHeight') / g('.stage__subtitle', 'fontSize'),
      desc: g('.stage__body > p', 'fontSize'), descLH: g('.stage__body > p', 'lineHeight') / g('.stage__body > p', 'fontSize'), label: g('.stage__label', 'fontSize'), tags: parseFloat(tgs.fontSize), tagsLH: parseFloat(tgs.lineHeight) / parseFloat(tgs.fontSize),
      n: r('.stage__n'), head: r('.stage__head'), body: r('.stage__body'), card: cr, sepMargin: parseFloat(getComputedStyle(tag, '::after').marginLeft) / parseFloat(tgs.fontSize),
      order: [...c.querySelectorAll('.stage__n,.stage__label,h3,.stage__subtitle,.stage__body > p,.tags')].map(x => x.getBoundingClientRect().top), colors: { fg: getComputedStyle(c.querySelector('.stage__label')).color } };
  });
  const oldT = Math.min(30, Math.max(24, W * 0.022)); ok(d.title >= oldT * 1.25 && d.title > d.sum * 1.4, `${tag} title ${d.title.toFixed(1)}px (was ${oldT.toFixed(1)}px): the hero of the card, weight ${d.titleW}`);
  ok(d.num > d.title && +d.numW === 700 && +d.titleW === 700, `${tag} numeral ${d.num.toFixed(1)}px is larger than the title and both are Oswald Bold (weight ${d.numW} and ${d.titleW})`);
  ok(d.sum >= 19 && d.sum <= 22.5 && d.desc === (W >= 768 ? 18 : 16) && d.sumLH >= 1.45 && Math.abs(d.descLH - 1.6) < 0.01, `${tag} summary ${d.sum.toFixed(1)}px and description ${d.desc.toFixed(1)}px, line heights ${d.sumLH.toFixed(2)} and ${d.descLH.toFixed(2)}`);
  ok(d.tags >= (W >= 768 ? 14 : 13) && d.tagsLH >= 1.8 && d.sepMargin >= 0.7, `${tag} tag list ${d.tags.toFixed(1)}px (was 14px), line height ${d.tagsLH.toFixed(2)}, separators with ${d.sepMargin.toFixed(2)}em either side`);
  const exp = W >= 1076 ? [56, 56] : W >= 768 ? [38, 57] : [24, 28];
  ok(d.pad.every(v => v >= exp[0] - 1 && v <= exp[1] + 1) && d.pad.every(v => v === d.pad[0]), `${tag} inner padding ${d.pad[0]}px on all sides (asked: ${W >= 768 ? '40 to 56' : '24 to 28'})`);
  if (W >= 900) {
    ok(d.n.left - d.card.left < 80 && d.head.left === d.n.left && d.body.left > d.head.right + 60 && d.body.top < d.head.top && d.head.top > d.n.bottom, `${tag} two columns: numeral and title block left, description and tags right with a ${Math.round(d.body.left - d.head.right)}px gap`);
    ok(near(d.head.bottom, d.card.bottom - d.pad[0] - 1, 3), `${tag} the spare height is used: the title block sits at the bottom of the left column`);
  } else {
    ok(d.order.every((v, i) => i === 0 || v > d.order[i - 1]) && near(d.n.left, d.body.left, 1) && near(d.n.left, d.head.left, 1), `${tag} one column, order: number, label, title, summary, description, tags`);
  }
  await p.close();
}
{ // card height per band (stacked, tall viewport)
  const p = await open(1440, 1100); const rows = [];
  for (const W of [1920, 1440, 1100, 1024, 900, 899, 800, 768, 767, 700, 600, 599, 540, 500, 499, 450, 420, 419, 400, 380, 379, 360, 320]) { await p.setViewport({ width: W, height: 1100 }); await sleep(40); const i = await info(p); rows.push(W + 'px: ' + (i.pos === 'sticky' ? Math.round(i.H[0]) + 'px' : 'flow')); }
  console.log('INFO card height per width (stacked, 1100px tall): ' + rows.join(' | '));
  await p.close();
}
{ // minimum viewport heights (find the exact threshold)
  const p = await open(1440, 1100); const rows = [];
  for (const W of [1440, 1024, 900, 800, 700, 540, 450, 390, 360, 320]) { let t = null; for (let H = 1000; H >= 420; H -= 4) { await p.setViewport({ width: W, height: H }); const st = await p.evaluate(() => getComputedStyle(document.querySelector('.stage')).position === 'sticky'); if (!st) { t = H + 4; break; } } rows.push(W + 'px: stacks from ' + t + 'px tall'); }
  console.log('INFO stacking threshold: ' + rows.join(' | '));
  await p.close();
}

await b.close();
console.log(R.join('\n'));
const f = R.filter(x => x.startsWith('FAIL')).length;
console.log(`\n${R.length - f} pass, ${f} fail`);
