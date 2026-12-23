// Section 08, UAE differentiation: copy as supplied, two-column layout, the six rows,
// the navy panel, icons, contrast, type sizes and the fit under the sticky nav.
import { BASE, CHROME } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox','--hide-scrollbars']});
const lum=c=>{const [r,g,bl]=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*r+0.7152*g+0.0722*bl};
const cr=(a,c)=>{const x=lum(a),y=lum(c);return ((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05))};
const parse=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
const R=[];const ok=(c,m,d)=>R.push((c?'PASS ':'FAIL ')+m+(d!==undefined?'  ['+(typeof d==='string'?d:JSON.stringify(d))+']':''));

const ROWS=[['Heavy competition','Stand out when multiple businesses compete for the same customer.'],
  ['International audiences','Connect with diverse cultures, expectations and buying behaviours.'],
  ['English and Arabic experiences','Make discovery and customer journeys accessible across languages.'],
  ['Mobile-first decisions','Connect Google, websites, social media, calls and WhatsApp.'],
  ['Reputation and trust','Build digital credibility before customers make contact.'],
  ['Fast response expectations','Turn enquiries into opportunities while customer intent is high.']];
const COPY={kicker:'The UAE advantage',h2:'Growth in the UAE requires more than generic global marketing.',
  lead:'A strategy that works in another market cannot always be copied into the UAE. Local market understanding makes the difference.',
  pk:'Global expertise. Local understanding.',pt:'Built around how the UAE discovers, decides and buys.'};

// ---- served HTML
{
  const html=await (await fetch(BASE)).text();
  const at=html.indexOf('id="differentiation"'),sec=html.slice(at,html.indexOf('</section>',at));
  ok(!/Rapid business growth|We build around|generic agency playbook/.test(html),'the seventh factor and the closing block are gone');
  ok(!/eyebrow/i.test(html),'the page never uses the word the leftover checks reject');
  ok(/<ul class="diff__list" role="list">/.test(sec)&&!/<ol/.test(sec),'the factors are an unordered list');
  ok((sec.match(/<span class="diff__num" aria-hidden="true" data-number="0[1-6]"><\/span>/g)||[]).length===6,'six numbers, 01 to 06, hidden from assistive technology');
}

// [width, window height, two columns, must fit under the nav, expected height on a taller window]
const sizes=[[1920,953,1,1,760],[1920,852,1,1,760],[1536,737,1,1,650],[1440,780,1,1,693],[1366,641,1,1,0],[1280,720,1,1,0],[1024,650,1,0,0],[1023,700,0,0,0],[768,1024,0,0,0],[390,844,0,0,0],[320,700,0,0,0]];
for(const [W,H,two,fit,range] of sizes){
  const p=await b.newPage();await p.setViewport({width:W,height:H});await p.goto(BASE,{waitUntil:'networkidle0'});await p.evaluate('document.fonts.ready');
  const d=await p.evaluate(()=>{
    const s=document.getElementById('differentiation'),q=x=>s.querySelector(x),Q=x=>[...s.querySelectorAll(x)],r=e=>e.getBoundingClientRect(),C=e=>getComputedStyle(e),t=e=>e.textContent.replace(/\s+/g,' ').trim();
    const intro=r(q('.diff__intro')),list=r(q('.diff__list'));
    return {copy:{kicker:t(q('.diff__kicker')),h2:t(q('h2')),lead:t(q('.diff__lead')),pk:t(q('.diff__panel-kicker')),pt:t(q('.diff__panel-text'))},
      rows:Q('.diff__row').map(li=>[t(li.querySelector('h3')),t(li.querySelector('p'))]),
      order:[...q('.diff__intro').children].map(e=>e.className),
      sec:Math.round(r(s).height),avail:Math.round(innerHeight-r(document.querySelector('.nav')).height),
      iw:intro.width,lw:list.width,gap:list.left-intro.right,stacked:list.top>=intro.bottom-1,
      lines:Q('.diff__row').map(li=>C(li).borderTopWidth),
      min:Math.min(...Q('p,h2,h3,.diff__num').map(e=>parseFloat(C(e).fontSize))),
      clipped:Q('h2,h3,p,.diff__num').filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>t(e).slice(0,30)),
      scroller:Q('*').filter(e=>/(auto|scroll)/.test(C(e).overflowY+C(e).overflowX)).length,
      over:document.documentElement.scrollWidth-document.documentElement.clientWidth,
      side:Math.min(...Q('.diff__intro,.diff__list').map(e=>Math.min(r(e).left,document.documentElement.clientWidth-r(e).right))),
      icons:Q('svg.svc-icon').map(i=>[i.querySelector('use').getAttribute('href'),i.getAttribute('aria-hidden'),C(i).stroke,C(i).strokeWidth,C(i).fill]),
      box:Q('.diff__icon').map(e=>Math.round(r(e).width)+'/'+C(e).backgroundColor+'/'+C(e).borderTopLeftRadius),
      upper:['.diff__kicker','.diff__panel-kicker'].map(x=>C(q(x)).textTransform+' '+(parseFloat(C(q(x)).letterSpacing)/parseFloat(C(q(x)).fontSize)).toFixed(2)),
      art:[q('.diff__art svg').getAttribute('aria-hidden'),Math.round(r(q('.diff__art')).height),C(q('.diff__sun')).fill+' '+C(q('.diff__sun')).stroke,C(q('.diff__rise')).stroke],
      ink:[['kicker',C(q('.diff__kicker')).color,'rgb(255, 255, 255)',4.5],['heading',C(q('h2')).color,'rgb(255, 255, 255)',3],['lead (grey)',C(q('.diff__lead')).color,'rgb(255, 255, 255)',4.5],
        ['factor name',C(q('.diff__row h3')).color,'rgb(255, 255, 255)',4.5],['factor line (grey)',C(q('.diff__row p')).color,'rgb(255, 255, 255)',4.5],
        ['panel first line (amber)',C(q('.diff__panel-kicker')).color,C(q('.diff__panel')).backgroundColor,4.5],['panel text',C(q('.diff__panel-text')).color,C(q('.diff__panel')).backgroundColor,4.5],
        ['icon outline',C(q('svg.svc-icon')).stroke,C(q('.diff__icon')).backgroundColor,3]],
      num:C(q('.diff__num')).color,
      numbers:Q('.diff__num').map(e=>getComputedStyle(e,'::before').content),
      align:(()=>{const k=['.diff__kicker','h2','.diff__lead','.diff__art svg','.diff__panel'].map(x=>r(q(x))),rows=Q('.diff__row');
        // a row reaches as far as its icon box or its text, whichever is taller
        const ends=li=>['.diff__icon','.diff__text'].map(x=>r(li.querySelector(x))),top=Math.min(...ends(rows[0]).map(x=>x.top)),bot=Math.max(...ends(rows[5]).map(x=>x.bottom));
        return {top:Math.round(top-k[0].top),bottom:Math.round(k[4].bottom-bot),gaps:k.slice(1).map((x,i)=>Math.round(x.top-k[i].bottom)),art:Math.round((k[3].left-k[2].left)*10)/10}})()};
  });
  const tag=`@${W}x${H}`;
  ok(JSON.stringify(d.copy)===JSON.stringify(COPY)&&JSON.stringify(d.rows)===JSON.stringify(ROWS),`${tag} kicker, heading, lead, six factors and panel exactly as supplied`,d.rows.length);
  ok(d.numbers.every((n,i)=>n===JSON.stringify('0'+(i+1))) && d.numbers.length===6,tag+' six rendered decorative numbers',d.numbers);
  ok(JSON.stringify(d.order)===JSON.stringify(['diff__kicker','diff__title','diff__lead','diff__art','diff__panel']),`${tag} left column order`,d.order);
  if(two){const share=d.iw/(d.iw+d.lw);ok(!d.stacked&&d.gap>=47.9&&d.gap<=64.1&&share>0.39&&share<0.41,`${tag} two columns, ${Math.round(share*100)} to ${Math.round((1-share)*100)}, ${Math.round(d.gap)}px gap`);}
  else ok(d.stacked&&Math.abs(d.iw-d.lw)<1,`${tag} stacked: left column above the rows`,[Math.round(d.iw),Math.round(d.lw)]);
  ok(d.lines.join()==='0px,1px,1px,1px,1px,1px',`${tag} a hairline between rows only`,d.lines);
  ok(d.min>=15,`${tag} no text under 15px (smallest ${d.min}px)`);
  ok(d.clipped.length===0&&d.scroller===0&&d.over<=0&&d.side>=19.9,`${tag} nothing clipped, no inner scrollbar, no overflow, side margin ${Math.round(d.side)}px`,[d.clipped,d.scroller,d.over]);
  if(fit) ok(d.sec<=d.avail,`${tag} the whole section fits under the nav (${d.sec}px in ${d.avail}px)`);
  else console.log(`INFO ${tag} section ${d.sec}px, window under the nav ${d.avail}px`);
  if(range) ok(Math.abs(d.sec-range)<=2,`${tag} section uses the window: ${d.sec}px (expected ${range}, never over 760)`);
  if(two){
    ok(Math.abs(d.align.top)<=1&&Math.abs(d.align.bottom)<=1,`${tag} rows start level with the kicker and end level with the panel`,d.align);
    const g=d.align.gaps;ok(Math.max(...g.slice(1))-Math.min(...g.slice(1))<=1&&g[0]>=16&&g[1]>=12,`${tag} heading, lead, drawing and panel evenly spaced (${g.slice(1).join(' / ')}px), ${g[0]}px under the kicker`,g);
  }
  ok(Math.abs(d.align.art)<1,`${tag} drawing starts at the text's left edge`,d.align.art);
  if(W===1440){
    ok(d.icons.length===6&&new Set(d.icons.map(i=>i[0])).size===6&&d.icons.every(i=>i[0].startsWith('#u-')&&i[1]==='true'&&i[2]==='rgb(20, 33, 61)'&&i[3]==='1.8px'&&i[4]==='none'),'six different two-colour icons, hidden, navy 1.8 stroke, no fill');
    ok(new Set(d.box).size===1&&d.box[0]==='52/rgb(245, 245, 245)/10px','icon boxes 52px, light grey, 10px corners',d.box[0]);
    ok(d.upper.join()==='uppercase 0.08,uppercase 0.08','both small lines are uppercase through CSS, tracked 0.08em',d.upper);
    ok(d.art[0]==='true'&&d.art[1]>=96&&d.art[2]==='none rgb(252, 163, 17)'&&d.art[3]==='rgb(252, 163, 17)','skyline is decorative, with an amber outline circle and arrow',d.art);
    for(const [n,f,bg,need] of d.ink){const v=cr(parse(f),parse(bg));ok(v>=need,`contrast ${n} ${f} on ${bg} = ${v.toFixed(2)}:1 (needs ${need})`);}
    console.log(`INFO number ${d.num} on white = ${cr(parse(d.num),[255,255,255]).toFixed(2)}:1 (decoration, aria-hidden)`);
  }
  await p.close();
}
await b.close();console.log(R.join('\n'));const f=R.filter(x=>x.startsWith('FAIL')).length;console.log(`${R.length-f} pass, ${f} fail`);
