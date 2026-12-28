import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8011', slug='ecommerce-development', url=origin+'/services/'+slug+'/';
const out=OUT+'/ecommerce-development';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-12-Ecommerce-Development-Final.md','utf8').replaceAll('\r','').split('\n');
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
  const source=lines.slice(55);
  const plain=s=>s.replace(/^#+ /,'').replaceAll('**','').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const paragraphs=source.filter(s=>s&&!/^(#|\||\d\.|\[)/.test(s)).map(plain);
  async function content(){
    assert.deepEqual(await all('.ec h1,.ec h2,.ec h3:not(summary h3),.ec summary h3 span:nth-child(2)'),source.filter(s=>s.startsWith('#')).map(plain));
    for(const [sel,n] of Object.entries({'h1':1,'h2':9,'h3':7,'p':29,'p strong':1,'ol':1,'ol li':4,'table':2,'thead th':5,'tbody td':17,'details[name=service-faq]':5,'details p':6,'[data-related]':5,'form':0})){
      assert.equal((await all('.ec '+sel)).length,n,sel);
    }
    assert.deepEqual(await all('.ec p'),paragraphs);
    assert.equal(await text('.ec p strong'),lines[74].split('**')[1]);
    assert.deepEqual(await all('.ec ol li'),lines.slice(69,73).map(s=>s.slice(3)));
    const cells=await p.$$eval('.ec th,.ec td',els=>els.map(e=>(e.querySelector('button')||e).textContent.trim()));
    assert.deepEqual(cells,source.filter(s=>s.startsWith('| ')).flatMap(s=>s.split('|').slice(1,-1).map(x=>plain(x.trim()))));
    const refs=[...source.join('\n').matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m.slice(1));
    assert.equal(refs.length,9);assert.equal(new Set(refs.map(x=>x[1])).size,8);
    assert.deepEqual(await p.$$eval('.ec [data-related],.ec a:not(.crumb a)',els=>els.map(e=>[e.textContent.trim(),e.dataset.related||e.getAttribute('href')])),refs);
    assert(!await p.$('.ec a[data-related],#ec-call :is(input,button,select)'));
    assert((await text('.ec-links')).endsWith('or request an Ecommerce Blueprint.'));
    for(const [sel,href] of [['.nav__cta','/#final-form'],['.sticky a','/#final-form'],['.directory__foot a:last-child','/#blueprint-form']]){
      assert.equal(await p.$eval(sel,e=>e.getAttribute('href')),href);
    }
  }
  const id=k=>'#ec-'+k;
  const click=async(...keys)=>{for(const k of keys)await p.$eval(id(k),e=>e.click())};
  const tab=(k,n)=>click(k+' button:nth-child('+(n+1)+')');
  const row=(k,n)=>click(k+' tbody tr:nth-child('+(n+1)+') button');
  const select=(k,n)=>p.$eval(id(k),(e,n)=>{
    if(e.tagName==='SELECT')e.selectedIndex=n;else e.value=n;
    for(const type of ['input','change'])e.dispatchEvent(new Event(type,{bubbles:true}));
  },n);
  const check=async(k,part)=>{
    const actual=await text(id(k));
    assert(actual.includes(part),k+' expected '+part+' got '+actual);
  };
  const capture=(k,name)=>shot(id(k),name);
  const steps=async(k,n)=>{for(let i=0;i<n;i++)await click(k)};
  await size(1440);await content();
  console.log('PASS editorial register, conversion and header routing');
  await steps('pos',5);await check('balance','On hand0Reserved0Available0');await click('hold');await check('stockMsg','Rejected');await click('stockReset');
  await click('hold','pos');await check('cached','4 displayed');await check('balance','Available2');
  await tab('sync',1);await check('cached','2 displayed');await capture('stock','connected');
  await tab('sync',0);await check('cached','4 displayed');
  await click('hold','hold','pos','hold');await check('balance','On hand3Reserved3Available0');await check('stockMsg','Rejected');
  await capture('stock','exhausted');await check('truth','1 available');await click('stockReset');
  for(const [i,count,expected] of [[0,4,'Collected'],[1,1,'sold out'],[2,3,'Released'],[3,2,'Expired'],[4,2,'Awaiting customer'],[5,1,'Inspection pending']]){
    await select('case',i);await capture('life','order-'+i+'-start');
    await click('step');await capture('life','order-'+i+'-event');
    if(i===0){
      await click('step');await check('states','Held');await check('states','Picking requested');
      await click('step');await check('states','Ready for collection');await click('step');await check('states','0 on hand');
    }else if(i===2){
      await click('step');await check('states','Failed');await check('states','Held');await capture('life','before-release');await click('step');
    }else await steps('step',count-1);
    await check('states',expected);await capture('life','order-'+i+'-result');
    if(i===1){
      await click('alt');await check('states','2 available');await capture('life','alternative-selected');await click('step');
      await check('states','1 available');await check('states','Ready for payment');await capture('life','alternative');
    }
    if(i===2||i===3){await click('step');await check('states','1 available');await check('states',i===2?'Failed':'Unpaid')}
    if(i===4){
      await click('sub','refund');await check('states','allocation still required');await capture('life','substitution');
      await click('lifeReset','step','step','refund');await check('states','pending approval');await capture('life','refund-request');
    }
    if(i===5){await click('inspect','inspect');await check('states','1 available');await capture('life','cleared')}
  }
  const reviews=new Set();
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    await row('platforms',i);await select('need',j);await check('platformMsg','Awaiting');
    await click('trace');await check('platformMsg','Proposed checks');
    reviews.add(await text('#ec-tasks'));await capture('platform','platform-'+i+'-'+j);
  }
  assert.equal(reviews.size,9);
  await select('system',0);await check('platformMsg','Awaiting');
  await check('total','1,880');await select('size',1);await select('finish',1);
  await select('area',1);await select('address',1);await select('install',1);
  await check('shopMsg','Saturday');await capture('shopping','installation');
  await select('slot',2);await check('shopMsg','Sunday');await capture('shopping','sunday');
  await select('slot',1);await select('area',2);await check('total','Pending');assert(await p.$('#ec-review:disabled'));
  await capture('shopping','pending-area');await select('area',1);await check('total','2,470');
  await click('review');await check('shopMsg','Building 8');await capture('shopping','english');
  await tab('lang',1);assert(await p.$('#ec-store[dir=rtl][lang=ar]'));
  for(const phrase of ['DT-208','جوز داكن','أبوظبي','102','2,470'])await check('shopMsg',phrase);
  await capture('shopping','arabic');await select('area',2);await check('shopMsg','مراجعة');
  await tab('lang',0);await check('total','Pending');await select('area',1);
  await click('review');await check('shopMsg','Dark walnut');await select('finish',0);
  await check('shopMsg','Ready for a sample review');await click('shopReset');await check('total','1,880');
  console.log('PASS inventory, six order paths, nine platform checks and bilingual store');
  for(const [i,count,expected] of [[0,6,'Merchant records'],[1,6,'Merchant records'],[2,6,'refund decision'],[3,5,'1,920 reconciled'],[4,4,'No settlement'],[5,6,'Unresolved']]){
    await tab('payType',Number(i>=3));await select('journey',i%3);await capture('shipping','ship-'+i+'-start');
    for(let n=1;n<=count;n++){
      await click('next');
      if(n===1&&i<=1)await check('dispatch','Not dispatched');
      if(n===1&&i===1)await check('dispatch','Pending verification');
      if(i===3&&n===3){await check('dispatch','Delivered');await check('dispatch','outstanding')}
      if(i===3&&n===4)await check('dispatch','Remittance pending');
      if(i===2&&n===5){await check('dispatch','PaymentConfirmed');await capture('shipping','prepaid-return')}
      if(i===4&&n===3)await capture('shipping','cod-refused');
      if(n===2||i===3&&n>=3)await capture('shipping','ship-'+i+'-'+n);
    }
    await check(i<2||i===5?'shipMsg':'dispatch',expected);
    if(i===5)await check('dispatch','discrepancy AED 120');
    await capture('shipping','ship-'+i+'-result');
  }
  await p.$$eval('.ec-plan input',els=>els.forEach(e=>e.click()));await check('planning','3/3 planning');await click('shipReset');await check('planning','0/3');
  await row('cases',0);await click('pay','pay');await check('history','Duplicate');await check('tx','1 capture');await capture('lab','double');
  for(const expire of [false,true]){
    await row('cases',1);await click('pay');await check('tx','pending');await capture('lab','delay');
    if(expire)await click('expire');await click('staff','confirm','confirm');await check('tx','A1 confirmed');await check('tx',expire?'review required':'Allocated');
    await capture('lab',expire?'expired-late':'confirmed');
  }
  await row('cases',2);await click('pay');await check('buyer','Basket retained');await check('basket','Sand × 2');
  await capture('lab','declined');await click('retry');await check('tx','A2 pending');await click('confirm');await check('tx','A2 confirmed');await capture('lab','retried');
  for(const [line,quantity,amount] of [[0,0,'450'],[0,1,'900'],[1,0,'1,800']]){
    await row('cases',3);await select('line',line);await select('qty',quantity);
    await click('pay');await check('buyer','requested');await click('approve');await check('buyer','Approved');
    await capture('lab','return-'+line+'-'+quantity);await click('complete','complete');await check('tx',amount+' completed');
    await check('tx','Inspection hold');await capture('lab','partial-'+line+'-'+quantity);await click('restock','restock');await check('tx',(quantity+1)+' restored');
  }
  await click('labReset');await check('tx','0 completed');
  console.log('PASS six fulfilment routes and checkout exception paths');

  await click('order','order','cancel','credit','cutover');await check('moveMsg','Blocked');
  await capture('move','cutover-blocked');await click('reconcile');await check('match','Mismatch');
  await click('transfer','transfer');await check('moveMsg','No duplicates');await capture('move','transfer');
  await click('catalogue');await check('quality','45000 fils');
  await click('reconcile','cutover');await check('moveMsg','Blocked');
  for(let i=0;i<3;i++)await select('url'+i,i+1);
  await click('cutover');await check('moveMsg','readiness reviewed');
  await click('adjust','cutover');await check('moveMsg','Blocked');await check('match','Mismatch');
  await capture('move','stale');await click('transfer','reconcile','cutover');await check('moveMsg','readiness reviewed');
  assert.equal((await all('#ec-old b')).join(),(await all('#ec-new b')).join());
  await check('new','AED 450');await check('new','4 / 3');await check('snapshot','4 / DT-208-O × 2');
  await capture('move','reconciled');await click('moveReset');await check('ledger','No later events');
  await select('role',2);await click('save');await check('teamMsg','denied');await capture('team','denied');
  await select('role',0);await select('name','');await click('save');await check('progress','0/4');await capture('team','invalid-product');
  await select('name','Lounge chair');await select('parent',1);await click('save');await check('progress','0/4');
  await select('parent',0);await click('save');await check('progress','1/4');
  await tab('exercise',1);await select('role',1);await select('end','2027-01-01');await click('schedule');await check('progress','1/4');
  await select('end','2027-02-09');await select('discount',110);await click('schedule');await check('progress','1/4');
  await select('discount',15);await click('schedule');await check('progress','2/4');await check('price','1,530');await capture('team','promotion');
  await tab('exercise',2);await select('role',2);await click('ask','authorise');await check('teamMsg','denied');
  await capture('team','requested');await select('role',3);await click('issue');await check('teamMsg','Invalid');
  await click('authorise');await check('refundState','Approved');await capture('team','approved');
  await click('issue','issue');await check('teamMsg','repeated');await check('refundState','Inspection hold');await check('refundState','900');await check('progress','3/4');
  await tab('exercise',3);await select('role',4);await click('verifyAd');await check('teamMsg','mismatch');await capture('team','mismatch');
  await click('fixAd','receipt');await check('teamMsg','Incomplete');await check('proof','unchecked');
  await click('verifyAd','audit');await check('proof','pending');await select('purchase',1);
  await click('receipt','receipt');await check('teamMsg','Duplicate');await capture('team','duplicate-receipt');
  await click('audit');await check('progress','4/4');await capture('team','reporting');
  await select('landing',0);await check('progress','3/4');await click('teamReset');await check('progress','0/4');
  await tab('exercise',2);await select('returnLine',1);await select('role',2);await click('ask');
  await select('role',3);await click('authorise','issue');await check('refundState','1,800');await capture('team','refund-confirmed');
  await check('metrics','101');await check('exceptions','duplicates4');await check('exceptions','receipts3');
  await click('recover','dedup','baseline');await check('dataMsg','Baseline reviewed');
  await select('dataset',1);await check('metrics','purchases · ledger100');await click('baseline');
  await check('dataMsg','Blocked');await capture('data','equal');await tab('module',1);await check('cohorts','Locked');
  await tab('module',0);await click('dedup','dedup','recover','recover');await check('dataMsg','Review the baseline');
  await click('baseline');await check('dataMsg','Baseline reviewed');await capture('data','matched');
  await tab('module',1);
  for(const [i,parts] of [['64 / 800','8%','36 / 300','12%'],['70 / 700','10%','30 / 400','7.5%'],['65 / 650','10%','35 / 450','7.8%']].entries()){
    await select('dimension',i);for(const part of [...parts,'100 / 1,100','9.1%'])await check('cohorts',part);
    await capture('data','cohorts-'+i);
  }
  await tab('module',2);
  const values=async expected=>{
    assert.deepEqual(await all('#ec-values b'),expected.map(v=>'AED '+v.toLocaleString('en-US')));
    const bars=await p.$$eval('#ec-chart rect',els=>els.map(e=>+e.getAttribute('height')));
    assert.equal(bars.length,5);
    for(let i=0;i<5;i++)assert(Math.abs(bars[i]*expected[0]-bars[0]*Math.abs(expected[i]))<.01);
  };
  await values([168300,-115500,-13800,-400,38600]);await check('dataMsg','20%');await check('dataMsg','-30.7%');
  await capture('data','waterfall');
  await select('promo',1);await values([162000,-94500,-11400,-400,55700]);await capture('data','baseline');
  await select('cancelled',99);await check('metrics','Pending');await select('returned',0);await select('cost',750);
  await values([1800,-1050,-750,0,0]);await capture('data','zero');
  await select('cost',850);await values([1800,-1050,-850,0,-100]);await capture('data','negative');
  await click('dataReset');await tab('module',1);await check('cohorts','9.1%');
  await tab('module',0);await select('dataset',0);await tab('module',1);await check('cohorts','Locked');
  console.log('PASS migration, roles, individual receipts, denominators, margin and waterfall');
  assert(await p.$('#faqs details:first-child[open]'));
  for(let i=2;i<=5;i++){
    const sel='#faqs details:nth-child('+i+')';
    await p.focus(sel+' summary');await p.keyboard.press('Enter');
    assert(await p.$(sel+'[open]'));assert.equal((await all('#faqs details[open]')).length,1);
    await shot('#faqs','faq-'+i);
  }
  await p.keyboard.press('Enter');assert(!await p.$('#faqs details[open]'));
  for(let i=0;i<3;i++){
    const link=(await p.$$('.ec-links a'))[i];await link.focus();assert(await p.$('.ec-links a:focus-visible'));
    await capture('call','contact-'+i);
  }
  await visit();

  const units=['engine','stock','life','platform','shopping','shipping','lab','move','team','data','faqs','call'];
  const evidence=[];
  const audit=async w=>{
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Axe',w,JSON.stringify(findings));
    assert(findings.every(([rule,nodes])=>rule==='region'&&nodes.every(n=>n==='.wa__text'||w<768&&n==='.sticky')));
    return findings;
  };
  const geometry=async w=>{
    const problems=await p.evaluate(()=>{
      const issues=[],rect=e=>e.getBoundingClientRect();
      const seen=e=>e.getClientRects().length&&rect(e).width;
      if(document.documentElement.scrollWidth>innerWidth)issues.push('page');
      for(const e of document.querySelectorAll('.ec button,.ec a,.ec label,.ec .ec-cell,.ec .ec-msg,.ec .btn,.ec summary,.ec svg')){
        if(!seen(e))continue;
        const r=rect(e);
        if(r.left<-.5||r.right>innerWidth+.5||e.clientWidth&&e.scrollWidth>e.clientWidth+2)issues.push(e.id||e.tagName);
      }
      for(const g of document.querySelectorAll('.ec .ec-actions,.ec .ec-tabs,.ec .ec-grid,.ec .consult-split')){
        const items=[...g.children].filter(seen).map(rect);
        if(items.some((a,i)=>items.slice(i+1).some(b=>Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>1)))issues.push(g.className);
      }
      for(const t of document.querySelectorAll('.ec table'))if((getComputedStyle(t).display==='block')!==(innerWidth<=680))issues.push('table');
      for(const s of ['.nav__cta','.wa','#faqs summary','.ec-links a'])if(!seen(document.querySelector(s)))issues.push(s);
      if(innerWidth<960&&rect(document.querySelector('#ec-engine .ec-night')).top<rect(document.querySelector('#ec-engine .btn')).bottom)issues.push('hero');
      return issues;
    });
    assert.deepEqual(problems,[],w+' geometry '+problems);
  };
  for(const w of widths){
    await size(w);await visit();await geometry(w);
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const findings=await audit(w);
    const height=await p.evaluate(()=>document.documentElement.scrollHeight);
    if([1920,1440,1024,768,390,320].includes(w)){
      for(let y=0;y<height;y+=9000)await p.screenshot({clip:{x:0,y,width:w,height:Math.min(height-y,9000)},captureBeyondViewport:true,path:out+'/'+w+'-part-'+(1+y/9000)+'.png'});
      if([1440,390].includes(w))for(const k of units)await shot(k==='faqs'?'#faqs':id(k),w+'-'+k);
    }
    await tab('lang',1);await select('slot',1);await select('install',1);await click('review');
    await check('shopMsg','DT-208');await select('case',4);await click('step','step','sub');
    await tab('payType',1);await select('journey',2);await steps('next',6);
    await tab('module',2);await check('values','38,600');await geometry(w);
    if([320,390,768,1440].includes(w)){
      await audit(w);await capture('shopping','rtl-'+w);await capture('shipping','exception-'+w);
      await capture('data','promotion-'+w);
    }
    evidence.push({width:w,height,findings,english:true,rtl:true});
  }
  fs.writeFileSync(out+'/responsive.json',JSON.stringify(evidence,null,2));
  assert.equal((await all('.ec-enter')).length,0);
  await p.setViewport({width:390,height:840,hasTouch:true});await visit();
  await p.tap('#ec-hold');await check('balance','Available3');await capture('stock','touch-reduced');
  await motion('no-preference');await visit();
  for(const k of units.filter(x=>x!=='faqs')){
    const el=await p.$(id(k)+' [data-sequence]');
    await el.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
    await p.waitForSelector(id(k)+' .ec-enter',{timeout:3500});
  }
  await check('balance','Available4');await check('trail','DXB-1042');
  await check('buyer','Basket ready');await check('progress','0/4');await check('ledger','No later events');
  await p.setJavaScriptEnabled(false);await p.goto(url);await content();
  assert(await p.evaluate(()=>[...document.querySelectorAll('.ec button,.ec input,.ec select')].every(e=>!e.getClientRects().length)));
  await p.click('#faqs details:nth-child(2) summary');assert(await p.$('#faqs details:nth-child(2)[open]'));
  await capture('engine','static');
  assert.deepEqual(errors,[]);
  console.log('PASS 14 widths, RTL, accessibility, touch, keyboard, reduced motion, no script, console');
} finally {await browser.close()}
