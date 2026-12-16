import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
let bad=0,n=0;
for (const mode of ['reduce','dev']) { const p=await b.newPage(); if(mode==='reduce') await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.setViewport({width:320,height:800}); await p.goto(BASE+(mode==='dev'?'?dev':''),{waitUntil:'networkidle0'});
 for (let w=320; w<=1440; w+=4) { await p.setViewport({width:w,height:800}); const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,W:document.documentElement.clientWidth,clip:[...document.querySelectorAll('.trust__set:first-child .trust__logo')].some(l=>l.getBoundingClientRect().right>document.documentElement.clientWidth+0.5)})); n++; if(r.sw>r.W||r.clip){bad++; console.log(mode,w,JSON.stringify(r));} }
 await p.close(); }
console.log('static-row sweep (reduced motion and ?dev), every 4px 320 to 1440:',n,'widths, problems:',bad);
await b.close();
