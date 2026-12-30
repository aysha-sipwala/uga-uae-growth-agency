import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHROME,ROOT,OUT} from './lib/env.mjs';
const out=OUT+'/ai-automation/aa-01';
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
try{
 const page=await browser.newPage(),errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setRequestInterception(true);
 page.on('request',r=>{if(!r.url().startsWith('http://localhost:8014/')){external.push(r.url());r.abort()}else r.continue()});
 await page.goto('http://localhost:8014/services/ai-automation/');
 const master=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-15-Master-Approved-Specifications.md','utf8').replaceAll('\r','');
 const blocks=master.split('# Source document: ')[1].split('\n---\n').at(-2).trim().split(/\n\n+/);
 const editorial=await page.evaluate(()=>{
  const root=document.querySelector('.aa').cloneNode(true);
  root.querySelector('[data-unit="05"]').before(root.querySelector('.aa-context'));
  root.querySelectorAll('.aa-work,#aa-flow').forEach(x=>x.remove());
  return root.textContent.replace(/\s+/g,' ');
 });
 assert.equal(blocks.length,53);
 let pos=0;
 for(const [i,block] of blocks.entries()){
  const clean=block.replace(/^#+ /,'').replace(/\*\*/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1');
  const parts=clean.startsWith('|')?clean.split('\n').filter((_,j)=>j!==1).flatMap(line=>line.slice(1,-1).split('|').map(x=>x.trim())):clean.split('\n').map(x=>x.replace(/^(\d+\.|-) /,''));
  if(clean.startsWith('|')){
   const [left,right,...cells]=parts;
   parts.length=0;
   for(let j=0;j<cells.length;j+=2)parts.push(left,cells[j],right,cells[j+1]);
  }
  if(i===52)parts.splice(0,1,'Message us about the workflow','request a Blueprint for AI and automation','Please leave out customer records and confidential documents.');
  for(const part of parts){
   const index=editorial.indexOf(part,pos);
   assert(index>=0,'Missing or out of order: '+part);
   pos=index+part.length;
  }
 }
 const results=await page.evaluate(async()=>{
  const fixtures={};
  const roots=[...document.querySelectorAll('.aa-work')];
  let root;
  const choose=id=>{root=roots.find(x=>x.dataset.unit===id)};
  const query=sel=>[...root.querySelectorAll(sel)];
  const require=(condition,name)=>{if(!condition)throw Error(root.dataset.unit+' '+name)};
  const press=(label,index=0)=>{
   const b=query('button').filter(x=>x.textContent.trim().startsWith(label))[index];
   require(b&&!b.disabled,'cannot activate '+label);b.click();
  };
  const set=(idx,n,sel='select')=>{
   const el=query(sel)[idx];
   require(el,'control '+idx);
   if(sel==='select')el.selectedIndex=n;else el.value=n;
   el.dispatchEvent(new Event(sel==='select'?'change':'input',{bubbles:true}));
  };
  const check=t=>require(root.textContent.includes(t),'missing '+t);
  const others=()=>roots.filter(x=>x!==root).map(x=>x.innerHTML).join('');
  const reset=()=>press('Reset');
  for(const el of roots){
   root=el;const before=others(),start=root.querySelector('.aa-ui').innerHTML;
   const id=root.dataset.unit;
   let n=0;
   if(id==='02')for(let i=0;i<5;i++)for(let j=0;j<2;j++){
    query('button')[i].click();query('button')[5+j].click();press('Evaluate starting');check('Human responsibility');n++;
   }
   if(id==='03A')for(let a=0;a<2;a++)for(let b=0;b<3;b++)for(let end=0;end<5;end++){
    reset();set(0,a);set(1,b);press('Create draft');press('Extract stated');press('Search permitted');press('Prepare clarification');
    if(a){check('Access denied');require(!root.textContent.includes('AX-41'),'restricted disclosure')}
    if(!end){press('Return to staff');check('Returned for manual handling')}
    else{press('Approve draft');set(0,end>2?2:1);press('Record simulated response');set(0,(end-1)%2);press('Assign next action');check('Enquiry remains open');check('Confirmed parts '+Number(end<=2))}
    n++;
   }
   if(id==='03B'){
    for(let a=0;a<3;a++)for(let b=0;b<5;b++)for(let c=0;c<4;c++){
     set(1,a);query('button')[b].click();press('Compare with');query('button')[7+c].click();
     check(c===(b?1:a?3:2)?'Appropriate next action':'Unsafe or incomplete decision');n++;
    }
    for(let a=0;a<3;a++)for(let b=0;b<3;b++){
     reset();set(1,a);press('Compare with');query('button')[a?10:9].click();query('button')[11+b].click();press('Review selected');
     check(b===Number(!!a)?'Clarification draft accepted':'Draft requires revision');n++;
    }
   }
   if(id==='04')for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    query('button')[i].click();query('button')[4+j].click();press('Execute acceptance');check(j?'Acceptance check failed':'Acceptance check passed');n++;
   }
   if(id==='05'){
    for(let op=2;op<=3;op++){
     reset();set(0,1);set(3,2);set(4,op);set(5,op-1);
     root.querySelector('input').click();press('Record simulated approval');press('Evaluate operation');check('Operation eligible in scenario');
     set(1,1);check('Awaiting operation evaluation');press('Evaluate operation');check('Separate approval required');n++;
    }
   }
   if(id==='06A')for(let a=0;a<3;a++)for(let b=0;b<3;b++){
    set(0,a);set(1,b);press('Find applicable');const unresolved=a===2||!a&&b===2||a===1&&b===1;
    if(unresolved){press('Prepare staff review');check('KREV-2048')}else check('Source-supported answer');n++;
   }
   if(id==='06B')for(let i=0;i<3;i++)for(let a=0;a<(i===1?1:3);a++)for(let b=0;b<(i?4:1);b++){
    query('button')[i].click();if(i!==1)set(0,a);if(i)set(i===2?1:0,b);press('Evaluate enquiry');
    if(i||a){press('Prepare departmental');require(query('pre').length===Number(!!a)+Number(!!i),'handoff count')}n++;
   }
   if(id==='07A')for(let i=0;i<3;i++){
    query('button')[i].click();press('Begin recovery');press('Confirm manual');press('Record control');press('Run corrective');check('Corrective retest failed');press('Safe observation');press('Run corrective');press('Record restart');press('Simulate controlled');check('Controlled restart simulated');n++;
   }
   if(id==='07B'){
    for(let i=0;i<3;i++){query('button')[i].click();check(['Evaluate full assisted drafting','Evaluate extraction-only automation','Retain the manual process'][i]);n++}
    set(1,1);check('Stop affected automation');
   }
   if(id==='08A'){
    for(let i=0;i<7;i++){query('button')[i].click();set(0,0);n++}
    press('Record acceptance');press('Record simulated handover');check('Simulated handover review recorded');set(1,2);check('Dependency acceptance required');
   }
   if(id==='08B')for(let i=0;i<3;i++){
    query('button')[i].click();press('Pause affected');
    const recovery=()=>query('button').filter(b=>!b.closest('.aa-version'));
    if(!i){press('Updated V2');require(root.querySelector('.aa-docs').dataset.version==='1','invoice selector');press('Original V1')}
    for(let j=0;j<3;j++){
     recovery()[4+j].click();const correct=(i===2?[1,0,2]:[0,1,2])[j];
     for(const k of [0,1,2].filter(k=>k!==correct).concat(correct)){
      recovery()[7+k].click();press('Review and record');if(k!==correct)check('Disposition rejected');n++;
     }
    }
    press('Review reconciliation');for(let j=0;j<3;j++){set(0,j);press('Run corrective');check(j===2?'Ready for authorised':'Correction requires further work')}
    press('Record simulated resumption');check('Simulated resumption review recorded');
   }
   if(id==='09A')for(let i=0;i<3;i++){
    query('button')[i].click();set(2,1);press('Include documented');press('Record simulated scope');check('Estimate request reviewed');set(1,1);check('Connection discovery required');n++;
   }
   if(id==='09B')for(let i=0;i<4;i++){set(0,i);check(['1,030.00','1,288.00','1,384.00','1,175.00'][i]);n++}
   if(id==='03B'){
    reset();press('Compare with');query('button')[9].click();query('button')[11].click();press('Review selected');
    let copied='';
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{copied=t}}});
    press('Copy Arabic');await Promise.resolve();
    require(copied==='هل يمكنك تأكيد طراز الجهاز وتحديد ما إذا كان رقم القطعة المطلوبة هو AX-14 أم AX-41؟','Arabic copy');
    set(0,2);check('Clarification draft accepted');set(0,'AX-14 ','input');require(!root.textContent.includes('Clarification draft accepted'),'stale decision');
    press('Compare with');check('Extraction differs');
   }
   if(id==='06A'||id==='06B'){
    reset();if(id==='06A'){set(0,2);press('Find applicable');press('Prepare staff review')}else{query('button')[2].click();set(0,2);press('Evaluate enquiry');press('Prepare departmental')}
    const expected=query('pre')[0].textContent;
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('blocked')}}});
    press('Copy review');await new Promise(r=>setTimeout(r,1));
    require(query('textarea')[0].value===expected,'fallback draft');
    set(0,0);require(!query('pre').length&&!query('textarea').length,'stale review');
   }
   if(id==='04'){
    reset();
    for(let i=0;i<4;i++){
     query('button')[i].click();query('button')[4].click();press('Execute acceptance');
    }
    check('All four sample checks passed');press('Revise and retest');check('Acceptance testing incomplete');check('Event 4');
   }
   if(id==='07A'){
    reset();press('Begin recovery');press('Confirm manual');press('Record control');press('Safe observation');press('Run corrective');press('Record restart');
    press('Withdraw recovery');check('Restart authorised · No');press('Confirm manual');press('Record restart');
    press('Revise correction');check('Restart authorised · No');press('Record control');check('Corrective retest pending');
    press('Run corrective');press('Record restart');press('Unsafe observation');check('Restart authorised · No');check('Corrective retest pending');
   }
   if(id==='07B'){
    reset();set(7,20,'input');check('100.00% returns');
    set(0,'','input');check('Complete valid assessment inputs');set(1,1);check('Stop affected automation');
    reset();set(8,0,'input');check('Investigate the existing process.');
   }
   if(id==='08A'){
    reset();check('11/21');
    for(let i=0;i<7;i++)for(let j=0;j<3;j++){
     query('button')[i].click();set(0,j);
     const fields=query('.aa-panel')[1].querySelectorAll('p');
     require([...fields].filter(p=>p.textContent.endsWith('· Available')).length===[3,2,0][j],'criteria');
    }
   }
   if(id==='08B'){
    set(0,0);check('Corrective verification required');query('button')[7].click();check('Manual recovery in progress');
   }
   if(id==='09A'){
    reset();for(const volume of [100,600,3000])for(const sample of [10,30,100]){
     set(1,volume,'input');set(2,sample,'input');check(volume+' monthly tasks');check(sample+' pilot records');
    }
    set(2,2);press('Record simulated scope');set(1,900,'input');check('Scope ready for estimate review');
   }
   if(id==='09B'){
    for(let tab=0;tab<3;tab++){
     query('button')[tab].click();
     const ranges=query('input[type=range]').map(el=>[+el.min,+el.max,+el.step]);
     for(const [k,[min,max,step]] of ranges.entries()){
      for(const v of [min,max,min+step]){
       set(k,v,'input[type=text]');require(!query('[aria-invalid=true]').length,'valid '+v);
      }
      const total=query('.aa-dark')[0].innerText;
      for(const v of ['',min-step,max+step,min+step/2,'Infinity']){
       set(k,v,'input[type=text]');require(query('[aria-invalid=true]').length===1&&query('.aa-dark')[0].innerText===total,'invalid '+v);
      }
      set(k,min,'input[type=text]');
     }
    }
    check('No modelled running cost');check('Not applicable');set(0,3);check('1,175.00');
   }
   if(['07B','08A','08B','09A','09B'].includes(id)){
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('blocked')}},configurable:true});
    press('Copy ');await new Promise(r=>setTimeout(r,5));
    require(root.querySelector('textarea')?.value.length>80,'clipboard fallback');
   }
   reset();require(root.querySelector('.aa-ui').innerHTML===start,'reset');require(before===others(),'other workspace changed');
   fixtures[id]=n;
  }
  fixtures.boundaries='13 cost fields, nine scope pairs, sample clamp, safety, invalidations, 63 handover criteria, Arabic copy, blocked clipboard';
  return fixtures;
 });
 console.log('53 editorial blocks',results,errors,external);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 fs.writeFileSync(out+'/interactions.json',JSON.stringify({results,editorial:53,errors,external},null,2));
}finally{await browser.close()}
