import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import {services} from '../../service-routes.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const out='tests/.out/website-integration/wi-02/';
fs.mkdirSync(out,{recursive:true});
const save=(file,data)=>fs.writeFileSync(out+file+'.json',JSON.stringify(data,null,2));
const base='http://localhost:8015';
const routes=['/',...services.map(s=>s.path)];
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu'],protocolTimeout:180000});
const errors=[];
const setup=async()=>{
  const p=await browser.newPage();
  await p.setCacheEnabled(false);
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
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const shots=[1440,768,390,320];
const results=[];
const axe=createRequire(import.meta.url).resolve('axe-core/axe.min.js');
async function measure(p){
  return p.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(done=>setTimeout(done,100));
    const all=q=>Array.from(document.querySelectorAll(q));
    const headings=all('main h1,main h2,main h3,main h4,.crumb').map(x=>x.offsetHeight);
    const links=all('.related-service,.crumb a,.svc h4 a');
    return {
      width:innerWidth,height:innerHeight,headings,
      overflow:document.documentElement.scrollWidth-innerWidth,
      clipped:links.filter(x=>Array.from(x.getClientRects()).some(r=>r.left< -1||r.right>innerWidth+1)).map(x=>x.textContent),
      nested:all('a a,button a,a button,summary a').length,
      empty:all('a').filter(x=>!x.innerText.trim()&&!x.getAttribute('aria-label')&&!x.textContent.trim()).length,
      scripts:all('script[src]').map(x=>x.src),
      styles:all('link[rel=stylesheet]').map(x=>x.href),
      focus:all('a.related-service').every(x=>x.tabIndex===0),
      motion:matchMedia('(prefers-reduced-motion: reduce)').matches,
      spacing:all('.aa-work').map(x=>Math.round(x.querySelector('.aa-ui').getBoundingClientRect().top-x.firstElementChild.getBoundingClientRect().bottom))
    };
  });
}
try{
  for(const [i,route] of routes.entries()){
    const id=String(i).padStart(2,'0');
    const p=await setup();
    const ref=await setup();
    const source=(i<2?'public':'tests/.out/'+services[i-1].slug+'-preview')+route+'index.html';
    // Reference HTML is unchanged. Supply its original shared stylesheet in a separate page.
    await ref.setRequestInterception(false);
    ref.removeAllListeners('request');
    await ref.setRequestInterception(true);
    ref.on('request',r=>{
      if(r.url()===base+route)return r.respond({contentType:'text/html',body:fs.readFileSync(source)});
      if(r.url()===base+'/css/styles.css')return r.respond({contentType:'text/css',body:fs.readFileSync('public/css/styles.css')});
      if(r.url().startsWith(base+'/')||r.url().startsWith('data:'))return r.continue();
      errors.push('reference external');return r.abort();
    });
    for(const tab of [p,ref]){
      await tab.setViewport({width:1920,height:900});
      assert.equal((await tab.goto(base+route)).status(),200);
    }
    assert.equal((await p.reload()).status(),200);
    await p.addScriptTag({path:axe});
    for(const width of widths){
      const viewport={width,height:width<768?844:900};
      await Promise.all([p.setViewport(viewport),ref.setViewport(viewport)]);
      await ref.bringToFront();
      const original=await measure(ref);
      await p.bringToFront();
      const row=await measure(p);
      row.route=route;
      row.originalOverflow=original.overflow;
      row.headingDifferences=row.headings.filter((h,j)=>Math.abs(h-original.headings[j])>1).length;
      delete row.headings;
      if(shots.includes(width)){
        for(const [prefix,tab] of [['page',p],['reference',ref]]){
          await tab.bringToFront();
          await tab.screenshot({path:out+prefix+'-'+id+'-'+width+'.png',fullPage:true});
        }
        const audit=tab=>tab.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
        await p.bringToFront();
        row.axe=await audit(p);
        if(row.axe.some(([rule])=>rule!=='region')){
          await ref.bringToFront();
          if(!await ref.evaluate(()=>!!window.axe))await ref.addScriptTag({path:axe});
          row.previousAxe=await audit(ref);
        }
      }
      results.push(row);
    }
    await p.close();await ref.close();
    save('responsive',results);save('errors',errors);
    console.log(id,results.length);
  }
  assert.equal(results.length,224);
  assert.deepEqual(errors,[]);
  for(const r of results){
    assert(r.overflow<=r.originalOverflow && !r.clipped.length && !r.nested && r.focus && r.motion,JSON.stringify(r));
    assert.equal(new Set(r.scripts).size,r.scripts.length);
    assert.equal(new Set(r.styles).size,r.styles.length);
    for(const gap of r.spacing)assert.equal(gap,14);
    for(const [rule,nodes] of r.axe||[]){
      if(rule==='region' && nodes.every(([n])=>['.sticky','.wa__text'].includes(n)))continue;
      assert(r.previousAxe?.some(([key,old])=>key===rule&&nodes.every(n=>old.some(t=>String(t)===String(n)))),JSON.stringify(r));
    }
  }
}finally{await browser.close()}
