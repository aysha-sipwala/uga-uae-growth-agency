import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {CHROME,OUT,ROOT} from './lib/env.mjs';

import path from 'node:path';

const origin='http://localhost:8004', url=origin+'/services/conversion-rate-optimisation/';
const out=OUT+'/conversion-rate-optimisation-page';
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
  const source=fs.readFileSync(path.join(ROOT,'client-content/service-pages-revised/UGA-05-Conversion-Rate-Optimisation-Final.md'),'utf8').replaceAll('\r','');
  const copy=source.slice(source.indexOf('\n# '));
  const norm=s=>s.replace(/\s+/g,' ').replace(/\s+([.,])/g,'$1').trim();
  const rendered=norm(await p.$eval('main',e=>e.textContent));
  const lines=['',...source.split('\n')];
  const plain=t=>t.replaceAll("**","").replace(/^#+ /,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const cells=n=>lines[n].split('|').slice(1,-1).map(v=>v.trim());
  const allText=sel=>p.$$eval(sel,els=>els.map(e=>e.textContent.trim()));
  const sections='.cro-page > section';
  const headings=copy.split('\n').filter(l=>/^#{1,2} /.test(l)).map(plain);
  assert.equal(await p.$$eval(sections,els=>els.length),10);
  assert.deepEqual(await allText('.cro-page h1,.cro-page h2'),headings);
  const prose=copy.split('\n').filter(l=>l && !l.startsWith('|') && l!==lines[166]);
  for(const line of prose) assert(rendered.includes(norm(plain(line))),line);
  for(const [,label,href] of lines[166].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
    assert(await p.$$eval('.review-offer a',(els,l,h)=>els.some(e=>e.textContent.trim()===l && e.getAttribute('href')===h),label,href));
  }
  assert.deepEqual(await allText('.cro-page .btn--primary'),Array(3).fill(lines[17].slice(9)));
  assert.deepEqual(await allText('[for=investment-note]'),[lines[22].slice(19)+' (optional)']);
  assert.deepEqual(await allText('#service-name'),['Website conversion review']);
  assert.deepEqual(await p.$$eval('[data-related]',els=>els.map(e=>[e.dataset.related,e.tabIndex,!!e.closest('a')])),
    [...copy.matchAll(/\]\((\/services\/[^)]+)\)/g)].map(m=>[m[1],-1,false]));
  assert(await p.evaluate(()=>{
    const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
    return new Set(ids).size===ids.length && !document.querySelector('.cr-window :is(input,a,button),.cr-checks :is(input,a,button),.cr-audit :is(input,a,button)') &&
      document.querySelector('.cr-checks [lang=ar][dir=rtl] bdi[dir=ltr]').textContent.includes('+971 50 XXX XXXX');
  }));
  const framework=[
    'From experiment to decision','What a completed experiment must establish',
    '01','Record','Experiment dates','Eligible visitors per version',
    '02','Evaluate','Completions per version','Uncertainty in the difference',
    '03','Decide','Release decision','Based on the collected evidence',
    'Evidence before release','Proposed test — no outcome to report.'
  ];
  const checkFramework=async()=>{
    const panel='.cr-record';
    assert.deepEqual(await allText(panel+' :is(h3,h4,p,span)'),framework);
    assert.equal(norm(await p.$eval(panel,e=>e.innerText)),framework.join(' '));
    assert.deepEqual(await allText(panel+' + p'),[lines.find(l=>l.startsWith('A completed experiment record'))]);
    assert(await p.$eval(panel,e=>{
      const connector=e.querySelector('.cr-converge');
      return !e.querySelector('a,button,input,select,textarea,[tabindex],[role],[onclick],[contenteditable],script,animate') &&
        connector.matches('[aria-hidden=true][focusable=false]') &&
        e.querySelectorAll('svg.svc-icon').length===4 &&
        [...e.querySelectorAll('.svc-icon')].every(icon=>icon.getAttribute('aria-hidden')==='true' &&
          getComputedStyle(icon).stroke==='rgb(252, 163, 17)') &&
        getComputedStyle(e.querySelector('.cr-gold')).backgroundColor==='rgb(252, 163, 17)' &&
        [...e.querySelectorAll('.cr-gold > *')].every(el=>getComputedStyle(el).color==='rgb(20, 33, 61)');
    }));
  };
  await checkFramework();
  assert(await p.evaluate(()=>[...document.querySelectorAll('.cr-map .cr-gold small')].every(el=>
    getComputedStyle(el).color==='rgb(20, 33, 61)') &&
    [...document.querySelectorAll('.cr-calc h3 svg,.cr-lab h3 svg')].every(el=>
      getComputedStyle(el).stroke==='rgb(252, 163, 17)')));
  for(const [selector,terms] of Object.entries({
    '.cro-page > section:nth-child(2)':['Form submitted','Viewing attended','Primary success measure'],
    '.cro-page > section:nth-child(4)':['Measurement fault','Reproducible fault','Hypothesis','Completion missing'],
    '.cr-lab':['Registration first','Availability first','17 June','10:30 AM','Completed bookings per eligible visitor'],
    '.cr-record':['Proposed test — no outcome to report.'],
    '.cr-audit':['Illustrative finding','Evidence confidence','Implementation effort','Customers affected','CRO–01'],
    '.cr-checks':['رقم الهاتف المتحرك','Incomplete mobile number','Analytics event','Message sent','Actual handover','A click alone is not a received enquiry.']
  }))for(const term of terms)assert((await allText(selector))[0].includes(term),term);
  console.log('PASS client lines',prose.length,'contact links, static illustrations, deferred references');
  const shot=async(sel,name)=>{
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.screenshot({clip:await (await p.$(sel)).boundingBox(),captureBeyondViewport:true,path:out+'/'+name+'.png'});
  };
  const titles=['Request a quotation','Your contact details','Delivery information','Contact our team','Booking confirmation'];
  const focuses=['Information before contact details','Mobile number field','Delivery availability','Website-to-WhatsApp transition','Appointment instructions'];
  const check=async i=>{
    const active='.cr-diagnostic article[aria-hidden=false]';
    assert.deepEqual(await allText(active+' .cr-window > b'),[titles[i]]);
    assert((await allText(active+' .cr-focus'))[0].includes(focuses[i]));
    assert.deepEqual(await allText(active+' p'),cells(80+i));
    return p.$eval('.cr-diagnostic',(e,i)=>{
      const radios=e.querySelectorAll('[role=radiogroup] input[type=radio]');
      const states=[...e.querySelectorAll('article')];
      if(!radios[i].checked || states.length!==5 || !states.every((s,j)=>
        s.getAttribute('aria-hidden')===String(j!==i) &&
        [...s.querySelectorAll('.cr-window,.cr-focus,p')].every(n=>(getComputedStyle(n).visibility==='visible')===(i===j))))throw Error('scenario visibility');
      if(e.scrollWidth>e.clientWidth+1 || e.querySelector('form,button,a,input:not([type=radio])'))throw Error('unsafe mockup');
      const a=e.querySelector('.cr-options').getBoundingClientRect(), b=states[i].querySelector('.cr-window').getBoundingClientRect();
      if(innerWidth>=768?a.right>b.left:a.bottom>b.top)throw Error('stacking');
      return [e.offsetHeight,b.height,e.nextElementSibling.offsetTop];
    },i);
  };
  const issues=new Set();
  const reference=()=>p.evaluate(()=>['.service-faq','.faq-panel','.faq-panel summary','.review','.review .wrap','.review .formcard','.review input','.review .btn--primary'].map(sel=>{
    const e=document.querySelector(sel),s=getComputedStyle(e);
    return [s.fontFamily,s.fontSize,s.padding,s.borderRadius,s.backgroundColor,Math.round(e.getBoundingClientRect().width)];
  }));
  for(const width of [1440,390,320,1920,1280,1024,961,960,959,768,767,441,440,375]){
    await p.setViewport({width,height:900});
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(r));});
    const pair=await p.$eval('.cr-record',record=>{
      const row=record.previousElementSibling;
      const style=e=>getComputedStyle(e);
      const font=e=>{
        const s=style(e);
        return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight,s.letterSpacing,s.textAlign];
      };
      const rect=e=>e.getBoundingClientRect();
      const cards=[...row.children].map(card=>{
        const label=card.querySelector('b'), body=label.parentElement;
        const range=document.createRange();
        range.setStartAfter(label);
        range.setEnd(body,body.childNodes.length);
        const lines=[...range.getClientRects()].filter(r=>r.width>1);
        const c=rect(card), h=rect(label), s=style(card);
        const pad=parseFloat(s.paddingTop);
        return {
          text:body.textContent.trim(), x:c.x,y:c.y,w:c.width,h:c.height,
          dx:h.x-c.x,dy:h.y-c.y,gap:lines[0].top-h.bottom,
          padding:s.padding,radius:s.borderRadius,title:font(label),body:font(body),
          natural:rect(body).height+pad+parseFloat(s.paddingBottom),
          wraps:lines.length>1 && style(body).whiteSpace==='normal',
          fits:[card,label,body].every(e=>e.scrollWidth<=e.clientWidth+1 && e.scrollHeight<=e.clientHeight+1)
            && lines.every(r=>r.left>=c.left+pad-1 && r.right<=c.right-pad+1 && r.bottom<=c.bottom-pad+1)
        };
      });
      const box=rect(row);
      return {cards,clip:{x:box.x,y:box.y,width:box.width,height:rect(record).bottom-box.y}};
    });
    const [left,right]=pair.cards;
    assert.deepEqual(pair.cards.map(c=>c.text),lines.filter(l=>/^\*\*(What could change the decision\?|Decision rule\.)\*\*/.test(l)).map(plain));
    const near=(x,y)=>assert(Math.abs(x-y)<1,width+'px: '+x+' vs '+y);
    for(const key of ['padding','radius','title','body'])assert.deepEqual(left[key],right[key]);
    for(const key of ['dx','dy','gap','w'])near(left[key],right[key]);
    for(const card of pair.cards){
      assert(card.fits && card.wraps && card.gap>=9);
      near(card.dx,parseFloat(card.padding));
      near(card.dy,parseFloat(card.padding));
      near(card.h,width>=768?Math.max(left.natural,right.natural):card.natural);
    }
    if(width>=768){
      near(left.y,right.y);
      near(left.h,right.h);
      assert(left.x+left.w<right.x);
    }else{
      near(left.x,right.x);
      near(left.w,pair.clip.width);
      assert(left.y+left.h<right.y);
    }
    console.log('Decision cards',width,pair.cards.map(c=>[c.w,c.h,c.dx,c.dy,c.gap]));
    if([1440,1024,768,390,320].includes(width)){
      await p.screenshot({clip:pair.clip,captureBeyondViewport:true,path:out+'/decision-'+width+'.png'});
    }
    const layout=await p.$eval('.cr-record',e=>{
      const rect=el=>el.getBoundingClientRect();
      const style=el=>getComputedStyle(el);
      const grid=e.querySelector('.cr-three'), end=e.querySelector('.cr-gold');
      const cards=[...grid.children].map(card=>{
        const s=style(card),r=rect(card),children=[...card.children];
        const inset=parseFloat(s.paddingTop)+parseFloat(s.borderTopWidth);
        const content=children.map(el=>{
          const css=style(el);
          return rect(el).height+parseFloat(css.marginTop)+parseFloat(css.marginBottom);
        });
        return {w:r.width,h:r.height,x:r.x,y:r.y,padding:s.padding,radius:s.borderRadius,
          inset,content,offsets:children.map(el=>rect(el).y-r.y),left:rect(children[1]).x-r.x};
      });
      const link=e.querySelector('.cr-converge'), line=rect(link);
      return {cards,grid:rect(grid).width,end:rect(end).width,paragraph:rect(e.nextElementSibling).width,
        width:rect(e).width,joins:[line.top-rect(grid).bottom,rect(end).top-line.bottom],
        branches:style(link.lastElementChild).display!=='none',
        fits:[e,...e.querySelectorAll('div,h3,h4,p,span')].every(el=>
          el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1 &&
          rect(el).left>=rect(e).left-1 && rect(el).right<=rect(e).right+1)};
    });
    const stages=layout.cards,first=stages[0],wide=width>=960;
    assert.equal(stages.length,3);
    assert(layout.fits && layout.branches===wide);
    near(layout.grid,layout.end);
    near(layout.paragraph,layout.width);
    for(const distance of layout.joins)near(distance,0);
    for(const [i,c] of stages.entries()){
      near(c.w,first.w);
      near(c.left,c.inset);
      assert.equal(c.padding,first.padding);
      assert.equal(c.radius,first.radius);
      const rows=c.content.map((height,k)=>wide?Math.max(...stages.map(v=>v.content[k])):height);
      near(c.h,2*c.inset+rows.reduce((a,b)=>a+b,0));
      if(wide){
        near(c.y,first.y);
        near(c.h,first.h);
        c.offsets.forEach((v,k)=>near(v,first.offsets[k]));
        if(i)assert(c.x>stages[i-1].x+stages[i-1].w);
      }else{
        near(c.x,first.x);
        near(c.w,layout.grid);
        if(i)assert(c.y>stages[i-1].y+stages[i-1].h);
      }
    }
    console.log('Framework',width,stages.map(c=>[c.w,c.h]));
    if([1440,1024,768,390,320].includes(width)){
      await shot(sections+':nth-of-type(6)','framework-'+width);
    }
    // Section 08 must keep editorial copy above the full-width workflow.
    const delivery=await p.$eval('.cr-checks',scenarios=>{
      const wrap=scenarios.parentElement;
      const figure=wrap.querySelector(':scope > h2 + p + figure.cr-delivery');
      if(!figure || wrap.querySelector('.cr-two,.cr-balanced'))return null;
      const rect=el=>el.getBoundingClientRect().toJSON();
      const routes=figure.querySelector('.cr-routes');
      const [audit,branches,objective]=routes.children;
      const checks=figure.querySelector(':scope > .cr-choices');
      return {
        heading:rect(wrap.querySelector('h2')),intro:rect(figure.previousElementSibling),
        figure:rect(figure),audit:rect(audit),objective:rect(objective),
        branches:[...branches.children].map(rect),checks:[...checks.children].map(rect),
        scenarios:rect(scenarios),closing:rect(wrap.querySelector('.cr-note')),
        copy:[audit,...branches.children,objective,...checks.children].map(el=>el.textContent.trim()),
        titles:[...scenarios.querySelectorAll('h3')].map(el=>el.textContent)
      };
    });
    assert(delivery,'Expected heading, introduction and workflow as direct siblings');
    const {heading,intro,figure,audit,objective,branches,checks,scenarios,closing}=delivery;
    assert.deepEqual(delivery.copy,[
      'Prioritised audit','Your teamImplementation using its own resources',
      'UGA deliveryDesigner revises the interaction, developer checks the actual system',
      'Verification objectiveWorking customer journey','MeasurementCompleted action recorded once',
      'Business handoverSales or operations receives it'
    ]);
    assert.deepEqual(delivery.titles,['Bilingual number correction','Booking error recovery','WhatsApp handover']);
    for(const item of [intro,figure]){
      near(item.left,scenarios.left);
      near(item.width,scenarios.width);
    }
    for(const gap of [intro.top-heading.bottom,figure.top-intro.bottom])assert(gap>=0 && gap<=32);
    assert(figure.bottom<scenarios.top && scenarios.bottom<closing.top);
    const [team,agency]=branches;
    const [measurement,handover]=checks;
    assert(objective.bottom<measurement.top && agency.bottom<measurement.top);
    near(measurement.width,handover.width);
    if(width>=960){
      assert(audit.right<team.left && team.right<objective.left && team.bottom<agency.top);
      near(team.left,agency.left);
      near(team.height,agency.height);
      near(audit.top+audit.height/2,objective.top+objective.height/2);
    }else{
      assert(audit.bottom<team.top && agency.bottom<objective.top);
      if(width<576)assert(team.bottom<agency.top && measurement.bottom<handover.top);
      else assert(team.right<agency.left);
    }
    if(width>=576){
      near(measurement.height,handover.height);
      near(measurement.top,handover.top);
      assert(measurement.right<handover.left);
    }
    console.log('Delivery',width,intro.width,figure.width,intro.top-heading.bottom);
    if([1920,1440,1024,768,390,320].includes(width)){
      await shot(sections+':nth-of-type(8)','delivery-'+width);
    }
    const geometry=await p.evaluate(()=>{
      const all=s=>[...document.querySelectorAll(s)];
      return {width:document.documentElement.scrollWidth,overflow:all('.cro-page :is(h1,h2,h3,h4,p,label,button,summary,.cr-field,.cr-options,.cr-results)').filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.trim().slice(0,32)),
        full:all('.cro .wrap > .cr-note p').every(e=>e.clientWidth>=e.parentElement.clientWidth-66),
        motion:document.querySelector('.cr-journey').getAnimations({subtree:true}).length};
    });
    console.log(width,JSON.stringify(geometry));
    assert.deepEqual(geometry,{width,overflow:[],full:true,motion:0});
    if([1440,1920,390,320].includes(width))await p.screenshot({fullPage:true,path:out+'/'+width+'.png'});
    if([1440,390].includes(width)){
      await p.setViewport({width,height:Math.ceil(await p.evaluate(()=>document.documentElement.scrollHeight))+400});
      for(let i=1;i<=10;i++)await shot(sections+':nth-of-type('+i+')',width+'-'+i);
      await p.setViewport({width,height:900});
    }
    const size=await check(0);
    await p.focus('.cr-options input:checked');
    for(const i of [1,2,3,4,0,1,0]){
      await p.keyboard.press(i===0 && (await p.$eval('.cr-options input:checked',e=>e.value))==='1'?'ArrowLeft':'ArrowRight');
      assert(await p.evaluate(()=>document.activeElement.matches('.cr-options input:checked')));
      assert.deepEqual(await check(i),size);
    }
    await p.evaluate(()=>document.activeElement.blur());
    const violations=await p.evaluate(async()=>(await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    for(const [id,targets] of violations)for(const target of targets)if(id!=='region'||!['.wa__text','.sticky'].includes(target))issues.add(id+' '+target);
    console.log(JSON.stringify(violations).slice(0,480));
  }
  for(const width of [1440,390]){
    await p.setViewport({width,height:900,hasTouch:width===390});
    await p.goto(url);
    await p.evaluate(()=>document.fonts.ready);
    const style=await reference();
    await p.goto(origin+'/services/growth-strategy/');
    await p.evaluate(()=>{document.querySelector('.faq-panel details').open=true;return document.fonts.ready});
    assert.deepEqual(style,await reference());
    await p.goto(url);
    await p.evaluate(()=>document.fonts.ready);
    const size=await check(0);
    for(const i of [1,2,3,4,0]){
      const sel='.cr-options label:nth-child('+(i+1)+')';
      await p.$eval(sel,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
      if(width===390)await p.tap(sel);else await p.click(sel);
      assert.deepEqual(await check(i),size);
      if(width===1440)await shot('.cr-diagnostic','diagnostic-'+(i+1));
    }
    for(const selector of ['.consult-hero .btn','.cro .btn']){
      await p.$eval(selector,e=>e.scrollIntoView({block:'center',behavior:'instant'}));
      await p.click(selector);
      await p.waitForFunction(()=>location.hash==='#get-your-uae-growth-blueprint' &&
        document.querySelector(location.hash).getBoundingClientRect().top<innerHeight &&
        document.querySelector(location.hash+' form').dataset.service==='CRO');
      await p.goto(url);
    }
  }
  console.log('PASS Growth Strategy reference styles, mouse, touch and CTAs');
  await p.setViewport({width:1440,height:1200,hasTouch:false});
  await p.goto(url);
  const results=()=>p.$$eval('[data-result]',els=>Object.fromEntries(els.map(e=>[e.dataset.result,e.textContent])));
  const defaults={a:'5%',b:'6%',delta:'1 percentage point · 20% relative',each:'8,158',total:'16,316',
    weeks:'8.2 weeks',window:'8 weeks',decision:'Consider an audit first.'};
  assert.deepEqual(await results(),defaults);
  assert(await p.$('.cr-results[role=status][aria-atomic=true]'));
  await shot('.cr-calc','calculator-default');
  const set=async values=>{
    await p.$$eval('.cr-calc input',(els,values)=>{
      els.forEach((e,i)=>e.value=values[i]);
      els[0].dispatchEvent(new Event('input',{bubbles:true}));
    },values);
    return results();
  };
  // Independent calculation using percentage units and the sum of variances.
  for(const values of [[5,20,2000,8],[1,20,2000,8],[30,20,2000,8],[5,5,2000,8],[5,50,2000,8],
    [5,20,2000,2],[5,20,2000,26],[5,20,1,8],[30,50,100000000,26],[1,5,1,2],
    [5.5,15,3500,9],[5,20,4078,4],[5,20,4079,4],[5,20,4080,4]]){
    const [a,lift,weekly,window]=values, b=a+a*lift/100, mid=(a+b)/2;
    const variance=x=>x*(100-x);
    const each=Math.ceil(((Math.sqrt(variance(mid)*2)*1.959964+Math.sqrt(variance(a)+variance(b))*.841621)/(a-b))**2);
    const weeks=2*each/weekly;
    const r=await set(values);
    assert.equal(r.each,each.toLocaleString('en-US'));
    assert.equal(r.total,(2*each).toLocaleString('en-US'));
    assert.equal(r.a,a+'%');
    assert.equal(r.b,b.toLocaleString('en-US')+'%');
    assert(r.delta.startsWith((a*lift/100).toLocaleString('en-US')+' percentage point') && r.delta.endsWith(lift+'% relative'));
    assert.equal(r.weeks,weeks<.1?'Less than 0.1 weeks':weeks.toFixed(1)+' weeks');
    assert.equal(r.window,window+' weeks');
    assert.equal(r.decision,weeks<=window?'Potentially feasible.':'Consider an audit first.');
    const bars=await p.$$eval('.cr-bar',els=>els.map(e=>parseFloat(e.style.width)));
    assert(Math.abs(bars[0]-100*weeks/Math.max(weeks,window))<.001 && Math.abs(bars[1]-100*window/Math.max(weeks,window))<.001);
    if(weekly===3500 || weekly===4078 || weekly===4079)await shot('.cr-calc','calculator-'+weekly);
  }
  for(const invalid of ['',0,-1,1.5,100000001,'bad']){
    const r=await set([5,20,invalid,8]);
    assert.equal(r.each,'8,158');
    assert.equal(r.total,'16,316');
    assert.equal(r.weeks+r.decision,'');
    assert(await p.$eval('#cr-error',e=>!!e.textContent && e.getAttribute('role')==='alert'));
  }
  await shot('.cr-calc','calculator-invalid');
  await p.$eval('.cr-calc button',e=>e.click());
  assert.deepEqual(await results(),defaults);
  assert.deepEqual(await p.$$eval('.cr-calc input',els=>els.map(e=>e.valueAsNumber)),[5,20,2000,8]);
  console.log('PASS sample, duration, precise boundary, invalid traffic and reset');
  assert.deepEqual(await allText('#faqs details p'),[148,152,156,160].map(n=>lines[n]));
  const opened=()=>p.$$eval('#faqs details',els=>els.flatMap((e,i)=>e.open?[i]:[]));
  assert.deepEqual(await opened(),[0]);
  assert(await p.evaluate(()=>{
    const bg=s=>getComputedStyle(document.querySelector(s)).backgroundColor;
    return bg('#faqs details[open]')==='rgb(20, 33, 61)' && bg('.faq-panel')==='rgb(255, 255, 255)';
  }));
  for(const i of [1,2,3,0]){
    await p.focus('#faqs details:nth-child('+(i+1)+') summary');
    await p.keyboard.press('Enter');
    assert.deepEqual(await opened(),[i]);
    if(i===1)await shot('#faqs','faq-expanded');
    await p.keyboard.press('Space');
    assert.deepEqual(await opened(),[]);
  }
  await shot('#faqs','faq-collapsed');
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
    lines[28].trim().slice(5),lines[31].slice(10),'/#final-form'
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
      form_name:'CRO',service:'CRO',source_path:'/services/conversion-rate-optimisation/',page_url:origin,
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
  await checkFramework();
  assert(await p.evaluate(()=>[...document.querySelectorAll('.cr-diagnostic article')].filter(e=>e.offsetHeight && !e.hasAttribute('aria-hidden')).length===5 &&
    document.querySelector('.cr-calc fieldset').disabled && document.querySelector('#service-form button').disabled &&
    document.querySelectorAll('.review-offer a').length===3 && document.querySelectorAll('#faqs details').length===4));
  await p.$eval('#faqs details:nth-child(3) summary',e=>e.click());
  assert.deepEqual(await opened(),[2]);
  assert.deepEqual(await results(),defaults);
  assert.deepEqual(errors,[]);
  assert.deepEqual([...issues],[]);
  console.log('PASS static defaults, no script, full-page axe apart from shared region findings');
} finally {await browser.close()}
