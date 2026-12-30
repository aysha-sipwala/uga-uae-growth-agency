import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import {services} from '../../service-routes.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const out='tests/.out/website-integration/wi-02/';
fs.mkdirSync(out,{recursive:true});
const save=(file,data)=>fs.writeFileSync(out+file+'.json',JSON.stringify(data,null,2));
const base='http://localhost:8015';
const routes=['/',...services.map(s=>s.path)];
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu'],protocolTimeout:180000});
const errors=[];
const setup=async()=>{
  const p=await browser.newPage();
  p.setDefaultTimeout(90000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(base+'/')||r.url().startsWith('data:')))return r.continue();
    errors.push('Unexpected '+r.resourceType());
    return r.abort();
  });
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  return p;
};
const hits=[];
try{
  const p=await setup();
  for(const [i,path] of routes.entries()){
    await p.goto(base+path);
    for(const width of [1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320]){
      await p.setViewport({width,height:width<768?844:900});
      await p.keyboard.press("Tab");
      const row=await p.evaluate(async i=>{
        await document.fonts.ready;
        const blocked=[],focus=[],links=[];
        const inspect=x=>{
          x.scrollIntoView({block:'center',behavior:'instant'});
          const pieces=Array.from(x.getClientRects()).filter(r=>r.width&&r.height);
          const mid=x.getBoundingClientRect();
          const union=x.contains(document.elementFromPoint(mid.x+mid.width/2,mid.y+mid.height/2));
          links.push([x.textContent,pieces.length,union]);
          if(!pieces.length||pieces.some(r=>!x.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))))blocked.push(x.textContent);
          x.focus({preventScroll:true});
          if(document.activeElement!==x||getComputedStyle(x).outlineStyle==='none')focus.push(x.textContent);
        };
        if(i){
          for(const x of document.querySelectorAll('main a[href^="/services/"],.crumb a')){
            if(x.closest('.pm-deck')){
              document.querySelectorAll('[name=pm-channel]')[1].click();
              await new Promise(resolve=>setTimeout(resolve,500));
            }
            const d=x.closest('details');
            if(d)d.open=true;
            inspect(x);
          }
        }else{
          for(const group of ['grow','design','build']){
            document.querySelector('#tab-'+group).focus();
            document.querySelector('#tab-'+group).click();
            await new Promise(resolve=>setTimeout(resolve,160));
            for(const x of document.querySelectorAll('#panel-'+group+' .svc h4 a'))inspect(x);
          }
        }
        return {i,width:innerWidth,links,blocked,focus};
      },i);
      hits.push(row);
    }
    save('hit-tests',hits);
  }
  assert.deepEqual(errors,[]);
  assert.equal(hits.length,224);
  assert(hits.every(r=>!r.blocked.length&&!r.focus.length));
}finally{await browser.close()}
