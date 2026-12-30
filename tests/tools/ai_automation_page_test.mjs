import puppeteer from 'puppeteer-core';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHROME,ROOT,OUT} from './lib/env.mjs';
const out=OUT+'/ai-automation/aa-01',url='http://localhost:8014/services/ai-automation/';
fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync(ROOT+'/public/js/ai-automation.js','utf8');
const api=Function(source.replace('function mount(', 'function unused(').replace('const data =','const mount=()=>{}; const data =').replace('(() => {','return (() => {').replace('})();','return {pilotStatus,warranty,verifyReference,permission,handover,restart,resume,scopeStatus,adaptive,assessment,economics,recommend,costs,calculate,data,criteria};})();'))();
const combinations=(sizes,fn,prefix=[])=>{
 if(!sizes.length)return fn(...prefix);
 for(let i=0;i<sizes[0];i++)combinations(sizes.slice(1),fn,[...prefix,i]);
};
const counts={};
function matrix(name,dims,fn){
 counts[name]=0;
 combinations(dims,(...args)=>{fn(...args);counts[name]++});
}
matrix('05',[2,2,2,3,6],(live,crm,connection,access,k)=>{
 const op=k<4?k:k-2,approved=k>=4;
 const actual=api.permission({live,crm,connection,access,op,approved});
 assert.equal(actual,connection?'Connection unavailable':!access?'Access denied':!live?['Redacted source available','Sandbox draft prepared','Live business change blocked','Live business change blocked'][op]:!op?'Read eligible in scenario':access===1?'Write permission required':op>1&&!approved?'Separate approval required':'Operation eligible in scenario');
});
matrix('04 outputs',[4,3],(i,j)=>{
 const bits=api.criteria(i,api.data.pilot[i][4+j][1]).map(Number).join('');
 assert.equal(bits,[['1111','0001','0100'],['1111','0101','1101'],['1111','0001','0010'],['1111','0001','0110']][i][j]);
});
matrix('07A',[3,2,2,3,2],(_,a,b,c,d)=>assert.equal(api.restart(a,b,c,d),a+b+c+d===5));
matrix('08A',[3,3,3,3,3,3,3,3,2],(...v)=>{
 const accept=v.pop(),port=v.pop();
 assert.equal(api.handover(v,port,accept),v.every(x=>!x)&&(port===0||accept===1));
});
matrix('08B',[3,2,2,2,2],(_,...v)=>assert.equal(api.resume(...v),v.every(Boolean)));
matrix('09A',[3,3,5,2,3],(i,format,k,write,connection)=>{
 const ids=api.adaptive({i,format,systems:k+1,write,connection});
 assert.deepEqual(ids,[format+1,k?4:0,write?5:0,write?6:0,[7,8,0][connection]].filter(Boolean));
});
matrix('scope review',[3,2,2],(connection,accept,review)=>assert.equal(api.scopeStatus({connection,accept,review}),connection===0?'Connection discovery required':connection===1&&!accept?'Connection limitations require review':review?'Estimate request reviewed':'Scope ready for estimate review'));
matrix('07B',[3,3,2,2,2],(e,f,a,b,stop)=>{
 const outcome=api.recommend([{},...[[e,a],[f,b]].map(([x,q],i)=>({i:i+1,quality:q,net:x-1,saved:1,build:i+1}))],stop,false);
 assert.equal(outcome,stop?'Stop affected automation':!a&&!b?'Review pilot quality before continuation':a&&e===2?'Evaluate extraction-only automation':b&&f===2?'Evaluate full assisted drafting':'Retain the manual process');
});
for(let i=0;i<3;i++)assert.deepEqual(api.economics(api.assessment(i)).map(x=>x.net),[[0,2500,4100],[0,2500,-3100],[0,-700,-3100]][i]);
const fixtures=[{},{...api.costs(0)},{...api.costs(1)},{...api.costs(2)},{text:0,docs:0,audio:0},{subscriptions:0,infrastructure:0,monitoring:0,maintenance:0},{textRate:0,pageRate:0,audioRate:0},{retry:50},{pages:20},{minutes:30},...[3,4].map(i=>Object.fromEntries(api.data.rates.map(r=>[r[0],+r[i]])))];
assert.deepEqual(fixtures.map(x=>api.calculate({...api.costs(),...x}).total),[1175,1030,1288,1384,1000,175,1000,1262.5,1559,1351,0,474500]);
matrix('09B',[2,2,2],(tasks,rates,fixed)=>{
 const s=api.costs();
 for(const [k] of api.data.rates)if(!tasks&&['text','docs','audio'].includes(k)||!rates&&k.endsWith('Rate')||!fixed&&['subscriptions','infrastructure','monitoring','maintenance'].includes(k))s[k]=0;
 assert.equal(api.calculate(s).label,tasks&&rates?fixed?'Fixed and variable expenses':'Variable processing only':!fixed?'No modelled running cost':tasks?'Fixed expenses only':'No monthly processing workload');
});
matrix('04 aggregate',[3,3,3,3],(...v)=>{
 const result=api.pilotStatus(v.map(n=>({pass:[null,true,false][n]})));
 assert(result.verdict.startsWith(v.includes(2)?'Correction required':v.includes(0)?'Acceptance testing incomplete':'All four sample checks passed'));
});
matrix('06A boundaries',[5,3],(i,j)=>{
 const docs=api.data.docs.filter((_,k)=>k===1||!k&&j!==2||k===2&&j===1);
 assert.equal(api.warranty(['2024-12-31','2025-01-01','2025-12-31','2026-01-01','2026-03-10'][i],docs),[[1,1,1],[3,3,1],[3,3,1],[3,2,3],[3,2,3]][i][j]);
});
const doc=api.data.docs[0];
for(const date of ['2025-02-30','','bad date'])assert.equal(api.warranty(date,[doc]),0);
for(const i of [8,9]){const clone=[...doc];clone[i]='';assert.equal(api.warranty('2025-09-15',[clone]),1)}
assert.equal(api.warranty('2025-09-15',[doc,doc]),3);
assert.equal(api.verifyReference('AX-14','AX-14','Not supplied'),'Additional clarification required');
for(const [net1,net2,cost1,cost2,expected] of [[2,1,1,2,1],[1,2,1,2,2],[1,1,1,2,1],[1,1,2,1,2],[1,1,1,1,1]]){
 const rows=[{},...[[net1,cost1],[net2,cost2]].map(([net,build],i)=>({net,build,i:i+1,quality:true,saved:1}))];
 assert.equal(api.recommend(rows,false,false),expected===1?'Evaluate extraction-only automation':'Evaluate full assisted drafting');
 rows[1].saved=rows[2].saved=0;
 assert.equal(api.recommend(rows,false,false),'Retain the manual process');
 assert.equal(api.recommend(rows,false,true),'Complete valid assessment inputs');
}
console.log(counts);
fs.writeFileSync(out+'/rules.json',JSON.stringify(counts));
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
try{
 const page=await browser.newPage(),errors=[],result=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setRequestInterception(true);
 page.on('request',r=>r.url().startsWith('http://localhost:8014/')?r.continue():r.abort());
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await page.goto(url);
 await page.evaluate(()=>document.fonts.ready);
 await page.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
 for(const width of [1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320]){
  await page.setViewport({width,height:900});
  const info=await page.evaluate(()=>({
   width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,
   sections:document.querySelectorAll('.aa>section').length,units:document.querySelectorAll('.aa-work:not([hidden])').length,
   clipped:[...document.querySelectorAll('.aa button,.aa select,.aa a,.aa summary')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+1).map(x=>x.innerText.slice(0,50))
  }));
  info.layout=await page.evaluate(()=>{
   const measure=el=>{const sizes=[...el.children].map(c=>c.getBoundingClientRect().width);return sizes.map(w=>Math.round(100*w/sizes.reduce((a,b)=>a+b)))};
   const ratios={};
   for(const el of document.querySelectorAll('.aa-hero,.aa-ui>.aa-grid,#aa-11 .aa-grid')){
    const id=el.closest('.aa-work')?.dataset.unit|| (el.matches('.aa-hero')?'01':'11');
    if(!ratios[id])ratios[id]=measure(el);
   }
   const sticky=document.querySelector('.sticky')?.getBoundingClientRect();
   const controls=[...document.querySelectorAll('.aa button,.aa a,.aa select,.aa input,.aa summary')].filter(x=>x.offsetWidth&&!x.disabled);
   const blocked=[];
   for(const x of controls){
    const disclosure=x.closest('details:not([open])');
    if(disclosure&&x.tagName!=='SUMMARY')disclosure.open=true;
    x.scrollIntoView({block:'center',behavior:'instant'});
    const r=x.getBoundingClientRect();
    const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    if(!x.contains(hit)||sticky?.height&&r.bottom>sticky.y)blocked.push([x.textContent.slice(0,42),hit?.tagName]);
    if(disclosure)disclosure.open=false;
   }
   scrollTo({top:0,behavior:'instant'});
   return {ratios,blocked,controls:controls.length};
  });
  if([1440,768,390,320].includes(width)){
   await page.screenshot({path:out+'/'+width+'.png',fullPage:true});
   for(const el of await page.$$('.aa-work')){
    const id=await el.evaluate(x=>x.dataset.unit);
    const box=await el.boundingBox();
    await page.screenshot({path:out+'/'+width+'-'+id+'.png',clip:box,captureBeyondViewport:true});
   }
   info.axe=await page.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
  }
  result.push(info);console.log(info);
  fs.writeFileSync(out+'/responsive.json',JSON.stringify(result,null,2));
 }
 for(const item of result){
  for(const [key,nodes] of item.axe||[])assert(key==='region'&&nodes.every(n=>['.wa__text','.sticky'].includes(n[0])),JSON.stringify([key,nodes]));
 }
 await page.setViewport({width:1440,height:900});
 const faq='.aa .faq-panel details';
 assert(await page.$eval(faq,x=>x.open));
 await page.focus(faq+':nth-child(2) summary');
 await page.keyboard.press('Enter');
 assert(await page.$eval(faq+':nth-child(2)',x=>x.open&&x.querySelector('summary').matches(':focus-visible')));
 assert.equal(await page.$$eval(faq+'[open]',x=>x.length),1);
 await page.keyboard.press('Space');
 assert.equal(await page.$$eval(faq+'[open]',x=>x.length),0);
 for(const unit of await page.$$('.aa-work')){
  const reset=await unit.$('.aa-ui>button:last-child');
  await reset.focus();await page.keyboard.press('Enter');
  assert(await unit.evaluate(x=>x.querySelector('[role=status]').textContent==='Reset'&&document.activeElement.matches(':focus-visible')));
 }
 assert(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches&&document.querySelector('.aa').getAnimations({subtree:true}).length===0));
 const style=()=>page.evaluate(()=>['.service-faq h2','.faq-panel','.faq-panel summary','.faq-indicator','.review-offer h2,#aa-11 h2'].map(sel=>{
  const s=getComputedStyle(document.querySelector(sel));return [s.fontSize,s.fontFamily,s.padding,s.borderRadius,s.lineHeight,s.fontWeight];
 }));
 const actual=await style();
 await page.goto('http://localhost:8014/services/growth-strategy/');
 const original=await style();
 fs.writeFileSync(out+'/reference.json',JSON.stringify({actual,original},null,2));
 assert.deepEqual(actual,original);
 await page.setJavaScriptEnabled(false);
 await page.goto(url);await page.reload();
 assert.equal(await page.$$eval('.aa details[name=service-faq]',els=>els.length),5);
 assert.equal(await page.$$eval('.aa a[href*="calendly"]',els=>els.length),2);
 assert.equal(await page.$$eval('.aa section',els=>els.length),11);
 assert(await page.$eval('.aa-context',el=>el.offsetHeight>0));
 assert.deepEqual(errors,[]);
 assert(result.every(x=>x.sections===11&&x.units===14&&!x.overflow&&!x.clipped.length&&!x.layout.blocked.length));
}finally{await browser.close()}
