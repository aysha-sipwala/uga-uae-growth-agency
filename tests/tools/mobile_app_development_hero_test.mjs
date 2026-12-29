import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8013', slug='mobile-app-development', url=origin+'/services/'+slug+'/';
const out=OUT+'/mobile-app-development';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-14-Mobile-App-Development-Final.md','utf8').replaceAll('\r','').split('\n');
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
      read(f,...args).replace('data-path="/services/mobile-app-development/"','href="/services/mobile-app-development/"').replace('<span role="link" aria-disabled="true" href="/services/mobile-app-development/"','<a href="/services/mobile-app-development/"'):read(f,...args);
  }
  const exists=fs.existsSync;
  if(process.argv.includes('--stale')){
    process.argv.pop();
    fs.existsSync=f=>String(f).endsWith('/public/services/mobile-app-development/')||exists(f);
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
for(const previous of ['seo','performance-marketing','lead-generation','conversion-rate-optimisation','crm-automation','brand-strategy','website-design','ui-ux-design','landing-page-design','ecommerce-development','custom-software-development']){
  assert(build("--preview-"+previous).every(x=>!x[1]));
  assert.equal(build('--preview-'+previous).at(-1)[0],previous+'/index.html');
}
const html=read(preview+'/services/'+slug+'/index.html');
assert(!html.includes(read(ROOT+'/pages/seo-insight.html').trim()));
assert.deepEqual([...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).sort(),['/js/main.js','/js/mobile-app-development.js','/js/web3forms-config.js']);
assert(html.includes('noindex, nofollow'));
assert(!/RESTRICTED_EXAMPLE|PRIVATE_PROVIDER|rel="canonical"|ld\+json|href="\/services\/mobile-app-development\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/mobile-app-development/"'));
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

  await p.evaluateOnNewDocument(()=>{
    window.shifts=0;
    new PerformanceObserver(list=>{ for(const entry of list.getEntries())if(!entry.hadRecentInput)window.shifts+=entry.value; }).observe({type:'layout-shift',buffered:true});
  });
  await size(1440);await visit();await p.waitForNetworkIdle();
  assert.equal(await p.title(),lines[1].slice(7));
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),lines[2].slice(13));
  const cls=await p.evaluate(()=>window.shifts);
  console.log('Initial CLS',cls);
  assert(cls<0.1);
  await motion('reduce');
  for(const w of widths){
    await size(w);
    await p.evaluate(()=>{
      const e=id=>document.getElementById('ma-'+id);
      const assert=(x,msg)=>{if(!x)throw Error(msg);};
      const initial=e('pay').textContent;
      for(let i=0;i<8;i++){
        e('scenario').selectedIndex=i>>2;
        e('network').selectedIndex=(i>>1)&1;
        e('saved').checked=!!(i&1);
        e('saved').dispatchEvent(new Event('change'));
        assert(e('retrieved').textContent==='Ready to retrieve','invalidation');
        e('retrieve').click();
        const result=e('retrieved').textContent;
        assert(result.includes(i&2?i&1?'unverified':'Unavailable':'Current'),result);
        assert(result.includes(i&4?'JOB-1042':'DXB-2048')===((i&3)!==2),result);
        assert(document.documentElement.scrollWidth<=innerWidth,'overflow');
      }
      e('hero-reset').click();
      assert(!e('scenario').selectedIndex && !e('network').selectedIndex && e('saved').checked,'reset');
      assert(e('pay').textContent===initial,'isolation');
    });
    if([1440,768,390].includes(w))await p.screenshot({path:out+'/'+w+'-hero.png'});
  }
  await p.focus('#ma-retrieve');await p.keyboard.press('Enter');
  assert(await p.$eval('#ma-retrieved',e=>e.textContent.includes('DXB-2048')));
  assert.deepEqual(errors,[]);
  assert.equal(before,snapshot());
  console.log('PASS preview isolation, production guards, hero 8 combinations at 14 widths, reset and keyboard');
} finally {await browser.close()}
