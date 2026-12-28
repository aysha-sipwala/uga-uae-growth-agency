import {createRequire} from 'node:module';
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
  const all=sel=>p.$$eval(sel,els=>els.map(e=>e.textContent.trim()));
  const plain=s=>s.replace(/^#+ /,'').replaceAll('**','').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const source=lines.slice(56);
  assert.deepEqual(await all('.we h1,.we h2,.we h3:not(summary h3),.we summary h3 span:nth-child(2)'),source.filter(s=>s.startsWith('#')).map(plain));
  assert.deepEqual(await all('.we p'),[59,61,67,69,71,75,84,88,90,92,94,98,100,102,106,108,112,114,116,120,122,131,135,137,143,147,151,155].map(n=>plain(lines[n-1])));
  for(const [,s] of source.join('\n').matchAll(/\*\*(.+?)\*\*/g))assert((await all('.we strong')).includes(s));
  const cells=await p.$$eval('.we th,.we td',els=>els.map(e=>(e.querySelector('button')||e).textContent.trim()));
  assert.deepEqual(cells,source.filter(s=>s.startsWith('| ')).flatMap(s=>s.split('|').slice(1,-1).map(x=>x.trim())));
  const refs=[...source.join('\n').matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m.slice(1));
  assert.deepEqual(await p.$$eval('.we [data-related],.we a:not(.crumb a)',els=>els.map(e=>[e.textContent.trim(),e.dataset.related||e.getAttribute('href')])),refs);
  assert.equal((await all('.we [data-related]')).length,5);
  assert(!await p.$('.we form,.we a[data-related],#consultation .we-paper :is(button,a,input)'));
  assert.equal((await all('#consultation .we-item')).length,3);
  const check=async(id,s)=>assert((await text('#'+id)).includes(s),id+' expected '+s+' got '+await text('#'+id));
  const click=async(...ids)=>{for(const id of ids)await p.$eval('#'+id,e=>e.click())};
  const tab=(id,n)=>click(id+' button:nth-child('+n+')');
  const select=(id,i)=>p.$eval('#'+id,(e,i)=>{
    e.selectedIndex=i;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));
  },i);
  await size(1440);
  for(const id of ['layers','paths','presets']){
    const values=new Set();
    for(const n of [1,2,3]){
      await tab(id,n);
      values.add(await text('#'+({layers:'layerText',paths:'question',presets:'breakdown'})[id]));
      if(id==='paths'&&n===2)await shot('#pathways','rebuild');
      if(id==='presets')await shot('#scope','scope-'+n);
    }
    assert.equal(values.size,3);
  }
  const before=await text('#breakdown');
  await select('req0',await p.$eval('#req0',e=>e.selectedIndex?0:1));
  assert.notEqual(await text('#breakdown'),before);
  await tab('support',2);await check('terms','changes the brief');
  await tab('support',1);await check('terms','fails');
  for(let i=1;i<=4;i++){
    await click('platforms tbody tr:nth-child('+i+') button','advance','advance','advance');
    await check('advance','Reset');await click('advance');await check('stage','Ready');
  }
  await check('platformMap','Shared content');
  await tab('modes',1);await check('architecture','One platform');
  await tab('modes',2);await check('architecture','API');await shot('#platforms','headless');
  await tab('gallery',2);assert.equal((await all('.we-tile')).length,2);
  await tab('gallery',3);await check('tiles','No projects');await shot('#publishing','empty');
  await click('clear');assert.equal((await all('.we-tile')).length,8);
  await p.$eval('#title',e=>e.value='');
  await click('publish');await check('cmsStatus','Enter');
  await click('resetCms','publish','verify');await check('cmsStatus','3 of 3');
  for(const id of ['industry','service','connection']){
    await select(id,1);await click('verify');await check('cmsStatus','Publish again');
  }
  await click('publish','verify');await check('cmsStatus','stale');await shot('#cms','stale');
  await click('fix','verify');await check('cmsStatus','Publish again');
  await click('publish','verify');await check('cmsStatus','3 of 3');await check('destinations','Hospitality');await check('destinations','Structural design');
  assert(!(await text('div#destinations')).includes('MEP engineering'));
  await shot('#cms','published');
  await click('send','send','receipt');await check('crmStatus','1 enquiry for C-18');await check('crmStatus','Search');await shot('#crm','matched');
  for(const n of [1,2]){
    await select('fault',n);await click('send','receipt');await check('crmStatus',n===1?'Missing':'No destination');
  }
  await shot('#crm','offline');await click('repair','repair','receipt');await check('crmStatus','1 enquiry');
  await click('request','confirm');await check('bookingStatus','No matching');await shot('#connections','requested');
  await click('reserve','confirm');await check('bookingStatus','Verified');await shot('#connections','reserved');
  await tab('availability',2);await click('openTool','testTool');await check('toolStatus','Incomplete');await shot('#reliability','failure');
  await click('recover','testTool');await check('toolStatus','Incomplete');
  for(const n of [1,2]){
    await tab('device',n);await click('testTool');await check('toolStatus','Incomplete');
    await click('openTool','back','testTool');await check('toolStatus',n===1?'Desktop journey verified':'Mobile journey verified');
  }
  await shot('#reliability','recovered');await check('bookingStatus','Verified');await check('cmsStatus','3 of 3');
  for(let n=1;n<=5;n++){
    await tab('inventory',n);await click('testRoute');await check('trace','Verified');
    if(n===3){
      await select('routeMode',1);await click('testRoute');await check('trace','Failed');await shot('#migration','incorrect');
      await click('fixRoute');await check('trace','Untested');await click('testRoute');
      assert(await p.$('#customerView [lang=ar][dir=rtl]'));await shot('#migration','corrected');
    }
    await click('switchLang');await check('trace','Verified');
  }
  await select('switchMode',1);await click('testRoute','switchLang');await check('trace','Service mismatch');
  await click('fixRoute','testRoute','switchLang');await check('trace','Verified');
  await click('auditQuote','authorize');await check('deliveryStatus','Blocked');await check('releaseStatus','Blocked');await shot('#release','blocked');
  await click('fixQuote','stageCheck','authorize');await check('releaseStatus','Blocked');
  await click('auditQuote');await check('deliveryStatus','Verified');
  await click('authorize');await check('releaseStatus','Blocked');
  await click('publicCheck','authorize');await check('releaseStatus','authorised');await shot('#release','released');
  await click('rollback');await check('rollbackStatus','Blocked');
  await click('preserve','rollback');await check('ledger','reconciled');await shot('#gate','retained');
  await click('resetRelease','resetCms','resetTool','resetBooking','resetCrm','resetRoutes');
  await check('ledger','No new');await check('trace','Untested');await check('bookingStatus','No request');
  for(const n of [2,3,1]){
    const sel='#faqs details:nth-child('+n+') summary';
    await p.focus(sel);await p.keyboard.press('Enter');
    assert(await p.$('#faqs details:nth-child('+n+')[open]'));
    assert.equal((await all('#faqs details[open]')).length,1);
    if(n===2)await shot('#faqs','expanded');
  }
  assert((await all('.we [role=status]')).length>=10);
  await p.keyboard.press('Tab');
  assert(await p.evaluate(()=>document.activeElement.matches(':focus-visible')));
  console.log('PASS content, simulations, recovery, keyboard, consultation');
  await visit();
  await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
  for(const w of widths){
    await size(w);
    const height=await p.evaluate(()=>document.documentElement.scrollHeight);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),w+' overflow');
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Layout and axe',w,JSON.stringify(findings));
    assert(findings.every(([,nodes])=>nodes.every(n=>/wa__text|sticky/.test(n))));
    if([1920,1440,1024,768,390,320].includes(w)){
      for(let y=0;y<height;y+=9000)await p.screenshot({clip:{x:0,y,width:w,height:Math.min(height-y,9000)},captureBeyondViewport:true,path:out+'/'+w+'-part-'+(1+y/9000)+'.png'});
      if([1440,390].includes(w))for(const id of ['engineering','pathways','platforms','publishing','connections','reliability','migration','release','scope','faqs','consultation'])await shot('#'+id,w+'-'+id);
    }
  }
  await p.setViewport({width:390,height:860,hasTouch:true});
  await visit();
  await p.tap('#paths button:nth-child(2)');await check('question','difficult');
  await tab('inventory',3);await click('testRoute');await shot('#migration','rtl-mobile');
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert.equal((await all('.we p')).length,28);
  assert.equal((await all('.we table')).length,2);
  assert.equal((await all('.we details')).length,3);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log('PASS 14 widths, touch, fallback and console');
} finally {await browser.close()}
