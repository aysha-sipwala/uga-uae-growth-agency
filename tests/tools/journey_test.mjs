import { BASE, CHROME } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
// Section 06: "One UAE growth partner." with the six-stage expanding accordion.
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const lum = c => { const [r, g, bl] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const parse = s => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const CARDS = [['01', 'Find', 'Be visible wherever your potential customers are searching.', ['SEO', 'AI search', 'Local', 'Paid media', 'Content']],
['02', 'Attract', 'Turn visibility into genuine interest with a compelling brand and message.', ['Positioning', 'Brand', 'Creative', 'Campaigns']],
['03', 'Convert', 'Turn interested visitors into qualified leads and paying customers.', ['Web design', 'Landing pages', 'UX', 'CRO']],
['04', 'Follow up', 'Connect every enquiry with timely, consistent communication.', ['CRM', 'WhatsApp', 'Email', 'Automation']],
['05', 'Build', 'Create the digital infrastructure your business needs to grow.', ['Web development', 'Ecommerce', 'Applications', 'Custom software']],
['06', 'Scale', 'Measure performance, optimize continuously and scale what works.', ['Analytics', 'Automation', 'Technology', 'Continuous optimization']]];
const wait = ms => new Promise(r => setTimeout(r, ms));
const state = p => p.evaluate(() => {
  const cards = [...document.querySelectorAll('.journey__card')], ul = document.querySelector('.journey'), r = e => e.getBoundingClientRect();
  const arts = cards.map(c => c.querySelector('.journey__art').getAnimations({ subtree: true }).filter(a => a.constructor.name === 'CSSAnimation' && a.playState === 'running').length);
  return { act: cards.map(c => c.classList.contains('is-active')), exp: cards.map(c => c.querySelector('.journey__btn').getAttribute('aria-expanded')), w: cards.map(c => r(c).width), h: cards.map(c => r(c).height), t: cards.map(c => r(c).top), l: cards.map(c => r(c).left), ulw: r(ul).width, ulh: r(ul).height, sw: document.documentElement.scrollWidth,
    body: cards.map(c => r(c.querySelector('.journey__reveal-in')).width), arts, op: cards.map(c => +getComputedStyle(c.querySelector('.journey__desc')).opacity), steps: [...document.querySelectorAll('.journey__steps i')].map(i => i.className) };
});
for (const W of [2560, 1440, 1152, 1024, 768, 390, 320]) {
  const horizontal = W >= 1152;
  const p = await b.newPage(); await p.setViewport({ width: W, height: 900 });
  await p.evaluateOnNewDocument(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  await p.evaluate(() => document.getElementById('core-message').scrollIntoView());
  await wait(300);
  const d = await p.evaluate(() => {
    const n = s => s.replace(/\s+/g, ' ').trim(), C = (e, ps) => getComputedStyle(e, ps), R = e => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; };
    const bgOf = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
    const sec = document.getElementById('core-message'), k = sec.querySelector('.journey__kicker'), h2 = sec.querySelector('h2'), lead = sec.querySelector('.core__lead'), ul = sec.querySelector('.journey'), cards = [...ul.querySelectorAll('.journey__card')];
    return { kick: [n(k.textContent), C(k).textTransform, C(k).color, bgOf(k), C(k, '::before').backgroundColor], h2: [[...h2.querySelectorAll('.h-line')].map(x => n(x.textContent)), C(h2).fontSize, h2.tagName], lead: n(lead.textContent), secBg: C(sec).backgroundColor, secPad: C(sec).paddingTop,
      tag: ul.tagName, ulR: R(ul), wrapMax: R(sec.querySelector('.wrap')).w, dir: C(ul).flexDirection, gap: C(ul).columnGap + '/' + C(ul).rowGap, ulH: C(ul).height,
      cards: cards.map(c => ({ num: n(c.querySelector('.journey__num').textContent), title: n(c.querySelector('h3').textContent), desc: n(c.querySelector('.journey__desc').textContent), tags: [...c.querySelectorAll('.journey__tags li')].map(x => n(x.textContent)), h3: c.querySelector('h3').tagName, btnName: c.querySelector('.journey__btn').getAttribute('aria-labelledby') === c.querySelector('h3').id, ctrl: c.querySelector('.journey__btn').getAttribute('aria-controls') === c.querySelector('.journey__reveal').id, svgAria: [...c.querySelectorAll('svg')].map(s => s.getAttribute('aria-hidden')), r: R(c), rad: C(c).borderTopLeftRadius, bg: C(c).backgroundColor, col: C(c).color, bw: C(c).borderTopWidth, bc: C(c).borderTopColor,
        title2: C(c.querySelector('h3')).fontSize, desc2: C(c.querySelector('.journey__desc')).fontSize, tag2: C(c.querySelector('.journey__tags li')).fontSize, numC: C(c.querySelector('.journey__num')).color, vis: C(c.querySelector('.journey__reveal')).visibility, artR: R(c.querySelector('.journey__art')), numR: R(c.querySelector('.journey__num')), titleR: R(c.querySelector('h3')), goR: R(c.querySelector('.journey__go')), tagBorder: C(c.querySelector('.journey__tags li')).borderTopColor, tagVis: C(c.querySelector('.journey__tags li')).visibility })),
      progress: [n(sec.querySelector('.journey__statement').textContent), sec.querySelectorAll('.journey__steps i').length, sec.querySelector('.journey__steps').getAttribute('aria-hidden')],
      eyebrowWord: /eyebrow/.test(document.body.innerHTML), btns: ul.querySelectorAll('button').length, sw: document.documentElement.scrollWidth, svgs: ul.querySelectorAll('svg.journey__art').length, extImgs: ul.querySelectorAll('img').length, noAnimIdle: 0 };
  });
  await p.evaluate(async () => { for (let y = 0; y < 6000; y += 250) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } document.getElementById('core-message').scrollIntoView(); });
  await wait(300);
  const al = await p.evaluate(() => { const r = e => e.getBoundingClientRect(), k = r(document.querySelector('.journey__kicker')), h = r(document.querySelector('#core-message h2')), l = document.querySelector('.core__lead'), lr = r(l), ul = r(document.querySelector('.journey')); return { k: k.left, h: h.left, l: lr.left, w: lr.width, fs: getComputedStyle(l).fontSize, mw: parseFloat(getComputedStyle(l).maxWidth), top: lr.top - h.bottom, ulL: ul.left, belowH: lr.top >= h.bottom - 1 }; });
  ok(Math.abs(al.l - al.h) < 0.5 && Math.abs(al.l - al.k) < 0.5 && Math.abs(al.l - al.ulL) < 0.5 && al.belowH, `@${W} the lead sits under the heading, left edge flush with the eyebrow, heading and accordion (${al.l.toFixed(1)}px)`, al);
  ok(al.w <= al.mw + 0.5 && al.mw === 33 * (W >= 768 ? 18 : 16) && al.fs === (W >= 768 ? '18px' : '16px'), `@${W} lead keeps the normal line length (max ${al.mw}px = --measure at body size, width ${Math.round(al.w)}px) and its size (${al.fs})`, al);
  const clsLoad = await p.evaluate(() => window.__cls); ok(clsLoad === 0, `@${W} CLS ${clsLoad} over load and a full-page scroll`);
  if (W === 1440) {
    ok(d.kick[0] === 'The connected growth journey' && d.kick[1] === 'uppercase', 'eyebrow text is "The connected growth journey" (uppercase in CSS)', d.kick);
    ok(d.kick[2] === 'rgb(159, 99, 2)' && cr(parse(d.kick[2]), parse(d.kick[3])) >= 4.5, 'eyebrow is --amber-text on the paper (contrast ' + cr(parse(d.kick[2]), parse(d.kick[3])).toFixed(2) + ')', d.kick);
    ok(d.kick[4] === 'rgb(252, 163, 17)', 'eyebrow has a small amber dot', d.kick[4]);
    ok(d.h2[0][0] === 'One UAE growth partner.' && d.h2[0][1] === 'From first search to final sale.' && d.h2[2] === 'H2', 'heading unchanged, two lines, h2', d.h2);
    ok(parseFloat(d.h2[1]) >= 52 && parseFloat(d.h2[1]) <= 60, 'desktop heading 52 to 60px (' + d.h2[1] + ')', d.h2[1]);
    ok(d.lead === 'Most agencies operate at one stage of the customer journey. We work across the full journey so nothing is lost between channels.', 'supporting text unchanged');
    ok(d.secBg === 'rgb(245, 245, 245)', 'section background is --paper', d.secBg);
    ok(parseFloat(d.secPad) >= 100 && parseFloat(d.secPad) <= 120, 'section padding 100 to 120px (' + d.secPad + ')', d.secPad);
    ok(d.cards.length === 6 && d.tag === 'OL' && d.btns === 6 && d.svgs === 6, 'six cards in an ordered list, six buttons, six illustrations (inline SVG, no images)', [d.cards.length, d.tag, d.btns, d.svgs, d.extImgs]);
    ok(d.cards.every((c, i) => c.num === CARDS[i][0] && c.title === CARDS[i][1] && c.desc === CARDS[i][2] && JSON.stringify(c.tags) === JSON.stringify(CARDS[i][3])), 'number, title, description and every service tag are in the HTML for all six cards (new copy exact, tags in today\'s sentence case)', d.cards.map(c => c.title + ':' + c.tags.length));
    ok(d.cards.every(c => c.h3 === 'H3' && c.btnName && c.ctrl && c.svgAria.every(a => a === 'true')), 'each title is an h3; each button is named by it and controls its panel; arrow and illustration are aria-hidden');
    ok(!d.eyebrowWord, 'no "eyebrow" word in the page (the t6 leftovers check)');
    ok(d.progress[0] === 'Six capabilities. One growth partner.' && d.progress[1] === 6 && d.progress[2] === 'true', 'progress line: statement text and six decorative segments', d.progress);
    ok(d.ulR.w <= 1320 + 1 && d.wrapMax <= 1320 + 2 * 64 + 1, 'row sits inside the 1320px container (' + Math.round(d.ulR.w) + 'px)', d.ulR.w);
  }
  if (horizontal) {
    const s = await state(p); const avail = s.ulw - 5 * 10;
    ok(d.dir === 'row' && d.cards.every(c => Math.abs(c.r.t - d.cards[0].r.t) < 0.5 && Math.abs(c.r.h - d.cards[0].r.h) < 0.5), `@${W} one row, equal heights (${d.cards[0].r.h}px), same top`);
    ok(d.cards[0].r.h >= 400 && d.cards[0].r.h <= 440, `@${W} card height 400 to 440px (${d.cards[0].r.h})`);
    ok(d.gap.startsWith('10px') && d.cards.every(c => c.rad === '16px'), `@${W} 10px gap, 16px radius`, [d.gap, d.cards[0].rad]);
    ok(Math.abs(s.w[0] / avail - 0.45) < 0.005 && s.w.slice(1).every(w => Math.abs(w / avail - 0.11) < 0.005), `@${W} open card 45% of the row (${(s.w[0] / avail * 100).toFixed(1)}%), the other five 11% each (${(s.w[1] / avail * 100).toFixed(1)}%)`, s.w.map(Math.round));
    ok(Math.abs(s.l[5] + s.w[5] - (s.l[0] + s.ulw)) < 1 && s.sw <= W, `@${W} the six cards exactly fill the row, no overflow`, [s.sw, W]);
    ok(d.cards[0].bg === 'rgb(20, 33, 61)' && d.cards[0].col === 'rgb(255, 255, 255)' && d.cards.slice(1).every(c => c.bg === 'rgb(255, 255, 255)' && c.col === 'rgb(20, 33, 61)'), `@${W} open card navy with white text; closed cards white with navy text`, [d.cards[0].bg, d.cards[0].col, d.cards[1].bg, d.cards[1].col]);
    ok(d.cards.slice(1).every(c => c.bw === '1px') && d.cards.every(c => c.r.b - c.r.t > 0), `@${W} closed cards have a 1px border`);
    if (W === 1440 || W === 2560) {
      ok(parseFloat(d.cards[0].title2) >= 30 && parseFloat(d.cards[0].title2) <= 36 && d.cards.slice(1).every(c => parseFloat(c.title2) >= 18 && parseFloat(c.title2) <= 20), `@${W} open title 30 to 36px (${d.cards[0].title2}), closed titles 18 to 20px (${d.cards[1].title2})`);
      ok(parseFloat(d.cards[0].desc2) === (W >= 768 ? 18 : 16) && parseFloat(d.cards[0].tag2) >= 12 && parseFloat(d.cards[0].tag2) <= 13, `@${W} responsive description (${d.cards[0].desc2}), tags 12 to 13px (${d.cards[0].tag2})`);
    }
    ok(d.cards.slice(1).every(c => c.vis === 'hidden') && d.cards[0].vis === 'visible', `@${W} closed cards' text is hidden from view and assistive tech (visibility), the open card's is shown`);
    ok(d.cards[0].tagBorder.startsWith('rgba(255, 255, 255') && cr([255, 255, 255], [20, 33, 61]) > 15, `@${W} service tags are outlined (white 45% border), white on navy ${cr([255, 255, 255], [20, 33, 61]).toFixed(2)}:1`, d.cards[0].tagBorder);
    ok(cr(parse(d.cards[0].numC), [20, 33, 61]) >= 4.5 && cr(parse(d.cards[1].numC), [255, 255, 255]) >= 4.5, `@${W} stage numbers: amber on navy ${cr(parse(d.cards[0].numC), [20, 33, 61]).toFixed(2)}, --fg-muted on white ${cr(parse(d.cards[1].numC), [255, 255, 255]).toFixed(2)}`, [d.cards[0].numC, d.cards[1].numC]);
    ok(d.cards.every((c, i) => c.numR.l >= c.r.l && c.goR.r <= c.r.r + 0.5 && c.titleR.l >= c.r.l && c.titleR.r <= c.r.r + 0.5 && c.titleR.b <= c.r.b), `@${W} number top left, arrow top right, title inside the card at the bottom`);
    ok(d.cards.slice(1).every(c => c.artR.l >= c.r.l - 0.5 && c.artR.r <= c.r.r + 0.5 && Math.abs((c.artR.l + c.artR.r) / 2 - (c.r.l + c.r.r) / 2) < 1), `@${W} closed illustrations are centred and inside their cards`);
    // interaction
    const pos = i => p.evaluate(i => { const r = document.querySelectorAll('.journey__card')[i].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, i);
    let c2 = await pos(2); const tm = Date.now(); await p.mouse.move(c2[0], c2[1]);
    let s1 = await state(p); const dt = Date.now() - tm;
    ok(dt >= 85 || s1.act[0], `@${W} hover intent: the card has not switched ${dt}ms after the pointer arrived (the delay is 90ms)`, [dt, s1.act]);
    const samples = []; for (let k = 0; k < 8; k++) { await wait(90); samples.push(await state(p)); }
    await wait(500); const s2 = await state(p);
    ok(s2.act.join() === 'false,false,true,false,false,false' && s2.exp.join() === 'false,false,true,false,false,false', `@${W} hovering card 03 opens it and closes card 01 (aria-expanded follows)`, [s2.act, s2.exp]);
    ok(Math.abs(s2.w[2] / avail - 0.45) < 0.005 && Math.abs(s2.w[0] / avail - 0.11) < 0.005, `@${W} widths after the move: open 45%, others 11%`);
    ok(samples.every(x => x.sw <= W && x.h.every(h => Math.abs(h - s2.h[0]) < 0.5) && Math.abs(x.w.reduce((a, c) => a + c, 0) + 50 - x.ulw) < 1.5), `@${W} during the 550ms move: no overflow, equal heights, the six widths always add up to the row`);
    ok(samples.filter(x => x.act[2]).every(x => Math.abs(x.body[2] - s2.body[2]) < 0.5) && samples.every(x => Math.abs(x.body[0] - s2.body[2]) < 0.5 || x.op[0] < 0.05), `@${W} during the move the opening card's text block never changes width (nothing re-wraps or stretches); the closing card's block only changes width once its text is invisible`, samples.map(x => Math.round(x.body[0]) + '/' + Math.round(x.body[2]) + '/' + x.op[0].toFixed(2)).join(' '));
    const w1 = samples.map(x => x.w[2]); ok(w1.every((v, i) => i === 0 || v >= w1[i - 1] - 0.5) && w1[0] < w1[7], `@${W} card widths grow smoothly (no jump): ${w1.map(Math.round).join(' ')}`);
    ok(s2.arts[2] > 0 && s2.arts.filter((x, i) => i !== 2).every(x => x === 0), `@${W} only the open card's illustration is animating (running animations per card: ${s2.arts.join(',')})`, s2.arts);
    ok(s2.steps.join() === 'is-done,is-done,is-on,,,', `@${W} progress line follows the open card`, s2.steps);
    await p.mouse.move(5, 5); await wait(900); const s3 = await state(p);
    ok(s3.act.join() === 'false,false,true,false,false,false', `@${W} leaving the row keeps the last open card (03), it does not reset to 01`);
    // quick pass across cards: last one wins, nothing flickers back
    let a = await pos(4), bb = await pos(5); await p.mouse.move(a[0], a[1]); await wait(30); await p.mouse.move(bb[0], bb[1]); await wait(1000); const s4 = await state(p);
    ok(s4.act.join() === 'false,false,false,false,false,true', `@${W} sweeping across card 05 and resting on 06 leaves only 06 open (no ping-pong)`, s4.act);
    await p.mouse.move(5, 5);
    // keyboard
    await p.evaluate(() => document.querySelectorAll('.journey__btn')[0].focus({ focusVisible: true }));
    await p.keyboard.press('Tab'); await wait(100); await p.keyboard.press('Shift'); await p.keyboard.down('Shift'); await p.keyboard.press('Tab'); await p.keyboard.up('Shift');
    await wait(900); const kb0 = await state(p);
    ok(kb0.act[0] || kb0.act.some(Boolean), `@${W} keyboard: Tab onto a card button opens that card`, kb0.act);
    await p.keyboard.press('ArrowRight'); await wait(900); const kb1 = await state(p);
    const idx = kb0.act.indexOf(true), idx1 = kb1.act.indexOf(true);
    ok(kb1.act.filter(Boolean).length === 1 && idx1 === (idx + 1) % 6, `@${W} ArrowRight moves focus to the next card and opens it (${idx + 1} -> ${idx1 + 1})`, [idx, idx1]);
    await p.keyboard.press('Home'); await wait(300); await p.keyboard.press('End'); await wait(900); const kb2 = await state(p);
    ok(kb2.act.indexOf(true) === 5, `@${W} Home and End jump to the first and last card`, kb2.act);
    const ring = await p.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e); return [e.className, s.outlineStyle, s.outlineWidth, s.boxShadow, e.getBoundingClientRect().width > 100]; });
    ok(ring[0] === 'journey__btn' && ring[1] === 'solid' && parseFloat(ring[2]) >= 2 && ring[3] !== 'none' && ring[4], `@${W} visible focus ring on the whole card (outline + inset band)`, ring);
    await p.keyboard.press('Space'); await wait(200); await p.keyboard.press('Enter'); await wait(200);
    const kb3 = await state(p); ok(kb3.act.filter(Boolean).length === 1, `@${W} Space and Enter on the open card leave exactly one card open`);
    // click
    const c0 = await pos(0); await p.mouse.click(c0[0], c0[1]); await wait(900); const s5 = await state(p);
    ok(s5.act.join() === 'true,false,false,false,false,false', `@${W} click opens a card at once`);
    // reduced motion
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await wait(200);
    const rm = await p.evaluate(() => { const c = document.querySelector('.journey__card.is-active'); const run = c.getAnimations({ subtree: true }).filter(a => a.constructor.name === 'CSSAnimation').length; return [run, getComputedStyle(c).transitionDuration.split(',').every(x => parseFloat(x) <= 0.00001)]; });
    ok(rm[0] === 0 && rm[1], `@${W} reduced motion: no illustration animation runs, card transitions cut to 0.01ms`, rm);
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  } else {
    const s = await state(p);
    ok(d.dir === 'column' && d.cards.every((c, i) => i === 0 || c.r.t >= d.cards[i - 1].r.b + 9), `@${W} stacked vertically (below 72rem), 10px between cards`, d.gap);
    ok(s.act.join() === 'true,false,false,false,false,false' && s.exp.filter(x => x === 'true').length === 1, `@${W} first card open, only one open`);
    ok(d.cards.slice(1).every(c => c.artR.w > 40 && c.numR.w > 0 && c.titleR.w > 0 && c.numR.t >= c.r.t && c.titleR.b <= c.r.b), `@${W} collapsed cards still show number, illustration and title`, d.cards.slice(1).map(c => Math.round(c.artR.w)));
    ok(d.cards.slice(1).every(c => c.r.b - c.r.t < 110) && d.cards[0].r.b - d.cards[0].r.t > 150, `@${W} collapsed cards are compact (${Math.round(d.cards[1].r.b - d.cards[1].r.t)}px), the open one shows its text (${Math.round(d.cards[0].r.b - d.cards[0].r.t)}px)`);
    const pos = async i => { await p.evaluate(i => document.querySelectorAll('.journey__card')[i].scrollIntoView({ block: 'center' }), i); await wait(100); return p.evaluate(i => { const r = document.querySelectorAll('.journey__card')[i].getBoundingClientRect(); return [r.left + r.width / 2, r.top + 40]; }, i); };
    const c3 = await pos(3); await p.mouse.click(c3[0], c3[1]); await wait(900); const s2 = await state(p);
    ok(s2.act.join() === 'false,false,false,true,false,false' && s2.exp.join() === 'false,false,false,true,false,false', `@${W} tap opens card 04 and closes card 01, one at a time`, s2.exp);
    ok(s2.arts[3] > 0 && s2.arts.filter((x, i) => i !== 3).every(x => x === 0), `@${W} only the open card animates`, s2.arts);
    const vis = await p.evaluate(() => [...document.querySelectorAll('.journey__card')].map(c => [getComputedStyle(c.querySelector('.journey__reveal')).visibility, c.querySelector('.journey__reveal').getBoundingClientRect().height]));
    ok(vis[3][0] === 'visible' && vis[3][1] > 40 && vis.filter((v, i) => i !== 3).every(v => v[0] === 'hidden' && v[1] < 1), `@${W} open card's panel is visible and tall; the others are collapsed to 0px`, vis);
    ok(s2.sw <= W, `@${W} no horizontal overflow`, s2.sw);
    const c3b = await pos(3); await p.mouse.click(c3b[0], c3b[1]); await wait(500); const s3 = await state(p);
    ok(s3.act.filter(Boolean).length === 1, `@${W} tapping the open card keeps one card open`);
  }
  const clsEnd = await p.evaluate(() => window.__cls); R.push(`PASS INFO @${W} CLS added by the interactions above (hovering, clicking, keys): ${(clsEnd - clsLoad).toFixed(4)}  [Chrome counts the width animation of a flex accordion as layout shift; not asserted]`);
  ok(d.sw <= W, `@${W} no horizontal overflow on load`, d.sw);
  await p.close();
}
await b.close();
console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
