import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {CHROME,OUT,ROOT} from './lib/env.mjs';

import path from 'node:path';

const origin='http://localhost:8002', url=origin+'/services/performance-marketing/';
const out=OUT+'/performance-marketing-page';
fs.mkdirSync(out,{recursive:true});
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
  const source=fs.readFileSync(path.join(ROOT,'client-content/service-pages-revised/UGA-03-Performance-Marketing-Final.md'),'utf8').replaceAll('\r','');
  const copy=source.slice(source.indexOf('\n# '));
  const norm=s=>s.replace(/\s+/g,' ').replace(/\s+([.,])/g,'$1').trim();
  const rendered=norm(await p.$eval('main',e=>e.textContent));
  let checks=0;
  for (const line of copy.trim().split('\n').filter(t=>t && !t.startsWith('|---'))) {
    const plain=line.replace(/^(#+|-) /,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
    for(const part of plain.split(/\*\*|\|/).filter(t=>t.trim())){
      const expected=norm(part).replace(/^((Spend by campaign|Enquiries|Sales|Budget decision))\.$/,'$1');
      assert(rendered.includes(expected),expected);
      checks++;
    }
  }
  for(const [,label,href] of copy.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
    const deferred=href.startsWith('/services/') && !href.includes('growth-strategy');
    assert(await p.evaluate((label,href,deferred)=>[...document.querySelectorAll(deferred?'main span[data-related]':'main a')].some(el=>el.textContent.trim()===label && el.getAttribute(deferred?'data-related':'href')===href),label,href,deferred),label);
  }
  assert(!/publishing_notes|canonical_path|shared_service_directory|Hypothetical example, not actual campaign data/.test(rendered));
  assert.equal(await p.$$eval('.pm-page > section',els=>els.length),11);
  assert.equal(await p.$eval('#investment-note',e=>e.labels[0].textContent.replace(' (optional)','')),source.match(/optional_prompt: (.+)/)[1]);
  console.log('PASS content units',checks);
  const problems=[];
  const widths=[1440,390,320,1920,1280,1024,961,960,959,768,767,441,440,375];
  for(const width of widths){
    await p.setViewport({width,height:width<500?568:720});
    await p.evaluate(async()=>{await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
    const issues=await p.evaluate(async()=>{
      const failures=[];
      if(document.documentElement.scrollWidth>innerWidth)failures.push('page overflow');
      const rect=el=>el.getBoundingClientRect();
      const desktop=matchMedia('(min-width:60rem)').matches;
      for(const selector of ['.pm-pre > p','.pm-accent > p','.pm-retarget > p']){
        const el=document.querySelector(selector), style=getComputedStyle(el);
        const parent=el.parentElement, available=parent.clientWidth-parseFloat(getComputedStyle(parent).paddingLeft);
        const lines=Math.round(rect(el).height/parseFloat(style.lineHeight));
        if(Math.abs(rect(el).width-available)>1 || style.whiteSpace==='nowrap' ||
          (innerWidth<=441 && lines<2) || (innerWidth>=1440 && lines!==(selector.includes('accent')?2:1))){
          failures.push(selector+' width or wrapping');
        }
      }
      function checkPair(pair){
        const [copy,art]=[...pair.children].map(rect);
        if(desktop ? Math.abs(copy.top+copy.bottom-art.top-art.bottom)>2 : copy.bottom>art.top){
          failures.push('Unbalanced or overlapping columns in '+pair.closest('section').getAttribute('aria-labelledby'));
        }
      }
      checkPair(document.querySelector('#pm-title-6 + .pm-cols'));
      for(const group of ['decision','channel']){
        const controls=document.querySelector('.pm-'+group);
        const deck=controls.nextElementSibling, section=controls.closest('section');
        const original=controls.querySelector(':checked'), height=rect(section).height;
        for(const [index,input] of [...controls.querySelectorAll('input')].entries()){
          input.click();
          // Allow the browser to apply :has(:checked) before measuring the new panel.
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
          const panel=deck.children[index];
          for(let frame=0;frame<30 && getComputedStyle(panel).visibility!=='visible';frame++){
            await new Promise(done=>requestAnimationFrame(done));
          }
          if(!panel.offsetWidth || getComputedStyle(panel).visibility!=='visible' ||
            document.documentElement.scrollWidth>innerWidth || (desktop && Math.abs(rect(section).height-height)>1)){
            failures.push([group,index,panel.offsetWidth,getComputedStyle(panel).visibility,rect(section).height,height]);
          }
          checkPair(group==='channel'?panel:controls.closest('.pm-cols'));
        }
        original.click();
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
      }
      for(const el of document.querySelectorAll('.pm-page :is(h1,h2,h3,h4,table,th,td,.pm-panel,.pm-tile,.btn,label,.pm-flow,.pm-art,input,textarea)')){
        if(!el.getClientRects().length || getComputedStyle(el).visibility==='hidden')continue;
        const r=el.getBoundingClientRect();
        if(r.left<-.5 || r.right>innerWidth+.5 || (el.clientWidth && el.scrollWidth>el.clientWidth+2 && el.tagName!=='INPUT'))failures.push(el.tagName+' '+el.className+' '+el.textContent.trim().slice(0,24));
      }
      if(document.querySelector('.pm-page').getAnimations({subtree:true}).some(a=>a instanceof CSSAnimation))failures.push('motion');
      return failures;
    });
    const violations=await p.evaluate(async()=> (await axe.run(document.querySelector('main'))).violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target.join(' '))]));
    console.log(width,JSON.stringify([issues,violations]));
    if(issues.length||violations.length)problems.push(width);
    if([1440,390,320].includes(width)){
      await p.screenshot({path:out+'/'+width+'.png',fullPage:true});
      const sections=await p.$$('.pm-page > section');
      for(const [i,s] of sections.entries())await p.screenshot({clip:await s.boundingBox(),captureBeyondViewport:true,path:out+'/'+width+'-'+(i+1)+'.png'});
    }
  }
  await p.setViewport({width:1440,height:900});
  console.log('Document axe',await p.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))])));
  const choose=async (group,index)=>{
    const selector='.pm-'+group+' input';
    await p.focus(selector+':checked');
    const current=+await p.$eval(selector+':checked',el=>el.value);
    for(let i=0;i<Math.abs(index-current);i++)await p.keyboard.press(index>current?'ArrowRight':'ArrowLeft');
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await p.waitForFunction((group,index)=>{
      const groupEl=document.querySelector('.pm-'+group);
      const deck=groupEl.nextElementSibling.matches('.pm-map')?groupEl.nextElementSibling.nextElementSibling:groupEl.nextElementSibling;
      return [...deck.children].every((el,i)=>(getComputedStyle(el).visibility==='visible' && el.offsetWidth>0)===(i===index));
    },{timeout:2500},group,index).catch(async err=>{
      console.log(group,index,await p.evaluate(group=>[...document.querySelectorAll('.pm-'+group+' ~ .pm-deck > *')].map(e=>[e.offsetWidth,getComputedStyle(e).visibility,e.textContent.slice(0,32)]),group));
      throw err;
    });
    assert(await p.$eval(selector+':checked',(el,i)=>+el.value===i && el.matches(':focus-visible'),index));
  };
  const selected=async name=>p.$$eval('.pm-'+name+' ~ .pm-deck > *',els=>els.filter(el=>el.offsetWidth && getComputedStyle(el).visibility==='visible').map(el=>el.textContent.replace(/\s+/g,' ').trim()));
  const decisions=[
  [
    "Preserve what works",
    "Review existing campaigns against accepted enquiries and fulfilled orders before making unnecessary changes.",
    "Existing campaign history",
    "Accepted enquiries",
    "Confirmed purchases"
  ],
  [
    "Improve what needs attention",
    "Investigate conversion settings, recent changes and the quality of recorded customer actions.",
    "Conversion settings",
    "Rejected enquiries",
    "Purchase and refund records"
  ],
  [
    "Review before committing more spend",
    "Identify where further evidence is needed before reallocating advertising budget.",
    "Evidence gaps",
    "Optimisation signals",
    "Budget review"
  ]
];
  const reports=[["Spend by campaign","Reconcile the amount billed by Google Ads or Meta with the campaign dates and currency.","Platform billing","Reconciled campaign spend","Reporting field","Verification method","Platform","Google Ads / Meta","Campaign dates","Match reporting period","Currency","Verify billing currency","Billed amount","Reconcile platform records"],["Enquiries","Check completed forms against the website analytics and the records that reached sales. Report click-to-call taps separately from answered calls.","Website events","Verified enquiry records","Reporting field","Verification method","Completed forms","Match analytics and sales records","Click-to-call taps","Report separately","Answered calls","Verify conversations","Sales records","Confirm received enquiries"],["Sales","Match the original source to an order or deal reference. Keep unmatched sales visible and remove duplicate transaction IDs.","Platform attribution","Unique business transactions","Reporting field","Verification method","Original source","Match to order or deal","Transaction ID","Check duplicates","Unmatched sales","Keep visible","Confirmed business","Reconcile unique records"],["Budget decision","For each campaign, explain what to continue, what to change and when the next group of enquiries will be mature enough to assess.","Commercial evidence","Next budget decision","Reporting field","Verification method","Continue","Activity supported by evidence","Change","Areas requiring improvement","Assessment period","Allow enquiries to mature","Next review","Agree decision timing"]];
  assert.deepEqual(await p.$$eval('.pm-controls :checked',els=>els.map(e=>e.value)),['0','0','1','0','0']);
  for(let i=0;i<3;i++){
    await choose('decision',i);
    const panel=await selected('decision');
    assert(panel.length===1 && decisions[i].every(t=>panel[0].includes(t)));
    await choose('channel',i);
    const channel=await selected('channel');
    assert(channel.length===1 && channel[0].includes(['Search intent','Creative testing','B2B buying committee'][i]));
  }
  for(let i=0;i<4;i++){
    await choose('category',i);
    const report=await selected('category');
    assert(report.length===1 && reports[i].every(t=>report[0].includes(t)) && !/\d/.test(report[0]));
  }
  for(const full of [false,true]){
    await choose('city',1);
    if(full)await p.$eval('.pm-ops [type=checkbox]',e=>e.click());
    for(const city of [0,1])for(const lang of [0,1]){
      await choose('city',city);
      await choose('language',lang);
      const [location,language]=await p.$eval('.pm-ops',el=>[...el.querySelectorAll('.pm-deck')].map(e=>e.innerText));
      assert(location.includes(city?(full?'Offer a later date or pause':'Advertise the next available Tuesday'):'Align ads with daily availability'));
      assert(language.includes(lang?'إعلان عربي':'English ad'));
      assert(await p.$eval('.pm-flow[lang=ar]',e=>getComputedStyle(e).direction==='rtl' && e.textContent.includes('رد بالعربية')));
    }
  }
  console.log('PASS three decisions, three channels, four reports and eight location/capacity/language combinations');
  const calc=values=>p.$eval('.pm-inputs',(el,values)=>{
    const inputs=el.querySelectorAll('input');
    if(values){
      inputs.forEach((e,i)=>e.value=values[i]);
      inputs[0].dispatchEvent(new Event('input',{bubbles:true}));
    }
    return [...document.querySelectorAll('.pm-results strong')].map(e=>e.textContent);
  },values);
  const cases=[
    [null,[2000,1500,300]],[[6000,40,500,20],[2400,1900,380]],[[5000,50,500,20],[2500,2000,400]],
    [[5000,40,100,20],[2000,1900,380]],[[5000,40,500,0],[2000,1500,0]],[[5000,40,500,100],[2000,1500,1500]],
    [[0,40,500,20],[0,0,0]],[[5000,0,500,20],[0,0,0]],[[5000,40,2200,20],[2000,0,0]],
    [[5000.25,40,500,20],[2000.1,1500.1,300.02]],[[100,110,0,-3],[100,100,0]]
  ];
  for(const [inputs,expected] of cases)assert.deepEqual(await calc(inputs),expected.map(n=>'AED '+n.toLocaleString('en-US')));
  for(const value of ['',-1,'invalid',1e15,0.001])assert.deepEqual(await calc([value,40,500,20]),['—','—','—']);
  assert.deepEqual(await calc([5000,40,500,20]),await calc(null));
  assert(await p.evaluate(()=>{
    const boxes=[...document.querySelectorAll('.pm-pre input')];
    for(const el of boxes){el.click();if(!el.checked||boxes.filter(e=>e.checked).length!==1)return false;el.click();}
    return boxes.length===4 && !localStorage.length && !sessionStorage.length && !document.cookie;
  }));
  assert(await p.evaluate(()=>document.querySelectorAll('.pm-compare th[scope=row]').length===3 &&
    document.querySelectorAll('.pm-compare th[scope=col]').length===3 &&
    document.querySelectorAll('.pm-ad .pm-mark').length===3 && !document.querySelector('.pm-ad :is(button,a)') &&
    document.querySelectorAll('.pm-retarget .pm-tile').length===2 &&
    document.querySelectorAll('.pm-invest > .pm-tile').length===4 &&
    document.querySelector('.pm-invest > :nth-child(2)').classList.contains('pm-gold') &&
    document.querySelector('.pm-invest svg.pm-art path') && document.querySelector('.pm-invest .pm-white').textContent.includes('An agreed commercial proposal') &&
    !/AED|%/.test(document.querySelector('.pm-invest').textContent)));
  console.log('PASS 16 calculator cases, four checks, comparison, annotations and investment structure');
  const faq=await p.$$('#faqs summary');
  assert.equal(faq.length,5);
  assert.equal((await p.$$('#faqs [open]')).length,0);
  for(const el of faq){
    await el.focus();
    await p.keyboard.press('Enter');
    assert(await el.evaluate(e=>e.parentElement.open && document.querySelectorAll('#faqs [open]').length===1));
  }
  await p.keyboard.press('Space');
  assert.equal((await p.$$('#faqs [open]')).length,0);
  const ctas=await p.$$('.service-page a[href="#get-your-uae-growth-blueprint"]');
  assert.equal(ctas.length,2);
  for(const cta of ctas){
    await cta.click();
    await p.waitForFunction(()=>Math.abs(document.querySelector('.review').getBoundingClientRect().top-73)<2,{timeout:3000});
  }
  console.log('PASS interactions, disclosures, five FAQs, links and layout');
  const client=await p.createCDPSession();
  await client.send('Emulation.setTouchEmulationEnabled',{enabled:true});
  await p.setViewport({width:320,height:640});
  await p.$eval('.pm-decision input[value="1"]',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await p.tap('.pm-decision input[value="1"]');
  assert((await selected('decision'))[0].includes('Improve what needs attention'));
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
    'https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20I%E2%80%99d%20like%20to%20review%20the%20goal%20and%20tracking%20for%20this%20campaign.%20The%20ad%20or%20page%20is%20',
    'https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=performance-marketing'
  ]);
  const base={name:'Demo',business:'Example Co'}, phone='123456789', email='demo@example.com';
  const send=(values,mode)=>p.$eval('#service-form',(f,v,m)=>{
    window.scenario=m;
    f.reset();
    for(const [k,val] of Object.entries(v))f.elements[k].value=val;
    f.requestSubmit();
  },values,mode);
  for(const [values,key] of [[{},'name'],[{business:'Example'},'name'],[{name:'Demo'},'business'],[base,'phone'],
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
      form_name:'Paid media',service:'Paid media',source_path:'/services/performance-marketing/',page_url:origin,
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
  console.log('PASS 6 invalid cases, 4 provider failures including 15s timeout, 3 contact combinations and duplicate locks');
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);
  await p.goto(url);
  for(const selector of ['.pm-training','.pm-ad','.pm-invest']){
    await p.$eval(selector,el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await p.waitForSelector(selector+'.pm-enter');
    assert(await p.$eval(selector,async el=>{
      const anim=el.getAnimations({subtree:true});
      await Promise.all(anim.map(a=>a.finished));
      return anim.length>=2 && anim.every(a=>a.effect.getTiming().iterations===1);
    }));
  }
  console.log('PASS one-shot reveals');
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert(await p.$eval('#service-form',f=>f.method==='post' && f.querySelector('button').disabled && !!f.querySelector('noscript a')));
  await p.$eval('.pm-channel input[value="1"]',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await p.click('.pm-channel input[value="1"]');
  await p.waitForSelector('.pm-channel + .pm-deck > :nth-child(2)',{visible:true,timeout:3000});
  assert((await selected('channel'))[0].includes('Creative testing'));
  await p.$eval('.pm-category input[value="2"]',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await p.click('.pm-category input[value="2"]');
  await p.waitForSelector('.pm-category + .pm-deck > :nth-child(3)',{visible:true,timeout:3000});
  assert((await selected('category'))[0].includes('Unique business transactions'));
  assert(await p.$eval('.pm-studio',el=>el.innerText.includes('AED 300') && el.innerText.includes('static example')));
  await p.$eval('#faqs summary',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await p.click('#faqs summary');
  assert(await p.$eval('#faqs details',e=>e.open));
  console.log('PASS no-script fallback');
  assert.deepEqual(errors,[]);
  assert.deepEqual(problems,[]);
} finally {await browser.close()}
