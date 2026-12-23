import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME, OUT } from './lib/env.mjs';

const browser = await puppeteer.launch({executablePath:CHROME});
const ids = ['growth-model','services','differentiation','industries','process'];
try {
  for (const width of [320,390,768,1119,1120,1440]) {
    const p = await browser.newPage();
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
    await p.setViewport({width,height:850});
    await p.goto(BASE,{waitUntil:'networkidle2'});
    const open = async () => { if (width<1120) await p.click('.nav__toggle'); };
    await open();
    const menu = await p.evaluate(() => {
      const items = [...document.querySelectorAll('#site-menu > :not(.nav__phone, .directory)')];
      const last = items.at(-1);
      return {
        labels:items.map(e=>e.textContent.trim()),
        ids:items.slice(0,-1).map(a=>a.hash ? a.hash.slice(1) : 'services'),
        positions:items.slice(0,-1).map(a=>document.querySelector(a.hash || "#services").offsetTop),
        visible:items.every(e=>e.offsetWidth && e.getBoundingClientRect().right<=innerWidth),
        disabled:last.matches('span[role="link"][aria-disabled="true"]:not([href])') && last.tabIndex<0 && !!last.querySelector('svg[aria-hidden="true"]'),
        broken:[...document.querySelectorAll('a[href^="#"],use[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).length,
        overflow:document.documentElement.scrollWidth-innerWidth,
        missing:!!document.querySelector('#cases,.case,.dg,a[href="#cases"]'),
        smooth:getComputedStyle(document.documentElement).scrollBehavior
      };
    });
    assert.deepEqual(menu.labels,['Approach','Services','Expertise','Industries','Process','Portfolio']);
    assert.deepEqual(menu.ids,ids);
    assert(menu.positions.every((y,i)=>!i||y>menu.positions[i-1]));
    assert(menu.visible && menu.disabled && !menu.broken && !menu.overflow && !menu.missing && menu.smooth==='smooth',JSON.stringify(menu));
    await p.evaluate(() => Promise.all(document.querySelector('.nav').getAnimations({subtree:true}).map(a => a.finished)));
    await p.screenshot({path:OUT+'/navigation-'+width+'.png'});
    await p.click('.nav__portfolio');
    assert.equal(p.url(),BASE);
    for (const [i,id] of ids.entries()) {
      if (i) await open();
      if (i===1) await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
      const link = '#site-menu a[href="#'+id+'"]';
      if (id==='services') await p.click('.directory-toggle');
      await p.focus(link);
      if (!i) await p.evaluate(() => {
        window.intermediateScroll = false;
        window.addEventListener('scroll', () => {
          if (scrollY > 0 && document.querySelector('#growth-model').getBoundingClientRect().top > 100) window.intermediateScroll = true;
        }, {passive:true});
      });
      await p.keyboard.press('Enter');
      await p.waitForFunction(id => location.hash==='#'+id && Math.abs(document.getElementById(id).getBoundingClientRect().top-document.querySelector('.nav').getBoundingClientRect().bottom)<2,{timeout:5000},id);
      assert(await p.evaluate(id=>document.activeElement.id===id && !document.querySelector('#site-menu.is-open') && document.querySelector('#'+id+' h2').getBoundingClientRect().top>=document.querySelector('.nav').getBoundingClientRect().bottom,id),id);
      if (!i) assert(await p.evaluate(()=>window.intermediateScroll), "Expected intermediate scroll positions");
      if(i) assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
    }
    await p.goBack();
    assert.equal(new URL(p.url()).hash,'#industries');
    await p.goForward();
    assert.equal(new URL(p.url()).hash,'#process');
    assert(await p.evaluate(()=>{
      const a=document.querySelector('#picker'), b=document.querySelector('#industries');
      return a.nextElementSibling===b && a.getBoundingClientRect().bottom===b.getBoundingClientRect().top &&
        getComputedStyle(b).borderTopWidth==='1px' && Math.abs(parseFloat(getComputedStyle(a).paddingBottom)-Math.min(72,Math.max(40,innerWidth*.05)))<.1 &&
        Math.abs(parseFloat(getComputedStyle(b).paddingTop)-Math.min(112,Math.max(64,innerWidth*.08)))<.1;
    }));
    await p.evaluate(()=>{
      document.activeElement.blur();
      scrollTo(0,document.querySelector('#industries').offsetTop-400);
    });
    await new Promise(r=>setTimeout(r,350));
    await p.screenshot({path:OUT+'/transition-'+width+'.png'});
    assert.deepEqual(errors,[]);
    console.log('PASS navigation',width);
    await p.close();
  }
} finally { await browser.close(); }
