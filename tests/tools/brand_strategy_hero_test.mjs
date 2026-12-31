import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8006', slug='brand-strategy', url=origin+'/services/'+slug+'/';
const out=OUT+'/brand-strategy';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-07-Brand-Strategy-Final.md','utf8').replaceAll('\r','').split('\n');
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
try {
const build=(...args)=>execFileSync(process.execPath,['build-pages.mjs',...args],{cwd:fixture,stdio:'pipe'});
const previous=['seo','performance-marketing','lead-generation','conversion-rate-optimisation','crm-automation'];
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
  assert(html.includes('noindex, nofollow') && !html.includes('bs-page'));
}
build('--preview-'+slug);
const html=read(preview+'/services/'+slug+'/index.html');
assert.equal(read(fixture+'/tests/.out/'+slug+'-preview/services/'+slug+'/index.html'),html);
assert(!/RESTRICTED_EXAMPLE|PRIVATE_PROVIDER|rel="canonical"|ld\+json|href="\/services\/brand-strategy\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/brand-strategy/"'));
assert.equal(read(fixture+'/public/js/web3forms-config.js'),'PRIVATE_PROVIDER');
fs.mkdirSync(fixture+'/public/services/'+slug);
assert.throws(()=>build(),/stale production/);
fs.renameSync(fixture+'/public/services/'+slug,fixture+'/stale-fixture');
const home=fixture+'/public/index.html';
fs.writeFileSync(home,read(home).replace('<span role="link" aria-disabled="true" data-path="/services/brand-strategy/"','<a href="/services/brand-strategy/"'));
assert.throws(()=>build(),/preview-only/);
console.log('PASS isolated preview, production exclusion, five older modes and builder rejection checks');
assert.equal((await (await fetch(url)).text()).replaceAll('\r',''),html);
} finally {
  fs.rmSync(fixture,{recursive:true});
}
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
  const tap=async sel=>{
    await p.$eval(sel,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
    await ready();
    await p.tap(sel);
    await ready();
  };
  const visible=sel=>p.$eval(sel,e=>e.innerText);
  const all=sel=>p.$$eval(sel,els=>els.map(e=>e.textContent.trim()));
  const buyer='.bs-hotel input[value="1"]', company='.bs-hotel input[value="0"]';
  const state=async value=>{
    assert.equal(await p.$eval('.bs-hotel',e=>e.dataset.state),String(value));
    assert.equal(await p.$eval('.bs-route',e=>!!e.getBoundingClientRect().width),!!value);
    assert((await visible('.bs-hotel .bs-stack')).includes(value?'Keep the hotel operational':'Premium hotel fit-outs'));
  };
  await state(1);
  assert.equal(await p.$eval('.consult-hero .btn',e=>e.href),lines.find(l=>l.includes('destination:')).split('destination: ')[1]);
  assert.equal((await p.$$('.floor')).length,4);
  for(const w of widths){
    await size(w);
    const height=()=>p.$eval('.consult-hero',e=>e.offsetHeight);
    const initial=await height();
    await p.focus(buyer);
    await p.keyboard.press('ArrowLeft');
    await state(0);
    assert.equal(await height(),initial);
    if(w===1440)await shot('.consult-hero','company');
    await p.keyboard.press('ArrowRight');
    await state(1);
    assert(await p.$eval('.bs-building',e=>e.clientWidth<=e.parentNode.clientWidth));
    if([1440,390,320].includes(w)){await size(w,2200);await shot('.consult-hero','hero-'+w);}
  }
  await p.setViewport({width:390,height:844,hasTouch:true});
  await visit();
  await tap(company);
  await state(0);
  await tap(buyer);
  await state(1);
  assert.equal(await p.$eval('.floor',e=>getComputedStyle(e).transitionDuration),'0s');
  await p.setJavaScriptEnabled(false);
  await p.goto(url,{waitUntil:'load'});
  assert((await visible('.bs-hotel')).includes('Keep the hotel operational'));
  assert.deepEqual(errors,[]);
  console.log('PASS perspective, motion, touch, keyboard, fallback and 14 widths');
} finally {await browser.close();}
