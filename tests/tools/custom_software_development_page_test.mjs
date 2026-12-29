import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8012', slug='custom-software-development', url=origin+'/services/'+slug+'/';
const out=OUT+'/custom-software-development';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-13-Custom-Software-Development-Final.md','utf8').replaceAll('\r','').split('\n');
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

  // Fifteen design units. Both first-release units share a single section.
  // Exercise negative variants that aren't selectable in the approved UI.
  assert(await p.evaluate(()=>{const ids=[...document.querySelectorAll('.cs [id]')].map(e=>e.id);return new Set(ids).size===ids.length;}));
  const sourceJS=fs.readFileSync(ROOT+'/public/js/'+slug+'.js','utf8');
  const logic=sourceJS.slice(sourceJS.indexOf('  const report ='),sourceJS.indexOf('  const desktop=matchMedia'));
  const {at,authority,grants,record,actors,gate,decide,observe,reconcile,scopePlan}=Function(
    '"use strict";'+logic+';return {at,authority,grants,record,actors,gate,decide,observe,reconcile,scopePlan}')();
  const active=grants[0],r=record(2,4600),d=decide(r,actors[0]);
  assert.equal(authority(active.actor,r,active.start),'DEL-008');
  assert.equal(authority(active.actor,r,active.end),null);
  for(const patch of [{site:'Dubai A'},{scope:'Read'},{actor:'Unrelated'}])
    assert.equal(authority(active.actor,r,at,[{...active,...patch}]),null);
  for(const patch of [{site:'Dubai A'},{request:'Other'},{contract:'CTR-305'},{revision:4},{amount:4200},{version:1},{actor:actors[1]},{mandate:null}])
    assert(!gate(r,{...d,...patch}).ok,JSON.stringify(patch));
  assert(gate(r,decide(r,active.actor)).ok);
  assert(!gate(r,{...decide(r,active.actor),time:active.end}).ok);
  assert(Object.isFrozen(r)&&Object.isFrozen(d));
  for(const legacy of [true,false]){
    const run=[0,1,2,3,4,5].map(i=>observe(i,legacy));
    assert.deepEqual(run,[5,4,3,2,1,0].map(i=>observe(i,legacy)).reverse());
  }
  const local=Object.freeze({source:'Accounting',id:'INV-1042',rev:8,status:'Paid'});
  for(const patch of [{rev:7},{rev:8},{source:'CRM'},{event:'seen'},{id:'Other'}]){
    const update={...local,rev:9,event:'fresh',...patch};
    assert(!reconcile(local,update,new Set(['seen'])).apply);
    assert.equal(local.rev,8);
  }
  assert(reconcile(local,{...local,rev:9,event:'fresh'},new Set()).apply);
  assert(!reconcile(local,null,new Set()).apply);
  const mappings=new Set();
  for(let n=0;n<81;n++){
    const config=[27,9,3,1].map(v=>Math.floor(n/v)%3);
    const [rules,systems,migration,testing]=config;
    const plan=scopePlan(config);
    const required=systems||migration?2:rules?1:0;
    assert.equal(plan.needed,required);
    assert.equal(!!plan.missing.length,testing<required);
    assert.deepEqual(plan.rows.map(row=>row.work),['conditions',...['contracts','delegates'].slice(0,rules),
      ...['identity','reconcile'].slice(0,systems),...['mapping','provenance'].slice(0,migration)]);
    mappings.add(JSON.stringify(plan.rows));
  }
  assert.equal(mappings.size,27);
  const units={'01':'#cs-engine','02':'#cs-brief','03':'#cs-compare','04A':'.cs-cap:nth-of-type(2)',
    '04B':'.cs-cap:nth-of-type(3)','04C':'.cs-cap:nth-of-type(4)','04D':'.cs-cap:nth-of-type(5)',
    '05':'#cs-discovery','06A':'#cs-release','06B':'#cs-versions','07':'#cs-review','08':'#cs-ownership','09':'#cs-investment','10':'#faqs','11':'#cs-consult'};
  const plain=s=>s.replace(/^#+ |^- /,'').replaceAll('**','').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  async function content(){
    const cards=await p.$$eval('#cs-brief article',els=>els.map(e=>[
      e.querySelector('h3').innerText,e.querySelector('p').innerText,e.querySelector('.cs-example').innerText,e.querySelector('.cs-material').innerText
    ]));
    assert.equal(cards.length,3);
    for(const [i,[title,body,example,guide]] of cards.entries()){
      assert.equal(title+' '+body,plain(lines[68+i*2]));
      for(const term of [['REQ-1042','Sharjah Building B','V1 approved','V2 · AED 4,600','spending limit','Who must approve the revised estimate?'],
        ['contract-specific approval limits','Request screens','Candidate for review','Contract records','technical verification'],
        ['Customer portal','Air conditioning fault','REQ-1042 pending','Staff workspace','handle exceptions']][i])assert(example.includes(term),term);
      assert(guide.includes(['recent exception','source code','staff responsibilities'][i]));
    }
    assert.equal(await p.$('#cs-brief :is(button,input,select,a)'),null);
    const pageText=(await p.$eval('.cs',e=>e.innerText)).replace(/\s+/g,' ');
    for (const n of [57,59,61,63,67,69,71,73,75,77,86,88,90,92,94,96,98,100,102,104,106,108,110,111,112,113,115,117,119,121,123,125,127,134,136,138,140,142,144,146,148,150,152,154,156,158,160,162,164,186,188]) {
      assert(pageText.includes(plain(lines[n-1])), 'Editorial line '+n);
    }
    assert.deepEqual(await p.$$eval('.cs :is(th,td)',els=>els.map(e=>e.textContent.trim())),
      [79,81,82,83,84].flatMap(n=>lines[n-1].split('|').slice(1,-1).map(s=>plain(s.trim()))));
    assert.deepEqual(await p.$$eval('#faqs summary span:nth-child(2),#faqs p',els=>els.map(e=>e.textContent)),
      [166,168,170,172,174,176,178,180,182,184].map(n=>plain(lines[n-1])));
    assert.equal(await p.$$eval('.cs form,.cs iframe',els=>els.length),0);
    const links=[65,190,192].flatMap(n=>[...lines[n-1].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>[m[1],m[2]]));
    assert.deepEqual(await p.$$eval('.cs a:not(.crumb a)',els=>els.map(e=>[e.textContent,e.getAttribute('href')])),links);
    assert(pageText.includes('under Custom web apps.'));
    assert.deepEqual(await p.$$eval('.cs [data-related]',els=>els.map(e=>e.dataset.related)),['/services/crm-automation/','/services/ai-automation/','/services/ui-ux-design/','/services/mobile-app-development/']);
    assert.deepEqual(await p.$$eval('.cs-steps li',els=>els.map(e=>e.textContent)),lines.slice(128,132).map(s=>s.slice(3)));
    assert.equal(await p.$$eval('.cs > section',els=>els.length),11);
    assert.equal(await p.$$eval('.cs-work',els=>els.length),9);
  }
  assert.equal(await p.title(),'Custom Software Development in Dubai | UAE Growth Agency');
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),'Scope a portal, booking system, SaaS product or internal tool. Discuss a first release and compare custom development with improving your current software.');
  assert.deepEqual(await p.$$eval('.cs :is(h1,h2,h3)',els=>els.map(e=>e.tagName)),[57,67,69,71,73,75,88,90,94,98,102,106,117,121,134,144,150,158,164,166,170,174,178,182,186].map(n=>[69,71,73].includes(n)?'H3':'H'+lines[n-1].split(' ')[0].length));
  await content();
  // Resolve lazy shared brand assets before taking the simulation traffic baseline.
  await size(1440);
  await p.evaluate(async()=>{
    for(const img of document.querySelectorAll('img[loading="lazy"]')){
      img.loading='eager';
      if(img.currentSrc || img.src)await img.decode();
    }
  });
  await p.waitForNetworkIdle();
  const clicks=async(...ids)=>p.evaluate(list=>list.forEach(x=>document.querySelector('#cs-'+x).click()),ids);
  const choose=async(id,i)=>p.$eval('#cs-'+id,(e,i)=>{e.selectedIndex=i;e.dispatchEvent(new Event('change'))},i);
  const check=async(id,s)=>assert((await text('#cs-'+id)).includes(s),id+' expected '+s);
  await p.evaluate(()=>{
    window.writes=[];
    Storage.prototype.setItem=function(k){window.writes.push(k)};
    window.requests=performance.getEntriesByType('resource').length;
  });
  await size(1440);
  await p.evaluate(()=>{
    const e=id=>document.querySelector('#cs-'+id);
    const tab=(id,i)=>e(id).querySelectorAll('button')[i].click();
    const choose=(id,i)=>{e(id).selectedIndex=i;e(id).dispatchEvent(new Event('change'))};
    const click=id=>e(id).click(), read=id=>e(id).textContent;
    function expect(ok,label){if (!ok) throw Error(label)}
    const decisions=['Configuration candidate','Review supported','Verify subscription','Controlled integration','Reconciliation','Verify interfaces','Test configuration','Scope focused','Review requirements','SaaS discovery','Define customer','Review alternatives'];
    for(let i=0;i<4;i++){
      tab('cases',i);
      expect(!read('decision')&&e('evidence').selectedIndex===(i===3?1:2),'default');
      for(let j=0;j<3;j++){
        choose('evidence',j);
        expect(!read('decision'),'invalidated');
        click('assess');
        expect(read('decision').startsWith(decisions[3*i+j]),'decision '+i+j);
      }
    }
    for(let i=0;i<4;i++){
      tab('cases',i);
      expect(e('evidence').selectedIndex===2&&read('decision').startsWith(decisions[3*i+2]),'draft');
    }
    click('clear');
    expect(!read('decision')&&e('evidence').selectedIndex===2,'clear');
    for(let r=0;r<4;r++){
      tab('roles',r);
      if(r===3) expect(!/AED|approval|1045|1041/i.test(read('records')),'supplier disclosure');
      for(let t=0;t<3;t++) for(let a=0;a<4;a++){
        choose('target',t);choose('request',a);
        expect(read('permission').startsWith('Pending'),'invalidate');
        click('access');
        const reason=t===2?'Organisation':![[0,1],[0],[1],[1]][r].includes(t)?'Scope':
          ![[0,1],[0,2],[0,2],[0,3]][r].includes(a)?'Role':'';
        expect(read('permission').startsWith(reason?'Denied · '+reason:'Permitted'),'permissions '+r+t+a);
        expect(read('permission').includes('Limit · '+(reason||a!==2?'Not applicable':'Pass')),'limit');
        expect(!/REQ|AED/.test(read('permission')),'leak');
      }
    }
    choose('target',3);choose('request',3);click('access');
    expect(read('permission').startsWith('Denied · Scope'),'unassigned same site');
    click('again');click('access');
    expect(read('permission').startsWith('Permitted'),'portal reset');
    for(const [values,want] of [[{},'30 minutes short'],[{pickup:2},'Eligible'],[{branch:0},'Eligible'],[{back:1,pickup:2},'Blocked'],
        [{condition:1},'Inspection Pending'],[{condition:2},'Inspection Fail'],[{pickup:4},'overlap'],[{pickup:3},'Eligible'],[{pickup:6},'Eligible']]){
      click('default');
      for(const [id,i] of Object.entries(values)) choose(id,i);
      click('plan');
      expect((read('rental')+read('lanes')).includes(want),want);
    }
    choose('transfer',6);choose('branch',0);
    expect(!read('rental')&&e('transfer').disabled,'branch');
    choose('branch',1);choose('back',2);choose('clean',5);choose('inspect',3);choose('duration',2);
    expect(e('transfer').value==='80'&&read('lanes').includes('12:40 · Sharjah 14:00'),'arrival');
    click('default');choose('pickup',4);click('busy');click('plan');
    expect(read('rental').startsWith('Eligible'),'reservation off');
    click('default');click('plan');
    expect(read('rental').includes('Transfer')&&read('lanes').includes('10:50 · Sharjah 11:30'),'default rental');
    const order=i=>tab('orders',i);
    const date=s=>{e('date').value=s;e('date').dispatchEvent(new Event('change'))};
    choose('action',3);choose('deadline',1);date('2027-02-28');order(1);
    expect(read('investigation').includes('2087')&&e('action').selectedIndex===1,'buyer');
    order(0);
    expect(e('action').selectedIndex===3&&e('deadline').selectedIndex===1&&e('date').value==='2027-02-28','retention');
    choose('filter',1);
    expect(e('orders').childElementCount===2,'risk');
    choose('filter',2);
    for(const id of [2084,2087,2091]){
      expect(read('investigation').includes(id),'filter transition');
      click('assign');
    }
    expect(read('investigation').includes('No matching')&&read('totals').includes('In progress 3'),'empty');
    choose('filter',0);
    for(let i=0;i<3;i++){
      order(i);click('record');
      const history=read('investigation');
      expect(history.includes(['Alternative supply investigated','Delivery confirmation requested','Delay escalated'][i]),'activity');
      for(const id of ['record','assign'])e(id).dispatchEvent(new Event('click'));
      expect(read('investigation')===history,'duplicate');
      date('2027-03-01');click('confirm');
      expect(read('notice').includes('Choose'),'invalid');
      date(i?'2027-01-20':'2027-02-28');click('confirm');
      expect(read('investigation').includes('Delivery not recorded'),'unresolved');
    }
    expect(read('totals').includes('In progress 0 · Revised dates confirmed 3')&&read('counts').includes('3 overdue'),'counts');
    expect(read('permission').startsWith('Permitted'),'portal preserved');
  });
  await shot(units['04C'],'orders-history');
  await shot(units['04B'],'blocked-rental');
  await clicks('ops-reset','assign','record');
  await check('investigation','Revised date requested');
  await clicks('ops-reset');
  await check('totals','Unassigned 3');
  for(const i of [1,2,3]){
    await choose('identity',i);await clicks('grant');await check('session','No grant');
  }
  await choose('identity',0);await choose('scope',1);await clicks('grant');await check('session','No grant');
  await choose('scope',0);await clicks('grant','attempt');await check('diagnosis','09:42');
  const immutable=await text('#cs-session');
  await choose('time',2);await clicks('grant');await choose('identity',2);await clicks('revoke');
  assert.equal(await text('#cs-session'),immutable);
  await clicks('again');await check('diagnosis','09:42');
  await shot(units['04D'],'diagnostic');
  for(const tenant of [0,1,2])for(let i=0;i<5;i++){
    await choose('tenant',tenant);await choose('op',i);await clicks('attempt');
    if(i||tenant)assert.equal(await text('#cs-diagnosis'),'Denied');
    else await check('diagnosis','09:42');
  }
  await shot(units['04D'],'denied');
  await choose('tenant',0);await choose('op',0);await clicks('quarter','attempt');await check('diagnosis','09:42');
  await clicks('quarter');assert.equal(await text('#cs-diagnosis'),'');
  await clicks('attempt','half');await check('diagnosis','Denied');
  assert.equal((await text('#cs-log')).match(/Expiry/g).length,1);
  await check('log','10:30 · Clock');
  await check('log','Support Agent 07 · C · Export customer data · Denied');
  await clicks('cloud-reset',...Array(55).fill('half'));await choose('time',0);
  await clicks('grant','attempt');await check('diagnosis','09:42');
  await clicks('quarter','grant');await check('session','Expired');
  await clicks('cloud-reset','grant','attempt','revoke');
  assert.equal(await text('#cs-diagnosis'),'');
  await clicks('grant','attempt');await check('session','Revoked');await check('diagnosis','Denied');
  await clicks('cloud-reset');assert.equal(await text('#cs-log'),'');
  for(const [i,key] of ['PM-01','INT-01','FR-01','AT-01'].entries()){
    await p.$$eval('#cs-docs button',(bs,i)=>bs[i].click(),i);await check('document',key);
    await clicks('related');await check('document',['FR-01','FR-01','AT-01','PM-01'][i]);
  }
  await clicks('prev');await check('document','Not executed');await check('document','AT-01.2 · BR-03');
  await clicks('next');await check('document','PM-01');
  for(const [i,label] of ['Investigate','separate integration','controlled file'].entries()){
    await choose('finding',i);await check('dependency',label);
  }
  await clicks('next','docs-reset');await check('document','PM-01');await check('dependency','Investigate');
  await check('rental','Blocked');
  assert(await p.$('#faqs details:first-child[open]'));
  await p.focus('#faqs details:nth-child(2) summary');await p.keyboard.press('Enter');
  assert(await p.$('#faqs details:nth-child(2)[open]'));
  assert.equal(await p.$$eval('#faqs details[open]',els=>els.length),1);
  // Run the full state matrices through the rendered controls.
  await p.evaluate(()=>{
    const e=id=>document.getElementById('cs-'+id);
    const read=id=>e(id).textContent;
    const has=(id,s)=>{if(!read(id).includes(s))throw Error(id+' expected '+s+' got '+read(id));};
    const check=(condition,name)=>{if(!condition)throw Error(name);};
    const fire=(...ids)=>ids.forEach(id=>e(id).click());
    const choose=(id,i)=>{e(id).selectedIndex=i;e(id).dispatchEvent(new Event('change'));};
    const tab=(id,i)=>e(id).querySelectorAll('button')[i].click();
    const force=id=>e(id).dispatchEvent(new Event('click'));
    const initial=read('approvals'),hero=read('result');
    choose('site',1);fire('attach');has('engineer-result','Wrong site');
    check(e('validate').disabled&&!e('attach').disabled,'wrong site');
    fire('engineer-reset');choose('offer',1);fire('attach','validate');
    check(e('approve').disabled&&e('return').disabled,'limit');
    force('approve');has('outcome','blocked');
    fire('revise');choose('offer',2);fire('attach','validate','approve');
    has('outcome','V3 · AED 4,200');has('outcome','satisfied');
    for(const action of ['approve','return'])for(let i=0;i<4;i++){
      fire('engineer-reset','attach','validate');
      check(e('offer').disabled && e('site').disabled,'lock');
      choose('manager',i);fire(action);
      if(i%2){
        has('engineer-result','Denied');has('outcome','blocked');
        choose('manager',0);fire(action);
      }
      const history=read('operations');
      force(action);check(read('operations')===history,'duplicate decision');
      has('operations','APR-1042-V1');
      if(action==='approve')has('outcome','satisfied');
      else{
        has('outcome','blocked');fire('revise');choose('offer',2);fire('attach','validate','approve');
        has('operations','REV-1042-V2');has('operations','APR-1042-V3');
      }
      check(read('result')===hero&&read('approvals')===initial,'independent release');
    }
    const first=read('operations');
    fire('eligibility');has('gate','Eligible');
    fire('create','eligibility');has('gate','Blocked');has('gate','Version · Fail');
    force('create');has('version-metrics','V2');
    for(const i of [1,3]){choose('approver',i);fire('authorise');has('lab-message','Denied');has('version-metrics','1 recorded');}
    choose('approver',2);fire('authorise','eligibility','authorise');has('gate','Eligible');has('approvals','DEL-008');
    has('version-metrics','2 recorded');choose('proposed',1);has('gate','Eligible');
    fire('create','authorise','eligibility');has('gate','Blocked');has('gate','Spending limit · Fail');
    choose('proposed',2);fire('create');has('gate','Pending');has('estimates','V4 · AED 4,200');
    has('approvals',initial.replace('Current','Historical'));
    check(!e('older').parentElement.hidden,'complete history');
    fire('lab-reset');check(read('approvals')===initial&&read('operations')===first,'lab reset');
    tab('views',1);has('supervisor-view','V2');has('agreement','historical');
    const docs=read('document');
    fire('accept');has('acceptance','Blocked');fire('run');has('score','1 failed');
    fire('test-0');has('test-evidence','Not run');fire('run-all','accept');has('score','5 passed · 1 failed');has('acceptance','Blocked');
    const legacy=read('executions');
    tab('builds',1);has('score','6 not run');fire('run-all');has('score','6 passed');
    choose('acceptor',1);fire('accept');has('acceptance','Denied');
    choose('acceptor',0);fire('accept');has('accepted','ACC-M1-002');
    const accepted=read('executions');fire('accept');check(accepted===read('executions'),'duplicate acceptance');
    tab('builds',0);check(read('executions')===legacy,'build isolation');has('accepted','No acceptance');
    tab('builds',1);has('accepted','ACC-M1-002');fire('run');has('accepted','No acceptance');has('executions',accepted);
    fire('accept');has('accepted','ACC-M1-003');fire('prototype-reset');has('accepted','ACC-M1-003');
    fire('verify-reset');has('score','6 not run');has('test-evidence','AT-01.2');check(!read('executions')&&docs===read('document'),'verification reset');
    for(let i=0;i<4;i++){
      tab('sources',i);fire('apply');has('sync-result',['Verified status applied','Quarantine','Duplicate','unverified'][i]);
      has('current-record',['Paid','CUS-208','Inspection complete','V2 pending'][i]);
      const history=read('updates');fire('apply');check(history===read('updates'),'idempotence');
    }
    tab('sources',0);has('current-record','rev8');
    const historic=read('original-approval');
    choose('admin',1);fire('assign-role');has('employee','Sharjah');has('role-change','Denied');
    choose('admin',0);
    for(let i=0;i<4;i++){
      choose('new-role',i);fire('assign-role');
      check(!read('permission-result'),'stale permission');
      for(let j=0;j<5;j++){
        choose('operation',j);fire('permission-test');
        has('permission-result',[[0,2],[1,2],[2],[]][i].includes(j)?'Permitted':'Denied');
      }
      const log=read('role-log');fire('assign-role');
      check(read('role-log')===log&&read('original-approval')===historic,'role history');
    }
    for(let i=0;i<6;i++){
      check(e('asset').selectedIndex===i,'asset navigation');
      choose('discussion',1);has('progress','1 require');choose('discussion',2);
      if(i<5)fire('asset-next');
    }
    has('progress','checklist complete');fire('asset-prev');choose('discussion',0);has('progress','5/6');
    fire('role-reset');has('employee','Sharjah');has('progress','5/6');has('current-record','rev8');
    fire('sync-reset');has('current-record','Unpaid');fire('handover-reset');has('progress','0/6');
    const baseline=e('queue').closest('.cs-work').querySelector('.cs-manual').textContent;
    for(let i=0;i<4;i++){
      tab('queue',i);has('disposition','Pending');fire('analyse','estimate-review');
      has('change-log','Marked');const details=read('impact-detail');has('impact-detail','4. ');
      fire('defer');force('defer');force('analyse');
      check(read('impact-detail')===details&&read('change-log')==='Assessed\n\nMarked for estimate review\n\nDeferred','request history');
    }
    for(let i=0;i<4;i++){tab('queue',i);has('disposition','Deferred');}
    check(e('queue').closest('.cs-work').querySelector('.cs-manual').textContent===baseline,'R1');
    const radio=i=>e('options').querySelectorAll('input')[i].click();
    const defaultProfile=read('profile');
    fire('factor-next','factor-prev');
    for(let n=0;n<81;n++){
      const config=[27,9,3,1].map(v=>Math.floor(n/v)%3);
      config.forEach((v,i)=>{tab('factors',i);radio(v);});
      const [rules,systems,migration,testing]=config;
      const blocked=testing<(systems||migration?2:rules?1:0);
      fire('review-scope');has('coverage',blocked?'Blocked':'Ready');
      const profile=read('profile').split('\n').slice(0,3).join('\n');
      if(blocked){
        fire('cover');has('profile',profile);has('coverage','Review required');
        fire('review-scope');has('coverage','Ready');
      }
      tab('factors',0);radio((rules+1)%3);has('coverage','Review required');
    }
    fire('scope-reset');check(read('profile')===defaultProfile,'scope reset');has('disposition','Deferred');
    fire('impact-reset');has('disposition','Pending');
    check(read('operations')===first,'repair independent');
    fire('engineer-reset');has('outcome','V2 · AED 4,600');
  });
  assert.deepEqual(await p.evaluate(()=>[window.writes,localStorage.length,sessionStorage.length,
    performance.getEntriesByType('resource').slice(window.requests).map(r=>r.name)]),[[],0,0,[]]);
  await p.focus('#cs-attach');
  assert(await p.$eval('#cs-attach',b=>b.matches(':focus-visible')&&getComputedStyle(b).outlineStyle!=='none'));
  await p.keyboard.press('Enter');
  await clicks('validate','approve');
  await check('outcome','satisfied');
  await shot('#cs-release','approval-success');
  await clicks('create','eligibility');
  await shot('#cs-versions','revision-blocked');
  await choose('approver',3);await clicks('authorise');
  await shot('#cs-versions','expired-rejected');
  await clicks('run-all','accept');await shot('#cs-review','defect');
  await p.click('#cs-builds button:nth-child(2)');
  await clicks('run-all','accept');await check('accepted','ACC-M1-002');
  await shot('#cs-review','accepted');
  await clicks('apply');await shot('#cs-ownership','reconciled');
  await clicks('analyse','estimate-review','defer');await shot('#cs-investment','change-deferred');
  await clicks('lab-reset');await shot('#cs-versions','reset');
  const audit=async w=>{
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Axe',w,JSON.stringify(findings));
    assert(findings.every(([rule,nodes])=>rule==='region'&&nodes.every(n=>n==='.wa__text'||w<768&&n==='.sticky')));
    return findings;
  };
  async function geometry(w){
    const problems=await p.evaluate(()=>{
      const issues=[];
      if(document.documentElement.scrollWidth>innerWidth)issues.push('page');
      for(const e of document.querySelectorAll('.cs *')){
        if(!e.clientWidth)continue;
        const r=e.getBoundingClientRect();
        if(r.left<-.5||r.right>innerWidth+.5||e.scrollWidth>e.clientWidth+2)issues.push(e.id||e.className||e.tagName);
        if(e.matches('button,select,summary,.btn')&&r.height<44)issues.push('target '+e.id);
      }
      return issues;
    });
    assert.deepEqual(problems,[],w+' geometry '+problems);
  }
  const evidence=[];
  for(const w of widths){
    await size(w);await visit();await geometry(w);
    assert.deepEqual(await p.$eval('#cs-docs-reset',b=>{
      const r=b.getBoundingClientRect();
      return [r.top-b.previousElementSibling.getBoundingClientRect().bottom,b.nextElementSibling.getBoundingClientRect().top-r.bottom];
    }),[16,24]);
    assert(await p.$eval('#cs-inspector',e=>innerWidth>767 || e.previousElementSibling?.id==='cs-test-1'));
    if([1440,1024,768,390,320].includes(w)){
      for(const key of ['06A','06B','07','08','09'])await shot(units[key],w+'-'+key);
    }
    const layout=await p.$$eval('#cs-brief article',cards=>cards.map(card=>{
      const rect=e=>e.getBoundingClientRect();
      const nodes=[...card.children].map(rect);
      return {width:card.offsetWidth,top:rect(card).top,bottom:rect(card).bottom,panel:nodes[3].top,
        gaps:nodes.slice(1).map((r,i)=>r.top-nodes[i].bottom)};
    }));
    for(const [i,c] of layout.entries()){
      assert(c.gaps.every(g=>g>=0&&g<=14),w+' card spacing');
      if(w>960){
        assert(Math.abs(c.width-layout[0].width)<=1 && c.top===layout[0].top && c.panel===layout[0].panel);
      }else if(i)assert(c.top>layout[i-1].bottom);
    }
    if([1440,1024,768,390,320].includes(w))await shot('#cs-brief',w+'-brief');
    const obscured=await p.evaluate(()=>{
      const blocked=[];
      for(const e of document.querySelectorAll('.cs :is(button,summary,a,select,input)')){
        if(!e.clientWidth||e.disabled)continue;
        e.scrollIntoView({block:'center',behavior:'instant'});
        const r=e.getBoundingClientRect();
        if(!e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))blocked.push(e.id||e.tagName);
      }
      window.scrollTo({top:0,behavior:'instant'});
      return blocked;
    });
    assert.deepEqual(obscured,[],w+' sticky clearance '+obscured);
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const findings=await audit(w);
    const height=await p.evaluate(()=>document.documentElement.scrollHeight);
    if([1440,390].includes(w)){
      await p.screenshot({fullPage:true,path:out+'/'+w+'-full.png'});
      for(const [unit,selector] of Object.entries(units))await shot(selector,w+'-'+unit);
    }
    await clicks('attach','validate','approve','create','authorise','eligibility','run-all','apply','assign-role','analyse');
    await clicks('evaluate','assess','access','plan','assign','record','grant','attempt','prev');
    await geometry(w);
    if([1440,390].includes(w))await audit(w);
    await p.evaluate(()=>document.documentElement.dir='rtl');
    await geometry(w);
    evidence.push({width:w,height,findings,rtl:true});
  }
  fs.writeFileSync(out+'/responsive.json',JSON.stringify(evidence,null,2));
  await p.setViewport({width:390,height:840,hasTouch:true});await visit();
  await p.tap('#cs-evaluate');await check('result','New approval');
  await p.tap('#cs-test-4');
  assert(await p.$eval('#cs-inspector',e=>e.previousElementSibling.id==='cs-test-4'));
  await p.tap('#cs-run');await check('test-evidence','Historical record unchanged');
  await p.tap('#cs-attach');await check('attached','Attached');
  await p.setJavaScriptEnabled(false);await p.goto(url);await content();
  assert(await p.evaluate(()=>[...document.querySelectorAll('.cs button,.cs input,.cs select')].every(e=>!e.getClientRects().length)));
  await p.click('#faqs details:nth-child(2) summary');assert(await p.$('#faqs details:nth-child(2)[open]'));
  await p.setViewport({width:320,height:840,hasTouch:true});await geometry(320);
  assert.deepEqual(errors,[]);
  console.log('PASS 15 design units, 81 profiles, candidate evidence, access, revisions and reconciliation, 14 widths, RTL layout, touch, keyboard, reduced motion, static content.');
} finally {await browser.close()}
