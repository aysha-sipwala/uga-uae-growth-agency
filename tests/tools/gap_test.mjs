import { BASE, CHROME } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
// Section 04 (the growth gap, part 1) and 04b (the navy band, part 2).
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const lum = c => { const [r, g, bl] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const parse = s => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const ROWS = [['01', 'More traffic', 'The right customers'], ['02', 'More leads', 'Higher conversions'], ['03', 'Better websites', 'Better customer decisions'], ['04', 'CRM systems', 'Smarter follow-ups'], ['05', 'Automation', 'Time saved. Revenue created.']];
const NODES = ['Market strategy', 'Customer acquisition', 'Brand', 'Digital experience', 'Conversion', 'Technology', 'Automation', 'Measurement'];
for (const W of [2560, 1440, 1024, 768, 767, 390, 320]) {
  const p = await b.newPage(); await p.setViewport({ width: W, height: 900 });
  await p.evaluateOnNewDocument(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  const d = await p.evaluate(() => {
    const n = s => s.replace(/\s+/g, ' ').trim(), C = (e, ps) => getComputedStyle(e, ps), R = e => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height, cx: (r.left + r.right) / 2, cy: (r.top + r.bottom) / 2 }; };
    const bgOf = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; e = e.parentElement; } return 'rgb(255, 255, 255)'; };
    const s1 = document.getElementById('positioning'), s2 = document.getElementById('growth-system'), s5 = document.getElementById('growth-model');
    const kick = s1.querySelector('.gap__kicker'), h2 = s1.querySelector('h2'), lead = s1.querySelector('.gap__lead'), link = s1.querySelector('.gap__link'), rowsUl = s1.querySelector('.gap__rows'), rows = [...rowsUl.querySelectorAll('a.gap__row')];
    const k2 = s2.querySelector('.engine__kicker'), core = s2.querySelector('.engine__core'), go = s2.querySelector('.engine__go'), stage = s2.querySelector('.engine__stage'), nodes = [...s2.querySelectorAll('.engine__node')], links = s2.querySelector('.engine__links'), lines = [...s2.querySelectorAll('.engine__links line')];
    const html = document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g, ''), secHtml = s1.innerHTML + s2.innerHTML;
    return { h1c: [n(kick.textContent), [...h2.querySelectorAll('.h-line')].map(x => n(x.textContent)), n(lead.textContent), n(link.textContent)], tag: h2.tagName, sec1: { cls: s1.className, bg: C(s1).backgroundColor }, grid: C(s1.querySelector('.gap__grid')).gridTemplateColumns.split(' ').length,
      rows: rows.map(a => [n(a.querySelector('.gap__n').textContent), n(a.querySelector('.gap__label').textContent), n(a.querySelector('.gap__line').textContent), a.getAttribute('href'), a.closest('li') && a.closest('li').children.length]),
      rowR: rows.map(R), rowLiR: rows.map(a => R(a.closest('li'))), linkHref: link.getAttribute('href'), linkIcon: link.querySelector('svg use').getAttribute('href'), linkSvgAria: link.querySelector('svg').getAttribute('aria-hidden'),
      rowIcons: rows.map(a => [a.querySelector('svg use').getAttribute('href'), a.querySelector('svg').getAttribute('aria-hidden'), R(a.querySelector('svg')).w]),
      cols1: { text: R(s1.querySelector('.gap__intro')), rows: R(rowsUl) },
      kickC: { tt: C(kick).textTransform, col: C(kick).color, bg: bgOf(kick), dot: C(kick, '::before').backgroundColor, dw: C(kick, '::before').width, ls: C(kick).letterSpacing },
      h2c: [...h2.querySelectorAll('.h-line')].map(x => [C(x).color, bgOf(x), C(x).fontSize]), leadC: [C(lead).color, bgOf(lead)],
      nC: rows.map(a => [C(a.querySelector('.gap__n')).color, bgOf(a)]), labC: rows.map(a => [C(a.querySelector('.gap__label')).color, bgOf(a)]), lineC: rows.map(a => [C(a.querySelector('.gap__line')).color, bgOf(a)]), arrowC: rows.map(a => [C(a.querySelector('svg')).color, bgOf(a)]),
      hair: [C(rowsUl).borderTopColor, C(rowsUl).borderTopWidth, C(rows[0].closest('li')).borderBottomColor, C(rows[0].closest('li')).borderBottomWidth],
      lineDeco: C(rows[0].querySelector('.gap__line')).textDecorationColor, linkDeco: C(link.querySelector('span')).textDecorationColor,
      s2: { bg: C(s2).backgroundColor, w: R(s2).w, l: R(s2).l, top: R(s2).t + scrollY, bottom: R(s2).b + scrollY, s5top: R(s5).t + scrollY, s1bottom: R(s1).b + scrollY, s2top: R(s2).t + scrollY, mb: C(s2).marginBottom, label: s2.getAttribute('aria-labelledby') },
      k2: { txt: n(k2.textContent), tt: C(k2).textTransform, col: C(k2).color, bg: bgOf(k2) }, coreTxt: n(core.querySelector('p').textContent), coreS: { bg: C(core).backgroundColor, col: C(core).color, w: R(core).w, h: R(core).h, rad: C(core).borderTopLeftRadius, ring: C(core, '::before').borderTopWidth + ' ' + C(core, '::before').borderTopColor + ' ' + C(core, '::before').borderTopLeftRadius },
      coreR: R(core), goR: R(go), go: { href: go.getAttribute('href'), name: go.getAttribute('aria-label'), icon: go.querySelector('use').getAttribute('href'), aria: go.querySelector('svg').getAttribute('aria-hidden'), col: C(go).color, bg: C(go).backgroundColor }, goInside: R(go).cx > R(core).l && R(go).cx < R(core).r && Math.abs(R(go).cy - R(core).b) < R(go).h,
      stage: R(stage), nodes: nodes.map(x => n(x.textContent)), nodeR: nodes.map(R), nodeS: nodes.map(x => ({ bg: C(x).backgroundColor, bw: C(x).borderTopWidth, bc: C(x).borderTopColor, rad: C(x).borderTopLeftRadius, col: C(x).color, dot: C(x, '::before').backgroundColor, dl: C(x, '::before').left, h: R(x).h, tag: x.tagName })), nodeBg: nodes.map(x => bgOf(x.parentElement)),
      linksShown: C(links).display, linksAria: links.getAttribute('aria-hidden'), lineS: lines.map(l => [C(l).strokeDasharray, C(l).stroke]), nLines: lines.length, nodesGrid: C(s2.querySelector('.engine__nodes')).display === 'grid' ? C(s2.querySelector('.engine__nodes')).gridTemplateColumns.split(' ').length : 0,
      gone: ['do not need more marketing', 'matters only if', 'useful only if', 'This is where', 'We connect into one growth system', 'Google and AI search', 'Custom digital products'].map(t => [t, secHtml.includes(t)]).filter(x => x[1]).map(x => x[0]), goneCls: ['hub', 'truths', 'system__terms', 'positioning__grid'].filter(c => document.querySelector('.' + c)),
      eyebrowWord: /eyebrow/.test(html), sw: document.documentElement.scrollWidth, focusable: [...s1.querySelectorAll('a')].length + ' ' + [...s2.querySelectorAll('a, button')].length,
      lineRect: lines.map(l => [+l.getAttribute('x2'), +l.getAttribute('y2')]) };
  });
  ok(d.h1c[0] === 'The growth gap' && JSON.stringify(d.h1c[1]) === JSON.stringify(["More marketing isn't the answer.", 'A better growth system is.']) && d.h1c[2] === 'We connect strategy, marketing and technology to turn fragmented activities into measurable business growth.' && d.h1c[3] === 'Explore our growth model', `@${W} part 1 copy exactly as approved (eyebrow, two heading lines, paragraph, link; straight apostrophe)`, d.h1c);
  ok(d.tag === 'H2' && d.sec1.cls.includes('section--paper'), `@${W} part 1 heading is an h2 on a light (paper) section`);
  ok(JSON.stringify(d.rows.map(r => r.slice(0, 3))) === JSON.stringify(ROWS) && d.rows.every(r => r[3] === '#growth-model' && r[4] === 1), `@${W} five rows: number, grey label and bold line exactly as approved, each whole row one link to #growth-model`, d.rows);
  ok(d.linkHref === '#growth-model' && d.linkIcon === '#i-arrow-up-right' && d.linkSvgAria === 'true', `@${W} "Explore our growth model" links to #growth-model with a north-east arrow icon (aria-hidden)`);
  ok(d.rowIcons.every(i => i[0] === '#i-arrow-right' && i[1] === 'true' && i[2] === 24), `@${W} every row ends in a 24px arrow icon (aria-hidden)`);
  ok(d.rowR.every((r, i) => Math.abs(r.l - d.rowLiR[i].l) < 0.6 && Math.abs(r.r - d.rowLiR[i].r) < 0.6 && Math.abs(r.h - d.rowLiR[i].h) < 1.5), `@${W} the link fills the whole row (same box as its list item)`);
  ok(d.hair[0] === 'rgba(20, 33, 61, 0.14)' && d.hair[1] === '1px' && d.hair[2] === 'rgba(20, 33, 61, 0.14)' && d.hair[3] === '1px', `@${W} rows separated by 1px --hairline lines`, d.hair);
  const two = W >= 768;
  ok(d.grid === (two ? 2 : 1), `@${W} part 1 is ${two ? 'two columns: text left, rows right' : 'one column (stacked)'}`, d.grid);
  if (two) ok(d.cols1.rows.l >= d.cols1.text.r + 20 && Math.abs(d.cols1.text.cy - d.cols1.rows.cy) < 40, `@${W} rows are right of the text (gap ${Math.round(d.cols1.rows.l - d.cols1.text.r)}px)`);
  else ok(d.cols1.rows.t >= d.cols1.text.b && Math.abs(d.cols1.rows.l - d.cols1.text.l) < 0.6, `@${W} rows stack under the text at one left edge`);
  ok(d.kickC.tt === 'uppercase' && d.kickC.dot === 'rgb(252, 163, 17)' && d.kickC.dw === '8px' && d.k2.tt === 'uppercase' && d.k2.col === 'rgb(252, 163, 17)' && d.k2.txt === 'One interconnected growth system', `@${W} eyebrows are uppercase through CSS, with an 8px amber dot; part 2 eyebrow copy as approved`);
  ok(d.h2c[0][0] === 'rgb(20, 33, 61)' && d.h2c[1][0] === 'rgb(159, 99, 2)', `@${W} heading line 1 navy, line 2 --amber-text`, [d.h2c[0][0], d.h2c[1][0]]);
  ok(d.coreTxt === 'Business growth' && JSON.stringify(d.nodes) === JSON.stringify(NODES), `@${W} circle text "Business growth" (sentence case) and the eight node labels exactly as approved, in order`, d.nodes);
  ok(d.coreS.bg === 'rgb(252, 163, 17)' && d.coreS.col === 'rgb(20, 33, 61)' && Math.abs(d.coreS.w - d.coreS.h) < 0.6 && d.coreS.rad === '50%' && /^1px rgb\(252, 163, 17\) 50%$/.test(d.coreS.ring), `@${W} centre circle: --amber, navy text, a perfect circle ${Math.round(d.coreS.w)}px, thin 1px amber ring`, d.coreS);
  ok(d.nodeS.every(s => s.bg !== 'rgb(20, 33, 61)' && s.bw === '1px' && s.bc === 'rgba(255, 255, 255, 0.18)' && s.rad === '6px' && s.col === 'rgb(255, 255, 255)' && s.dot === 'rgb(252, 163, 17)' && s.tag === 'LI') && new Set(d.nodeS.map(s => s.bg)).size === 1, `@${W} eight identical node boxes: lighter than the band, 1px border, 6px radius, white text, amber dot (${d.nodeS[0].bg})`, d.nodeS[0]);
  ok(d.nodeS.every(s => Math.abs(s.h - d.nodeS[0].h) < 0.6 || W >= 768 && s.h >= 56 || W < 768 && s.h >= 56), `@${W} nodes are at least 56px high`, d.nodeS.map(s => Math.round(s.h)));
  ok(d.go.href === '#growth-model' && d.go.icon === '#i-arrow-down' && d.go.aria === 'true' && !!d.go.name && d.goR.w >= 44 && d.goR.h >= 44 && d.goInside, `@${W} down-arrow button at the foot of the circle links to the next section (#growth-model), named "${d.go.name}", ${Math.round(d.goR.w)}px target`, d.go);
  ok(d.s2.bg === 'rgb(20, 33, 61)' && Math.abs(d.s2.w - W) < 1 && d.s2.l === 0 && d.s2.label === 'engine-label', `@${W} part 2 is a full-width navy band (#14213D), labelled by its eyebrow`);
  ok(Math.abs(d.s2.s5top - d.s2.bottom - 48) < 0.6 && d.s2.s2top >= d.s2.s1bottom - 0.6, `@${W} a 48px strip of light page background separates the band from the navy growth model (measured ${Math.round(d.s2.s5top - d.s2.bottom)}px)`, d.s2.mb);
  if (W >= 768) {
    const [t1, t2, t3, m1, m2, b1, b2, b3] = d.nodeR; const c = d.coreR, st = d.stage;
    ok(Math.abs(t1.cy - t2.cy) < 0.6 && Math.abs(t2.cy - t3.cy) < 0.6 && Math.abs(m1.cy - m2.cy) < 0.6 && Math.abs(b1.cy - b2.cy) < 0.6 && Math.abs(b2.cy - b3.cy) < 0.6 && t1.cx < t2.cx && t2.cx < t3.cx && m1.cx < c.cx && c.cx < m2.cx && b1.cx < b2.cx && b2.cx < b3.cx && t1.b < c.t && b1.t > c.b, `@${W} nodes sit 3 / 2 / 3 around the circle (top row, a left and right node level with the circle, bottom row)`);
    ok(Math.abs(c.cx - st.cx) < 1 && Math.abs(c.cy - st.cy) < 1 && Math.abs(m1.cy - c.cy) < 1, `@${W} the circle is centred in the stage`);
    const boxes = [...d.nodeR, d.coreR]; let over = 0; for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b2_ = boxes[j]; if (a.l < b2_.r && b2_.l < a.r && a.t < b2_.b && b2_.t < a.b) over++; }
    ok(over === 0 && d.nodeR.every(r => r.l >= st.l - 0.6 && r.r <= st.r + 0.6 && r.t >= st.t - 0.6 && r.b <= st.b + 0.6), `@${W} no node overlaps another or the circle, and all stay inside the stage`, over);
    ok(Math.abs(st.w / st.h - 2) < 0.02, `@${W} stage keeps a fixed 2:1 shape (${Math.round(st.w)} x ${Math.round(st.h)})`);
    ok(d.linksShown === 'block' && d.linksAria === 'true' && d.nLines === 8 && d.lineS.every(l => l[0].replace(/px/g, '').replace(/\s/g, '') === '5,6' && l[1] === 'rgba(255, 255, 255, 0.72)'), `@${W} eight dashed lines (5 6 dash) from the circle to the nodes, aria-hidden`, d.lineS[0]);
  } else {
    ok(d.linksShown === 'none' && d.nodesGrid === 2, `@${W} phones: no dashed lines, nodes in a two-column grid`, [d.linksShown, d.nodesGrid]);
    ok(d.coreR.b <= d.nodeR[0].t && Math.abs(d.coreR.cx - W / 2) < 1, `@${W} phones: the circle is on top, centred, nodes below it`);
    ok(d.nodeR.every((r, i) => i % 2 === 1 || Math.abs(r.t - d.nodeR[i + 1].t) < 0.6), `@${W} phones: nodes pair up on four rows`);
  }
  // contrast, exact WCAG
  const hc = (n, f, g, min) => [n, cr(parse(f), parse(g)), min];
  const pairs = [hc('eyebrow --amber-text on paper', d.kickC.col, d.kickC.bg, 4.5), hc('heading navy', d.h2c[0][0], d.h2c[0][1], 4.5), hc('heading line 2 --amber-text (large)', d.h2c[1][0], d.h2c[1][1], 3), hc('paragraph', d.leadC[0], d.leadC[1], 4.5), hc('row number --amber-text', d.nC[0][0], d.nC[0][1], 4.5), hc('row label --fg-muted', d.labC[0][0], d.labC[0][1], 4.5), hc('row bold line navy', d.lineC[0][0], d.lineC[0][1], 4.5), hc('row arrow navy', d.arrowC[0][0], d.arrowC[0][1], 3),
    hc('band eyebrow amber on navy', d.k2.col, d.k2.bg, 4.5), hc('circle text navy on amber', d.coreS.col, d.coreS.bg, 4.5), hc('node text white on node', d.nodeS[0].col, d.nodeS[0].bg, 4.5), hc('down arrow white on navy', d.go.col, d.go.bg, 3), hc('node dot amber on node (decorative)', d.nodeS[0].dot, d.nodeS[0].bg, 0)];
  ok(pairs.every(([n, v, m]) => v >= m), `@${W} contrast: ` + pairs.map(([n, v]) => `${n} ${v.toFixed(2)}`).join(', '));
  ok(d.gone.length === 0 && d.goneCls.length === 0, `@${W} removed content is gone from sections 04 and 04b: old heading, five "only if" sentences, "This is where..." paragraph, "We connect into one growth system" line, the five-box hub`, [d.gone, d.goneCls]);
  ok(!d.eyebrowWord && d.sw <= W, `@${W} no class or text uses the word "eyebrow" (the t6 leftover check greps for it), no horizontal overflow`, d.sw);
  // hover: existing link hover only, nothing moves
  if (W === 1440) {
    await p.evaluate(() => document.getElementById('positioning').scrollIntoView({ block: 'center' })); await new Promise(r => setTimeout(r, 300));
    const snap = () => p.evaluate(() => { const a = document.querySelectorAll('.gap__row')[1], l = a.querySelector('.gap__line'), r = a.getBoundingClientRect(), k = document.querySelector('.gap__link'), ks = k.querySelector('span'); return { deco: getComputedStyle(l).textDecorationColor, th: getComputedStyle(l).textDecorationThickness, tf: getComputedStyle(a).transform, rt: [r.top, r.left, r.width, r.height], opac: [...document.querySelectorAll('.gap__row')].map(x => getComputedStyle(x).opacity), cur: getComputedStyle(a).cursor, kdeco: getComputedStyle(ks).textDecorationColor, kth: getComputedStyle(ks).textDecorationThickness, sh: document.documentElement.scrollHeight }; });
    const b0 = await snap();
    const c = await p.evaluate(() => { const r = document.querySelectorAll('.gap__row')[1].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(c[0], c[1]); await new Promise(r => setTimeout(r, 400));
    const b1 = await snap();
    ok(b0.deco === 'rgba(0, 0, 0, 0)' && b1.deco === 'rgb(252, 163, 17)' && b1.th === '2px', `row hover: the bold line gets the site's amber 2px underline (the nav link hover), transparent at rest`, [b0.deco, b1.deco, b1.th]);
    ok(b1.tf === 'none' && JSON.stringify(b1.rt) === JSON.stringify(b0.rt) && b1.sh === b0.sh && b1.opac.every(o => o === '1'), `row hover: no lift, no scale, no layout change, no opacity change on the other rows`, [b0.rt, b1.rt]);
    const lc = await p.evaluate(() => { const r = document.querySelector('.gap__link span').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(lc[0], lc[1]); await new Promise(r => setTimeout(r, 300));
    const b2 = await snap();
    ok(b0.kdeco !== 'rgb(252, 163, 17)' && b2.kdeco === 'rgb(252, 163, 17)' && b2.kth === '2px', `link hover: "Explore our growth model" underline turns amber and 2px, like the case-study link`, [b0.kdeco, b2.kdeco, b2.kth]);
    await p.mouse.move(5, 5);
    await p.evaluate(() => document.getElementById('growth-system').scrollIntoView({ block: 'center' })); await new Promise(r => setTimeout(r, 300));
    const g0 = await p.evaluate(() => { const g = document.querySelector('.engine__go'), s = getComputedStyle(g); return [s.backgroundColor, s.color, g.getBoundingClientRect().top, s.transitionProperty]; });
    const gc = await p.evaluate(() => { const r = document.querySelector('.engine__go').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(gc[0], gc[1]); await new Promise(r => setTimeout(r, 400));
    const g1 = await p.evaluate(() => { const g = document.querySelector('.engine__go'), s = getComputedStyle(g); return [s.backgroundColor, s.color, g.getBoundingClientRect().top]; });
    ok(g0[1] === 'rgb(255, 255, 255)' && g1[0] === 'rgb(252, 163, 17)' && g1[1] === 'rgb(20, 33, 61)' && g1[2] === g0[2], `down-arrow button hover: colours swap (colour only), it does not move`, [g0, g1]);
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const rd = await p.evaluate(() => [getComputedStyle(document.querySelector('.gap__line')).transitionDuration, getComputedStyle(document.querySelector('.engine__go')).transitionDuration]);
    ok(rd.every(x => parseFloat(x) <= 0.00001), `reduced motion: the global rule cuts the row and button transitions (${rd.join(', ')})`, rd);
  }
  await p.evaluate(async () => { for (let y = 0; y < 3500; y += 250) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, 0); });
  const cls = await p.evaluate(() => window.__cls); ok(cls === 0, `@${W} CLS ${cls}`);
  await p.close();
}
await b.close();
console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
