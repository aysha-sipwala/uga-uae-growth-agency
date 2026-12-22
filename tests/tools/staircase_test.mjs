import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME, SITE_DIR } from './lib/env.mjs';

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const widths = [320, 360, 390, 480, 767, 768, 900, 1024, 1199, 1200, 1280, 1366, 1440, 1920];
const source = readFileSync(SITE_DIR + '/index.html', 'utf8');
const copy = source.split('id="process"')[1].split('</section>')[0].replace(' class="process__title"','').match(/<(?:h[23]|p)>[^<]+<\//g);
const enter = p => p.$eval('.steps', list => list.scrollIntoView({ behavior: 'instant', block: 'center' }));

async function geometry(p, width, js) {
  const result = await p.evaluate(() => {
    const list = document.querySelector('.steps');
    const rect = el => el.getBoundingClientRect();
    const cards = Array.from(list.children);
    const boxes = cards.map(rect);
    const svg = document.querySelector('.process__line');
    const mobile = innerWidth < 768, desktop = innerWidth >= 1200;
    const checks = {
      overflow: document.documentElement.scrollWidth <= innerWidth && list.scrollWidth <= list.clientWidth + 1,
      text: cards.every(el => [...el.querySelectorAll('h3,p,.step__num')].every(t =>
        t.scrollWidth <= t.clientWidth + 1 && rect(t).bottom < rect(el).bottom &&
        rect(t).width && getComputedStyle(t).visibility === 'visible' && parseFloat(getComputedStyle(t).fontSize) >= 16)),
      layout: boxes.every((r,i) => {
        if (!i) return true;
        const prev = boxes[i-1];
        if (desktop) return Math.abs(r.bottom - prev.bottom) < 1 && Math.abs(r.height - prev.height - 24) < 1 &&
          Math.abs(r.left - prev.right - 10) < 1 && Math.abs(r.width - prev.width) < 1;
        if (mobile) return r.top > prev.bottom && r.left === prev.left;
        return i === 3 ? r.top > prev.bottom : r.left > prev.right && r.top === prev.top;
      }),
      order: cards.length === 6 && list.tagName === 'OL' && !list.querySelector('a,button,[tabindex]'),
      width: list.clientWidth <= 1320
    };
    if (svg) {
      const frame = rect(svg);
      const nodes = [...svg.querySelectorAll('circle')], links = [...svg.querySelectorAll('line')];
      checks.decorative = svg.getAttribute('aria-hidden') === 'true';
      checks.line = desktop || mobile ? nodes.length === 6 && links.length === 5 && nodes.every((node,i) => {
        const r = boxes[i], n = rect(cards[i].firstElementChild);
        const x = node.cx.baseVal.value, y = node.cy.baseVal.value;
        return Math.abs(frame.left + x - (mobile ? r.left - 18 : r.left + r.width/2)) < 1.5 &&
          Math.abs(frame.top + y - (mobile ? n.top + n.height/2 : r.top - 28)) < 1.5 &&
          (!i || (links[i-1].x2.baseVal.value === x && links[i-1].y2.baseVal.value === y &&
            links[i-1].x1.baseVal.value === nodes[i-1].cx.baseVal.value && links[i-1].y1.baseVal.value === nodes[i-1].cy.baseVal.value));
      }) : !frame.width;
    }
    const button = document.querySelector('.wa'), w = rect(button);
    checks.clear = getComputedStyle(button).visibility === 'hidden' ||
      boxes.every(r => r.right <= w.left || r.top >= w.bottom || r.bottom <= w.top);
    return {checks, svg: !!svg, motion: list.parentElement.getAnimations({subtree:true}).length};
  });
  assert.equal(result.svg, js);
  for (const [name,pass] of Object.entries(result.checks)) {
    if (js || name !== 'clear') assert.ok(pass, width + ' ' + name);
  }
  assert.equal(result.motion, 0);
}

try {
  for (const mode of ['loaded','blocked','no-js']) {
    const p = await browser.newPage();
    const js = mode !== 'no-js';
    if (!js) await p.setJavaScriptEnabled(false);
    if (mode === 'blocked') {
      await p.setRequestInterception(true);
      p.on('request', req => req.url().includes('/fonts/') ? req.abort() : req.continue());
    }
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(BASE, {waitUntil:'networkidle0'});
    await p.evaluate(() => document.fonts.ready);
    const actual = await p.$$eval('#process h2,#process h3,#process p', els => els.map(e => '<'+e.localName+'>'+e.textContent+'</'));
    assert.equal(actual.length, 14);
    assert.deepEqual(actual, copy);
    for (const width of widths) {
      await p.setViewport({width,height:900});
      await enter(p);
      await wait(150);
      await geometry(p,width,js);
    }
    console.log('PASS', mode, widths.length, 'widths, copy, geometry, text, motion and overflow');
    await p.close();
  }
  for (const touch of [false,true]) {
    const p = await browser.newPage();
    await p.setViewport({width:touch ? 390 : 1440,height:900,hasTouch:touch});
    await p.goto(BASE,{waitUntil:'networkidle0'});
    const times = () => p.$eval('#process', root => root.getAnimations({subtree:true}).filter(a => !a.transitionProperty)
      .map(a => {const t=a.effect.getTiming(); return [a.effect.target.localName,t.delay,t.duration];}));
    assert.deepEqual(await times(),[]);
    await enter(p);
    await p.waitForFunction(() => document.querySelector('.steps').getAnimations({subtree:true}).length);
    const timeline = await times();
    for (const [tag,count,start,interval,duration] of [['li',6,0,120,540],['line',5,160,260,260],['circle',6,100,260,160]]) {
      assert.deepEqual(timeline.filter(t=>t[0]===tag).sort((a,b)=>a[1]-b[1]),
        Array.from({length:count},(_,i)=>[tag,start+i*interval,duration]));
    }
    await wait(1650);
    assert.deepEqual(await times(),[]);
    const stages = await p.$$('.step');
    for (const [i,stage] of stages.entries()) {
      const before = await stage.boundingBox();
      if (touch) await stage.tap(); else await stage.hover();
      await wait(310);
      const state = await stage.evaluate(el => {
        function channels(value) { return value.match(/[\d.]+/g).map(Number); }
        function luminance(rgb) {
          return rgb.reduce((sum, c, i) => {
            const v = c / 255;
            return sum + [0.2126, 0.7152, 0.0722][i] * (v <= .04045 ? v/12.92 : ((v + .055)/1.055)**2.4);
          }, 0);
        }
        const style = getComputedStyle(el);
        const bg = channels(style.backgroundColor);
        const ratios = [...el.querySelectorAll('h3,p,.step__num')].map(text => {
          const rgba = channels(getComputedStyle(text).color);
          const alpha = rgba[3] ?? 1;
          const fg = bg.map((c,i) => c*(1-alpha) + rgba[i]*alpha);
          const a = luminance(bg), b = luminance(fg);
          return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
        });
        return [style.backgroundColor,getComputedStyle(el.querySelector('h3')).color,
          getComputedStyle(el.firstElementChild).color,style.cursor,Math.min(...ratios)];
      });
      const dark = !touch || i===5;
      assert.deepEqual(state.slice(0,3),dark ? ['rgb(20, 33, 61)','rgb(255, 255, 255)','rgb(252, 163, 17)'] :
        ['rgb(245, 245, 245)','rgb(20, 33, 61)','rgb(20, 33, 61)']);
      assert.notEqual(state[3],'pointer');
      assert.ok(state[4] >= 4.5, 'contrast ' + state[4]);
      if (!touch) assert.deepEqual(await stage.boundingBox(),before);
    }
    await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    await wait(150);
    await enter(p);
    await wait(160);
    assert.deepEqual(await times(),[]);
    console.log('PASS one-time timing, nodes, stable states',touch?'touch':'hover');
    await p.close();
  }
} finally { await browser.close(); }
