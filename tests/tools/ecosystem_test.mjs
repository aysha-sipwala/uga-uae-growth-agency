// Section 09. Geometry, interaction and motion preferences.
import { BASE, CHROME } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  const scrollTo = selector => page.$eval(selector, el =>
    el.scrollIntoView({ behavior: 'instant', block: 'center' }));
  const motion = state => page.waitForFunction(expected =>
    [...document.querySelectorAll('.ecosystem__orbit, .particle')].every(el =>
      getComputedStyle(el).animationPlayState === expected), {}, state);
  const button = '.ecosystem__motion';
  for (const width of [320, 375, 390, 768, 1023, 1024, 1121, 1280, 1440, 1920, 2560]) {
    await page.setViewport({ width, height: 844 });
    await scrollTo('.ecosystem');
    await motion('running');
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    const result = await page.evaluate(() => {
      const q = s => document.querySelector(s);
      const rect = el => el.getBoundingClientRect();
      const nodes = [...document.querySelectorAll('.ecosystem li')];
      const paths = [...document.querySelectorAll('.ecosystem__links path')];
      const origin = rect(q('.ecosystem__links'));
      const h = rect(q('.ecosystem__hub'));
      const result = rect(q('.ecosystem__result'));
      const btn = rect(q('.ecosystem__motion'));
      const wide = matchMedia('(min-width:64rem)').matches;
      return {
        noOverflow: document.documentElement.scrollWidth === innerWidth &&
          nodes.every(n => n.scrollWidth <= n.clientWidth + 1),
        controlClear: btn.top >= result.bottom || btn.left >= result.right,
        connected: paths.length === 6 && paths.every((path, i) => {
          const n = rect(nodes[i]);
          const a = path.getPointAtLength(0), z = path.getPointAtLength(path.getTotalLength());
          const edge = (i < 3) === wide ? n.right : n.left;
          return Math.abs(origin.left + a.x - edge) < 1 &&
            Math.abs(origin.top + a.y - n.top - n.height / 2) < 1 &&
            Math.abs(Math.hypot(z.x + origin.left - h.left - h.width / 2,
              z.y + origin.top - h.top - h.height / 2) - h.width / 2) < 1;
        }),
        layout: wide ? rect(nodes[0]).right < h.left && rect(nodes[3]).left > h.right :
          rect(nodes[2]).bottom < h.top && rect(nodes[3]).top > h.bottom
      };
    });
    for (const [name, pass] of Object.entries(result)) assert.ok(pass, width + ' ' + name);
    console.log('PASS geometry', width);
  }
  await page.hover('.why__list li');
  assert.equal(await page.$$eval('.ecosystem__links .active', els => els.length), 1);
  await page.focus(button);
  await page.keyboard.press('Space');
  await motion('paused');
  await scrollTo('.hero');
  await page.waitForFunction(() => document.querySelector('.ecosystem').getBoundingClientRect().top > innerHeight);
  await scrollTo('.ecosystem');
  assert.equal(await page.$eval(button, e => e.textContent), 'Resume animation');
  await page.keyboard.press('Enter');
  await motion('running');
  await scrollTo('.hero');
  await motion('paused');
  await scrollTo('.ecosystem');
  await motion('running');
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.waitForSelector(button, { hidden: true });
  assert.equal(await page.$eval('.ecosystem__orbit', e => getComputedStyle(e).animationName), 'none');
  assert.equal(await page.$eval('.particle', e => getComputedStyle(e).display), 'none');
  assert.equal(await page.$$eval('.trust__stats li', items => items.length), 5);
  assert.equal(await page.$('#why-us .facts'), null);
  assert.deepEqual(errors, []);
  console.log('PASS hover, keyboard pause and resume, viewport, reduced motion and statistics');
} finally {
  await browser.close();
}
