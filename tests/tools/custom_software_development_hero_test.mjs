import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8012', slug='custom-software-development', url=origin+'/services/'+slug+'/';
const out=OUT+'/custom-software-development';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-13-Custom-Software-Development-Final.md','utf8').replaceAll('\r','').split('\n');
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
  const secret=fs.readFileSync('pages/website-development-insight.html','utf8').trim();
  if(process.argv.includes('--active')){
    process.argv.pop();
    const read=fs.readFileSync;
    fs.readFileSync=(f,...args)=>String(f).endsWith('/public/index.html')?
      read(f,...args).replace('data-path="/services/custom-software-development/"','href="/services/custom-software-development/"').replace('<span role="link" aria-disabled="true" href="/services/custom-software-development/"','<a href="/services/custom-software-development/"'):read(f,...args);
  }
  const exists=fs.existsSync;
  if(process.argv.includes('--stale')){
    process.argv.pop();
    fs.existsSync=f=>String(f).endsWith('/public/services/custom-software-development/')||exists(f);
  }
  const writes=[];
  fs.writeFileSync=(file,data)=>writes.push([file.pathname.split('/services/').at(-1),data.includes(secret)]);
  fs.mkdirSync=fs.cpSync=()=>{};
  process.argv.splice(1,0,'build-pages.mjs');
  syncBuiltinESMExports();
  await import('./build-pages.mjs');
  console.log(JSON.stringify(writes));
`,'--',...args],{cwd:ROOT,stdio:'pipe'}));
assert.throws(()=>build('--active'),/preview-only/);
assert.throws(()=>build('--stale'),/preview-only/);
assert(build().every(x=>!x[1]));
assert(!build('--preview-'+slug).at(-1)[1]);
assert(build('--preview-website-development').at(-1)[1]);
assert.deepEqual(build().map(x=>x[0]),['growth-strategy/index.html']);
assert.throws(()=>build('--preview-unknown'),/exactly one/);
assert.throws(()=>build('--preview-'+slug,'--preview-seo'),/exactly one/);
for(const previous of ['seo','performance-marketing','lead-generation','conversion-rate-optimisation','crm-automation','brand-strategy','website-design','ui-ux-design','landing-page-design','ecommerce-development']){
  assert(build("--preview-"+previous).every(x=>!x[1]));
  assert.equal(build('--preview-'+previous).at(-1)[0],previous+'/index.html');
}
const html=read(preview+'/services/'+slug+'/index.html');
assert(!html.includes(read(ROOT+'/pages/seo-insight.html').trim()));
assert.deepEqual([...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).sort(),['/js/custom-software-development.js','/js/main.js','/js/web3forms-config.js']);
assert(html.includes('noindex, nofollow'));
assert(!/RESTRICTED_EXAMPLE|PRIVATE_PROVIDER|rel="canonical"|ld\+json|href="\/services\/custom-software-development\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/custom-software-development/"'));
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

  assert(!html.includes(read(ROOT+'/pages/website-development-insight.html').trim()));
  for(const f of ['css/custom-software-development.css','js/custom-software-development.js','js/web3forms-config.js']){
    const response=await fetch(origin+'/'+f);
    assert.equal(response.status,200);
    assert.equal((await response.text()).replaceAll('\r',''),f.includes('config')?'':read(ROOT+'/public/'+f));
  }
  assert.equal(await text('.cs h1'),lines[56].slice(2));
  const result=()=>text('#cs-result');
  assert.equal(await result(),'Awaiting evaluation');
  for(const [i,expected] of ['New approval required','Approval denied','Reconciliation required','Eligible for release'].entries()){
    await p.select('#cs-scenario',await p.$eval('#cs-scenario',(e,i)=>e.options[i].value,i));
    assert.equal(await result(),'Awaiting evaluation');
    await p.focus('#cs-evaluate');
    await p.keyboard.press('Enter');
    assert((await result()).startsWith(expected));
    await shot('#cs-engine','decision-'+i);
  }
  await p.click('#cs-restart');
  assert.equal(await result(),'Awaiting evaluation');
  assert.equal(await p.$eval('#cs-scenario',e=>e.selectedIndex),0);
  const stages=()=>p.$$eval('.cs-stage',els=>els.map(e=>{
    const c=getComputedStyle(e);
    return [c.animationName,c.animationDuration,c.animationDelay];
  }));
  for(const w of widths){
    await size(w);
    assert((await stages()).every(a=>a[0]==='none'));
    assert(await p.evaluate(()=>{
      const [a,b]=[...document.querySelector('.cs-hero').children].map(e=>e.getBoundingClientRect());
      return innerWidth>960 ? Math.abs(a.top-b.top)<1&&Math.abs(a.width/(a.width+b.width)-.45)<.01 : b.top>=a.bottom;
    }),String(w));
  }
  await motion('no-preference');
  await visit();
  assert.deepEqual(await stages(),['0s','0.4s','0.8s'].map(t=>['cs-arrive','0.4s',t]));
  assert(await p.$eval('#cs-evaluate',e=>!e.disabled));
  assert.deepEqual(errors,[]);
  assert.equal(snapshot(),before);
  console.log('PASS preview isolation, protected snapshot, 4 outcomes, motion, keyboard and 14 widths');
} finally {await browser.close()}
