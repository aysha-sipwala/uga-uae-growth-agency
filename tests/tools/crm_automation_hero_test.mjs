import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8005', slug='crm-automation', url=origin+'/services/'+slug+'/';
const out=OUT+'/crm-automation';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-06-CRM-and-Automation-Final.md','utf8').replaceAll('\r','').split('\n');
const preview=OUT+'/'+slug+'-preview';
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','');
assert.equal(read(preview+'/js/web3forms-config.js'),'');
for(const file of ['/index.html','/services/growth-strategy/index.html']){
  assert.equal(read(preview+file),read(ROOT+'/public'+file));
}
for(const path of ['/client-content','/services/seo','/css/performance-marketing.css','/js/performance-marketing.js']){
  assert(!fs.existsSync(preview+path));
}
assert(!fs.existsSync(ROOT+'/public/services/'+slug));
const fixture=fs.mkdtempSync(out+'/guard-');
const build=(...args)=>execFileSync(process.execPath,['build-pages.mjs',...args],{cwd:fixture,stdio:'pipe'});
const previous=['seo','performance-marketing','lead-generation','conversion-rate-optimisation'];
for(const f of ['build-pages.mjs','service-routes.mjs','seo.mjs','public/index.html','public/js/main.js','public/css/styles.css','public/css/service.css','pages/growth-strategy.html',
  ...[...previous,slug].flatMap(s=>['pages/'+s+'.html','public/css/'+s+'.css','public/js/'+s+'.js'])]){
  fs.cpSync(ROOT+'/'+f,fixture+'/'+f,{recursive:true});
}
for(const d of ['assets','fonts','images','img'])fs.mkdirSync(fixture+'/public/'+d);
fs.writeFileSync(fixture+'/pages/seo-insight.html','RESTRICTED_EXAMPLE');
fs.writeFileSync(fixture+'/public/js/web3forms-config.js','PRIVATE_PROVIDER');
build();
assert.deepEqual(fs.readdirSync(fixture+'/public/services'),['growth-strategy']);
assert.throws(()=>build('--preview-unknown'),/exactly one/);
for(const s of previous){
  assert.throws(()=>build('--preview-'+s,'--preview-'+slug),/exactly one/);
  build('--preview-'+s);
  const html=read(fixture+'/tests/.out/'+s+'-preview/services/'+s+'/index.html');
  assert(html.includes('noindex, nofollow') && !html.includes('crm-page'));
}
build('--preview-'+slug);
const html=read(preview+'/services/'+slug+'/index.html');
assert.equal(read(fixture+'/tests/.out/'+slug+'-preview/services/'+slug+'/index.html'),html);
assert(!/RESTRICTED_EXAMPLE|PRIVATE_PROVIDER|rel="canonical"|ld\+json|href="\/services\/crm-automation\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/crm-automation/"'));
assert.equal(read(fixture+'/public/js/web3forms-config.js'),'PRIVATE_PROVIDER');
fs.mkdirSync(fixture+'/public/services/'+slug);
assert.throws(()=>build(),/stale production/);
fs.renameSync(fixture+'/public/services/'+slug,fixture+'/stale-fixture');
const home=fixture+'/public/index.html';
fs.writeFileSync(home,read(home).replace('<span role="link" aria-disabled="true" data-path="/services/crm-automation/"','<a href="/services/crm-automation/"'));
assert.throws(()=>build(),/preview-only/);
console.log('PASS isolated preview, production exclusion, four older modes and builder rejection checks');
const browser=await puppeteer.launch({executablePath:CHROME});
const errors=[];
try {
  const p=await browser.newPage();
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(origin+'/')||r.url().startsWith('data:')))return r.continue();
    errors.push('Unexpected request');r.abort();
  });
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status())});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  const motion=value=>p.emulateMediaFeatures([{name:'prefers-reduced-motion',value}]);
  const ready=()=>p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  const visit=async()=>{await p.goto(url,{waitUntil:'load'});await ready()};
  const size=async(width,height=900)=>{await p.setViewport({width,height});await ready()};
  const shot=async(sel,name)=>{
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.screenshot({clip:await (await p.$(sel)).boundingBox(),captureBeyondViewport:true,path:out+'/'+name+'.png'});
  };
  const axe=async()=>p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
  await motion('reduce');
  await visit();
  const text=sel=>p.$eval(sel,e=>e.textContent.trim());
  assert.equal(await p.title(),lines[1].slice(7));
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),lines[2].slice(13));
  assert.equal(await p.$eval('meta[name=robots]',e=>e.content),'noindex, nofollow');
  assert.equal(await text('.crumb'),lines[6].slice(12));
  assert.equal(await text('.consult-tag'),'Grow');
  assert.equal(await text('h1'),lines[56].slice(2));
  assert.deepEqual(await p.$$eval('.consult-hero p',ps=>ps.map(e=>e.textContent)),[lines[58],lines[60]]);
  assert.equal(await p.$eval('.consult-hero .btn',e=>'['+e.textContent+']('+e.href+')'),lines[62]);
  assert.deepEqual(await p.$$eval('.crm-node',els=>els.map(e=>e.textContent)),
    ['Website enquiry','WhatsApp conversation','Sales team','Quotation history']);
  assert.equal(await text('.crm-hub b'),'Customer record');
  assert.equal(await text('.crm-hub span'),'Shared context');
  await axe();
  for(const w of widths){
    await size(w);
    const checks=await p.$eval('.crm-engine',e=>{
      const r=el=>el.getBoundingClientRect(),box=r(e);
      const nodes=[...e.querySelectorAll('.crm-node,.crm-hub')];
      const [top,left,right,bottom,center]=nodes.map(r);
      return [
        e.getAnimations({subtree:true}).length===0,
        top.bottom<center.top && bottom.top>center.bottom && left.right<center.left && right.left>center.right,
        nodes.every(n=>{
          const b=r(n),range=document.createRange();
          range.selectNodeContents(n);
          return b.left>=box.left && b.right<=box.right && parseFloat(getComputedStyle(n).fontSize)>=12 &&
            [...range.getClientRects()].every(t=>t.left>=b.left-1 && t.right<=b.right+1);
        }),
        document.documentElement.scrollWidth===innerWidth,
        [...e.querySelectorAll('svg')].every(s=>r(s).left>=box.left-1 && r(s).right<=box.right+1)
      ];
    });
    assert(checks.every(Boolean),w+' '+checks);
    assert.deepEqual(await p.$eval('.consult-hero',async el=>(await window.axe.run(el)).violations.map(v=>v.id)),[]);
    if([1440,390,320].includes(w)){
      await size(w,2000);
      await shot('.consult-hero','hero-'+w);
    }
    console.log('PASS Hero',w);
  }
  await size(1440);
  await motion('no-preference');
  await visit();
  await p.waitForSelector('.crm-engine.crm-enter');
  const top=await p.$eval('.crm-engine',e=>e.offsetHeight);
  assert(await p.$eval('.crm-engine',el=>el.getAnimations({subtree:true}).length>0));
  await p.waitForFunction(()=>!document.querySelector('.crm-engine').getAnimations({subtree:true}).length,{timeout:7000});
  assert.equal(await p.$eval('.crm-engine',e=>e.offsetHeight),top);
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await ready();
  await p.evaluate(()=>window.scrollTo(0,0));
  await ready();
  assert.equal(await p.$eval('.crm-engine',e=>e.getAnimations({subtree:true}).length),0);
  await p.setJavaScriptEnabled(false);
  await p.goto(url,{waitUntil:'load'});
  assert(await p.$eval('.crm-engine',e=>e.innerText.includes('Shared context') && !e.classList.contains('crm-enter')));
  assert.deepEqual(errors,[]);
  console.log('PASS entrance, no replay and no-script');
} finally {await browser.close();}
