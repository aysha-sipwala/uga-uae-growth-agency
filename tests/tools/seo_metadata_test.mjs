import assert from 'node:assert/strict';
import fs from 'node:fs';
import {services} from '../../service-routes.mjs';
import {metadata, organization, publication, reviewRobots, staticHead} from '../../seo.mjs';

const read = file => fs.readFileSync(file,'utf8');
const origin = 'https://agency.example';
const policy = {environment:'production',origin,approvedPaths:new Set()};
const release = {visibility:'published',indexable:true};
const routes = [
  {kind:'home',path:'/',source:'public/index.html'},
  ...services.map(({path,source})=>({kind:'service',path,source})),
  {kind:'about',path:'/about-us/',source:'pages/about-us.html'}
];
const clean = html => html.replace(/<!--[\s\S]*?-->/g,'');
function checkReview(html) {
  const head = clean(html.split('</head>')[0]);
  assert.equal(head.match(/<title>/g)?.length,1);
  assert.equal(head.match(/name="description"/g)?.length,1);
  assert.equal(head.match(/name="robots"/g)?.length,1);
  assert(head.includes(reviewRobots));
  assert(!/canonical|og:url|og:image|application\/ld\+json|googletagmanager|google-site-verification/i.test(head));
}
function checkPublished(head,route) {
  const url = origin+route.path;
  for(const key of ['<title>','name="description"','rel="canonical"','name="robots"',
    'property="og:title"','property="og:description"','name="twitter:card"','application/ld+json']){
    assert.equal(head.split(key).length,2,key);
  }
  assert(head.includes('rel="canonical" href="'+url+'"'));
  assert(head.includes('property="og:url" content="'+url+'"'));
  assert(!head.includes('noindex'));
  const nodes = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const byType = type => nodes.find(n=>n['@type']===type);
  assert.deepEqual(byType('Organization'),organization(origin));
  assert.equal(byType('WebSite').publisher['@id'],origin+'/#organization');
  assert.equal(new Set(nodes.map(n=>n['@id'])).size,nodes.length);
  const web = nodes.find(n=>n['@id']===url+'#webpage');
  assert.equal(web.url,url);
  if(route.kind!=='home')assert.equal(byType('BreadcrumbList').itemListElement.at(-1).item,url);
  if(route.kind==='service')assert.equal(byType('Service').provider['@id'],origin+'/#organization');
  if(route.kind==='about')assert.equal(web['@type'],'AboutPage');
  if(route.kind==='article')assert.equal(byType('BlogPosting').mainEntityOfPage['@id'],web['@id']);
  if(route.kind==='archive')assert.equal(web['@type'],'CollectionPage');
}
for(const route of routes){
  const source = read(route.source);
  const head = route.kind==='home'?source.split('<head>')[1].split('</head>')[0]:source.split('<!-- CONTENT -->')[0];
  const label = source.match(/aria-current="page">([^<]+)</)?.[1]?.replaceAll('&amp;','&');
  assert.throws(()=>staticHead(head,{...route,label,...release},policy));
  policy.approvedPaths.add(route.path);
  const rendered = staticHead(head,{...route,label,...release},policy);
  checkPublished(rendered,route);
  assert(!rendered.includes('og:image'));
  assert.throws(()=>staticHead(head,route,policy));
  assert.throws(()=>staticHead(head+reviewRobots,route));
  assert.throws(()=>staticHead(head+'<title>duplicate</title>',route));
}
const example = {...release,kind:'article',path:'/blog/test-post/',title:'A & B',label:'Test',
  description:'"</script><script>bad</script>',approvedImage:'/assets/social/test.webp'};
for(const path of ['/blog/','/blog/category/grow/','/blog/author/example/','/blog/page/2/',
  '/blog/category/grow/page/10/','/blog/author/example/page/2/',example.path]){
  const page = {...example,path,kind:path===example.path?'article':'archive'};
  policy.approvedPaths.add(path);
  assert.deepEqual(publication(page,policy),{canonical:origin+path,family:path===example.path?'post':'page'});
  const html = metadata(page,policy);
  checkPublished(html,page);
  assert(html.includes('A &amp; B')&&!html.includes('<script>bad'));
  assert(html.includes(origin+example.approvedImage));
}
for(const path of ['/admin/','/blog/admin/','/blog/preview/','/blog/drafts/','/blog/../','/blog/%2e/','//bad/','/blog/test/?id=1']){
  policy.approvedPaths.add(path);
  assert.throws(()=>metadata({...example,path},policy),/Invalid SEO route/);
}
for(const visibility of ['draft','private','review','unpublished',undefined]){
  assert.throws(()=>metadata({...example,visibility},policy));
}
for(const bad of [undefined,'http://agency.example','https://localhost','https://x.onrender.com',origin+'/page/',origin+'?unsafe']){
  assert.throws(()=>metadata(example,{...policy,origin:bad}));
}
assert.throws(()=>metadata({...example,indexable:false},policy));
assert.throws(()=>metadata({...example,approvedImage:'/review/secret.webp'},policy));
for(const route of [{kind:'collection',path:'/portfolio/'},...Array.from({length:8},(_,i)=>({kind:'study',path:'/portfolio/study-0'+(i+1)+'/'}))]){
  policy.approvedPaths.add(route.path);
  assert.throws(()=>metadata({...example,...route},policy),/Portfolio remains private/);
}
assert.equal(publication({...example,visibility:'review'}),null);
assert.throws(()=>metadata(example,{environment:'production',origin}));
const outputs=['public','tests/.out/website-integration-preview','tests/.out/about-us-preview',
  ...services.filter(s=>s.individual).map(s=>'tests/.out/'+s.slug+'-preview'),
  'tests/.out/portfolio-preview'];
if(fs.existsSync('tests/.out/portfolio-pf06r4-review'))outputs.push('tests/.out/portfolio-pf06r4-review');
let checked=0;
for(const root of outputs){
  const files=fs.readdirSync(root,{recursive:true}).filter(p=>p.endsWith('.html'));
  assert.equal(files.length,root==='public'?2:root.includes('portfolio')?26:root.includes('integration')?16:3);
  const titles=new Set(),descriptions=new Set();
  for(const file of files){
    const html=read(root+'/'+file);
    checkReview(html);
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    descriptions.add(html.match(/name="description"\s+content="([^"]+)"/)[1]);
    assert.equal(html.match(/<h1[ >]/g)?.length,1);
    checked++;
  }
  assert.equal(titles.size,files.length);
  assert.equal(descriptions.size,files.length);
}
console.log('PASS',checked,'review documents, 17 in-memory page heads, 7 dynamic fixtures and 9 private publication denials');
