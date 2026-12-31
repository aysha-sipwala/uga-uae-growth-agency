import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const mode=process.argv[2]||'after',dir='tests/.out/pf06r4/mosaic/',rows=[];
fs.mkdirSync(dir,{recursive:true});
assert(['before','after'].includes(mode));
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
try{
 const p=await browser.newPage();
 await p.setCacheEnabled(false);
 await p.setRequestInterception(true);
 const base='http://localhost:'+(mode==='before'?8021:8024);
 p.on('request',r=>r.url().startsWith(base+'/')||r.url().startsWith('data:')?r.continue():r.abort());
 await p.goto(base+'/portfolio/');
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('.pf-mosaic img')].map(x=>x.decode()))});
 await new Promise(r=>setTimeout(r,800));
 const m=await p.$('.pf-mosaic');
 for(const width of [1920,1440,1024,768,390,320]){
  await p.setViewport({width,height:1300});
  for(let i=0;i<(mode==='before'?4:8);i++){
   await m.evaluate((m,i)=>{
    const buttons=[...m.querySelectorAll('button')];
    buttons[i%4].click();
    if(i>=4) buttons.forEach((x,j)=>{const slot=(j+i)%4;x.dataset.slot=slot;x.ariaPressed=String(!slot);x.style.order=slot});
   },i);
   await p.evaluate(()=>Promise.all(document.querySelector('.pf-mosaic').getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{}))));
   const name=mode+width+'-'+i;
   await m.screenshot({path:dir+name+'.png'});
   const tiles=await m.evaluate(m=>[...m.querySelectorAll('button')].map(t=>{
    const img=t.querySelector('img'),s=getComputedStyle(img),r=t.getBoundingClientRect(),a=m.getBoundingClientRect();
    return {slot:t.dataset.slot,x:Math.round(r.left-a.left)+2,y:Math.round(r.top-a.top)+2,w:t.clientWidth,h:t.clientHeight,img:[img.width,img.height],natural:[img.naturalWidth,img.naturalHeight],fit:s.objectFit,pos:s.objectPosition};
   }));
   assert(tiles.every(t=>t.fit==='cover'&&t.img[0]===t.w&&t.img[1]===t.h));
   rows.push({name,width,i,tiles});
   await m.evaluate(m=>m.querySelectorAll('img').forEach(x=>x.style.visibility='hidden'));
   await m.screenshot({path:dir+name+'-control.png'});
   await m.evaluate(m=>m.querySelectorAll('img').forEach(x=>x.style.visibility=''));
  }
  await m.evaluate(m=>m.querySelectorAll('button').forEach(x=>x.style.order=''));
 }
 fs.writeFileSync(dir+mode+'.json',JSON.stringify(rows));
 console.log(rows.length,rows[4].tiles[1]);
}finally{await browser.close()}
