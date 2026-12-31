import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import {collection,scopes} from './render.mjs'
const root=fs.realpathSync(path.join(import.meta.dirname,'../.out/blog-preview'))
const port=Number(process.argv[2]||8018)
function read(name){
 const location=fs.realpathSync(path.join(root,name))
 if(!location.startsWith(root+path.sep))throw Error('Outside output')
 return fs.readFileSync(location)
}
const files=new Map(Object.entries(JSON.parse(read('inventory.json'))))
const template=read('shell.txt').toString()
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',avif:'image/avif',webp:'image/webp',jpg:'image/jpeg',txt:'text/plain; charset=utf-8'}
http.createServer((req,res)=>{
 res.setHeader('X-Robots-Tag','noindex, nofollow')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
 res.setHeader('Cache-Control','no-store')
 function send(bytes,status=200,type='html'){
  res.writeHead(status,{'Content-Type':mime[type]})
  res.end(req.method==='HEAD'?undefined:bytes)
 }
 const missing=()=>send(read('missing/index.html'),404)
 try{
  if(!['localhost:'+port,'127.0.0.1:'+port].includes(req.headers.host)||!['GET','HEAD'].includes(req.method))return send('Forbidden',403,'txt')
  const raw=req.url.split('?')[0]
  if(!/^\/[a-zA-Z0-9./_-]*$/.test(raw)||raw.includes('..')||raw.includes('//'))return missing()
  const {searchParams}=new URL(req.url,'http://localhost')
  const name=files.get(raw)
  const base=raw.replace(/page\/\d+\/$/,'')
  if(searchParams.size&&scopes.includes(base)&&(raw===base||/^page\/(?:[2-9]|[1-9]\d+)\/$/.test(raw.slice(base.length)))){
   const result=collection(base,Number(raw.match(/page\/(\d+)\/$/)?.[1]||1),searchParams)
   if(!result)return missing()
   return send(template.replace('%%TITLE%%',()=>result[0]).replace('%%BODY%%',()=>result[1]))
  }
  if(!name||raw==='/missing/')return missing()
  send(read(name),200,path.extname(name).slice(1))
 }catch{send('Local preview unavailable',503,'txt')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/blog/'))
