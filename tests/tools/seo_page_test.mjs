import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {CHROME,OUT,ROOT} from './lib/env.mjs';

import {execFileSync} from 'node:child_process';
import path from 'node:path';

const origin='http://localhost:8001', url=origin+'/services/seo/';
const out=OUT+'/seo-page';
fs.mkdirSync(out,{recursive:true});
// Exercise the default build in an isolated fixture, including a future active SEO link.
// A sentinel outside public/ stands in for the restricted content.
const fixture=path.join(out,'build-fixture');
const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8');
const put=(file,content)=>fs.writeFileSync(path.join(fixture,file),content);
for(const dir of ['public','pages'])fs.mkdirSync(path.join(fixture,dir),{recursive:true});
for(const file of ['build-pages.mjs','pages/growth-strategy.html','pages/seo.html'])put(file,read(file));
put('pages/seo-insight.html','RESTRICTED_TEST_SENTINEL');
const home=read('public/index.html');
assert(!fs.existsSync(path.join(ROOT,'public/services/seo/index.html')));
assert(!home.includes('href="/services/seo/"'));
assert(!read('public/js/seo.js').includes('69 active users'));
assert.equal(read('tests/.out/seo-preview/js/web3forms-config.js'),'');
put('public/index.html',home.replace('<div class="directory__foot">','<a href="/services/seo/">SEO</a><div class="directory__foot">'));
execFileSync(process.execPath,['build-pages.mjs'],{cwd:fixture});
const built=fs.readFileSync(path.join(fixture,'public/services/seo/index.html'),'utf8');
assert(built.includes('AI Visibility Intelligence') && !/RESTRICTED_TEST_SENTINEL|seo-project|69 active users|1 minute 37 seconds/.test(built));
for(const file of ['index.html','services/growth-strategy/index.html']){
  assert.equal(read('tests/.out/seo-preview/'+file),read('public/'+file));
}
console.log('PASS route disabled and project excluded even with a simulated active link');

const browser=await puppeteer.launch({executablePath:CHROME});
const errors=[];
try {
  const p=await browser.newPage();
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(origin+'/') || r.url().startsWith('data:')))return r.continue();
    errors.push('Unexpected request');
    r.abort();
  });
  p.on('pageerror',e=>errors.push(e.name));
  p.on('console',m=>{if(m.type()==='error')errors.push('console error')});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status())});
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.goto(url,{waitUntil:'load'});
  await p.evaluate(()=>document.fonts.ready);
  await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
  // The local client reference never enters the preview tree.
  const source=path.join(ROOT,'client-content/service-pages-revised/UGA-02-SEO-and-AI-Search-Final.md');
  if(fs.existsSync(source)){
    const lines=fs.readFileSync(source,'utf8').split(/\r?\n/);
    const normal=s=>s.replace(/\s+/g,' ').replace(/\s+([.,])/g,'$1').trim();
    const rendered=normal(await p.$eval('main',e=>e.textContent));
    let count=0;
    for(const [i,line] of lines.entries()){
      if(i<57 || !line || line.startsWith('|---'))continue;
      const plain=line.replace(/^#+ /,'').replaceAll('**','').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
      for(const part of plain.split(i===194?/(?<=\.) /:/\|/).filter(Boolean)){
        assert(rendered.includes(normal(part)),'Missing text at client line '+(i+1));
        count++;
      }
    }
    console.log('PASS client copy checks',count);
  } else console.log('SKIP local client reference unavailable');
  assert.deepEqual(await p.$$eval('[data-related]',a=>a.map(e=>e.dataset.related)),[
    '/services/website-development/','/services/ecommerce-development/','/services/lead-generation/',
    '/services/conversion-rate-optimisation/','/services/crm-automation/'
  ]);
  assert(await p.evaluate(()=>document.documentElement.lang==='en' &&
    document.querySelector('meta[name="description"]').content==='Find gaps in Google Search, Maps and AI answers. Get a free visibility review for one UAE service and see which page to improve first.' &&
    document.querySelectorAll('.service-page h2').length===11 &&
    !document.querySelector('.seo-example a') &&
    ![...document.querySelectorAll('.seo-block *')].some(e=>e.getAnimations().length)));
  const problems=[];
  const scan=()=>p.evaluate(async()=> (await axe.run(document)).violations.flatMap(v=>v.nodes.map(n=>v.id+' '+n.target.join(' '))));
  const reference={};
  // Compare whole-document findings with the frozen shared shell at each width.
  await p.goto(origin+'/services/growth-strategy/');
  await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
  for(const width of [320,390,768,1024,1280,1440,1920]){
    await p.setViewport({width,height:900});
    reference[width]=await scan();
  }
  await p.goto(url);
  await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
  await p.evaluate(()=>document.fonts.ready);
  const widths=[1440,390,320,768,1024,1280,1920,375,640,959,960,1120,1153];
  for(const [index,width] of widths.entries()){
    const height=width<600?740:900;
    await p.setViewport({width,height});
    await p.evaluate(()=>{scrollTo(0,0);for(const s of ['.seo-groups','.seo-language'])document.querySelectorAll(s+' details').forEach((d,i)=>d.open=i===0)});
    await p.evaluate(async()=>{document.body.offsetWidth;await document.fonts.ready});
    const layout=await p.evaluate(()=>{
      const sections=[...document.querySelectorAll('.service-page > section')];
      const overflow=[...document.querySelectorAll('main *')].filter(e=>!(e instanceof SVGElement) && e.clientWidth && e.scrollWidth>e.clientWidth+1 &&
        !e.matches('.visually-hidden')).map(e=>e.className||e.tagName);
      return {heights:sections.map(s=>s.offsetHeight),overflow,width:document.documentElement.scrollWidth};
    });
    console.log(width,layout.heights.join(','),layout.width,layout.overflow.slice(0,8));
    if(layout.overflow.length || layout.width!==width || layout.heights.length!==12)problems.push('layout '+width);
    if(index<7){
      const violations=await scan();
      console.log('axe',width,violations);
      const main=await p.evaluate(async()=> (await axe.run(document.querySelector('main'))).violations.map(v=>v.id));
      if(main.length || violations.some(x=>!reference[width].includes(x) || !x.startsWith('region ')))problems.push('axe '+width);
    }
    if(index<3){
      await p.screenshot({path:out+'/'+width+'.png',fullPage:true});
      for(const [j,section] of (await p.$$('.service-page > section')).entries()){
        const clip=await section.evaluate(el=>({x:0,y:el.getBoundingClientRect().top+scrollY,width:innerWidth,height:el.offsetHeight}));
        await p.screenshot({path:out+'/'+width+'-'+(j+1)+'.png',clip});
      }
    }
    const expanded=await p.evaluate(()=>{
      document.querySelectorAll('.seo-groups details,.seo-language details').forEach(d=>d.open=true);
      return document.documentElement.scrollWidth;
    });
    if(expanded!==width)problems.push('expanded '+width+' '+expanded);
  }
  await p.setViewport({width:1440,height:900});
  await p.goto(url);
  const state=()=>p.evaluate(()=>[...document.querySelectorAll('input[type=radio]:checked')].map(e=>e.getAttribute('aria-controls')));
  assert.deepEqual(await state(),['priority-0','place-0','engine-1','analysis-0']);
  const select=async(name,i)=>{
    const selector='input[name="'+name+'"][value="'+i+'"]';
    await p.$eval(selector,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
    await p.click(selector);
    assert(await p.$eval(selector,e=>e.checked && document.getElementById(e.getAttribute('aria-controls')).getClientRects().length===1),selector);
  };
  const expected=[
    "Whether you have a dedicated page that answers the buyer\u2019s questions",
    "Which searches bring people in and what the page asks them to do",
    "Old URLs, redirects, missing content and changes to internal links",
    "The information on Maps, branch pages and third-party listings"
  ];
  for(let i=0;i<4;i++){
    await select('priority',i);
    assert.deepEqual(await p.$$eval('.seo-answer',els=>els.filter(e=>e.offsetWidth).map(e=>e.querySelector('p').textContent)),[expected[i]]);
  }
  await p.keyboard.press('ArrowUp');
  assert(await p.evaluate(()=>document.activeElement.checked && document.activeElement.value==='2' &&
    getComputedStyle(document.activeElement.parentElement).outlineStyle==='solid'));
  const groups=await p.$$('.seo-groups summary');
  for(const h of groups.slice(1))await h.click();
  assert.equal((await p.$$('.seo-groups details[open]')).length,3);
  assert.equal((await p.$$('.seo-keywords tbody tr')).length,3);
  for(const width of [1440,390,320]){
    await p.setViewport({width,height:800});
    assert(await p.$eval('.seo-keywords',t=>t.getBoundingClientRect().right<=innerWidth &&
      [...t.querySelectorAll('td')].every(e=>e.offsetWidth>0 && e.scrollWidth<=e.clientWidth+1)));
  }
  await p.setViewport({width:1280,height:850});
  for(const i of [1,0]){
    await select('place',i);
    assert.equal((await p.$$('#place-'+i+' li')).length,4);
    assert(await p.$eval('#place-'+(1-i),e=>!e.offsetWidth));
  }
  for(const el of await p.$$('.seo-language summary')){
    await el.focus();
    await p.keyboard.press('Enter');
    if(!await el.evaluate(e=>e.parentElement.open))await p.keyboard.press('Space');
    assert(await el.evaluate(e=>e.parentElement.open));
  }
  assert(await p.$$eval('[lang=ar]',a=>a.length===2 && a.every(e=>getComputedStyle(e).direction==='rtl' && e.textContent.trim()==='\u062a\u0635\u0644\u064a\u062d \u0645\u0643\u064a\u0641\u0627\u062a \u0641\u064a \u062f\u0628\u064a')));
  const example=await p.$eval('.seo-example',e=>e.textContent);
  for(let i=0;i<4;i++){
    await select('engine',i);
    for(let j=0;j<3;j++){
      await select('analysis',j);
      assert.equal(await p.$eval('.seo-example',e=>e.textContent),example);
      assert.deepEqual(await p.$$eval('.seo-example span',els=>els.map(e=>getComputedStyle(e).backgroundColor==='rgb(252, 163, 17)')),
        [j===0,j===2,j===1]);
    }
  }
  const faq=await p.$$('#faqs summary');
  assert.equal(faq.length,6);
  assert.equal((await p.$$('#faqs [open]')).length,0);
  for(const el of faq){
    await el.focus();
    await p.keyboard.press('Enter');
    assert(await el.evaluate(e=>e.parentElement.open && document.querySelectorAll('#faqs [open]').length===1));
  }
  await p.keyboard.press('Space');
  assert.equal((await p.$$('#faqs [open]')).length,0);
  assert(await p.evaluate(()=>document.title==='SEO Agency in Dubai for Google and AI Search | UGA' &&
    document.querySelector('meta[name=robots]').content.includes('noindex') &&
    document.querySelectorAll('h1').length===1 && document.querySelector('.seo-project') &&
    !document.querySelector('a[href="/services/seo/"]') &&
    document.querySelectorAll('[data-related]:not([href])').length===5 &&
    [...document.querySelectorAll('a[href^="#"]')].every(e=>document.getElementById(e.hash.slice(1)))));
  const ctas=await p.$$('.service-page a[href="#get-your-uae-growth-blueprint"]');
  assert.equal(ctas.length,2);
  for(const cta of ctas){
    await cta.click();
    await p.waitForFunction(()=>Math.abs(document.querySelector('.review').getBoundingClientRect().top-73)<2,{timeout:3000});
  }
  console.log('PASS interactions, disclosures, 12 AI combinations, links and layout');
  const client=await p.createCDPSession();
  await client.send('Emulation.setTouchEmulationEnabled',{enabled:true});
  await p.setViewport({width:320,height:640});
  await p.$eval('.seo-priority input[value="1"]',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await p.tap('.seo-priority input[value="1"]');
  assert.equal((await state())[0],'priority-1');
  assert(await p.evaluate(()=>!window.WEB3FORMS_ACCESS_KEY));
  await p.$eval('#service-form',f=>{
    f.elements.name.value='Example';
    f.elements.business.value='Example';
    f.elements.phone.value='123456789';
    f.requestSubmit();
  });
  await p.waitForSelector('#service-msg.msg--err');
  // In-memory test value only. The request interceptor still blocks every non-local request.
  await p.evaluateOnNewDocument(()=>{
    window.WEB3FORMS_ACCESS_KEY=crypto.randomUUID();
    window.attempts=[];
    window.fetch=async (endpoint,{method,body,signal,referrerPolicy})=>{
      const result={};
      for(const key of ['form_name','service','source_path','page_url','name','business','contact','phone','email','growth_priority']) result[key]=body.get(key);
      attempts.push({result,valid:endpoint==='https://api.web3forms.com/submit' && method==='POST' &&
        referrerPolicy==='no-referrer' && body.get('access_key')===window.WEB3FORMS_ACCESS_KEY});
      if(window.scenario==='network')throw new Error('offline');
      if(window.scenario==='timeout')return new Promise((resolve,reject)=>signal.addEventListener('abort',()=>reject(signal.reason)));
      if(window.scenario==='pending')await new Promise(resolve=>window.release=resolve);
      return {ok:window.scenario!=='http',json:async()=>({success:window.scenario!=='rejection'})};
    };
  });
  await p.goto(url+'?test=private#faqs');
  assert.deepEqual(await p.$$eval('.review-offer a',els=>els.map(e=>e.getAttribute('href'))),[
    '/#final-form',
    'https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20Please%20review%20the%20search%20visibility%20of%20this%20page%20in%20the%20UAE.%20The%20URL%20is%20',
    'https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=seo'
  ]);
  const base={name:'Demo',business:'Example Co'}, phone='123456789', email='demo@example.com';
  const send=(values,mode)=>p.$eval('#service-form',(f,v,m)=>{
    window.scenario=m;
    f.reset();
    for(const [k,val] of Object.entries(v))f.elements[k].value=val;
    f.requestSubmit();
  },values,mode);
  for(const [values,key] of [[{business:'Example'},'name'],[{name:'Demo'},'business'],[base,'phone'],
    [{...base,phone:'abc',email},'phone'],[{...base,email:'bad',phone},'email']]){
    await send(values);
    assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('aria-describedby')==='service-msg' &&
      document.activeElement.getAttribute('aria-invalid')==='true' && document.activeElement.name),key);
  }
  assert.equal(await p.evaluate(()=>attempts.length),0);
  for(const mode of ['http','rejection','network','timeout']){
    const start=Date.now();
    await send({...base,phone,investment:'Page'},mode);
    await p.waitForSelector('#service-msg.msg--err');
    if(mode==='timeout')assert(Date.now()-start>=14900);
    assert(await p.$eval('#service-form',f=>f.elements.investment.value==='Page' && !f.querySelector('button').disabled));
  }
  for(const values of [{phone},{email},{phone,email,investment:'AC service in Dubai'}]){
    const count=await p.evaluate(()=>attempts.length);
    await send({...base,...values},'pending');
    assert(await p.$eval('#service-form',f=>{
      f.requestSubmit();
      return f.querySelector('button').disabled && !!f.querySelector('.msg--sending[role=status]');
    }));
    assert.equal(await p.evaluate(()=>attempts.length),count+1);
    assert.deepEqual(await p.evaluate(()=>attempts.at(-1)),{valid:true,result:{
      form_name:'SEO & AI search',service:'SEO & AI search',source_path:'/services/seo/',page_url:origin,
      ...base,contact:values.phone||values.email,phone:values.phone||'Not specified',
      email:values.email||'Not specified',growth_priority:values.investment||''
    }});
    await p.evaluate(()=>release());
    await p.waitForSelector('#service-msg.msg--ok');
    assert(await p.$eval('#service-form',f=>!f.elements.name.value && !f.querySelector('button').disabled));
  }
  for(const width of [320,390,768,1024,1440]){
    await p.setViewport({width,height:width<600?640:850});
    assert(await p.evaluate(async()=>{
      for(const e of document.querySelectorAll('#service-form input,#service-form textarea,#service-form button,#service-msg')){
        e.scrollIntoView({block:'center',behavior:'instant'});
        await new Promise(done=>requestAnimationFrame(done));
        const a=e.getBoundingClientRect(), w=document.querySelector('.wa').getBoundingClientRect();
        if(a.top<73 || (a.right>w.left && a.bottom>w.top && a.top<w.bottom))return false;
      }
      return true;
    }));
  }
  console.log('PASS 5 invalid cases, 4 provider failures including 15s timeout, 3 contact combinations and duplicate locks');
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert(await p.$eval('#service-form',f=>f.method==='post' && f.querySelector('button').disabled && !!f.querySelector('noscript a')));
  await p.click('.seo-priority input[value="3"]');
  assert(await p.$eval('#priority-3',e=>!!e.offsetWidth));
  await p.click('#faqs summary');
  assert(await p.$eval('#faqs details',e=>e.open));
  console.log('PASS no-script fallback');
  assert.deepEqual(errors,[]);
  assert.deepEqual(problems,[]);
} finally {await browser.close()}
