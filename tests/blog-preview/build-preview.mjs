import fs from 'node:fs'
import path from 'node:path'
import {collection,article,scopes} from './render.mjs'
import {posts,worksheet} from './fixtures.mjs'

const base=import.meta.dirname, root=path.resolve(base,'../../public'), out=path.resolve(base,'../.out/blog-preview')
const read=f=>fs.readFileSync(path.join(root,f),'utf8')
const files={}
function write(name,bytes,url='/'+name){
 const target=path.join(out,name)
 fs.mkdirSync(path.dirname(target),{recursive:true})
 if(fs.realpathSync(path.dirname(target))!==path.dirname(target)||fs.existsSync(target)&&fs.lstatSync(target).isSymbolicLink())throw Error('Unexpected output link')
 fs.writeFileSync(target,bytes)
 if(url)files[url]=name
}
for(const dir of ['fonts','assets/brand','assets/icons','images/industries','img/hero','css']){
 for(const file of fs.readdirSync(path.join(root,dir))){
  if(!/\.(woff2|png|jpg|avif|webp|svg)$|^(styles|service)\.css$/.test(file))continue
  const name=dir+'/'+file
  write(name,fs.readFileSync(path.join(root,name)))
 }
}
const home=read('index.html'),js=read('js/main.js')
const between=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j)}
write('shell.js',between(js,'// Mobile menu','// 06. CORE')+between(js,'// Keep keyboard focus','// Only the mobile Blueprint'))
write('snapshot.js',between(js,'// Mobile menu','// =========================================='))
for(const file of ['journal.css','journal.js'])write(file,fs.readFileSync(path.join(base,file)))
write('worksheet.txt',worksheet)
const robots='<meta name="robots" content="noindex, nofollow">'
for(const file of ['index.html','services/growth-strategy/index.html']){
 const html=read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<form id="([^"]+)"[^>]*>[\s\S]*?<\/form>/g,'<div id="$1"><p>Read-only preview. Enquiries are disabled.</p><a class="btn btn--primary" href="/blog/">Return to the Growth Journal</a></div>')
 .replace('</head>',robots+'<script defer src="/snapshot.js"></script></head>')
 write(file,html,'/'+file.slice(0,-10))
}
const shell=between(home,'<body>','<!-- 01. HERO')+ '%%BODY%%</main>'+between(home,'<!-- FOOTER -->','<!-- MOBILE STICKY CTA')
const template=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${robots}<title>%%TITLE%% | UGA Journal Preview</title>${between(home,'<link rel="icon"','<!-- Hero photo:')}<link rel="stylesheet" href="/css/styles.css"><link rel="stylesheet" href="/journal.css"><script defer src="/shell.js"></script><script defer src="/journal.js"></script></head>${shell}</body></html>`
 .replace(/(src|href)="(assets|fonts)\//g,'$1="/$2/')
 .replace(/(<a (?!class="skip-link")[^>]*?href=")#(top|growth-model|services|differentiation|industries|process|blueprint-form|blueprint)"/g,(_,start,id)=>start+'/'+(id==='top'?'':'#'+id)+'"')
 .replace('<main id="top"','<main class="journal" id="top"')
write('shell.txt',template,null)
function page(url,[title,body]){
 const html=template.replace('%%TITLE%%',()=>title).replace('%%BODY%%',()=>body)
 if(/PRIVATE_\w+_SENTINEL|web3forms|access_key/i.test(html))throw Error('Nonpublic output')
 write(url.slice(1)+'index.html',html,url)
}
for(const scope of scopes)for(let n=1;;n++){
 const result=collection(scope,n)
 if(!result)break
 page(scope+(n===1?'':'page/'+n+'/'),result)
}
for(const p of posts)page(p.url,article(p))
page('/missing/',['Page not found','<div class="wrap empty"><h1>Page not found</h1><a href="/blog/">Return to the Growth Journal</a></div>'])
write('inventory.json',JSON.stringify(files),null)
console.log('Built',Object.keys(files).length,'preview paths')
