// Section 07, the service explorer: fit under the sticky nav, card and selector layout,
// contrast, and that everything is in the HTML as served.
import { BASE, CHROME } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox','--hide-scrollbars']});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const lum=c=>{const [r,g,bl]=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*r+0.7152*g+0.0722*bl};
const cr=(a,c)=>{const x=lum(a),y=lum(c);return ((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05))};
const parse=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const R=[];const ok=(c,m,d)=>R.push((c?'PASS ':'FAIL ')+m+(d!==undefined?'  ['+(typeof d==='string'?d:JSON.stringify(d))+']':''));

// ---- served HTML (no script has run): all content is there, one link (the button to the form)
{
  const html=await (await fetch(BASE)).text();
  const sec=html.slice(html.indexOf('id="services"'),html.indexOf('id="differentiation"'));
  const n=re=>(sec.match(re)||[]).length;
  ok(n(/<li class="svc">/g)===15&&n(/<li>/g)===87&&n(/<h4>/g)===15&&n(/class="svc__desc"/g)===15,'served HTML holds 15 service cards, their descriptions and 87 capabilities',[n(/<li class="svc">/g),n(/<li>/g),n(/class="svc__desc"/g)]);
  ok(n(/<a /g)===1&&/<a class="btn btn--primary" href="#blueprint">Get your UAE Growth Blueprint<\/a>/.test(sec),'the one link is the button to the form');
}

// [width, window height, must fit under the nav]
const sizes=[[1920,950,1],[1920,1080,1],[1536,745,1],[1536,864,1],[1440,780,1],[1440,900,1],[1366,650,1],[1366,768,1],[1280,720,1],[1024,768,0],[768,1024,0],[390,844,0],[320,700,0]];
for(const [W,H,fit] of sizes){
  const p=await b.newPage();await p.setViewport({width:W,height:H});await p.goto(BASE,{waitUntil:'networkidle0'});
  await p.addStyleTag({content:'html{scroll-behavior:auto !important} #services *{transition:none !important}'});
  await p.evaluate('document.fonts.ready');
  const seen=[];
  for(const tab of ['grow','design','build']){
    await p.evaluate(t=>document.getElementById('tab-'+t).click(),tab);await sleep(60);
    seen.push(await p.evaluate(t=>{
      const R=e=>e.getBoundingClientRect(),q=s=>document.querySelector(s);
      const sec=R(q('#services')),nav=R(q('.nav')).height,btns=[...document.querySelectorAll('.tab-btn')].map(R);
      const cards=[...document.querySelectorAll('#panel-'+t+' .svc')];
      const clipped=[...q('#services').querySelectorAll('h2,h3:not(.visually-hidden),h4,p,li,.tab-btn__name,.tab-btn__sub,.btn')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden'&&(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')).map(e=>e.tagName+':'+e.textContent.slice(0,30));
      const spill=cards.filter(c=>c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1).length;
      return {sec:Math.round(sec.height),avail:Math.round(innerHeight-nav),cta:Math.round(R(q('.services__cta .btn')).bottom-sec.top),
        btnW:[...new Set(btns.map(r=>Math.round(r.width)))],btnTop:[...new Set(btns.map(r=>Math.round(r.top)))].length,btnH:[...new Set(btns.map(r=>Math.round(r.height)))],
        cols:new Set(cards.map(c=>Math.round(R(c).left))).size,wrap:Math.round(R(q('#services .wrap')).width),
        clipped,spill,scroller:[...q('#services').querySelectorAll('*')].filter(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY+getComputedStyle(e).overflowX)).length,
        over:document.documentElement.scrollWidth-document.documentElement.clientWidth};
    },tab));
  }
  const d=seen[0];
  if(fit) ok(seen.every(x=>x.sec<=x.avail),`@${W}x${H} the whole section fits under the nav (${d.sec}px in ${d.avail}px)`,seen.map(x=>x.sec));
  else console.log(`INFO @${W}x${H} natural scrolling: section ${seen.map(x=>x.sec).join(' / ')}px, window under the nav ${d.avail}px`);
  if(W>=768) ok(new Set(seen.map(x=>x.sec)).size===1&&new Set(seen.map(x=>x.cta)).size===1,`@${W}x${H} one section height and one button position in all three categories`,seen.map(x=>[x.sec,x.cta]));
  ok(d.btnW.length===1&&d.btnTop===1&&d.btnH.length===1,`@${W}x${H} three selectors in one row, equal width and height`,[d.btnW,d.btnH]);
  ok(d.cols===(W>=960?2:1),`@${W}x${H} ${W>=960?'two':'one'} column(s) of cards`,d.cols);
  ok(seen.every(x=>x.clipped.length===0&&x.spill===0&&x.scroller===0&&x.over<=0),`@${W}x${H} nothing clipped or spilling, no inner scrollbar, no horizontal overflow`,seen.map(x=>[x.clipped,x.spill,x.scroller,x.over]));
  ok(d.wrap<=1320,`@${W}x${H} container ${d.wrap}px (max 1320)`);
  if(W===1440&&H===900){
    await p.evaluate(()=>document.getElementById('tab-grow').click());
    const c=await p.evaluate(()=>{const g=(s,k='color')=>getComputedStyle(document.querySelector(s))[k];return {
      rows:[['service title',g('.svc h4'),g('.svc','backgroundColor')],['description',g('.svc__desc'),g('.svc','backgroundColor')],['capabilities',g('.svc__items li'),g('.svc','backgroundColor')],
        ['active name',g('#tab-grow .tab-btn__name'),g('#tab-grow','backgroundColor')],['active subtitle',g('#tab-grow .tab-btn__sub'),g('#tab-grow','backgroundColor')],
        ['inactive name',g('#tab-design .tab-btn__name'),g('#tab-design','backgroundColor')],['inactive subtitle',g('#tab-design .tab-btn__sub'),g('#tab-design','backgroundColor')]],
      icon:[g('.svc-icon','stroke'),g('.svc .svc__icon','backgroundColor')],
      box:[g('.svc .svc__icon','width'),g('.svc .svc__icon','borderTopLeftRadius'),g('.svc','borderTopLeftRadius'),g('.svc','boxShadow'),g('.svc','backgroundImage')]};});
    for(const [n,f,bg] of c.rows){const v=cr(parse(f),parse(bg));ok(v>=4.5,`contrast ${n} ${f} on ${bg} = ${v.toFixed(2)}:1 (AA 4.5)`);}
    const iv=cr(parse(c.icon[0]),parse(c.icon[1]));ok(iv>=3,`contrast icon outline on its box = ${iv.toFixed(2)}:1 (3:1)`);
    ok(c.box.join()==='52px,10px,10px,none,none','icon box 52px with 10px corners, cards 10px, no shadow, no gradient',c.box);
  }
  await p.close();
}
await b.close();console.log(R.join('\n'));const f=R.filter(x=>x.startsWith('FAIL')).length;console.log(`${R.length-f} pass, ${f} fail`);
