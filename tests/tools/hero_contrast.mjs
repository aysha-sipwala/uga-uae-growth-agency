import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const port=process.argv[2]||PORT;
const N=+process.argv[3]||48;
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']});
let seed=12345; const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296;};
const phases=[]; for(const a of [0,.5,1]) for(const bb of [0,.5,1]) for(const c of [0,.5,1]) phases.push([a,bb,c]);
for(let i=0;i<N;i++) phases.push([rnd(),rnd(),rnd()]);
let overall={ratio:99};
for (const [W,H] of [[390,844],[768,1024],[900,900],[1024,768],[1280,800],[1440,900],[1920,1080],[2560,1440]]) {
  const p=await b.newPage(); await p.setViewport({width:W,height:H,deviceScaleFactor:1});
  await p.goto(`http://127.0.0.1:${port}/`,{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,1200));
  const info=await p.evaluate(()=>{
    document.querySelectorAll('.sticky,#whatsapp-btn,.nav').forEach(e=>e.style.display='none');
    const hero=document.getElementById('hero'); const hr=hero.getBoundingClientRect();
    const rects=[];
    const w=document.createTreeWalker(hero.querySelector('.wrap'),NodeFilter.SHOW_TEXT);
    let n; while(n=w.nextNode()){ if(!n.textContent.trim())continue; const el=n.parentElement; const cs=getComputedStyle(el);
      if(el.closest('.btn--primary')) continue; // amber button: opaque fill, drawn over the shapes
      const rg=document.createRange(); rg.selectNodeContents(n);
      for(const r of rg.getClientRects()){ if(r.width<2)continue; rects.push({x:r.left-hr.left,y:r.top-hr.top,w:r.width,h:r.height,color:cs.color,tag:el.tagName.toLowerCase()+'.'+(el.className||'').toString().split(' ')[0],sz:cs.fontSize,txt:n.textContent.trim().slice(0,24)}); } }
    hero.querySelector('.wrap').style.visibility='hidden';
    return {hr:{x:hr.left,y:hr.top+scrollY,w:hr.width,h:hr.height},rects};
  });
  let worst={ratio:99};
  const per={};
  for (const ph of phases) {
    await p.evaluate(ph=>{document.getAnimations().filter(a=>a.effect.target.classList&&a.effect.target.classList.contains('hero__shape')).forEach((a,i)=>{a.pause();a.currentTime=ph[i]*2*a.effect.getComputedTiming().duration;});},ph);
    const buf=await p.screenshot({clip:{x:0,y:info.hr.y,width:W,height:Math.ceil(info.hr.h)},encoding:'base64'});
    const res=await p.evaluate(async (b64,rects)=>{
      const blob=await (await fetch('data:image/png;base64,'+b64)).blob(); const bmp=await createImageBitmap(blob);
      const c=new OffscreenCanvas(bmp.width,bmp.height); const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(bmp,0,0);
      const lin=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};
      const Lm=(r,g_,b_)=>0.2126*lin(r)+0.7152*lin(g_)+0.0722*lin(b_);
      let out=[];
      for(const r of rects){ const m=r.color.match(/\d+/g).map(Number); const Lt=Lm(m[0],m[1],m[2]);
        const x0=Math.max(0,Math.floor(r.x)),y0=Math.max(0,Math.floor(r.y)),w=Math.min(bmp.width-x0,Math.ceil(r.w)),h=Math.min(bmp.height-y0,Math.ceil(r.h));
        if(w<=0||h<=0)continue; const d=g.getImageData(x0,y0,w,h).data; let worst=99,wp=null;
        for(let i=0;i<d.length;i+=4){ const Lb=Lm(d[i],d[i+1],d[i+2]); const ratio=(Math.max(Lb,Lt)+.05)/(Math.min(Lb,Lt)+.05); if(ratio<worst){worst=ratio;wp=[d[i],d[i+1],d[i+2]];} }
        out.push({tag:r.tag,sz:r.sz,txt:r.txt,color:r.color,worst,wp}); }
      return out;},buf,info.rects);
    for(const o of res){ const k=o.tag+' '+o.color; if(!per[k]||o.worst<per[k].worst) per[k]={...o,ph}; if(o.worst<worst.ratio) worst={ratio:o.worst,ph,...o}; }
  }
  console.log(`@${W}: ${phases.length} phase samples; worst ${worst.ratio.toFixed(2)}:1 (${worst.tag} ${worst.sz} "${worst.txt}", bg rgb(${worst.wp}), phases ${worst.ph.map(x=>x.toFixed(2))})`);
  for(const [k,v] of Object.entries(per)) console.log(`     ${k}: ${v.worst.toFixed(2)}:1`);
  if(worst.ratio<overall.ratio) overall={...worst,W};
  await p.close();
}
console.log(`OVERALL worst ${overall.ratio.toFixed(2)}:1 at @${overall.W} ${overall.tag} "${overall.txt}"`);
await b.close();
