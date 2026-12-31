import puppeteer from 'puppeteer-core';
import {CHROME} from './lib/env.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import http from 'node:http';

// Run after the full private suite. Use the raw HTTP path so browser URL
// normalisation cannot turn an invalid path into a valid one before testing.
async function probe(path,status,host='localhost:8024') {
  const response=await new Promise((resolve,reject)=>{
    http.get({host:'127.0.0.1',port:8024,path,headers:{Host:host}},resolve).on('error',reject);
  });
  response.resume();
  assert.equal(response.statusCode,status);
  assert.equal(response.headers['x-robots-tag'],'noindex, nofollow');
}
for(const path of ['/review/','/images/','/portfolio/unknown/','/review/missing.webp',
  '/../manifest-r4.json','/%2e%2e/private/','/../portfolio/','/.env','/client-content/','/mapping.json']){
  await probe(path,404);
}
await probe('/',403,'invalid.local');
const b=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
const output='tests/.out/pf06r4/';
const rows=JSON.parse(fs.readFileSync(output+'browser/responsive.json'));
assert.equal(rows.length,216);
const results=[];
try{
 const p=await b.newPage();
 await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.setRequestInterception(true);
 p.on('request',r=>r.url().startsWith('http://localhost:8024/')||r.url().startsWith('data:')?r.continue():r.abort());
 let prev=-1;
 for(const {i,width} of rows){
   await p.setViewport({width,height:width<768?844:900});
   if(i!==prev){
     await p.goto('http://localhost:8024/portfolio/'+(i?'study-0'+i+'/':''));
     await p.keyboard.press('Tab');
     await p.focus('.pf button');
     assert(await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle!=='none'));
     prev=i;
   }
   const r=await p.evaluate(async()=>{
    await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const bad=[],sticky=[];
    const all=[...document.querySelectorAll('.pf a,.pf button,.pf input,.pf select,.wa')].filter(x=>x.offsetWidth);
    for(const x of all){
      if(!x.classList.contains('wa'))x.scrollIntoView({block:'center',behavior:'instant'});
      const rect=x.getBoundingClientRect();
      const top=document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2);
      if(!x.contains(top))bad.push([x.tagName,x.className,top?.className]);
      if(top?.closest('.sticky,.wa')&&!x.contains(top))sticky.push(x.tagName);
    }
    return {n:all.length,bad,sticky};
   });
   results.push({i,width,...r});
 }
 fs.writeFileSync(output+'contacts.json',JSON.stringify(results));
 assert(results.every(x=>x.n>0&&!x.sticky.length&&!x.bad.length));
 console.log('PASS',results.length,'layouts and',results.reduce((a,x)=>a+x.n,0),'target checks');
}finally{await b.close()}
