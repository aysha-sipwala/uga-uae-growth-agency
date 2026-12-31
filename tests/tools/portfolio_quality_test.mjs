import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const mode=process.argv[2]||'after',dir='tests/.out/pf06r4/'+mode+'/',rows=[];
fs.mkdirSync(dir,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
try{
 const p=await browser.newPage();
 await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.setRequestInterception(true);
 const base='http://localhost:'+(mode==='before'?8021:8024);
 p.on('request',r=>r.url().startsWith(base+'/')||r.url().startsWith('data:')?r.continue():r.abort());
 for(let i=0;i<=8;i++){
  const requested=new Set();
  const track=r=>requested.add(new URL(r.url()).pathname);
  p.on('request',track);
  await p.goto(base+'/portfolio/'+(i?'study-0'+i+'/':''));
  await p.evaluate(async()=>{await document.fonts.ready;const more=document.querySelector('#archive [data-more]');for(let n=0;n<7&&more&&!more.hidden;n++)more.click()});
  for(const width of [1440,1920,768,390,320]){
   await p.setViewport({width,height:width>800?960:820});
   await new Promise(r=>setTimeout(r,120));
   if(!i){
    await p.evaluate(()=>{const more=document.querySelector('#archive [data-more]');for(let n=0;n<7&&more&&!more.hidden;n++)more.click()});
    const cards=await p.$$('#archive article');
    assert.equal(cards.length,mode==='before'?25:20);
    for(const [j,card] of cards.entries()){
     await card.evaluate(async el=>{const more=document.querySelector("#archive [data-more]");for(let n=0;n<7&&el.hidden;n++)more.click();el.scrollIntoView({block:'center'});await el.querySelector('img').decode()});
     const clip=await card.evaluate(el=>{const r=el.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,width:r.width,height:r.height}});
     assert(clip.width>0&&clip.height>0);
     if(width===1440||[10,19,9].includes(j))await p.screenshot({clip,captureBeyondViewport:false,path:dir+'card-'+j+'-'+width+'.png'});
     const row=await card.evaluate(el=>{const a=el.querySelector('img');return {id:a.dataset.full.split('/').pop(),box:[a.width,a.height],thumb:[a.naturalWidth,a.naturalHeight],fit:getComputedStyle(a).objectFit}});
     if(mode==='after'){
      const frame=await card.$eval('.pf-frame',el=>[el.clientWidth,el.clientHeight]);
      assert(Math.abs(frame[0]/1.6-frame[1])<1&&row.fit==='cover'&&row.box.every((v,k)=>v<=row.thumb[k]+1),JSON.stringify({frame,row}));
      row.frame=frame;
     }
     assert(!await card.evaluate(el=>el.hidden));rows.push({...row,width,card:j});
    }
   }
   for(const b of await p.$$(i?'.pf-show [data-view]':'#archive [data-view]')){
    const expected=await b.evaluate(el=>el.closest('article').querySelector('img').dataset.full);
    if(mode==='after'&&width===1440)assert(!requested.has(expected));
    await b.evaluate(el=>{if(el.closest('.pf-show'))el.closest('article').querySelector('button').click();el.click()});
    const dialog=await p.$('dialog');
    const row=await dialog.evaluate(async d=>{const a=d.querySelector('img');await a.decode();return {id:a.src.split('/').pop(),box:[a.width,a.height],native:[a.naturalWidth,a.naturalHeight],scroll:d.scrollHeight-d.clientHeight,overflow:d.scrollWidth-d.clientWidth}});
    assert(await dialog.$eval('img',a=>a.getAttribute('src'))===expected);
    if(mode==='after'&&row.scroll>0)assert(await dialog.evaluate(d=>{d.scrollTop=d.scrollHeight;return d.scrollTop>0&&d.querySelector('button').getBoundingClientRect().top>=0}));
    await dialog.evaluate(d=>d.scrollTop=0);
    rows.push({...row,width});
    if(mode==='after')assert(row.box.every((x,j)=>x<=row.native[j])&&row.overflow===0&&Math.abs(row.box[1]-row.box[0]*row.native[1]/row.native[0])<2);
    if(width===1440||['8.webp','22.webp','120.webp','74.webp'].includes(row.id))await dialog.screenshot({captureBeyondViewport:false,path:dir+row.id+'-'+width+'.png'});
    await p.keyboard.press('Escape');await p.waitForSelector('dialog',{hidden:true});
   }
   fs.writeFileSync(dir+'rows.json',JSON.stringify(rows));
  }
  p.off('request',track);
 }
 for(const width of [1440,1920,768,390,320])assert.equal(new Set(rows.filter(x=>x.width===width&&x.native).map(x=>x.id)).size,mode==='before'?35:30);
 console.log('PASS',rows.length);
}finally{await browser.close()}
