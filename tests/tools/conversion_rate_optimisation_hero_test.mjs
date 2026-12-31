import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import {ROOT, CHROME, OUT} from './lib/env.mjs';

const slug = 'conversion-rate-optimisation';
const url = 'http://localhost:8004/services/' + slug + '/';
const out = OUT + '/conversion-rate-optimisation-hero';
const preview = OUT + '/' + slug + '-preview';
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r','');
const source = read(ROOT + '/client-content/service-pages-revised/UGA-05-Conversion-Rate-Optimisation-Final.md');
const [heading, first, second, cta] = source.split('\n# ')[1].split('\n\n');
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
assert(!/pm-hero|seo-project|href="\/services\/conversion-rate-optimisation\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/conversion-rate-optimisation/"'));

// Exercise production and stale output guards away from the approved pages.
const fixture = fs.mkdtempSync(out + '/build-');
for(const file of ['build-pages.mjs','service-routes.mjs','seo.mjs','pages/growth-strategy.html','public/index.html']){
  fs.cpSync(ROOT + '/' + file, fixture + '/' + file);
}
const build = (...args) => execFileSync(process.execPath,['build-pages.mjs',...args],{cwd:fixture,stdio:'pipe'});
build();
assert.deepEqual(fs.readdirSync(fixture + '/public/services'), ['growth-strategy']);
assert.throws(()=>build('--preview-seo','--preview-conversion-rate-optimisation'),/exactly one/);
assert.throws(()=>build('--preview-conversion-rate-optimisation','--preview-performance-marketing'),/exactly one/);
assert(!fs.existsSync(preview+'/services/performance-marketing'));
for (const file of ['pages/seo.html','pages/lead-generation.html','pages/performance-marketing.html','pages/conversion-rate-optimisation.html','public/css',
  'public/js/lead-generation.js','public/js/main.js','public/js/seo.js','public/js/performance-marketing.js','public/js/conversion-rate-optimisation.js']) {
  fs.cpSync(ROOT+'/'+file, fixture+'/'+file,{recursive:true});
}
for (const dir of ['assets','fonts','images','img']) fs.mkdirSync(fixture+'/public/'+dir);
fs.writeFileSync(fixture+'/pages/seo-insight.html','SEO_RESTRICTED_SENTINEL');
fs.writeFileSync(fixture+'/public/js/web3forms-config.js','PRIVATE_SENTINEL');
const isolated = name=>fixture+'/tests/.out/'+name+'-preview/services/'+name+'/index.html';
const snapshots = new Map();
for (const name of ['seo','performance-marketing','lead-generation']) {
  build('--preview-'+name);
  const page = read(isolated(name));
  assert(page.includes('noindex, nofollow') && !page.includes('cr-journey'));
  snapshots.set(name,page);
}
build('--preview-conversion-rate-optimisation');
assert.equal(read(isolated(slug)),html);
assert.equal(read(fixture+'/tests/.out/conversion-rate-optimisation-preview/js/web3forms-config.js'),'');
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
    const hero=await p.$('.consult-hero');
    const motion=await hero.evaluate(async el=>{
      const flow=el.querySelector('.cr-journey');
      const animations=flow.getAnimations({subtree:true}).filter(a=>a.animationName==='cr-trace');
      const timing=animations.map(a=>[a.effect.getTiming().delay,a.effect.getTiming().iterations]);
      await Promise.all(animations.map(a=>a.finished));
      return timing;
    });
    assert.deepEqual(motion,width===1440?[[0,1],[450,1],[900,1],[1350,1]]:[]);
    const data=await hero.evaluate(el=>{
      const q=s=>el.querySelector(s), box=s=>q(s).getBoundingClientRect();
      const a=q('.btn'), copy=box('.consult-split > div'), art=box('figure');
      q('.crumb a:last-of-type').focus();
      return {
        content:[q('h1').textContent,...[...el.querySelectorAll('p')].map(e=>e.textContent),'['+a.textContent+']('+a.hash+')'],
        meta:[document.title,document.querySelector('meta[name=description]').content,document.querySelector('meta[name=robots]').content,q('.crumb').textContent],
        text:el.innerText,
        ok:!document.querySelector('link[rel=canonical],script[type="application/ld+json"]') &&
          document.querySelectorAll('h1').length===1 && innerWidth===document.documentElement.scrollWidth &&
          box('.btn').height>=44 && (innerWidth>=960?copy.right<=art.left:copy.bottom<=art.top)
      };
    });
    assert.deepEqual(data.content,[heading,first,second,cta]);
    assert.deepEqual(data.meta,[title,description,'noindex, nofollow','Home / Services / Conversion rate optimisation']);
    for(const term of ['Service selected','Booking form opened','Visitor leaves','Form problem?','Checking a price?','Evidence required before deciding'])assert(data.text.includes(term));
    assert(data.ok);
    await p.keyboard.press('Tab');
    assert(await p.evaluate(()=>document.activeElement.matches('.consult-hero .btn:focus-visible')));
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    assert.deepEqual(await hero.evaluate(async el=>(await axe.run(el)).violations.map(v=>v.id)),[]);
    console.log('PASS Hero',width);
  }
  await p.setJavaScriptEnabled(false);
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);
  await p.goto(url);
  assert(await p.$eval('.cr-journey',e=>e.innerText.includes('Checking a price?') && !e.classList.contains('cr-run')));
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
