import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fixtures,select,related,categories,evidence} from '../../pages/portfolio/fixtures.mjs';

// Run from the repository root after generating and serving the isolated preview.
const root='tests/.out/portfolio/'+(process.env.PF_RUN||'review')+'/';
fs.mkdirSync(root,{recursive:true});
const save=(k,v)=>fs.writeFileSync(root+k+'.json',JSON.stringify(v,null,2));
const base='http://localhost:8017',url=base+'/portfolio/';
const studies=fixtures.filter(x=>x.question);
assert.equal(select(fixtures,'production').length,0);
assert.equal(select([],'local').length,0);
for(const patch of [{approval:'pending'},{production:true},{id:'../bad'},{source:'unknown'},{url:'http://invalid.test'},{asset:null},{asset:'restricted'},{tags:[1,1]},{title:'unreviewed'}])
  assert.throws(()=>select([{...fixtures[0],...patch}],'local'));
assert.throws(()=>select([fixtures[0],fixtures[0]],'local'));
const folder='tests/.out/portfolio-preview';
const pages=fs.readdirSync(folder,{recursive:true}).filter(x=>x.endsWith('.html')).map(x=>'/'+x.replaceAll('\\','/').slice(0,-10));
assert.equal(pages.length,26);
let count=0;
for(const path of pages){
  const response=await fetch(base+path);
  assert.equal(response.status,200);
  const html=await response.text();
  assert(html.includes('noindex, nofollow')&&html.includes('class="nav__portfolio" href="/portfolio/"'));
  for(const [,href] of html.matchAll(/<a\b[^>]*?href="([^"]*)"/g)){
    const loc=new URL(href,base+path);
    if(loc.origin!==base)continue;
    assert(pages.includes(loc.pathname),loc.pathname);
    if(loc.hash)assert(fs.readFileSync(folder+loc.pathname+'index.html','utf8').includes('id="'+loc.hash.slice(1)+'"'),path+href);
    count++;
  }
}
assert.equal(await (await fetch(base+'/js/web3forms-config.js')).text(),'');
assert.equal((await fetch(url+'unknown/')).status,404);
save('crawl',{pages,count});
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
const rows=[],errors=[],axe=[],actions=[];
const widths=[1920,1536,1440,1280,1121,1120,1119,1024,961,960,959,769,768,767,641,640,639,441,440,439,390,375,360,320];
try{
  const p=await browser.newPage();
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET'&&(r.url().startsWith(base+'/')||r.url().startsWith('data:')))return r.continue();
    errors.push(r.resourceType());return r.abort();
  });
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  const shot=async(n,fullPage=false)=>p.screenshot({path:root+n+'.png',fullPage});
  const click=s=>p.$eval(s,x=>x.click());
  const visible=s=>p.$$eval(s,x=>x.filter(y=>y.offsetWidth).length);
  const settle=()=>p.evaluate(async()=>{
    await document.fonts.ready;
    for(const x of document.querySelectorAll('.pf img'))if(x.offsetWidth)x.loading='eager';
    await Promise.all([...document.querySelectorAll('.pf img')].filter(x=>x.offsetWidth).map(x=>x.decode()));
  });
  for(let i=0;i<=studies.length;i++){
    const path=i?url+studies[i-1].id+'/':url;
    await p.setViewport({width:1440,height:900});
    await p.goto(path);
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    for(const width of widths){
      await p.setViewport({width,height:width<768?844:900});
      await settle();
      const result=await p.evaluate(()=>{
        const all=s=>[...document.querySelectorAll(s)].filter(x=>x.offsetWidth);
        const bounds=x=>x.getBoundingClientRect();
        return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,
          sections:all('.pf section').map(x=>[x.id,x.offsetWidth,x.offsetHeight]),
          h1:all('h1').length,wa:all('.wa').length,
          cards:all('#archive article').length,
          bad:all('.pf button,.pf .btn,.pf h1,.pf h2,.pf h3,.pf td,.pf input,.pf select').filter(x=>x.scrollWidth>x.clientWidth+2||bounds(x).left< -1||bounds(x).right>innerWidth+1).map(x=>x.textContent.slice(0,32)),
          small:all('.pf button,.pf .btn').filter(x=>x.offsetHeight<44).map(x=>x.textContent),
          ctas:all('.pf-actions a').map(x=>[new URL(x.href).hostname,x.rel])};
      });
      rows.push({i,...result});
      if((i===0||i===1)&&[1440,768,390,320].includes(width)){
        axe.push({i,width,issues:await p.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))});
        save('axe',axe);
      }
      if((i?[1440,390]:[1440,768,390,320]).includes(width)){
        await shot(i+'-'+width,true);
        if(width===1440&&i<=1)for(const [id] of result.sections){
          const clip=await p.$eval('#'+id,x=>({x:0,y:x.getBoundingClientRect().top+scrollY,width:innerWidth,height:x.offsetHeight}));
          await p.screenshot({path:root+id+'.png',clip,captureBeyondViewport:true});
        }
      }
    }
    save('responsive',rows);
    await p.setViewport({width:1440,height:900});
    await p.reload();
    if(i){
      const study=studies[i-1];
      for(const [selector,n] of [['[data-choices] button',4],['.pf-show [aria-pressed]',3],['#evidence .pf-tabs button',2*study.tags.length],['#related .pf-tabs button',null]]){
        const controls=await p.$$(selector);
        if(n)assert.equal(controls.length,n);
        for(const [j,c] of controls.entries()){
          await c.focus();await p.keyboard.press('Enter');
          assert.equal(await c.evaluate(x=>x.ariaPressed),'true');
          if(selector.startsWith('['))assert.equal(await p.$eval('.lit',x=>x.textContent),'0'+(j+1));
          if(selector.startsWith('.pf-show'))assert.equal(await visible('.open [data-view]'),1);
          if(selector.startsWith('#evidence')){
            const txt=await p.$eval('[data-report]:not([hidden])',x=>x.textContent);
            assert(txt.includes(evidence[study.tags[Math.floor(j/2)]][2])&&txt.includes('Withheld'));
          }
          if(selector.startsWith('#related')){
            const group=await c.evaluate(x=>x.textContent);
            const list=await p.$$eval('#related .pf-cards:not([hidden]) a',xs=>xs.map(x=>x.pathname.split('/')[2]));
            assert.deepEqual(list,related(study,fixtures,group).map(x=>x.id));
            assert(!list.includes(study.id)&&list.length===new Set(list).size);
          }
          if(i===1&&j===1){await settle();await c.evaluate(x=>x.scrollIntoView({block:'center'}));await shot('selected-'+n+'-'+selector.split(' ')[0].replace(/\W/g,''))}
        }
      }
      await click('.open [data-view]');assert.equal(await visible('dialog'),1);
      await p.keyboard.press('Escape');
    }else{
      for(const b of await p.$$('.pf-mosaic button')){
        await b.focus();await p.keyboard.press('Space');
        assert.equal(await b.evaluate(x=>x.dataset.slot),'0');
      }
      await shot('mosaic-selection');
      for(const [j,b] of (await p.$$('#featured .pf-tabs button')).entries()){
        await b.click();
        for(const id of studies.slice(j*4,j*4+4).map(x=>x.id)){
          const current=await p.$eval('[data-market]:not([hidden]) .pf-story:not([hidden])',x=>x.dataset.id);
          if(id!==current)await click('[data-market]:not([hidden]) button[data-id="'+id+'"]');
          assert.equal(await p.$eval('[data-market]:not([hidden]) .pf-story:not([hidden])',x=>x.dataset.id),id);
          assert.equal(await visible('[data-market]:not([hidden]) button'),3);
        }
        await p.$eval('#featured',x=>x.scrollIntoView());await settle();await shot('market-'+j);
      }
      const cards=()=>visible('#archive article');
      for(const [i,b] of (await p.$$('#archive .pf-tabs button')).entries()){
        await b.click();assert.equal(await cards(),i?fixtures.filter(x=>x.tags.includes(i-1)).length:6);
      }
      await shot('filter');
      await click('#archive [data-view]');
      assert(await p.$eval('dialog',d=>d.open&&d.contains(document.activeElement)));
      await shot('viewer');await p.keyboard.press('Escape');
      assert(await p.evaluate(()=>document.activeElement.matches('[data-view]')));
      await click('[data-clear]');await click('[data-more]');assert.equal(await cards(),12);
      await settle();await shot('loaded',true);
      await click('#archive .pf-tabs button:nth-child(2)');
      await p.select('#archive select','Property');await p.type('#archive input','journey');
      assert.equal(await cards(),1);await shot('combined');
      await p.type('#archive input','zzz');assert.equal(await cards(),0);await shot('empty');
      await click('[data-clear]');assert.equal(await cards(),6);
      await p.hover('.pf-actions a');await shot('consult-hover');
      await p.setViewport({width:390,height:844,hasTouch:true});
      await p.tap('.pf-mosaic button:nth-child(3)');assert.equal(await p.$eval('.pf-mosaic button:nth-child(3)',x=>x.ariaPressed),'true');
    }
    actions.push(i);save('actions',actions);
  }
  // Remove stories in an intercepted response to exercise partial and empty collections.
  const small=await browser.newPage();
  await small.setRequestInterception(true);
  const landing=fs.readFileSync(folder+'/portfolio/index.html','utf8');
  small.on('request',r=>{
    if(r.url()===url)return r.respond({contentType:'text/html',body:landing
      .replace(/<article class="pf-story" data-id="study-0[3-8]"[\s\S]*?<\/article>/g,'')
      .replace(/<button data-id="study-0[3-8]"[\s\S]*?<\/button>/g,'')
      .replace(/<article data-tags=[\s\S]*?<\/article>/g,'')});
    if(r.url().startsWith(base+'/'))return r.continue();
    return r.abort();
  });
  await small.goto(url);
  assert.equal(await small.$$eval('[data-market="UAE"] .pf-support button:not([hidden])',xs=>xs.length),1);
  await small.click('#featured .pf-tabs button:last-child');
  assert(await small.$eval('[data-market="International"] [data-empty]',x=>!!x.offsetWidth));
  assert(await small.$eval('#archive [data-empty]',x=>!!x.offsetWidth));
  await small.close();
  await p.setViewport({width:390,height:844,hasTouch:true});
  await p.goto(url);
  await p.tap('.nav__toggle');
  await p.tap('a.nav__portfolio');await p.waitForSelector('.pf-live');
  await p.tap('#featured .pf-tabs button:nth-child(2)');
  await p.tap('[data-market="International"] .pf-support button:nth-child(2)');
  assert.equal(await visible('[data-market="International"] .pf-story'),1);
  await p.tap('[data-more]');assert.equal(await visible('#archive article'),8);
  await p.tap('#archive .pf-tabs button:last-child');
  await p.tap('#archive article:not([hidden]) [data-view]');
  await p.tap('dialog button');assert.equal(await visible('dialog'),0);
  await p.goto(url+'study-01/');
  for(const s of ['[data-choices] div:last-child button','.pf-show article:nth-child(2)>button','#evidence .pf-tabs button:nth-child(2)']){
    await p.tap(s);assert(await p.$eval(s,x=>x.ariaPressed==='true'));
  }
  await p.setJavaScriptEnabled(false);
  for(const path of [url,url+'study-01/']){
    await p.goto(path);
    assert(await visible('.pf h1')===1&&await visible('.pf-actions a')===2);
    assert(path===url?await visible('#archive article')===12:await visible('[data-choices] p')===4);
  }
  save('errors',errors);
  assert.deepEqual(errors,[]);
  assert.equal(rows.length,widths.length*9);
  assert(rows.every(r=>!r.overflow&&!r.bad.length&&!r.small.length&&r.h1===1&&r.wa===1&&r.sections.length===(r.i?7:4)&&r.cards===(r.i?0:r.width<640?4:6)&&r.ctas[0][0]==='calendly.com'&&r.ctas[1][0]==='wa.me'&&r.ctas.every(c=>c[1]==='noopener noreferrer')));
  assert(axe.every(r=>r.issues.every(([k,targets])=>k==='region'&&targets.every(([s])=>['.wa__text','.sticky'].includes(s)))));
  console.log('PASS',rows.length,actions.length,count);
}finally{await browser.close()}
