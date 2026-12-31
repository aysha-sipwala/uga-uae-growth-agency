import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import puppeteer from 'puppeteer-core';
import {ROOT, CHROME, OUT} from './lib/env.mjs';

const slug = 'performance-marketing';
const url = 'http://localhost:8002/services/' + slug + '/';
const out = OUT + '/performance-marketing-hero';
const preview = OUT + '/' + slug + '-preview';
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r','');
const source = read(ROOT + '/client-content/service-pages-revised/UGA-03-Performance-Marketing-Final.md');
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
assert(!/69 active users|seo-project|href="\/services\/performance-marketing\/"/.test(html));
assert(html.includes('aria-disabled="true" data-path="/services/performance-marketing/"'));

// Exercise production and stale output guards away from the approved pages.
const fixture = fs.mkdtempSync(out + '/build-');
for(const file of ['build-pages.mjs','service-routes.mjs','seo.mjs','pages/growth-strategy.html','public/index.html']){
  fs.cpSync(ROOT + '/' + file, fixture + '/' + file);
}
const build = (...args) => execFileSync(process.execPath,['build-pages.mjs',...args],{cwd:fixture,stdio:'pipe'});
build();
assert.deepEqual(fs.readdirSync(fixture + '/public/services'), ['growth-strategy']);
assert.throws(()=>build('--preview-seo','--preview-performance-marketing'),/exactly one/);
// Check both preview flags in a sandbox with a sentinel instead of private data.
for (const file of ['pages/seo.html','pages/performance-marketing.html','public/css','public/js/main.js','public/js/seo.js','public/js/performance-marketing.js']) {
  fs.cpSync(ROOT + '/' + file,fixture + '/' + file,{recursive:true});
}
for (const dir of ['assets','fonts','images','img']) fs.mkdirSync(fixture + '/public/' + dir);
fs.writeFileSync(fixture + '/pages/seo-insight.html','SEO_RESTRICTED_SENTINEL');
build('--preview-seo');
const seoFile = fixture + '/tests/.out/seo-preview/services/seo/index.html';
const seo = read(seoFile);
assert(securePreview(seo) && seo.includes('SEO_RESTRICTED_SENTINEL'));
build('--preview-performance-marketing');
assert.equal(read(seoFile),seo);
assert.equal(read(fixture + '/tests/.out/performance-marketing-preview/services/' + slug + '/index.html'),html);
assert(!html.includes('SEO_RESTRICTED_SENTINEL'));
function securePreview(page) { return page.includes('noindex, nofollow') && !page.includes('pm-hero'); }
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
    await p.setViewport({width,height:1500});
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:width===1440?'no-preference':'reduce'}]);
    await p.goto(url);
    await p.evaluate(()=>document.fonts.ready);
    if(width===1440){
      const timing = await p.evaluate(async()=>{
        const animations = document.querySelector('.pm-hero').getAnimations({subtree:true});
        const duration = Math.max(...animations.map(a=>a.effect.getComputedTiming().endTime));
        await Promise.all(animations.map(a=>a.finished));
        return [duration,animations.every(a=>a.playState==='finished')];
      });
      assert.deepEqual(timing,[4000,true]);
    }
    const result = await p.evaluate(()=>{
      const el = s=>document.querySelector(s), all = s=>[...document.querySelectorAll(s)];
      const box = e=>e.getBoundingClientRect(), text = s=>el(s).textContent.trim();
      const svg = el('.pm-attribution-visual'), art = box(svg), copy = box(el('.pm-hero-copy'));
      const btn = el('.pm-hero .btn'), labels = all('.pm-attribution-visual text');
      const reports = all('.pm-report rect').map(box);
      const fits = labels.every((e,i)=>{
        const r = box(e);
        return r.left>=art.left && r.right<=art.right && r.top>=art.top && r.bottom<=art.bottom &&
          labels.slice(i+1).every(other=>{
            // Compare ink bounds in the common local coordinates of each tilted card.
            if(e.closest('.pm-report')!==other.closest('.pm-report')) return true;
            const ink = node=>{
              const ctx=document.createElement('canvas').getContext('2d'), style=getComputedStyle(node);
              ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
              ctx.textAlign='center';
              const m=ctx.measureText(node.textContent), x=+node.getAttribute('x'), y=+node.getAttribute('y');
              return [x-m.actualBoundingBoxLeft,x+m.actualBoundingBoxRight,y-m.actualBoundingBoxAscent,y+m.actualBoundingBoxDescent];
            };
            const [l,h,t,b]=ink(e), [ol,oh,ot,ob]=ink(other);
            return h<=ol || l>=oh || b<=ot || t>=ob;
          });
      });
      const visible = all('.pm-report,.pm-book,.pm-match,.pm-outcome,.pm-scope')
        .every(e=>box(e).height>0 && getComputedStyle(e).opacity==='1');
      el('.crumb a:last-of-type').focus();
      return {
        content:[text('h1'),...all('.pm-hero-copy p').map(e=>e.textContent.trim()),'['+btn.textContent+']('+btn.getAttribute('href')+')'],
        meta:[document.title,el('meta[name=description]').content,el('meta[property="og:title"]').content,
          el('meta[property="og:description"]').content,el('meta[name=robots]').content],
        structure:all('h1').length===1 && !el('link[rel=canonical],meta[property="og:url"],.pm-hero figcaption') && !!el('#get-your-uae-growth-blueprint') &&
          text('.crumb')==='Home / Services / Performance marketing' && text('.consult-tag')==='Grow',
        layout:innerWidth===document.documentElement.scrollWidth && (innerWidth>=960?copy.right<=art.left:copy.bottom<=art.top) &&
          reports[0].right<reports[1].left && reports.every(r=>r.top>=art.top && r.left>=art.left && r.right<=art.right) &&
          box(btn).height>=44 && box(btn).right<=innerWidth,
        fits, visible, minLabel:Math.min(...labels.map(e=>parseFloat(getComputedStyle(e).fontSize)*art.width/500)),
        static:!svg.getAnimations({subtree:true}).some(a=>a.playState==='running'),
        references:labels.filter(e=>e.textContent==='Transaction A').length
      };
    });
    await p.keyboard.press('Tab');
    assert(await p.evaluate(()=>document.activeElement.matches('.pm-hero .btn:focus-visible')));
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const axe = await p.evaluate(async()=> (await window.axe.run(document.querySelector('.pm-hero'))).violations.map(v=>v.id));
    await p.evaluate(()=>{document.activeElement.blur();window.scrollTo({top:0,behavior:'instant'});});
    await (await p.$('.pm-hero')).screenshot({path:out+'/'+width+'.png'});
    console.log(width, result.layout,result.fits,result.visible,result.minLabel,axe);
    assert.deepEqual(result.content,[heading,first,second,scope,cta]);
    assert.deepEqual(result.meta,[title,description,title,description,'noindex, nofollow']);
    assert(result.layout && result.structure && result.fits && result.visible && result.static && result.references===3 && result.minLabel>=12);
    assert.deepEqual(axe,[]);
  }
  await p.setJavaScriptEnabled(false);
  await p.goto(url);
  assert(await p.evaluate(()=>document.querySelector('.pm-scope').offsetHeight>0 && document.querySelector('.pm-book').getBoundingClientRect().height>0));
  assert.deepEqual(errors,[]);
  console.log('PASS no JS and local requests only');
} finally {await browser.close();}
