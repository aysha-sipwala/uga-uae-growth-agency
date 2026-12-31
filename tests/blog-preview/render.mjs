import {categories,posts,profiles,recommendations,mainStory,worksheet,booking} from './fixtures.mjs'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cat=k=>'/blog/category/'+k+'/'
const journal='<a href="/blog/">Growth Journal</a>'
const arrow='<span aria-hidden="true">→</span>'
const kicker=t=>`<p class="tag">${t}</p>`
const nav=(title)=>`<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / ${journal} / ${title}</nav>`
function art(id){
  return `<div class="art"><svg viewBox="0 0 530 370" aria-hidden="true">
  <defs>
    <radialGradient id="light${id}"><stop stop-color="#fca311" stop-opacity=".21"/><stop offset="1" stop-color="#fca311" stop-opacity="0"/></radialGradient>
    <linearGradient id="gold${id}" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#fca311" stop-opacity=".02"/><stop offset=".64" stop-color="#fca311"/><stop offset="1" stop-color="#ffe2a1"/></linearGradient>
    <pattern id="dots${id}" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#fff" opacity=".18"/></pattern>
  </defs>
  <circle cx="276" cy="185" r="180" fill="url(#dots${id})"/>
  <circle cx="328" cy="160" r="175" fill="url(#light${id})"/>
  <g fill="none" stroke="white" stroke-opacity=".22">${[68,110,151,181].map((r,i)=>`<circle cx="270" cy="185" r="${r}" stroke-dasharray="${i===3?'2 5':'none'}"/>`).join('')}
  <ellipse cx="270" cy="185" rx="267" ry="78" transform="rotate(-29 270 185)" stroke="#fca311" stroke-opacity=".65"/>
  <ellipse cx="270" cy="185" rx="242" ry="125" transform="rotate(18 270 185)"/></g>
  ${Array.from({length:22},(_,i)=>`<path d="M${109+i*12} ${272-i*2}v-${8+Math.pow(i,2)*.29}" stroke="url(#gold${id})" stroke-width="6" opacity=".52"/>`).join('')}
  <path d="M42 293 Q297 282 398 80" fill="none" stroke="url(#gold${id})" stroke-width="5"/>
  <path d="M367 86l40-22-1 46-10-25z" fill="#ffbf4a"/>
  <g fill="#fca311" class="orbit">${[[119,185],[343,315],[218,88],[445,164],[159,324],[48,234]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3+3}"/><circle cx="${x}" cy="${y}" r="${i%3+9}" opacity=".12"/>`).join('')}</g>
  <path stroke="white" d="M91 89h14m-7-7v14m335 168h18m-9-9v18M260 34h10m-5-5v10"/>
  </svg><button hidden type="button" aria-label="Pause illustration">Ⅱ</button></div>`
}
import {body} from './article.mjs'
export function article(p){
 const a=profiles[p.author],related=recommendations(p),text=body(p,{picture,actions,kicker,art})
 const headings=[...text.matchAll(/<h([234]) id="([^"]+)">([^<]+)<\/h/g)].filter(m=>m[1]!=='4'||p.h4)
 const toc=headings.length<2?'':`<aside class="rail"><details open><summary>On this page</summary><nav aria-label="On this page">${headings.map(([,level,id,label])=>`<a class="level${level}" href="#${id}">${label}</a>`).join('')}</nav></details></aside>`
 const title=p.title
 return [title,`<article class="detail"><div class="progress" aria-hidden="true"></div>
 <div class="dark"><div class="wrap statement">${nav(categories[p.cat])}${category(p)}<h1>${title}</h1>${p.desc?`<p class="deck">${p.desc}</p>`:''}${meta(p)}${p.updated?`<p class="updated">Updated ${date(p.updated)}</p>`:''}</div></div>
 ${p.img?`<figure class="wrap cinematic ${p.id===1?'wide':''}">${picture(p,true)}<figcaption>${p.id===1?'Dubai, United Arab Emirates · ':''}UGA image library</figcaption></figure>`:''}
 <div class="wrap"><div class="reading ${toc?'':'solo'}">${toc}<div class="prose">
 ${p.intro===false?'':`<div class="opening">${kicker('Perspective')}<p>${p.id===1?'The most revealing growth exercise might take ten minutes. Pick up a phone, search for your own service and try to become a customer.':'A useful review starts with one task that someone can complete, from the first click to the final decision.'}</p></div>`}
 ${text}</div></div>
 <div class="signature">${avatar(a)}<div>${kicker('About the author')}<h2>${a.name}</h2><strong>${a.role}</strong><p>${a.bio}</p><a class="read" href="${a.url}">More from ${a.name} ${arrow}</a></div></div>
 <div class="back"><span aria-hidden="true">◆</span> <a href="/blog/">Continue reading the Growth Journal ${arrow}</a></div></div></article>
 ${related.length?`<section class="related"><div class="wrap">${kicker('Keep reading')}<h2>Your next perspective.</h2><div class="toolbar"><p>Follow another idea from the journal.</p><a class="read" href="/blog/">Explore all insights ${arrow}</a></div><div class="cards">${related.map(x=>card(x)).join('')}</div></div></section>`:''}`]
}
const search=(q='',path='/blog/',sort='')=>`<form role="search" class="find" method="get" action="/blog/"><input id="query" type="search" aria-label="Search the Growth Journal" placeholder="Search insights..." name="q" value="${esc(q)}">${path.startsWith('/blog/category/')||path.startsWith('/blog/author/')?`<input type="hidden" name="scope" value="${path}">`:''}${sort?'<input type="hidden" name="sort" value="oldest">':''}<button class="btn btn--primary" aria-label="Search"><svg width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></form>`
const hero=()=>`<section class="dark"><div class="wrap split openhero"><div>${kicker('The UGA Growth Journal')}<h1>Ideas that move<br> business <em>forward.</em></h1><p class="deck">Fresh perspectives on strategy, digital experiences and the technology shaping tomorrow's businesses.</p>${search()}</div>${art(1)}</div></section>`
const actions=(cta={url:booking,label:'Book a Free Growth Call'})=>`<div class="actions"><a class="btn btn--primary" href="${cta.url}" target="_blank" rel="noopener noreferrer">${cta.label} ↗</a><a class="btn btn--secondary" href="/#services">Explore our services ${arrow}</a></div>`
const close=()=>`<section class="dark"><div class="wrap split outro"><div>${kicker("Let's put knowledge to work")}<h2>Turn insights into <em>impact.</em></h2><p class="deck">Reading about growth is a great start. Let's explore what the right strategy, design and technology could do for your business.</p>${actions()}</div>${art(2)}</div></section>`
const alt={dubai:'Dubai skyline',healthcare:'Healthcare setting',hospitality:'Hospitality setting',technology:'Technology workspace',ecommerce:'Online shopping','local-services':'Local services','real-estate':'Residential property','professional-services':'Professional services'}
function picture(p,eager=false){
 const name=p.img
 if(!name)return '<div class="fallback" aria-hidden="true">◎</div>'
 const dub=name==='dubai'
 const url=dub?'/img/hero/dubai-1280.webp':'/images/industries/'+name+'-800.webp'
 const set=dub?[480,640,960,1280,1920].map(n=>'/img/hero/dubai-'+n+'.webp '+n+'w').join(', '):url+' 800w, /images/industries/'+name+'.webp 1600w'
 return `<img src="${url}" srcset="${set}" sizes="(max-width: 767px) 92vw, ${eager?'90vw':'36vw'}" class="${dub?'sky':''}" alt="${alt[name]}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
const date=d=>`<time datetime="${d}">${new Date(d).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})}</time>`
const avatar=a=>`<span class="avatar" aria-hidden="true">${a.slug==='uga-editorial'?'<img src="/assets/brand/favicon-180.png" alt="">':a.name.split(' ').slice(0,2).map(x=>x[0]).join('')}</span>`
const meta=p=>`<div class="by"><a href="${profiles[p.author].url}">${avatar(profiles[p.author])}${profiles[p.author].name}</a> ${date(p.date)} <span>${p.id===1?6:1} min read</span></div>`
const category=p=>`<a class="topic" href="${cat(p.cat)}">${categories[p.cat]}</a>`
function card(p,lead=false,spot=false){
 const h='h3'
 return `<article data-post="${p.id}" class="story ${spot?'feature':lead?'lead dark':''}"><a class="frame" aria-label="Read ${p.title}" href="${p.url}">${picture(p,spot||lead)}</a><div class="info">${category(p)}<${h}><a href="${p.url}">${p.title}</a></${h}>${p.desc?`<p>${p.desc}</p>`:''}${meta(p)}${spot?`<a class="read" href="${p.url}">Read the full article ${arrow}</a>`:''}</div></article>`
}
const spotlight=p=>`<section class="wrap spotlight">${kicker('The spotlight')}<h2>Featured insight<span>.</span></h2>${card(p,false,true)}</section>`
export const scopes=['/blog/',...Object.keys(categories).map(cat),...Object.values(profiles).map(a=>a.url),'/demo/no-feature/','/demo/new/']
export function collection(path,page=1,params=new URLSearchParams()){
 const q=(params.get('q')||'').trim().slice(0,200), old=params.get('sort')==='oldest'
 if(q&&path==='/blog/'&&scopes.includes(params.get('scope'))&&params.get('scope').startsWith('/blog/'))path=params.get('scope')
 const key=Object.keys(categories).find(k=>cat(k)===path),a=Object.values(profiles).find(x=>x.url===path)
 const fresh=path==='/demo/new/', main=!q&&!key&&!a
 const topic=key?categories[key]:a?.name
 const eligible=posts.filter(p=>p.state==='public'&&!fresh&&(!a||p.author===a.slug)&&(!q||[p.title,p.desc,categories[p.cat]].join(' ').toLowerCase().includes(q.toLowerCase())))
 const featured=main&&path==='/blog/'?posts[0]:null
 const results=eligible.filter(p=>(!key||p.cat===key)&&p!==featured)
 if(old)results.reverse()
 const size=5,total=results.length,last=Math.ceil(total/size),start=(page-1)*size
 if(!Number.isSafeInteger(page)||page<1||page>Math.max(1,last))return null
 function href(base,n=1){
  const qs=new URLSearchParams()
  if(q)qs.set('q',q)
  if(old)qs.set('sort','oldest')
  return base+(n>1?'page/'+n+'/':'')+(qs.size?'?'+esc(qs.toString()):'')
 }
 const title=q?'Search results':topic||'The Growth Journal'
 const head=main?hero():`<div class="dark"><div class="wrap archive">${nav(title)}${kicker(q?'Journal search':a?'Author':'Topic')}<h1>${!q&&a?avatar(a):''}${title}</h1>
 <p class="deck">${q?`${total} results for “${esc(q)}”${topic?' in '+topic:''}`:a?`<strong>${a.role}</strong><br>${a.bio} ${a.detail}`:`Explore our latest perspectives on ${topic.toLowerCase()} in the UAE.`}</p>${search(q,path,old)}</div></div>`
 const index=`<div class="filters"><h2>Find your next perspective.</h2><nav aria-label="Topics">${['',...Object.keys(categories)].map(k=>`<a ${(key||'')===k?'aria-current="page"':''} href="${href(k?cat(k):'/blog/')}">${categories[k]||'All insights'} <small>${eligible.filter(p=>!k||p.cat===k).length}</small></a>`).join('')}</nav></div>`
 const sort=`<form class="sort" action="${path}">${q?`<input name="q" type="hidden" value="${esc(q)}">`:''}<label>Sort by <select name="sort"><option value="latest">Newest first</option><option value="oldest" ${old?'selected':''}>Oldest first</option></select></label><button>Apply</button></form>`
 const range=`${start+1} to ${Math.min(start+size,total)} of ${total}${featured?' more':''} insights`
 const pager=last>1?`<nav class="pager" aria-label="Pages"><span>${range}</span><div>${page>1?`<a href="${href(path,page-1)}" aria-label="Previous page">←</a>`:''}${Array.from({length:last},(_,i)=>`<a ${i+1===page?'aria-current="page"':''} href="${href(path,i+1)}">${i+1}</a>`).join('')}${page<last?`<a href="${href(path,page+1)}" aria-label="Next page">→</a>`:''}</div></nav>`:''
 const empty=`<div class="empty"><span aria-hidden="true">◎</span><h2>${fresh?'Our story is just beginning.':q?'No matching insights.':'More perspectives are on the way.'}</h2><p>${q?'Try a shorter phrase or explore another topic.':'There are no published insights here yet.'}</p>${q?'<a class="read" href="#query">Try another search</a> ':''}${!fresh?'<a class="read" href="/blog/">Explore all insights →</a>':''}</div>`
 return [title,head+(page===1&&featured?spotlight(featured):'')+`<section class="wrap discovery">${!fresh&&!a?index:''}${total?`<div class="toolbar"><${a?'h2':'strong'}>${range}</${a?'h2':'strong'}>${sort}</div><div class="cards mosaic">${results.slice(start,start+size).map((p,i)=>card(p,i===0)).join('')}</div>${pager}`:empty}</section>`+(main?close():'')]
}
