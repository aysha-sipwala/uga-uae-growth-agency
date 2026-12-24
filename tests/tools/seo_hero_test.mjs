import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
import {CHROME,OUT} from './lib/env.mjs';

const url='http://localhost:8001/services/seo/';
const out=OUT+'/seo-hero';
fs.mkdirSync(out,{recursive:true});
const browser=await puppeteer.launch({executablePath:CHROME});
try {
  const p=await browser.newPage(), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status());});
  await p.setRequestInterception(true);
  p.on('request',r=>r.method()==='GET' && (r.url().startsWith(new URL(url).origin+'/') || r.url().startsWith('data:'))?r.continue():r.abort());
  for(const width of [1440,390,320,768,1024,1280,1920]){
    await p.setViewport({width,height:1600});
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);
    await p.goto(url,{waitUntil:'load'});
    await p.evaluate(()=>document.fonts.ready);
    const data=await p.evaluate(()=>{
      const q=s=>document.querySelector(s),r=s=>q(s).getBoundingClientRect();
      const hero=q('.consult-hero'), art=r('.search-ecosystem'), copy=r('.consult-split > div');
      const anim=q('.search-pulse').getAnimations()[0];
      const labels=[...hero.querySelectorAll('text')].map(t=>t.getBBox());
      return {
        width:Math.round(r('.consult-split').width),height:Math.ceil(r('.consult-hero').height),
        bottom:Math.ceil(r('.consult-hero').bottom),
        type:['h1','.question','.question + p','.seo-review-note'].map(s=>parseFloat(getComputedStyle(q(s)).fontSize)),
        layout:innerWidth>=960?art.left>copy.right:art.top>copy.bottom,
        fits:document.documentElement.scrollWidth===innerWidth && labels.every(b=>b.x>=0 && b.y>=0 && b.x+b.width<=480 && b.y+b.height<=486) &&
          [...hero.querySelectorAll('*')].every(e=>e instanceof SVGElement || !e.clientWidth || e.scrollWidth<=e.clientWidth+1),
        nav:!!q('#directory [aria-disabled=true][data-path="/services/seo/"]') && !q('a[href="/services/seo/"]'),
        motion:anim?.effect.getTiming().duration===4000 && anim.effect.getTiming().iterations===1,
        target:q('.consult-hero .btn').hash,
        copy:['h1','.question','.question + p','.consult-hero .btn','.seo-review-note'].map(s=>q(s).textContent)
      };
    });
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    assert(await p.$eval('.search-ecosystem',s=>!s.getAnimations({subtree:true}).length));
    await p.screenshot({path:out+'/'+width+'.png',clip:{x:0,y:0,width,height:data.bottom}});
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const axe=await p.evaluate(async()=> (await window.axe.run(document.querySelector('.consult-hero'))).violations.map(v=>v.id));
    await p.focus('.crumb a:last-of-type');
    await p.keyboard.press('Tab');
    const focus=await p.$eval('.consult-hero .btn',e=>document.activeElement===e && e.matches(':focus-visible') && getComputedStyle(e).outlineStyle!=='none');
    const {copy,...stats}=data;
    console.log(width,JSON.stringify({...stats,focus,axe}));
    assert.deepEqual(copy,[
      "SEO agency in Dubai for Google and AI search",
      "A facilities manager looking for an annual AC maintenance contract needs a different page from a tenant who needs a repair today. You might serve both customers and appear in search for only one of them.",
      "UAE Growth Agency helps you find those gaps, improve the pages that matter to your business and track which searches lead to qualified enquiries.",
      "Get my free search visibility review",
      "Tell us one service, its location and the page you want buyers to find. The free review uses public search results. Keep your account details private."
]);
    assert.equal(data.target,'#get-your-uae-growth-blueprint');
    const desktopType=width>=768;
    assert(Math.abs(data.type[0]-Math.min(58,Math.max(36,width*.044)))<.02);
    assert.deepEqual(data.type.slice(1),desktopType?[20,18,16]:[18,16,16]);
    assert(data.layout && data.fits && data.nav && data.motion && focus);
    assert.deepEqual(axe,[]);
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
