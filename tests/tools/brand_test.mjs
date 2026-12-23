import { BASE, CHROME, OUT } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const folder = path.join(OUT, 'brand');
fs.mkdirSync(folder, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  page.on('requestfailed', r => { if (r.resourceType() === 'image') errors.push(r.url()); });
  await page.evaluateOnNewDocument(() => {
    window.shifts = 0;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shifts += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  for (const width of [1920, 1440, 1280, 1279, 1120, 1119, 1024, 768, 441, 440, 437, 390, 384, 383, 360, 341, 340, 320]) {
    await page.setViewport({ width, height: width < 768 ? 844 : 900 });
    await page.goto(BASE, { waitUntil: 'networkidle2' });
    await page.evaluate(() => document.fonts.ready);
    if (width === 1920) {
      const icons = await page.evaluate(async () => {
        const links = document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]');
        return Promise.all([...links].map(async link => {
          const response = await fetch(link.href);
          const image = await createImageBitmap(await response.blob());
          return [link.rel, link.sizes.value, response.status, response.headers.get('content-type'), image.width, image.height];
        }));
      });
      assert.deepEqual(icons, [16, 32, 48, 180].map(n =>
        [n === 180 ? 'apple-touch-icon' : 'icon', n + 'x' + n, 200, 'image/png', n, n]));
    }
    const preview = width === 1440 || width === 390;
    const capture = async (selector, name) => {
      if (preview) await (await page.$(selector)).screenshot({ path: path.join(folder, name + '-' + width + '.png') });
    };
    await capture('.nav', 'header');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    assert(await page.evaluate(() => document.activeElement.matches('.nav .logo:focus-visible') &&
      getComputedStyle(document.activeElement).outlineStyle !== 'none'), 'header focus ' + width);
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#top');
    if (width < 1120) {
      await page.click('.nav__toggle');
      assert(await page.evaluate(() => document.activeElement.matches('#site-menu a')));
      await page.keyboard.press('Escape');
      assert(await page.evaluate(() => document.activeElement.matches('.nav__toggle[aria-expanded="false"]')));
    }
    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.evaluate(() => document.querySelector('footer img').decode());
    await new Promise(resolve => setTimeout(resolve, 600));
    await capture('footer', 'footer');
    const result = await page.evaluate(() => {
      const rect = s => document.querySelector(s).getBoundingClientRect();
      const [dark, light] = document.querySelectorAll('.logo img');
      const a = rect('.nav .logo img'), b = rect('footer img'), nav = rect('.nav');
      const controls = [...document.querySelectorAll('.nav__cta,.nav__toggle,.directory-toggle,.nav__menu a')]
        .map(el => el.getBoundingClientRect()).filter(r => r.width);
      return {
        width: a.width, shifts: window.shifts,
        ok: document.documentElement.scrollWidth <= innerWidth && nav.top === 0 && nav.height === 73 &&
          Math.abs(a.top + a.height / 2 - 36) < 1 && a.width >= (innerWidth >= 437 ? 198 : 120) && a.left >= 4 && a.height <= 66 &&
          controls.every(r => r.left >= a.right + 7.99 && r.right <= innerWidth && r.height >= 44) &&
          b.width === 240 && b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight &&
          dark.src.endsWith('/logo-dark-600.png') && light.src.endsWith('/logo-light-600.png') &&
          [dark, light].every(img => img.naturalWidth === 600 && img.naturalHeight === 200 &&
            img.closest('a').getAttribute('aria-label') === 'UAE Growth Agency home' &&
            Math.abs(img.getBoundingClientRect().width / img.getBoundingClientRect().height - 3) < 0.01)
      };
    });
    console.log(width, result);
    assert(result.ok && result.shifts < 0.001);
    await page.focus('footer .logo');
    assert(await page.evaluate(() => document.activeElement.matches('footer .logo:focus-visible') &&
      getComputedStyle(document.activeElement).outlineStyle !== 'none'));
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => scrollY < 100, { timeout: 3000 });
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
