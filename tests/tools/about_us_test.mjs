import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const root='tests/.out/about-us/r01/';
const base='http://localhost:8016/';
const url=base+'about-us/';
const widths=[1920,1440,1280,1024,961,960,959,769,768,767,641,640,639,601,600,599,441,440,439,390,375,320];
const dir='client-content/service-pages-revised/';
const source=fs.readFileSync(dir+'UGA-About-Us-Master-Approved-Specifications.md','utf8');
const blocks=source.split('# About Us: Website Copy').at(-1).split(/^## \d+\./m).slice(1)
  .map(s=>s.split(/\r?\n/).slice(1).filter(x=>x&&x!=='---')
    .map(x=>x.replace(/^(?:#+ (?:\d+\. )?|\*\*[^*]+:\*\* )/,'').replaceAll('**','').trim()).filter(Boolean));
assert.equal(blocks.length,11);
// AU-R01 overrides only the two displayed profile roles in the approved source.
const roles=['Growth Consultant','Digital Consultant'];
['Business Development','Digital Marketing'].forEach((old,i)=>{
  const index=blocks[8].indexOf('Co-Founder | '+old);
  assert(index>=0);
  blocks[8][index]='Co-Founder | '+roles[i];
});
fs.mkdirSync(root,{recursive:true});
const save=(n,v)=>fs.writeFileSync(root+n+'.json',JSON.stringify(v,null,2));
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
const rows=[],errors=[],access={},events=[];
try {
  const p=await browser.newPage();
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET'&&(r.url().startsWith(base)||r.url().startsWith('data:')))return r.continue();
    errors.push('external request');return r.abort();
  });
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>{if(r.failure().errorText!=='net::ERR_ABORTED')errors.push(r.failure().errorText)});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status())});
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  assert.equal((await p.goto(url)).status(),200);
  const fidelity=async()=>p.evaluate(blocks=>{
    const sections=[...document.querySelectorAll('.au section')];
    return blocks.map((items,i)=>{
      let text=sections[i].innerText.replace(/\s+/g,' ');
      return items.map(item=>{
        const j=text.indexOf(item);
        if(j>=0)text=text.slice(j+item.length);
        return j>=0;
      });
    });
  },blocks);
  save('copy',await fidelity());
  for(const width of widths){
    await p.setViewport({width,height:width<768?844:900,hasTouch:width<768});
    await p.evaluate(async()=>{
      await document.fonts.ready;
      document.querySelector('.au9').scrollIntoView({behavior:'instant'});
      for(const img of document.querySelectorAll('.au img')){
        img.scrollIntoView({behavior:'instant'});
        await new Promise(done=>setTimeout(done,70));
      }
      document.querySelector('footer').scrollIntoView({behavior:'instant'});
      await new Promise(done=>setTimeout(done,120));
      scrollTo({top:0,behavior:'instant'});
    });
    await p.waitForFunction(()=>[...document.querySelectorAll('.au img')].every(x=>x.complete&&x.naturalWidth));
    const row=await p.evaluate(()=>{
      const all=q=>[...document.querySelectorAll(q)];
      const rect=e=>e.getBoundingClientRect();
      const box=q=>rect(document.querySelector('.au1 '+q));
      const title=box('h1'),intro=box('p'),left=box('.au-duo > div'),right=box('.au-faces');
      const hero={
        gap:intro.top-title.bottom,
        lines:Math.round(title.height/parseFloat(getComputedStyle(document.querySelector('.au1 h1')).lineHeight)),
        stagger:box('figure + figure img').top-box('figure img').top,
        centres:(left.top+left.bottom-right.top-right.bottom)/2,
        split:right.left>=left.right,
        roles:all('.au1 figcaption span').map(x=>x.textContent),
        profiles:all('.au9 article .au-dark').map(x=>x.textContent)
      };
      const sections=all('.au section').map(e=>({
        background:getComputedStyle(e).backgroundColor,
        size:parseFloat(getComputedStyle(e.querySelector('h1,h2')).fontSize),
        heading:e.querySelector('h1,h2').textContent,
        h3:e.querySelectorAll('h3').length,
        width:rect(e.firstElementChild).width,
        height:rect(e).height,
        columns:[...e.querySelectorAll('.au-duo,ol,.au-grid')].map(g=>getComputedStyle(g).gridTemplateColumns),
        overflow:[...e.querySelectorAll('*:not(svg *)')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2).map(x=>x.tagName+'.'+x.className),
        outside:[...e.querySelectorAll('svg, img, h1,h2,h3,p,a,span')].filter(x=>rect(x).left< -1||rect(x).right>innerWidth+1).map(x=>x.tagName),
      }));
      const c=rect(document.querySelector('.au1 .btn')),wa=rect(document.querySelector('.wa'));
      const covered=c.left<wa.right&&c.right>wa.left&&c.bottom>wa.top&&c.top<wa.bottom;
      return {hero,covered,width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,sections,
        targets:all('.au .btn').map(a=>[a.getAttribute('href'),rect(a).width,rect(a).height]),
        pictures:all('.au img').map(x=>[x.alt,x.naturalWidth,rect(x).width,rect(x).height,getComputedStyle(x).objectFit]),
        svg:all('.au svg:not([aria-hidden=true][focusable=false])').length,
        diagram:all('.au8 text').filter(x=>{const a=rect(x),b=rect(x.ownerSVGElement);return a.left<b.left||a.right>b.right}).length};
    });
    rows.push(row);save('responsive',rows);
    if([1920,1440,1024,768,390,320].includes(width)){
      for(const section of ['au1','au9']){
        const clip=await p.$eval('.'+section,e=>{
          const {y,height}=e.getBoundingClientRect();
          return {x:0,y,width:innerWidth,height};
        });
        await p.screenshot({path:root+section+'-'+width+'.png',clip,captureBeyondViewport:true});
      }
    }
    if([1440,768,390,320].includes(width)){
      await p.screenshot({path:root+width+'.png',fullPage:true});
      await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      access[width]=await p.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
      save('axe',access);
    }
  }
  const wait=()=>new Promise(r=>setTimeout(r,400));
  for(const width of [1440,390,320]){
    await p.setViewport({width,height:900,hasTouch:width<768});
    await p.goto(url);
    if(width<768){
      await p.tap('.nav__toggle');
      await p.tap('.directory-toggle');
      assert(await p.$eval('#directory',x=>!x.hidden));
      await p.keyboard.press('Escape');await p.keyboard.press('Escape');
    }
    for(const selector of ['.au1 .btn','.au6 .btn','.au11 .btn--primary','.au11 .btn--secondary']){
      await p.keyboard.press('Tab');
      await p.focus(selector);
      const check=await p.$eval(selector,x=>{
        x.scrollIntoView({block:'center',behavior:'instant'});
        const b=x.getBoundingClientRect();
        return [x.href,getComputedStyle(x).outlineStyle,x.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))];
      });
      await p.keyboard.press('Enter');await wait();
      assert.equal(p.url(),check[0]);
      const delta=await p.evaluate(()=>document.querySelector(location.hash).getBoundingClientRect().top-document.querySelector('header').getBoundingClientRect().bottom);
      events.push({width,selector,check,delta});save('journeys',events);
      await p.goBack();await wait();assert.equal(p.url(),url);
    }
  }
  await p.setJavaScriptEnabled(false);await p.reload();save('no-js',await fidelity());
  assert(await p.evaluate(()=>document.querySelectorAll('.au section').length===11 &&
    document.querySelectorAll('h1').length===1&&!document.querySelector('.au form,.au-unavailable[href],.au-unavailable[tabindex],link[rel=canonical]')&&
    document.querySelector('.au-unavailable').ariaDisabled==='true'&&document.querySelector('meta[name=robots]').content==='noindex, nofollow'));
  save('errors',errors);
  assert.deepEqual(errors,[]);
  for(const {hero,width} of rows){
    assert.equal(hero.gap,20);
    assert.equal(hero.stagger,0);
    assert.equal(hero.split,width>=960);
    if(hero.split)assert(Math.abs(hero.centres)<1&&hero.lines>1);
    assert.deepEqual(hero.roles,roles);
    assert.deepEqual(hero.profiles,roles.map((role,i)=>['Pallav','Ritik'][i]+'Co-Founder | '+role));
  }
  assert(JSON.parse(fs.readFileSync(root+'copy.json')).flat().every(Boolean));
  assert((await fidelity()).flat().every(Boolean));
  assert(rows.every(r=>!r.covered&&!r.overflow&&!r.svg&&!r.diagram&&r.sections.every(s=>s.size>=30&&!s.overflow.length&&!s.outside.length)&&r.targets.every(t=>t[2]>=48)));
  assert(events.every(e=>e.check[1]!=='none'&&e.check[2]&&e.delta>=-1));
  assert(Object.values(access).flat().every(([id,nodes])=>id==='region'&&nodes.every(([x])=>['.sticky','.wa__text'].includes(x))));
  console.log('PASS',rows.length,'widths',events.length,'journeys',blocks.flat().length,'editorial checks');
}finally{await browser.close()}
