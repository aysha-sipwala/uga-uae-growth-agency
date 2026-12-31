import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const all=JSON.parse(fs.readFileSync('client-content/portfolio-private/projects-r.json'));
const manifest=JSON.parse(fs.readFileSync('client-content/portfolio-private/manifest-r4.json'));
const inventory=all.filter(p=>!manifest.withheld.includes(p.id));
assert.equal(inventory.length,20);
fs.mkdirSync('tests/.out/pf06r4/',{recursive:true});
const b=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
try{
const p=await b.newPage();
await p.setRequestInterception(true);
p.on('request',r=>r.url().startsWith('http://localhost:8024/')||r.url().startsWith('data:')?r.continue():r.abort());
await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
for(const width of [1440,768,390,320]){
 await p.setViewport({width,height:950});
 await p.goto('http://localhost:8024/portfolio/');
 await p.evaluate(()=>document.fonts.ready);
 const count=await p.evaluate(data=>{
  const a=document.querySelector('#archive'),sel=a.querySelector('select'),more=a.querySelector('[data-more]');
  let n=0;
  for(const [i,t] of [...a.querySelectorAll('.pf-tabs button')].entries()){
   t.click();
   for(const option of sel.options){
    sel.value=option.value;sel.dispatchEvent(new Event('change'));
    const matches=data.filter(x=>(!i||x.tags.includes(i-1))&&(!sel.value||x.industry===sel.value)).map(x=>x.title);
    const batch=innerWidth<640?4:6;
    for(let limit=batch;limit<40;limit+=batch){
      const titles=[...a.querySelectorAll('article:not([hidden]) h3')].map(x=>x.textContent);
      if(JSON.stringify(titles)!==JSON.stringify(matches.slice(0,limit))||more.hidden!==(limit>=matches.length))throw Error('filter mismatch');
      if(more.hidden)break;more.click();
    }
    n++;
   }
  }
  a.querySelector('[data-clear]').click();return n;
 },inventory);
 console.log(width,count);
 for(const phase of ['initial','complete']){
  const clip=await p.evaluate(async phase=>{
   const a=document.querySelector('#archive'),more=a.querySelector('[data-more]');
   if(phase==='complete')while(!more.hidden)more.click();
   await Promise.all([...a.querySelectorAll('article:not([hidden]) img')].map(x=>{x.loading='eager';return x.decode()}));
   document.activeElement.blur();
   scrollTo({top:0,behavior:'instant'});
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   const r=a.getBoundingClientRect();return {x:0,y:r.top+scrollY,width:innerWidth,height:phase==='complete'?r.height:Math.min(r.height,1150)};
  },phase);
  await p.screenshot({path:'tests/.out/pf06r4/'+phase+width+'.png',clip,captureBeyondViewport:true});
 }
}
}finally{await b.close()}
