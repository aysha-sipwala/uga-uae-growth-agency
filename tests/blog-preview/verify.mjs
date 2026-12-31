import puppeteer from 'puppeteer-core'
import {CHROME} from '../tools/lib/env.mjs'
import {posts,recommendations,profiles,worksheet} from './fixtures.mjs'
import {createRequire} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const origin='http://127.0.0.1:'+(process.argv[2]||8018)
const dir=path.resolve(import.meta.dirname,process.argv.includes('--alignment')?'../.out/blog-alignment/regression':'../.out/blog-preview-verification')
fs.mkdirSync(dir,{recursive:true})
const files=JSON.parse(fs.readFileSync(path.join(import.meta.dirname,'../.out/blog-preview/inventory.json')))
const results=[],errors=[],issues=[],sizes=[]
function check(ok,name){results.push({name,passed:!!ok});if(!ok)console.log('FAIL',name)}
const home='/blog/',article=posts[0].url,seo='/blog/category/seo/',author='/blog/author/uga-editorial/'
const pages=Object.keys(files).filter(u=>u.endsWith('/')&&u!='/missing/')
const b=await puppeteer.launch({executablePath:CHROME})
const p=await b.newPage()
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const shot=async(name,fullPage=true)=>p.screenshot({path:dir+'/'+name+'.jpg',fullPage,type:'jpeg',quality:86})
const size=width=>p.setViewport({width,height:width<768?844:950})
async function go(url){
 const response=await p.goto(origin+url,{waitUntil:'load'})
 assert.equal(response.status(),200,url)
 await p.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))})
}
const visible=sel=>p.$eval(sel,x=>x.getBoundingClientRect().height>0)
const tap=async sel=>{await p.focus(sel);await p.keyboard.press('Enter');await wait(90)}
const nav=async fn=>Promise.all([p.waitForNavigation({timeout:5000}),fn()])
try{
 await p.setRequestInterception(true)
 p.on('request',r=>{if(!r.url().startsWith(origin+'/')&&!r.url().startsWith('data:')){errors.push('external '+r.url().split('?')[0]);r.abort()}else r.continue()})
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
 const html=new Map()
 for(const url of Object.keys(files)){
  const r=await fetch(origin+url)
  assert.equal(r.status,url==='/missing/'?404:200,url)
  assert.match(r.headers.get('x-robots-tag'),/noindex/)
  if(url.endsWith('/')){
   const s=await r.text()
   assert.match(s,/name="robots" content="noindex/)
   assert.doesNotMatch(s,/PRIVATE_\w+_SENTINEL|access_key|web3forms|\.env\b/i)
   html.set(url,s)
  }else await r.arrayBuffer()
 }
 check(html.size>20,'asset inventory, indexing and HTML privacy')
 const links=new Set()
 for(const [url,s] of html){
  for(const [,href] of s.matchAll(/<a\s[^>]*?href="([^"]*)"/g)){
   assert(href&&!href.startsWith('javascript:'))
   const target=new URL(href,origin+url)
   if(target.origin!==origin)continue
   links.add(target.pathname+target.hash)
   assert(files[target.pathname],target.pathname)
   if(target.hash)assert(html.get(target.pathname)?.includes('id="'+target.hash.slice(1)+'"'),url+' -> '+href)
  }
 }
 check(true,links.size+' distinct local links and anchors')
 for(const path of ['/blog/missing/','/blog/page/0/','/blog/page/99/','/blog/category/unknown/','/.env','/.git/config','/CLIENT_BLOG_SPECIFICATION.md','/client-content/portfolio/','/js/web3forms-config.js','/shell.txt','/inventory.json','/assets/%2e%2e%2f.env','/blog/?q=%3Cscript%3E']){
  const r=await fetch(origin+path)
  check(r.status===(path.includes('?')?200:404),'status '+path)
 }
 check((await (await fetch(origin+'/worksheet.txt')).text())===worksheet,'download and content')
 const last=await fetch(origin+'/blog/page/4/?q=a')
 check(last.status===200&&(await last.text()).includes('data-post='),'search beyond static pages')
 check((await fetch(origin+'/blog/page/5/?q=a')).status===404,'search overflow')
 const ids=url=>[...html.get(url).matchAll(/data-post="(\d+)"/g)].map(m=>m[1])
 check(new Set([home,'/blog/page/2/','/blog/page/3/'].flatMap(ids)).size===16,'16 unique posts including Spotlight')
 for(const post of posts){
  const content=html.get(post.url)
  check(ids(post.url).join()===recommendations(post).map(x=>x.id).join(),'current eligibility '+post.slug)
  check(content.includes(profiles[post.author].name)&&!content.includes('UGA Journal Desk'),'author '+post.slug)
 }
 check(ids(article).join() === '2,8,4'&&posts[1].noindex,'manual, noindex, exclusions, deduplication and relevant fill')
 check(!html.get('/demo/no-feature/').includes('class="wrap spotlight"')&&!html.get('/demo/new/').includes('data-post='),'no feature and new journal')
 check(!html.get('/blog/investment/').includes('id="sources"')&&!html.get('/blog/booking-journey/').includes('id="faq"'),'independent omissions')
 check(!html.get('/blog/property/').includes('class="rail"')&&!html.get('/blog/commerce/').includes('id="faq"')&&!html.get('/blog/commerce/').includes('id="sources"'),'short and optional blocks')
 for(const url of ['/', '/services/growth-strategy/'])await go(url)
 await size(1440)
 for(const enabled of [false,true]){
  await p.setJavaScriptEnabled(enabled)
  await p.goto(origin+home)
  await p.type('input[name=q]','seo')
  await nav(()=>p.keyboard.press('Enter'))
  check(p.url().includes('q=seo')&&(await p.content()).includes('results for'),'native GET js='+enabled)
  await p.focus('.sort select')
  await p.keyboard.press('End')
  await p.keyboard.press('Tab')
  check(await p.evaluate(()=>document.activeElement.matches('.sort button:focus-visible')),'sort keyboard focus js='+enabled)
  await nav(()=>p.keyboard.press('Enter'))
  check(p.url().includes('sort=oldest')&&p.url().includes('q=seo')&&await p.$eval('.sort select',s=>s.value==='oldest'),'keyboard GET retains search js='+enabled)
 }
 await go(home+'?q='+encodeURIComponent('"><script>window.bad=1</script>'))
 check(await p.evaluate(()=>!window.bad&&document.querySelector('input').value.includes('<script>')),'escaped search')
 await go(home+'?q=%E0%A4%A')
 await go(home)
 await p.select('.sort select','oldest')
 await nav(()=>p.click('.sort button'))
 check(await p.$eval('.mosaic article',x=>x.dataset.post==='16'),'oldest first')
 await nav(()=>p.click('.pager [aria-label="Next page"]'))
 check(p.url().includes('/page/2/?sort=oldest'),'pager preserves sorting')
 await go(article)
 await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}])
 await tap('.rail a[href="#review"]')
 await wait(200)
 check(await p.evaluate(()=>location.hash==='#review'&&document.querySelector('.rail [aria-current]').hash==='#review'&&document.getElementById('review').getBoundingClientRect().top>=72),'TOC keyboard and active')
 check(await p.$eval('.rail',x=>x.getBoundingClientRect().top<150),'sticky rail')
 await shot('toc-desktop',false)
 await tap('.answer summary')
 check(await p.$eval('.answer',x=>x.open),'FAQ keyboard')
 await p.$eval('#faq',e=>e.scrollIntoView())
 await shot('faq-open',false)
 await tap('#cite1')
 check(p.url().endsWith('#ref1'),'citation')
 await tap('.copy')
 check(await p.$eval('.snippet [role=status]',x=>x.textContent==='Code copied'),'copy code')
 await tap('.zoom')
 check(await visible('dialog'),'enlarge')
 await p.keyboard.press('Escape')
 check(!await p.$('dialog'),'dialog escape')
 for(const where of ['start','middle','end','related']){
  const scale=await p.evaluate(async where=>{
   const r=document.querySelector('.prose').getBoundingClientRect()
   const start=r.top+scrollY-73,end=r.bottom+scrollY-innerHeight
   scrollTo({top:where==='start'?start-2:where==='middle'?(start+end)/2:where==='end'?end+2:document.body.scrollHeight,behavior:'instant'})
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
   return new DOMMatrix(getComputedStyle(document.querySelector('.progress')).transform).a
  },where)
  check(Math.abs(scale-({start:0,middle:.5,end:1,related:1})[where])<.01,'progress '+where+' '+scale)
 }
 await go(home)
 check(await p.$$eval('.orbit',xs=>xs.every(x=>!x.getAnimations().length)),'reduced motion')
 await size(390)
 await tap('.nav__toggle')
 check(await visible('#site-menu'),'mobile menu')
 await p.keyboard.press('Escape')
 check(await p.evaluate(()=>document.activeElement.matches('.nav__toggle')),'menu Escape focus')
 await go(article)
 await tap('.rail summary')
 check(await visible('.rail nav'),'mobile TOC')
 await p.$eval('.rail',e=>e.scrollIntoView())
 await shot('toc-mobile',false)
 await tap('.rail a[href="#visible"]')
 check(await p.evaluate(()=>!document.querySelector('.rail details').open&&location.hash==='#visible'&&Math.abs(document.querySelector('#visible').getBoundingClientRect().top-91)<12),'mobile jump collapses')
 await p.emulateMediaFeatures([])
 for(const w of [1920,1440,1280,1024,961,960,959,768,767,441,440,390,375,320]){
  await size(w)
  for(const [name,url] of Object.entries({home,article,category:seo,long:'/blog/bilingual-seo/'})){
   await go(url)
   const measurement=await p.evaluate(()=>{
    const $=x=>document.querySelector(x)
    const wide=Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,.story,.prose,figure,header,footer,.wa')).filter(x=>x.offsetWidth&&x.scrollWidth>x.clientWidth+2).map(x=>x.className||x.tagName)
    return {w:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,wide,columns:$('.mosaic')?getComputedStyle($('.mosaic')).gridTemplateColumns.split(' ').length:0,
    lead:$('.lead')?.offsetWidth,card:$('.mosaic .story:nth-child(2)')?.offsetWidth,prose:$('.prose')?.offsetWidth,broken:Array.from(document.images).filter(i=>!i.naturalWidth).length,h1:document.querySelectorAll('h1').length,landmarks:!!$('header')&&!!$('footer')&&!!$('main')&&!!$('.wa'),missingAlt:document.querySelectorAll('img:not([alt])').length}
   })
   sizes.push({name,...measurement})
   const m=measurement
   check(m.w===w&&!m.overflow&&!m.wide.length&&!m.broken&&m.h1===1&&m.landmarks&&!m.missingAlt&&(!m.columns||m.columns===(w>=1024?3:w>=768?2:1))&&(!m.card||w<768||m.lead>m.card*1.9),name+w)
   if([1440,390,320].includes(w)&&name!=='long')await shot(name+'-'+w)
  }
  for(const url of [home,seo,author,home+'?q=seo',home+'?q=no-matching-results','/blog/category/research/','/blog/author/guest-editor/','/demo/new/']){
   await go(url)
   const empty=/no-matching-results|research|guest-editor|demo/.test(url)
   check(await p.evaluate(empty=>{
    const box=e=>e.getBoundingClientRect()
    const close=(a,b)=>Math.abs(a-b)<1
    const mid=r=>r.top+r.height/2
    if(document.documentElement.scrollWidth>innerWidth)return false
    if(empty){
     const panel=document.querySelector('.discovery .empty')
     if(!panel)return false
     const axis=box(panel).left+box(panel).width/2
     const lines=new Map()
     for(const child of panel.children){
      const rect=box(child)
      if(child.matches('a')){
       const line=lines.get(rect.top)||[rect.left,rect.right]
       lines.set(rect.top,[line[0],rect.right])
      }else if(!close(rect.left+rect.width/2,axis)||getComputedStyle(child).textAlign!=='center'||child.scrollWidth>child.clientWidth+1)return false
     }
     return [...lines.values()].every(([l,r])=>close((l+r)/2,axis))
    }
    const form=document.querySelector('.sort')
    const select=form.querySelector('select'),button=form.querySelector('button')
    const s=box(select),b=box(button),count=box(form.previousElementSibling)
    const label=document.createRange()
    label.selectNodeContents(select.labels[0].firstChild)
    return label.getBoundingClientRect().bottom<=s.top&&close(s.top,b.top)&&close(s.height,b.height)&&
     s.right<b.left&&getComputedStyle(select).borderRadius===getComputedStyle(button).borderRadius&&
     (count.bottom<=box(form).top?innerWidth<768:close(mid(count),mid(s)))
   },empty),'alignment '+w+' '+url)
  }
  console.log(w,'checked')
 }
 for(const [name,url] of Object.entries({author,search:home+'?q=seo','search-empty':home+'?q=no-matching-results',empty:'/demo/new/','category-empty':'/blog/category/research/','author-empty':'/blog/author/guest-editor/','no-image':'/blog/first-question/','long-title':'/blog/bilingual-seo/'})){
  await size(name==='long-title'?320:1280);await go(url);await shot(name)
 }
 await size(1440)
 for(let i=0;i<4;i++){
  await go(posts[i].url)
  await p.$eval('.related,.back',x=>window.scrollTo({top:x.getBoundingClientRect().top+scrollY-95,behavior:'instant'}))
  check((await p.$$('.related .story')).length===3-i,'related '+(3-i))
  await shot('related-'+(3-i),false)
 }
 await size(390)
 for(const url of [home,article,seo]){
  await go(url)
  await p.evaluate(fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'),'utf8'))
  const violations=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))
  issues.push({url,violations})
  await p.evaluate(()=>document.documentElement.style.fontSize='200%')
  check(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'200% '+url)
 }
 await p.setViewport({width:390,height:844,isMobile:true,hasTouch:true})
 await go(article)
 await p.tap('.rail summary')
 check(await p.$eval('.rail details',x=>x.open),'touch disclosure')
 check(issues.every(i=>!i.violations.length),'axe samples')
 console.log('axe',JSON.stringify(issues).slice(0,1200))
 check(!errors.length,'no console, page, response or external network errors')
 if(errors.length)console.log(errors.slice(0,6))
 console.log(results.filter(x=>x.passed).length,'of',results.length)
 if(results.some(x=>!x.passed))process.exitCode=1
}finally{
 fs.writeFileSync(dir+'/results.json',JSON.stringify({results,sizes,issues,errors},null,2))
 await b.close()
}
