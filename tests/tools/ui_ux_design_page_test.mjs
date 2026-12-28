import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8008', slug='ui-ux-design', url=origin+'/services/'+slug+'/';
const out=OUT+'/ui-ux-design';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-09-UI-UX-Design-Final.md','utf8').replaceAll('\r','').split('\n');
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
  const sec='.ux-page > section';
  const section=i=>sec+':nth-of-type('+i+')';
  const headings=body.filter(l=>/^#{1,2} /.test(l)).map(plain);
  assert.deepEqual(await all('.ux-page :is(h1,h2)'),headings);
  assert.equal(headings.length,10);
  assert.equal(await p.title(),lines[1].slice(7));
  assert.equal(await p.$eval('meta[name=description]',e=>e.content),lines[2].slice(13));
  assert.equal(await text('.crumb'),'Home / Services / UI/UX design');
  assert.equal(await text('.crumb span'),'UI/UX design');
  assert.equal(await p.$('.ux-page :is(form,iframe)'),null);
  assert.deepEqual(await p.$$eval('.nav__cta,.sticky a',els=>els.map(e=>e.getAttribute('href'))),['/#final-form','/#final-form']);
  const links=body.flatMap(l=>[...l.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(m=>m.slice(1)));
  const actual=await p.$$eval('.ux-page :is(a:not(.crumb a),[data-related])',els=>els.map(e=>[e.textContent.trim(),e.dataset.related||e.getAttribute('href')]));
  assert.deepEqual(actual,links.map(([t,u])=>[t.replace(/^request/,'Request'),u]));
  assert.equal((await p.$$('[data-related]')).length,4);
  assert(decodeURIComponent(actual.at(-2)[1]).endsWith('this product task. '));
  assert((await text('.ux-contact')).includes('select UI/UX design'));
  const copy=await p.$eval('.ux-page',e=>[...e.querySelectorAll('h1,h2,h3,p,summary span:nth-child(2),th,td')].map(el=>el.textContent).join(' ').replace(/\s+/g,' '));
  const blocks=body.filter(l=>!l.startsWith('[')&&!l.startsWith('|'));
  for(const l of blocks)assert(copy.includes(plain(l)),plain(l));
  console.log('PASS',blocks.length,'content blocks and',links.length,'links');
  const table=body.filter(l=>l.startsWith('| ')).flatMap(l=>l.split('|').slice(1,-1).map(x=>x.trim()));
  assert.deepEqual(await all('.ux-matrix tr > :not(:nth-child(2))'),table);
  assert.equal(table.length,10);
  assert.equal((await p.$$(sec)).length,10);
  const faq='.faq-panel details';
  const open=()=>p.$$eval('.faq-panel details',els=>els.map(el=>el.open));
  assert.deepEqual(await open(),[true,false,false,false]);
  await p.focus(faq+':nth-child(2) summary');
  await p.keyboard.press('Enter');
  assert.deepEqual(await open(),[false,true,false,false]);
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
  const click=sel=>p.$eval(sel,e=>e.click());
  const act=name=>click('[data-act="'+name+'"]');
  const slot=i=>click('[data-slot="'+i+'"]');
  const stage=async expected=>{
    assert.equal(await p.$eval('.ux-lab',e=>e.dataset.stage),expected);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),p.viewport().width);
  };
  const waitStage=async expected=>{
    await p.waitForSelector('.ux-lab[data-stage="'+expected+'"]');
    await stage(expected);
  };
  const reset=async()=>{
    await act('reset');
    await stage('current');
    assert(await p.$eval('#ux-holds',e=>e.checked));
    assert(await p.$eval('[name=scenario]',e=>e.checked));
    assert((await visible('#ux-account')).includes('AED 150'));
  };
  const verifyBooking=async (time,price)=>{
    for(const sel of ['#ux-account','#ux-notes .ux-row:first-child','#ux-notes .ux-row:last-child']){
      const record=await visible(sel);
      assert(record.includes(time)&&record.includes('AED '+price),record);
    }
  };
  const checkAxe=async sel=>{
    const issues=await p.$eval(sel,async el=>(await window.axe.run(el)).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
    assert.deepEqual(issues,[],sel+' '+JSON.stringify(issues));
  };
  const checkAnswer=async i=>{
    await choose('answer',i?0:1);
    assert((await text('#ux-question [role=status]')).includes('retest'));
    await choose('answer',i);
    assert((await text('#ux-question [role=status]')).includes('Correct for this example'));
  };
  assert.equal((await p.$$('.ux-gallery')).length,3);
  assert((await text('#decision')).includes('Illustrative reconstructions'));
  for(const word of ['Loading','Empty','Pending','Failure','Confirmed'])assert((await text('#handover')).includes(word));
  assert((await text('#evidence')).includes('No participant results'));
  await size(1440);
  await axe();
  await choose('perspective',2);
  await checkAxe('.ux-hero');
  await choose('perspective',0);
  await stage('current');
  await verifyBooking('10:00 AM',150);
  await p.focus('[data-act=explore]');
  await p.keyboard.press('Enter');
  await stage('choose');
  assert(await p.evaluate(()=>document.activeElement.matches('#ux-account .ux-title')));
  assert((await visible('#ux-account')).includes('five-minute'));
  await shot('.ux-lab','choose');
  await slot(1);
  await stage('review');
  assert((await visible('#ux-account')).includes('Additional AED 20'));
  await shot('.ux-lab','review');
  await act('confirm');
  await stage('pending');
  assert(await p.$eval('#ux-account button',e=>e.disabled));
  await click('#ux-account button');
  await verifyBooking('10:00 AM',150);
  assert((await text('#ux-status')).includes('Change pending'));
  await checkAxe('.ux-lab');
  await waitStage('failure');
  await verifyBooking('10:00 AM',150);
  await checkAnswer(0);
  await checkAxe('.ux-lab');
  await shot('.ux-lab','failure');
  await act('retry');
  assert(await p.$eval('[data-slot="1"]',e=>e.disabled));
  await slot(3);
  assert((await visible('#ux-account')).includes('No price difference'));
  await act('confirm');
  await waitStage('success');
  await verifyBooking('11:00 AM',150);
  assert((await text('.ux-proposal')).includes('Friday, 22 January'));
  assert(!(await text('#ux-account')).includes('10:00 AM'));
  await checkAnswer(1);
  await checkAxe('.ux-lab');
  await shot('.ux-lab','recovered');
  await reset();
  await act('explore');
  await slot(2);
  await act('expire');
  await stage('expired');
  await verifyBooking('10:00 AM',150);
  await checkAnswer(0);
  await shot('.ux-lab','expired');
  await act('retry');
  await slot(2);
  await choose('scenario',1);
  await stage('review');
  await act('confirm');
  await waitStage('success');
  await verifyBooking('4:00 PM',150);
  await reset();
  await click('#ux-holds');
  await choose('scenario',1);
  await act('explore');
  await slot(1);
  assert.equal(await p.$('[data-act=expire]'),null);
  assert((await visible('#ux-account')).includes('rechecked'));
  await act('confirm');
  await waitStage('success');
  await verifyBooking('2:30 PM',170);
  assert((await text('.ux-proposal')).includes('AED 170'));
  await reset();
  await act('explore');
  await slot(3);
  await act('back');
  await act('keep');
  await stage('kept');
  await verifyBooking('10:00 AM',150);
  await reset();
  await act('explore');
  await slot(1);
  await act('expire');
  await reset();
  await act('explore');
  await slot(2);
  await act('confirm');
  await reset();
  await new Promise(resolve=>setTimeout(resolve,1600));
  await stage('current');
  await act('explore');
  await slot(3);
  await act('confirm');
  await waitStage('failure');
  await reset();
  console.log('PASS pending, failure, recovery, expiry, selected price, records, reset, announcements and comprehension');
  // Test the clipboard contract without writing to the owner's system clipboard.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
    writeText:async value=>{window.copied=value}
  }}));
  for(const lang of [0,1]){
    await choose('language',lang);
    for(const mode of [0,1]){
      await choose('condition',mode);
      const local='.ux-local:not([hidden])';
      assert.deepEqual(await p.$eval(local,e=>[e.lang,e.dir,getComputedStyle(e).direction]),lang?['ar','rtl','rtl']:['en','ltr','ltr']);
      assert((await text(local)).includes(lang?'20 يناير 2027':'20 January 2027'));
      assert((await text(local)).includes('10:00'));
      assert((await text('#ux-criteria')).includes(lang?'Arabic':'English'));
      assert((await text('#ux-criteria')).includes(mode?'pasted value':'Simulated defect'));
      assert.equal(await text(local+' bdi.ux-code'),mode?'DXB-417':'417-DXB');
      assert.equal(await p.$eval('#ux-copy-panel input',e=>e.value),'DXB-417');
      if(mode){
        await act('copy');
        assert.equal(await p.evaluate(()=>window.copied),'DXB-417');
      }
      if(lang)await checkAxe('.ux-bidi');
      await shot('.ux-bidi','reference-'+lang+'-'+mode);
    }
  }
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}));
  await act('copy');
  assert.equal(await p.evaluate(()=>document.activeElement.value.substring(document.activeElement.selectionStart,document.activeElement.selectionEnd)),'DXB-417');
  await p.focus('[name=language]:checked');
  await p.keyboard.press('ArrowLeft');
  assert.equal(await p.$eval('.ux-local:not([hidden])',e=>e.lang),'en');
  await p.setViewport({width:390,height:844,hasTouch:true});
  await visit();
  await tap('[name=language][value="1"]');
  assert.equal(await p.$eval('.ux-local:not([hidden])',e=>e.lang),'ar');
  await tap('[name=condition][value="0"]');
  assert.equal(await text('.ux-local:not([hidden]) .ux-code'),'417-DXB');
  await tap('[data-act=explore]');
  await tap('[data-slot="2"]');
  await stage('review');
  await reset();
  await p.setViewport({width:1440,height:900,hasTouch:false});
  await visit();
  await axe();
  for(const w of widths){
    await size(w);
    await reference.setViewport({width:w,height:900});
    assert.deepEqual(await geometry(p),await geometry(reference));
    const defects=await p.evaluate(()=>{
      const root=document.querySelector('.ux-page');
      const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
      const issues=[];
      if(new Set(ids).size!==ids.length)issues.push('duplicate id');
      if(document.documentElement.scrollWidth>innerWidth)issues.push('overflow');
      for(const el of root.querySelectorAll('p,svg,.ux-paper,.wrap,.ux-phone,.btn,summary')){
        const r=el.getBoundingClientRect();
        if(!r.width)continue;
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)issues.push(el.outerHTML.slice(0,70));
      }
      for(const el of root.querySelectorAll('.ux-art')){
        if(!el.getBBox().width||getComputedStyle(el).visibility!=='visible')issues.push('invisible art');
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
      // Keep each capture below Chrome's large bitmap limit.
      const height=await p.evaluate(()=>document.documentElement.scrollHeight);
      for(let y=0;y<height;y+=12000){
        const part=y ? '-continued' : '';
        await p.screenshot({path:out+'/full-'+w+part+'.png',
          clip:{x:0,y,width:w,height:Math.min(12000,height-y)},captureBeyondViewport:true});
      }
      for(let i=1;i<=10;i++)await shot(section(i),w+'-'+i);
      await size(w);
      await p.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
      await ready();
      await p.screenshot({path:out+'/footer-'+w+'.png'});
    }
    for(const sel of ['.consult-hero .btn','.ux-contact .btn','.ux-contact a[href*=\"wa.me\"]','.ux-contact a[href*=\"final-form\"]']){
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

    await act('explore');
    await stage('choose');
    await reset();
    await act('explore');
    await slot(1);
    await stage('review');
    await reset();
    await choose('language',1);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
    if([320,390].includes(w))await shot('.ux-bidi','rtl-'+w);
    await choose('language',0);
    if(w===390){
      await act('explore');
      await slot(1);
      await act('confirm');
      await waitStage('failure');
      await shot('.ux-lab','failure-mobile');
      await act('retry');
      await slot(2);
      await act('confirm');
      await waitStage('success');
      await shot('.ux-lab','success-mobile');
      await reset();
    }
  }
  for(const sel of ['.ux-tabs input:checked','[data-act=explore]','.ux-contact a','summary']){
    await p.keyboard.press('Tab');
    await p.focus(sel);
    assert(await p.$eval(sel,e=>getComputedStyle(e.matches('input')?e.nextElementSibling:e).outlineStyle!=='none'),sel);
  }
  await p.setJavaScriptEnabled(false);
  await p.goto(url,{waitUntil:'load'});
  assert((await visible('.ux-lab')).includes('expired hold'));
  assert.equal((await p.$$('.ux-contact a')).length,3);
  assert((await visible('.ux-bidi')).includes('موعدي'));
  assert((await visible('.ux-bidi')).includes('My appointment'));
  for(const el of await p.$$('summary')){
    await el.click();
    assert(await el.evaluate(e=>e.parentNode.open||e===document.querySelector('summary')));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 14 widths, studios, contact, fallback, FAQ and assets');
} finally {await browser.close();}
