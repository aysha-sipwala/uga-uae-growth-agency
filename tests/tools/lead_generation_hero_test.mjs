import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import {ROOT, CHROME, OUT} from './lib/env.mjs';

const slug = 'lead-generation';
const url = 'http://localhost:8003/services/' + slug + '/';
const out = OUT + '/lead-generation-hero';
const preview = OUT + '/' + slug + '-preview';
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r','');
const source = read(ROOT + '/client-content/service-pages-revised/UGA-04-Lead-Generation-Final.md');
const [heading, first, second, cta, scope] = source.split('\n# ')[1].split('\n\n');
const title = source.match(/^title: (.+)$/m)[1];
const description = source.match(/^description: (.+)$/m)[1];
fs.mkdirSync(out,{recursive:true});
assert.equal(read(preview + '/js/web3forms-config.js'), '');
assert(!fs.existsSync(ROOT + '/public/services/' + slug));
assert(!fs.existsSync(preview + '/services/seo'));
assert(!fs.existsSync(preview + '/client-content'));
for (const path of ['/index.html','/services/growth-strategy/index.html']) {
  assert.equal(read(preview + path), read(ROOT + '/public' + path));
}
const html = read(preview + '/services/' + slug + '/index.html');
assert(!/pm-hero|seo-project|href="\/services\/lead-generation\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/lead-generation/"'));

// Exercise production and stale output guards away from the approved pages.
const fixture = fs.mkdtempSync(out + '/build-');
for(const file of ['build-pages.mjs','service-routes.mjs','seo.mjs','pages/growth-strategy.html','public/index.html']){
  fs.cpSync(ROOT + '/' + file, fixture + '/' + file);
}
const build = (...args) => execFileSync(process.execPath,['build-pages.mjs',...args],{cwd:fixture,stdio:'pipe'});
build();
assert.deepEqual(fs.readdirSync(fixture + '/public/services'), ['growth-strategy']);
assert.throws(()=>build('--preview-seo','--preview-lead-generation'),/exactly one/);
assert.throws(()=>build('--preview-lead-generation','--preview-performance-marketing'),/exactly one/);
assert(!fs.existsSync(preview+'/services/performance-marketing'));
for (const file of ['pages/seo.html','pages/performance-marketing.html','pages/lead-generation.html','public/css',
  'public/js/main.js','public/js/seo.js','public/js/performance-marketing.js','public/js/lead-generation.js']) {
  fs.cpSync(ROOT+'/'+file, fixture+'/'+file,{recursive:true});
}
for (const dir of ['assets','fonts','images','img']) fs.mkdirSync(fixture+'/public/'+dir);
fs.writeFileSync(fixture+'/pages/seo-insight.html','SEO_RESTRICTED_SENTINEL');
fs.writeFileSync(fixture+'/public/js/web3forms-config.js','PRIVATE_SENTINEL');
const isolated = name=>fixture+'/tests/.out/'+name+'-preview/services/'+name+'/index.html';
const snapshots = new Map();
for (const name of ['seo','performance-marketing']) {
  build('--preview-'+name);
  const page = read(isolated(name));
  assert(page.includes('noindex, nofollow') && !page.includes('lg-hero'));
  snapshots.set(name,page);
}
build('--preview-lead-generation');
assert.equal(read(isolated(slug)),html);
assert.equal(read(fixture+'/tests/.out/lead-generation-preview/js/web3forms-config.js'),'');
assert.equal(read(fixture+'/public/js/web3forms-config.js'),'PRIVATE_SENTINEL');
assert(!html.includes('SEO_RESTRICTED_SENTINEL'));
for(const [name,page] of snapshots) assert.equal(read(isolated(name)),page);
fs.mkdirSync(fixture + '/public/services/' + slug);
fs.writeFileSync(fixture + '/public/services/' + slug + '/index.html','stale');
assert.throws(()=>build(),/stale production/);
console.log('PASS production exclusion, isolated shell, stale and conflicting mode checks');

const browser = await puppeteer.launch({executablePath:CHROME});
try {
  const p = await browser.newPage(), errors = [];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  p.on('response',r=>{if(r.status()>=400) errors.push(r.status());});
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(new URL(url).origin+'/') || r.url().startsWith('data:'))) return r.continue();
    errors.push('unexpected request');
    return r.abort();
  });
  for(const width of [1440,320,390,768,960,959,1024,1280,1920,375,440,441,767,961]){
    await p.setViewport({width,height:1800});
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:width===1440?'no-preference':'reduce'}]);
    await p.goto(url);
    await p.evaluate(()=>document.fonts.ready);
    const hero = await p.$('.lg-hero'), flow = await p.$('.lg-flow');
    const before = await flow.boundingBox();
    if(width===1440){
      // Restart on a controlled timeline, independent of local font loading time.
      await flow.evaluate(el=>{
        el.style.display='none';
        void el.offsetWidth;
        el.style.display='';
      });
      for(const [state,time] of [['initial',0],['reconciliation',1500],['final',2550]]){
        const delays = await flow.evaluate((el,time)=>{
          const animations=el.getAnimations({subtree:true});
          for(const a of animations){ a.pause(); a.currentTime=time; }
          return animations.map(a=>a.effect.getTiming().delay);
        },time);
        assert.deepEqual(delays,[0,0,0,450,900,1350,1750,2000]);
        await flow.screenshot({path:out+'/'+state+'.png'});
      }
      await flow.evaluate(el=>el.getAnimations({subtree:true}).forEach(a=>a.finish()));
    } else {
      assert.equal(await flow.evaluate(el=>el.getAnimations({subtree:true}).length),0);
      if(width===1280) await flow.screenshot({path:out+'/reduced.png'});
    }
    assert.deepEqual(await flow.boundingBox(),before);
    await hero.screenshot({path:out+'/'+width+'.png'});
    const result = await p.evaluate(()=>{
      const el=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
      const box=e=>e.getBoundingClientRect(), size=e=>[box(e).width,box(e).height];
      const text=s=>el(s).textContent.trim(), btn=el('.lg-copy a');
      const svg=el('.lg-flow svg'), art=box(svg), copy=box(el('.lg-copy'));
      const scope=el('.lg-scope p'), wrap=el('.lg-hero .consult-split'), labels=all('.lg-flow text');
      const fits=labels.every(node=>{
        const b=node.getBBox(), rect=node.parentNode.querySelector(':scope > rect');
        return rect ? b.x>=0 && b.x+b.width<=rect.width.baseVal.value : b.width<400;
      });
      const records=all('.lg-record').map(box), account=box(el('.lg-account')), join=box(el('.lg-join'));
      el('.crumb a:last-of-type').focus();
      return {
        content:[text('h1'),text('.question'),text('.lg-copy p+p'),scope.textContent.trim(),'['+btn.textContent+']('+btn.getAttribute('href')+')'],
        meta:[document.title,el('meta[name=description]').content,el('meta[property="og:title"]').content,
          el('meta[property="og:description"]').content,el('meta[name=robots]').content],
        structure:all('h1').length===1 && !el('link[rel=canonical],meta[property="og:url"],.lg-hero h2') &&
          !!el('#get-your-uae-growth-blueprint') && text('.crumb')==='Home / Services / Lead generation' &&
          text('.consult-tag')==='LEAD GENERATION' && el('.crumb').ariaLabel==='Breadcrumb' &&
          svg.getAttribute('role')==='img' && !!el('#'+svg.getAttribute('aria-labelledby')) &&
          /existing account.*same project.*one potential.*Qualification/.test(text('#'+svg.getAttribute('aria-describedby'))) &&
          !!el('.lg-scope svg[aria-hidden=true]'),
        labels:labels.map(e=>e.textContent), fits,
        branches:records.length===3 && account.top>records[0].top && account.bottom<records[0].bottom &&
          join.top>records[1].top && join.bottom<records[2].bottom && join.bottom>records[2].top &&
          box(el('.lg-merge')).left>=join.right && box(el('.lg-result')).top>join.bottom,
        layout:innerWidth===document.documentElement.scrollWidth && (innerWidth>=960?copy.right<=art.left:copy.bottom<=art.top) &&
          box(btn).height>=44 && box(btn).right<=innerWidth && Math.abs(box(scope).right-box(wrap).right)<1 &&
          box(scope).width>=box(wrap).width-40 && box(scope).top>art.bottom,
        minLabel:Math.min(...labels.map(e=>parseFloat(getComputedStyle(e).fontSize)*art.width/400)),
        metrics:[box(wrap).width,size(el('.lg-copy')),size(el('.lg-flow')),size(svg),parseFloat(getComputedStyle(el('.consult-split')).columnGap),
          box(scope).width,box(scope).height/parseFloat(getComputedStyle(scope).lineHeight),size(btn),box(el('.lg-hero')).height,[svg.getBBox().width,svg.getBBox().height]]
      };
    });
    await p.keyboard.press('Tab');
    assert(await p.evaluate(()=>document.activeElement.matches('.lg-copy .btn:focus-visible') &&
      getComputedStyle(document.activeElement).outlineStyle!=='none'));
    // Check the focused CTA against fixed contact controls on a shorter screen.
    await p.setViewport({width,height:720});
    assert(await p.evaluate(()=>{
      const link=document.querySelector('.lg-copy a');
      link.scrollIntoView({block:'center',behavior:'instant'});
      const b=link.getBoundingClientRect();
      return [...document.querySelectorAll('.wa,.sticky')].every(node=>{
        const r=node.getBoundingClientRect();
        return !r.width || r.left>=b.right || r.bottom<=b.top || r.top>=b.bottom;
      });
    }));
    await p.setViewport({width,height:1800});
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const axe = await p.evaluate(async()=> (await window.axe.run(document.querySelector('.lg-hero'))).violations.map(v=>v.id));
    if([1440,390].includes(width)) console.log('shared',JSON.stringify(await p.evaluate(async()=>
      (await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))));
    console.log(width,result.layout,result.structure,result.branches,result.fits,result.minLabel,axe,JSON.stringify(result.metrics));
    assert.deepEqual(result.content,[heading,first,second,scope,cta]);
    assert.deepEqual(result.meta,[title,description,title,description,'noindex, nofollow']);
    assert.deepEqual(result.labels,['INCOMING ENQUIRIES','Existing customer','Repair request','New buyer','Email enquiry',
      'Same buyer','WhatsApp enquiry','Existing account','Service request','Same project','Merge records','1',
      'Potential new sales opportunity','Qualification still required']);
    assert(result.layout && result.structure && result.branches && result.fits && result.minLabel>=12);
    assert.deepEqual(axe,[]);
  }
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert(await p.evaluate(()=>document.querySelector('.lg-scope').offsetHeight>0 && document.querySelector('.lg-result').getBoundingClientRect().height>0));
  assert.deepEqual(errors,[]);
  console.log('PASS no JS and local requests only');
} finally {await browser.close();}
