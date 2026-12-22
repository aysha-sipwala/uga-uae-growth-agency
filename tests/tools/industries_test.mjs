// Original row headings and ordered service lists from master 0127c4e.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME } from './lib/env.mjs';

const expected = [
  ["Real estate", "Property lead generation, project websites, real estate SEO, Google Ads, CRM, portals"],
  ["Hospitality & tourism", "Direct bookings, guest acquisition, websites, mobile experiences, performance campaigns"],
  ["Professional services", "Qualified B2B leads, authority, SEO, websites, lead nurturing"],
  ["Healthcare", "Search visibility, trust, patient acquisition, digital experiences"],
  ["Ecommerce & retail", "Acquisition, conversion, ecommerce development, retention, automation"],
  ["Technology & SaaS", "Product strategy, UX/UI, development, acquisition, automation"],
  ["Home & local services", "Local SEO, Google Ads, lead generation, Google Maps, websites, call and WhatsApp conversion"]
];
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const strip = '.ind__index button';
const copy = page => page.$$eval('.ind__slide', rows =>
  rows.map(el => [el.querySelector('h3').textContent, el.querySelector('p').textContent]));
const settled = async (p, index) => {
  await p.waitForFunction(i => {
    const root = document.querySelector('.ind__show');
    const slide = root.querySelectorAll('article')[i], img = root.querySelector('.ind__photos img');
    return slide.classList.contains('is-current') && img?.naturalWidth &&
      img.src.includes('/' + slide.dataset.photo + (innerWidth < 768 ? '-800' : '') + '.webp') &&
      root.querySelectorAll('img').length === 1 && !root.getAnimations({ subtree: true }).length;
  }, { timeout: 12000 }, index);
};
try {
  const p = await browser.newPage();
  const errors = [], requests = [];
  p.on('pageerror', err => errors.push(err.message));
  p.on('request', r => { if (r.url().includes('/images/industries/')) requests.push(r.url()); });
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  assert.equal(requests.length, 0);
  assert.deepEqual(await copy(p), expected);
  await p.$eval('.ind__show', el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await settled(p, 0);
  assert.equal(requests.length, 1);
  assert.equal(await p.$('.ind__controls, .ind__track, .ind__count, .ind__index svg'), null);
  assert.deepEqual(await p.$$eval(strip, els => els.map(b => b.textContent)), expected.map(x => x[0]));
  const second = strip + ':nth-child(2)';
  for (let n = 2; n <= 7; n++) {
    const item = strip + ':nth-child(' + n + ')';
    await p.hover(item);
    await wait(300);
    assert.notEqual(await p.$eval(item, el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)');
  }
  assert.equal(requests.length, 1);
  assert.equal(await p.$eval(strip, el => el.getAttribute('aria-pressed')), 'true');
  await p.click(second);
  await p.waitForFunction(() => document.querySelector('.ind__index').getAnimations({subtree:true})
    .some(a => a.transitionProperty === 'clip-path' && a.effect.getTiming().duration === 360));
  await settled(p, 1);
  await p.hover(strip);
  await wait(300);
  assert.equal(requests.length, 2);
  await p.click(strip);
  await settled(p, 0);
  await p.focus(strip);
  for (const [key, index] of [['End', 6], ['ArrowRight', 0], ['ArrowLeft', 6], ['Home', 0]]) {
    await p.keyboard.press(key);
    assert.equal(await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'solid');
    assert.equal(await p.evaluate(() => document.activeElement.getAttribute('aria-pressed')), 'true');
    assert.equal(await p.evaluate(s => [...document.querySelectorAll(s)].indexOf(document.activeElement), strip), index);
  }
  await p.evaluate(async s => {
    const items = document.querySelectorAll(s);
    for (let i = 0; i < 30; i++) {
      items[i % 7].click();
      await new Promise(requestAnimationFrame);
    }
  }, strip);
  await settled(p, 1);
  assert.ok(await p.$eval(second, b => {
    const clip = getComputedStyle(b, '::before').clipPath;
    return b.getAttribute('aria-pressed') === 'true' && clip.startsWith('inset(0px round');
  }));
  assert.equal(await p.$$eval('.ind__slide[aria-hidden=false]', els => els.length), 1);
  console.log('PASS exact copy, lazy first image, hover, sliding selection, focus, wrap, keyboard, rapid selection and decode');

  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  for (const width of [1440, 1024, 768, 390, 320]) {
    await p.setViewport({ width, height: 900, hasTouch: true, isMobile: true });
    await p.$eval('.ind__show', el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    let geometry;
    for (let i = 0; i < 7; i++) {
      const el = await p.$(strip + ':nth-child(' + (i + 1) + ')');
      await el.evaluate(b => b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }));
      await el.tap();
      await settled(p, i);
      const facts = await p.evaluate(() => {
        const root = document.querySelector('.ind__show');
        const rect = sel => root.querySelector(sel).getBoundingClientRect();
        const nav = rect('.ind__index'), active = rect('[aria-pressed=true]');
        const w = document.querySelector('.wa'), wa = w.getBoundingClientRect(), area = root.getBoundingClientRect();
        return {
          stable: [rect('.ind__stage').height, nav.top - area.top],
          fits: getComputedStyle(root.querySelector('.ind__photos')).overflow === 'hidden' &&
            (innerWidth < 1024 || root.querySelector('.ind__index').scrollWidth <= nav.width + 1) &&
            active.left >= nav.left - 1 && active.right <= nav.right + 1 &&
            document.documentElement.scrollWidth <= innerWidth && active.height >= 44 && active.width >= 44,
          motion: root.getAnimations({ subtree: true }).length,
          overlap: getComputedStyle(w).visibility === 'visible' && wa.left < area.right &&
            wa.top < area.bottom && wa.bottom > area.top,
          selected: [...root.querySelectorAll('.ind__index button')].every(b => {
            const box = b.getBoundingClientRect(), css = getComputedStyle(b, '::before');
            return Math.abs(box.left + parseFloat(b.style.getPropertyValue('--start')) - active.left) < 1 &&
              Math.abs(box.right - parseFloat(b.style.getPropertyValue('--end')) - active.right) < 1 &&
              css.backgroundColor === 'rgb(20, 33, 61)' && css.color === 'rgb(255, 255, 255)' &&
              parseFloat(getComputedStyle(b).fontSize) >= 16 && b.scrollWidth <= b.clientWidth + 1;
          }),
          icons: root.querySelectorAll('.ind__index svg.icon').length
        };
      });
      geometry ??= facts.stable;
      assert.deepEqual(facts.stable, geometry);
      assert.ok(facts.fits && !facts.motion && !facts.overlap && facts.icons === 0 && facts.selected, JSON.stringify(facts));
    }
    console.log('PASS 7 selections, touch, active visibility, control placement, reduced motion, overflow, WhatsApp', width);
  }

  const cdp = await p.createCDPSession();
  async function swipe(dx, dy) {
    const send = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type,
      touchPoints: type === 'touchEnd' ? [] : [{x, y}] });
    const y = await p.$eval('.ind__stage', e => e.getBoundingClientRect().top + 120);
    await send('touchStart', 160, y);
    for (let i = 1; i <= 5; i++) await send('touchMove', 160 + dx*i/5, y + dy*i/5);
    await send('touchEnd');
    await wait(350);
  }
  await swipe(-110, 0);
  await settled(p, 0);
  assert.equal(await p.$eval('.ind__index', el => el.scrollLeft), 0);
  await swipe(110, 0);
  await settled(p, 6);
  const top = await p.evaluate(() => scrollY);
  await swipe(0, -90);
  assert.ok(await p.evaluate(() => scrollY) > top);
  await settled(p, 6);
  assert.deepEqual(errors, []);
  console.log('PASS horizontal swipe both ways and vertical page scroll');

  const fallback = await browser.newPage();
  await fallback.setRequestInterception(true);
  fallback.on('request', r => r.url().includes('real-estate.webp') ? r.abort() : r.continue());
  await fallback.goto(BASE + '#industries', { waitUntil: 'networkidle0' });
  assert.equal(await fallback.$('.ind__photos img'), null);
  assert.equal(await fallback.$eval('.ind__slide.is-current', e => e.innerText.includes('Real estate')), true);
  await fallback.click(second);
  await settled(fallback, 1);
  await fallback.setJavaScriptEnabled(false);
  await fallback.reload({ waitUntil: 'networkidle0' });
  assert.deepEqual(await copy(fallback), expected);
  assert.ok(await fallback.$$eval('.ind__slide', rows => rows.every(r => r.offsetHeight && getComputedStyle(r).visibility === 'visible')));
  console.log('PASS missing image, recovery and seven visible no-JS articles');
} finally {
  await browser.close();
}
