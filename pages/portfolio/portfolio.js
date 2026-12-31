(() => {
  const root=document.querySelector('.pf');
  if(!root)return;
  const all=(s,e=root)=>Array.from(e.querySelectorAll(s));
  const one=(s,e=root)=>e.querySelector(s);
  const toggle=(buttons,apply)=>{
    const change=i=>{
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      apply(i);
    };
    buttons.forEach((b,i)=>b.addEventListener('click',()=>change(i)));
    if(buttons.length)change(0);
    return change;
  };
  const reveal=(list,i)=>list.forEach((el,j)=>{el.hidden=i!==j});
  root.classList.add('pf-live');
  const mosaic=one('.pf-mosaic');
  if(mosaic){
    const tiles=all('button',mosaic);
    toggle(tiles,i=>{
      const order=[tiles[i],...tiles.filter((_,j)=>i!==j)];
      order.forEach((b,j)=>b.dataset.slot=j);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        mosaic.animate([{opacity:.72},{opacity:1}],{duration:260});
    });
    const sets=all('[data-market]');
    for(const set of sets){
      const panels=all('.pf-story',set),buttons=all('button',set);
      one('[data-empty]',set).hidden=panels.length>0;
      const promote=i=>{
        reveal(panels,i);
        buttons.forEach((b,j)=>b.hidden=i===j);
      };
      buttons.forEach((b,i)=>b.onclick=()=>{
        promote(i);
        one('a',panels[i]).focus({preventScroll:true});
        panels[i].scrollIntoView({block:'nearest'});
      });
      promote(0);
    }
    toggle(all('#featured .pf-tabs button'),i=>reveal(sets,i));
    const archive=one('#archive'),search=one('input',archive),industry=one('select',archive);
    const items=all('article',archive),more=one('[data-more]'),mobile=matchMedia('(max-width: 639px)');
    const batch=()=>mobile.matches?4:6;
    let limit=batch(),category=-1;
    function update(reset=true){
      if(reset)limit=batch();
      const query=search.value.trim().toLowerCase();
      let total=0;
      for(const item of items){
        const ok=(category<0||item.dataset.tags.split(' ').includes(String(category)))&&
          (!industry.value||industry.value===item.dataset.industry)&&item.textContent.toLowerCase().includes(query);
        item.hidden=!ok||++total>limit;
      }
      more.hidden=total<=limit;
      one('[role=status]',archive).textContent='Showing '+Math.min(total,limit)+' of '+total+' matching projects';
      one('[data-empty]',archive).hidden=!!total;
    }
    const choose=toggle(all('.pf-tabs button',archive),i=>{category=i-1;update()});
    search.oninput=industry.onchange=()=>update();
    mobile.addEventListener('change',()=>update());
    more.onclick=()=>{
      const first=limit;
      limit+=batch();update(false);
      all('article:not([hidden])',archive)[first]?.querySelector('a,button').focus({preventScroll:true});
    };
    one('[data-clear]').onclick=()=>{search.value=industry.value='';choose(0);search.focus()};
  }else{
    toggle(all('[data-choices] button'),i=>{
      reveal(all('[data-choices] p'),i);
      all('[data-layer]').forEach((el,j)=>el.classList.toggle('lit',i===j));
    });
    const panels=all('.pf-show article');
    toggle(all('.pf-show button[aria-pressed]'),i=>panels.forEach((el,j)=>{
      el.classList.toggle('open',i===j);
      one('div',el).hidden=i!==j;
    }));
    toggle(all('#evidence .pf-tabs button'),i=>reveal(all('[data-report]'),i));
    toggle(all('#related .pf-tabs button'),i=>reveal(all('#related .pf-cards'),i));
  }
  const dialog=one('dialog');
  let last;
  all('[data-view]').forEach(b=>b.onclick=()=>{
    last=b;
    const src=one('img',b.closest('article')),target=one('img',dialog);
    target.src=src.src;target.alt=src.alt;
    one('figcaption',dialog).textContent=src.alt+'. Illustrative design only, not client evidence.';
    dialog.showModal();
  });
  one('button',dialog).onclick=()=>dialog.close();
  dialog.onclose=()=>last?.focus();
})();