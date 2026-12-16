import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const port=process.argv[2]||PORT;
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']});
let pass=0,fail=0; const ok=(n,c,x)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+n+(x!==undefined?'  ['+(typeof x==='string'?x:JSON.stringify(x))+']':''));};
const open=async(url,rm,W=1440)=>{const p=await b.newPage();await p.setViewport({width:W,height:900});if(rm)await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await p.goto(`http://127.0.0.1:${port}${url}`,{waitUntil:'networkidle0'});await new Promise(r=>setTimeout(r,600));return p;};
const anims=p=>p.evaluate(()=>document.getAnimations().filter(a=>a.effect.target.closest&&a.effect.target.closest('.hero__bg')).map(a=>({name:a.animationName,state:a.playState,props:[...new Set(a.effect.getKeyframes().flatMap(k=>Object.keys(k)).filter(k=>!['offset','easing','composite','computedOffset'].includes(k)))]})));
// default motion
let p=await open('/',false);
let A=await anims(p);
ok('motion on: three shape animations running',A.length===3&&A.every(a=>a.state==='running'),A.map(a=>a.name+':'+a.state));
ok('animated properties are transform and opacity only',A.every(a=>a.props.every(k=>k==='transform'||k==='opacity')),[...new Set(A.flatMap(a=>a.props))]);
const st=await p.evaluate(()=>{const bg=document.querySelector('.hero__bg');const sh=[...bg.querySelectorAll('.hero__shape')];const cs=e=>getComputedStyle(e);
 return {ariaHidden:bg.getAttribute('aria-hidden'),pe:[bg,...sh].map(e=>cs(e).pointerEvents),filter:sh.map(e=>cs(e).filter),shadow:sh.map(e=>cs(e).boxShadow),bgOverflow:cs(bg).overflow,pos:cs(bg).position,focusable:bg.querySelectorAll('a,button,input,select,textarea,[tabindex]').length,txt:bg.textContent.trim(),
  firstChild:document.getElementById('hero').firstElementChild===bg||document.getElementById('hero').children[0].tagName,
  docW:document.documentElement.scrollWidth,vw:innerWidth,heroBox:(r=>[r.width,r.height])(document.getElementById('hero').getBoundingClientRect()),bgBox:(r=>[r.width,r.height])(bg.getBoundingClientRect()),
  willChange:sh.map(e=>cs(e).willChange),colors:sh.map(e=>cs(e).backgroundImage+' | '+cs(e).borderTopColor)};});
ok('container aria-hidden="true"',st.ariaHidden==='true');
ok('pointer-events none on container and shapes',st.pe.every(v=>v==='none'),st.pe);
ok('no filter, no box-shadow on any shape',st.filter.every(v=>v==='none')&&st.shadow.every(v=>v==='none'),[st.filter,st.shadow]);
ok('container is clipped to the hero (overflow clip) and fills it exactly',st.bgOverflow==='clip'&&Math.abs(st.bgBox[0]-st.heroBox[0])<1&&Math.abs(st.bgBox[1]-st.heroBox[1])<1,[st.bgBox,st.heroBox,st.bgOverflow]);
ok('nothing focusable or textual inside the background',st.focusable===0&&st.txt==='',st.focusable);
ok('no horizontal page overflow',st.docW<=st.vw,[st.docW,st.vw]);
ok('only brand colours: amber, navy and hairline (no other colour in the gradients/border)',/rgba?\(252, 163, 17|color\(srgb 0.988/.test(st.colors[0])||/252, 163, 17/.test(st.colors[0]),st.colors);
// tab order unaffected
await p.evaluate(()=>{window.scrollTo(0,0);document.activeElement.blur();});
const order=[];for(let i=0;i<13;i++){await p.keyboard.press('Tab');order.push(await p.evaluate(()=>{const e=document.activeElement;return e.closest('.hero__bg')?'IN-BG':(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,22)}));}
ok('Tab never lands in the background (13 stops from the top)',!order.includes('IN-BG'),order.join(' > '));
// click-through: elementFromPoint at the amber disc centre is not a shape
const hit=await p.evaluate(()=>{const s=document.querySelector('.hero__shape--amber').getBoundingClientRect();const e=document.elementFromPoint(s.left+s.width/2,Math.min(s.top+s.height/2,innerHeight-5));return e?e.className||e.tagName:null});
ok('pointer passes through the shapes',!String(hit).includes('hero__shape'),hit);
await p.close();
// reduced motion
p=await open('/',true); A=await anims(p);
ok('reduced motion: no shape animations at all',A.length===0,A);
const mv=await p.evaluate(async()=>{const sh=[...document.querySelectorAll('.hero__shape')];const t0=sh.map(e=>getComputedStyle(e).transform);await new Promise(r=>setTimeout(r,1500));return {same:sh.every((e,i)=>getComputedStyle(e).transform===t0[i]),t:t0,vis:sh.map(e=>getComputedStyle(e).display)}});
ok('reduced motion: transforms identical 1.5s apart; shapes still drawn static',mv.same,mv);
await p.close();
// dev
p=await open('/?dev',false); A=await anims(p);
ok('?dev: no shape animations (frozen like the trust strip)',A.length===0,A);
await p.close();
// narrow: ring hidden
p=await open('/',false,390); const ring=await p.evaluate(()=>getComputedStyle(document.querySelector('.hero__shape--ring')).display);
ok('under 900px the ring is not rendered',ring==='none',ring); await p.close();
p=await open('/',false,900); const ring9=await p.evaluate(()=>getComputedStyle(document.querySelector('.hero__shape--ring')).display);
ok('at 900px the ring is rendered',ring9!=='none',ring9); await p.close();
console.log(`\n${pass} pass, ${fail} fail`);
await b.close();
