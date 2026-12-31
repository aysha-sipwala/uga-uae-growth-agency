// Separate entry point so neither the normal nor the frozen preview builder can publish this collection.
import fs from 'node:fs';
import path from 'node:path';
import {services} from './service-routes.mjs';
import {fixtures,select,related,rankRelated,categories,evidence} from './pages/portfolio/fixtures.mjs';
// Private rendering is an in-memory step. Only the validating Python driver writes that output.
const review=process.argv[2]==='--render-review';
if(process.argv.length!==3||(!review&&process.argv[2]!=='--preview-portfolio'))throw Error('Local preview flag required');
const root='tests/.out/portfolio-preview', wi='tests/.out/website-integration-preview', au='tests/.out/about-us-preview';
const read=file=>fs.readFileSync(file,'utf8');
const files=new Map();
const put=(file,body)=>{
  if(!/^[a-z0-9_.\/-]+$/i.test(file)||file.includes('..')||files.has(file))throw Error('Unexpected output '+file);
  files.set(file,body);
};
const paths=['/',...services.map(x=>x.path)];
const page=(dir,url)=>read(dir+url+'index.html');
const reference=page(wi,paths[1]);
const about=page(au,'/about-us/');
const main='<main id="top" tabindex="-1">';
if(!about.includes('noindex, nofollow')||!reference.includes('noindex, nofollow'))throw Error('Expected protected preview inputs');
const shell=reference.slice(reference.indexOf('<body>'),reference.indexOf(main)+main.length)
  .replace('aria-current="page" href="/services/growth-strategy/"','href="/services/growth-strategy/"')
  .replaceAll('href="#get-your-uae-growth-blueprint"','href="/#final-form"');
const footer=about.slice(about.indexOf('</main>'));
const connect=(html,current=false)=>{
  const marker=/<span class="nav__portfolio"[^>]*>Portfolio[\s\S]*?<\/span>/;
  if(!marker.test(html))throw Error('Missing shared Portfolio slot');
  return html.replace(marker,'<a class="nav__portfolio" href="/portfolio/"'+(current?' aria-current="page"':'')+'>Portfolio</a>');
};
for(const url of paths)put(url.slice(1)+'index.html',connect(page(wi,url)));
put('about-us/index.html',connect(about.slice(0,about.indexOf('<body>'))+shell+about.split(main)[1])
  .replace(/<span class="au-unavailable"[^>]*>Explore Our Work[\s\S]*?<\/span>/,'<a class="btn btn--primary" href="/portfolio/">Explore Our Work</a>'));
for(const dir of [wi,au]){
  for(const name of fs.readdirSync(dir,{recursive:true})){
    const f=path.join(dir,name),key=name.replaceAll('\\','/');
    if(!fs.lstatSync(f).isFile()||key.endsWith('.html')||key==='js/web3forms-config.js')continue;
    if(dir===au&&!/^(css\/about-us\.css|images\/about-us\/(pallav|ritik)-(320|640|960)\.webp)$/.test(key))continue;
    if(!/^(assets|images|img|fonts|css|js)\//.test(key)||!/\.(woff2|txt|css|js|jpg|png|svg|avif|webp)$|\/LICENSE$/.test(key))throw Error('Unexpected asset '+key);
    const original=path.join('public',key);
    if(!fs.existsSync(original)||!fs.lstatSync(original).isFile())throw Error('Unrecognised preview asset');
    if(key!=='css/styles.css'&&!fs.readFileSync(f).equals(fs.readFileSync(original)))throw Error('Unapproved derivative '+key);
    put(key,fs.readFileSync(f));
  }
}
put('js/web3forms-config.js','');
for(const ext of ['css','js'])put(ext+'/portfolio.'+ext,read('pages/portfolio/portfolio.'+ext));
const input=review ? JSON.parse(fs.readFileSync(0,'utf8')) : null;
const projects=review ? input.projects : select(fixtures,'local'),studies=projects.filter(p=>p.question);
const link=p=>'/portfolio/'+p.id+'/';
const icon=id=>'<svg aria-hidden="true" width="22" height="22" class="icon"><use href="#i-'+id+'"/></svg>';
const tags=p=>p.tags.map(i=>categories[i]).join(' · ');
const title=(k,h,info='')=>'<div class="pf-k">'+k+'</div><h2>'+h+'</h2>'+(info?'<p>'+info+'</p>':'');
const section=(id,theme,inner)=>'<section id="'+id+'" class="pf-'+theme+'"><div class="wrap">'+inner+'</div></section>';
const split=(a,b)=>'<div class="pf-split"><div>'+a+'</div><div>'+b+'</div></div>';
const btn=(url,label,style='primary')=>'<a class="btn btn--'+style+'" href="'+url+'">'+label+'</a>';
const press=(label,active=false)=>'<button type="button" aria-pressed="'+active+'">'+label+'</button>';
const groups=(labels,name)=>'<div class="pf-tabs" role="group" aria-label="'+name+'">'+labels.map((t,i)=>press(t,!i)).join('')+'</div>';
const notice='<span class="pf-note">'+(review?'Private review · Attribution and publication pending':'Illustrative preview · No client work or results shown')+'</span>';
const crumb=p=>'<nav aria-label="Breadcrumb"><a href="/">Home</a> / '+(p?'<a href="/portfolio/">Portfolio</a> / '+p.title:'Portfolio')+'</nav>';
if(!read('public/index.html').includes('id="services"'))throw Error('Missing service directory');
const call=page(wi,paths[15]).match(/https:\/\/calendly.com\/connect-uaegrowthagency\/30min\?[^"]+/)[0].replace('utm_campaign=ai-automation','utm_campaign=portfolio');
const chat=reference.match(/<a[^>]*class="wa"[^>]*href="([^"]+)"/)?.[1]||read('public/index.html').match(/href="(https:\/\/wa.me\/[^"]+)"/)[1];
if(new URL(call).origin!=='https://calendly.com'||new URL(chat).origin!=='https://wa.me')throw Error('Unexpected provider');
const actions='<div class="pf-actions"><a class="btn btn--primary" target="_blank" rel="noopener noreferrer" href="'+call+'">Book a Free Growth Call '+icon('arrow-up-right')+'</a><a class="btn btn--secondary" target="_blank" rel="noopener noreferrer" href="'+chat+'">'+icon('whatsapp-logo')+' Connect on WhatsApp</a></div>';
const colors=['#d78a40','#6c9da9','#627f9b','#b66549','#6d9784','#7777a0','#cd846b','#658da2','#b48157','#7899a2','#9b695e','#796995'];
// Original geometric prints deliberately contain no screens, logos or performance data.
function print(i){
  const tone=colors[i],paper='#fff3d8',ink='#14213d',gold='#fca311';
  const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
  const variants=[
    '<circle cx="545" cy="159" r="88" fill="'+paper+'"/>'+repeat(9,j=>'<path fill="'+(j%2?ink:paper)+'" opacity="'+(.52+j*.05)+'" d="M'+(j*93-80)+' 620v-300l130 -'+(120+j*12)+'v510Z"/>'),
    repeat(10,j=>'<rect x="'+(j*38-30)+'" y="'+(j*34+10)+'" width="'+(860-j*76)+'" height="720" rx="'+(380-j*36)+'" fill="'+[ink,tone,paper,tone][j%4]+'"/>'),
    repeat(14,j=>'<ellipse cx="400" cy="300" rx="'+(390-j*26)+'" ry="165" transform="rotate('+(j*13)+' 400 300)" fill="none" stroke="'+(j%3?paper:ink)+'" stroke-width="12"/>'),
    repeat(24,j=>'<path transform="rotate('+15*j+' 400 310)" fill="'+(j%3?paper:ink)+'" d="M400 280L370 -80H460Z"/>')+'<circle cx="400" cy="310" r="155" fill="'+tone+'"/>',
    repeat(8,j=>'<path stroke="'+[paper,ink,tone][j%3]+'" stroke-width="50" fill="none" d="M-50 '+(620-j*68)+' Q200 '+(80-j*36)+' 430 '+(430-j*60)+'T870 '+(120-j*35)+'"/>'),
    repeat(16,j=>'<rect x="185" y="85" width="430" height="430" transform="rotate('+(j*7)+' 400 300) scale('+(1-j*.032)+')" fill="'+(j%2?ink:tone)+'" stroke="'+paper+'" stroke-width="4"/>')
  ];
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="'+tone+'"/><g transform="'+(i>=6?'translate(800 0) scale(-1 1)':'translate(0 0)')+'">'+variants[i%6]+'</g><circle cx="400" cy="300" r="36" fill="'+gold+'"/></svg>';
}
if(!review)projects.forEach((p,i)=>put('art/'+p.id+'.svg',print(i)));
const image=review ? (p,early=false,i=0)=>{
  const a=p.art[i];
  return '<img width="'+a.w+'" height="'+a.h+'" src="/'+(early&&a.hero?a.hero:a.small)+'" data-full="/'+a.src+'" alt="'+p.title+' · '+a.label+'" '+(early?'fetchpriority="high"':'loading="lazy"')+'>';
} : (p,early=false)=>'<img width="800" height="600" src="/art/'+p.id+'.svg" alt="Abstract geometric study for '+p.title.toLowerCase()+'" '+(early?'fetchpriority="high"':'loading="lazy"')+'>';
const card=p=>'<article data-tags="'+p.tags.join(' ')+'" data-industry="'+p.industry+'">'+(review?'<div class="pf-frame" style="--iw:'+p.art[0].w+'px;--ih:'+p.art[0].h+'px">'+image(p)+'</div>':image(p))+'<small>'+p.industry+' · '+p.market+'</small><h3>'+p.title+'</h3><p>'+tags(p)+'</p>'+(p.question?'<a href="'+link(p)+'">View case study '+icon('arrow-right')+'</a>':'<button data-view>'+(review?'View capture':'View illustration')+' '+icon('arrow-up-right')+'</button>')+'</article>';
const cards=ps=>'<div class="pf-cards">'+ps.map(card).join('')+'</div>';
const markets=['UAE','International'];
const story=p=>'<article class="pf-story" data-id="'+p.id+'">'+image(p)+'<div><small>'+p.industry+' · '+p.market+'</small><h3>'+p.title+'</h3><strong>'+tags(p)+'</strong><p>'+p.question+'</p><p>'+(review?'Source material · Attribution pending':'Illustrative scope only. Client evidence withheld.')+'</p>'+btn(link(p),'View case study '+icon('arrow-right'))+'</div></article>';
function landing(){
  const mosaic='<div class="pf-mosaic">'+(review?input.mosaic.map(i=>projects[i]):studies.slice(0,4)).map((p,i)=>press(image(p,true)+'<span>'+categories[p.tags[0]]+'<strong>'+p.title+'</strong></span>',!i)).join('')+'</div>';
  const hero=section('work','dark',crumb()+split('<div class="pf-k">OUR WORK</div><h1>Work that speaks for itself.</h1><p>Explore selected digital growth, design and development projects across industries and markets.</p>'+btn('#featured','Explore our work '+icon('arrow-down'))+notice,mosaic));
  const featured=section('featured','light',title('FEATURED CASE STUDIES','Selected work','Explore the challenges, work and documented results behind selected projects.')+groups(markets,'Market')+markets.map(m=>{
    const set=studies.filter(p=>p.market===m);
    return '<div data-market="'+m+'">'+set.map(story).join('')+'<div class="pf-support">'+set.map(p=>'<button data-id="'+p.id+'">'+image(p)+'<span>'+p.title+'</span></button>').join('')+'</div><p data-empty hidden>No preview stories for this market.</p></div>';
  }).join(''));
  const archive=section('archive','grey',title('PROJECT ARCHIVE','Explore the collection')+notice+groups(['All projects',...categories],'Category')+
    '<div class="pf-fields"><label>Search projects<input type="search" placeholder="Search by topic or market"></label><label>Industry<select><option value="">All industries</option>'+[...new Set(projects.map(x=>x.industry))].map(x=>'<option>'+x+'</option>').join('')+'</select></label><button data-clear>Clear filters</button></div><p role="status"></p>'+cards(projects)+'<p data-empty hidden>No matches. Try another category or clear the filters.</p><button data-more>Load more</button>');
  const close=section('consult','dark',split(title('YOUR NEXT SUCCESS STORY',"Let's build something worth showcasing.","From strategy to execution, let's explore how we can turn your business ambitions into measurable results.")+actions,
    '<div class="pf-prep"><h3>Your goals. Our starting point.</h3>'+['Understand your business objectives.','Identify growth opportunities.','Explore the right solutions.','Define your next steps.'].map((x,i)=>'<p>'+icon(['target','binoculars','intersect-three','arrow-right'][i])+x+'</p>').join('')+'<strong>A focused conversation. No obligation.</strong></div>'));
  return hero+featured+archive+close;
}
const recommend=review?rankRelated:related;
function study(p){
  const [first,one,second,two]=p.notes;
  const hero=section('brief','light',crumb(p)+split('<div class="pf-k">CASE STUDY · '+p.market+'</div><h1>'+p.title+'</h1><p>'+p.question+'</p>'+notice+
    '<dl><dt>Industry</dt><dd>'+p.industry+'</dd><dt>Market</dt><dd>'+p.market+'</dd><dt>'+(review?'Reported scope':'Illustrative scope')+'</dt><dd>'+tags(p)+'</dd></dl>',image(p,true)));
  const challenge=section('challenge','light',split(title('THE CHALLENGE','What needs to change?',review?p.limit:'For this '+p.industry.toLowerCase()+' example, consider how '+first.toLowerCase()+' affects '+second.toLowerCase()+' before choosing a solution.'),
    '<ol>'+[first,second].map((t,i)=>'<li><h3>'+t+'</h3><p>'+(i?two:one)+'</p></li>').join('')+'</ol>'));
  const steps=review?['Scope','First observation','Second observation','Limitations']:['Discover','Define','Build','Optimise'];
  const explanations=review?[p.question,one,two,p.limit]:['Start with a question about '+first.toLowerCase()+'. '+one,'Set a review criterion for '+second.toLowerCase()+'. '+two,'Connect the two priorities through a prototype for '+p.title.toLowerCase()+'.',evidence[p.tags[0]][2]];
  const layers='<svg class="pf-stack" aria-hidden="true" viewBox="0 0 420 350">'+steps.map((_,i)=>'<g data-layer transform="translate(0 '+(185-i*54)+')"><path d="M24 74L210 2L396 74V90L210 162L24 90Z" fill="#35496a"/><path d="M24 74L210 2L396 74L210 146Z" stroke="#859ab4"/><path d="M85 74L210 26L335 74L210 111Z" fill="none" stroke="#fff" stroke-dasharray="3 5"/><text x="210" y="134" text-anchor="middle">0'+(i+1)+'</text></g>').join('')+'</svg>';
  const approach=section('approach','grey',split(layers,title('THE APPROACH',(review?'How to read the evidence':'A possible approach'))+'<div data-choices>'+steps.map((t,i)=>'<div>'+press('0'+(i+1)+' &nbsp; '+t,!i)+'<p>'+explanations[i]+'</p></div>').join('')+'</div>'));
  let show,lab;
  if(review){
    const labels=p.panels.map(([label])=>label);
    show=section('execution','dark',title('EXECUTION','Project exhibition','Source excerpts for private review. Attribution remains open.')+
      '<div class="pf-show">'+labels.map((label,i)=>'<article>'+press(label,!i)+(p.art[i]?image(p,false,i):'')+'<div><p>'+p.panels[i][1]+'</p>'+(p.art[i]?'<button data-view>Enlarge capture</button>':'')+'</div></article>').join('')+'</div>');
    lab=section('evidence','dark',title('RESULTS &amp; EVIDENCE','Growth intelligence lab','Source observations · Independent verification pending')+
    groups([first,second],'Evidence topic')+
    [first,second].map((topic,k)=>'<div class="pf-lab" data-report><div><small>'+tags(p)+'</small><h3>'+topic+'</h3><p>'+[one,two][k]+'</p><table><caption>Observation context</caption><tbody><tr><th scope="row">Period</th><td>'+p.period+'</td></tr><tr><th scope="row">Scope</th><td>'+p.industry+'</td></tr></tbody></table></div><aside><h3>Evidence register</h3><dl>'+['Source','Limitations','Verification'].map((key,i)=>'<dt>'+key+'</dt><dd>'+[p.tags.includes(1)?'Local search sample':p.tags.includes(2)?'Platform report':'Website and search captures',p.limit,'Reported only · Attribution pending'][i]+'</dd>').join('')+'</dl></aside></div>').join(''));
  }else{
  const labels=[first,second,evidence[p.tags[0]][0]];
  show=section('execution','dark',title('EXECUTION','Project exhibition','Illustrative concepts only. Select a panel to inspect its artwork.')+
    '<div class="pf-show">'+labels.map((label,i)=>'<article>'+press(label,!i)+image(projects[(projects.indexOf(p)+i)%projects.length])+'<div><p>'+[one,two,evidence[p.tags[0]][2]][i]+'</p><button data-view>Enlarge illustration</button></div></article>').join('')+'</div>');
  const metrics=p.tags.flatMap(tag=>[0,1].map(k=>({tag,k})));
  lab=section('evidence','dark',title('RESULTS &amp; EVIDENCE','Growth intelligence lab','Evidence review guide · No verified quantitative outcomes available.')+
    groups(metrics.map(({tag,k})=>evidence[tag][k]),'Evidence topic')+
    metrics.map(({tag,k})=>{
      const [topic,unit,limit]=evidence[tag];
      return '<div class="pf-lab" data-report><div><small>'+categories[tag]+'</small><h3>'+[topic,unit][k]+'</h3><p>'+(k?limit:'Review the source and its measurement context before comparing results.')+'</p><table><caption>Documentation checklist</caption><tbody><tr><th scope="row">Review</th><td>'+unit+'</td></tr><tr><th scope="row">Context</th><td>'+[first,second][k]+'</td></tr><tr><th scope="row">Comparison</th><td>No cleared observations</td></tr></tbody></table></div><aside><h3>Evidence register</h3><dl>'+['Definition','Period','Source type','Context','Limitations','Verification'].map((key,i)=>'<dt>'+key+'</dt><dd>'+[topic+' · '+unit,'Not established','Illustrative guide',p.title,limit,'Withheld pending approval'][i]+'</dd>').join('')+'</dl></aside></div>';
    }).join(''));
  }
  const types=['Same industry','Related services','International work'].filter(t=>recommend(p,projects,t).length);
  const more=section('related','light',title('RELATED WORK','Explore other studies')+(types.length?groups(types,'Relevance'):'')+types.map(t=>cards(recommend(p,projects,t))).join('')+btn('/portfolio/','Complete portfolio '+icon('arrow-right')));
  const close=section('chapter','dark',title('THE NEXT CHAPTER STARTS HERE',"We've shown you what's possible. Now imagine what's next.","Let's build a growth strategy around your business.")+actions);
  return hero+challenge+approach+show+lab+more+close;
}
function render(p){
  const name=p?p.title:'Portfolio';
  const metadata={title:name+' | UAE Growth Agency',description:p?p.question:(review?'Private source review. Attribution pending.':'Explore the illustrated portfolio preview across design, development and digital growth.'),path:p?link(p):'/portfolio/',breadcrumbs:p?['Home','Portfolio',name]:['Home',name],approvedImage:null};
  const head=about.slice(0,about.indexOf('<title>'))+'<title>'+metadata.title+'</title><meta name="description" content="'+metadata.description+'"><meta name="robots" content="noindex, nofollow">'+about.slice(about.indexOf('<link rel="icon"'),about.indexOf('</head>'))+'<link rel="stylesheet" href="/css/portfolio.css"><script defer src="/js/portfolio.js"></script></head>';
  if(!metadata.description||metadata.approvedImage!==null||!metadata.path.startsWith('/portfolio/'))throw Error('Invalid preview metadata');
  const dialog='<dialog aria-labelledby="art-caption"><button type="button">Close</button><figure><img width="800" height="600" alt=""><figcaption id="art-caption"></figcaption></figure></dialog>';
  put(metadata.path.slice(1)+'index.html',connect(head+shell+'<div class="pf">'+(p?study(p):landing())+dialog+'</div>'+footer,true));
}
render();
studies.forEach(render);
if([...files.keys()].filter(k=>k.endsWith('.html')).length!==26)throw Error('Invalid route count');
for(const [name,data] of files){
  if(!name.endsWith('.html'))continue;
  if(!data.includes('noindex, nofollow')||/<script[^>]*src="https?:|<link[^>]*rel="canonical"|<script[^>]*ld\+json|data-related=/.test(data.replace(/<!--[\s\S]*?-->/g,'')))throw Error('Unsafe page '+name);
}
if(review){
  for(const [name,body] of files){
    if(name.startsWith('portfolio/')&&name.endsWith('.html'))files.set(name,body.replaceAll('\r\n','\n').replace(/\s*[\u2013\u2014]\s*/g,', '));
  }
  files.set('css/portfolio.css', files.get('css/portfolio.css')+
    (read('pages/portfolio/review.css')+'\n').replace(/\r?\n/g,'\r\n'));
  files.set('js/portfolio.js',files.get('js/portfolio.js')
    .replace('target.src=src.src','target.src=src.dataset.full')
    .replace('Illustrative design only, not client evidence.','Private excerpt. Attribution pending.')
    .replace(/\r?\n/g,'\r\n'));
  // Pass the complete candidate tree back over a pipe. No private destination is accepted here.
  process.stdout.write(JSON.stringify([...files].map(([name,data])=>[name,Buffer.from(data).toString('base64')])));
}else{
for(const dir of ['tests','tests/.out',root]){
  if(fs.existsSync(dir)&&!fs.lstatSync(dir).isDirectory())throw Error('Unsafe preview path');
}
if(fs.existsSync(root))for(const name of fs.readdirSync(root,{recursive:true})){
  const st=fs.lstatSync(path.join(root,name));
  if(!st.isDirectory()&&(!st.isFile()||st.nlink!==1||!files.has(name.replaceAll('\\','/'))))throw Error('Unexpected preview entry');
}
for(const [name,data] of files){
  const file=path.join(root,name);
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,data);
}
console.log('Local illustrative preview:',root,files.size,'files');
}
