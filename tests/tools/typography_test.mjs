import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { BASE,CHROME,OUT } from './lib/env.mjs';

const phase = process.argv[2] || 'after';
const dir = path.join(OUT,'type',phase);
fs.mkdirSync(dir,{recursive:true});
const browser = await puppeteer.launch({executablePath:CHROME});
const errors = [];
try {
  const page = await browser.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  page.on('response',r=>{if(r.status()>=400) errors.push(r.url());});
  await page.evaluateOnNewDocument(()=>{
    window.cls=0;
    new PerformanceObserver(list=>{
      for(const e of list.getEntries()) if(!e.hadRecentInput) window.cls+=e.value;
    }).observe({type:'layout-shift',buffered:true});
  });
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  for(const width of [1440,1024,390,1920,1536,1366,1280,1120,768,440,360,320]){
    const height=width>=768?900:width>=390?844:width>=360?640:568;
    await page.setViewport({width,height});
    await page.goto(BASE,{waitUntil:'networkidle2'});
    await page.evaluate(async()=>{
      await document.fonts.ready;
      for(const e of document.querySelectorAll('main section, footer')){
        e.scrollIntoView({behavior:'instant'});
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
      }
      scrollTo({top:0,behavior:'instant'});
      await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode().catch(()=>{})));
      await document.fonts.ready;
    });
    await new Promise(done=>setTimeout(done,350));
    const data=await page.evaluate(()=>{
      const editorial='.hero__intro,.hero__supporting,.pitch,.pain__lede,.pain__card p,.pain__list p,.gap__lead,'+
        '.intro-stack p,.stage__body>p,.core__lead,.journey__desc,.services__intro p,.svc__desc,.diff__lead,'+
        '.diff__row p,.case__dl dd,.case__out,.lead,.ind__slide p,.step p,.cta__lead,.cta__list p,.finale__desc';
      const sections=[...document.querySelectorAll('main section,footer')];
      const rows=[];
      const name=e=>e.classList[0]||e.localName;
      for(const e of document.querySelectorAll('body *:not(script,style,svg,option)')){
        if(![...e.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()) && !e.matches('input,select'))continue;
        const css=getComputedStyle(e),r=e.getBoundingClientRect();
        const range=document.createRange();range.selectNodeContents(e);
        const lines=[...range.getClientRects()].filter(x=>x.width>0);
        const root=e.closest('section,footer,header');
        rows.push({body:e.matches(editorial),collapsed:!!e.closest('.journey__card:not(.is-active)'),section:root?name(root):'ui',key:name(e.parentElement)+'/'+name(e),family:css.fontFamily.split(',')[0],size:parseFloat(css.fontSize),weight:css.fontWeight,line:css.lineHeight,spacing:css.letterSpacing,max:css.maxWidth,width:Math.round(r.width),lines:new Set(lines.map(x=>Math.round(x.top))).size,overflow:e.clientWidth>2&&e.scrollWidth>e.clientWidth+1,clip:e.clientHeight>2&&e.scrollHeight>e.clientHeight+1&&css.overflowY==='hidden',text:e.textContent.trim().replace(/\s+/g,' ').slice(0,92)});
      }
      return {rows,cls:window.cls,overflow:document.documentElement.scrollWidth-innerWidth,sections:sections.map(e=>({name:name(e),y:Math.floor(e.getBoundingClientRect().top),height:Math.ceil(e.getBoundingClientRect().height)}))};
    });
    fs.writeFileSync(path.join(dir,width+'.json'),JSON.stringify(data,null,2));
    console.log(width,data.cls,data.overflow,data.rows.find(r=>r.key.endsWith('/lead'))?.lines);
    if(phase==='after'){
      const compact=width>=1024 && (height<900 || (width<=1365 && height<=1088));
      const copy=data.rows.filter(r=>r.body);
      assert(copy.length>=60 && data.sections.length===17);
      assert.equal(data.overflow,0);
      assert(data.cls<0.001);
      const lead=copy.find(r=>r.key.endsWith('/lead'));
      if(width>=1024) assert.equal(lead.lines,1);
      for(const r of copy){
        const service=compact && r.section==='services';
        const size=service ? (r.key.endsWith('/svc__desc') ? (height<=880?14:15) : 16) : width>=768?18:16;
        const lh=service ? (size===14?1.45:1.5) : 1.6;
        assert(r.family.includes('Open Sans') && r.weight==='400' && r.spacing==='normal' &&
          r.size===size && Math.abs(parseFloat(r.line)-size*lh)<0.02 &&
          (r.collapsed || (!r.clip && !r.overflow)),width+' '+JSON.stringify(r));
      }
    }
    if([1440,1024,390].includes(width)){
      const shot=(name,options)=>page.screenshot({path:path.join(dir,width+'-'+name+'.png'),...options});
      await shot('full',{fullPage:true});
      for(const s of data.sections) await shot(s.name,{clip:{x:0,y:s.y,width,height:s.height}});
    }
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
