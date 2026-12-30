import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import {services} from '../../service-routes.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const out='tests/.out/website-integration/wi-02/';
fs.mkdirSync(out,{recursive:true});
const save=(file,data)=>fs.writeFileSync(out+file+'.json',JSON.stringify(data,null,2));
const base='http://localhost:8015';
const routes=['/',...services.map(s=>s.path)];
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu'],protocolTimeout:180000});
const errors=[];
const setup=async()=>{
  const p=await browser.newPage();
  await p.setCacheEnabled(false);
  p.setDefaultTimeout(90000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(base+'/')||r.url().startsWith('data:')))return r.continue();
    errors.push('Unexpected '+r.resourceType());
    return r.abort();
  });
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  return p;
};
const log=[];
const open=async(p,path)=>{assert.equal((await p.goto(base+path)).status(),200);await p.evaluate(()=>document.fonts.ready)};
const click=(p,q)=>p.$eval(q,e=>e.click());
const shot=(p,name)=>p.screenshot({path:out+name+'.png'});
const toggle='.nav__toggle',menu='.directory-toggle';
async function navigate(p){
  for(const [width,height] of [[1440,900],[1121,650],[1120,650],[1119,650],[1024,650],[390,844],[320,540]]){
    await p.setViewport({width,height,hasTouch:width<1120});
    await open(p,routes[3]);
    const mobile=width<1120;
    assert.equal(await p.$eval(toggle,e=>!!e.offsetWidth),mobile);
    if(mobile)await p.tap(toggle);
    await p.focus(menu);await p.keyboard.press('Enter');
    assert(await p.$eval('#directory',e=>!e.hidden));
    const geometry=[];
    for(const group of ['grow','design','build']){
      const btn='[aria-controls=directory-'+group+']';
      if(mobile){await p.focus(btn);await p.keyboard.press('Space')}
      const items=await p.$$('#directory-'+group+' a');
      assert.equal(items.length,{grow:6,design:4,build:5}[group]);
      for(const a of items){
        await a.evaluate(e=>e.scrollIntoView({block:'center'}));
        const box=await a.evaluate(e=>{
          const r=e.getBoundingClientRect();
          return [e.innerText,r.left,r.right,r.top,r.bottom,e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))];
        });
        geometry.push(box);
      }
      if(width===390||width===1440)await shot(p,'menu-'+width+'-'+group);
      if(mobile)await click(p,btn);
    }
    log.push({width,height,geometry});save('navigation',log);
    await p.keyboard.press('Escape');
    assert(await p.$eval(menu,e=>document.activeElement===e && e.getAttribute('aria-expanded')==='false'));
    if(mobile){await p.keyboard.press('Escape');assert(await p.$eval(toggle,e=>document.activeElement===e))}
    await p.setViewport({width:mobile?1120:1119,height});
    assert(await p.$eval('#directory',e=>e.hidden));
  }
  await p.setViewport({width:1440,height:900});
  await open(p,'/');
  await p.click(menu);await p.mouse.click(2,740);assert(await p.$eval('#directory',e=>e.hidden));
  await p.click(menu);await p.focus('.nav__phone');assert(await p.$eval('#directory',e=>e.hidden));
  for(const c of ['grow','design','build']){
    await click(p,'#tab-'+c);
    await p.$eval('#panel-'+c,e=>e.scrollIntoView({block:'center'}));
    await shot(p,'cards-'+c);
  }
  await p.click(menu);
  await Promise.all([p.waitForNavigation(),p.click('#directory-grow a')]);
  assert.equal(p.url(),base+routes[1]);
  await p.goBack();assert.equal(p.url(),base+'/');await p.goForward();assert.equal(p.url(),base+routes[1]);
  for(const id of ['overview','assessment','investment','deliverables','faqs']){
    await p.goto(base+routes[1]+'#'+id);
    await p.waitForFunction(id=>document.getElementById(id).getBoundingClientRect().top>=0,{},id);
  }
  await p.setViewport({width:390,height:844,hasTouch:true});
  await open(p,'/');await p.tap(toggle);await p.tap(menu);
  await p.tap('[aria-controls=directory-grow]');
  await Promise.all([p.waitForNavigation(),p.tap('#directory-grow a')]);
  assert.equal(p.url(),base+routes[1]);
  assert(await p.$eval(toggle,e=>e.getAttribute('aria-expanded')==='false'));
  await shot(p,'breadcrumb-mobile');
  const offsets=[];
  for(const width of [390,1440]){
    await p.setViewport({width,height:844});
    for(const id of ['services','growth-model','differentiation','industries','process','blueprint-form','final-form']){
      await open(p,routes[1]);
      await open(p,'/#'+id);
      await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
      await p.waitForFunction(id=>Math.abs(document.getElementById(id).getBoundingClientRect().top-document.querySelector('header').getBoundingClientRect().bottom)<30,{},id);
      const offset=await p.evaluate(id=>Math.round(document.getElementById(id).getBoundingClientRect().top-document.querySelector('header').getBoundingClientRect().bottom),id);
      offsets.push({id,width,offset});
    }
  }
  save('offsets',offsets);
  assert(log.every(row=>row.geometry.every(([,l,r,t,b,hit])=>hit&&l>=0&&r<=row.width&&t>=0&&b<=row.height)));
}
async function conversions(p){
  // Substitute an inert test identifier and intercept every POST in the page.
  await p.evaluateOnNewDocument(()=>{
    window.WEB3FORMS_ACCESS_KEY=Array(8).fill('0').join('')+'-0000-0000-0000-'+'0'.repeat(12);
    window.calls=[];
    window.fetch=async(url,{signal,body})=>{
      window.calls.push([body.get('service'),body.get('source_path')]);
      if(window.mode==='pending')return new Promise(done=>window.finish=()=>done({ok:true,json:async()=>({success:true})}));
      if(window.mode==='timeout')return new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(Error())));
      return {ok:window.mode==='ok',json:async()=>({success:window.mode==='ok'})};
    };
    const timer=window.setTimeout;
    window.setTimeout=(fn,ms,...args)=>timer(fn,ms===15000?30:ms,...args);
  });
  const data=[];
  for(const [i,route] of routes.entries()){
    await open(p,route);
    const service=services[i-1];
    const state=await p.evaluate(async({i,service})=>{
      const check=(ok,msg)=>{if(!ok)throw Error(i+' '+msg)};
      const link=q=>document.querySelector(q)?.getAttribute('href');
      const target=i===0?'#blueprint':i<=5?'#get-your-uae-growth-blueprint':'/#final-form';
      check(link('.nav__cta')===target&&link('.sticky a')===target,'CTA');
      check(link('.directory__foot a[href*="blueprint-form"]')===(i?'/':'')+'#blueprint-form','menu CTA');
      const forms=[...document.forms];
      check(forms.length===(i===0?2:i<=5?1:0),'count');
      const results=[];
      for(const f of forms){
        const final=f.id==='final-form',btn=f.querySelector('[type=submit]');
        const submit=()=>f.requestSubmit();
        const settle=()=>new Promise(ok=>setTimeout(ok,90));
        const n=window.calls.length;
        submit();check(f.querySelector('[aria-invalid]') && window.calls.length===n,'required');
        const fields=final?{name:'Test',company_name:'Demo',email:'bad',service:'Other',project_details:'Example'}:
          {name:'Test',business:'Demo',phone:'abc',email:'sample@example.com'};
        const fill=values=>Object.entries(values).forEach(([key,value])=>f.elements[key].value=value);
        fill(fields);submit();check(window.calls.length===n,'invalid');
        fill(final?{email:'sample@example.com'}:{phone:'',email:'bad'});if(!final){submit();check(window.calls.length===n,'email');fill({email:'sample@example.com'})}
        for(const mode of ['failure','timeout']){
          window.mode=mode;submit();await settle();
          check(!btn.disabled&&f.elements.name.value==='Test'&&f.querySelector('.msg--err[role=status]'),'retention '+mode);
        }
        window.mode='pending';submit();submit();
        check(window.calls.length===n+3&&btn.disabled,'lock');
        fill({name:'Edited'});window.finish();await settle();
        check(f.elements.name.value==='Edited','edits');
        window.mode='ok';submit();await settle();
        check(!f.elements.name.value&&f.querySelector('.msg--ok'),'success');
        if(i)check(window.calls.at(-1)[0]===service.option&&window.calls.at(-1)[1]===location.pathname,'source');
        results.push(f.id);
      }
      return {i,results};
    },{i,service});
    data.push(state);save('forms',data);
    await p.setJavaScriptEnabled(false);await p.reload();
    assert(await p.evaluate(()=>document.querySelector('h1').offsetHeight>0&&[...document.forms].every(f=>f.querySelector('[type=submit]').disabled&&f.querySelector('noscript'))));
    await p.setJavaScriptEnabled(true);
  }
}
async function interactions(p){
  const observations=[];
  for(const [i,route] of routes.entries()){
    await open(p,route);
    const state=await p.evaluate(async i=>{
      const one=q=>document.querySelector(q);
      const check=(ok,msg)=>{if(!ok)throw Error(i+' '+msg)};
      const main=one('main');
      const summary=one('.faq-panel details:nth-of-type(2) summary')||one('main details summary');
      if(summary){
        const el=summary.closest('details'),initial=el.open;
        summary.click();check(el.open!==initial,'FAQ');
        summary.click();
      }
      if(i===0){
        one('#tab-build').click();check(one('#tab-build').getAttribute('aria-selected')==='true','tabs');
      }else if(i<=10&&i>=2){
        const alt=one('main input[type=radio]:not(:checked)');
        check(alt,'selector');alt.click();check(alt.checked,'choice');
        if(i===3){
          const values=Array.from(document.querySelectorAll('.pm-inputs input'));
          check(values.length>=2,'calculator');
          const prior=main.textContent;
          values.slice(0,2).forEach((e,i)=>{e.value=i?'200':'850';e.dispatchEvent(new Event('input',{bubbles:true}))});
          check(main.textContent!==prior,'calculation');
        }
      }else if(i===11||i===12){
        const btn=one('main button[aria-pressed=false]');btn.click();
        check(btn.getAttribute('aria-pressed')==='true','active button');
      }else if(i===13||i===14){
        const action=one(i===13?'#cs-evaluate':'#ma-retrieve');
        const before=main.innerHTML;action.click();
        check(before!==main.innerHTML,'simulation');
      }else if(i===15){
        const units=Array.from(document.querySelectorAll('.aa-work'));
        check(units.length===14,'studios');
        for(const unit of units){
          const others=units.filter(u=>u!==unit).map(u=>u.innerHTML);
          unit.querySelector('.aa-ui>button:last-child').click();
          check(unit.querySelector('[role=status]').textContent==='Reset','Reset');
          check(units.filter(u=>u!==unit).every((u,j)=>others[j]===u.innerHTML),'isolation');
        }
      }
      return {i,faq:!!summary,rtl:main.querySelectorAll('[dir=rtl]').length};
    },i);
    if(i===1){
      const a=await p.$('a.related-service');
      await a.evaluate(e=>e.scrollIntoView({block:'center'}));await a.hover();
      await shot(p,'context');
      await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
      await shot(p,'footer');
    }
    observations.push(state);save('interactions',observations);
  }
}
try{
  const p=await setup();
  if(!process.argv[2]||process.argv[2]==='menu')await navigate(p);
  if(!process.argv[2]||process.argv[2]==='actions')await interactions(p);
  if(!process.argv[2]||process.argv[2]==='forms')await conversions(p);
  assert.deepEqual(errors,[]);
  console.log('PASS',process.argv[2]||'navigation and conversions');
}finally{await browser.close()}
