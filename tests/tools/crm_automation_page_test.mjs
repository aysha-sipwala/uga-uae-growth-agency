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
  const visible=sel=>p.$eval(sel,e=>e.innerText);
  const all=sel=>p.$$eval(sel,els=>els.map(e=>e.textContent.trim()));
  const plain=t=>t.replace(/^#+ |^\d\. /,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const body=lines.slice(56);
  const titles=body.filter(l=>/^#{1,2} /.test(l)).map(plain);
  const sec='.crm-page > section';
  assert.equal(await p.$$eval(sec,els=>els.length),11);
  assert.deepEqual(await all('.crm-page h1,.crm-page h2'),titles);
  assert.deepEqual(await all('.crm-module > h3'),[95,105,111,117].map(i=>plain(lines[i])));
  assert.deepEqual(await all('.crm-steps li'),lines.slice(86,90).map(plain));
  assert.deepEqual(await all('.faq-panel summary span:nth-child(2)'),[155,159,163,167,171].map(i=>plain(lines[i])));
  assert.deepEqual(await all('.faq-panel details p'),[157,161,165,169,173].map(i=>lines[i]));
  const cells=i=>lines[i].split('|').slice(1,-1).map(s=>s.trim());
  assert.deepEqual(await all('.crm-platforms thead th'),cells(97));
  for(const [i,n] of [99,100,101].entries()){
    const row=await p.$$eval('.crm-platforms tbody tr',(els,k)=>[...els[k].children].map(e=>[e.lastChild.textContent,e.headers]),i);
    assert.deepEqual(row,cells(n).map((value,k)=>[value,k?'crm-row'+i+' crm-col'+k:'crm-col0']));
  }
  const prose=body.filter(l=>l&&!/^[#|[]|^\d\. /.test(l)).map(plain);
  const paragraphs=await all('.crm-page p');
  for(const t of prose)assert(paragraphs.includes(t),t.slice(0,45));
  const refs=[...body.join('\n').matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
  assert.deepEqual(await p.$$eval('.crm-page [data-related]',els=>els.map(e=>[e.textContent,e.dataset.related,e.tabIndex,!!e.closest('a')])),
    refs.filter(m=>m[2].startsWith('/services/')).map(m=>[m[1],m[2],-1,false]));
  const links='.crm-page .btn,.crm-links a';
  const expected=refs.filter(m=>!m[2].startsWith('/services/')).map(m=>[m[1],m[2]]);
  assert.deepEqual(await p.$$eval(links,els=>els.map(e=>[e.textContent,e.getAttribute('href')])),expected);
  assert.deepEqual(await p.$$eval('.nav__cta,.sticky a',els=>els.map(e=>e.getAttribute('href'))),['/#final-form','/#final-form']);
  assert.equal(await p.$('.crm-page form,.crm-page iframe,#service-form,.crm-page [type=submit]'),null);
  assert(await p.evaluate(()=>{
    const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
    return ids.length===new Set(ids).size && [...document.querySelectorAll('a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1)));
  }));
  console.log('PASS authoritative content',titles.length,'headings',prose.length,'paragraphs, 4 modules, 4 steps, 12 cells, 5 FAQs and',refs.length,'references');
  const choose=async(key,i)=>{
    const sel='input[name="'+key+'"][value="'+i+'"]';
    await p.$eval(sel,e=>e.click());
    assert(await p.$eval(sel,e=>e.checked));
    assert(await p.$$eval('[data-panes="'+key+'"]',(groups,index)=>groups.every(g=>
      [...g.children].every((c,j)=>c.getAttribute('aria-hidden')===String(j!==index))),i));
  };
  const toggle=async(key,on)=>p.$eval('#crm-'+key,(el,want)=>{if(el.checked!==want)el.click()},on);
  const active=async(sel,i)=>assert.equal(await p.$$eval(sel,els=>els.findIndex(e=>e.classList.contains('is-active'))),i);
  const selected=key=>p.$eval('input[name="'+key+'"]:checked',el=>Number(el.value));
  const includes=async(sel,t)=>assert((await visible(sel)).includes(t),sel+' expected '+t);
  const defaults={checkpoint:1,decision:0,language:0,adviser:0,mapping:0,import:0,automation:0,exception:0,metric:0,milestone:0,format:0,source:0,prepare:0};
  for(const [key,index] of Object.entries(defaults))assert.equal(await selected(key),index);
  await size(1440);
  const section=i=>sec+':nth-of-type('+i+')';
  for(const [i,t] of ['Where did the enquiry begin?','Where is the enquiry recorded?','Who owns the next action?','Did the next action happen?'].entries()){
    await choose('checkpoint',i);
    await active('.crm-route > div',i);
    await includes('[data-panes=checkpoint]',t);
  }
  await p.focus('input[name=checkpoint]:checked');
  await p.keyboard.press('ArrowLeft');
  assert.equal(await selected('checkpoint'),2);
  const beams=[];
  for(let i=0;i<2;i++){
    await choose('decision',i);
    await active('.crm-balance > div',i);
    await includes('[data-panes=decision]',i?'Does the missing capability':'Can the existing platform');
    await includes('.crm-balance','not a calculated cost estimate');
    beams.push(await p.$eval('.crm-balance g',e=>getComputedStyle(e).transform));
  }
  assert.notEqual(beams[0],beams[1]);
  for(let lang=0;lang<2;lang++){
    await choose('language',lang);
    for(let i=0;i<3;i++){
      await choose('adviser',i);
      for(const t of ['Existing record retained','Separate rental request',lang?'Arabic':'English',
        ['Assigned to leasing','Waiting in leasing queue','Escalated to team lead'][i],
        ['Reply to the rental enquiry','Arrange a suitable adviser','Assignment and reply remain outstanding'][i],
        'Task open · Human reply required'])await includes('.crm-result',t);
      if(i)await includes('.crm-result','Unassigned');
      for(const t of ['AUTOMATIC RECEIPT SENT','Property purchase','History retained','Rental enquiry','Leasing team'])await includes('.crm-routing',t);
      assert.equal(await p.$eval('.crm-incoming [lang=ar][dir=rtl]',e=>getComputedStyle(e).visibility==='visible'),!!lang);
    }
  }
  await shot('.crm-routing','arabic-escalated');
  const keys=['copy','conversation','next'];
  for(const mask of [0,1,2,3,4,5,6,7,6,5,3]){
    for(const [i,key] of keys.entries())await toggle(key,!!(mask&(1<<i)));
    const result=await visible('#crm-evidence');
    assert.equal(await text('#crm-evidence strong'),!(mask&1)?'Quotation evidence missing':mask===7?'Quote discussed':'Quote sent');
    for(const [i,word] of ['quotation copy','customer conversation','next action'].entries()){
      assert.equal(result.includes(word),!(mask&(1<<i)));
    }
    assert.equal(await p.$eval('.crm-pipeline > svg',el=>getComputedStyle(el).strokeDasharray==='none'),mask===7);
    if(mask===7)await shot('.crm-module:nth-of-type(2) .crm-box','gate-open');
  }
  await p.$eval('.crm-reset',el=>el.click());
  assert.deepEqual(await p.$$eval('.crm-evidence input',els=>els.map(e=>e.checked)),[true,false,false]);
  for(const [i,t] of ['Preserve individual identities','Review potential duplicates','Retain company relationships','Review useful history'].entries()){
    await choose('mapping',i);
    await active('.crm-map > div:not(:first-child)',i);
    assert.deepEqual(await all('.crm-map .is-active span'),[['Buyer name','Contact name'],['Company phone','Business phone'],['Company name','Associated company'],['Previous notes','Activity history']][i]);
    await includes('[data-panes=mapping]',t);
    if(i===1)await includes('[data-panes=mapping]','alone cannot establish');
  }
  const original=await visible('.crm-compare > div');
  for(const i of [0,1,0]){
    await choose('import',i);
    assert.equal(await visible('.crm-compare > div'),original);
    const imported=await visible('.crm-compare > div:last-child');
    assert(i?imported.includes(original.replace('Before migration','').trim()):imported.includes('Merged opportunity'));
    assert.deepEqual(await p.$$eval('.crm-reconcile dd',els=>els.map(e=>e.innerText)),i?Array(4).fill('Preserved'):['Mismatch',...Array(3).fill('Review needed')]);
    await includes('.crm-answer[data-panes=import]',i?'Separate opportunities restored':'Correct matching rule');
    if(i)await shot('.crm-module:nth-of-type(4)','reconciled');
  }
  console.log('PASS checkpoints, balance, six routing cases, eight evidence combinations, reversals, reset, mappings and reconciliation');
  for(let i=0;i<4;i++){
    await choose('automation',i);
    await includes('.crm-automation',['Callback becomes due','Enquiry has no owner','Renewal date approaches','Prospect enters sequence'][i]);
    await includes('.crm-automation',['Callback completed','Owner assigned','Renewal task resolved','Meeting booked'][i]);
    assert.equal(await p.$eval('#crm-booked',e=>e.getClientRects().length>0 && getComputedStyle(e).visibility==='visible'),i===3);
  }
  for(const on of [true,false]){
    await toggle('booked',on);
    await includes('#crm-send',on?'suppressed':'Send relevant');
    await includes('#crm-invite',on?'Other agreed messages can continue':'eligible');
    await toggle('review',on);
    await includes('#crm-reviewed',on?'reviewed by staff':'awaiting staff review');
    assert.equal(!!await p.$('.crm-ai.is-done'),on);
    if(on)await shot('.crm-automation','booking-suppressed');
  }
  for(const [i,t] of ['Equipment enquiry','Maintenance quotation','Service enquiry','Renewal discussion'].entries()){
    await choose('exception',i);
    for(const s of [t,'CUSTOMER '+ 'ABCD'[i],['Next action missing','Awaiting customer discussion','Outside service area','Promised callback overdue'][i],
      ['Agree the next action','Check whether','Review whether','Review the missed callback'][i]])await includes('.crm-inspect .crm-answer',s);
  }
  for(const [i,t] of ['interval','reporting period','due date'].entries()){
    await choose('metric',i);
    await includes('[data-panes=metric]',t);
    assert.equal(await selected('exception'),3);
  }
  await choose('exception',0);
  assert.equal(await selected('metric'),2);
  await includes(section(7),'Illustrative measurements only');
  await toggle('find',true);
  await includes('#crm-pilot','NEED CONFIRMATION');
  await toggle('take',true);
  await includes('#crm-pilot','TASKS CONFIRMED');
  await choose('milestone',1);
  await includes('.crm-milestones','Workflow rule changes');
  await choose('milestone',2);
  await toggle('starter',true);
  await toggle('request',true);
  await choose('milestone',3);
  await includes('.crm-milestones','UTC+4');
  for(const i of [0,1]){
    await choose('format',i);
    await includes('.crm-milestones',i?'on-site arrangements':'online session');
  }
  await shot('.crm-journey + .crm-milestones','onsite');
  for(const i of [0,2,3]){
    await choose('milestone',i);
    assert.equal(await selected('format'),1);
    assert.equal((await p.$$('.crm-milestones input[type=checkbox]:checked')).length,4);
  }
  for(const [i,t] of ['stage requirements','field mappings','campaign source fields','administrator responsibilities'].entries()){
    const sel='.crm-document details:nth-of-type('+(i+1)+')';
    if(i)await p.$eval(sel+' summary',e=>e.click());
    await includes(sel,t);
    assert.equal((await p.$$('.crm-document details[open]')).length,1);
  }
  for(const i of [0,1]){
    await choose('source',i);
    await includes('.crm-source [data-panes=source]',i?'Sample ad A':'Unknown');
    await includes('.crm-answer[data-panes=source]',i?'SOURCE FIELD VERIFIED IN SAMPLE':'INTEGRATION EXCEPTION DETECTED');
    assert.equal(await p.$eval('.crm-source > div:last-child',el=>getComputedStyle(el,'::before').borderTopStyle),i?'solid':'dashed');
    assert(await p.$('.crm-document details:last-of-type[open]'));
  }
  await includes('.crm-document','FINAL SCOPE AND COMMERCIAL TERMS SUBJECT TO AGREEMENT.');
  const faq=await p.$$('.faq-panel summary');
  assert.equal(faq.length,5);
  assert(await p.$('.faq-panel details:first-child[open]'));
  for(const [i,summary] of faq.entries()){
    await summary.focus();
    if(!i){await p.keyboard.press('Enter');assert.equal((await p.$$('.faq-panel [open]')).length,0)}
    await p.keyboard.press('Space');
    assert.deepEqual(await p.$$eval('.faq-panel [open] p',els=>els.map(e=>e.textContent)),[lines[157+4*i]]);
  }
  for(const [i,t] of ['name of the system','need access','responsibility'].entries()){
    await choose('prepare',i);
    await includes('[data-panes=prepare]',t);
    assert.equal(await selected('source'),1);
  }
  assert.deepEqual(await p.$$eval(links,els=>{
    const attempted=[];
    for(const el of els){
      el.addEventListener('click',e=>{e.preventDefault();attempted.push(el.getAttribute('href'))},{once:true});
      el.click();
    }
    return attempted;
  }),expected.map(pair=>pair[1]));
  console.log('PASS automation, AI, management, baseline, adoption, proposal, source, FAQ, preparation and intercepted links');
  await p.setViewport({width:390,height:844,hasTouch:true});
  await visit();
  await p.tap('input[name=adviser][value="2"] + span');
  await includes('.crm-result','Escalated to team lead');
  await p.setViewport({width:1440,height:900,hasTouch:false});
  await visit();
  await axe();
  for(const w of widths){
    await size(w);
    const geometry=await p.evaluate(()=>{
      const root=document.querySelector('.crm-page');
      const rect=e=>e.getBoundingClientRect();
      const items=[...root.querySelectorAll('h1,h2,h3,h4,p,td,th,b,li,summary,button,label > span,.btn,.crm-panes > div,.crm-map span')];
      return {width:document.documentElement.scrollWidth,
        clip:items.filter(e=>e.clientWidth>2 && e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.trim().slice(0,25)),
        motion:root.getAnimations({subtree:true}).length,
        profiles:[...document.querySelectorAll('tbody tr')].map(e=>[rect(e).width,rect(e).top]),
        short:[...root.querySelectorAll('.crm-pick label > span,.crm-check,button,.btn')].filter(e=>rect(e).height<43).map(e=>e.textContent)};
    });
    assert.equal(geometry.width,w);
    assert.deepEqual(geometry.clip,[],w+' clipped '+geometry.clip);
    assert.deepEqual(geometry.short,[],w+' targets '+geometry.short);
    assert.equal(geometry.motion,0);
    const [first,...rest]=geometry.profiles;
    for(const [width,y] of rest){
      assert(Math.abs(width-first[0])<1);
      assert(w>=768?y===first[1]:y>first[1]);
    }
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Layout and axe',w,JSON.stringify(findings));
    for(const [id,targets] of findings)for(const target of targets)
      assert(id==='region' && ['.wa__text','.sticky'].includes(target),id+' '+target);
    if([1440,390].includes(w)){
      await p.screenshot({path:out+'/full-'+w+'.png',fullPage:true});
      await size(w,await p.evaluate(()=>document.documentElement.scrollHeight+200));
      for(let i=1;i<=11;i++)await shot(section(i),w+'-'+i);
      for(let i=1;i<=4;i++)await shot('.crm-module:nth-of-type('+i+')',w+'-5'+('abcd'[i-1]));
      await size(w);
    }
    for(const sel of ['.consult-hero .btn','.crm-prepare .btn','.crm-links a:last-child']){
      const clear=await p.$eval(sel,el=>{
        el.scrollIntoView({block:'center',behavior:'instant'});
        const a=el.getBoundingClientRect();
        return ![...document.querySelectorAll('.wa,.sticky,header')].some(e=>{
          const b=e.getBoundingClientRect();
          return b.width && b.height && a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
        });
      });
      assert(clear,'clearance '+w+' '+sel);
    }
    const height=()=>p.$eval('.crm-page',el=>el.offsetHeight);
    const initial=await height();
    for(let mask=0;mask<8;mask++){
      for(const [index,key] of keys.entries())await toggle(key,!!(mask&(1<<index)));
      assert.equal(await height(),initial,'evidence wrapping '+w+' mask '+mask);
    }
    await p.$eval('.crm-reset',el=>el.click());
    await choose('automation',3);
    for(const on of [true,false]){
      for(const key of ['booked','review','find','take'])await toggle(key,on);
      assert.equal(await height(),initial,'automation or pilot wrapping '+w);
    }
    await choose('automation',0);
    for(const [key,i] of [['checkpoint',0],['adviser',2],['language',1],['milestone',3],['exception',3],['prepare',2],['mapping',2],['import',1],['decision',1],['source',1],['metric',1],['automation',3]]){
      const before=await p.$eval('.crm-page',e=>e.offsetHeight);
      await choose(key,i);
      assert.equal(await p.$eval('.crm-page',e=>e.offsetHeight),before,key+' layout '+w);
      await choose(key,defaults[key]);
    }
  }
  await size(1440);
  await p.$eval('input[name=adviser][value="1"]',e=>e.click());
  await choose('language',1);
  await choose('milestone',3);
  await choose('import',1);
  await choose('automation',3);
  await toggle('booked',true);
  await choose('source',1);
  const issues=await p.evaluate(async()=>(await window.axe.run(document.querySelector('.crm-page'))).violations.map(v=>v.id));
  assert.deepEqual(issues,[]);
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert.equal(await p.$('.crm-ready'),null);
  assert(await p.evaluate(()=>[...document.querySelectorAll('.crm-panes > div')].every(el=>el.offsetHeight>0)));
  await includes('.crm-routing','Human reply required');
  await includes('#crm-evidence','customer conversation');
  assert.equal((await p.$$('.faq-panel details')).length,5);
  assert.deepEqual(errors,[]);
  console.log('PASS 14 widths, CTA clearance, no-script, touch and browser errors');
} finally {await browser.close();}
