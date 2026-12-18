import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const R=[];const ok=(n,c,x)=>R.push((c?'PASS ':'FAIL ')+n+(x?'  ['+x+']':''));
const b=await puppeteer.launch({executablePath:EDGE,headless:'new',args:['--no-sandbox']});
const URL=BASE;
// ---- network: nothing but local files + Google Fonts
{
  const p=await b.newPage();const hosts=new Set();p.on('request',r=>{try{hosts.add(new URL(r.url()).host)}catch(e){}});
  await p.setViewport({width:1440,height:900});await p.goto(URL,{waitUntil:'networkidle0'});
  ok('network: only localhost and Google Fonts are contacted (no icon CDN, no icon font)',[...hosts].every(h=>/^127\.0\.0\.1|fonts\.(googleapis|gstatic)\.com$/.test(h)),[...hosts].join(', '));
  const info=await p.evaluate(()=>{
    const syms=[...document.querySelectorAll('svg.sprite symbol')].map(s=>s.id);
    const uses=[...document.querySelectorAll('svg.icon use')].map(u=>u.getAttribute('href').slice(1));
    const svgs=[...document.querySelectorAll('svg.icon')];
    return {syms,uses,unresolved:uses.filter(u=>!syms.includes(u)),unused:syms.filter(s=>!uses.includes(s)),
      notHidden:svgs.filter(s=>s.getAttribute('aria-hidden')!=='true'||s.getAttribute('focusable')!=='false').length,total:svgs.length,
      extHref:[...document.querySelectorAll('use')].filter(u=>!u.getAttribute('href').startsWith('#')).length,
      sizes:svgs.map(s=>{const c=getComputedStyle(s);return parseInt(c.width)+'x'+parseInt(c.height)}),
      colors:[...new Set(svgs.filter(s=>!s.classList.contains('pain__icon')).map(s=>getComputedStyle(s).fill))],
      painFill:[...new Set(svgs.filter(s=>s.classList.contains('pain__icon')).map(s=>getComputedStyle(s).fill))],
      painTr:[...new Set(svgs.filter(s=>s.classList.contains('pain__icon')).map(s=>getComputedStyle(s).transitionProperty+'/'+getComputedStyle(s).animationName))],
      strokes:[...new Set(svgs.map(s=>getComputedStyle(s).stroke))],
      anim:svgs.filter(s=>!s.classList.contains('pain__icon')).filter(s=>getComputedStyle(s).transitionDuration!=='0s'||getComputedStyle(s).animationName!=='none').length,
      bg:svgs.filter(s=>getComputedStyle(s).backgroundColor!=='rgba(0, 0, 0, 0)'||getComputedStyle(s).borderStyle!=='none').length};
  });
  ok('sprite: every <use> resolves to a symbol',info.unresolved.length===0,'unresolved: '+info.unresolved.join(','));
  ok('sprite: contains only icons the page uses (no unused symbols)',info.unused.length===0,'unused: '+info.unused.join(','));
  ok('sprite: 37 symbols, 51 icon placements (was 30 and 32; the six ledger icons add target, chart-line-up, clock, share-network as symbols and six uses, funnel and browser reused; section 04 adds arrow-up-right, arrow-right, arrow-down as symbols and seven uses: one link arrow, five row arrows, one down arrow; section 06 adds six uses of arrow-up-right, one on each stage card)',info.syms.length===37&&info.total===51,info.syms.length+' symbols, '+info.total+' icons');
  ok('icons: all use same-document href (no external file, no request)',info.extHref===0);
  ok('icons: every icon is aria-hidden and not focusable',info.notHidden===0,info.notHidden+' not hidden');
  const exp={s24:info.sizes.filter(s=>s==='24x24').length,s20:info.sizes.filter(s=>s==='20x20').length};
  ok('icons: 34 at 24px (15 services, 3 reasons, WhatsApp, 4 section 03 cards, 6 ledger, 5 section 04 row arrows) and 17 at 20px (7 industries, 2 phone links, section 04 link arrow and down arrow, 6 section 06 card arrows)',exp.s24===34&&exp.s20===17,JSON.stringify(exp)+' other: '+info.sizes.filter(s=>s!=='24x24'&&s!=='20x20').join(','));
  ok('icons: no container, no background, no border, no transition or animation (the four section 03 card icons are checked on their own below)',info.bg===0&&info.anim===0);
  ok('icons: the four section 03 card icons transition transform only (hover move, fine pointer), no animation, fill --amber-text',info.painTr.length===1&&/^transform\/none$/.test(info.painTr[0])&&info.painFill.length===1&&info.painFill[0]==='rgb(159, 99, 2)',info.painTr.join(' | ')+' ; '+info.painFill.join(' | '));
  ok('icons: fill is a navy or white (never amber)',info.colors.every(c=>c==='rgb(20, 33, 61)'||c==='rgb(255, 255, 255)'),info.colors.join(' | '));
  ok('icons: no stroke attribute (single outline weight comes from the drawing)',info.strokes.every(s=>s==='none'),info.strokes.join(','));
  // sprite file vs inline copy
  const file=fs.readFileSync(SITE_DIR+'/assets/icons/sprite.svg','utf8');
  const fileSyms=[...file.matchAll(/<symbol id="([^"]+)"[^>]*>(.*?)<\/symbol>/gs)].map(m=>m[1]+'|'+[...m[2].matchAll(/ d="([^"]+)"/g)].map(x=>x[1]).join(';'));
  const inl=await p.evaluate(()=>[...document.querySelectorAll('svg.sprite symbol')].map(s=>s.id+'|'+[...s.querySelectorAll('path')].map(x=>x.getAttribute('d')).join(';')));
  ok('sprite: inline copy in index.html matches assets/icons/sprite.svg (ids and every path)',JSON.stringify(fileSyms.sort())===JSON.stringify(inl.sort())&&fileSyms.length===37,fileSyms.length+' vs '+inl.length);
  ok('licence: assets/icons/LICENSE present and MIT',/MIT License/.test(fs.readFileSync(SITE_DIR+'/assets/icons/LICENSE','utf8')));
  // contrast: icon colour vs the nearest opaque background
  const con=await p.evaluate(()=>{
    const P=c=>{const m=c.match(/rgba?\(([^)]+)\)/);const a=m[1].split(/[ ,\/]+/).map(Number);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1}};
    const L=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)};
    const bg=el=>{for(let e=el;e;e=e.parentElement){const c=P(getComputedStyle(e).backgroundColor);if(c.a>0.99)return c}return {r:255,g:255,b:255}};
    const out={};document.querySelectorAll('svg.icon').forEach(s=>{const f=P(getComputedStyle(s).fill),b=bg(s);const l1=Math.max(L(f),L(b)),l2=Math.min(L(f),L(b));const r=((l1+.05)/(l2+.05)).toFixed(2);const k=(s.closest('.svc')?'service':s.closest('.why__list')?'reason':s.closest('.ind__table')?'industry':s.closest('.nav')?'nav phone':s.closest('.wa')?'WhatsApp':s.closest('.pain__card')?'section 03 card':s.closest('.pain__list')?'section 03 ledger':'final-form phone')+' '+getComputedStyle(s).fill+' on '+getComputedStyle({}.x||document.body).backgroundColor.slice(0,0)+'bg '+[b.r,b.g,b.b];out[k]=r});return out});
  Object.entries(con).forEach(([k,v])=>ok('contrast: '+k+' = '+v+':1 (needs 3:1 for graphics)',parseFloat(v)>=3));
  await p.close();
}
// ---- alignment
{
  const p=await b.newPage();await p.setViewport({width:1440,height:900});await p.goto(URL,{waitUntil:'networkidle0'});
  await p.addStyleTag({content:'html{scroll-behavior:auto !important} *{transition:none !important;animation:none !important}'});
  for(const tab of ['grow','design','build']){
    await p.evaluate(t=>document.getElementById('tab-'+t).click(),tab);
    const r=await p.evaluate(t=>[...document.querySelectorAll('#panel-'+t+' .svc')].map(li=>{const h=li.querySelector('h4'),hr=h.getBoundingClientRect(),d=li.querySelector('.svc__desc').getBoundingClientRect().top,u=li.querySelector('.svc__items').getBoundingClientRect().top,i=h.querySelector('.icon').getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents((h.querySelector(':scope > span')||[...h.childNodes].find(n=>n.nodeType===3)));const f=rg.getClientRects()[0];return {h:hr.top,d,u,dy:(i.top+i.height/2)-(f.top+f.height/2),gap:Math.round((f.left-i.right)*10)/10,tx:Math.round(f.left-li.getBoundingClientRect().left),ix:Math.round(i.left-li.getBoundingClientRect().left)}}),tab);
    ok(`services ${tab} (${r.length}): description and item list start at the title row height in every row`,r.every(x=>Math.abs(x.h-x.d)<2&&Math.abs(x.h-x.u)<2),'');
    ok(`services ${tab}: icon beside the title, centred on its first line (within 1.5px), gap ${[...new Set(r.map(x=>x.gap))].join('/')}px, icon at x ${[...new Set(r.map(x=>x.ix))]}, text at one x ${[...new Set(r.map(x=>x.tx))]}`,r.every(x=>Math.abs(x.dy)<1.5&&x.gap===12&&x.ix===0)&&new Set(r.map(x=>x.tx)).size===1);
  }
  const w=await p.evaluate(()=>[...document.querySelectorAll('.why__list li')].map(li=>{const h=li.querySelector('h3'),i=h.querySelector('.icon').getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents((h.querySelector(':scope > span')||[...h.childNodes].find(n=>n.nodeType===3)));const f=rg.getClientRects()[0],lr=li.getBoundingClientRect();return {h:h.getBoundingClientRect().top,p:li.querySelector('p').getBoundingClientRect().top,dy:(i.top+i.height/2)-(f.top+f.height/2),gap:Math.round((f.left-i.right)*10)/10,ix:Math.round(i.left-h.getBoundingClientRect().left),tx:Math.round(f.left-lr.left)}}));
  ok('reasons: icon left of each title, centred on its first line, 12px gap, icon at the title edge, so the text starts 36px after the title edge',w.every(x=>Math.abs(x.dy)<1.5&&x.gap===12&&x.ix===0),JSON.stringify(w.map(x=>[x.dy.toFixed(2),x.gap,x.ix,x.tx])));
  ok('reasons: the three descriptions start at one height',w.every(x=>Math.abs(x.p-w[0].p)<1)||(await p.evaluate(()=>getComputedStyle(document.querySelector('.why__list')).gridTemplateColumns.split(' ').length===1)),JSON.stringify(w.map(x=>Math.round(x.p))));
  const ind=await p.evaluate(()=>[...document.querySelectorAll('.ind__table tr')].map(tr=>{const i=tr.querySelector('.icon').getBoundingClientRect(),n=tr.querySelector('.ind__name'),nr=document.createRange();nr.selectNodeContents(n.lastChild);const t=nr.getBoundingClientRect();return {dy:Math.round((i.top+i.height/2)-(t.top+t.height/2)),tx:Math.round(t.left),ix:Math.round(i.left)}}));
  ok('industries: icon is vertically centred on the name (within 2px) and names start at one x',ind.every(x=>Math.abs(x.dy)<=2)&&new Set(ind.map(x=>x.tx)).size===1,JSON.stringify(ind[0])+' ...');
  // no-icon case: remove one icon from each pattern and check nothing moves
  const before=await p.evaluate(()=>({svc:[...document.querySelectorAll('#panel-build .svc h4')].map(h=>{const rg=document.createRange();rg.selectNodeContents((h.querySelector(':scope > span')||[...h.childNodes].find(n=>n.nodeType===3)));const f=rg.getClientRects()[0];return Math.round(f.top+scrollY)+'@'+Math.round(f.left)}),why:[...document.querySelectorAll('.why__list h3')].map(h=>{const rg=document.createRange();rg.selectNodeContents((h.querySelector(':scope > span')||[...h.childNodes].find(n=>n.nodeType===3)));const f=rg.getClientRects()[0];return Math.round(f.top+scrollY)+'@'+Math.round(f.left)}),ind:[...document.querySelectorAll('.ind__name')].map(n=>Math.round(n.getBoundingClientRect().left))}));
  await p.evaluate(()=>{document.querySelector('#panel-build .svc:nth-child(2) h4 > .icon').remove();document.querySelector('.why__list li:nth-child(2) h3 > .icon').remove();document.querySelectorAll('.ind__name .icon')[2].remove();});
  await p.evaluate(()=>document.getElementById('tab-build').click());
  const after=await p.evaluate(()=>({svc:[...document.querySelectorAll('#panel-build .svc h4')].map(h=>{const rg=document.createRange();rg.selectNodeContents((h.querySelector(':scope > span')||[...h.childNodes].find(n=>n.nodeType===3)));const f=rg.getClientRects()[0];return Math.round(f.top+scrollY)+'@'+Math.round(f.left)}),why:[...document.querySelectorAll('.why__list h3')].map(h=>{const rg=document.createRange();rg.selectNodeContents((h.querySelector(':scope > span')||[...h.childNodes].find(n=>n.nodeType===3)));const f=rg.getClientRects()[0];return Math.round(f.top+scrollY)+'@'+Math.round(f.left)}),ind:[...document.querySelectorAll('.ind__name')].map(n=>Math.round(n.getBoundingClientRect().left))}));
  ok('no-icon case: removing a service icon moves no title text (same y and same x)',JSON.stringify(before.svc)===JSON.stringify(after.svc),JSON.stringify(before.svc)+' vs '+JSON.stringify(after.svc));
  ok('no-icon case: removing a reason icon moves no title text (same y and same x)',JSON.stringify(before.why)===JSON.stringify(after.why));
  ok('no-icon case: removing an industry icon keeps every name in the same column',JSON.stringify(before.ind)===JSON.stringify(after.ind));
  await p.close();
}
// ---- overflow
for(const w of [320,360,390,768,1024,1120,1280,1440,1920]){
  const p=await b.newPage();await p.setViewport({width:w,height:900});await p.goto(URL,{waitUntil:'networkidle0'});await p.evaluate("document.fonts.ready");
  for(const tab of ['design','build','grow']) await p.evaluate(t=>document.getElementById('tab-'+t).click(),tab);
  const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;return {sw:document.documentElement.scrollWidth,W,off:[...document.body.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>W+0.5||r.left<-0.5)&&!e.closest('.visually-hidden')&&getComputedStyle(e).position!=='fixed'&&!e.closest('svg.sprite')&&!(e.closest('.trust__marquee')&&getComputedStyle(document.querySelector('.trust__marquee')).overflowX==='hidden')&&!(e.closest('.hero__bg')&&getComputedStyle(document.querySelector('.hero__bg')).overflowX!=='visible')}).map(e=>e.tagName+'.'+(e.className.baseVal??e.className)).slice(0,4)}});
  ok(`overflow @${w}: scroll width ${r.sw}/${r.W}, offenders ${r.off.length}`,r.sw<=r.W&&r.off.length===0,r.off.join(','));
  await p.close();
}
await b.close();
console.log(R.join('\n'));console.log('\nPASS',R.filter(x=>x.startsWith('PASS')).length,'FAIL',R.filter(x=>x.startsWith('FAIL')).length);
