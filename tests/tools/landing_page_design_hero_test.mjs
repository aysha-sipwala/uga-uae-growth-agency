import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8009', slug='landing-page-design', url=origin+'/services/'+slug+'/';
const out=OUT+'/landing-page-design';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-10-Landing-Page-Design-Final.md','utf8').replaceAll('\r','').split('\n');
function snapshot() {
  const hash=createHash('sha256');
  for(const dir of ['pages','public','tests/tools','client-content','.vscode']){
    const base=ROOT+'/'+dir;
    if(!fs.existsSync(base))continue;
    for(const f of fs.readdirSync(base,{recursive:true}).sort()){
      if(fs.statSync(base+'/'+f).isFile())hash.update(dir+'/'+f).update(fs.readFileSync(base+'/'+f));
    }
  }
  return hash.update(fs.readFileSync(ROOT+'/PROJECT_PERSONA.md')).digest('hex');
}
const before=snapshot();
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
// Capture builder writes in a child process so the normal build never touches public/.
const build=(...args)=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`
  import fs from 'node:fs';
import {createHash} from 'node:crypto';
  import {syncBuiltinESMExports} from 'node:module';
  const writes=[];
  fs.writeFileSync=(file,data)=>writes.push([file.pathname.split('/services/').at(-1),data.length]);
  fs.mkdirSync=fs.cpSync=()=>{};
  process.argv.splice(1,0,'build-pages.mjs');
  syncBuiltinESMExports();
  await import('./build-pages.mjs');
  console.log(JSON.stringify(writes));
`,'--',...args],{cwd:ROOT,stdio:'pipe'}));
assert.deepEqual(build().map(x=>x[0]),['growth-strategy/index.html']);
assert.throws(()=>build('--preview-unknown'),/exactly one/);
assert.throws(()=>build('--preview-'+slug,'--preview-seo'),/exactly one/);
for(const previous of ['seo','performance-marketing','lead-generation','conversion-rate-optimisation','crm-automation','brand-strategy','website-design','ui-ux-design']){
  assert.equal(build('--preview-'+previous).at(-1)[0],previous+'/index.html');
}
const html=read(preview+'/services/'+slug+'/index.html');
assert(html.includes('noindex, nofollow'));
assert(!/RESTRICTED_EXAMPLE|PRIVATE_PROVIDER|rel="canonical"|ld\+json|href="\/services\/landing-page-design\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/landing-page-design/"'));
assert.equal((await (await fetch(url)).text()).replaceAll('\r',''),html);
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
  const studio='#promise';
  const check=async i=>{
    const msg=await visible(studio);
    assert(msg.includes(i?'Promise carried through':'Offer missing'),msg);
    assert(msg.includes(i?'Request a visit':'Contact us'));
    assert.equal(await p.$eval('[name=destination]:checked',e=>Number(e.value)),i);
  };
  assert.equal(await p.$eval('.consult-hero .btn',e=>e.href),lines.find(l=>l.includes('destination:')).split('destination: ')[1]);
  await check(1);
  for(const w of widths){
    await size(w);
    const height=()=>p.$eval(studio,e=>e.offsetHeight);
    const initial=await height();
    await p.focus('[name=destination]:checked');
    for(const i of [0,1]){
      await p.keyboard.press('ArrowRight');
      await ready();
      await check(i);
      assert.equal(await height(),initial);
      if(w===1440)await shot(studio,'destination-'+i);
    }
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
    if([1440,390,320].includes(w)){
      await size(w,2300);
      await shot('.consult-hero','hero-'+w);
    }
  }
  await p.setViewport({width:390,height:844,hasTouch:true});
  await visit();
  await tap('[name=destination][value="0"]');
  await check(0);
  assert.equal(await p.$eval(studio,e=>e.getAnimations({subtree:true}).some(a=>a.effect.getTiming().duration>1)),false);
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  const fallback=await visible(studio);
  for(const phrase of ['Promise carried through','Offer missing'])assert(fallback.includes(phrase));
  assert.deepEqual(errors,[]);
  assert.equal(snapshot(),before);
  for(const asset of ['css/landing-page-design.css','js/landing-page-design.js']){
    assert.equal(read(preview+'/'+asset),read(ROOT+'/public/'+asset));
  }
  console.log('PASS isolated preview, production exclusion, eight earlier modes, Hero at 14 widths, keyboard, touch, reduced motion and fallback');
} finally {await browser.close();}
