import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8010', slug='website-development', url=origin+'/services/'+slug+'/';
const out=OUT+'/website-development';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-11-Website-Development-Final.md','utf8').replaceAll('\r','').split('\n');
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
      read(f,...args).replace('data-path="/services/website-development/"','href="/services/website-development/"').replace('<span role="link" aria-disabled="true" href="/services/website-development/"','<a href="/services/website-development/"'):read(f,...args);
  }
  const exists=fs.existsSync;
  if(process.argv.includes('--stale')){
    process.argv.pop();
    fs.existsSync=f=>String(f).endsWith('/public/services/website-development/')||exists(f);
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
assert(build('--preview-'+slug).at(-1)[1]);
assert.deepEqual(build().map(x=>x[0]),['growth-strategy/index.html']);
assert.throws(()=>build('--preview-unknown'),/exactly one/);
assert.throws(()=>build('--preview-'+slug,'--preview-seo'),/exactly one/);
for(const previous of ['seo','performance-marketing','lead-generation','conversion-rate-optimisation','crm-automation','brand-strategy','website-design','ui-ux-design','landing-page-design']){
  assert(build("--preview-"+previous).every(x=>!x[1]));
  assert.equal(build('--preview-'+previous).at(-1)[0],previous+'/index.html');
}
const html=read(preview+'/services/'+slug+'/index.html');
assert(!html.includes(read(ROOT+'/pages/seo-insight.html').trim()));
assert.deepEqual([...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).sort(),['/js/main.js','/js/web3forms-config.js','/js/website-development.js']);
assert(html.includes('noindex, nofollow'));
assert(!/RESTRICTED_EXAMPLE|PRIVATE_PROVIDER|rel="canonical"|ld\+json|href="\/services\/website-development\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/website-development/"'));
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
  const secret=lines[105].replace(/\*\*/g,'');
  for(const asset of ['css/website-development.css','js/website-development.js']){
    assert(!read(preview+'/'+asset).includes(secret));
    assert.equal((await fetch(origin+'/'+asset)).status,200);
  }
  assert.equal(html.split(secret).length,2);
  assert.equal(await text('.we h1'),lines[56].slice(2));
  assert.equal(await text('#engineering p strong'),lines[58].replaceAll('**',''));
  assert.equal(await text('#engineering p+p'),lines[60]);
  assert.equal(await p.$eval('#engineering .btn',e=>e.href),'https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=website-development');
  for(const w of widths){
    await size(w);
    const [a,b]=await Promise.all(['.consult-split>div','.we-board'].map(async s=>(await p.$(s)).boundingBox()));
    assert(w>=960?b.x>=a.x+a.width:b.y>=a.y+a.height,w+' layout');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),w+' overflow');
    for(let i=0;i<3;i++){
      const sel='#layers button:nth-child('+(i+1)+')';
      await p.focus(sel);
      await p.keyboard.press('Enter');
      assert(await p.$(sel+'[aria-pressed=true]'));
      assert(await p.$('[data-layer="'+i+'"].we-lit'));
      assert((await text('#layerText')).includes(['under your control','technical foundation','customer experiences'][i]));
      if(w===1440)await shot('#engineering','layer-'+i);
    }
  }
  assert.equal(await p.evaluate(()=>document.querySelector('.we-board').getAnimations({subtree:true}).filter(a=>a.effect.getTiming().duration>1).length),0);
  await p.setViewport({width:390,height:820,hasTouch:true});
  await visit();
  await p.tap('#layers button:last-child');
  assert(await p.$('[data-layer="2"].we-lit'));
  await motion('no-preference');
  await visit();
  await p.waitForSelector('.we-board.we-in');
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert((await text('.we-board')).includes('Website core'));
  assert.deepEqual(errors,[]);
  assert.equal(snapshot(),before);
  for(const asset of ['css/website-development.css','js/website-development.js']){
    assert.equal(read(preview+'/'+asset),read(ROOT+'/public/'+asset));
  }
  console.log('PASS isolated preview, production exclusion, nine earlier modes, Hero at 14 widths, keyboard, touch, reduced motion and fallback');
} finally {await browser.close();}
