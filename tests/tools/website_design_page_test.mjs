import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8007', slug='website-design', url=origin+'/services/'+slug+'/';
const out=OUT+'/website-design';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-08-Website-Design-Final.md','utf8').replaceAll('\r','').split('\n');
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
  const plain=l=>l.replace(/^#+ |^- /,'').replaceAll('**','').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const sec='.wd-page > section';
  const section=i=>sec+':nth-of-type('+i+')';
  const headings=body.filter(l=>/^#{1,2} /.test(l)).map(plain);
  assert.deepEqual(await all('.wd-page :is(h1,h2)'),headings);
  assert.equal(headings.length,10);
  assert.equal(await p.title(),lines[1].slice(7));
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),lines[2].slice(13));
  assert.equal(await text('.crumb'),'Home / Services / Website design');
  assert.equal(await text('.crumb span'),'Website design');
  assert.equal(await p.$('.wd-page :is(form,iframe)'),null);
  assert.deepEqual(await p.$$eval('.nav__cta,.sticky a',els=>els.map(e=>e.getAttribute('href'))),['/#final-form','/#final-form']);
  const links=body.flatMap(l=>[...l.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m.slice(1)));
  const actual=await p.$$eval('.wd-page :is(a:not(.crumb a),[data-related])',els=>els.map(e=>[e.textContent.trim(),e.dataset.related||e.getAttribute('href')]));
  assert.deepEqual(actual,links.map(([t,u])=>[t.replace(/^ask/,'Ask'),u]));
  assert.equal((await p.$$('[data-related]')).length,6);
  assert(decodeURIComponent(actual.at(-2)[1]).endsWith('The page sales shares is '));
  assert((await text('.wd-contact')).includes('select Website design'));
  const copy=await p.$eval('.wd-page',e=>[...e.querySelectorAll('h1,h2,h3,p,summary span:nth-child(2),th,td')].map(el=>el.textContent).join(' ').replace(/\s+/g,' '));
  const blocks=body.filter(l=>!l.startsWith('[')&&!l.startsWith('|'));
  for(const l of blocks)assert(copy.includes(plain(l)),plain(l));
  console.log('PASS',blocks.length,'content blocks and',links.length,'links');
  const table=body.filter(l=>l.startsWith('| ')).flatMap(l=>l.split('|').slice(1,-1).map(x=>x.trim()));
  assert.deepEqual(await all('#scope :is(th,td)'),table);
  assert.equal(table.length,12);
  assert.equal((await p.$$(sec)).length,10);
  const faq='.faq-panel details';
  const open=()=>p.$$eval('.faq-panel details',els=>els.map(el=>el.open));
  assert.deepEqual(await open(),[true,false,false,false,false]);
  await p.focus(faq+':nth-child(2) summary');
  await p.keyboard.press('Enter');
  assert.deepEqual(await open(),[false,true,false,false,false]);
  await p.keyboard.press('Space');
  assert(!(await open()).some(Boolean));
  await p.$eval('summary',e=>e.click());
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
  const state=sel=>p.$eval(sel,e=>Number(e.dataset.state));
  const click=sel=>p.$eval(sel,e=>e.click());
  const date=async(id,value)=>p.$eval(id+' input[type=date]',(e,v)=>{
    e.value=v;
    e.dispatchEvent(new Event('input',{bubbles:true}));
  },value);
  const venue='#venue [data-demo]';
  const language='#languages [data-demo]';
  const lab='#testing [data-demo]';
  for(const id of [venue,language,lab])assert.equal(await state(id),0);
  assert((await visible(venue)).includes('80 guests'));
  await choose('venue',2);
  assert.equal(await text('[data-status]'),'Confirmation preview');
  assert.equal(await text('[data-request]'),'Seated dinner · 20 January 2027');
  await click('[data-return]');
  await choose('arrangement',1);
  await date('#venue','2027-02-12');
  await choose('venue',1);
  assert((await visible(venue)).includes('96 guests'));
  await click('[data-enquire]');
  assert.equal(await text('[data-status]'),'Simulated enquiry complete');
  assert.equal(await text('[data-request]'),'Theatre · 12 February 2027');
  assert((await visible(venue)).includes('Availability pending'));
  await click('[data-return]');
  assert.equal(await state(venue),1);
  await date('#venue','2027-03-15');
  assert.equal(await text('[data-status]'),'Confirmation preview');
  await click('[data-enquire]');
  await click('[data-return]');
  await choose('arrangement',0);
  assert.equal(await text('[data-status]'),'Confirmation preview');
  await p.select('#languages select','Garden Room');
  await date('#languages','2027-03-17');
  await choose('language',1);
  await click('#languages input[type=checkbox]');
  assert((await visible(language)).includes('Translation pending'));
  assert.equal(await text('[data-keep]'),'Garden Room · 17 March 2027');
  assert.equal(await text('[data-request]'),'Seated dinner · 15 March 2027');
  await click('[data-reset]');
  assert.equal(await state(venue),0);
  assert.equal(await text('[data-request]'),'Seated dinner · 20 January 2027');
  assert.equal(await text('[data-keep]'),'Garden Room · 17 March 2027');
  await p.focus('[name=lab]');
  await p.keyboard.press('ArrowRight');
  assert.equal(await state(lab),1);
  await p.setViewport({width:390,height:844,hasTouch:true});
  await visit();
  for(const name of ['venue','arrangement','lab','language']){
    await tap('input[name='+name+'][value="1"]');
    assert(await p.$eval('input[name='+name+'][value="1"]',e=>e.checked));
  }
  await tap('[data-enquire]');
  assert.equal(await state(venue),2);
  await tap('[data-return]');
  assert.equal(await state(venue),1);
  await p.setViewport({width:1440,height:900,hasTouch:false});
  await visit();
  await axe();
  for(const w of widths){
    await size(w);
    await reference.setViewport({width:w,height:900});
    assert.deepEqual(await geometry(p),await geometry(reference));
    const defects=await p.evaluate(()=>{
      const root=document.querySelector('.wd-page');
      const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
      const issues=[];
      if(new Set(ids).size!==ids.length)issues.push('duplicate id');
      if(document.documentElement.scrollWidth>innerWidth)issues.push('overflow');
      for(const el of root.querySelectorAll('p,svg,.wd-paper,.wrap,.wd-stack,.btn,summary')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)issues.push(el.outerHTML.slice(0,70));
      }
      const ar=root.querySelector('.wd-local[lang=ar]');
      if(ar.dir!=='rtl'||!ar.offsetHeight||getComputedStyle(ar).direction!=='rtl')issues.push('language');
      for(const row of root.querySelectorAll('.wd-three,.wd-pair')){
        if(row.closest(".wd-laptop")||!row.offsetHeight)continue;
        const [a,b]=row.children;
        if(innerWidth>=960&&a.offsetTop!==b.offsetTop)issues.push('row');
        if(innerWidth<768&&a.offsetLeft!==b.offsetLeft)issues.push('stack');
      }
      return issues;
    });
    assert.deepEqual(defects,[],w+' '+defects);
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Layout and axe',w,JSON.stringify(findings));
    for(const [id,targets] of findings)for(const target of targets)
      assert(id==='region' && ['.wa__text','.sticky'].includes(target),id+' '+target);

    if([1440,390].includes(w)){
      await size(w,await p.evaluate(()=>document.documentElement.scrollHeight+150));
      await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
      await p.screenshot({path:out+'/full-'+w+'.png',fullPage:true});
      for(let i=1;i<=10;i++)await shot(section(i),w+'-'+i);
      await size(w);
    }
    for(const sel of ['.consult-hero .btn','.wd-contact .btn','.wd-contact a[href*=\"wa.me\"]','.wd-contact a[href*=\"final-form\"]']){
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

    const fit=()=>p.evaluate(()=>document.documentElement.scrollWidth===innerWidth);
    const height=()=>p.$eval('#testing',e=>e.offsetHeight);
    const initial=await height();
    for(const i of [1,2,3,0]){
      await choose('lab',i);
      if(i===3)assert.equal(await p.$$eval('.wd-laptop .wd-room',rooms=>rooms.filter(e=>getComputedStyle(e).visibility==='visible').length),4);
      assert.equal(await state(lab),i);
      assert((await visible(lab)).includes(['Keep the selected','Edit the number','Leave room below','Open or share'][i]));
      assert.equal(await height(),initial);
      assert(await fit());
      if(w===1440)await shot(lab,'lab-'+i);
    }
    await choose('venue',1);
    await choose('arrangement',1);
    assert(await fit());
    if(w===1440)await shot(venue,'mobile-theatre');
    await click('[data-enquire]');
    assert.equal(await state(venue),2);
    assert(await fit());
    if(w===1440)await shot(venue,'confirmation');
    await click('[data-reset]');
    await choose('language',1);
    assert(await p.$eval('.wd-local[lang=ar] .wd-room',e=>getComputedStyle(e).visibility==='visible' && e.getBBox().width>0));
    assert.equal(await state(language),1);
    assert((await visible(language)).includes('قاعة النور'));
    assert(await p.$$eval('.wd-local[lang=ar] bdi',els=>els.length===4&&els.every(e=>getComputedStyle(e).direction==='ltr')));
    assert(await fit());
    if(w===1440||w===390)await shot(language,'arabic-'+w);
    await choose('language',0);
  }
  await size(1440);
  for(const sel of ['.wd-tabs input:checked','[data-enquire]','.wd-contact a','summary']){
    await p.keyboard.press('Tab');
    await p.focus(sel);
    assert(await p.$eval(sel,e=>getComputedStyle(e.matches('input')?e.nextElementSibling:e).outlineStyle!=='none'),sel);
  }
  await p.setJavaScriptEnabled(false);
  await p.goto(url,{waitUntil:'load'});
  for(const line of body.filter(l=>l.startsWith('**')))assert((await visible(venue)).includes(plain(line)));
  assert((await visible(language)).includes('قاعة النور'));
  assert.equal((await p.$$('.wd-contact a')).length,3);
  for(const el of await p.$$('summary')){
    await el.click();
    assert(await el.evaluate(e=>e.parentNode.open||e===document.querySelector('summary')));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS scope table, 14 widths, studios, contact, fallback, FAQ and assets');
} finally {await browser.close();}
