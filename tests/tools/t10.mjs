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
  const caps=n(/<li>|<li class="svc__extra">/g);
  ok(n(/<li class="svc">/g)===15&&caps===87&&n(/<h4 id="svc-/g)===15&&n(/class="svc__desc"/g)===15,'served HTML holds 15 service cards, their descriptions and all 87 capabilities',[n(/<li class="svc">/g),caps,n(/class="svc__desc"/g)]);
  ok(n(/class="svc__more" aria-expanded="false"/g)===15,'15 buttons for the further capabilities, all closed');
  ok(n(/<a /g)===2&&sec.includes('<a href="/services/growth-strategy/">UAE growth strategy</a>')&&/<a class="btn btn--primary" href="#blueprint">Get your UAE Growth Blueprint<\/a>/.test(sec),'only Growth strategy and the Blueprint action are linked');
}

// [width, window height, must fit under the nav]
const sizes=[[1024,721,1],[1024,900,1],[1280,780,1],[1920,950,1],[1920,1080,1],[1920,870,1],[1440,865,1],[1280,865,1],[1440,881,1],[1280,881,1],[1536,737,1],[1366,721,1],[1280,721,1],[1536,745,1],[1536,864,1],[1440,780,1],[1440,900,1],[1366,650,0],[1366,768,1],[1280,800,1],[1280,720,0],[1024,768,0],[768,1024,0],[390,844,0],[320,700,0]];
for(const [W,H,fit] of sizes){
  const p=await b.newPage();await p.setViewport({width:W,height:H});await p.goto(BASE,{waitUntil:'networkidle0'});
  await p.addStyleTag({content:'html{scroll-behavior:auto !important} #services *{transition:none !important}'});
  await p.evaluate('document.fonts.ready');
  await p.mouse.move(1,1);
  const seen=[];
  for(const tab of ['grow','design','build']){
    await p.evaluate(t=>document.getElementById('tab-'+t).click(),tab);await sleep(60);
    seen.push(await p.evaluate(t=>{
      const R=e=>e.getBoundingClientRect(),q=s=>document.querySelector(s);
      const sec=R(q('#services')),nav=R(q('.nav')).height,btns=[...document.querySelectorAll('.tab-btn')].map(R);
      const cards=[...document.querySelectorAll('#panel-'+t+' .svc')];
      const clipped=[...q('#services').querySelectorAll('h2,h3:not(.visually-hidden),h4,p,li,.tab-btn__name,.tab-btn__sub,.btn,.svc__more')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden'&&(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')).map(e=>e.tagName+':'+e.textContent.slice(0,30));
      const spill=cards.filter(c=>c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1).length;
      return {onTop:cards.every(c=>R(c.querySelector('.svc__icon')).bottom<=R(c.querySelector('h4')).top),sec:Math.round(sec.height),avail:Math.round(innerHeight-nav),cta:Math.round(R(q('.services__cta .btn')).bottom-sec.top),
        btnW:[...new Set(btns.map(r=>Math.round(r.width)))],btnTop:[...new Set(btns.map(r=>Math.round(r.top)))].length,btnH:[...new Set(btns.map(r=>Math.round(r.height)))],
        cols:new Set(cards.map(c=>Math.round(R(c).left))).size,wrap:Math.round(R(q('#services .wrap')).width-parseFloat(getComputedStyle(q('#services .wrap')).paddingLeft)*2),
        cardH:[...new Set(cards.map(c=>Math.round(R(c).height)))],
        caps:cards.map(c=>{const li=[...c.querySelectorAll('.svc__items li:not(.svc__toggle)')],shown=li.filter(l=>l.offsetParent).length,b=c.querySelector('.svc__more');return shown===3&&b.textContent===(li.length-3)+' '+(li.length-3===1?'capability':'capabilities')&&b.offsetParent!==null}).every(Boolean),
        margin:(()=>{const els=[...q('#services').querySelectorAll('h2,.services__intro p,.tabs-nav,.services__cta .btn'),...cards].filter(e=>e.offsetParent).map(R),r1=v=>Math.round(v*10)/10;
          return [r1(Math.min(...els.map(r=>r.left))),r1(Math.min(...els.map(r=>document.documentElement.clientWidth-r.right)))]})(),
        clipped,spill,scroller:[...q('#services').querySelectorAll('*')].filter(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY+getComputedStyle(e).overflowX)).length,
        over:document.documentElement.scrollWidth-document.documentElement.clientWidth};
    },tab));
  }
  const d=seen[0];
  // the button must be fully in view; in the two tightest windows a few px of the padding under it may fall below
  if(fit) ok(seen.every(x=>x.cta<=x.avail&&x.sec<=x.avail+6),`@${W}x${H} fits under the nav down to the button (button ends at ${d.cta}px, section ${d.sec}px, window ${d.avail}px)`,seen.map(x=>[x.cta,x.sec]));
  if(W>=1280&&H>=721&&H<=760) ok(seen.every(x=>x.avail-x.cta>=8),`@${W}x${H} at least 8px of window under the button`,seen.map(x=>x.avail-x.cta));
  else console.log(`INFO @${W}x${H} natural scrolling: section ${seen.map(x=>x.sec).join(' / ')}px, window under the nav ${d.avail}px`);
  if(W>=768) ok(new Set(seen.map(x=>x.sec)).size===1&&new Set(seen.map(x=>x.cta)).size===1,`@${W}x${H} one section height and one button position in all three categories`,seen.map(x=>[x.sec,x.cta]));
  ok(d.btnW.length===1&&d.btnTop===1&&d.btnH.length===1,`@${W}x${H} three selectors in one row, equal width and height`,[d.btnW,d.btnH]);
  const cols=W>=1024?3:W>=768?2:1;
  ok(d.cols===cols,`@${W}x${H} ${cols} column(s) of cards`,d.cols);
  ok(seen.every(x=>x.onTop),`@${W}x${H} the icon sits above the title on every card`);
  ok(seen.every(x=>x.caps),`@${W}x${H} every card shows three capabilities and a button naming the rest`);
  if(W>=768) ok(new Set(seen.flatMap(x=>x.cardH)).size===1,`@${W}x${H} one card height in all three categories (${d.cardH}px)`,seen.map(x=>x.cardH));
  ok(seen.every(x=>x.clipped.length===0&&x.spill===0&&x.scroller===0&&x.over<=0),`@${W}x${H} nothing clipped or spilling, no inner scrollbar, no horizontal overflow`,seen.map(x=>[x.clipped,x.spill,x.scroller,x.over]));
  ok(seen.every(x=>x.margin[0]>=19.9&&x.margin[1]>=19.9),`@${W}x${H} side margins ${d.margin[0]}px and ${d.margin[1]}px (20px or more) in all three categories`,seen.map(x=>x.margin));
  // the grey description, at one window of each of the four widths
  if((W===390&&H===844)||(W===768&&H===1024)||(W===1024&&H===768)||(W===1440&&H===900)){
    const g=await p.evaluate(()=>{const e=document.querySelector('.services__intro p');let n=e,bg='rgb(255, 255, 255)';while(n){const c=getComputedStyle(n).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'){bg=c;break}n=n.parentElement}return [getComputedStyle(e).color,bg]});
    const v=cr(parse(g[0]),parse(g[1]));ok(v>=4.5&&!g[0].startsWith('rgba'),`@${W} contrast grey description ${g[0]} on ${g[1]} = ${v.toFixed(2)}:1 (AA 4.5)`);
  }
  ok(d.wrap<=1320,`@${W}x${H} container ${d.wrap}px (max 1320)`);
  {
    const h=await p.evaluate(()=>{const R=s=>document.querySelector(s).getBoundingClientRect(),a=R('#services h2'),t=R('.services__intro p'),n=R('#services .tabs-nav'),cs=getComputedStyle(document.querySelector('.services__intro p'));
      return {g1:Math.round(t.top-a.bottom),g2:Math.round(n.top-t.bottom),font:cs.fontSize,color:cs.color,lines:Math.round(t.height/parseFloat(cs.lineHeight)),left:[a.left,t.left,n.left].map(Math.round)}});
    // gap above the selectors: 24, 20 under 780px high, 14 or 12 (under 1366 wide) from 721 to 760
    const gap=W===1024&&H===900?20:W<1024||H>779?24:H>=721&&H<=760?(W<1366?12:14):20;
    // Match the approved responsive editorial scale and compact Services exception.
    const compact = W>=1024 && ((W<=1365 && H<=1088) || H<900);
    const expected = W>=768 && !compact ? '18px' : '16px';
    ok(new Set(h.left).size===1&&h.g1>=8&&h.g1<=12&&h.g2===gap&&h.font===expected&&h.color!=='rgb(20, 33, 61)'&&(W<1024||h.lines===1),`@${W}x${H} description under the heading, flush left, ${h.g1}px below it, ${h.g2}px above the selectors, ${expected} grey, ${h.lines} line(s)`,h);
  }
  if(W===1440&&H===900){
    await p.evaluate(()=>document.getElementById('tab-grow').click());
    const c=await p.evaluate(()=>{const g=(s,k='color')=>getComputedStyle(document.querySelector(s))[k];return {
      rows:[['service title',g('.svc h4'),g('.svc','backgroundColor')],['description',g('.svc__desc'),g('.svc','backgroundColor')],['capabilities',g('.svc__items li'),g('.svc','backgroundColor')],
        ['active name',g('#tab-grow .tab-btn__name'),g('#tab-grow','backgroundColor')],['active subtitle',g('#tab-grow .tab-btn__sub'),g('#tab-grow','backgroundColor')],
        ['inactive name',g('#tab-design .tab-btn__name'),g('#tab-design','backgroundColor')],['inactive subtitle',g('#tab-design .tab-btn__sub'),g('#tab-design','backgroundColor')]],
      icon:[g('#services .svc-icon','stroke'),g('.svc .svc__icon','backgroundColor')],
      box:[g('.svc .svc__icon','width'),g('.svc .svc__icon','borderTopLeftRadius'),g('.svc','borderTopLeftRadius'),g('.svc','boxShadow'),g('.svc','backgroundImage')],
      type:[g('.svc h4','fontSize'),g('.svc__desc','fontSize'),g('.svc__items li','fontSize'),g('.svc','paddingTop'),g('.svc','paddingLeft'),g('.svc-list','rowGap')]};});
    for(const [n,f,bg] of c.rows){const v=cr(parse(f),parse(bg));ok(v>=4.5,`contrast ${n} ${f} on ${bg} = ${v.toFixed(2)}:1 (AA 4.5)`);}
    const iv=cr(parse(c.icon[0]),parse(c.icon[1]));ok(iv>=3,`contrast icon outline on its box = ${iv.toFixed(2)}:1 (3:1)`);
    ok(c.box.join()==='56px,10px,10px,none,none','icon box 56px with 10px corners, cards 10px, no shadow, no gradient',c.box);
    ok(c.type.join()==='18px,18px,13px,22px,24px,16px','tall window: titles 18px, text 18px, tags 13px, padding 22 and 24px, gap 16px',c.type);
  }
  // ---- "+X capabilities"
  if(W>=1024||W===390){
    await p.evaluate(()=>document.getElementById('tab-grow').click());
    const st=()=>p.evaluate(()=>{const c=[...document.querySelectorAll('#panel-grow .svc')];return {h:c.map(x=>Math.round(x.getBoundingClientRect().height)),exp:c[1].querySelector('.svc__more').getAttribute('aria-expanded'),label:c[1].querySelector('.svc__more').textContent,shown:[...c[1].querySelectorAll('.svc__items li:not(.svc__toggle)')].filter(l=>l.offsetParent).length,sec:Math.round(document.getElementById('services').getBoundingClientRect().height),over:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
    const press=()=>p.evaluate(()=>document.querySelector('#panel-grow .svc:nth-child(2) .svc__more').click());
    const a=await st();await press();const o=await st();await press();const z=await st();
    ok(a.exp==='false'&&a.shown===3&&o.exp==='true'&&o.shown===8&&o.sec>a.sec&&o.over<=0&&z.exp==='false'&&o.label==='Show fewer'&&/^5 capabilities$/.test(a.label)&&JSON.stringify(z)===JSON.stringify(a),`@${W}x${H} the button shows all 8 capabilities and reads "Show fewer", the section grows, and closing restores it`,{a:a.sec,o:o.sec});
    if(cols===3) ok(o.h[0]===o.h[1]&&o.h[1]===o.h[2]&&o.h[1]>a.h[1]&&o.h[3]===o.h[4]&&o.h[4]===o.h[5]&&o.h[3]<=a.h[3],`@${W}x${H} only the opened card's row grows, cards in it stay level`,o.h);
    await press();await p.evaluate(()=>document.getElementById('tab-design').click());await p.evaluate(()=>document.getElementById('tab-grow').click());
    const back=await st();ok(back.exp==='false'&&back.label===a.label,`@${W}x${H} leaving a category closes its opened card and restores its label`);
  }
  await p.close();
}
// ---- without scripting everything is listed and there are no buttons
{
  const p=await b.newPage();await p.setJavaScriptEnabled(false);await p.setViewport({width:1440,height:900});await p.goto(BASE,{waitUntil:'networkidle0'});
  const d=await p.evaluate(()=>{const c=[...document.querySelectorAll('#panel-grow .svc')];return {shown:c.reduce((n,x)=>n+[...x.querySelectorAll('.svc__items li:not(.svc__toggle)')].filter(l=>l.offsetParent).length,0),all:c.reduce((n,x)=>n+x.querySelectorAll('.svc__items li:not(.svc__toggle)').length,0),buttons:[...document.querySelectorAll('.svc__more')].filter(e=>e.offsetParent).length}});
  ok(d.shown===d.all&&d.all===40&&d.buttons===0,'no scripting: all 40 Grow capabilities listed, no buttons',d);
  await p.close();
}
await b.close();console.log(R.join('\n'));const f=R.filter(x=>x.startsWith('FAIL')).length;console.log(`${R.length-f} pass, ${f} fail`);
if (f) process.exitCode=1;
