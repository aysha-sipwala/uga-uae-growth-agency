// Run from the repository root with the integrated preview served on 8015.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {services,validate} from '../../service-routes.mjs';
const root='tests/.out/website-integration-preview';
const evidence='tests/.out/website-integration/wi-02';
const base='http://localhost:8015';
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','');
const save=(n,data)=>fs.writeFileSync(evidence+'/'+n+'.json',JSON.stringify(data,null,2)+'\n');
const files=dir=>fs.readdirSync(dir,{recursive:true}).filter(n=>fs.statSync(path.join(dir,n)).isFile()).map(n=>n.replaceAll('\\','/')).sort();
const hash=b=>createHash('sha256').update(b).digest('hex');
const manifest=dir=>Object.fromEntries(files(dir).map(f=>[f,hash(fs.readFileSync(dir+'/'+f))]));
const home=read('public/index.html');
fs.mkdirSync(evidence,{recursive:true});
validate(services,home);
const invalid=[['slug','../bad'],['path','https://invalid.example/'],['category','Other'],['id','02'],['option','Other'],['source','../test'],['conversion','other'],['assets',['js/main.js']],['policy','allow'],['production',false]];
for(const [field,value] of invalid) {
  const copy=structuredClone(services);
  copy[0][field]=value;
  assert.throws(()=>validate(copy,home));
}
assert.throws(()=>validate(services.slice(1),home));
save('registry',{services,invalidRejected:invalid.length+1});
const env={...process.env};
delete env.WEB3FORMS_ACCESS_KEY;
const build=(cwd,...flags)=>execFileSync(process.execPath,['build-pages.mjs',...flags],{cwd,env,stdio:'pipe'});
const before=manifest('public');
build('.','--preview-integrated');
const inventory=manifest(root);
build('.','--preview-integrated');
assert.deepEqual(manifest(root),inventory);
assert.deepEqual(manifest('public'),before);
const fixture=fs.mkdtempSync(evidence+'/normal-');
const put=(f,body)=>{fs.mkdirSync(path.dirname(fixture+'/'+f),{recursive:true});fs.writeFileSync(fixture+'/'+f,body)};
for(const file of ['build-pages.mjs','service-routes.mjs','seo.mjs','public/index.html','pages/growth-strategy.html'])put(file,fs.readFileSync(file));
build(fixture);
assert.deepEqual(manifest(fixture+'/public'),Object.fromEntries(Object.entries(before).filter(([p])=>p.endsWith('.html'))));
for(const flags of [['--preview-integrated','--preview-seo'],['--preview-integrated','--preview-integrated'],['--unknown'],['--preview-release']]){
  assert.throws(()=>build(fixture,...flags),/exactly one/);
}
for(const group of [...services.slice(1).map(s=>[s]),services.slice(1)]){
  put('public/index.html',home.replace('<div class="directory__foot">',group.map(s=>'<a href="'+s.path+'">test</a>').join('')+'<div class="directory__foot">'));
  assert.throws(()=>build(fixture),/preview-only/);
}
put('public/index.html',home);
put('public/services/seo/index.html','stale');
assert.throws(()=>build(fixture),/stale production/);
const broken=fs.mkdtempSync(evidence+'/negative-');
for(const f of ['build-pages.mjs','service-routes.mjs','seo.mjs'])fs.copyFileSync(f,broken+'/'+f);
fs.cpSync('pages',broken+'/pages',{recursive:true,filter:f=>!f.endsWith('-insight.html')});
fs.cpSync('public',broken+'/public',{recursive:true,filter:f=>!f.endsWith('web3forms-config.js')&&!f.endsWith('services')});
const fail=pattern=>assert.throws(()=>build(broken,'--preview-integrated'),pattern);
const withMissing=(file,pattern)=>{
  const original=broken+'/'+file;
  fs.renameSync(original,original+'.missing');
  try{fail(pattern)}finally{fs.renameSync(original+'.missing',original)}
};
withMissing('pages/seo.html',/seo.html/);
withMissing('public/js/ai-automation.js',/ai-automation.js/);
fs.writeFileSync(broken+'/public/index.html',home.replace('<!-- FOOTER -->',''));
fail(/Missing shared layout marker/);
fs.writeFileSync(broken+'/public/index.html',home);
fs.mkdirSync(broken+'/'+root,{recursive:true});
fs.writeFileSync(broken+'/'+root+'/unknown.html','stale');
fail(/Unexpected or linked preview file/);
save('production',{unchanged:true,normal:['/','/services/growth-strategy/'],attempts:15,conflicts:4,staleSEO:'rejected',repeatBuild:'identical'});
const urls=['/',...services.map(s=>s.path)];
const docs=new Map();
const text=s=>s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim();
const signatures=['seo','website-development'].map(slug=>{
  const snippet=read('pages/'+slug+'-insight.html').trim();
  assert(read('tests/.out/'+slug+'-preview/services/'+slug+'/index.html').includes(snippet));
  return snippet;
});
const assets=Object.keys(inventory);
assert.deepEqual(assets.filter(n=>n.endsWith('.html')),urls.map(u=>u.slice(1)+'index.html').sort());
assert.equal(read(root+'/js/web3forms-config.js'),'');
for(const f of assets){
  const response=await fetch(base+'/'+f,{redirect:'error'});
  assert.equal(response.status,200,f);
  assert.equal(hash(Buffer.from(await response.arrayBuffer())),inventory[f],f);
}
for(const folder of [root,'public']){
  for(const file of files(folder)){
    assert(!/\.(md|map|json|env|mjs)$|client-content|insight\.html/.test(file),file);
    if(!/\.(html|js|css|svg)$/.test(file)||file.endsWith('web3forms-config.js'))continue;
    const source=read(folder+'/'+file);
    for(const signature of signatures)assert(!source.includes(signature),file);
    assert(!/RESTRICTED_TEST_SENTINEL|<section class="seo-block seo-project"|69 active users|1 minute 37 seconds|BEGIN PRIVATE KEY/.test(source),file);
  }
}
save('assets',inventory);
const report=[],references=[],anchors=[],contacts=[];
const approvedTargets=['7 4 2 5 6 3','11 12 4 5 6','10 4 6 5','2 7 10 6 3','9 10 11','15 4 13 3','8 3 10','10 11 6 7 5 2','8 14 13 5','11 6 3 4 5','8 6 13 12 2','13 2 3 5 14','6 15 9 14','8 9 13 12','6 13 4'];
for(const [i,route] of urls.entries()){
  const s=services[i-1];
  const response=await fetch(base+route,{redirect:'error'});
  const doc=(await response.text()).replaceAll('\r','');
  assert.equal(response.status,200);
  assert.equal(doc,read(root+route+'index.html'));
  if(i)assert.equal((await fetch(base+route.slice(0,-1))).url,base+route);
  const source=i?read(s.source):home;
  for(const tag of ['title','h1']){
    const pattern=new RegExp('<'+tag+'\\b[^>]*>[\\s\\S]*?</'+tag+'>','g');
    assert.equal((tag==="title"?doc.split("</head>")[0]:doc).match(pattern).length,1);
    assert.deepEqual((tag==="title"?doc.split("</head>")[0]:doc).match(pattern),(tag==="title"?source.split("<!-- CONTENT -->")[0].split("</head>")[0]:source).match(pattern));
  }
  assert.deepEqual(doc.match(/<meta name="robots"[^>]*>/g),['<meta name="robots" content="noindex, nofollow">']);
  assert(!doc.includes('data-related='));
  assert.equal((doc.match(/<form\b/g)||[]).length,!i?2:i<=5?1:0);
  for(const asset of services.flatMap(t=>t.assets))assert.equal(doc.includes('"/'+asset+'"'),!!s?.assets.includes(asset),route+asset);
  const menu=doc.split('id="directory"')[1].split('directory__foot')[0];
  assert.deepEqual([...menu.matchAll(/href="(\/services\/[^"]+)"/g)].map(x=>x[1]),urls.slice(1));
  assert.equal((menu.match(/aria-current="page"/g)||[]).length,i?1:0);
  if(i)assert(menu.includes('aria-current="page" href="'+route+'"'));
  else for(const t of services)assert(doc.includes('id="svc-'+t.card+'"><a href="'+t.path+'">'));
  assert(doc.includes('class="nav__portfolio" role="link" aria-disabled="true"'));
  if(i===1)assert(doc.includes('class="pending-summary" role="link" aria-disabled="true"'));
  const expected=[...source.matchAll(/<span data-related="([^"]+)">([^<]+)<\/span>/g)];
  if(i){
    assert.deepEqual(expected.map(x=>x[1]),approvedTargets[i-1].split(' ').map(n=>urls[Number(n)]));
    const briefDir='client-content/service-pages-revised/';
    const brief=read(briefDir+fs.readdirSync(briefDir).find(f=>f.startsWith('UGA-'+s.id+'-')&&f.endsWith('-Final.md')));
    const external=[...source.matchAll(/href="(https:[^"]+)"/g)].map(x=>text(x[1]));
    const bookings=external.filter(t=>t.startsWith('https://calendly.com/connect-uaegrowthagency/30min?'));
    const messages=external.filter(t=>t.startsWith('https://wa.me/917859951965?text='));
    assert.equal(bookings.length,i<=5?1:2);
    assert.equal(messages.length,1);
    assert(external.every(link=>brief.includes(link)&&doc.includes(link.replaceAll('&','&amp;'))));
    assert(bookings.every(link=>new URL(link).searchParams.get('utm_campaign')===s.slug));
    assert(new URL(messages[0]).searchParams.get('text').endsWith(' '));
    assert(doc.includes('href="/#final-form"')&&doc.includes('href="/#services"'));
    assert(doc.includes('href="/#blueprint-form"'));
    contacts.push({route,bookings:bookings.length,messageMatchesBrief:true,option:s.option});
  }
  for(const match of home.matchAll(/href="((?:mailto:|tel:|https:)[^"]+)"/g)) assert(doc.includes(match[0]));
  for(const x of expected){
    assert(doc.includes('<a class="related-service" href="'+x[1]+'">'+x[2]+'</a>'));
    references.push({route,line:source.slice(0,x.index).split('\n').length,label:text(x[2]),to:x[1],state:'activated'});
  }
  if(i)for(const x of source.matchAll(/<a\b[^>]*href="(\/services\/[^"]+)"[^>]*>(.*?)<\/a>/g)){
    assert(doc.includes(x[0]));
    references.push({route,label:text(x[2]),to:x[1],state:'preserved'});
  }
  docs.set(route,doc);
  report.push({route,http:response.status,title:doc.match(/<title>(.*?)<\/title>/)[1],robots:'noindex, nofollow',menu:15,forms:doc.split('<form ').length-1});
}
assert.equal((await fetch(base+'/services/unknown-service/')).status,404);
assert.equal(references.filter(x=>x.state==='activated').length,66);
assert.equal(references.length,68);
for(const [route,doc] of docs){
  for(const [,href,label] of doc.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)){
    const url=new URL(text(href),base+route);
    const internal=url.origin===base;
    if(internal){
      assert(docs.has(url.pathname),href);
      if(url.hash)assert(docs.get(url.pathname).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),href);
    } else assert(['mailto:','tel:'].includes(url.protocol)||['https://calendly.com','https://wa.me'].includes(url.origin));
    anchors.push({route,label:text(label),destination:internal?href:url.hostname||url.protocol,internal});
  }
}
save('routes',report);
save('context',references);
save('destinations',contacts);
save('anchors',anchors);
console.log({routes:docs.size,assets:assets.length-16,links:anchors.length,internal:anchors.filter(a=>a.internal).length,context:references.length});
