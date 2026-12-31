const motion=matchMedia('(prefers-reduced-motion: reduce)')
for(const art of document.querySelectorAll('.art')){
 const button=art.querySelector('button')
 function sync(){button.hidden=motion.matches;art.classList.toggle('running',!motion.matches&&button.textContent==='Ⅱ')}
 button.onclick=()=>{const pause=button.textContent==='Ⅱ';button.textContent=pause?'▶':'Ⅱ';button.setAttribute('aria-label',(pause?'Play':'Pause')+' illustration');sync()}
 motion.addEventListener('change',sync);sync()
}
const active=document.querySelector('.filters [aria-current]')
if(active)active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.offsetLeft-15
const rail=document.querySelector('.rail details')
if(rail){
 const desktop=matchMedia('(min-width: 68rem)')
 const resize=()=>rail.open=desktop.matches
 desktop.addEventListener('change',resize);resize()
 rail.querySelectorAll('a').forEach(link=>link.onclick=()=>{if(!desktop.matches)rail.open=false})
}
const prose=document.querySelector('.prose')
if(prose){
 const links=[...document.querySelectorAll('.rail a')]
 const bar=document.querySelector('.progress')
 const header=document.querySelector('header.nav')
 function update(){
  const r=prose.getBoundingClientRect(),top=header.getBoundingClientRect().bottom
  const length=r.height-window.innerHeight+top
  const progress=length>0?(top-r.top)/length:(r.bottom<=innerHeight?1:0)
  bar.style.transform='scaleX('+Math.min(1,Math.max(0,progress))+')'
  const current=links.filter(a=>document.getElementById(a.hash.slice(1)).getBoundingClientRect().top<=top+50).at(-1)||links[0]
  if(current&&!current.hasAttribute('aria-current')){
   links.forEach(a=>a.removeAttribute('aria-current'))
   current.setAttribute('aria-current','location')
   if(rail.open)rail.scrollTop=Math.max(0,current.offsetTop-rail.clientHeight/2)
  }
 }
 window.addEventListener('scroll',update,{passive:true})
 window.addEventListener('resize',update)
 new ResizeObserver(update).observe(prose);update()
}
const copy=document.querySelector('.copy')
if(copy){
 copy.hidden=false
 copy.onclick=async()=>{
  const code=copy.parentElement.querySelector('code')
  try{await navigator.clipboard.writeText(code.textContent);copy.nextElementSibling.nextElementSibling.textContent='Code copied'}
  catch{window.getSelection().selectAllChildren(code);copy.parentElement.lastElementChild.textContent='Code selected. Use your device copy command.'}
 }
}
const zoom=document.querySelector('.zoom')
if(zoom){
 zoom.onclick=e=>{
  e.preventDefault()
  const box=document.createElement('dialog')
  box.setAttribute('aria-label','Enlarged photograph')
  const img=new Image();img.src=zoom.href;img.alt=zoom.firstChild.alt
  const close=document.createElement('button');close.textContent='Close image ×';close.onclick=()=>box.close()
  box.append(close,img);document.body.append(box);box.onclose=()=>box.remove();box.showModal()
 }
}
