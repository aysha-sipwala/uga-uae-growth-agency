import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8014', slug='ai-automation', url=origin+'/services/'+slug+'/';
const out=OUT+'/ai-automation/aa-01';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];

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
      read(f,...args).replace('data-path="/services/ai-automation/"','href="/services/ai-automation/"').replace('<span role="link" aria-disabled="true" href="/services/ai-automation/"','<a href="/services/ai-automation/"'):read(f,...args);
  }
  const exists=fs.existsSync;
  if(process.argv.includes('--stale')){
    process.argv.pop();
    fs.existsSync=f=>String(f).endsWith('/public/services/ai-automation/')||exists(f);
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
for(const previous of ['seo','performance-marketing','lead-generation','conversion-rate-optimisation','crm-automation','brand-strategy','website-design','ui-ux-design','landing-page-design','ecommerce-development','custom-software-development','mobile-app-development']){
  assert(build("--preview-"+previous).every(x=>!x[1]));
  assert.equal(build('--preview-'+previous).at(-1)[0],previous+'/index.html');
}
const html=read(preview+'/services/'+slug+'/index.html');
assert(!html.includes(read(ROOT+'/pages/seo-insight.html').trim()));
assert(html.includes('noindex, nofollow'));
assert.equal(html.match(/data-related=/g).length,3);
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
try{
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setRequestInterception(true);
 page.on('request',r=>r.url().startsWith(origin)?r.continue():r.abort());
 assert.equal((await page.goto(url)).status(),200);
 const results=await page.evaluate(()=>{
  const root=document.querySelector('[data-unit="01"]');
  const click=name=>Array.from(root.querySelectorAll('button')).find(b=>b.innerText.startsWith(name)).click();
  return Array.from({length:6},(_,n)=>{
   click('Reset');
   const select=root.querySelector('select');
   select.selectedIndex=n%3;select.dispatchEvent(new Event('change',{bubbles:true}));
   click('Extract enquiry');click('Verify extracted');
   const verified=root.innerText;
   click(n<3?'Approve draft':'Return to staff');
   return [verified,root.innerText];
  });
 });
 results.forEach(([v,t],i)=>{
  assert(v.includes(['References agree','Reference conflict','Insufficient information'][i%3]));
  assert(t.includes(i<3?'Draft approved':'Returned for manual handling'));
  assert(t.includes('Pending review 0'));
 });
 assert.deepEqual(errors,[]);
 assert.equal(snapshot(),before);
 console.log('Hero 6/6, isolation, production exclusion and protected snapshots passed');
}finally{await browser.close()}
