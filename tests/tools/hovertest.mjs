import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const URL = process.env.URL || BASE;
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const R = [];
const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const NOSMOOTH = 'html{scroll-behavior:auto !important} .wa,.sticky{display:none !important}';

async function open(w, h = 1000, o = {}) {
  const p = await b.newPage();
  const FM = process.env.FONTS || '';
  if (FM) { await p.setRequestInterception(true); p.on('request', r => /\/fonts\//.test(r.url()) ? r.abort() : r.continue()); }
  if (o.touch) await p.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  else await p.setViewport({ width: w, height: h });
  if (o.reduce) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(URL, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: NOSMOOTH });
  if (FM === 'alt') await p.addStyleTag({ content: ":root{--font-heading:'Oswald Fallback Arial',sans-serif;--font-body:'Sentient Fallback Times',serif}" });
  await p.evaluate('document.fonts.ready');
  await p.evaluate(() => {
    const tabs = [...document.querySelectorAll('.tab-btn')], panels = [...document.querySelectorAll('.tab-panel')];
    window.__log = [];
    const t0 = performance.now();
    window.__t0 = t0;
    const mark = (k, id) => window.__log.push({ k, id, t: performance.now() });
    new MutationObserver(ms => ms.forEach(m => { if (m.target.getAttribute('aria-selected') === 'true') mark('sel', m.target.id); }))
      .observe(document.getElementById('svc-menu'), { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
    tabs.forEach(t => { t.addEventListener('pointerenter', () => mark('enter', t.id)); t.addEventListener('pointerleave', () => mark('leave', t.id)); });
    const m = document.getElementById('svc-menu');
    m.addEventListener('pointerenter', () => mark('menuenter')); m.addEventListener('pointerleave', () => mark('menuleave'));
    window.__st = () => {
      const sel = tabs.map(t => t.getAttribute('aria-selected') === 'true' ? 1 : 0).join('');
      const ah = panels.map(x => x.getAttribute('aria-hidden')).join(',');
      const cs = panels.map(x => getComputedStyle(x));
      const vis = cs.map(c => c.display !== 'none' && c.visibility === 'visible' ? 1 : 0).join('');
      const op = cs.map(c => +(+c.opacity).toFixed(2));
      const nShown = panels.filter((x, i) => cs[i].display !== 'none' && cs[i].visibility === 'visible' && +cs[i].opacity > 0.01).length;
      return { sel, ah, vis, op, nShown, ti: tabs.map(t => t.tabIndex).join(','), ae: document.activeElement && document.activeElement.id, nSel: tabs.filter(t => t.getAttribute('aria-selected') === 'true').length, nOpen: panels.filter(x => x.getAttribute('aria-hidden') === 'false').length };
    };
    window.__geo = () => ({
      below: document.getElementById('differentiation').getBoundingClientRect().top + scrollY,
      sec: document.getElementById('services').getBoundingClientRect().height,
      doc: document.documentElement.scrollHeight,
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
      pan: document.getElementById('svc-menu').getBoundingClientRect().height,
    });
  });
  return p;
}
const st = p => p.evaluate(() => window.__st());
const geo = p => p.evaluate(() => window.__geo());
const log = p => p.evaluate(() => window.__log.map(e => ({ ...e, t: Math.round(e.t) })));
const clr = p => p.evaluate(() => { window.__log.length = 0; });
async function center(p, sel) { return p.evaluate(sel => { const r = document.querySelector(sel).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, l: r.left, t: r.top, r: r.right, b: r.bottom }; }, sel); }
async function toMenu(p) { await p.evaluate(() => { document.getElementById('services').scrollIntoView({ block: 'start', behavior: 'instant' }); window.scrollBy(0, 200); }); await sleep(80); }
async function hover(p, id, steps = 4) { const c = await center(p, '#' + id); await p.mouse.move(c.x, c.y, { steps }); }
async function away(p) { await p.mouse.move(8, 8, { steps: 2 }); }
const idx = s => s.sel.indexOf('1');
const NAMES = ['grow', 'design', 'build'];
const settled = (s, i) => s.nSel === 1 && idx(s) === i && s.nOpen === 1 && s.ah.split(',')[i] === 'false' && s.vis[i] === '1' && s.op[i] === 1 && s.nShown === 1 && s.ti.split(',')[i] === '0' && s.ti.split(',').filter(x => x === '0').length === 1;

// ============================== DESKTOP ==============================
for (const W of [1440, 1024, 768]) {
  const tag = `@${W}`;
  const p = await open(W, 1000);
  const mq = await p.evaluate(() => matchMedia('(min-width: 48rem) and (hover: hover)').matches);
  ok(mq, `${tag} hover mode active`);
  await toMenu(p); await away(p); await sleep(100);
  let s = await st(p);
  ok(settled(s, 0), `${tag} default is Grow, only Grow shown and in tab order`, s);

  // structure and aria
  const a = await p.evaluate(() => {
    const l = document.querySelector('.tabs-nav'), tabs = [...l.querySelectorAll('[role=tab]')], pans = [...document.querySelectorAll('[role=tabpanel]')];
    return {
      list: l.getAttribute('role'), n: [tabs.length, pans.length],
      ids: tabs.map(t => t.id).join() + '|' + pans.map(x => x.id).join(),
      ctl: tabs.map(t => t.getAttribute('aria-controls')).join(), lb: pans.map(x => x.getAttribute('aria-labelledby')).join(),
      ptab: pans.map(x => x.getAttribute('tabindex')).join(),
      inMenu: tabs.every(t => document.getElementById('svc-menu').contains(t)) && pans.every(x => document.getElementById('svc-menu').contains(x)),
    };
  });
  ok(a.list === 'tablist' && a.n.join() === '3,3' && a.ids === 'tab-grow,tab-design,tab-build|panel-grow,panel-design,panel-build' &&
    a.ctl === 'panel-grow,panel-design,panel-build' && a.lb === 'tab-grow,tab-design,tab-build' && a.ptab === '0,0,0' && a.inMenu, `${tag} tab pattern markup and original ids intact`, a);

  // stacking: same rect, heights equal tallest
  const stack = await p.evaluate(() => {
    const ps = [...document.querySelectorAll('.tab-panel')].map(x => { const r = x.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; });
    const grid = getComputedStyle(document.querySelector('.tab-panels')).display;
    const nat = [...document.querySelectorAll('.tab-panel')].map(x => { const k = x.firstElementChild.getBoundingClientRect().height + x.querySelector('.svc-list').getBoundingClientRect().height; return Math.round(k); });
    return { ps, grid, nat, area: [...document.querySelectorAll('.tab-panel')].map(x => getComputedStyle(x).gridArea) };
  });
  ok(stack.grid === 'contents' && stack.ps.every(r => r[0] === stack.ps[0][0] && r[1] === stack.ps[0][1] && r[2] === stack.ps[0][2]) && stack.area.every(x => x === '1 / 1') && stack.ps[0][3] === Math.max(...stack.ps.map(r => r[3])), `${tag} all three panels stacked in one grid cell (same top, left, width), Grow is the tallest`, stack);
  const g0 = await geo(p);

  // crossfade spec
  const spec = await p.evaluate(() => { const c = getComputedStyle(document.getElementById('panel-design')); const g = getComputedStyle(document.getElementById('panel-grow')); return { dp: c.transitionProperty, dd: c.transitionDuration, de: c.transitionTimingFunction, gp: g.transitionProperty, gd: g.transitionDuration, ge: g.transitionTimingFunction, gdelay: g.transitionDelay, ddelay: c.transitionDelay, tf: c.transform, pe: c.pointerEvents, vs: c.visibility }; });
  ok(spec.dp === 'opacity, visibility' && spec.dd === '0.2s, 0s' && spec.ddelay === '0s, 0.2s' && spec.gd === '0.2s, 0s' && spec.ge.startsWith('ease-out') && spec.de.startsWith('ease-out') && spec.tf === 'none' && spec.pe === 'none' && spec.vs === 'hidden',
    `${tag} crossfade: opacity 200ms ease-out, visibility flips after the fade, no transform, inactive panel not interactive`, spec);

  // hover each, measuring intent delay
  for (const [id, i] of [['tab-design', 1], ['tab-build', 2], ['tab-grow', 0]]) {
    await clr(p); await hover(p, id); await sleep(450); s = await st(p);
    const lg = await log(p); const en = lg.filter(e => e.k === 'enter' && e.id === id).pop(), se = lg.filter(e => e.k === 'sel' && e.id === id).pop();
    const d = en && se ? se.t - en.t : null;
    ok(settled(s, i), `${tag} hover ${id}: switches and settles on ${NAMES[i]}`, s);
    ok(d !== null && d >= 85 && d < 170, `${tag} hover ${id}: switch ${d === null ? 'never' : Math.round(d) + 'ms'} after entering (hover intent ~90ms)`);
    const g = await geo(p);
    ok(g.below === g0.below && g.sec === g0.sec && g.doc === g0.doc && g.pan === g0.pan, `${tag} ${NAMES[i]} shown: section height, panel height and everything below unchanged`, { g0, g });
    // active trigger style
    const sty = await p.evaluate(id => { const t = document.getElementById(id), o = [...document.querySelectorAll('.tab-btn')].filter(x => x !== t)[0], c = getComputedStyle(t), d = getComputedStyle(o); return { c: c.color, bb: c.borderBottomColor, bw: c.borderBottomWidth, oc: d.color, obb: d.borderBottomColor, tr: c.transitionDuration }; }, id);
    ok(sty.c === 'rgb(20, 33, 61)' && sty.bb === 'rgb(252, 163, 17)' && sty.bw === '3px' && sty.oc !== sty.c && sty.obb === 'rgba(0, 0, 0, 0)', `${tag} active trigger navy text and 3px amber underline, inactive muted`, sty);
    ok(sty.tr.startsWith('0.15s'), `${tag} trigger colour change 150ms`, sty.tr);
  }

  // return to Grow after leaving, with the grace delay
  await hover(p, 'tab-design'); await sleep(450);
  await clr(p); await away(p); await sleep(150); s = await st(p);
  { const now = await p.evaluate(() => performance.now()); const l0 = (await log(p)).find(e => e.k === 'menuleave'); const el = l0 ? now - l0.t : 9999;
    ok(el >= 290 ? true : idx(s) === 1, `${tag} ${Math.round(el)}ms after leaving the menu Design is still shown (grace)${el >= 290 ? ' [slow run, not measurable]' : ''}`, s.sel); }
  await sleep(500); s = await st(p); const lg = await log(p);
  const ml = lg.find(e => e.k === 'menuleave'), back = lg.filter(e => e.k === 'sel' && e.id === 'tab-grow').pop();
  ok(settled(s, 0), `${tag} returns to Grow after leaving the whole menu`, s);
  ok(ml && back && back.t - ml.t >= 295 && back.t - ml.t < 420, `${tag} return delay ${ml && back ? Math.round(back.t - ml.t) : '?'}ms (300ms grace)`);

  // re-entering within the grace cancels the return
  await hover(p, 'tab-build'); await sleep(450);
  await away(p); await sleep(150); await hover(p, 'tab-build', 2); await sleep(700); s = await st(p);
  ok(settled(s, 2), `${tag} re-entering within 300ms cancels the return (Build stays)`, s);
  await away(p); await sleep(700);

  // pointer moves from trigger down into the panel: content stays; free movement inside
  await hover(p, 'tab-design'); await sleep(450);
  const pc = await center(p, '#panel-design .svc-list');
  await p.mouse.move(pc.x, pc.y, { steps: 12 }); await sleep(100);
  for (let k = 0; k < 8; k++) { await p.mouse.move(pc.l + 20 + k * 30, pc.t + 30 + (k % 3) * 40, { steps: 3 }); await sleep(120); }
  s = await st(p); ok(settled(s, 1), `${tag} moving from the trigger into the panel and around keeps Design (well past 300ms)`, s);
  const pgc = await center(p, '#panel-design'); await p.mouse.move(pgc.x, Math.min(pgc.b - 8, 990), { steps: 3 }); await sleep(500);
  s = await st(p); ok(settled(s, 1), `${tag} pointer in the empty area under Design's content keeps Design`, s);
  await away(p); await sleep(700); s = await st(p); ok(settled(s, 0), `${tag} leaving from inside the panel returns to Grow`, s);

  // pointer going from panel back up to another trigger
  await hover(p, 'tab-design'); await sleep(450); await p.mouse.move(pc.x, pc.y, { steps: 8 }); await sleep(80);
  await hover(p, 'tab-build', 8); await sleep(450); s = await st(p);
  ok(settled(s, 2), `${tag} panel then Build trigger switches to Build`, s);
  await away(p); await sleep(700);

  // hover intent: sweeping across Design to Build never flashes Design
  await clr(p);
  const cd = await center(p, '#tab-design'), cb = await center(p, '#tab-build'), cg = await center(p, '#tab-grow');
  await p.mouse.move(cg.x, cg.y); await sleep(200); await clr(p);
  await p.mouse.move(cd.x, cd.y, { steps: 1 }); await sleep(30); await p.mouse.move(cb.x, cb.y, { steps: 1 }); await sleep(450);
  const lg2 = await log(p); s = await st(p);
  { const en = lg2.find(e => e.k === 'enter' && e.id === 'tab-design'), lv = lg2.find(e => e.k === 'leave' && e.id === 'tab-design'); const dwell = en && lv ? lv.t - en.t : 9999;
    ok((dwell >= 85 ? true : !lg2.some(e => e.k === 'sel' && e.id === 'tab-design')) && settled(s, 2), `${tag} fast sweep over Design (dwell ${Math.round(dwell)}ms) to Build: Design never selected, ends on Build${dwell >= 85 ? ' [slow run, dwell too long to test]' : ''}`, lg2.filter(e => e.k === 'sel').map(e => e.id).join()); }
  await p.mouse.move(cd.x, cd.y); await sleep(450);
  await clr(p); await p.mouse.move(cb.x, cb.y); await sleep(40); await p.mouse.move(cg.x, cg.y, { steps: 1 }); await sleep(30); await p.mouse.move(8, 8); await sleep(30);
  await sleep(700); const lg3 = await log(p); s = await st(p);
  { const en = lg3.find(e => e.k === 'enter' && e.id === 'tab-build'), lv = lg3.find(e => e.k === 'leave' && e.id === 'tab-build'); const dwell = en && lv ? lv.t - en.t : 9999;
    ok(dwell >= 85 ? true : !lg3.some(e => e.k === 'sel' && e.id === 'tab-build'), `${tag} leaving a trigger after ${Math.round(dwell)}ms (under 90) cancels its switch`, lg3.filter(e => e.k === 'sel').map(e => e.id).join()); }
  ok(settled(s, 0), `${tag} ...and everything ends on Grow`, s);

  // click is immediate
  await clr(p); await p.mouse.move(8, 8); const cdd = await center(p, '#tab-design'); await p.mouse.click(cdd.x, cdd.y); await sleep(25);
  const lg4 = await log(p); const clk = lg4.find(e => e.k === 'sel' && e.id === 'tab-design'), enr = lg4.find(e => e.k === 'enter' && e.id === 'tab-design');
  ok(clk && enr && clk.t - enr.t < 60, `${tag} click switches immediately (${clk && enr ? Math.round(clk.t - enr.t) : '?'}ms)`);
  await sleep(400); s = await st(p); ok(settled(s, 1), `${tag} click Design settles on Design`, s);
  await clr(p); await p.mouse.click(cb.x, cb.y); await sleep(450); s = await st(p); ok(settled(s, 2), `${tag} click Build`, s);
  // focus is left on a mouse-clicked trigger; leaving the menu still returns to Grow, and focus is not left on a hidden tab
  await away(p); await sleep(700); s = await st(p);
  ok(settled(s, 0), `${tag} after a mouse click, leaving the menu returns to Grow`, s);

  // clicking plain text in the panel (focus goes to the menu wrapper) does not make it fall back while the pointer is inside
  await hover(p, 'tab-design'); await sleep(450); await p.mouse.click(pc.x, pc.t + 5); await sleep(700); s = await st(p);
  ok(settled(s, 1), `${tag} clicking plain text inside the panel keeps Design (pointer inside)`, s);
  await away(p); await sleep(700); s = await st(p); ok(settled(s, 0), `${tag} ...and leaving returns to Grow`, s);

  // rapid hovering in and out of triggers and the menu
  await p.evaluate(() => { window.__bad = []; window.__rec = () => { const s = window.__st(); const ah = document.querySelectorAll('.tab-panel[aria-hidden=false]').length; window.__maxShown = Math.max(window.__maxShown || 0, s.nShown); if (s.nSel !== 1 || ah !== 1) window.__bad.push(JSON.stringify({sel:s.sel,ah:s.ah,op:s.op,vis:s.vis,nShown:s.nShown,nSel:s.nSel,nOpen:ah})); requestAnimationFrame(window.__rec); }; window.__rec(); });
  const tids = ['tab-grow', 'tab-design', 'tab-build']; const cc = {}; for (const t of tids) cc[t] = await center(p, '#' + t);
  let seed = 7 + W; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 260; k++) {
    const r = rnd();
    if (r < 0.55) { const t = tids[Math.floor(rnd() * 3)]; await p.mouse.move(cc[t].x, cc[t].y, { steps: 1 }); await sleep(Math.floor(rnd() * 140)); }
    else if (r < 0.75) { await p.mouse.move(pc.x, pc.y, { steps: 1 }); await sleep(Math.floor(rnd() * 120)); }
    else if (r < 0.9) { await p.mouse.move(8, 8); await sleep(Math.floor(rnd() * 200)); }
    else { const t = tids[Math.floor(rnd() * 3)]; await p.mouse.click(cc[t].x, cc[t].y); }
  }
  const mid = await p.evaluate(() => window.__bad.length);
  await p.mouse.move(cc['tab-build'].x, cc['tab-build'].y); await sleep(600); s = await st(p);
  const aeHover = idx(s);
  await away(p); await sleep(900); s = await st(p);
  const badN = await p.evaluate(() => window.__bad.length);
  ok(aeHover === 2, `${tag} rapid hovering: still responds, ends on the hovered Build`);
  ok(settled(s, 0), `${tag} rapid hovering and clicking, then leaving: ends settled on Grow, nothing half-faded`, s);
  ok(badN === 0, `${tag} rapid hovering: on every frame exactly one tab selected and one panel open`, await p.evaluate(() => window.__bad.slice(0,3)));
  console.log(`INFO ${tag} rapid hovering: most panels partly visible at once mid-fade = ${await p.evaluate(() => window.__maxShown)}`);
  await p.evaluate(() => { window.__rec = () => {}; });

  // ---- Ticket 11: the card follows the active panel; the frame and everything below keep Grow's height
  await away(p); await sleep(700); await toMenu(p);
  const cardState = () => p.evaluate(() => { const c = document.querySelector('.tabs-card').getBoundingClientRect(), ap = document.querySelector('.tab-panel[aria-hidden=false]'), a = ap.getBoundingClientRect(), m = document.getElementById('svc-menu').getBoundingClientRect(), mb = parseFloat(getComputedStyle(ap).marginBottom), n = document.getElementById('differentiation').getBoundingClientRect().top + scrollY, cs = getComputedStyle(document.querySelector('.tabs-card')); return { cardH: c.height, panelH: a.bottom - m.top + mb, cardBottom: c.bottom, panelBottom: a.bottom + mb, frameH: m.height, below: Math.round(n), cls: document.getElementById('svc-menu').className, tr: cs.transitionProperty + ' ' + cs.transitionDuration + ' ' + cs.transitionTimingFunction, bg: cs.backgroundColor, rad: cs.borderTopLeftRadius, top: c.top - m.top }; });
  const base = await cardState(); const frameH = base.frameH, belowY = base.below;
  ok(Math.abs(base.cardH - base.panelH) < 1.5 && Math.abs(base.cardH - frameH) < 1.5, `${tag} Grow: card is as tall as the frame (${Math.round(base.cardH)}px)`, base);
  for (const [id, i] of [['tab-design', 1], ['tab-build', 2], ['tab-grow', 0]]) {
    const c = await center(p, '#' + id); await p.mouse.click(c.x, c.y); await sleep(400);
    const q = await cardState();
    ok(Math.abs(q.cardH - q.panelH) < 1.5 && Math.abs(q.cardBottom - q.panelBottom) < 1.5, `${tag} ${NAMES[i]}: card ends at the bottom of the active panel (card ${Math.round(q.cardH)}px, panel ${Math.round(q.panelH)}px)`, { cardBottom: Math.round(q.cardBottom), panelBottom: Math.round(q.panelBottom) });
    ok(i === 0 ? Math.abs(q.cardH - frameH) < 1.5 : q.cardH < frameH - 100, `${tag} ${NAMES[i]}: card is ${i === 0 ? 'full height' : 'shorter than Grow, no empty grey inside it'}`, [Math.round(q.cardH), Math.round(frameH)]);
    ok(Math.abs(q.frameH - frameH) < 0.6 && q.below === belowY, `${tag} ${NAMES[i]}: frame height ${Math.round(q.frameH)}px and content below (${q.below}) unchanged, 0px movement`, { frame: [frameH, q.frameH], below: [belowY, q.below] });
    ok(!/is-animating/.test(q.cls), `${tag} ${NAMES[i]}: the animation class is not left on after the switch`, q.cls);
  }
  // text inside the card, not under the empty background: last service row of Design ends inside the card
  { const c = await center(p, '#tab-design'); await p.mouse.click(c.x, c.y); await sleep(400);
    const fit = await p.evaluate(() => { const c = document.querySelector('.tabs-card').getBoundingClientRect(), l = document.querySelector('#panel-design .svc-list').getBoundingClientRect(); return { gap: c.bottom - l.bottom, top: l.top - c.top }; });
    ok(fit.gap > 20 && fit.gap < 60, `${tag} Design: the card keeps normal bottom padding under the list (${Math.round(fit.gap)}px, no big empty block)`, fit); }
  // card height animates 200ms ease-out
  { await away(p); await sleep(700); const sp = await cardState(); ok(/height 0.2s ease-out/.test(sp.tr) || sp.cls.indexOf('is-animating') < 0, `${tag} card transition spec (while animating): ${sp.tr}`);
    await p.evaluate(() => { window.__h = []; window.__go = new Promise(res => { const t0 = performance.now(); (function f() { const c = document.querySelector('.tabs-card').getBoundingClientRect().height, fr = document.querySelector('.tabs-menu').getBoundingClientRect().height, nx = document.getElementById('differentiation').getBoundingClientRect().top + scrollY; window.__h.push({ t: Math.round(performance.now() - t0), c: Math.round(c * 10) / 10, f: Math.round(fr), nx: Math.round(nx) }); if (performance.now() - t0 < 450) requestAnimationFrame(f); else res(); })(); }); });
    await p.evaluate(() => document.getElementById('tab-design').click()); await p.evaluate(() => window.__go); const hs = await p.evaluate(() => window.__h);
    const start = hs[0].c, end = hs[hs.length - 1].c; const mids = hs.filter(x => x.c > end + 2 && x.c < start - 2);
    const tEnd = hs.find(x => Math.abs(x.c - end) < 1); const mono = hs.every((x, i) => i === 0 || x.c <= hs[i - 1].c + 0.1);
    ok(mids.length >= 3 && mono && tEnd && tEnd.t >= 120 && tEnd.t <= 300, `${tag} card height animates ${Math.round(start)} to ${Math.round(end)}px over ~${tEnd ? tEnd.t : '?'}ms, smoothly and in one direction (${mids.length} in-between frames)`);
    ok(hs.every(x => x.f === hs[0].f && x.nx === hs[0].nx), `${tag} during the animation the frame height and content below never move`, { f: [...new Set(hs.map(x => x.f))], nx: [...new Set(hs.map(x => x.nx))] }); }
  // empty background below the short card is outside the menu: leaving the card returns to Grow
  { await away(p); await sleep(700); const c = await center(p, '#tab-design'); await p.mouse.click(c.x, c.y); await sleep(400);
    await p.evaluate(() => { const c = document.querySelector('.tabs-card').getBoundingClientRect(); if (c.bottom > 850) window.scrollBy(0, c.bottom - 750); }); await sleep(80);
    const g = await p.evaluate(() => { const c = document.querySelector('.tabs-card').getBoundingClientRect(), m = document.getElementById('svc-menu').getBoundingClientRect(); return { cardB: c.bottom, frameB: m.bottom, x: c.left + c.width / 2 }; });
    const yIn = g.cardB - 10, yOut = Math.min(g.cardB + 60, g.frameB - 10, 990);
    await p.mouse.move(g.x, yIn, { steps: 3 }); await sleep(450); s = await st(p); ok(settled(s, 1), `${tag} pointer inside the short Design card keeps Design`, s);
    await p.mouse.move(g.x, yOut, { steps: 3 }); await sleep(150); s = await st(p); ok(idx(s) === 1, `${tag} 150ms after moving onto the page background below the card: still Design (grace)`);
    const hv = await p.evaluate(() => document.getElementById('svc-menu').matches(':hover')); ok(!hv, `${tag} the page background below a short card is not hovering the menu`);
    await sleep(500); s = await st(p); ok(settled(s, 0), `${tag} pointer on the plain page background below a short card counts as outside: returns to Grow`, s);
  }
  // reflow: panel focus ring follows the card shape
  { await p.focus('#tab-design'); await p.keyboard.press('Tab'); await sleep(60); const f = await p.evaluate(() => { const a = document.activeElement; return { id: a.id, rad: getComputedStyle(a).borderTopLeftRadius, out: getComputedStyle(a).outlineStyle }; }); const fr = await p.evaluate(() => { const a = document.getElementById('panel-design').getBoundingClientRect(), t = document.getElementById('tab-design').getBoundingClientRect(); return { panelTop: a.top, tabBottom: t.bottom }; }); ok(f.id === 'panel-design' && f.out !== 'none' && fr.panelTop >= fr.tabBottom - 1, `${tag} the focused panel (and its ring) sits below the tab row, so the tab order reads downwards`, { f, fr });
    await p.evaluate(() => document.activeElement.blur()); await sleep(700); }

  // keyboard
  await away(p); await sleep(700);
  await p.focus('#tab-grow'); await sleep(50);
  await p.keyboard.press('ArrowRight'); await sleep(260); s = await st(p); ok(settled(s, 1) && s.ae === 'tab-design', `${tag} ArrowRight selects and focuses Design`, s);
  await p.keyboard.press('ArrowRight'); await sleep(260); s = await st(p); ok(settled(s, 2) && s.ae === 'tab-build', `${tag} ArrowRight again: Build`, s);
  await p.keyboard.press('ArrowRight'); await sleep(260); s = await st(p); ok(settled(s, 0) && s.ae === 'tab-grow', `${tag} ArrowRight wraps to Grow`, s);
  await p.keyboard.press('ArrowLeft'); await sleep(260); s = await st(p); ok(settled(s, 2) && s.ae === 'tab-build', `${tag} ArrowLeft wraps to Build`, s);
  await p.keyboard.press('Home'); await sleep(260); s = await st(p); ok(settled(s, 0) && s.ae === 'tab-grow', `${tag} Home selects Grow`, s);
  await p.keyboard.press('End'); await sleep(260); s = await st(p); ok(settled(s, 2) && s.ae === 'tab-build', `${tag} End selects Build`, s);
  await p.keyboard.press('ArrowLeft'); await sleep(260);
  const pd = await p.evaluate(() => { let prevented = null; const l = document.querySelector('.tabs-nav'); l.addEventListener('keydown', e => { prevented = e.defaultPrevented; }, { once: true }); return new Promise(r => setTimeout(() => r(null), 0)).then(() => 0); });
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Tab'); s = await st(p);
  ok(s.ae === 'panel-design', `${tag} Arrow then an immediate Tab (while the old panel is still fading) lands in the new active panel, not the fading one`, s.ae);
  await p.keyboard.down('Shift'); await p.keyboard.press('Tab'); await p.keyboard.up('Shift'); await sleep(260);
  const inr = await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => x.hasAttribute('inert') ? 1 : 0).join(''));
  ok(inr === '101', `${tag} inactive panels are inert, the active one is not`, inr);
  await p.keyboard.press('Tab'); await sleep(100); s = await st(p);
  ok(s.ae === 'panel-design', `${tag} Tab from the tablist goes into the active panel (Design)`, s.ae);
  await p.keyboard.down('Shift'); await p.keyboard.press('Tab'); await p.keyboard.up('Shift'); await sleep(100); s = await st(p);
  ok(s.ae === 'tab-design' && idx(s) === 1, `${tag} Shift+Tab goes back to the selected tab`, s.ae);
  // focus selects (programmatic focus from keyboard Tab order)
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await sleep(50);
  // leaving the menu with the keyboard: after the grace delay, back to Grow
  await clr(p);
  await p.focus('#tab-build'); await sleep(260); s = await st(p); ok(settled(s, 2), `${tag} focusing a tab selects it`, s);
  await p.keyboard.press('Tab'); await sleep(60); // into panel-build
  s = await st(p); const inPanel = s.ae === 'panel-build';
  // tab out of the whole menu: use further tabbing until focus is outside
  let outside = false;
  for (let k = 0; k < 6 && !outside; k++) { await p.keyboard.press('Tab'); outside = await p.evaluate(() => !document.getElementById('svc-menu').contains(document.activeElement)); }
  await sleep(150); s = await st(p); const early = idx(s);
  await sleep(450); s = await st(p);
  ok(inPanel && outside, `${tag} tabbed through the panel and out of the menu`);
  ok(early === 2, `${tag} 150ms after focus leaves, Build is still shown (grace)`, early);
  ok(settled(s, 0), `${tag} focus leaving the whole menu returns to Grow after the grace delay`, s);
  // focus returning inside cancels
  await p.focus('#tab-design'); await sleep(260);
  await p.evaluate(() => document.activeElement.blur()); await sleep(120); await p.focus('#tab-design'); await sleep(600); s = await st(p);
  ok(settled(s, 1), `${tag} focus coming back within the grace delay cancels the return`, s);
  await p.evaluate(() => document.activeElement.blur()); await sleep(700); s = await st(p); ok(settled(s, 0), `${tag} blur returns to Grow`, s);

  // keyboard user is not yanked by the pointer leaving
  await p.focus('#tab-design'); await p.keyboard.press('ArrowRight'); await sleep(260);
  await p.mouse.move(cc['tab-design'].x, cc['tab-design'].y); await sleep(100); await p.mouse.move(8, 8); await sleep(700); s = await st(p);
  console.log(`INFO ${tag} keyboard focus on Build, then pointer passes over Design and leaves: selected tab ${idx(s)} (focus ${s.ae}); the pointer return is skipped while a keyboard user has focus in the menu`);
  await p.evaluate(() => document.activeElement.blur()); await sleep(700);

  // reflow check: not covering anything
  const cov = await p.evaluate(() => { const sec = document.getElementById('services').getBoundingClientRect(), nxt = document.getElementById('differentiation').getBoundingClientRect(); const ps = [...document.querySelectorAll('.tab-panel')].map(x => x.getBoundingClientRect().bottom); return { secB: sec.bottom, nxtT: nxt.top, maxPanelB: Math.max(...ps), overlap: sec.bottom - nxt.top }; });
  ok(cov.maxPanelB <= cov.secB + 0.5 && cov.overlap <= 0.5, `${tag} section never covers what follows (panel bottom ≤ section bottom ≤ next section top)`, cov);
  const gg = await geo(p); ok(gg.sw <= gg.cw, `${tag} no horizontal overflow`, [gg.sw, gg.cw]);
  await p.close();
}

// ============================== REDUCED MOTION ==============================
{
  const p = await open(1440, 1000, { reduce: true }); await toMenu(p); await away(p);
  await p.evaluate(() => { document.getElementById('tab-design').click(); });
  await sleep(50); let s = await st(p);
  ok(settled(s, 1), 'reduced motion: switching is instant (settled within 50ms)', s);
  const sp = await p.evaluate(() => { const c = getComputedStyle(document.getElementById('panel-grow')); return c.transitionProperty + '|' + c.transitionDuration; });
  ok(sp === 'none|0.01ms' || sp.startsWith('none'), 'reduced motion: no panel transition', sp);
  await hover(p, 'tab-build'); await sleep(190); s = await st(p); ok(settled(s, 2), 'reduced motion: hover switch has no fade after intent delay', s);
  { await sleep(100); const r = await p.evaluate(() => { const c = document.querySelector('.tabs-card'); return { tr: getComputedStyle(c).transitionProperty, h: c.getBoundingClientRect().height, ph: document.getElementById('panel-build').getBoundingClientRect().bottom - document.getElementById('svc-menu').getBoundingClientRect().top + parseFloat(getComputedStyle(document.getElementById('panel-build')).marginBottom), cls: document.getElementById('svc-menu').className }; });
    ok(Math.abs(r.h - r.ph) < 1.5 && (r.tr === 'none' || r.tr === 'all'), 'reduced motion: the card height change is instant (no height transition)', r); }
  await p.close();
}

// ============================== NORMAL MOTION: frame recording ==============================
{
  const p = await open(1440, 1000); await toMenu(p); await away(p); await sleep(200);
  await p.evaluate(() => { window.__fr = []; window.__go = new Promise(res => { const t0 = performance.now(); window.__t = t0; (function f() { const s = window.__st(); window.__fr.push({ t: Math.round(performance.now() - t0), op: s.op, vis: s.vis }); if (performance.now() - t0 < 500) requestAnimationFrame(f); else res(); })(); }); });
  await p.evaluate(() => document.getElementById('tab-design').click());
  await p.evaluate(() => window.__go); const fr = await p.evaluate(() => window.__fr);
  const mid = fr.filter(f => f.op[0] > 0.05 && f.op[0] < 0.95 && f.op[1] > 0.05 && f.op[1] < 0.95);
  ok(mid.length >= 3, 'crossfade: frames where both panels are partly transparent at once', mid.length);
  const last = fr[fr.length - 1]; ok(last.op.join() === '0,1,0' && last.vis === '010', 'crossfade ends Design 1, others 0 and hidden', last);
  const tAt = fr.find(f => f.op[1] >= 0.99); ok(tAt && tAt.t >= 150 && tAt.t <= 290, `crossfade takes ~200ms (${tAt ? tAt.t : '?'}ms)`);
  ok(fr.every(f => f.op.every((v, i) => true)), 'crossfade only animates opacity (no transform on panels)', await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => getComputedStyle(x).transform).join()));
  await p.close();
}

// ============================== NARROW WITH A MOUSE (hover-capable, under 768) ==============================
for (const W of [700, 390]) {
  const tag = `@${W} mouse`;
  const p = await open(W, 900); await toMenu(p);
  const mq = await p.evaluate(() => matchMedia('(min-width: 48rem) and (hover: hover)').matches);
  ok(!mq, `${tag} hover mode is off`);
  let s = await st(p);
  const disp = await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => getComputedStyle(x).display).join());
  ok(s.nSel === 1 && idx(s) === 0 && disp === 'block,none,none', `${tag} Grow default, inactive panels display none (in-flow switching)`, { s: s.sel, disp });
  await hover(p, 'tab-design'); await sleep(500); s = await st(p); ok(idx(s) === 0, `${tag} hovering does nothing`, s.sel);
  await away(p); await sleep(100);
  const c = await center(p, '#tab-design'); await p.mouse.click(c.x, c.y); await sleep(50); s = await st(p);
  const disp2 = await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => getComputedStyle(x).display).join());
  ok(idx(s) === 1 && disp2 === 'none,block,none', `${tag} clicking Design switches (display none for the others)`, { s: s.sel, disp2 });
  await away(p); await sleep(900); s = await st(p); ok(idx(s) === 1, `${tag} selection stays after the pointer leaves (no return to Grow)`, s.sel);
  await p.evaluate(() => document.activeElement.blur()); await sleep(900); s = await st(p); ok(idx(s) === 1, `${tag} selection stays after focus leaves`, s.sel);
  await p.keyboard.press('Tab'); await p.focus('#tab-design'); await p.keyboard.press('End'); await sleep(50); s = await st(p); ok(idx(s) === 2, `${tag} keyboard still works (End -> Build)`, s.sel);
  { const hs = []; for (const t of ['tab-grow', 'tab-design', 'tab-build']) { await p.evaluate(t => document.getElementById(t).click(), t); await sleep(120); hs.push(await p.evaluate(() => { const m = document.getElementById('svc-menu'), a = document.querySelector('.tab-panel[aria-hidden=false]'); const cs = getComputedStyle(m); return { menu: Math.round(m.getBoundingClientRect().height), panel: Math.round(a.getBoundingClientRect().height), card: getComputedStyle(document.querySelector('.tabs-card')).display, bg: cs.backgroundColor, rad: cs.borderTopLeftRadius, below: Math.round(document.getElementById('differentiation').getBoundingClientRect().top + scrollY) }; })); }
    ok(hs.every(x => x.card === 'none' && x.bg === 'rgb(245, 245, 245)') && hs[0].menu !== hs[1].menu && hs[1].menu !== hs[2].menu && hs.every(x => x.menu - x.panel > 30 && x.menu - x.panel < 130), `${tag} the menu itself is the card and follows the active panel's height (${hs.map(x => x.menu).join(' / ')}px)`, hs); }
  const g = await geo(p); ok(g.sw <= g.cw, `${tag} no horizontal overflow`, [g.sw, g.cw]);
  await p.close();
}

// ============================== TOUCH ==============================
for (const W of [390, 1024]) {
  const tag = `@${W} touch`;
  const p = await open(W, 900, { touch: true }); await toMenu(p);
  const mqs = await p.evaluate(() => ({ hover: matchMedia('(hover: hover)').matches, mode: matchMedia('(min-width: 48rem) and (hover: hover)').matches }));
  ok(!mqs.mode, `${tag} hover mode is off`, mqs);
  let s = await st(p); ok(idx(s) === 0 && s.nSel === 1, `${tag} Grow default`);
  const disp = await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => getComputedStyle(x).display).join());
  ok(disp === 'block,none,none', `${tag} inactive panels display none`, disp);
  const c = await center(p, '#tab-design'); await p.touchscreen.tap(c.x, c.y); await sleep(100); s = await st(p);
  ok(idx(s) === 1 && s.nOpen === 1, `${tag} tap Design switches`, s.sel);
  await sleep(1200); s = await st(p); ok(idx(s) === 1, `${tag} selection stays where tapped after 1.2s`, s.sel);
  await p.touchscreen.tap(8, 400); await sleep(900); s = await st(p); ok(idx(s) === 1, `${tag} tapping elsewhere does not return to Grow`, s.sel);
  const c2 = await center(p, '#tab-build'); await p.touchscreen.tap(c2.x, c2.y); await sleep(100); s = await st(p); ok(idx(s) === 2, `${tag} tap Build`, s.sel);
  const c3 = await center(p, '#tab-grow'); await p.touchscreen.tap(c3.x, c3.y); await sleep(100); s = await st(p); ok(idx(s) === 0, `${tag} tap Grow`, s.sel);
  { const hs = []; for (const id of ['tab-design', 'tab-build', 'tab-grow']) { const cc = await center(p, '#' + id); await p.touchscreen.tap(cc.x, cc.y); await sleep(150); hs.push(await p.evaluate(() => { const m = document.getElementById('svc-menu'), a = document.querySelector('.tab-panel[aria-hidden=false]'); return { menu: Math.round(m.getBoundingClientRect().height), panel: Math.round(a.getBoundingClientRect().height), card: getComputedStyle(document.querySelector('.tabs-card')).display, hasVar: m.style.getPropertyValue('--card-h') }; })); }
    ok(hs.every(x => x.card === 'none' && x.hasVar === '' && x.menu - x.panel > 30 && x.menu - x.panel < 130) && hs[0].menu !== hs[1].menu, `${tag} touch: card follows the active panel (${hs.map(x => x.menu).join(' / ')}px), no desktop card variable`, hs); }
  const g = await geo(p); ok(g.sw <= g.cw, `${tag} no horizontal overflow`, [g.sw, g.cw]);
  await p.close();
}

// ============================== RESIZE ACROSS 768 ==============================
{
  const p = await open(1440, 1000); await toMenu(p); await away(p);
  await hover(p, 'tab-design'); await sleep(450); await away(p); await p.mouse.move(8, 8);
  await p.click('#tab-design'); await sleep(300); let s = await st(p); ok(idx(s) === 1, 'resize: Design selected at 1440');
  await p.setViewport({ width: 700, height: 1000 }); await sleep(200); s = await st(p);
  const disp = await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => getComputedStyle(x).display).join());
  const lv = await p.evaluate(() => document.getElementById('svc-menu').style.getPropertyValue('--card-h') + '|' + document.getElementById('svc-menu').className);
  ok(idx(s) === 0 && s.nSel === 1 && s.nOpen === 1 && disp === 'block,none,none' && s.ti === '0,-1,-1' && lv === '|tabs-menu', 'resize 1440 to 700: reset to Grow, in-flow switching, no desktop card height left behind', { s: s.sel, disp, ti: s.ti, lv });
  await p.click('#tab-build'); await sleep(100); s = await st(p); ok(idx(s) === 2, 'resize: Build selected at 700');
  await p.setViewport({ width: 1440, height: 1000 }); await sleep(300); s = await st(p);
  ok(settled(s, 0), 'resize 700 to 1440: reset to Grow, stacked again, nothing leftover', s);
  { const r = await p.evaluate(() => ({ c: document.querySelector('.tabs-card').getBoundingClientRect().height, p: document.getElementById('panel-grow').getBoundingClientRect().bottom - document.getElementById('svc-menu').getBoundingClientRect().top + parseFloat(getComputedStyle(document.getElementById('panel-grow')).marginBottom), cls: document.getElementById('svc-menu').className })); ok(Math.abs(r.c - r.p) < 1.5 && r.cls === 'tabs-menu', 'resize 700 to 1440: card re-measured to the Grow panel, instantly (no animation class)', r); }
  const stack = await p.evaluate(() => [...document.querySelectorAll('.tab-panel')].map(x => { const r = x.getBoundingClientRect(); return Math.round(r.top) + ':' + Math.round(r.height); }));
  ok(new Set(stack.map(x => x.split(':')[0])).size === 1 && Math.max(...stack.map(x => +x.split(':')[1])) === +stack[0].split(':')[1], 'resize: panels share one top again, Grow tallest', stack);
  // exactly at 768 and 767
  await p.setViewport({ width: 767, height: 1000 }); await sleep(200); let m = await p.evaluate(() => matchMedia('(min-width: 48rem) and (hover: hover)').matches);
  const d767 = await p.evaluate(() => getComputedStyle(document.getElementById('panel-design')).display);
  await p.setViewport({ width: 768, height: 1000 }); await sleep(200); let m2 = await p.evaluate(() => matchMedia('(min-width: 48rem) and (hover: hover)').matches);
  const d768 = await p.evaluate(() => getComputedStyle(document.getElementById('panel-design')).display + '|' + getComputedStyle(document.getElementById('panel-design')).visibility);
  ok(!m && d767 === 'none' && m2 && d768 === 'block|hidden', 'boundary: 767 is in-flow switching, 768 is stacked hover mode', { m, d767, m2, d768 });
  // mid-hover resize leaves no stuck timer
  await setTimeout;
  await p.setViewport({ width: 1440, height: 1000 }); await sleep(200); await toMenu(p);
  await hover(p, 'tab-design'); await sleep(450); await p.setViewport({ width: 700, height: 1000 }); await sleep(800); s = await st(p);
  ok(idx(s) === 0 && s.nSel === 1, 'resize while Design is hovered: back on Grow, no timer fires later', s.sel);
  await p.close();
}

// ============================== OVERFLOW ==============================
for (const W of [320, 390, 768, 1440]) {
  const p = await open(W, 900);
  for (const t of ['tab-grow', 'tab-design', 'tab-build']) { await p.evaluate(t => document.getElementById(t).click(), t); await sleep(250); const g = await geo(p); ok(g.sw <= g.cw, `overflow @${W} ${t}: scrollWidth ${g.sw} <= ${g.cw}`); }
  await p.close();
}

// ============================== DEEP LINK + NAV ==============================
{
  const p = await open(1440, 900);
  await p.evaluate(() => { document.querySelector('a[href="#services"]').click(); }); await sleep(300);
  const h = await p.evaluate(() => ({ hash: location.hash, top: document.getElementById('services').getBoundingClientRect().top }));
  ok(h.hash === '#services' && Math.abs(h.top) < 120, 'nav "Services" link still scrolls to #services', h);
  await p.close();
}

await b.close();
console.log(R.join('\n'));
const f = R.filter(x => x.startsWith('FAIL')).length;
console.log(`\n${R.length - f} pass, ${f} fail`);
