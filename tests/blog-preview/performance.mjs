import lighthouse from 'lighthouse'
import puppeteer from 'puppeteer-core'
import {CHROME} from '../tools/lib/env.mjs'
import fs from 'node:fs'
import path from 'node:path'
const dir=path.resolve(import.meta.dirname,'../.out/blog-preview-verification')
fs.mkdirSync(dir,{recursive:true})
const b=await puppeteer.launch({executablePath:CHROME})
try{
 const results=[]
 for(const route of ['/blog/','/blog/the-next-chapter-of-digital-growth/']){
  const {lhr}=await lighthouse('http://127.0.0.1:'+(process.argv[2]||8018)+route,{port:Number(new URL(b.wsEndpoint()).port),onlyCategories:['performance'],logLevel:'error'})
  if(lhr.runtimeError)throw Error(lhr.runtimeError.message)
  const metrics=Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift'].map(k=>[k,lhr.audits[k].numericValue]))
  results.push({route,version:lhr.lighthouseVersion,formFactor:lhr.configSettings.formFactor,score:lhr.categories.performance.score,...metrics,warnings:lhr.runWarnings})
 }
 console.log(results)
 fs.writeFileSync(path.join(dir,'performance.json'),JSON.stringify(results,null,2))
}finally{await b.close()}
