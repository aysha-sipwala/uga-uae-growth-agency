import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const URL = BASE;
const DIMS = { 'google-partner': [60, 60], 'meta-certified': [300, 40], 'hubspot-platinum': [200, 60], 'clutch-5-rating': [100, 30], 'trustpilot-verified': [144, 36] };
const FINAL = ['9+', '165+', '150+', '50+', '25+'];
const LABELS = ['Google Partner', 'Meta Certified', 'HubSpot Platinum', 'Clutch 5.0 rating', 'Trustpilot verified'];
async function open(W, H, opts = {}) {
  const p = await b.newPage();
  await p.setViewport({ width: W, height: H });
  if (opts.reduce) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  if (opts.nojs) await p.setJavaScriptEnabled(false);
  if (opts.imgs) {
    await p.setRequestInterception(true);
    p.on('request', r => {
      const m = r.url().match(/\/img\/trust\/([a-z0-9-]+)\.svg/);
      if (!m) return r.continue();
      const [w, h] = DIMS[m[1]];
      // plain grey rectangle: a test stand-in for artwork of different shapes, not a logo
      setTimeout(() => r.respond({ status: 200, contentType: 'image/svg+xml', body: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#888888"/></svg>` }), opts.delay || 0);
    });
  }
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

// ---------- MARQUEE ----------
for (const [W, imgs] of [[1440, false], [1440, true], [1024, false], [768, false], [390, false], [390, true], [320, false]]) {
  const T = W + (imgs ? ' images' : ' labels');
  const p = await open(W, 900, { imgs });
  const d = await p.evaluate(() => {
    const m = document.querySelector('.trust__marquee'), t = document.querySelector('.trust__track'), sets = [...document.querySelectorAll('.trust__set')];
    const cs = getComputedStyle(t), mc = getComputedStyle(m);
    const lis = [...document.querySelectorAll('.trust__logo')];
    return { sets: sets.length, hidden: sets.map(s => s.getAttribute('aria-hidden')), real: [...sets[0].children].map(l => l.textContent),
      name: cs.animationName, dur: cs.animationDuration, tf: cs.animationTimingFunction, iter: cs.animationIterationCount, state: cs.animationPlayState,
      trackW: t.getBoundingClientRect().width, setW: sets.map(s => s.getBoundingClientRect().width), mW: m.getBoundingClientRect().width, mH: m.getBoundingClientRect().height,
      liH: [...new Set(lis.map(l => l.getBoundingClientRect().height))], gaps: [...new Set(sets.flatMap(s => [...s.children].slice(1).map((l, i) => Math.round((l.getBoundingClientRect().left - s.children[i].getBoundingClientRect().right) * 10) / 10)))],
      mask: mc.maskImage, bg: mc.backgroundImage, sh: mc.boxShadow, fl: mc.filter, bf: mc.backdropFilter,
      slotW: [...new Set(lis.map(l => Math.round(l.getBoundingClientRect().width * 100) / 100))], alts: sets.map(st => [...st.querySelectorAll('img')].map(i => i.getAttribute('alt'))), missing: lis.filter(l => l.classList.contains('has-logo')).length, tick: [...new Set(lis.map(l => getComputedStyle(l.querySelector('.trust__tick')).display))], chip: (() => { const c = getComputedStyle(lis[0]); return [c.borderTopWidth, c.borderTopColor, c.borderTopLeftRadius, c.paddingLeft, c.paddingRight, c.fontSize, c.fontWeight, c.color, c.display, c.columnGap, c.height, c.boxSizing]; })(), tickSz: (() => { const r = document.querySelector('.trust__tick').getBoundingClientRect(); return [r.width, r.height]; })(), tickGap: (() => { const l = lis[0], t = l.querySelector('.trust__tick').getBoundingClientRect(), x = l.querySelector('.trust__text').getBoundingClientRect(); return x.left - t.right; })(), imgDisp: [...new Set(lis.map(l => getComputedStyle(l.querySelector('img')).display))], txtDisp: [...new Set(lis.map(l => getComputedStyle(l.querySelector('.trust__text')).display))], tabindex: m.getAttribute('tabindex'), role: m.getAttribute('role'), label: m.getAttribute('aria-labelledby'), ov: mc.overflow,
      pseudo: [getComputedStyle(m, '::before').content, getComputedStyle(m, '::after').content, getComputedStyle(t, '::before').content, getComputedStyle(t, '::after').content],
      sw: document.documentElement.scrollWidth };
  });
  ok(d.sets === 4 && d.hidden[0] === null && d.hidden.slice(1).every(h => h === 'true'), `@${T} four copies; first readable, other three aria-hidden`, d.hidden);
  ok(JSON.stringify(d.real) === JSON.stringify(LABELS), `@${T} first copy reads the five labels in order`, d.real);
  ok(d.name === 'trust-loop' && d.dur === '40s' && d.tf === 'linear' && d.iter === 'infinite', `@${T} animation ${d.name} ${d.dur} ${d.tf} ${d.iter}`);
  ok(Math.abs(d.trackW - d.setW.reduce((a, c) => a + c, 0)) < 0.5 && d.setW.every(w => Math.abs(w - d.setW[0]) < 0.01), `@${T} four equal copies fill the track (track ${d.trackW.toFixed(2)}, copy ${d.setW[0].toFixed(2)}), so -50% is exact`);
  ok(2 * d.setW[0] >= d.mW + 200, `@${T} half the track (${(2 * d.setW[0]).toFixed(0)}px) is wider than the strip (${d.mW.toFixed(0)}px) with room to spare`);
  ok(d.liH.length === 1 && Math.abs(d.liH[0] - 36) < 0.01 && Math.abs(d.mH - 36) < 0.01, `@${T} item height ${d.liH} and strip height ${d.mH} = 36px`);
  ok(d.gaps.length === 1 && Math.abs(d.gaps[0] - 48) < 0.01, `@${T} one fixed gap`, d.gaps);
  ok(d.mask === 'none' && d.bg === 'none' && d.sh === 'none' && d.fl === 'none' && d.bf === 'none' && d.pseudo.every(c => c === 'none' || c === 'normal') && d.ov === 'hidden', `@${T} flat: no mask, gradient, shadow, filter or blur; hard clip (overflow hidden)`, [d.mask, d.bg, d.sh, d.pseudo.join('|')]);
  ok(d.tabindex === '0' && d.role === 'group' && d.label === 'trust-label', `@${T} strip is a labelled focusable group`);
  ok(d.slotW.length === 1 && d.slotW[0] === 176, `@${T} every chip is exactly 176px wide`, d.slotW);
  ok(JSON.stringify(d.alts[0]) === JSON.stringify(LABELS) && d.alts.slice(1).every(a => a.length === 5 && a.every(x => x === '')), `@${T} copy 1 images have alt = label; copies 2 to 4 have alt=""`, d.alts);
  ok(imgs ? d.missing === 20 && d.imgDisp.join() === 'block' && d.txtDisp.join() === 'none' && d.tick.join() === 'none' : d.missing === 0 && d.imgDisp.join() === 'none' && d.txtDisp.join() === 'block' && d.tick.join() === 'block', `@${T} ${imgs ? 'logo loaded: image shown, icon and label hidden' : 'no files: all 20 chips show icon and label, no image rendered'}`, [d.missing, d.imgDisp, d.txtDisp, d.tick]);
  ok(d.chip[0] !== '0px' && d.chip[2] === '6px' && d.chip[3] === '14px' && d.chip[4] === '14px' && d.chip[5] === '13px' && d.chip[6] === '500' && d.chip[7] === 'rgb(20, 33, 61)' && d.chip[8] === 'flex' && d.chip[9] === '7px' && d.chip[10] === '36px' && d.chip[11] === 'border-box', `@${T} chip: border, 6px radius, 14px side padding, 13px weight 500 navy label, inline-flex (computes to flex as a flex item), 7px gap, 36px high`, d.chip);
  ok(imgs || (d.tickSz[0] === 16 && d.tickSz[1] === 16 && Math.abs(d.tickGap - 7) < 0.1), `@${T} tick icon 16px, 7px from the label`, [d.tickSz, d.tickGap]);
  ok(d.sw <= W, `@${T} no horizontal overflow`, d.sw);
  if (W === 1440 || W === 390) { // loop sampling
    // no gap anywhere in the loop, continuity at the loop point, direction
    const c = await p.evaluate(async () => {
      const m = document.querySelector('.trust__marquee'), t = document.querySelector('.trust__track'); const a = t.getAnimations()[0];
      const sets = [...document.querySelectorAll('.trust__set')];
      const mr = m.getBoundingClientRect(); const res = { cover: [], dir: null, loop: null };
      a.pause();
      let worst = 1e9;
      for (let ms = 0; ms <= 40000; ms += 250) {
        a.currentTime = ms; await new Promise(r => requestAnimationFrame(r));
        const r = t.getBoundingClientRect(); const lis = [...document.querySelectorAll('.trust__logo')].map(l => l.getBoundingClientRect());
        // coverage: the first item right edge past the left clip, and last item right edge past the right clip, plus no hole inside (consecutive items by construction)
        const first = r.left <= mr.left + 0.01, last = r.right >= mr.right - 0.01;
        if (!(first && last)) res.cover.push([ms, r.left - mr.left, r.right - mr.right]);
        worst = Math.min(worst, r.right - mr.right);
      }
      res.worst = worst;
      a.currentTime = 0; await new Promise(r => requestAnimationFrame(r));
      const x0 = sets[0].children[0].getBoundingClientRect().left;
      a.currentTime = 10000; await new Promise(r => requestAnimationFrame(r));
      const x1 = sets[0].children[0].getBoundingClientRect().left;
      res.dir = x1 - x0;
      a.currentTime = 39999; await new Promise(r => requestAnimationFrame(r));
      const endX = sets[2].children[0].getBoundingClientRect().left;
      a.currentTime = 0; await new Promise(r => requestAnimationFrame(r));
      res.loop = [endX, x0, sets[0].children[0].getBoundingClientRect().left];
      res.px = (sets[0].getBoundingClientRect().width * 2) / 40;
      a.play();
      return res;
    });
    ok(c.cover.length === 0, `@${T} track covers the whole strip at 161 sample times across the 40s loop (min spare on the right ${c.worst.toFixed(0)}px)`, c.cover.slice(0, 3));
    ok(c.dir < -50, `@${T} moves right to left (first item moved ${c.dir.toFixed(0)}px in 10s)`);
    ok(Math.abs(c.loop[0] - c.loop[1]) < 0.6, `@${T} loop point: copy 3 at 39.999s sits where copy 1 starts at 0s (${c.loop[0].toFixed(2)} vs ${c.loop[1].toFixed(2)}), so no jump`);
    console.log(`INFO @${T} speed ${c.px.toFixed(0)} px/s`);
  }
  await p.close();
}

// pause on hover and focus
{
  const p = await open(1440, 900);
  await p.evaluate(() => document.querySelector('.trust__marquee').scrollIntoView({ block: 'center' }));
  const st = () => p.evaluate(() => { const t = document.querySelector('.trust__track'); return { s: getComputedStyle(t).animationPlayState, x: new DOMMatrix(getComputedStyle(t).transform).m41 }; });
  const a = await st(); await sleep(500); const a2 = await st();
  ok(a.s === 'running' && a2.x < a.x - 5, 'idle: running and moving', [a, a2]);
  const bx = await p.evaluate(() => { const r = document.querySelector('.trust__marquee').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.mouse.move(bx[0], bx[1]); await sleep(150);
  const h1 = await st(); await sleep(600); const h2 = await st();
  ok(h1.s === 'paused' && h1.x === h2.x, 'hover: paused and does not move for 600ms', [h1, h2]);
  await p.mouse.move(5, 5); await sleep(300);
  const h3 = await st(); await sleep(400); const h4 = await st();
  ok(h3.s === 'running' && h4.x < h3.x, 'pointer leaves: moving again', [h3, h4]);
  // keyboard: tab until the strip is focused
  await p.evaluate(() => { document.querySelector('.trust__title').setAttribute('tabindex', '-1'); document.querySelector('.trust__title').focus(); });
  await p.keyboard.press('Tab'); await sleep(150);
  const foc = await p.evaluate(() => document.activeElement.className);
  const k1 = await st(); await sleep(600); const k2 = await st();
  ok(foc === 'trust__marquee' && k1.s === 'paused' && k1.x === k2.x, 'keyboard focus (Tab from the heading): strip is focused, paused and still', [foc, k1, k2]);
  const ring = await p.evaluate(() => { const cs = getComputedStyle(document.activeElement); return [cs.outlineStyle, cs.outlineWidth, cs.boxShadow]; });
  ok(ring[0] !== 'none' && ring[1] !== '0px', 'focused strip shows the focus ring', ring);
  await p.keyboard.press('Tab'); await sleep(300);
  const k3 = await st(); await sleep(300); const k4 = await st();
  ok(k3.s === 'running' && k4.x < k3.x, 'focus moves on: moving again', [k3, k4]);
  await p.close();
}

// wide screen: never an empty gap, with the narrowest and widest artwork shapes
for (const imgs of [false, true]) {
  const p = await open(2560, 1200, { imgs });
  const r = await p.evaluate(async () => {
    const m = document.querySelector('.trust__marquee'), t = document.querySelector('.trust__track'), a = t.getAnimations()[0]; a.pause();
    const mr = m.getBoundingClientRect(); let bad = 0, worst = 1e9;
    for (let ms = 0; ms <= 40000; ms += 500) { a.currentTime = ms; await new Promise(r => requestAnimationFrame(r)); const r2 = t.getBoundingClientRect(); worst = Math.min(worst, r2.right - mr.right); if (r2.left > mr.left + .01 || r2.right < mr.right - .01) bad++; }
    return { bad, worst, mW: mr.width, half: t.getBoundingClientRect().width / 2 };
  });
  ok(r.bad === 0 && r.half > r.mW, `@2560 ${imgs ? 'with images of 60x60, 300x40, 200x60, 100x30 and 144x36' : 'with text labels'}: the strip is full at every sample (strip ${r.mW.toFixed(0)}px, half-track ${r.half.toFixed(0)}px, spare ${r.worst.toFixed(0)}px)`, r);
  await p.close();
}

// images that decode late (3s delay): nothing moves, CLS 0, loop point intact
{
  const p = await open(1440, 900, { imgs: true, delay: 3000, early: true });
  const snap = () => p.evaluate(() => { const t = document.querySelector('.trust__track'); const lis = [...document.querySelectorAll('.trust__logo')]; return { trackW: t.getBoundingClientRect().width, offs: lis.map(l => l.offsetLeft), h: document.querySelector('.trust__marquee').getBoundingClientRect().height, secH: document.querySelector('.trust').getBoundingClientRect().height, loaded: [...document.querySelectorAll('.trust__logo img')].filter(i => i.complete && i.naturalWidth > 0).length, miss: document.querySelectorAll('.trust__logo.has-logo').length }; });
  await p.evaluate(() => document.fonts.ready); // fonts may still be arriving at DOMContentLoaded; they are not what this checks
  const before = await snap();
  await sleep(4500);
  const after = await snap();
  ok(before.loaded === 0 && after.loaded === 20, `late decode: 0 images at the start, ${after.loaded} of 20 after 4.5s`, [before.loaded, after.loaded]);
  ok(Math.abs(before.trackW - after.trackW) < 0.01 && JSON.stringify(before.offs) === JSON.stringify(after.offs) && before.h === after.h && before.secH === after.secH, `late decode: track width (${before.trackW}), every slot offset, strip height and section height are identical before and after the images arrive`, [before.trackW, after.trackW, before.h, after.h, before.secH, after.secH, before.offs.filter((x, i) => x !== after.offs[i]).length]);
  const lp = await p.evaluate(async () => { const t = document.querySelector('.trust__track'), a = t.getAnimations()[0], sets = [...document.querySelectorAll('.trust__set')]; a.pause(); a.currentTime = 0; await new Promise(r => requestAnimationFrame(r)); const x0 = sets[0].children[0].getBoundingClientRect().left; a.currentTime = 39999; await new Promise(r => requestAnimationFrame(r)); const x1 = sets[2].children[0].getBoundingClientRect().left; return [x0, x1]; });
  ok(Math.abs(lp[0] - lp[1]) < 0.6, `late decode: loop point still lands on copy 3 (${lp[1].toFixed(2)} vs ${lp[0].toFixed(2)})`);
  const cls = await p.evaluate(() => window.__cls);
  ok(cls === 0, `late decode: CLS ${cls}`);
  await p.close();
}

// images: sizing inside the slot, aspect ratio kept, accessible names
{
  const p = await open(1440, 900, { imgs: true });
  const d = await p.evaluate(() => [...document.querySelectorAll('.trust__set:first-child .trust__logo')].map(l => { const i = l.querySelector('img'), r = i.getBoundingClientRect(), sr = l.getBoundingClientRect(), cs = getComputedStyle(i); return { slug: i.getAttribute('src'), w: r.width, h: r.height, nat: i.naturalWidth / i.naturalHeight, ratio: r.width / r.height, inSlot: r.left >= sr.left - 0.01 && r.right <= sr.right + 0.01 && r.top >= sr.top - 0.01 && r.bottom <= sr.bottom + 0.01, fit: cs.objectFit, disp: cs.display, maxH: cs.maxHeight, centered: Math.abs((r.left + r.width / 2) - (sr.left + sr.width / 2)) < 0.6 && Math.abs((r.top + r.height / 2) - (sr.top + sr.height / 2)) < 0.6 }; }));
  ok(d.every(x => x.h <= 24.01 && x.w <= 147.01 && x.inSlot && x.fit === 'contain' && x.disp === 'block' && x.maxH === '24px' && x.centered), 'images: at most 24px high, within the 176px chip, object-fit contain, display block, centred', d.map(x => [Math.round(x.w), Math.round(x.h)]));
  ok(d.every(x => Math.abs(x.ratio - x.nat) / x.nat < 0.01), 'images: aspect ratio kept (not stretched or cropped)', d.map(x => [x.nat.toFixed(2), x.ratio.toFixed(2)]));
  const tree = await p.accessibility.snapshot({ root: await p.$('.trust__marquee') });
  const names = []; (function w(n) { if (n.role === 'image' || n.role === 'img' || n.role === 'StaticText') names.push(n.name); (n.children || []).forEach(w); })(tree);
  ok(JSON.stringify(names) === JSON.stringify(LABELS), 'images: the accessibility tree reads the five alt texts once each, in order (copies 2 to 4 are hidden)', names);
  await p.close();
  const q = await open(1440, 900);
  const tree2 = await q.accessibility.snapshot({ root: await q.$('.trust__marquee') });
  const names2 = []; (function w(n) { if (n.role === 'image' || n.role === 'img' || n.role === 'StaticText') names2.push(n.name); (n.children || []).forEach(w); })(tree2);
  ok(JSON.stringify(names2) === JSON.stringify(LABELS), 'files missing: the tree reads the five text labels once each, no broken-image nodes', names2);
  const fit = await q.evaluate(() => [...document.querySelectorAll('.trust__set:first-child .trust__text')].map(t => { const r = document.createRange(); r.selectNodeContents(t); return [Math.round(r.getBoundingClientRect().width), t.parentElement.clientWidth - 28 - 16 - 7]; }));
  ok(fit.every(([tw, sw]) => tw <= sw), 'no files: every label fits inside its chip next to the 16px tick, without clipping', fit);
  await q.close();
}

// reduced motion: static row
for (const W of [1440, 390]) {
  const p = await open(W, 900, { reduce: true });
  const d = await p.evaluate(() => {
    const m = document.querySelector('.trust__marquee'), t = document.querySelector('.trust__track'), sets = [...document.querySelectorAll('.trust__set')];
    const vis = sets.filter(s => getComputedStyle(s).display !== 'none');
    const lis = [...vis[0].children].map(l => l.getBoundingClientRect());
    const tops = [...new Set(lis.map(r => Math.round(r.top)))];
    return { anim: getComputedStyle(t).animationName, tf: getComputedStyle(t).transform, vis: vis.length, tops: tops.length, ov: getComputedStyle(m).overflow, tab: m.getAttribute('tabindex'),
      right: Math.max(...lis.map(r => r.right)), mR: m.getBoundingClientRect().right, wrap: getComputedStyle(vis[0]).flexWrap, texts: [...vis[0].children].map(l => l.textContent), sw: document.documentElement.scrollWidth,
      bt: [...document.querySelectorAll('.trust__set[aria-hidden]')].map(s => getComputedStyle(s).display) };
  });
  ok(d.anim === 'none' && (d.tf === 'none' || d.tf === 'matrix(1, 0, 0, 1, 0, 0)'), `reduced motion @${W}: no animation, no transform`, [d.anim, d.tf]);
  ok(d.vis === 1 && d.bt.every(x => x === 'none'), `reduced motion @${W}: one copy only`);
  ok(d.wrap === 'wrap' && d.ov === 'visible' && d.right <= d.mR + 0.5 && d.sw <= W, `reduced motion @${W}: wrapped row, nothing clipped, no overflow (${d.tops} row${d.tops > 1 ? 's' : ''})`, d);
  ok(JSON.stringify(d.texts) === JSON.stringify(LABELS), `reduced motion @${W}: all five labels visible`);
  ok(d.tab === null, `reduced motion @${W}: no pointless tab stop`);
  await p.close();
}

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
  const p = await open(1440, 900, { hash: '#cases' }); await sleep(3000);
  const s = await snap(p);
  ok(s.map(x => x.tc).join() === FINAL.join() && s.every(x => !x.hasCount), 'landing below the row (#cases): finals shown, never stuck at 0', s.map(x => x.vis));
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
// strip height over time
{
  const p = await open(1440, 900);
  const hs = []; for (let i = 0; i < 6; i++) { hs.push(await p.evaluate(() => [document.querySelector('.trust__marquee').getBoundingClientRect().height, document.querySelector('.trust').getBoundingClientRect().height])); await sleep(700); }
  ok(new Set(hs.map(x => x.join())).size === 1, 'strip and section height do not change while moving', hs[0]);
  await p.close();
}
// ?dev shows placeholders on every slot
{
  const p = await open(1440, 900, { hash: '?dev' });
  const d = await p.evaluate(() => { const l = [...document.querySelectorAll('.trust__set:first-child .trust__logo')]; return { n: l.length, out: l.map(x => getComputedStyle(x).outlineStyle), lab: l.map(x => getComputedStyle(x, '::after').content), anim: getComputedStyle(document.querySelector('.trust__track')).animationName, hidden: [...document.querySelectorAll('.trust__set[aria-hidden]')].map(s => getComputedStyle(s).display) }; });
  ok(d.n === 5 && d.out.every(o => o === 'dashed') && d.lab.every(c => /placeholder: logo file missing: .+\.svg/.test(c)) && d.anim === 'none' && d.hidden.every(x => x === 'none'), '?dev: each logo slot gets the amber outline and tag, strip becomes a static row', d.lab);
  await p.close();
}
await b.close();
console.log(R.join('\n'));
console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
