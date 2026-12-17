import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const lum = c => { const [r, g, bl] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const parse = s => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const COPY = {
  eyebrow: 'Understanding the UAE market',
  h2: "A growing market doesn't guarantee a growing business.",
  lede: 'As more businesses enter the UAE, competition for visibility, customer trust and sales becomes increasingly demanding.',
  cards: [['More competition', 'More brands fighting for the same attention.'], ['Rising acquisition costs', 'Greater pressure to generate profitable leads.'],
    ['Smarter customers', 'More research and comparison before buying.'], ['Higher expectations', 'Seamless experiences and immediate responses.']],
  label: 'The real challenge',
  text: "Don't just be another business online. Be the business customers choose." };
const ICONS = ['i-megaphone-simple', 'i-trend-up', 'i-users', 'i-lightning'];
const HOVER_W = [1440, 1024];
for (const W of [2560, 1440, 1024, 768, 390, 320]) {
  const p = await b.newPage(); await p.setViewport({ width: W, height: 900 });
  await p.evaluateOnNewDocument(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  const d = await p.evaluate(() => {
    const n = s => s.replace(/\s+/g, ' ').trim();
    const card = document.querySelector('.pain__intro'), cs = getComputedStyle(card), h2 = card.querySelector('h2');
    const rc = card.getBoundingClientRect();
    const sec = document.getElementById('market');
    const q = s => card.querySelector(s), C = e => getComputedStyle(e), R = e => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; };
    const eyebrow = q('.pain__eyebrow'), lede = q('.pain__lede'), grid = q('.pain__cards'), panel = q('.pain__challenge'), label = q('.pain__challenge-label'), ptext = q('.pain__challenge-text');
    const cards = [...card.querySelectorAll('.pain__card')];
    const order = [...card.children].map(e => e.tagName + '.' + e.className);
    const bgOf = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
    const kids = [eyebrow, h2, lede, grid, panel].map(e => e.getBoundingClientRect());
    const ledger = document.querySelector('.pain__list');
    return { copy: { eyebrow: n(eyebrow.textContent), h2: n(h2.textContent), lede: n(lede.textContent), cards: cards.map(c => [n(c.querySelector('h3').textContent), n(c.querySelector('p').textContent)]), label: n(label.textContent), text: n(ptext.textContent) },
      tag: h2.tagName, titleTags: cards.map(c => c.querySelector('h3') && c.querySelector('h3').tagName), order, ledgerFirst: ledger && n(ledger.querySelector('h4').textContent), ledgerCount: ledger && ledger.querySelectorAll(':scope > li').length, question: n(document.querySelector('.pain__question').textContent),
      bg: cs.backgroundColor, bw: cs.borderTopWidth, bc: cs.borderTopColor, rad: cs.borderTopLeftRadius, pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft], sh: cs.boxShadow, bi: cs.backgroundImage, fl: cs.filter,
      card: { l: rc.left, r: rc.right, w: rc.width, h: rc.height }, inCard: kids.every(r => r.left >= rc.left && r.right <= rc.right + 0.5), sw: document.documentElement.scrollWidth, secTop: sec.getBoundingClientRect().top + scrollY, nextIsQ: card.nextElementSibling && card.nextElementSibling.className,
      eb: { tt: C(eyebrow).textTransform, col: C(eyebrow).color, bg: bgOf(eyebrow), ls: C(eyebrow).letterSpacing },
      h2c: { col: C(h2).color, bg: bgOf(h2) }, ledeC: { col: C(lede).color, bg: bgOf(lede) },
      cr: cards.map(R), gr: R(grid), cols: C(grid).gridTemplateColumns.split(' ').length, gap: C(grid).rowGap + '/' + C(grid).columnGap,
      cardS: cards.map(c => { const s = C(c); return { bg: s.backgroundColor, bw: s.borderTopWidth, bc: s.borderTopColor, rad: s.borderTopLeftRadius, sh: s.boxShadow, cur: s.cursor, tab: c.getAttribute('tabindex'), isLink: !!c.closest('a') || !!c.querySelector('a, button, [tabindex]') }; }),
      titleC: cards.map(c => ({ col: C(c.querySelector('h3')).color, bg: bgOf(c.querySelector('h3')), pcol: C(c.querySelector('p')).color, pbg: bgOf(c.querySelector('p')) })),
      icons: cards.map(c => { const sv = c.querySelector('svg.pain__icon'), r = sv.getBoundingClientRect(), t = c.getBoundingClientRect(), h3 = c.querySelector('h3').getBoundingClientRect(); return { aria: sv.getAttribute('aria-hidden'), foc: sv.getAttribute('focusable'), href: sv.querySelector('use').getAttribute('href').slice(1), col: C(sv).color, bg: bgOf(sv), w: r.width, left: r.left - t.left, top: r.top - t.top, aboveTitle: r.bottom <= h3.top, resolves: !!document.getElementById(sv.querySelector('use').getAttribute('href').slice(1)) }; }),
      panel: { bg: C(panel).backgroundColor, col: C(panel).color, labCol: C(label).color, txtCol: C(ptext).color, rad: C(panel).borderTopLeftRadius, tt: C(label).textTransform, labSz: C(label).fontSize, r: R(panel), labelB: label.getBoundingClientRect().bottom, textT: ptext.getBoundingClientRect().top, ptag: ptext.tagName, tr: C(panel).transitionDuration, tf: C(panel).transform },
      hoverRules: (() => { const out = []; const walk = (rules, cond) => { for (const r of rules) { if (r.cssRules && r.conditionText !== undefined) walk(r.cssRules, cond + ' | ' + r.conditionText); else if (r.selectorText && /pain__(card|icon)[^,{]*:hover/.test(r.selectorText)) out.push(cond); } }; for (const ss of document.styleSheets) { try { walk(ss.cssRules, ''); } catch (e) {} } return out; })(),
      transitions: cards.map(c => C(c).transitionProperty + ' ' + C(c).transitionDuration), ledgerBelow: ledger.getBoundingClientRect().top > rc.bottom };
  });
  ok(d.copy.eyebrow === COPY.eyebrow && d.copy.h2 === COPY.h2 && d.copy.lede === COPY.lede, `@${W} eyebrow (sentence case in the HTML), heading and intro text exactly as approved`);
  ok(JSON.stringify(d.copy.cards) === JSON.stringify(COPY.cards), `@${W} the four card titles and descriptors match the approved copy`, d.copy.cards);
  ok(d.copy.label === COPY.label && d.copy.text === COPY.text, `@${W} panel label and statement match the approved copy (straight apostrophes like the rest of the site)`);
  ok(d.tag === 'H2' && d.titleTags.every(t => t === 'H3') && d.titleTags.length === 4, `@${W} the card heading is still an h2; the four card titles are h3`, d.titleTags);
  ok(JSON.stringify(d.order) === JSON.stringify(['P.pain__eyebrow', 'H2.', 'P.pain__lede', 'UL.pain__cards', 'DIV.pain__challenge']), `@${W} DOM order: eyebrow, heading, intro, cards, panel`, d.order);
  ok(d.question === 'Does any of this sound familiar?' && d.ledgerCount === 6 && d.ledgerFirst === "You're spending on Google and Meta, but lead quality is inconsistent." && d.nextIsQ === 'pain__question' && d.ledgerBelow, `@${W} the ledger below the card is unchanged (question, six items, first item)`);
  ok(d.eb.tt === 'uppercase' && d.eb.ls !== 'normal' && d.panel.tt === 'uppercase', `@${W} eyebrow and panel label are uppercase through CSS (tracking ${d.eb.ls})`, [d.eb.tt, d.panel.tt]);
  // layout
  const cols = W >= 768 ? 2 : 1;
  ok(d.cols === cols, `@${W} cards grid has ${cols} column${cols > 1 ? 's' : ''} (2 x 2 from 768, one column below)`, d.cols);
  const [c1, c2, c3, c4] = d.cr;
  if (cols === 2) {
    ok(Math.abs(c1.t - c2.t) < 0.6 && Math.abs(c3.t - c4.t) < 0.6 && c3.t >= c1.b && c2.l > c1.r && Math.abs(c1.l - c3.l) < 0.6 && Math.abs(c1.w - c2.w) < 0.6, `@${W} 2 x 2: cards 1+2 on one row, 3+4 below, equal widths (${Math.round(c1.w)}px)`, d.cr.map(r => [Math.round(r.l), Math.round(r.t)]));
  } else {
    ok(d.cr.every((r, i) => i === 0 || (r.t >= d.cr[i - 1].b && Math.abs(r.l - d.cr[0].l) < 0.6 && Math.abs(r.w - d.cr[0].w) < 0.6)), `@${W} one column: four cards stacked at one left edge, equal width (${Math.round(c1.w)}px)`);
  }
  ok(Math.abs(d.panel.r.l - d.gr.l) < 0.6 && Math.abs(d.panel.r.w - d.gr.w) < 0.6 && d.panel.r.t >= c4.b, `@${W} amber panel is full width of the grid, below the cards (${Math.round(d.panel.r.w)}px)`, [d.panel.r.l, d.gr.l, d.panel.r.w, d.gr.w]);
  const exp = W >= 768 ? '24px' : '16px';
  ok(d.bg === 'rgb(245, 245, 245)' && d.bw === '1px' && d.bc === 'rgba(20, 33, 61, 0.14)' && d.rad === exp && d.sh === 'none' && d.bi === 'none' && d.fl === 'none', `@${W} outer card uses the existing tokens: paper fill, 1px --hairline, ${exp} radius, no shadow or gradient`, [d.bg, d.bw, d.bc, d.rad]);
  const stepPad = Math.min(Math.max(24, W * 0.052), 56);
  ok(d.pad.every(x => Math.abs(parseFloat(x) - stepPad) < 0.6), `@${W} padding = --step-pad (${stepPad.toFixed(1)}px)`, d.pad);
  ok(d.inCard && d.card.l >= 19.9 && d.sw <= W, `@${W} everything inside the card, no horizontal overflow (card ${Math.round(d.card.w)}px wide at x ${Math.round(d.card.l)})`, d.sw);
  const fill = Math.min(1320, W - 2 * Math.min(64, Math.max(20, W * 0.05)));
  const mx = W > 1024 ? null : W >= 896 ? 896 : null;
  if (W > 1024) ok(Math.abs(d.card.w - fill) < 0.6, `@${W} card fills the container (${Math.round(fill)}px), no 56rem cap`, d.card.w);
  else ok(mx ? Math.abs(d.card.w - mx) < 0.6 : d.card.w <= W, `@${W} card ${mx ? 'is capped at 56rem (896px)' : 'fills the content width'}`, d.card.w);
  // small cards
  ok(d.cardS.every(s => s.bg === 'rgb(255, 255, 255)' && s.bw === '1px' && s.bc === 'rgba(20, 33, 61, 0.14)' && s.rad === '6px' && s.sh === 'rgba(20, 33, 61, 0.06) 0px 1px 2px 0px, rgba(20, 33, 61, 0.08) 0px 8px 20px 0px'), `@${W} small cards: white, 1px --hairline, 6px (--radius-ui), --shadow-card at rest`, d.cardS[0]);
  ok(d.cardS.every(s => s.cur === 'auto' && s.tab === null && !s.isLink), `@${W} cards are not links: no tabindex, no link or button inside, cursor stays auto`, d.cardS.map(s => s.cur));
  ok(d.icons.every((i, k) => i.aria === 'true' && i.foc === 'false' && i.href === ICONS[k] && i.resolves && i.aboveTitle && Math.abs(i.left - (1 + 24)) < 1 && i.w === 24), `@${W} four icons (megaphone, trend-up, users, lightning): aria-hidden, resolve in the sprite, 24px, top left above the title`, d.icons.map(i => i.href));
  ok(d.panel.bg === 'rgb(252, 163, 17)' && d.panel.col === 'rgb(20, 33, 61)' && d.panel.rad === '6px' && d.panel.ptag === 'P' && d.panel.labelB <= d.panel.textT, `@${W} amber panel: --amber background, navy text, 6px radius, label above the statement`, [d.panel.bg, d.panel.col]);
  ok(d.panel.tf === 'none' && d.panel.tr === '0s', `@${W} nothing animates on the amber panel (no transform, no transition)`, [d.panel.tf, d.panel.tr]);
  ok(d.hoverRules.length >= 2 && d.hoverRules.every(c => /hover: hover/.test(c) && /pointer: fine/.test(c)), `@${W} every card hover rule sits inside (hover: hover) and (pointer: fine), so touch gets none`, d.hoverRules);
  ok(d.transitions.every(t => /^transform, box-shadow, border-color 0\.15s(, 0\.15s){2}$/.test(t)), `@${W} only transform, box-shadow and border-color transition (150ms, no layout property)`, d.transitions[0]);
  // contrast, exact WCAG
  const pairs = [['eyebrow --amber-text on paper', d.eb.col, d.eb.bg, 4.5], ['heading navy on paper', d.h2c.col, d.h2c.bg, 4.5], ['intro on paper', d.ledeC.col, d.ledeC.bg, 4.5],
    ['icon --amber-text on white', d.icons[0].col, d.icons[0].bg, 3], ['icon --amber-text on white (4.5 anyway)', d.icons[0].col, d.icons[0].bg, 4.5],
    ['card title on white', d.titleC[0].col, d.titleC[0].bg, 4.5], ['card descriptor on white', d.titleC[0].pcol, d.titleC[0].pbg, 4.5],
    ['panel label navy on amber', d.panel.labCol, d.panel.bg, 4.5], ['panel statement navy on amber', d.panel.txtCol, d.panel.bg, 4.5]];
  const crs = pairs.map(([n, f, g, min]) => [n, cr(parse(f), parse(g)), min]);
  ok(crs.every(([n, v, min]) => v >= min), `@${W} contrast: ` + crs.map(([n, v]) => `${n} ${v.toFixed(2)}`).join(', '));
  ok(true, `INFO @${W} card ${Math.round(d.card.h)}px tall; small cards ${Math.round(c1.w)} x ${Math.round(c1.h)}px; gap ${d.gap}`);
  // hover (fine pointer, motion allowed) and reduced motion
  if (HOVER_W.includes(W)) {
    await p.evaluate(() => document.querySelector('.pain__cards').scrollIntoView({ block: 'center' }));
    await new Promise(r => setTimeout(r, 300));
    const snap = () => p.evaluate(() => [...document.querySelectorAll('.pain__card')].map(c => { const s = getComputedStyle(c), i = getComputedStyle(c.querySelector('svg.pain__icon')), r = c.getBoundingClientRect(); return { tf: s.transform, sh: s.boxShadow, bc: s.borderTopColor, op: s.opacity, itf: i.transform, iop: i.opacity, top: r.top, h: r.height, w: r.width, left: r.left }; }));
    const lay = () => p.evaluate(() => ({ sh: document.documentElement.scrollHeight, g: document.querySelector('.pain__cards').getBoundingClientRect().height, pt: document.querySelector('.pain__challenge').getBoundingClientRect().top + scrollY, q: document.querySelector('.pain__question').getBoundingClientRect().top + scrollY }));
    const before = await snap(), lb = await lay();
    const r0 = await p.evaluate(() => { const r = document.querySelectorAll('.pain__card')[1].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(r0[0], r0[1]); await new Promise(r => setTimeout(r, 450));
    const after = await snap(), la = await lay();
    const ty = m => m === 'none' ? 0 : +m.match(/matrix\(([^)]+)\)/)[1].split(',')[5];
    ok(Math.abs(ty(after[1].tf) + 4) < 0.05 && before[1].tf === 'none', `@${W} hovered card lifts 4px (translateY ${ty(after[1].tf)}; rest: none)`, [before[1].tf, after[1].tf]);
    ok(after[1].sh === 'rgba(20, 33, 61, 0.08) 0px 2px 4px 0px, rgba(20, 33, 61, 0.18) 0px 16px 36px 0px' && after[1].bc === 'rgba(20, 33, 61, 0.55)' && before[1].bc === 'rgba(20, 33, 61, 0.14)', `@${W} hovered card: --shadow-card to --shadow-card-lift, border --hairline to --hairline-strong`, [after[1].sh, before[1].bc + ' > ' + after[1].bc]);
    ok(before[1].itf === 'none' && after[1].itf !== 'none', `@${W} the hovered card's icon makes one small move (trend-up: ${after[1].itf})`, after[1].itf);
    const others = [0, 2, 3];
    ok(others.every(i => JSON.stringify(after[i]) === JSON.stringify(before[i])) && after.every(a => a.op === '1' && a.iop === '1'), `@${W} the other three cards do not change at all (no dimming, no opacity, no lift, same shadow and border)`);
    ok(JSON.stringify(la) === JSON.stringify(lb) && after.every((a, i) => a.h === before[i].h && a.w === before[i].w && a.left === before[i].left), `@${W} hover causes no layout change (page height, grid height, panel and ledger positions, card sizes identical)`, [lb, la]);
    // each icon move, hovering each card
    const moves = [];
    for (let k = 0; k < 4; k++) {
      const c = await p.evaluate(k => { const r = document.querySelectorAll('.pain__card')[k].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, k);
      await p.mouse.move(c[0], c[1]); await new Promise(r => setTimeout(r, 450));
      moves.push((await snap())[k].itf);
    }
    ok(moves.every(m => m !== 'none'), `@${W} every card's icon moves on hover (megaphone, trend-up, users, lightning)`, moves);
    // off the cards: all rest
    await p.mouse.move(5, 5); await new Promise(r => setTimeout(r, 450));
    const rest = await snap();
    ok(rest.every(a => a.tf === 'none' && a.itf === 'none' && a.bc === 'rgba(20, 33, 61, 0.14)'), `@${W} mouse leaves: every card is back at rest`);
    // reduced motion
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await p.mouse.move(r0[0], r0[1]); await new Promise(r => setTimeout(r, 300));
    const red = await p.evaluate(() => { const c = document.querySelectorAll('.pain__card')[1], s = getComputedStyle(c), i = getComputedStyle(c.querySelector('svg.pain__icon')); return { tf: s.transform, itf: i.transform, td: s.transitionDuration, itd: i.transitionDuration, sh: s.boxShadow }; });
    ok(red.tf === 'none' && red.itf === 'none', `@${W} reduced motion: no lift and no icon move on hover`, [red.tf, red.itf]);
    ok(/^0\.01ms|^1e-05s$/.test(red.td) || parseFloat(red.td) <= 0.00001, `@${W} reduced motion: the global rule cuts the card transition to ${red.td} (icon ${red.itd})`, [red.td, red.itd]);
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await p.mouse.move(5, 5);
  }
  await p.evaluate(async () => { for (let y = 0; y < 3000; y += 250) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, 0); });
  const cls = await p.evaluate(() => window.__cls); ok(cls === 0, `@${W} CLS ${cls}`);
  await p.close();
}
await b.close();
console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
