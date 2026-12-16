import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const lum=c=>{const [r,g,bl]=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*r+0.7152*g+0.0722*bl};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return ((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05))};
const parse=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const R=[];const ok=(c,m,d)=>R.push((c?'PASS ':'FAIL ')+m+(d!==undefined?'  ['+(typeof d==='string'?d:JSON.stringify(d))+']':''));
for(const W of [1440,1024,768,767,390,320]){
  const p=await b.newPage();await p.setViewport({width:W,height:1000});await p.goto(BASE,{waitUntil:'networkidle0'});await p.evaluate('document.fonts.ready');
  const d=await p.evaluate(()=>{
    const m=matchMedia('(min-width: 48rem) and (hover: hover)').matches?document.querySelector('.tabs-card'):document.getElementById('svc-menu'),cs=getComputedStyle(m),r=m.getBoundingClientRect(),W=document.documentElement.clientWidth;
    const tr=document.querySelector('.tabs-nav').getBoundingClientRect(),tb=document.getElementById('tab-grow').getBoundingClientRect();
    const pl=document.querySelector('#panel-grow .pillar').getBoundingClientRect(),svc=document.querySelector('#panel-grow .svc-list').getBoundingClientRect();
    const px=cs.getPropertyValue('--radius-panel');
    const out={bg:cs.backgroundColor,bw:cs.borderTopWidth,bc:cs.borderTopColor,rad:cs.borderTopLeftRadius,sh:cs.boxShadow,bi:cs.backgroundImage,fl:cs.filter,bf:cs.backdropFilter,
      left:r.left,right:W-r.right,tabL:tb.left-r.left,tabT:tb.top-r.top,textL:pl.left-r.left,listR:r.right-svc.right,bottom:r.bottom-svc.bottom,bw3:getComputedStyle(document.getElementById('tab-grow')).borderBottomWidth,sw:document.documentElement.scrollWidth,W,
      muted:getComputedStyle(document.querySelector('.svc__items')).color,fg:getComputedStyle(document.querySelector('.svc__desc')).color,tabMuted:getComputedStyle(document.getElementById('tab-design')).color,tabAct:getComputedStyle(document.getElementById('tab-grow')).color,h4:getComputedStyle(document.querySelector('.svc h4')).color,pill:getComputedStyle(document.querySelector('.pillar p')).color,amber:getComputedStyle(document.getElementById('tab-grow')).borderBottomColor};
    const below=[];return out;});
  const bg=parse(d.bg);
  const exp=W>=768?'24px':'16px';
  ok(d.bg==='rgb(245, 245, 245)'&&d.rad===exp&&d.bw==='1px'&&d.sh==='none'&&d.bi==='none'&&d.fl==='none'&&d.bf==='none',`@${W} flat paper surface, ${exp} radius, 1px border, no shadow/gradient/filter`,{bg:d.bg,rad:d.rad,bc:d.bc});
  ok(d.left>=19.9&&d.right>=19.9&&d.sw<=d.W,`@${W} side margin ${Math.round(d.left)}px and ${Math.round(d.right)}px (corners visible), no horizontal overflow`,[d.sw,d.W]);
  ok(d.bw3==='3px'&&d.tabL>=16&&d.tabT>=16&&d.textL>=16&&d.listR>=16&&d.bottom>=20,`@${W} inner padding: tab row ${Math.round(d.tabL)}px from the left edge and ${Math.round(d.tabT)}px from the top, text ${Math.round(d.textL)}px left, list ${Math.round(d.listR)}px right, ${Math.round(d.bottom)}px below content`);
  if(W===1440||W===390){
    const rows=[['panel text (navy)',d.fg],['service titles (navy)',d.h4],['tagline (muted)',d.pill],['small sub-items (muted)',d.muted],['active tab (navy)',d.tabAct],['inactive tab (muted)',d.tabMuted]];
    for(const [n,c] of rows){const v=cr(parse(c),bg);ok(v>=4.5,`@${W} contrast ${n} ${c} on paper = ${v.toFixed(2)}:1 (AA 4.5)`);}
    const a=cr(parse(d.amber),bg),aw=cr(parse(d.amber),[255,255,255]),an=cr(parse(d.amber),parse(d.tabAct));
    console.log(`INFO @${W} amber underline vs paper ${a.toFixed(2)}:1 (vs white ${aw.toFixed(2)}:1); border vs paper ${cr([ 20+(245-20)*0.86,33+(245-33)*0.86,61+(245-61)*0.86],bg).toFixed(2)}:1`);
  }
  // constant below-section position, every tab
  const ys=[];for(const t of ['grow','design','build']){await p.evaluate(t=>document.getElementById('tab-'+t).click(),t);await sleep(300);ys.push(await p.evaluate(()=>Math.round(document.getElementById('differentiation').getBoundingClientRect().top+scrollY)+'/'+document.documentElement.scrollHeight));}
  if(W>=768)ok(new Set(ys).size===1,`@${W} content below section 07 does not move between tabs`,ys.join(' '));else console.log(`INFO @${W} (phone) page height follows the card: ${ys.join(' ')}`);
  await p.close();
}
await b.close();console.log(R.join('\n'));const f=R.filter(x=>x.startsWith('FAIL')).length;console.log(`${R.length-f} pass, ${f} fail`);
