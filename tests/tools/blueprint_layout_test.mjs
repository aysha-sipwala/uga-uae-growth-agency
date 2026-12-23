import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME } from './lib/env.mjs';
const b = await puppeteer.launch({executablePath: CHROME, headless:true});
const wait = ms => new Promise(r=>setTimeout(r,ms));
try {
  for (const block of [false,true]) {
    const p = await b.newPage();
    await p.setRequestInterception(true);
    p.on('request',r => (r.method()!=='GET' || block && r.url().includes('/fonts/')) ? r.abort() : r.continue());
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(BASE,{waitUntil:'networkidle0'});
    await p.evaluate(()=>document.fonts.ready);
    const areas = await p.$$eval('.cta__list p', ps => ps.map(p=>p.textContent));
    assert.deepEqual(areas, ['Google visibility, Google Maps, AI search, Paid media',
      'Lead quality, Brand positioning, Website, Conversion',
      'CRM, WhatsApp follow-up, Automation, Technology, Analytics']);
    for (const width of [320,360,390,414,440,768,900,959,960,1024,1120,1280,1366,1440,1536,1920]) {
      await p.setViewport({width,height:900});
      await p.$eval('#final-form', f=>f.scrollIntoView({behavior:'instant',block:'center'}));
      await wait(240);
      const facts = await p.evaluate(()=>{
        const section=document.querySelector('section.cta');
        const box=s=>section.querySelector(s).getBoundingClientRect();
        const form=box('.formcard'), intro=box('.cta__content'), groups=box('.cta__assessment');
        const clipped=[...section.querySelectorAll('p,h2,h3,label,button,a,input:not([hidden]),select,textarea')].filter(el=>
          el.scrollWidth>el.clientWidth+1 || el.getBoundingClientRect().right>innerWidth+1);
        const context=document.createElement('canvas').getContext('2d');
        const textFits=[...section.querySelectorAll('input:not([hidden]),select')].every(el=>{
          const style=getComputedStyle(el);
          context.font=style.font;
          const texts=el.options?[...el.options].map(o=>o.text):[el.placeholder];
          return texts.every(t=>context.measureText(t).width <= el.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)+1);
        });
        return {
          textFits,
          fit:!clipped.length && document.documentElement.scrollWidth<=innerWidth && box('.cta__grid').width<=1320,
          layout: innerWidth>=960 ? form.left>intro.right && form.left>groups.right :
            form.top>intro.bottom && groups.top>form.bottom,
          controls:[...section.querySelectorAll('input:not([hidden]),select,textarea,button,a')].every(el=>
            el.offsetHeight>=44 && (el.tagName==='A'||parseFloat(getComputedStyle(el).fontSize)>=16)),
          icons:[...section.querySelectorAll('svg')].every(el=>el.getAttribute('aria-hidden')==='true' && el.getAttribute('focusable')==='false'),
          motion:section.getAnimations({subtree:true}).length===0,
          persistent:getComputedStyle(document.querySelector('.wa')).visibility==='visible'
        };
      });
      for(const [k,v] of Object.entries(facts)) assert.ok(v,width+' '+k+' blocked='+block);
    }
    console.log('PASS 16 widths, area copy, controls, text, reduced motion and persistent WhatsApp, blocked='+block);
    await p.close();
  }
  // Replacing the loading announcement after the recent-input window should
  // not move the content below the panel. Never contact the provider.
  const slow = await b.newPage();
  await slow.setRequestInterception(true);
  slow.on('request', r => r.method() === 'GET' && r.url().startsWith(BASE) ? r.continue() : r.abort());
  await slow.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await slow.goto(BASE,{waitUntil:'networkidle0'});
  for (const width of [1440,1024,390,320]) {
    await slow.setViewport({width,height:1050});
    await slow.$eval('#final-form', f=>{
      f.elements.namedItem('name').value='Alex Example';
      f.elements.namedItem('company_name').value='Example Studio';
      f.elements.namedItem('email').value='alex@example.com';
      f.elements.service.selectedIndex=1;
      f.elements.project_details.value='Mock project';
      f.scrollIntoView({block:'center',behavior:'instant'});
      window.fetch=async()=>new Promise(resolve=>setTimeout(()=>resolve({
        ok:true,json:async()=>({success:true})
      }),950));
    });
    await wait(400);
    await slow.evaluate(()=>{
      window.shifts=[];
      window.watch=new PerformanceObserver(l=>l.getEntries().forEach(e=>{
        if(!e.hadRecentInput) window.shifts.push(e.value);
      }));
      window.watch.observe({type:'layout-shift'});
    });
    await slow.click('#final-form button');
    await slow.waitForSelector('#final-msg.msg--ok');
    await wait(200);
    assert.deepEqual(await slow.evaluate(()=>{window.watch.disconnect(); return window.shifts;}),[],String(width));
  }
  console.log('PASS delayed mock success at four widths without unexpected layout shifts');
  await slow.close();

  const p=await b.newPage();
  await p.setViewport({width:1440,height:1050});
  await p.goto(BASE,{waitUntil:'networkidle0'});
  const enter=()=>p.$eval('section.cta',el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await enter();
  await p.waitForFunction(()=>document.querySelector('.cta .formcard').getAnimations().length);
  const timings=await p.$$eval('.cta__content,.cta .formcard,.cta__list li', els=>els.map(el=>{
    const t=el.getAnimations()[0].effect.getTiming(); return [t.duration,t.delay];
  }));
  assert.deepEqual(timings,[[480,0],[480,0],[480,0],[480,100],[480,200]]);
  await p.focus('#f-name');
  assert.equal(await p.$eval('.cta .formcard',el=>el.getAnimations().length),0);
  assert.equal(await p.$eval('#f-name',el=>getComputedStyle(el).outlineStyle),'solid');
  await wait(800);
  await p.hover('#final-form button');
  await wait(350);
  assert.equal(await p.$eval('#final-form button',el=>getComputedStyle(el).backgroundColor),'rgb(227, 147, 15)');
  await p.mouse.move(0,0);
  await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  await wait(350);
  await enter();
  await wait(100);
  assert.equal(await p.$eval('section.cta',el=>el.getAnimations({subtree:true}).length),0);
  await p.evaluateOnNewDocument(()=>{
    const animate=Element.prototype.animate;
    window.panelMotion=0;
    Element.prototype.animate=function(...args){
      if(this.matches('.cta .formcard')) window.panelMotion++;
      return animate.apply(this,args);
    };
  });
  for(const hash of ['#final-form','#f-name','#blueprint','#blueprint-form']){
    await p.goto('about:blank');
    await p.goto(BASE+hash,{waitUntil:'networkidle0'});
    await wait(1000);
    assert.ok(await p.evaluate(()=>{const r=document.querySelector(location.hash).getBoundingClientRect();
      return r.top<innerHeight && r.bottom>0 && !window.panelMotion;}),hash);
  }
  console.log('PASS one-time animation, focus cancellation, hover and anchor destinations');
} finally {await b.close();}
