import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8009', slug='landing-page-design', url=origin+'/services/'+slug+'/';
const out=OUT+'/landing-page-design';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-10-Landing-Page-Design-Final.md','utf8').replaceAll('\r','').split('\n');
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
  const body=lines.slice(lines.findIndex(l=>l.startsWith('# '))).filter(Boolean);
  const plain=l=>l.replace(/^> /,"").replace(/^#+ |^- /,'').replaceAll('**','').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const sec='.cd-page > section';
  const section=i=>sec+':nth-of-type('+i+')';
  const headings=body.filter(l=>/^#{1,2} /.test(l)).map(plain);
  assert.deepEqual(await all('.cd-page :is(h1,h2)'),headings);
  assert.equal(headings.length,10);
  assert.equal(await p.title(),lines[1].slice(7));
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),lines[2].slice(13));
  assert.equal(await text('.crumb'),'Home / Services / Landing page design');
  assert.equal(await text('.crumb span'),'Landing page design');
  assert.equal(await p.$('.cd-page :is(form,iframe)'),null);
  assert.deepEqual(await p.$$eval('.nav__cta,.sticky a',els=>els.map(e=>e.getAttribute('href'))),['/#final-form','/#final-form']);
  const links=body.flatMap(l=>[...l.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m.slice(1)));
  const actual=await p.$$eval('.cd-page :is(a:not(.crumb a),[data-related])',els=>els.map(e=>[e.textContent.trim(),e.dataset.related||e.getAttribute('href')]));
  assert.deepEqual(actual,links.map(([t,u])=>[t.replace(/^request/,'Request'),u]));
  assert.equal((await p.$$('[data-related]')).length,5);
  assert(decodeURIComponent(actual.at(-2)[1]).endsWith('The offer is '));
  assert((await text('.cd-contact')).includes('select Conversion design'));
  const copy=await p.$eval('.cd-page',e=>[...e.querySelectorAll('h1,h2,h3,p,summary span:nth-child(2),th,td')].map(el=>el.textContent).join(' ').replace(/\s+/g,' '));
  assert(copy.includes(plain(lines[162])));
  assert.equal(await p.$$eval('.cd-page [data-related]',els=>els.every(el=>el.tagName==='SPAN'&&!el.closest('a'))),true);
  assert.equal(await p.$$eval('.cd-page h3',els=>els.filter(el=>el.closest('#traffic')).length),3);
  const blocks=body.filter(l=>!l.startsWith('[')&&!l.startsWith('|')&&l!=='>');
  for(const l of blocks)assert(copy.includes(plain(l)),plain(l));
  console.log('PASS',blocks.length,'content blocks and',links.length,'links');
  const table=body.filter(l=>l.startsWith('| ')).flatMap(l=>l.split('|').slice(1,-1).map(x=>x.trim()));
  assert.deepEqual(await all('table tr > *'),table);
  assert.equal(table.length,12);
  assert.equal((await p.$$(sec)).length,10);
  const faq='.faq-panel details';
  const open=()=>p.$$eval('.faq-panel details',els=>els.map(el=>el.open));
  assert.deepEqual(await open(),[true,false,false,false]);
  await p.focus(faq+':nth-child(2) summary');
  await p.keyboard.press('Enter');
  assert.deepEqual(await open(),[false,true,false,false]);
  await p.keyboard.press('Space');
  await shot(".faq-panel","collapsed");
  assert(!(await open()).some(Boolean));
  await p.$eval('summary',e=>e.click());
  assert.equal(await p.$$eval('h1',els=>els.length),1);
  assert.deepEqual(await p.$$eval(sec,els=>els.map(e=>e.id)),['','delivery','destination','experience','traffic','handover','assurance','economics','faqs','consultation']);
  assert.equal(await p.$('.cd-page :is([data-studio],#handover,#calculator,#experience,#promise) a'),null);
  assert(!/fetch\(|Storage|sendBeacon|XMLHttpRequest|window.open|document.cookie/.test(fs.readFileSync(ROOT+'/public/js/landing-page-design.js','utf8')));
  const reference=await browser.newPage();
  await reference.goto(origin+'/services/growth-strategy/');
  await p.bringToFront();
  const geometry=page=>page.evaluate(async()=>{
    await document.fonts.ready;
    return ['.service-faq','.faq-panel','summary','.faq-number','.faq-indicator'].map(sel=>{
      const el=document.querySelector(sel),s=getComputedStyle(el);
      return [s.padding,s.borderRadius,s.borderWidth,s.backgroundColor,s.fontSize,el.offsetWidth];
    });
  });
  const choose=(name,i)=>p.$eval('input[name="'+name+'"][value="'+i+'"]',e=>e.click());
  const click=sel=>p.$eval(sel,e=>e.click());
  const value=sel=>p.$eval(sel,e=>e.value);
  const change=(sel,v)=>p.$eval(sel,(el,x)=>{el.value=x;el.dispatchEvent(new Event('input',{bubbles:true}))},v);
  const send=()=>click('#send');
  const reset=()=>click('#restart');
  const counts=async(a,b,c)=>assert.deepEqual(await all('#experience [id^=count]'),[a,b,c,0].map(String));
  const done=async state=>p.waitForFunction(s=>document.querySelector('#phase').textContent===s,{},state);
  const data=async (num='05012')=>assert.deepEqual(await p.$$eval('#inputs :is(select,input)',els=>els.slice(0,4).map(e=>e.value)),['JLT','Confirmed','2027-01-20',num]);
  const checkAxe=async sel=>{
    const v=await p.$eval(sel,async el=>(await window.axe.run(el)).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
    assert.deepEqual(v,[]);
  };
  await size(1440);
  await axe();
  await counts(0,0,0);
  for(const [sel,v] of [['#area','Outside the illustrative service area'],['#area','Not selected'],['#access','Under lease negotiation']]){
    await p.select(sel,v);
    assert(await p.$eval('#details',e=>e.hidden));
    assert(await p.$eval('#send',e=>e.disabled));
    await send();
    await counts(1,0,0);
    await shot('.cd-lab','ineligible-'+v.split(' ')[0]);
    await p.select('#area','JLT');
    await p.select('#access','Confirmed');
    await data();
  }
  await send();
  await data();
  assert.equal(await p.evaluate(()=>document.activeElement.id),'phone');
  assert((await text('#phone-error')).includes('0500000000'));
  await counts(1,1,0);
  await shot('.cd-lab','validation');
  await checkAxe('#experience');
  await click('#complete');
  await data('0500000000');
  await change('#date','');
  await send();
  assert.equal(await p.evaluate(()=>document.activeElement.id),'date');
  await counts(1,2,0);
  await change('#date','2027-01-20');
  await p.select('#outcome','Failed delivery');
  await send();
  await send();
  assert.equal(await text('#phase'),'Pending delivery');
  assert(await p.$eval('#send',e=>e.disabled));
  await counts(1,2,0);
  await done('Delivery failure');
  await counts(1,2,0);
  await data('0500000000');
  await shot('.cd-lab','failure');
  await p.select('#outcome','Successful delivery');
  await send();
  await done('Received');
  await send();
  await counts(1,2,1);
  assert((await text('#feedback')).includes('We’ve received your request. An estimator will call to arrange the visit.'));
  assert((await text('#feedback')).includes('Appointment not yet agreed'));
  await shot('.cd-lab','confirmation');
  await reset();
  await click('#complete');
  await send();
  await reset();
  await new Promise(r=>setTimeout(r,1450));
  await counts(0,0,0);
  assert.equal(await value('#phone'),'05012');
  assert.equal(await value('#area'),'Business Bay');
  console.log('PASS eligibility, retained values, date, validation, failure, retry, counts and reset');
  const config=()=>p.$$eval('#story1 input:checked',els=>els.map(e=>+e.value));
  const checks=()=>all('#checks b');
  const unchecked=async()=>assert.deepEqual(await checks(),Array(4).fill('Unchecked'));
  const defaults=async()=>{
    assert.deepEqual(await config(),[1,1,0,0]);
    await unchecked();
    assert((await text('#stage3')).includes('Business Bay'));
    assert.equal(await p.$eval('#stage1',e=>e.dir),'rtl');
  };
  await defaults();
  await p.focus('#check');
  await p.keyboard.press('Enter');
  assert.deepEqual(await checks(),Array(4).fill('Pass'));
  assert((await text('#result')).startsWith('Ready'));
  await choose('team',1);
  await unchecked();
  await click('#check');
  assert.deepEqual(await checks(),['Pass','Pass','Pass','Fail']);
  assert((await text('#result')).includes('Technical transfer passed'));
  await shot('#story1','operational-failure');
  await choose('community',1);
  await unchecked();
  for(const id of ['stage0','stage1','stage2'])assert((await text('#'+id)).includes('أبراج بحيرات جميرا'));
  await click('#check');
  await choose('context',0);
  await unchecked();
  assert.equal(await p.$eval('#stage1',e=>e.lang),'en');
  assert((await text('#stage1')).includes('General enquiries'));
  await click('#check');
  assert.deepEqual(await checks(),Array(4).fill('Fail'));
  await choose('lang',0);
  await unchecked();
  await choose('context',1);
  await click('#check');
  assert.deepEqual(await checks(),Array(4).fill('Pass'));
  assert((await text('#stage2')).includes('JLT'));
  await click('#restore');
  await defaults();
  for(const [i,word] of ['Confirmed access','Out of area','Verify permission'].entries()){
    await choose('qualify',i);
    assert((await visible('#story0')).includes(word));
  }
  for(const i of [1,0]){
    await choose('lang',i);
    await choose('context',0);
    assert((await visible('#story1')).includes('preference missing'));
    await choose('context',1);
    assert.deepEqual(await p.$eval('#stage2',e=>[e.lang,e.dir,getComputedStyle(e).direction]),i?['ar','rtl','rtl']:['en','ltr','ltr']);
    assert((await visible('#stage2')).includes(i?'بالعربية':'English'));
    assert((await visible('#route')).includes(i?'Arabic':'English'));
    assert((await visible('#story0')).includes('Access uncertain'));
    await checkAxe('#handover');
    await shot('#story1','language-'+i);
  }
  await choose('qualify',0);
  const outcomes=await p.$$eval('#story2 > div',els=>els.map(el=>el.innerText));
  for(const word of ['Business Bay','20 January 2027','No agreed appointment','estimator will call'])assert(outcomes[0].includes(word));
  for(const word of ['Business Bay','20 January 2027','11:30 AM UAE time','DEMO-104','Manage your appointment'])assert(outcomes[1].includes(word));
  await shot('#story2','booking-comparison');
  const metrics=()=>all('.cd-metrics strong');
  const expected=['AED 100','AED 166.67','AED 333.33','60%','50%','30%'];
  assert.deepEqual(await metrics(),expected);
  await p.focus('#n1');
  await p.keyboard.press('ArrowRight');
  assert.equal(await value('#n1'),'61');
  assert.equal(await p.$eval('#n1',e=>e.getAttribute('aria-valuetext')),'61');
  for(const [i,v] of [[0,0],[1,10],[3,0],[2,0],[1,0],[0,30000],[1,300],[2,300],[3,300]]){
    await change('#n'+i,v);
    const [s,t,e,a]=await p.$$eval('#calculator input',els=>els.map(el=>+el.value));
    assert(t>=e&&e>=a&&a>=0);
    const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
    const rate=(x,y)=>y?fmt(x*100/y)+'%':'N/A';
    assert.deepEqual(await metrics(),[...[t,e,a].map(n=>n?'AED '+fmt(s/n):'N/A'),rate(e,t),rate(a,e),rate(a,t)]);
    assert(!/NaN|Infinity/.test(await visible('#calculator')));
    assert.deepEqual(await p.$$eval('.cd-track div',els=>els.map(el=>Math.round(parseFloat(el.style.width)))),[t,e,a].map(n=>t?Math.round(n/t*100):0));
    if(!t||a===300)await shot('#calculator','boundary-'+s+'-'+t);
  }
  await click('#defaults');
  assert.deepEqual(await metrics(),expected);
  console.log('PASS handover, Arabic, independent scenarios and calculator boundaries');
  await p.setViewport({width:390,height:844,hasTouch:true});
  await tap('[name=lang][value="1"]');
  assert.equal(await p.$eval('#stage2',e=>e.dir),'rtl');
  await tap('#complete');
  assert.equal(await value('#phone'),'0500000000');
  await p.setViewport({width:1440,height:900,hasTouch:false});
  await visit();
  await click('#restore');
  await axe();
  for(const w of widths){
    await size(w);
    await reference.setViewport({width:w,height:900});
    assert.equal(await p.evaluate(()=>innerWidth),w);
    assert.deepEqual(await geometry(p),await geometry(reference));
    const defects=await p.evaluate(()=>{
      const root=document.querySelector('.cd-page');
      const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
      const issues=[];
      if(new Set(ids).size!==ids.length)issues.push('duplicate id');
      if(document.documentElement.scrollWidth>innerWidth)issues.push('overflow');
      for(const el of root.querySelectorAll('p,svg,.cd-paper,.cd-metrics,button,.wrap,.cd-phone,.btn,summary')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)issues.push(el.outerHTML.slice(0,70));
      }
      for(const el of root.querySelectorAll('.cd-office')){
        if(!el.getBBox().width||getComputedStyle(el).visibility!=='visible')issues.push('invisible art');
      }
      return issues;
    });
    assert.deepEqual(defects,[],w+' '+defects);
    const gaps=await p.evaluate(()=>{
      const issues=[];
      function align(selector,children=[]){
        const [a,b]=document.querySelector(selector).children;
        if(a.offsetLeft===b.offsetLeft)return;
        const bounds=e=>e.getBoundingClientRect();
        if(Math.abs(bounds(a).bottom-bounds(b).bottom)>1)issues.push(selector+' bottom');
        for(const part of ['',...children]){
          const y=e=>bounds(part?e.querySelector(part):e).top;
          if(Math.abs(y(a)-y(b))>1)issues.push(selector+' '+part);
        }
      }
      align('#destination .cd-decision .cd-pair');
      align('#destination .wrap > .cd-pair:not(.cd-decision)',['.cd-cap','.cd-title','p','.cd-row','.cd-row:last-child']);
      align('#assurance .wrap > .cd-pair',['.cd-cap','.cd-pair']);
      align('#assurance .cd-paper .cd-pair',['.cd-bar','strong','small','.cd-soft','small:last-child']);
      align('#assurance .cd-dark .cd-pair',['strong','.cd-row','.cd-row:nth-child(3)','.cd-row:last-child']);
      align('#story2',['.cd-title','p']);
      for(const row of document.querySelectorAll('.cd-editor')){
        const [a,b]=row.children;
        if(innerWidth>=960 && Math.abs(a.getBoundingClientRect().top-b.getBoundingClientRect().top)>1)issues.push('editor');
      }
      if(!document.querySelector('.cd-play').getBBox().width)issues.push('play');
      return issues;
    });
    assert.deepEqual(gaps,[],w+' '+gaps);
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Layout and axe',w,JSON.stringify(findings));
    for(const [id,targets] of findings)for(const target of targets)
      assert(id==='region' && ['.wa__text','.sticky'].includes(target),id+' '+target);

    if([1440,390].includes(w)){
      await size(w,await p.evaluate(()=>document.documentElement.scrollHeight+150));
      await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
      // Keep each capture below Chrome's large bitmap limit.
      const height=await p.evaluate(()=>document.documentElement.scrollHeight);
      for(let y=0;y<height;y+=12000){
        const part=y ? '-part-'+(1+y/12000) : '';
        await p.screenshot({path:out+'/full-'+w+part+'.png',
          clip:{x:0,y,width:w,height:Math.min(12000,height-y)},captureBeyondViewport:true});
      }
      for(let i=1;i<=10;i++)await shot(section(i),w+'-'+i);
      await size(w);
      await p.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
      await ready();
      await p.screenshot({path:out+'/footer-'+w+'.png'});
    }
    for(const sel of ['.consult-hero .btn','.cd-contact .btn','.cd-contact a[href*=\"wa.me\"]','.cd-contact a[href*=\"final-form\"]']){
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

    await choose('lang',1);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
    if([320,390].includes(w))await shot('#story1','rtl-'+w);
    await choose('lang',0);
    await choose('lang',1);
  }
  for(const sel of ['.cd-tabs input:checked','#complete','.cd-contact a','summary']){
    await p.keyboard.press('Tab');
    await p.focus(sel);
    assert(await p.$eval(sel,e=>getComputedStyle(e.matches('input')?e.nextElementSibling:e).outlineStyle!=='none'),sel);
  }
  await p.setJavaScriptEnabled(false);
  await p.goto(url,{waitUntil:'load'});
  assert((await visible('#experience')).includes('No time is reserved'));
  assert((await visible('#handover')).includes('Outside the area'));
  assert((await visible('#calculator')).includes('AED 333.33'));
  assert.equal((await p.$$('.cd-contact a')).length,3);
  for(const el of await p.$$('summary')){
    await el.click();
    assert(await el.evaluate(e=>e.parentNode.open||e===document.querySelector('summary')));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 14 widths, studios, contact, fallback, FAQ and assets');
} finally {await browser.close();}
