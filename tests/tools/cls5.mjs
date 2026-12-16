import { BASE, PORT, CHROME, EDGE, OUT, SITE_DIR, TESTS } from './lib/env.mjs';
import puppeteer from 'puppeteer-core';
const port=process.argv[2]||PORT, path=process.argv[3]||'/';
const b=await puppeteer.launch({executablePath:CHROME,headless:'new',args:['--no-sandbox']});
for (const [W,H] of [[390,844],[768,1024],[1024,768],[1440,900],[2560,1440]]) {
  const res=[];
  for (let i=0;i<3;i++){
    const p=await b.newPage(); await p.setViewport({width:W,height:H});
    await p.evaluateOnNewDocument(()=>{window.__cls=0;window.__sh=[];new PerformanceObserver(l=>{for(const e of l.getEntries()){if(!e.hadRecentInput){window.__cls+=e.value;window.__sh.push(e.value)}}}).observe({type:'layout-shift',buffered:true});});
    await p.goto(`http://127.0.0.1:${port}${path}`,{waitUntil:'networkidle0'});
    await new Promise(r=>setTimeout(r,1500));
    const h=await p.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0;y<h;y+=Math.round(H*0.6)){await p.evaluate(y=>window.scrollTo(0,y),y);await new Promise(r=>setTimeout(r,120));}
    await new Promise(r=>setTimeout(r,1800));
    res.push(await p.evaluate(()=>window.__cls)); await p.close();
  }
  console.log(`@${W}: CLS over load + full scroll, 3 runs: ${res.map(x=>x.toFixed(4)).join(', ')}`);
}
await b.close();
