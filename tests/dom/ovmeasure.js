window.addEventListener('load',function(){var W=parseInt(location.hash.slice(1),10);var bad=[];document.querySelectorAll('body *').forEach(function(e){// Children can scroll inside the industry index. Still measure the strip and page.
if(e.closest('.ind__index button') && getComputedStyle(e.closest('.ind__index')).overflowX==='auto')return;
var r=e.getBoundingClientRect();if(r.width&&(r.right>W+0.5||r.left<-0.5))bad.push(e.tagName+'.'+(e.className.baseVal!==undefined?e.className.baseVal:e.className)+' '+Math.round(r.left)+'-'+Math.round(r.right));});
var pre=document.createElement('pre');pre.id='jsresult';pre.textContent='sw='+document.documentElement.scrollWidth+' W='+W+' offenders='+bad.length+' '+bad.slice(0,5).join(' | ');document.body.appendChild(pre);});
