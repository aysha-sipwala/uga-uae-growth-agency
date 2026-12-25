import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {CHROME,OUT,ROOT} from './lib/env.mjs';

import path from 'node:path';

const origin='http://localhost:8003', url=origin+'/services/lead-generation/';
const out=OUT+'/lead-generation-page';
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
  const source=fs.readFileSync(path.join(ROOT,'client-content/service-pages-revised/UGA-04-Lead-Generation-Final.md'),'utf8').replaceAll('\r','');
  const copy=source.slice(source.indexOf('\n# '));
  const norm=s=>s.replace(/\s+/g,' ').replace(/\s+([.,])/g,'$1').trim();
  const rendered=norm(await p.$eval('main',e=>e.textContent));
  const lines=['',...source.split('\n')];
  const plain=t=>t.replace(/^#+ /,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const cells=n=>lines[n].split('|').slice(1,-1).map(v=>v.trim());
  const allText=sel=>p.$$eval(sel,els=>els.map(e=>e.textContent.trim()));
  const sections='.lg-page > section';
  const headings=copy.split('\n').filter(l=>/^#{1,2} /.test(l)).map(plain);
  assert.equal(await p.$$eval(sections,els=>els.length),10);
  assert.deepEqual(await allText('.lg-page h1,.lg-page h2'),headings);
  const prose=copy.split('\n').filter(l=>l && !l.startsWith('|'));
  for(const l of prose)assert(rendered.includes(norm(plain(l))),l);
  for(const [n,name] of [[78,'.lg-field article'],[102,'.lg-routes article']]){
    const rows=await allText(name);
    assert.equal(rows.length,n===78?5:4);
    rows.forEach((r,i)=>cells(n+i).forEach(c=>assert(r.includes(c),c)));
  }
  console.log('Verified prose and headings',prose.length,'and 22 table cells');
  assert.deepEqual(await p.$$eval('[data-related]',els=>els.map(e=>[e.dataset.related,e.tabIndex,e.closest('a')!==null])),
    [...copy.matchAll(/\]\((\/services\/[^)]+)\)/g)].map(m=>[m[1],-1,false]));
  assert(await p.evaluate(()=>{
    const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
    return new Set(ids).size===ids.length && document.querySelectorAll('.lg-page a[href="#get-your-uae-growth-blueprint"]').length===2 &&
      document.querySelector('section#get-your-uae-growth-blueprint #service-form') &&
      !document.querySelector('.lg-page [data-placeholder],link[rel=canonical],script[type="application/ld+json"]') &&
      document.querySelector('#service-form').dataset.service==='Lead generation';
  }));
  assert.deepEqual(await allText('.lg-roles h3'),['Facilities manager','Operations director','Procurement']);
  assert(rendered.includes('One shared commercial opportunity'));
  assert.deepEqual(await allText('.lg-launch ul li'),['Form issue','Transfer issue','Buyer choice']);
  assert.equal((await allText('.lg-change li')).length,8);
  const counts=async sel=>(await allText(sel)).map(Number);
  const totals=await counts('.lg-chart b');
  assert.deepEqual(totals,[72,18,15,9,6]);
  assert.equal(totals.reduce((a,b)=>a+b),120);
  assert.equal(totals[0]+totals[1],90);
  assert.equal(totals[0]-48,24);
  assert.deepEqual(await counts('.lg-metrics b'),[120,48,8]);
  const bars=await counts('.lg-bar b');
  assert.deepEqual(bars,[48,40,26,18,8]);
  assert(rendered.includes((100*bars.at(-1)/bars[0]).toFixed(1)+'%'));
  assert.deepEqual(await p.$$eval('.lg-bar span',els=>els.map(e=>+e.style.getPropertyValue('--count'))),bars);
  const shot=async(sel,name)=>{
    const e=await p.$(sel);
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.screenshot({clip:await e.boundingBox(),captureBeyondViewport:true,path:out+'/'+name+'.png'});
  };
  assert.deepEqual(await allText('.lg-page .btn--primary'),Array(3).fill(lines[17].trim().slice(7)));
  const questions=[
    "Does the requested work match the service the supplier offers?",
    "Can the supplier serve this location at the requested time?",
    "Can the team respond through the buyer’s preferred language and channel?",
    "What information is still needed before the enquiry can progress?",
    "Who is responsible for the next action?"
  ];
  assert.deepEqual(await allText('.lg-field article p:last-child'),questions);
  assert.deepEqual(await allText('.lg-case article p'),[
    'Genuine enquiry not yet reached.', 'Sales team.', 'Complete the agreed follow-up process before classifying the opportunity.',
    'Eligible company rejected due to capacity.', 'Sales or operations manager.', 'Review appointment availability and operational capacity.',
    'Requested address outside service area.', 'Campaign team.', 'Review geographic targeting and service-area messaging.'
  ]);
  assert.deepEqual(await allText('#faqs summary span:nth-child(2)'),[147,151,155,159,163].map(n=>plain(lines[n])));
  assert.deepEqual(await allText('#faqs details p'),[149,153,157,161,165].map(n=>lines[n]));
  assert.equal((await allText('[for=investment-note]'))[0],lines[22].slice(19)+' (optional)');
  const timeline=await allText('.lg-launch ol li');
  assert.equal(timeline[2],'Agreed advertisements or pages');
  assert(!timeline.includes('Agreed advertisements and pages'));
  assert.equal((await allText('.lg-launch')).length,1);
  assert.equal(await p.$eval('.lg-launch',el=>el.previousElementSibling.textContent),lines[121]);
  assert.deepEqual(await allText('.lg-change ~ p'),[plain(lines[111]),plain(lines[113])]);
  assert.equal(await p.$eval('.lg-change ~ a',el=>el.hash),'#get-your-uae-growth-blueprint');
  const examples=[
    ['Professional cleaning','postcode','budget and when','Two separate records','Sales cannot tell'],
    ['Commercial cleaning for businesses','community or building','only if they affect','One commercial cleaning request','Annual office cleaning in Al Quoz']
  ];
  async function checkStudio(index,width){
    const info=await p.$eval('.lg-change',(studio,index)=>{
      const radios=studio.querySelectorAll('[role=radiogroup] input[type=radio]');
      const states=studio.querySelectorAll('article');
      const active=states[index], inactive=states[1-index];
      const panels=[...active.querySelectorAll('.lg-sample,.lg-handover')];
      const [a,b]=panels.map(el=>el.getBoundingClientRect());
      const rect=studio.getBoundingClientRect();
      return {
        selected:radios.length===2 && radios[index].checked && !radios[1-index].checked,
        visible:active.getAttribute('aria-hidden')==='false' && getComputedStyle(active).visibility==='visible' &&
          inactive.getAttribute('aria-hidden')==='true' && getComputedStyle(inactive).visibility==='hidden',
        texts:panels.map(el=>el.innerText),
        fits:studio.scrollWidth<=studio.clientWidth && document.documentElement.scrollWidth===innerWidth &&
          [...active.querySelectorAll('li,h4,p')].every(e=>e.scrollWidth<=e.clientWidth+1),
        layout:innerWidth>=768?a.right<=b.left:a.bottom<=b.top,
        stable:studio.getAnimations({subtree:true}).length===0,
        size:[rect.width,rect.height,studio.nextElementSibling.offsetTop],
        safe:!studio.querySelector('form,button,textarea,select,input:not([type=radio]),a,[contenteditable]') &&
          [...radios].every(r=>!r.form)
      };
    },index);
    for(const key of ['selected','visible','fits','layout','stable','safe'])assert(info[key],width+' studio '+index+' '+key);
    examples[index].forEach((term,i)=>assert(info.texts[i<3?0:1].includes(term),term));
    assert(info.texts[1].includes('WhatsApp enquiry') && info.texts[1].includes('Form submission'));
    return info.size;
  }
  const issues=new Set();
  for(const width of [1440,390,320,1920,1280,1024,961,960,959,768,767,441,440,375]){
    await p.setViewport({width,height:900});
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(async()=>{
      await new Promise(r=>requestAnimationFrame(r));
      await Promise.all(document.querySelector('.lg-page').getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{})));
    });
    const info=await p.evaluate(()=>{
      const all=s=>[...document.querySelectorAll(s)], box=e=>e.getBoundingClientRect();
      const rect=s=>box(document.querySelector(s));
      const overflow=all('.lg-page :is(p,h1,h2,h3,h4,label,li,button,summary,article,fieldset)').filter(e=>e.scrollWidth>e.clientWidth+2 && e.clientWidth).map(e=>e.textContent.trim().slice(0,35));
      const cols=s=>getComputedStyle(document.querySelector(s)).gridTemplateColumns.split(' ').map(parseFloat);
      return {width:document.documentElement.scrollWidth,overflow,routes:cols('.lg-routes').length,
        fields:cols('.lg-field'),desk:cols('.lg-desk'),wrap:rect('.lg-field').width,
        conclusions:all('.lg-block .wrap > .lg-note p,.lg-pricing p').every(e=>Math.abs(box(e).width-e.parentElement.clientWidth+2*parseFloat(getComputedStyle(e.parentElement).paddingLeft))<2),
        order:['.lg-economics','.lg-desk','.lg-launch','.lg-field'].every(s=>{
          const [a,b]=all(s+' > *').map(box);
          return a.right<=b.left || a.bottom<=b.top;
        }),
        motion:document.querySelector('.lg-page').getAnimations({subtree:true}).length};
    });
    console.log(width,JSON.stringify(info));
    assert.equal(info.width,width);
    assert.deepEqual(info.overflow,[]);
    assert.equal(info.routes,width>=1088?4:width>=576?2:1);
    assert(info.order && info.conclusions && !info.motion);
    const size=await checkStudio(0,width);
    if(width===1440){
      for(const i of [1,0]){
        const label='.lg-change label:nth-child('+(i+1)+')';
        await p.$eval(label,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
        await p.click(label);
        assert.deepEqual(await checkStudio(i,width),size);
        assert.deepEqual(await p.evaluate(async()=>
          (await axe.run(document.querySelector('.lg-change'))).violations.map(v=>v.id)),[]);
      }
    }
    await p.focus('.lg-change input:checked');
    for(const key of ['ArrowRight','ArrowLeft','ArrowRight','ArrowLeft']){
      await p.keyboard.press(key);
      assert(await p.evaluate(()=>document.activeElement.matches('.lg-change input:checked')));
      assert.deepEqual(await checkStudio(Number(key==='ArrowRight'),width),size);
    }
    await p.evaluate(()=>{document.activeElement.blur();window.scrollTo({top:0,behavior:'instant'});});
    if([1440,1920,390,320].includes(width)) await p.screenshot({fullPage:true,path:out+'/'+width+'.png'});
    if([1440,390].includes(width)){
      await p.setViewport({width,height:3600});
      for(let i=1;i<=10;i++)await shot(sections+':nth-of-type('+i+')',width+'-'+i);
      await p.setViewport({width,height:900});
    }
    for(const [name,initial,num] of [['field',3,5],['case',0,3]]){
      const group='.lg-'+name;
      const current=()=>p.$eval(group+' :checked',e=>+e.value);
      assert.equal(await current(),initial);
      await p.focus(group+' :checked');
      await p.keyboard.press('ArrowDown');
      assert.equal(await current(),initial+1);
      for(let i=0;i<num;i++){
        await p.$eval(group+' input[value="'+i+'"]',e=>e.click());
        const values=await allText(group+' article[aria-hidden=false]');
        assert.equal(values.length,1);
        if(name==='field')assert(values[0].includes(cells(78+i)[1]) && values[0].includes('Why it matters'));
        else assert(values[0].includes(['Sales team.','Sales or operations manager.','Campaign team.'][i]));
        if(width===1440) await shot(group,name+i);
      }
      await p.$eval(group+' input[value="'+initial+'"]',e=>e.click());
    }
    await p.evaluate(()=>document.activeElement.blur());
    const violations=await p.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    for(const [id,targets] of violations){
      for(const target of targets) if(id!=='region'||!['.wa__text','.sticky'].includes(target))issues.add(id+' '+target);
    }
    if(violations.length) console.log(JSON.stringify(violations).slice(0,400));
  }
  await p.setViewport({width:1440,height:1500});
  for(const width of [1440,390]){
    await p.setViewport({width,height:900,hasTouch:true});
    await p.goto(url);
    await p.evaluate(()=>document.fonts.ready);
    for(const cta of ['.lg-copy .btn','.lg-change ~ .btn']){
      await p.$eval(cta,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
      await p.tap(cta);
      await p.waitForFunction(()=>location.hash==='#get-your-uae-growth-blueprint' &&
        document.querySelector(location.hash).getBoundingClientRect().top<innerHeight &&
        document.querySelector(location.hash+' form').dataset.service==='Lead generation');
      await p.goto(url);
    }
    const original=await checkStudio(0,width);
    for(const i of [1,0]){
      const label='.lg-change label:nth-child('+(i+1)+')';
      await p.$eval(label,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
      await p.tap(label);
      assert.deepEqual(await checkStudio(i,width),original);
      await p.setViewport({width,height:Math.ceil(await p.evaluate(()=>document.documentElement.scrollHeight))+300,hasTouch:true});
      await shot(sections+':nth-of-type(5)',width+(i?'-after':'-before'));
      if(!i)await shot(sections+':nth-of-type(6)',width+'-delivery');
      await p.setViewport({width,height:900,hasTouch:true});
    }
  }
  await p.setViewport({width:1440,height:1500,hasTouch:false});
  await p.goto(url);
  console.log('PASS comparison switching, geometry, keyboard, touch and delivery scope');
  const defaults=['AED 1,600','AED 400','AED 160'];
  const results=()=>allText('.lg-results b');
  const calc=async(values,expected)=>{
    await p.$$eval('.lg-economics input',(els,vs)=>{
      els.forEach((e,i)=>e.value=vs[i]);
      els[0].dispatchEvent(new Event('input',{bubbles:true}));
    },values);
    assert.deepEqual(await results(),expected.map(v=>'AED '+v));
  };
  assert.deepEqual(await results(),defaults);
  await calc([2400,400,25,40],['2,000',500,200]);
  await calc([2000,0,25,40],['2,000',500,200]);
  await calc([2000,400,50,40],['1,600',800,320]);
  await calc([2000,400,25,50],['1,600',400,200]);
  await calc([2000,400,0,40],['1,600',0,0]);
  await calc([2000,400,25,0],['1,600',400,0]);
  await calc([1234.56,34.55,100,100],['1,200.01','1,200.01','1,200.01']);
  await calc([100.01,0,33.33,50],[100.01,33.33,16.67]);
  await shot('.lg-economics','changed');
  for(const cost of [2000,2200]){
    await calc([2000,cost,25,40],[0,0,0]);
    assert((await allText('.lg-results p'))[0].includes('No advertising allowance'));
  }
  await shot('.lg-economics','insufficient');
  for(const [i,value] of [[0,''],[1,'abc'],[0,-1],[1,-1],[0,10000001],[2,101],[3,-1],[3,100.01],[2,0.001]]){
    await p.$$eval('.lg-economics input',(els,i,value)=>{
      els.forEach(e=>e.value=e.defaultValue);
      els[i].value=value;
      els[i].dispatchEvent(new Event('input',{bubbles:true}));
    },i,value);
    assert.deepEqual(await results(),['—','—','—']);
  }
  await p.$eval('.lg-economics button',e=>e.click());
  assert.deepEqual(await results(),defaults);
  console.log('PASS calculator');
  const opened=()=>p.$$eval('#faqs details',els=>els.flatMap((e,i)=>e.open?[i]:[]));
  assert.deepEqual(await opened(),[0]);
  for(const i of [1,2,3,4,0]){
    await p.focus('#faqs details:nth-child('+(i+1)+') summary');
    await p.keyboard.press('Enter');
    assert.deepEqual(await opened(),[i]);
    if(i===2)await shot('#faqs','alternative');
    await p.keyboard.press('Space');
    assert.deepEqual(await opened(),[]);
  }
  console.log('PASS FAQ');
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
    lines[31].slice(10),lines[28].trim().slice(5)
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
  await shot('.review','validation');
  for(const mode of ['http','rejection','network','timeout']){
    const start=Date.now();
    await send({...base,phone,investment:'Page'},mode);
    await p.waitForSelector('#service-msg.msg--err');
    const expected=mode==='timeout'?'The request timed out. We may still have received it. Your details are saved in this form.':
      mode==='network'?'We could not send your request. Check your connection and try again.':
      'We could not send your request. Please check your details and try again.';
    assert.equal((await allText('#service-msg'))[0],expected);
    if(mode==='rejection')await shot('.review','error');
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
      form_name:'Lead generation',service:'Lead generation',source_path:'/services/lead-generation/',page_url:origin,
      ...base,contact:values.phone||values.email,phone:values.phone||'Not specified',
      email:values.email||'Not specified',growth_priority:values.investment||''
    }});
    await p.evaluate(()=>release());
    await p.waitForSelector('#service-msg.msg--ok');
    assert.equal((await allText('#service-msg'))[0],'Thank you, Demo! Your request has been submitted.');
    if(values.investment)await shot('.review','success');
    assert(await p.$eval('#service-form',f=>!f.elements.name.value && !f.querySelector('button').disabled));
  }
  for(const width of [320,375,390,440,441,767,768,959,960,961,1024,1280,1440,1920]){
    await p.setViewport({width,height:width<600?640:850});
    const obstruction=await p.evaluate(async()=>{
      await document.fonts.ready;
      const frame=()=>new Promise(done=>requestAnimationFrame(done));
      await frame(); await frame();
      for(const e of document.querySelectorAll('#service-form input,#service-form textarea,#service-form button,#service-msg')){
        e.scrollIntoView({block:'center',behavior:'instant'});
        await frame(); await frame();
        const a=e.getBoundingClientRect(), w=document.querySelector('.wa').getBoundingClientRect();
        const sticky=document.querySelector('.sticky').getBoundingClientRect();
        if(a.top<73 || (a.right>w.left && a.bottom>w.top && a.top<w.bottom) ||
          (sticky.width && a.bottom>sticky.top && a.top<sticky.bottom))return [width,e.name||e.id,a.top,a.bottom,w.top,sticky.top];
      }
      return null;
    });
    assert.equal(obstruction,null);
  }
  console.log('PASS 6 invalid cases, 4 provider failures including 15s timeout, 3 contact combinations and duplicate locks');
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  const staticStates=await p.$$eval('.lg-change article',els=>els.filter(e=>e.offsetHeight &&
    !e.hasAttribute('aria-hidden') && getComputedStyle(e).visibility==='visible').map(e=>e.innerText));
  assert.equal(staticStates.length,2);
  examples.forEach((terms,i)=>terms.forEach(t=>assert(staticStates[i].includes(t))));
  assert(await p.evaluate(()=>[...document.querySelectorAll('.lg-deck article')].filter(e=>e.offsetHeight).length===8 &&
    document.querySelector('.lg-economics fieldset').disabled && document.querySelector('#service-form button').disabled &&
    document.querySelectorAll('.review-offer a').length===3 && document.querySelectorAll('#faqs details').length===5));
  assert.deepEqual(await results(),defaults);
  assert.deepEqual(errors,[]);
  assert.deepEqual([...issues],[]);
  console.log('PASS static defaults, no script, full-page axe apart from shared region findings');
} finally {await browser.close()}
