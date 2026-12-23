import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {BASE,CHROME,OUT} from './lib/env.mjs';

const dir = path.join(OUT,'enquiry');
fs.mkdirSync(dir,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME});
const errors=[];
try {
  const page=await browser.newPage();
  await page.setRequestInterception(true);
  page.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(BASE)||r.url().startsWith('data:'))) return r.continue();
    errors.push(r.resourceType());
    return r.abort();
  });
  page.on('response',r=>{if(r.status()>=400) errors.push(r.status());});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  await page.evaluateOnNewDocument(()=>{
    window.shifts=0;
    new PerformanceObserver(list=>{
      for(const e of list.getEntries()) if(!e.hadRecentInput) window.shifts+=e.value;
    }).observe({type:'layout-shift',buffered:true});
  });
  const wait=ms=>new Promise(done=>setTimeout(done,ms));
  const shot=(name)=>page.screenshot({path:path.join(dir,name+'.png')});
  for(const width of [1440,1024,390,320,1920,1536,1366,1280,1120,768,440,360]){
    const height=width===1024?1480:width<=440?1380:1200;
    await page.setViewport({width,height});
    await page.mouse.move(0,0);
    await page.goto(BASE,{waitUntil:'networkidle2'});
    await page.evaluate(async()=>{
      await document.fonts.ready;
      document.querySelector('.cta .formcard').scrollIntoView({block:'center',behavior:'instant'});
    });
    await wait(950);
    const result=await page.evaluate(()=>{
      const f=document.querySelector('#final-form');
      const controls=[...f.querySelectorAll('[required]')];
      const [a,b,c,d,t]=controls.map(e=>e.getBoundingClientRect());
      const two=a.top===b.top;
      const wa=document.querySelector('.wa'), w=wa.getBoundingClientRect();
      const clear=[...controls,f.querySelector('button'),f.querySelector('a')].every(e=>{
        const r=e.getBoundingClientRect();
        return e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
      });
      return {two,width:f.clientWidth,cls:window.shifts,clear,
        columns:two ? c.top===d.top && a.right<b.left && a.bottom<c.top && Math.abs(t.right-d.right)<0.1 :
          [a,b,c,d].every((r,i)=>r.bottom<[b,c,d,t][i].top && r.width===t.width),
        labels:controls.map(el=>el.labels[0].innerText.replace('*','').trim()).join('|'),
        details:t.left===a.left && t.top>d.bottom && t.height>=96 && t.width===f.getBoundingClientRect().width,
        wa:wa.contains(document.elementFromPoint(w.left+w.width/2,w.top+w.height/2)),
        overflow:document.documentElement.scrollWidth-innerWidth};
    });
    console.log(width,JSON.stringify(result));
    assert.equal(result.labels,'Full name|Company name|Corporate email|Service required|Project details');
    assert(result.columns && result.details && result.wa && !result.overflow && result.cls<0.001 && result.clear);
    assert.equal(result.two,result.width>=432);
    if(width===1440||width===1024){
      const clip=await page.$eval('section.cta',e=>({x:0,y:Math.round(scrollY+e.getBoundingClientRect().top),width:innerWidth,height:Math.ceil(e.getBoundingClientRect().height)}));
      await page.screenshot({path:path.join(dir,'section-'+width+'.png'),clip});
    }
    if(width===390||width===320) await shot('mobile-'+width);
    if(width===1440){
      await shot('default');
      await page.hover('.booking__link');
      await wait(300);
      await shot('hover');
      await page.mouse.move(0,0);
    }
    await page.focus('#f-name');
    for(const selector of ['#f-biz','#f-contact','#f-need','#f-details','#final-form button','.booking__link']){
      await page.keyboard.press('Tab');
      assert(await page.$eval(selector,e=>e.matches(':focus-visible') && getComputedStyle(e).outlineStyle!=='none'),selector);
    }
    if(width===1440){
      await page.click('#final-form button');
      await wait(350);
      await shot('validation');
      await page.reload({waitUntil:'networkidle2'});
      await page.$eval('.cta .formcard',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
      await wait(950);
      await page.click('#f-need');
      await wait(300);
      await shot('dropdown');
      await page.keyboard.press('Escape');
    }
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
