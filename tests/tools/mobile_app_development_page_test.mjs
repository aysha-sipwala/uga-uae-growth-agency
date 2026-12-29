import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CHROME,ROOT,OUT} from './lib/env.mjs';

const origin='http://localhost:8013', slug='mobile-app-development', url=origin+'/services/'+slug+'/';
const out=OUT+'/mobile-app-development/ma05-v14';
fs.mkdirSync(out,{recursive:true});
const widths=[1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320];
const lines=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-14-Mobile-App-Development-Final.md','utf8').replaceAll('\r','').split('\n');
const source=fs.readFileSync(ROOT+'/public/js/'+slug+'.js','utf8');
const contract=fs.readFileSync(ROOT+'/client-content/service-pages-revised/UGA-14-Reconstructed-Interaction-Specifications.md','utf8');
const matrix=contract.split(/\r?\n/).filter(l=>l.startsWith('| ')).map(l=>l.split('|').slice(1,-1).map(x=>x.trim()));
const find=re=>matrix.filter(r=>re.test(r[0]));
const cases={platform:find(/^[IAB][OSX][EMD][KU]$/),scope:find(/^[01]{4}$/),api:find(/^AP0[123]$/),items:find(/^[OB]\d\d$/),checks:find(/^E\d\d$/)};
assert.deepEqual(Object.values(cases).map(a=>a.length),[54,16,24,33,12]);
const permissions=find(/^P\d\d /).slice(0,12);
assert.match(contract,/MA05-V14 Concierge preset loads ISEK/);
assert.deepEqual([...new Set(cases.platform.map(r=>r[1]))].sort(),['1','2','3','4','5','6']);
assert.deepEqual([...new Set(cases.platform.map(r=>r[2]))].sort(),['A','F','I','N','T']);
assert.equal(new Set(cases.platform.map(r=>r[0])).size,54);
const amendment=Function("const ref='DXB-2048';"+source.slice(source.indexOf('const roleMask'),source.indexOf('function exceptions'))+';return amendment')();
const fresh=(profile=2,bits='111')=>amendment(1,profile,...[...bits].map(b=>b==='1'));
const path=[1,2,3,4,5,6,7,8,8,9];
function send(run,p,mode=0,params={}){
  return run.perform(p,permissions[p-1].indexOf('Y')-1,mode,params);
}
function reach(n){
  const run=fresh();
  path.slice(0,n).forEach(p=>send(run,p));
  return run;
}
const states=new Set();
const state=run=>{const s=run.snapshot().state;states.add(s);return s;};
for(const [profile,bits,rule] of cases.api){
  const run=fresh(+profile.slice(-1)-1,bits);
  path.slice(0,5).forEach(p=>{if(run.allowed(p,permissions[p-1].indexOf('Y')-1))send(run,p);});
  assert.equal(state(run),[0,1,2,4,4,5,5,6,6][+rule],profile+bits);
  if(+rule===1)assert(run.snapshot().proof.has('AC01'));
  if(+rule===2){send(run,2);assert(run.snapshot().proof.has('AC02'));}
  if(+rule>=7){
    send(run,6);send(run,7);assert.equal(run.snapshot().record.version,2);
    assert.equal(run.snapshot().ledger.size,1);
  }
}
for(let p=1;p<=12;p++)for(let a=0;a<4;a++){
  const run=reach([0,0,1,2,3,4,5,6,7,9,2,2,2][p]);
  if(p===10)send(run,11);
  const allowed=permissions[p-1][1+a]==='Y', before=run.snapshot();
  assert.equal(run.allowed(p,a),allowed,'permission '+p+' '+a);
  const signature=JSON.stringify([before.state,before.counts,before.record]);
  run.perform(p,a);
  const after=run.snapshot();
  assert.equal(after.events.at(-1).success,allowed);
  if(!allowed)assert.equal(JSON.stringify([after.state,after.counts,after.record]),signature);
}
for(let i=0;i<=10;i++){
  const run=reach(i),s=state(run);
  for(let p=1;p<=12;p++)for(let a=0;a<4;a++)if(!run.allowed(p,a)){
    run.perform(p,a);
    assert.equal(state(run),s);
  }
}
for(const p of [11,12]){
  const run=reach(6),first=run.snapshot().request;
  send(run,p);assert.equal(state(run),p===11?4:5);
  send(run,7);assert.equal(run.snapshot().ledger.size,0);
  if(p===12){assert(!run.allowed(10,1));send(run,12);}
  send(run,10);assert(Object.isFrozen(first));assert.equal(run.snapshot().request.parent,first.name);
  for(const op of [3,4,5,7])send(run,op);
  assert(run.snapshot().proof.has(p===11?'AC03':'AC04'));
  assert.equal(state(run),6);
  send(run,6);send(run,7);assert.equal(state(run),8);
}
{
  const run=reach(6);
  send(run,12);send(run,11);assert.equal(state(run),4);
  send(run,10);send(run,3);send(run,4);assert.equal(state(run),5);
  send(run,12);send(run,10);assert.equal(run.snapshot().requests.length,3);
}
{
  const run=reach(6);
  for(const params of [{fail:true},{payload:{}},{key:'other'}]){
    send(run,7,0,params);assert.equal(state(run),7);assert.equal(run.snapshot().record.version,1);
  }
  send(run,7);send(run,7,0,{payload:{}});assert(!run.snapshot().proof.has('AC05'));
  send(run,7);assert(run.snapshot().proof.has('AC05'));
  send(run,8,1);assert.equal(state(run),9);
  const receipt=run.snapshot().commit.receipt;
  for(const k of Object.keys(receipt)){
    send(run,8);assert.equal(state(run),11);
    send(run,8,0,{response:{...receipt,[k]:'wrong'}});assert.equal(state(run),10,k);
  }
  send(run,8);send(run,8);assert.equal(state(run),12);
  assert.equal(run.snapshot().acceptances.length,0);
  send(run,9);send(run,9);send(run,8,1);assert.equal(state(run),13);
  assert.equal(run.snapshot().acceptances.length,1);assert(run.snapshot().proof.has('AC06'));
  assert(Object.isFrozen(run.snapshot().acceptances[0]));
}
assert.equal(states.size,14);
console.log('PASS 24 environments, 48 permissions, 14 states, invalid actions, stale approvals, atomic commit, receipt fields, AC01–06');

function controls(cases){
  const e=id=>document.getElementById('ma-'+id),t=id=>e(id).textContent;
  const ok=(x,msg)=>{if(!x)throw Error(msg||'control assertion failed');};
  const has=(id,s)=>ok(t(id).includes(s),id+' missing '+s+' in '+t(id));
  const select=(id,n)=>{e(id).selectedIndex=n;e(id).dispatchEvent(new Event('change'));};
  const hit=(...ids)=>ids.forEach(id=>{ok(!e(id).disabled,id+' disabled');e(id).click();});
  const blocked=(...ids)=>ids.forEach(id=>ok(e(id).disabled,id+' enabled'));
  const toggle=(id,on)=>{if(e(id).checked!==on)hit(id);};
  const config=k=>[...k].forEach((v,i)=>toggle('req'+i,v==='1'));
  hit('upload-reset');
  has('camera','JOB-1042');has('upload-counts','0 attempts');has('proof','0/6');
  ok(!e('signal').selectedIndex&&!e('delivery').selectedIndex);
  hit('upload-reset','capture','close','open');blocked('save');
  select('signal',1);hit('capture');select('signal',0);hit('save');has('proof','0/6');
  select('signal',1);select('delivery',2);hit('send');has('proof','1/6');
  select('delivery',0);select('job',0);select('signal',0);has('proof','1/6');
  hit('upload-reset','capture','save');has('proof','1/6');hit('close');select('signal',1);blocked('send');hit('open');has('proof','2/6');
  select('job',1);select('delivery',1);hit('send');has('server','No attachment');
  select('delivery',0);hit('send');has('proof','3/6');hit('send','close','open');has('proof','6/6');blocked('send');
  hit('new-upload');has('proof','6/6');hit('upload-reset');
  const axes=['devices','capability','similarity','maintainer'],domain=['IAB','OSX','EMD','KU'];
  const tuple=()=>axes.map((id,i)=>domain[i][e(id).selectedIndex]).join('');
  ok(tuple()==='BOEK','initial platform');
  const labels=[['iOS only','Android only','Both platforms'],['Ordinary booking and forms','Platform-sensitive camera or notification flow','Specialist hardware or background operation'],['Equivalent journeys','Mostly shared with platform variations','Different core journeys'],['Named maintenance team','Maintenance ownership unresolved']];
  axes.forEach((key,i)=>ok([...e(key).children].map(x=>x.textContent).join('|')===labels[i].join('|'),key));
  const invalidPresets=[];
  ['BOEK','ISEK','AODK','BODK','AXEK','BSMU'].forEach((key,i)=>{
    select('preset',i+1);
    if(tuple()!==key)invalidPresets.push(key);
    else {
      has('direction','Choose');
      hit('decide');
      has('direction',['Flutter','Native iOS','Native Android','Separate native','Technical investigation','Technical investigation'][i]);
      has('direction','Rule '+[6,2,3,4,1,5][i]);
    }
  });
  for(const [key,rule,type] of cases.platform){
    axes.forEach((id,i)=>select(id,domain[i].indexOf(key[i])));
    has('direction','Choose');hit('decide');const first=t('direction');hit('decide');ok(first===t('direction'));
    has('direction','Rule '+rule);
    has('direction',({I:'Native iOS',A:'Native Android',T:'Technical investigation',F:'Flutter',N:'Separate native'})[type]);
    has('diagram',({I:'iOS client',A:'Android client',T:'Capability probe',F:'Shared Flutter',N:'One service'})[type]);
    if(key[0]==='B')has('maintenance-note','both platforms');
    if(key[3]==='U')has('maintenance-note','maintenance owner');
  }
  hit('native-reset');ok(tuple()==='BOEK');has('direction','Choose');
  hit('estimate-reset');has('total','Revision 0 · 0000 · 15');
  e('req0').dispatchEvent(new Event('change'));has('total','Revision 0');
  hit('req0');has('total','Revision 1');hit('req0');has('total','Revision 2');
  for(const [k,...row] of cases.scope){
    hit('estimate-reset');config(k);
    has('total',k+' · '+row[5]+' work items');
    for(const [i,cat] of ['Guest app','Booking system','Staff access','Testing and release','Ongoing support'].entries())has('categories',cat+' · '+row[i]);
    for(const [id,,dep] of cases.items)ok(t('items').includes(id)===(dep==='Always'||k['LCNA'.indexOf(dep)]==='1'),id+k);
    const ids=row[6].split(' ');
    ok(e('probe').length===ids.length);
    has('progress','0/'+row[7]);
    ids.forEach((id,i)=>{
      select('probe',i);ok(e('probe').value.startsWith(id));
      const def=cases.checks.find(r=>r[0]===id);
      select('fault',1);hit('check');has('observed','observed '+def[8]+' · Fail');
      select('fault',0);has('observed','Awaiting');hit('check');has('observed','observed '+def[7]+' · Pass');
    });
    has('progress','Ready for scope review');
    for(let i=0;i<4;i++){
      const prev=t('reviews');
      hit('req'+i);ok(prev===t('reviews'));
      for(const id of ids){
        const stale=cases.checks.find(r=>r[0]===id)[i+2]==='1';
        ok(t('progress').includes(id+' ✓')===!stale,k+' '+id+' '+i);
      }
      hit('req'+i);
      ids.forEach((id,j)=>{
        select('probe',j);
        if(cases.checks.find(r=>r[0]===id)[i+2]==='1'){has('observed','Awaiting');hit('check');}
        else has('observed','carried forward');
      });
    }
  }
  const history=t('reviews');
  hit('sample-open','sample-confirm');has('sample','preview only');blocked('sample-confirm');
  hit('compare-pay');blocked('compare-pay');
  for(const i of [1,2,0]){select('lookup-mode',i);hit('compare-check');has('comparison',i?'Unknown':'Confirmed');}
  blocked('compare-check');hit('comparison-reset');ok(history===t('reviews'));
  select('reply',1);hit('compare-pay');hit('req0');has('comparison','1 charge · 1 reservation');
  hit('estimate-reset');has('total','Revision 0');ok(!t('reviews'));
  for(let j=0;j<4;j++)for(let fault=0;fault<2;fault++){
    hit('journey-reset');select('journey',j);select('journey-mode',fault);
    for(let n=0;n<6;n++){
      hit('node'+n);
      has('inspection','N0'+(n+1));
    }
    has('stage','0/');
    const stages=(fault?[3,3,5,3]:[4,6,6,4])[j];
    for(let i=0;i<stages;i++){
      const stage=t('stage');hit('node'+i);ok(t('stage')===stage);
      hit('advance');has('stage',(i+1)+'/');blocked('journey');
    }
    blocked('advance');has('stage',(fault?['missing','unavailable','rejected','mismatch']:['15:00','Reconciled','Pending','16:30'])[j]);
    ok(t('steps').split('\n').length===stages);
  }
  hit('allocate','allocate','journey-reset');has('allocation','ALLOC-01');has('allocation','Remaining 0');
  hit('retail-reset');select('stock',1);hit('allocate','allocate');has('allocation','Unavailable');
  hit('arch-reset');has('allocation','Awaiting');has('stage','0/4');
  const role=n=>select('person',n);
  for(const [profile,k,rule] of cases.api){
    hit('api-reset');select('profile',+profile.slice(-1)-1);
    ['own','current','available'].forEach((id,i)=>toggle(id,k[i]==='1'));
    hit('op1');role(1);
    if(+rule===1){has('verdict','Access denied');ok(!t('projection')&&!t('trail'));continue;}
    hit('op2');
    if(+rule===2){has('verdict','Lookup only');continue;}
    hit('op3');
    if(+rule<5){has('verdict','S04');continue;}
    hit('op4');
    if(+rule<7){has('verdict','S05');continue;}
    hit('op5');has('verdict','S06');role(2);ok(!t('trail'));hit('op6');role(1);
    hit('op7','op7');has('acceptance','Commits · 1');select('receipt',1);hit('op8');has('verdict','S09');
    select('receipt',2);hit('op8');has('verdict','S10');
    select('receipt',0);hit('op8','op8');has('verdict','S12');role(2);hit('op9');role(1);has('verdict','S13');
  }
  hit('api-new');hit('op1');has('acceptance','Commits · 0 (archived 1)');
  hit('api-reset');has('verdict','Select Guest');ok(!t('trail'));
  return invalidPresets;
}

// A lightweight control fixture runs the same controller assertions without Chrome.
// It deliberately makes no layout, accessibility or browser claims.
function exerciseControllers(){
  const html=fs.readFileSync(ROOT+'/pages/'+slug+'.html','utf8');
  const all=new Map();
  class Element {
    constructor(){
      this.children=[];this.text='';this.events={};this.selectedIndex=0;this.classList={toggle(){}};
    }
    get textContent(){return this.text+this.children.map(e=>e.textContent).join('');}
    set textContent(x){this.text=x;this.children=[];}
    get length(){return this.children.length;}
    get value(){return this.children[this.selectedIndex]?.textContent||'';}
    setAttribute(){}
    insertAdjacentHTML(){this.firstElementChild={};}
    append(x){this.children.push(x);}
    replaceChildren(...children){this.children=children;}
    addEventListener(k,f){this.events[k]=f;}
    dispatchEvent(e){this.events[e.type]?.();}
    click(){
      if(this.disabled)return;
      if(this.checkbox){this.checked=!this.checked;this.events.change?.();}
      this.events.click?.();this.onclick?.();
    }
  }
  class Option extends Element{constructor(x){super();this.text=x;}}
  for(const m of html.matchAll(/<([a-z]+)[^>]*? id="(ma-[^"]+)"([^>]*)>/g)){
    assert(!all.has(m[2]),m[2]);
    const b=new Element();all.set(m[2],b);b.parentNode={};
    b.checkbox=m[0].includes('checkbox');b.checked=m[3].includes('checked');
    if(m[1]==='select')for(const opt of html.slice(m.index).split('</select>')[0].matchAll(/<option( selected)?>([^<]+)/g)){
      if(opt[1])b.selectedIndex=b.length;
      b.append(new Option(opt[2]));
    }
  }
  const document={getElementById:id=>all.get(id),querySelector:()=>({querySelector:k=>k==='.ma-map'?new Element():all.get(k.slice(1))}),createElement:()=>new Element()};
  class Observer{observe(){}}
  const program=source.slice(0,source.indexOf('// Native selects'))
    .replace('    function start() {\n      selectedJob=0;', '    expose.receive=receive;\n    function start() {\n      selectedJob=0;')
    .replace('    function arm(){','    expose.next=next;\n    function arm(){')
    .replace("    click('allocate',","    expose.allocate=allocate;\n    click('allocate',");
  const expose={};
  Function('document','Option','ResizeObserver','window','cases','expose',
    program+'upload();expose.invalid=('+controls.toString()+')(cases);})();')(document,Option,Observer,{},cases,expose);
  const get=k=>all.get('ma-'+k);
  // Inject the historical typo only into a fresh in-memory copy of the actual controller.
  const platformSource=source.slice(source.indexOf('function platform()'),source.indexOf('function estimate()'));
  assert(platformSource.includes("'ISEK'"));
  const negative=source.slice(0,source.indexOf('function retrieval()'))+
    platformSource.replace("'ISEK'","'ISOK'")+'platform();})();';
  Function('document',negative)(document);
  get('preset').selectedIndex=2;
  get('preset').events.change();
  assert.equal(get('preset').selectedIndex,0);
  assert.match(get('direction').textContent,/no valid similarity setting/);
  assert.deepEqual(['devices','capability','similarity','maintainer'].map(k=>get(k).selectedIndex),[2,0,0,0]);
  console.log('PASS MA05-V14 ISEK, rejected ISOK, six presets, 54 combinations, six rules and five outcomes');
  get('capture').click();get('save').click();get('signal').selectedIndex=1;get('signal').events.change();
  get('send').click();
  const receipt={id:'RCP-1042-01',job:'JOB-1042',file:'PHOTO-1042-01.jpg',op:'UPL-1042-01',capture:1};
  for(const [k,v] of Object.entries({op:'UPL-1042-99',job:'JOB-1043',file:'PHOTO-1042-99.jpg',id:'bad',capture:2})){
    expose.receive({...receipt,[k]:v});
    assert.match(get('upload-msg').textContent,/Rejected/);
    assert.match(get('queue').textContent,/Unconfirmed/);
  }
  expose.receive(receipt);assert.match(get('queue').textContent,/Confirmed/);
  expose.next(2);expose.next(0,'C99');assert.equal(get('steps').textContent,'');
  expose.next(0);expose.next(0);assert.equal(get('steps').textContent.split('\n').length,1);
  expose.allocate('invalid');assert.match(get('allocation').textContent,/Awaiting/);
  console.log('PASS isolated mismatches, journey guards, configuration and dependency matrices in memory');
  assert.deepEqual(expose.invalid,[],'Preset tuple outside contract domains');
}

fs.mkdirSync(out+'/phase2',{recursive:true});
if(process.argv.includes('--controllers-only')){exerciseControllers();process.exit(0);}
const browser=await puppeteer.launch({executablePath:CHROME,args:['--disable-gpu']});
const errors=[];
try {
  const p=await browser.newPage();
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if(r.method()==='GET' && (r.url().startsWith(origin+'/')||r.url().startsWith('data:')))return r.continue();
    errors.push('Unexpected request');r.abort();
  });
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status())});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  const motion=value=>p.emulateMediaFeatures([{name:'prefers-reduced-motion',value}]);
  const ready=()=>p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  const visit=async()=>{await p.goto(url,{waitUntil:'load'});await ready()};
  const size=async(width,height=900)=>{await p.setViewport({width,height});await ready()};
  const shot=async(sel,name)=>{
    await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await p.screenshot({clip:await (await p.$(sel)).boundingBox(),captureBeyondViewport:true,path:out+'/'+name+'.png'});
  };
  await motion('reduce');
  await visit();
  const text=sel=>p.$eval(sel,e=>e.textContent.trim());



  const rates=Function('return '+source.slice(source.indexOf('function rates'),source.indexOf('function health')))();
  for(const n of [-1,NaN,Infinity,1.1,11])assert.throws(()=>rates([10,n,10,1,10,1]));
  assert.deepEqual(rates([0,0,0,0,0,0]),[0,null,null,null]);
  const content=async()=>{
    const body=await text('.ma');
    for(const line of lines.slice(55).filter(Boolean)){
      if(line.startsWith('|---'))continue;
      for(const part of line.replace(/^#+ /,'').replaceAll('**','').replace(/\[(.*?)\]\(.*?\)/g,'$1').split('|')){
        if(part.includes(' or request'))continue;
        assert(body.includes(part.trim()),part);
      }
    }
    assert.deepEqual(await p.$$eval('.ma a:not(.crumb a)',as=>as.map(a=>[a.textContent,a.getAttribute('href')])),
      [63,169,171].flatMap(n=>[...lines[n].matchAll(/\[(.*?)\]\((.*?)\)/g)].map(m=>m.slice(1))));
    assert.equal((await p.$$('.ma [data-related]')).length,4);
    assert.equal((await p.$$('.ma>section')).length,11);
    assert.equal((await p.$$('.ma form,.ma iframe')).length,0);
    assert.equal((await p.$$('.faq-panel summary')).length,5);
  };
  await content();
  await p.evaluate(async()=>{
    const e=id=>document.getElementById('ma-'+id),t=id=>e(id).textContent;
    const ok=(x,msg)=>{if(!x)throw Error(msg||'Assertion failed');};
    const has=(id,s)=>ok(t(id).includes(s),id+' expected '+s+' in '+t(id));
    const select=(id,n)=>{e(id).selectedIndex=n;e(id).dispatchEvent(new Event('change'));};
    const input=(id,v)=>{e(id).value=v;e(id).dispatchEvent(new Event('input'));};
    const hit=(...ids)=>ids.forEach(id=>{ok(!e(id).disabled,id+' disabled');e(id).click();});
    const blocked=(...ids)=>ids.forEach(id=>ok(e(id).disabled,id+' enabled'));
    const init=t('retrieved');
    for(let i=0;i<3;i++){
      hit('pay-reset');select('provider',i);hit('submit','back');
      has('guest','unknown');blocked('provider','submit','retry');
      hit('lookup','lookup');
      if(!i){ok(t('guest').includes(t('desk')));has('counts','1 charges · 1 reservations');blocked('retry');}
      if(i===2){has('counts','unknown');blocked('retry');}
      if(i===1){
        has('counts','0 charges');hit('retry');has('payment-result','PAY-2048-02');blocked('submit','retry');
        hit('pay-reset');select('provider',1);hit('submit','lookup','held');select('availability',1);hit('recheck');blocked('retry','held');
        select('availability',0);hit('recheck','retry');has('payment-log','declined');
      }
    }
    hit('pay-reset');
    const ids=['freq','reuse','offline','feature','audience'];
    for(let i=0;i<3;i++){
      e('presets').children[i].click();
      ok(ids.map(id=>e(id).selectedIndex).join('')===['00000','11000','21111'][i]);
    }
    for(let i=0;i<72;i++){
      let x=i;
      const [f,r,o,d,a]=ids.map(id=>{const len=e(id).length,n=x%len;x=Math.floor(x/len);select(id,n);return n;});
      has('recommendation','Choose');hit('recommend','recommend');
      has('recommendation',o||d===2?'Technical':!f?'Mobile-friendly':r||d||a?'Mobile app':'Compare mobile');
    }
    hit('choice-reset');has('recommendation','Choose');
    hit('capture','close','open');blocked('save');hit('capture','save');blocked('send');
    hit('close');blocked('send');hit('open');select('job',1);has('queue','JOB-1042');
    select('signal',1);select('delivery',1);hit('send','close','open');has('queue','Failed');
    select('delivery',0);hit('send','close','open','mismatch');has('queue','Unconfirmed');has('upload-msg','Rejected');
    hit('send','close','open');blocked('send');has('queue','Confirmed');has('proof','6/6');
    has('upload-counts','3 attempts\nJOB-1042 · 1\nJOB-1043 · 0\nDuplicates · 0');
    hit('new-upload');has('proof','6/6');has('events','Attachments · 1');has('server','No attachment');
    select('job',1);blocked('capture');hit('upload-reset');has('proof','0/6');
    hit('capture','save');select('signal',1);select('delivery',2);hit('send');has('queue','Confirmed');hit('upload-reset');
    for(let i=0;i<4;i++){
      select('device',i>>1);select('language',i%2);
      ok(e('screen').dir===(i%2?'ltr':'rtl'));ok(e('screen').querySelector('bdi').textContent==='DXB-2048');
      has('screen','23');has('evidence','Unchecked');
      for(let m=0;m<8;m++){
        input('reference',m&1?'DXB-2048':'DXB2048');select('date',m&2?3:1);select('time',m&4?3:2);
        has('evidence','Read-back · Unchecked');hit('evaluate');has('evidence',m.toString(2).split('1').length-1+'/3');
      }
    }
    let copy;
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{copy=v;}}});
    hit('copy');await Promise.resolve();ok(copy==='DXB-2048');has('copied','succeeded');
    navigator.clipboard.writeText=async()=>{throw Error('Denied');};
    hit('copy');await Promise.resolve();has('copied','manually');
    e('mode').children[1].click();hit('insert');has('evidence','Simulated');hit('compare');has('evidence','Exact match');
    input('draft','DXB2048');hit('compare');has('evidence','Mismatch');has('evidence','3/3');
    hit('bi-reset');ok(!e('draft').value && !e('read').hidden);
    for(let i=0;i<16;i++){
      select('build',i&1);select('locale',(i>>1)&1);select('online',(i>>2)&1);select('reviewer',i>>3);
      hit('interrupt','shut','update','notice');blocked('interrupt','accept');
      if(i&4){hit('fetch');has('checks','unverified');blocked('accept');select('online',0);}
      hit('fetch','notice','fetch');
      has('release','Notification v1 · 15:00');has('release','Backend v2 · 16:30');
      has('checks',i&1?'5/5':'4/5');has('ledger',i&1?'transactions · 1':'TX-02');
      if((i&1)&&i>=8){hit('accept');select('reviewer',0);has('release','Accepted by Authorised owner');}
      blocked('accept');hit('new-life');has('release','No reservation');ok(e('build').selectedIndex===(i&1));
    }
    hit('life-reset');
    const role=n=>select('actor',n);
    const gates=mask=>{
      if(mask&4){role(1);hit('prepare');role(2);hit('verify');}
      for(let g=0;g<6;g++)if(mask&(1<<g)){role(g===1?0:3);hit('gate'+g);}
    };
    for(let platform=0;platform<2;platform++){
      select('store',platform);
      for(let m=0;m<64;m++){
        hit('clear-store');gates(m);role(0);
        ok(e('submit-store').disabled===(m!==63),'gates '+m);
      }
      for(let r=0;r<4;r++){role(r);ok(e('submit-store').disabled===!!r);}
      role(0);hit('submit-store');blocked('submit-store');
      for(let type=0;type<2;type++){
        select('outcome',type);hit('review');blocked('revise','publish');
        for(let scope=0;scope<3;scope++){
          select('scope-state',scope);role(0);
          if(scope===2){blocked('scope-state-apply');role(3);}
          hit('scope-state-apply');role(type);ok(e('revise').disabled===!scope);
        }
        hit('revise');blocked('submit-store');
        if(type){role(3);blocked('gate2');role(2);hit('verify');role(3);hit('gate2');has('listing','1.0.1');}
        else{has('listing','1.0.0 · metadata v2');role(3);hit('gate4');}
        role(0);hit('submit-store');
      }
      select('outcome',2);hit('review');has('ready','Await publication');hit('publish');blocked('publish');
      has('submissions','S3');has('submissions','S1');
    }
    hit('clear-store');select('store',0);has('ready','Publication confirmed');hit('reset-stores');has('ready','0/6');
    const expected=[['10000','12000','98%','70%','40%'],['4000','4800','99%','80%','45%'],['6000','7200','97.33%','63.33%','36.67%']];
    expected.forEach((row,i)=>{
      select('os',i);select('version',0);row.forEach(s=>has('kpi',s));has('kpi','+20%');
      select('version',1);has('kpi',row[0]);has('kpi','0 pp');
    });
    hit('reset-health');has('kpi','-12 pp');has('kpi','-1.2 pp');has('kpi','4100/5000 → 4200/6000');
    for(let issue=0;issue<3;issue++){
      select('ticket',issue);select('role',0);hit('investigate');
      for(let scope=0;scope<3;scope++){
        select('coverage',scope);
        if(scope===2){blocked('coverage-apply');select('role',2);}
        hit('coverage-apply');select('role',0);
        for(let mask=0;mask<8;mask++){
          for(let j=0;j<3;j++)if(e('item'+j).checked!==!!(mask&(1<<j)))hit('item'+j);
          ok(e('complete').disabled===!(scope&&mask===7));
        }
      }
      hit('complete');blocked('pass','resolve');select('role',1);hit('fail');has('support','0/3');
      select('role',0);hit('item0','item1','item2','complete');select('role',1);hit('pass');blocked('resolve');
      select('role',2);hit('resolve');select('os',issue);has('support','Authorised closure');
    }
    select('ticket',0);hit('reopen');has('support','0/3');has('tickets','Verified');hit('reset-health');
    ok(t('retrieved')===init && !localStorage.length && !sessionStorage.length);
  });
  console.log('PASS payment, 72 decisions, sync FT01–06, bilingual, 16 lifecycle decisions, store 128/8/12/6, analytics 6, support 72');

  await visit();
  const rows=await p.$$('.faq-panel summary');
  assert(await p.$('.faq-panel details:first-child[open]'));
  for(const row of rows){
    await row.focus();await p.keyboard.press('Space');
    if(!await p.$('.faq-panel details[open]'))await p.keyboard.press('Enter');
    assert.equal((await p.$$('.faq-panel details[open]')).length,1);
    assert(await row.evaluate(e=>e.parentNode.open&&getComputedStyle(e.parentNode).backgroundColor==='rgb(20, 33, 61)'&&getComputedStyle(e).outlineStyle!=='none'));
  }
  await p.keyboard.press('Enter');assert(!await p.$('.faq-panel details[open]'));

  await visit();
  const invalidPresets=await p.evaluate(controls,cases);
  const captureState=async(unit,label,actions)=>{
    await p.evaluate(actions=>{
      for(const action of actions){
        const [id,n]=action.split('='),node=document.getElementById('ma-'+id);
        if(node.disabled)throw Error('Blocked '+id);
        if(n===undefined)node.click();
        else{node.selectedIndex=Number(n);node.dispatchEvent(new Event('change'));}
      }
    },actions);
    await ready();
    await shot('#ma-'+unit,'phase2/'+label);
  };
  await size(1440);await visit();
  await captureState('upload','04-recovery',['capture','save','close','open','job=1','signal=1','delivery=1','send','delivery=0','send','mismatch','send']);
  for(const i of [1,2,3,4,5])await captureState('native','05-'+i,['preset='+i,'decide']);
  await captureState('estimate','06-base',['check']);
  await captureState('estimate','06-expanded',['req0','req1','req2','req3','probe=11','check','compare-pay','compare-check']);
  for(let i=0;i<4;i++)await captureState('arch','07a-'+i,['journey-reset','journey='+i,...Array([4,6,6,4][i]).fill('advance')]);
  await captureState('retail','07a-stock',['allocate']);
  await captureState('amend','07b-denial',['own','op1']);
  await captureState('amend','07b-conflict',['api-reset','current','op1','op2','person=1','op3']);
  await captureState('amend','07b-slot',['api-reset','available','op1','op2','person=1','op3','op4']);
  await captureState('amend','07b-committed',['api-reset','op1','op2','person=1','op3','op4','op5','person=2','op6','person=1','op7','receipt=1','op8']);
  await captureState('amend','07b-recovered',['receipt=0','op8','op8','person=2','op9','person=1']);
  await visit();
  await p.focus('#ma-decide');await p.keyboard.press('Enter');
  assert.match(await text('#ma-direction'),/Flutter/);
  assert(await p.$eval('#ma-decide',e=>getComputedStyle(e).outlineStyle!=='none'));
  assert(await p.$$eval('.ma-studio .ma-trace path',nodes=>nodes.every(n=>getComputedStyle(n).animationName==='none')));
  await motion('no-preference');await visit();
  for(const [unit,time] of [['native','3.2s'],['estimate','3.6s'],['arch','3.8s'],['amend','3.6s']]){
    await p.$eval('#ma-'+unit,e=>e.scrollIntoView({behavior:'instant'}));
    await p.waitForSelector('#ma-'+unit+'.ma-enter');
    assert.equal(await p.$eval('#ma-'+unit+' .ma-trace path',e=>getComputedStyle(e).animationDuration),time);
  }
  await motion('reduce');
  const audit=async w=>{
    const findings=await p.evaluate(async()=>(await window.axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]));
    console.log('Axe',w,JSON.stringify(findings));
    assert(findings.every(([rule,nodes])=>rule==='region'&&nodes.every(n=>n==='.wa__text'||w<768&&n==='.sticky')));
    return findings;
  };
  async function geometry(w){
    const problems=await p.evaluate(()=>{
      const issues=[];
      if(document.documentElement.scrollWidth>innerWidth)issues.push('page');
      for(const e of document.querySelectorAll('.ma *')){
        if(!e.clientWidth)continue;
        const r=e.getBoundingClientRect();
        if(r.left<-.5||r.right>innerWidth+.5||e.scrollWidth>e.clientWidth+2)issues.push(e.id||e.className||e.tagName);
        if(e.matches('button,select,summary,.btn')&&r.height<44)issues.push('target '+e.id);
      }
      return issues;
    });
    assert.deepEqual(problems,[],w+' geometry '+problems);
  }
  const evidence=[];
  for(const w of widths){
    await size(w);await visit();await geometry(w);
    await p.evaluate(()=>{
      for(const [id,ratios] of [['native',[.4,.6]],['estimate',[.6,.4]],['arch',[.62,.38]],['amend',[.3,.3,.4]]]){
        const grid=document.querySelector('#ma-'+id+' .ma-split');
        const boxes=[...grid.children].map(e=>e.getBoundingClientRect());
        const total=boxes.reduce((s,r)=>s+r.width,0);
        boxes.forEach((r,i)=>{
          if(innerWidth>960?Math.abs(r.width/total-ratios[i])>.01:i&&r.top<boxes[i-1].bottom)
            throw Error(id+' proportions at '+innerWidth);
        });
      }
      if(document.querySelectorAll('.ma-map path').length!==5)throw Error('Expected five logical connections');
    });
    const obscured=await p.evaluate(()=>{
      const blocked=[];
      for(const e of document.querySelectorAll('.ma :is(button,summary,a,select,input)')){
        if(!e.clientWidth||e.disabled)continue;
        e.scrollIntoView({block:'center',behavior:'instant'});
        const r=e.getBoundingClientRect();
        if(!e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))blocked.push(e.id||e.tagName);
      }
      window.scrollTo({top:0,behavior:'instant'});
      return blocked;
    });
    assert.deepEqual(obscured,[],w+' sticky clearance '+obscured);
    await p.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    const findings=await audit(w);
    const height=await p.evaluate(()=>document.documentElement.scrollHeight);

    if([1440,768,390,320].includes(w)){
      await p.screenshot({fullPage:true,path:out+'/phase2/'+w+'-full.png'});
      for(const unit of ['payment','product','feasibility','platform','scope','backend','testing','maintenance','consult'])await shot('#ma-'+unit,w+'-'+unit);
      await shot('#faqs',w+'-faq');
    }
    await p.evaluate(()=>{
      for(const id of ['retrieve','submit','lookup','recommend','capture','save','evaluate','interrupt','investigate'])document.getElementById('ma-'+id).click();
    });
    await p.evaluate(()=>{
      const hit=id=>document.getElementById('ma-'+id).click();
      ['decide','req0','req1','req2','req3','check','advance','allocate','op1','op2'].forEach(hit);
    });
    await geometry(w);
    await p.evaluate(()=>document.documentElement.dir='rtl');
    await geometry(w);
    evidence.push({width:w,height,findings,rtl:true});
  }
  fs.writeFileSync(out+'/responsive.json',JSON.stringify(evidence,null,2));
  await p.setViewport({width:390,height:840,hasTouch:true});await visit();
  for(const id of ['estimate-reset','node4','op1','upload-reset']){
    await p.tap('#ma-'+id);
    assert(await p.$eval('#ma-'+id,e=>e.getBoundingClientRect().height>=44));
  }
  await p.tap('#ma-decide');assert.match(await text('#ma-direction'),/Flutter/);await p.tap('#ma-retrieve');assert((await text('#ma-retrieved')).includes('DXB-2048'));
  await p.tap('#ma-capture');assert((await text('#ma-camera')).includes('Temporary'));
  await p.setJavaScriptEnabled(false);await p.goto(url);await content();
  assert(await p.evaluate(()=>[...document.querySelectorAll('.ma button,.ma input,.ma select')].every(e=>!e.getClientRects().length)));
  await p.click('#faqs details:nth-child(2) summary');assert(await p.$('#faqs details:nth-child(2)[open]'));
  await p.setViewport({width:320,height:840,hasTouch:true});await geometry(320);
  assert.deepEqual(errors,[]);
  const ids=[...contract.matchAll(/^- (MA0[4567]-V\d\d) /gm)].map(m=>m[1]);
  assert.equal(new Set(ids).size,130);
  console.log('PASS content, 14 widths, axe, geometry, motion, RTL, touch, keyboard, no JS and console');
  const results=Object.fromEntries(ids.map(id=>[id,'grouped coverage, see test and contract']));
  const presetIds=['BOEK','ISEK','AODK','BODK','AXEK','BSMU'];
  invalidPresets.forEach(k=>{results['MA05-V'+(13+presetIds.indexOf(k))]='FAILED '+k;});
  fs.writeFileSync(out+'/phase2/register.json',JSON.stringify(results,null,2));
  assert.deepEqual(invalidPresets,[],'All six preset tuples');
  console.log('PASS editorial, FAQ, consultation, 14 widths, RTL, axe, touch, keyboard, reduced motion and no script');
} finally {await browser.close()}
