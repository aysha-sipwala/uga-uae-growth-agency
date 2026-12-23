import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME, OUT } from './lib/env.mjs';

const folder = path.join(OUT, 'contact');
fs.mkdirSync(folder, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME });
const errors = [];
try {
  const page = await browser.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  page.on('requestfailed', request => errors.push(request.url()));
  await page.evaluateOnNewDocument(() => {
    window.shifts = 0;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shifts += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  const settle = () => page.evaluate(() => new Promise(done =>
    requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => done())))));
  const shot = name => page.screenshot({ path: path.join(folder, name + '.png') });
  for (const [width,height] of [[1920,1080],[1536,864],[1440,900],[1366,768],[1280,800],[1120,780],[1024,768],
    [768,900],[440,860],[390,844],[360,640],[320,568]]) {
    await page.mouse.move(0,0);
    await page.setViewport({ width,height });
    await page.goto(BASE, { waitUntil: 'networkidle2' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      window.misses = [];
      const wa = document.querySelector('.wa');
      window.checkButton = () => {
        const r = wa.getBoundingClientRect(), css = getComputedStyle(wa);
        const hit = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
        if (css.position !== 'fixed' || css.visibility !== 'visible' || css.opacity !== '1' ||
            r.width < 44 || r.height < 44 || r.right > innerWidth || r.bottom > innerHeight ||
            !wa.contains(hit)) window.misses.push([scrollY,hit?.className]);
      };
      window.addEventListener('scroll', window.checkButton, { passive: true });
      window.checkButton();
    });
    assert.equal(await page.$$eval('a[href^="https://wa.me/"]', links => links.map(a => a.href).join()),
      'https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20I%20would%20like%20to%20learn%20more%20about%20growing%20my%20business.');
    assert(await page.evaluate(() => {
      const email = document.querySelector('footer a[href^="mailto:"]');
      return email.textContent === 'Email us' && email.href === 'mailto:connect@uaegrowthagency.com' &&
        !document.body.innerText.includes('connect@uaegrowthagency.com') &&
        document.querySelector('.nav__phone').textContent.trim() === 'Contact us' &&
        !document.body.innerText.replace(/\D/g,'').includes('917859951965') &&
        [...document.querySelectorAll('a[href^="tel:"]')].map(a => a.href).join() === 'tel:+917859951965' &&
        document.documentElement.scrollWidth <= innerWidth;
    }));
    if (width < 1120) {
      await page.focus('.nav__toggle');
      await page.keyboard.press('Enter');
      await settle();
      assert(await page.evaluate(() => document.activeElement.matches('#site-menu a')));
      await page.evaluate(() => window.checkButton());
      assert(await page.evaluate(() => {
        const w = document.querySelector('.wa').getBoundingClientRect();
        return [...document.querySelectorAll('#site-menu > a, .directory-toggle')].every(link => {
          const r = link.getBoundingClientRect();
          return r.bottom <= w.top || r.top >= w.bottom || r.right <= w.left;
        });
      }),width+' menu clearance');
      await page.keyboard.press('Escape');
      assert(await page.evaluate(() => document.activeElement.matches('.nav__toggle')));
    }
    for (const selector of ['#blueprint-form input[type=email]', '#f-contact','#f-details']) {
      await page.$eval(selector, el => {
        const w = document.querySelector('.wa').getBoundingClientRect();
        scrollBy({top:el.getBoundingClientRect().top - w.top,behavior:'instant'});
        el.focus({preventScroll:true});
      });
      await settle();
      assert(await page.$eval(selector, el => {
        const w = document.querySelector('.wa').getBoundingClientRect(), r = el.getBoundingClientRect();
        return document.activeElement === el && (r.right <= w.left || r.bottom <= w.top);
      }),width+' focus clearance '+selector);
    }
    await page.evaluate(() => document.activeElement.blur());
    const sections = await page.$$eval('main section', els => els.length);
    const positions = Array.from({length:sections}, (_,i) => ['main section',i]);
    for (const [selector,i] of [...positions,['#blueprint-form',0],['#final-form',0],['footer',0]]) {
      await page.$$eval(selector, (els,index) => els[index].scrollIntoView({block:'center',behavior:'instant'}),i);
      await settle();
      await page.evaluate(() => window.checkButton());
    }
    if ([1440,390,320].includes(width)) {
      for (const [selector,name] of [['#differentiation','section08'],[height < 800 ? '.booking__link' : '.cta .formcard','blueprint'],['footer','footer']]) {
        await page.$eval(selector, el => el.scrollIntoView({block:'center',behavior:'instant'}));
        await new Promise(done => setTimeout(done,700));
        await shot(name+'-'+width);
      }
    }
    const result = await page.evaluate(() => {
      const email = document.querySelector('footer a[href^="mailto:"]');
      const r = email.getBoundingClientRect();
      return { misses:window.misses, shifts:window.shifts, email:r.left>=0 && r.right<=innerWidth &&
        r.height>0 && getComputedStyle(email).visibility==='visible' &&
        email.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)) };
    });
    const link = 'footer a[href^="mailto:"]', talk = 'footer a[href^="https://calendly.com/"]';
    assert(await page.evaluate(() => {
      const links = [...document.querySelectorAll('a[href^="https://calendly.com/"]')];
      const [logo,info,group] = [...document.querySelector('.footer__top').children].map(e => e.getBoundingClientRect());
      const clear = a => {
        const r = a.getBoundingClientRect();
        return a.contains(document.elementFromPoint(r.right-4,r.top+r.height/2));
      };
      return (innerWidth >= 768 ? logo.right <= info.left && info.right <= group.left :
        logo.bottom <= info.top && info.bottom <= group.top) &&
        links.length === 2 && links.map(a=>a.textContent).join('|') === "Book a Free Growth Call|Let's talk" &&
        links.every(a=>a.href==='https://calendly.com/connect-uaegrowthagency/30min' &&
          a.target==='_blank' && a.rel==='noopener noreferrer' &&
          getComputedStyle(a.querySelector('.calendly-mark')).maskImage.includes('calendly.svg')) &&
        [...document.querySelectorAll('.footer__contact a')].every(clear);
    }), width+' group and links');
    for (const selector of [link,talk]) {
      const checkMail = async active => page.$eval(selector, (a,highlight) => {
        const svg = a.firstElementChild, icon = svg.getBoundingClientRect();
        const label = a.lastElementChild.getBoundingClientRect();
        const css = getComputedStyle(a);
        const expected = highlight ? 'rgb(252, 163, 17)' : getComputedStyle(a.parentElement).color;
        return svg.getAttribute('aria-hidden') === 'true' && icon.width === 18 && icon.height === 18 &&
          Math.abs(icon.top+9-label.top-label.height/2) < 1 && label.left-icon.right === 8 &&
          css.color === expected && (svg.matches('svg') ? getComputedStyle(svg).stroke : getComputedStyle(svg).backgroundColor) === expected &&
          document.documentElement.scrollWidth <= innerWidth &&
          (matchMedia('(prefers-reduced-motion: reduce)').matches ? css.transitionProperty !== 'color' :
            css.transitionProperty === 'color' && css.transitionDuration === '0.2s');
      },active);
      assert(await checkMail(false),width+' default');
      const before = await (await page.$(selector)).boundingBox();
      for (const part of [':first-child',':last-child']) {
        await page.hover(selector+' '+part);
        await new Promise(done => setTimeout(done,270));
        assert(await checkMail(true),width+' hover '+part);
        assert.deepEqual(await (await page.$(selector)).boundingBox(),before);
        if (width === 1440 && part === ':last-child') await shot(selector===link?'footer-hover-1440':'footer-calendly-1440');
        await page.mouse.move(0,0);
        await new Promise(done => setTimeout(done,260));
      }
    }
    await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    await page.focus('footer .logo');
    for (const selector of [link,talk,'.wa']) {
      await page.keyboard.press('Tab');
      await settle();
      if (selector !== '.wa') assert(await page.$eval(selector,a =>
        getComputedStyle(a).color === 'rgb(252, 163, 17)' && getComputedStyle(a).transitionProperty !== 'color'));
      assert(await page.evaluate(s => document.activeElement.matches(s+':focus-visible') &&
        getComputedStyle(document.activeElement).outlineStyle !== 'none',selector),width+' focus '+selector);
    }
    await page.emulateMediaFeatures([]);
    const book = '.booking__link';
    await page.$eval(height < 800 ? book : '.cta .formcard', e=>e.scrollIntoView({behavior:'instant',block:'center'}));
    await settle();
    assert(await page.$eval(book,a=>{
      const r=a.getBoundingClientRect(), css=getComputedStyle(a);
      return r.height>=44 && css.color==='rgb(20, 33, 61)' && css.backgroundColor==='rgb(255, 255, 255)' &&
        a.previousElementSibling.textContent==='or' && [r.left+10,r.left+r.width/2,r.right-10].every(x=>a.contains(document.elementFromPoint(x,r.top+r.height/2)));
    }),width+' booking position');
    await page.hover(book);
    await new Promise(done=>setTimeout(done,300));
    assert(await page.$eval(book,a=>getComputedStyle(a).backgroundColor==='rgb(20, 33, 61)' &&
      getComputedStyle(a).color==='rgb(255, 255, 255)'));
    if (width===1440) await shot('blueprint-hover-1440');
    assert(await page.$eval(book,a=>{
      let submitted=false, clicked=false;
      a.closest('form').addEventListener('submit',e=>{ submitted=true; e.preventDefault(); },{once:true});
      a.addEventListener('click',e=>{clicked=true; e.preventDefault();},{once:true});
      a.click();
      return clicked && !submitted;
    }));
    await page.mouse.move(0,0);
    await page.focus('#final-form button[type=submit]');
    await page.keyboard.press('Tab');
    assert(await page.$eval(book,a=>a.matches(':focus-visible') && getComputedStyle(a).outlineStyle!=='none'));
    result.shifts = await page.evaluate(() => window.shifts);
    console.log(width,JSON.stringify(result));
    assert(result.email && result.shifts < 0.001 && !result.misses.length);
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
