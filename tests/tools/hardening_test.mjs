import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { BASE, CHROME, OUT } from './lib/env.mjs';

const before = process.argv.includes('--baseline');
const folder = path.join(OUT, 'hardening');
fs.mkdirSync(folder, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME });
const failures = [];
function check(name, value, detail) {
  console.log(value ? 'PASS' : 'FAIL', name, JSON.stringify(detail));
  if (!value) failures.push(name);
}
try {
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  const shot = name => p.screenshot({ path: path.join(folder, (before ? 'before-' : 'after-') + name + '.png') });
  const settle = () => p.evaluate(() => new Promise(done => requestAnimationFrame(() =>
    requestAnimationFrame(() => requestAnimationFrame(() => done())))));
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(BASE, { waitUntil: 'networkidle0' });
  await p.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[320,568],[390,844],[768,900],[1024,768]]) {
    await p.setViewport({ width, height });
    await p.evaluate(() => scrollTo(0,0));
    const open = async () => {
      await p.focus('.nav__toggle');
      await p.keyboard.press('Enter');
      assert(await p.evaluate(() => document.activeElement === document.querySelector('#site-menu a')));
    };
    const closed = () => p.$eval('.nav__toggle', t => t.getAttribute('aria-expanded') === 'false');
    await open();
    await p.keyboard.press('Escape');
    assert(await closed() && await p.evaluate(() => document.activeElement.matches('.nav__toggle')));
    await open();
    const count = await p.$$eval('#site-menu > a, .directory-toggle', links => links.length);
    for (let i = 0; i < count; i++) await p.keyboard.press('Tab');
    const exited = await closed();
    await p.keyboard.press('Tab');
    await p.keyboard.press('Tab');
    await settle();
    const visible = await p.evaluate(() => {
      const el = document.activeElement, r = el.getBoundingClientRect();
      return el.matches('.hero a') && el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    });
    check('menu exit ' + width, exited && visible, {exited,visible});
    await shot('menu-' + width);
    await p.keyboard.press('Escape');
    await open();
    await p.keyboard.down('Shift');
    await p.keyboard.press('Tab');
    await p.keyboard.up('Shift');
    check('reverse exit ' + width, await closed() && await p.evaluate(() => document.activeElement.matches('.nav .logo')));
    await p.keyboard.press('Escape');
  }
  await p.setViewport({width:1440,height:900});
  await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
  const audit = await p.evaluate(async () => {
    const result = await window.axe.run({include:[['#services'],['#differentiation']]},
      {runOnly:{type:'rule', values:['color-contrast','label-content-name-mismatch']}});
    return result.violations.map(v => [v.id,v.nodes.map(n => n.target)]);
  });
  check('axe M4 M5', !audit.length, audit);
  for (const el of await p.$$('.tab-btn')) {
    const ax = await p.accessibility.snapshot({root:el,interestingOnly:false});
    const text = await el.evaluate(e => [...e.querySelectorAll('.tab-btn__name,.tab-btn__sub')].map(x => x.textContent).join(' '));
    check('tab name',ax.name === text,ax.name);
  }
  for (const [width,height] of [[1024,650],[1024,721],[1024,761],[1024,768],[1024,852],[1024,881],[1024,900],[1024,1057],[1080,721],[1120,780],[1200,881],[1280,780],[1280,781],[1313,780],[1440,900],[1536,737]]) {
    await p.setViewport({width,height});
    // Let layout and scroll anchoring settle after crossing a breakpoint.
    await settle();
    await p.$eval('#services', e=>e.scrollIntoView({behavior:'instant'}));
    await settle();
    assert(Math.abs(await p.$eval('#services',e=>e.getBoundingClientRect().top-document.querySelector('.nav').getBoundingClientRect().bottom))<=1, 'services anchor '+width);
    const gap = await p.$eval('.services__cta .btn', e=>innerHeight-e.getBoundingClientRect().bottom);
    console.log('M7',width,height,gap);
    if (width===1440 || height===900 || height===780 || height===721) await shot('services-'+width+'-'+height);
    if (height===650 || height===768) check('accepted scrolling '+height,gap<0,gap);
    else check('CTA fits '+width+'x'+height,gap>=1,gap);
  }
  for (const [width,height] of [[390,844],[1024,650],[1366,768],[1536,864]]) {
    await p.setViewport({width,height});
    await settle();
    await p.evaluate(() => {
      const wa = document.querySelector('.wa').getBoundingClientRect();
      const row = document.querySelector('.diff__row:last-child').getBoundingClientRect();
      scrollBy(0, row.bottom-20-wa.top-wa.height/2);
    });
    await settle();
    await shot('diff-'+width);
    const overlaps = await p.evaluate(() => {
      const wa=document.querySelector('.wa'), a=wa.getBoundingClientRect();
      const hits=[...document.querySelectorAll('.diff__text,.diff__num')].filter(e=>{
        const r=e.getBoundingClientRect();
        return r.left<a.right && r.right>a.left && r.bottom>a.top && r.top<a.bottom;
      });
      return [hits.length,getComputedStyle(wa).visibility];
    });
    check('WhatsApp '+width,overlaps[0]>0 && overlaps[1]==='visible',overlaps);
    // Focus the persistent WhatsApp link in a clear
    // area, then scroll the same content under it to test focus preservation.
    const y = await p.evaluate(() => scrollY);
    await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await settle();
    await p.focus('.wa');
    await p.evaluate(top => scrollTo(0, top), y);
    await settle();
    check('focused link '+width,await p.$eval('.wa',e=>e===document.activeElement && getComputedStyle(e).visibility==='visible'));
    await p.evaluate(()=>document.activeElement.blur());
    await settle();
    check('visible after blur '+width,await p.$eval('.wa',e=>getComputedStyle(e).visibility==='visible'));
    await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));
    await settle();
    check('footer link '+width,await p.$eval('.wa',e=>getComputedStyle(e).visibility==='visible'));
  }
  await p.goto(BASE+'?dev',{waitUntil:'networkidle0'});
  for(const width of [320,390,768,900,1024]) {
    await p.setViewport({width,height:850});
    if(!await p.$eval('#site-menu',e=>e.classList.contains('is-open'))) await p.click('.nav__toggle');
    const bad=await p.$$eval('.nav__portfolio[data-placeholder]',els=>els.length!==1 || els.filter(e=>e.getBoundingClientRect().right>innerWidth||e.scrollWidth>e.clientWidth+1).length);
    check('dev '+width,!bad,bad);
    if(width===320)await shot('dev');
  }
  check('browser errors',!errors.length,errors);
  if(!before)assert.deepEqual(failures,[]);
} finally { await browser.close(); }
