import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']});
for(const mode of ['loaded','blocked']){
  const p=await b.newPage();await p.setViewport({width:1440,height:900});
  if(mode==='blocked'){await p.setRequestInterception(true);p.on('request',r=>/\/fonts\//.test(r.url())?r.abort():r.continue());}
  await p.goto(BASE,{waitUntil:'networkidle0'});await p.evaluate('document.fonts.ready');
  const rows=[];
  for(let W=320;W<=1440;W+=2){await p.setViewport({width:W,height:900});
    const r=await p.evaluate(()=>{const cw=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;const off=new Map();
      for(const e of document.querySelectorAll('body *')){const q=e.getBoundingClientRect();if(q.width>0&&q.right>cw+1&&getComputedStyle(e).position!=='fixed'){const k=e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/)[0]:'');off.set(k,Math.max(off.get(k)||0,Math.round(q.right-cw)));}}
      // text clipped inside its own box (single element wider than its scrollWidth box)
      const clip=[];for(const e of document.querySelectorAll('h1,h2,h3,h4,.btn,.tab-btn,.stat__num,.logo__img')){if(e.closest('.visually-hidden'))continue;if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')clip.push(e.tagName.toLowerCase()+(e.className?'.'+String(e.className).split(' ')[0]:'')+':'+(e.scrollWidth-e.clientWidth));}
      return {cw,sw,off:[...off].slice(0,6),clip:clip.slice(0,6)}});
    rows.push({W,...r});}
  console.log('== '+mode);
  // group consecutive widths by sw>cw
  let cur=null;const groups=[];
  for(const r of rows){const bad=r.sw>r.cw||r.clip.length;if(bad){if(!cur){cur={from:r.W,to:r.W,max:r.sw-r.cw,off:new Set(),clip:new Set()};groups.push(cur)}cur.to=r.W;cur.max=Math.max(cur.max,r.sw-r.cw);r.off.forEach(o=>cur.off.add(o[0]+'+'+o[1]));r.clip.forEach(c=>cur.clip.add(c))}else cur=null}
  if (groups.length) process.exitCode = 1;
  console.log('widths checked',rows.length,'| groups with page overflow or clipped heading/button text:',groups.length);
  for(const g of groups)console.log(` ${g.from}-${g.to}px: page ${g.max}px too wide | ${[...g.off].slice(0,5).join(', ')} | clipped: ${[...g.clip].slice(0,4).join(', ')}`);
  await p.close();
}
await b.close();
