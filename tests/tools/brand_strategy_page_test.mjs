import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8006', slug='brand-strategy', url=origin+'/services/'+slug+'/';
const out=OUT+'/brand-strategy';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-07-Brand-Strategy-Final.md','utf8').replaceAll('\r','').split('\n');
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
  const sec='.bs-page > section';
  const section=i=>sec+':nth-of-type('+i+')';
  const headings=body.filter(l=>/^#{1,2} /.test(l)).map(plain);
  assert.deepEqual(await all('.bs-page :is(h1,h2)'),headings);
  assert.equal(headings.length,9);
  assert.equal(await p.title(),lines[1].slice(7));
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),lines[2].slice(13));
  assert.equal(await text('.crumb'),'Home / Services / Brand strategy');
  assert.equal(await text('.crumb span'),'Brand strategy');
  assert.equal(await p.$('.bs-page :is(form,iframe)'),null);
  assert.deepEqual(await p.$$eval('.nav__cta,.sticky a',els=>els.map(e=>e.getAttribute('href'))),['/#final-form','/#final-form']);
  const links=body.flatMap(l=>[...l.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m.slice(1)));
  const actual=await p.$$eval('.bs-page :is(a:not(.crumb a),[data-related])',els=>els.map(e=>[e.textContent.trim(),e.dataset.related||e.getAttribute('href')]));
  assert.deepEqual(actual,links.map(([t,u])=>[t.replace(/^request/,'Request'),u]));
  assert.equal((await p.$$('[data-related]')).length,3);
  assert(decodeURIComponent(actual.at(-2)[1]).endsWith('Here is how we currently describe the business. '));
  assert((await text('.bs-contact')).includes('select Brand strategy'));
  const copy=await p.$eval('.bs-page',e=>[...e.querySelectorAll('h1,h2,h3,p,summary span:nth-child(2),blockquote,.bs-sheet strong,.bs-framework .bs-white strong')].map(el=>el.textContent).join(' ').replace(/\s+/g,' '));
  const blocks=body.filter(l=>!l.startsWith('['));
  for(const l of blocks)assert(copy.includes(plain(l)),plain(l));
  console.log('PASS',blocks.length,'content blocks and',links.length,'links');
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
  const notes='.bs-notes';
  const suppliers='[data-studio=suppliers]';
  const checks='[data-studio=checks]';
  for(const sel of [notes,suppliers,checks])assert.equal(await state(sel),0);
  for(const i of [1,2,3,2,1,0]){
    await p.$eval('.bs-arrows button:'+(i===3||await state(notes)<i?'last':'first')+'-child',e=>e.click());
    assert.equal(await state(notes),i);
    assert.equal(await p.$eval('.bs-arrows button:last-child',e=>e.disabled),i===3);
    assert.equal(await p.$eval('.bs-arrows button:first-child',e=>e.disabled),i===0);
  }
  await p.focus('#validation input');
  await p.keyboard.press('Space');
  assert.equal(await state(checks),1);
  assert(await p.$eval('#validation input',e=>e.checked && getComputedStyle(e).appearance!=='none' && getComputedStyle(e).outlineStyle!=='none'));
  await p.keyboard.press('Space');
  await p.focus('input[name=suppliers]');
  await p.keyboard.press('ArrowRight');
  assert.equal(await state(suppliers),1);
  await p.keyboard.press('ArrowLeft');
  await p.setViewport({width:390,height:844,hasTouch:true});
  await visit();
  for(const name of ['annotation','suppliers']){
    await tap('input[name='+name+'][value="1"]');
    assert.equal(await state('[data-studio='+name+']'),1);
  }
  await tap('input[type=checkbox]');
  assert.equal(await state(checks),1);
  await p.setViewport({width:1440,height:900,hasTouch:false});
  await visit();
  await axe();
  for(const w of widths){
    await size(w);
    await reference.setViewport({width:w,height:900});
    assert.deepEqual(await geometry(p),await geometry(reference));
    const defects=await p.evaluate(()=>{
      const root=document.querySelector('.bs-page');
      const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
      const issues=[];
      if(new Set(ids).size!==ids.length)issues.push('duplicate id');
      if(document.documentElement.scrollWidth>innerWidth)issues.push('overflow');
      for(const el of root.querySelectorAll('p,svg,.bs-white,.wrap,.bs-stack,.btn,summary')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)issues.push(el.outerHTML.slice(0,70));
      }
      const ar=root.querySelector('[lang=ar]');
      if(ar.dir!=='rtl'||!ar.offsetHeight||!ar.closest('.bs-pair').querySelector('p').offsetHeight)issues.push('language');
      for(const row of root.querySelectorAll('.bs-three,.bs-pair')){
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
      await p.screenshot({path:out+'/full-'+w+'.png',fullPage:true});
      for(let i=1;i<=9;i++)await shot(section(i),w+'-'+i);
      await size(w);
    }
    for(const sel of ['.consult-hero .btn','.bs-contact .btn','.bs-contact a[href*=\"wa.me\"]','.bs-contact a[href*=\"final-form\"]']){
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

    const height=()=>p.$eval('.bs-page',e=>e.offsetHeight);
    const initial=await height();
    for(const i of [0,1,2,3,0]){
      await choose('annotation',i);
      const detail=await visible('.bs-notes .bs-stack');
      assert(detail.includes(plain(body.filter(l=>/^\*\*(Buyer|Lead with|Show|Avoid)\./.test(l))[i])));
      assert(detail.includes(['Defines whose','Turns a broad','Identifies the','Establishes the'][i]));
      assert.equal(await height(),initial);
      if(w===1440)await shot(notes,'annotation-'+i);
    }
    for(const i of [0,1,0]){
      await choose('suppliers',i);
      assert.equal(await state(suppliers),i);
      for(const [j,card] of (await p.$$(suppliers+' .bs-sheet')).entries()){
        assert((await card.evaluate(e=>e.innerText)).includes(i?['general service','portfolio','floor plan'][j]:['tailored to your hotel','shaped around','tailored to your business'][j]));
      }
      if(w===1440)await shot(suppliers,i?'evidence':'claims');
      assert.equal(await height(),initial);
    }
    for(const i of [0,1,3,2,0]){
      await p.$$eval('#validation input',(els,i)=>els.forEach((el,k)=>{if(el.checked!==!!(i&(1<<k)))el.click()}),i);
      assert.equal(await state(checks),i);
      const result=await visible('#validation .bs-stack');
      assert(result.toLowerCase().includes([0,1,1,2][i]+' of 2'));
      assert(result.includes(['hypothesis','wider buyer','delivery consistency','agreed scope'][i]));
      if(w===1440)await shot(checks,'validation-'+i);
      assert.equal(await height(),initial);
    }
  }
  await size(1440);
  for(const sel of ['.bs-switch input:checked','.bs-arrows button:last-child','.bs-contact a','summary']){
    await p.keyboard.press('Tab');
    await p.focus(sel);
    assert(await p.$eval(sel,e=>getComputedStyle(e.matches('input')?e.nextElementSibling:e).outlineStyle!=='none'),sel);
  }
  await p.setJavaScriptEnabled(false);
  await p.goto(url,{waitUntil:'load'});
  for(const line of blocks.filter(l=>/^\*\*(Buyer|Lead with|Show|Avoid)\./.test(l)))assert((await visible(notes)).includes(plain(line)));
  assert.equal((await p.$$('.bs-contact a')).length,3);
  for(const el of await p.$$('summary')){
    await el.click();
    assert(await el.evaluate(e=>e.parentNode.open||e===document.querySelector('summary')));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 14 widths, interactions, contact, fallback, FAQ and assets');
} finally {await browser.close();}
