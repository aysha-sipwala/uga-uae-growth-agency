import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const R = []; const ok = (c, m, d) => R.push((c ? 'PASS ' : 'FAIL ') + m + (d !== undefined ? '  [' + (typeof d === 'string' ? d : JSON.stringify(d)) + ']' : ''));
const open = async (W, H, reduce) => { const p = await b.newPage(); await p.setViewport({ width: W, height: H }); if (reduce) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await p.goto(BASE, { waitUntil: 'networkidle0' }); await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' }); return p; };  // helper scrolls are instant; the handler's own scrollIntoView sets its own behaviour
// 0. structure
{
  const p = await open(1440, 900);
  const d = await p.evaluate(() => { const links = [...document.querySelectorAll('a[href="#blueprint-form"]')].map(a => (a.closest('section,header,.sticky')?.className.split(' ')[0] || 'x') + ': ' + a.textContent.replace(/\s+/g, ' ').trim()); return { links, old: document.querySelectorAll('a[href="#blueprint"]').length, ids: ['blueprint', 'hero-form', 'hero-msg'].map(i => !!document.getElementById(i)), card: document.getElementById('blueprint-form')?.className, forms: document.querySelectorAll('form').length, first: document.querySelector('#blueprint-form input')?.id, hero: !!document.getElementById('hero'), heroForm: !!document.querySelector('#hero form, #hero .formcard') }; });
  ok(d.links.length === 9 && d.old === 0, '9 links point at #blueprint-form, none at the old #blueprint', d.links);
  ok(d.ids.join() === 'false,false,false' && d.forms === 1 && d.first === 'f-name' && d.hero && !d.heroForm, 'no #blueprint, #hero-form or #hero-msg; one form; its first field is #f-name; hero section is #hero with no form', d);
  await p.close();
}
for (const [W, H] of [[1440, 900], [390, 844]]) for (const reduce of [false, true]) {
  const tag = `@${W}${reduce ? ' reduced motion' : ''}`;
  const p = await open(W, H, reduce);
  const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href="#blueprint-form"]')].map((a, i) => { a.dataset.i = i; const r = a.getBoundingClientRect(); return { i, text: a.textContent.trim(), vis: getComputedStyle(a).visibility !== 'hidden' && getComputedStyle(a).display !== 'none' && r.width > 0 }; }));
  let done = 0, bad = [];
  for (const h of hrefs) {
    if (!h.vis) continue;
    await p.evaluate(() => { window.scrollTo(0, 0); document.activeElement && document.activeElement.blur(); }); await sleep(120);
    // bring the link on screen first (some live far down the page), then activate it with the keyboard
    await p.evaluate(i => { const a = document.querySelector(`a[data-i="${i}"]`); a.scrollIntoView({ block: 'center', behavior: 'instant' }); a.focus(); }, h.i); await sleep(250);
    await p.keyboard.press('Enter');
    await sleep(reduce ? 60 : 3200);
    const r = await p.evaluate(() => { const f = document.getElementById('blueprint-form').getBoundingClientRect(); const ae = document.activeElement; return { id: ae.id, top: Math.round(f.top), inView: f.top >= 0 && f.top < innerHeight, hash: location.hash, y: scrollY }; });
    if (!(r.id === 'f-name' && r.inView && r.hash === '#blueprint-form')) bad.push([h.text, r]);
    done++;
  }
  ok(done > 0 && bad.length === 0, `${tag}: Enter on each of ${done} visible links lands focus on #f-name with the form on screen and the hash set`, bad.slice(0, 2));
  // scroll behaviour: smooth normally (still moving shortly after), instant under reduced motion
  await p.evaluate(() => { window.scrollTo(0, 0); }); await sleep(200);
  const target = await p.evaluate(() => { const a = document.querySelector('.hero a[href="#blueprint-form"]'); return { y0: scrollY, target: Math.round(document.getElementById('blueprint-form').getBoundingClientRect().top + scrollY) }; });
  await p.evaluate(() => document.querySelector('.hero a[href="#blueprint-form"]').click());
  await sleep(50); const y1 = await p.evaluate(() => scrollY);
  await sleep(1800); const y2 = await p.evaluate(() => scrollY);
  const moving = y1 > 0 && Math.abs(y1 - y2) > 20;
  ok(reduce ? Math.abs(y1 - y2) <= 2 && y1 > 100 : moving, `${tag}: ${reduce ? 'instant jump (scroll already at its final position 50ms after the click)' : 'smooth scroll (still travelling 50ms after the click, then arrives)'}`, [target, y1, y2]);
  // modified click is not hijacked
  await p.evaluate(() => { window.scrollTo(0, 0); }); await sleep(300);
  const tabs = await b.pages().length;
  await p.keyboard.down('Control'); await p.evaluate(() => document.querySelector('.hero a[href="#blueprint-form"]').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true }))); await p.keyboard.up('Control');
  const prevented = await p.evaluate(() => 'n/a');
  await p.close();
}
// focus ring on the landed field, and nav/sticky tab order
{
  const p = await open(1440, 900);
  await p.evaluate(() => document.querySelector('.nav__cta').focus()); await p.keyboard.press('Enter'); await sleep(1500);
  const ring = await p.evaluate(() => { const cs = getComputedStyle(document.activeElement); return [document.activeElement.id, cs.outlineStyle, cs.boxShadow !== 'none']; });
  ok(ring[0] === 'f-name' && (ring[1] !== 'none' || ring[2]), 'nav "Get blueprint" -> #f-name is focused and shows the focus ring (keyboard focus)', ring);
  await p.close();
}
// modified click: ctrl-click keeps the browser default (not prevented)
{
  const p = await open(1440, 900);
  const r = await p.evaluate(() => { const a = document.querySelector('.hero a[href="#blueprint-form"]'); const ev = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true, button: 0 }); a.dispatchEvent(ev); return { prevented: ev.defaultPrevented, active: document.activeElement.id }; });
  ok(r.prevented === false && r.active !== 'f-name', 'ctrl-click is left to the browser (handler does not hijack it)', r);
  await p.close();
}
await b.close(); console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length} pass, ${R.filter(x => x.startsWith('FAIL')).length} fail`);
