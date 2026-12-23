// Preserve the original challenge copy and recommendations independently of the new UI.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME } from './lib/env.mjs';

const original = [
  ["“We need more customers.”", "Growth strategy|SEO|Paid media|Lead generation"],
  ["“Our leads are poor quality.”", "Targeting|Positioning|Offer|Campaign strategy|Qualification"],
  ["“Our website is not generating enough enquiries.”", "UX|Website design|CRO|Messaging|Development"],
  ["“Our competitors look stronger than us.”", "Brand|Positioning|Content|Website|Authority"],
  ["“Google Ads is getting expensive.”", "Campaign strategy|Landing pages|CRO|Offer testing|Tracking"],
  ["“We are not visible enough in Dubai or the UAE.”", "Local SEO|Google search|Google Maps|Content|Paid media|Digital authority"],
  ["“Our sales team is losing leads.”", "CRM|Lead routing|WhatsApp|Email|Automation"],
  ["“Our business has outgrown our website.”", "Strategy|UX/UI|Website design|Development|Integrations"],
  ["“We need a custom platform.”", "Product strategy|UX/UI|Web development|Application development|Integrations"],
  ["“We want to use AI properly.”", "AI strategy|Search visibility|Automation|AI assistants|Internal workflows"]
];
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // A hash-only goto from #blueprint can reuse the document during smooth scrolling.
  // Start each independent viewport on a fresh document with settled font metrics.
  async function loadPicker() {
    await page.goto('about:blank');
    await page.goto(BASE + '#picker', { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    // Wait for the initial anchor scroll before testing individual choices.
    await page.waitForFunction(() => Math.abs(document.querySelector('#picker').getBoundingClientRect().top -
      document.querySelector('.nav').offsetHeight) <= 2);
  }
  const button = i => '.pbtn:nth-child(' + (i + 1) + ')';
  const forms = () => page.evaluate(() => [...document.forms].map(f => [...new FormData(f)]));
  const visibleFocus = async selector => {
    await page.waitForFunction(s => {
      const el = document.querySelector(s), r = el.getBoundingClientRect();
      return document.activeElement === el && r.top > document.querySelector('.nav').getBoundingClientRect().bottom &&
        r.bottom < innerHeight && el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
    }, { timeout: 3500 }, selector).catch(async err => {
      console.error('Focus timeout', selector, await page.evaluate(s => {
        const el=document.querySelector(s), r=el.getBoundingClientRect();
        return [innerWidth, document.activeElement.className, r.top, r.bottom, scrollY,
          document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.className];
      }, selector));
      throw err;
    });
  };

  for (const width of [320, 360, 390, 768, 899, 900, 1024, 1280, 1440, 1920]) {
    await page.setViewport({ width, height: width === 320 ? 568 : 852 });
    await loadPicker();
    const before = await forms();
    const positions = [], categories = new Set();
    for (let i = 0; i < original.length; i++) {
      const sel = button(i);
      await page.$eval(sel, el => {
        el.scrollIntoView({ block: 'center', behavior: 'instant' });
        el.focus({ preventScroll: true });
      });
      await page.keyboard.press(i % 2 ? 'Enter' : 'Space');
      await visibleFocus(width < 900 ? '.pout h4' : sel);
      const result = await page.evaluate(() => {
        const q = s => document.querySelector(s);
        const pressed = document.querySelectorAll('.pbtn[aria-pressed=true]');
        const cta = q('.pout a'), panel = q('.pout');
        return {
          count: pressed.length, challenge: pressed[0].textContent,
          summary: q('.pout__summary p').textContent, category: q('.pout h4').textContent,
          levers: [...q('#levers').children].map(li => li.textContent).join('|'),
          live: panel.getAttribute('aria-live'), link: cta.hash,
          offset: cta.getBoundingClientRect().top - panel.getBoundingClientRect().top,
          overflow: document.documentElement.scrollWidth > innerWidth,
          clipped: [...document.querySelectorAll('#picker button, .pout, .pout h4')].some(e => e.scrollWidth > e.clientWidth + 1)
        };
      });
      assert.equal(result.count, 1);
      assert.deepEqual([result.challenge, result.levers], original[i]);
      assert.equal(result.summary, result.challenge);
      assert.equal(result.live, 'polite');
      assert.equal(result.link, '#blueprint');
      assert.ok(!result.clipped && !result.overflow && result.category, JSON.stringify(result));
      categories.add(result.category);
      positions.push(result.offset);
      if (width < 900) {
        await page.keyboard.press('Escape');
        await visibleFocus(sel);
      }
    }
    assert.equal(categories.size, 10);
    const spread = Math.max(...positions) - Math.min(...positions);
    assert.ok(spread < 1, 'CTA shifted at ' + width);
    console.log(width, '10 mappings, keyboard, category, focus, CTA spread', spread);
    await page.$eval('.pout a', a => a.click());
    await page.waitForFunction(() => location.hash === '#blueprint' && document.querySelector('#blueprint').getBoundingClientRect().top <= 74);
    assert.equal(new URL(page.url()).hash, '#blueprint');
    assert.deepEqual(await forms(), before);
    assert.equal(await page.$eval('.pbtn[aria-pressed=true]', e => e.textContent), original[9][0]);
  }

  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  for (const width of [360, 768, 1024]) {
    await page.setViewport({ width, height: 844, isMobile: true, hasTouch: true });
    await loadPicker();
    for (const i of [1, 5, 9]) {
      const sel = button(i);
      await page.$eval(sel, e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await wait(180);
      await page.tap(sel);
      await page.waitForFunction(text => document.querySelector('.pout__summary p').textContent === text,
        { timeout: 2500 }, original[i][0]);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())))));
      assert.equal(await page.$eval('.pout__summary p', el => el.textContent), original[i][0]);
      assert.equal(await page.$eval('#picker', el => el.getAnimations({ subtree: true }).length), 0);
      const overlap = await page.evaluate(() => {
        const wa = document.querySelector('.wa'), w = wa.getBoundingClientRect();
        const r = document.querySelector('#picker .wrap').getBoundingClientRect();
        return getComputedStyle(wa).visibility === 'visible' && w.left < r.right && w.top < r.bottom && w.bottom > r.top;
      });
      assert.equal(overlap, false, 'WhatsApp overlap at ' + width + ', choice ' + (i + 1));
    }
    console.log('PASS touch, reduced motion, WhatsApp clearance', width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
