(() => {
  'use strict';
  const root = document.querySelector('.we');
  if (!root) return;
  const get = id => root.querySelector('#' + id);
  const put = (id,value) => { get(id).textContent = value; };
  const on = (id,fn,event='click') => get(id).addEventListener(event,fn);
  const val = id => get(id).value.trim();
  const index = id => get(id).selectedIndex;
  const node = (tag,text,cls) => {
    const el=document.createElement(tag);
    el.textContent=text;
    if(cls) el.className=cls;
    return el;
  };
  const strong = text => node('strong',text,'we-title');
  const group = (cls,...items) => {
    const el=node('div','',cls);
    el.append(...items);
    return el;
  };
  const flow = (...parts) => group('we-flow',...parts.map(x=>node('b',x)));
  const line = (...parts) => group('we-line',...parts.map(x=>node('span',x)));
  const pressed = (el,n) => el.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  function options(id,change,initial=0) {
    const el=get(id);
    const select=n=>{pressed(el,n);change(n)};
    el.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>select(i)));
    select(initial);
    return select;
  }
  const pictures = [...get('destinations').querySelectorAll('svg')];
  function art(i){
    const svg=pictures[0].cloneNode(true);
    svg.firstChild.setAttribute('href','#we-art'+i);
    return svg;
  }
  options('layers',i=>{
    const [heading,body]=[
      ['Content under your control','Define what editors can manage without changing the underlying application.'],
      ['A maintainable technical foundation','Connect content, templates and business logic within the chosen architecture.'],
      ['Connected customer experiences','Plan how published pages, enquiries and external systems work together.']
    ][i];
    root.querySelectorAll('[data-layer]').forEach((el,j)=>el.classList.toggle('we-lit',i===j));
    get('layerText').replaceChildren(node('strong',heading),body);
  });
  options('paths',i=>{
    [...get('priorities').children].forEach((el,j)=>el.classList.toggle('we-lit',j===i));
    const [title,rows,question,steps]=[
      ['Shared project library',[['Division A','Draft own projects'],['Division B','Review assigned content'],['Division C','Publish approved entries']],'How will different teams manage and publish content?',['Content planning','Shared library','Editorial permissions']],
      ['Current CMS → Proposed CMS',[['Service page','Map standard fields'],['Project library','Transfer associations'],['Complex page','Test flexible layout first']],'Can the proposed platform handle your most difficult page?',['Content inventory','Test migration','Platform evaluation']],
      ['Existing website',[['Current pages','Keep existing content'],['Feature connection','Check calculator support'],['Booking data','Assign an owner']],'Can your existing website support the new functionality?',['Existing platform','Feature compatibility','Data ownership']]
    ][i];
    get('pathMap').replaceChildren(strong(title),...rows.map(r=>line(...r)));
    get('question').replaceChildren(strong(question),flow(...steps));
  });
  const platforms=[
    ['Editorial dashboard','Articles · Service pages · User roles · Extensions',['Create draft','Approve page','Update published pages'],['Draft in review','Approved by editor','Published pages updated']],
    ['Visual workspace','Layouts · Collections · Styles · Pages',['Edit collection','Preview layout','Publish page'],['Collection item changed','Defined marketing layout populated','Collection page published']],
    ['Content CMS or API','Application logic · Live data · External connections',['Edit content','Apply application logic','Preview experience'],['Content available via API','Custom interaction reads data','Customer-facing experience updated']],
    ['Shared content management','Website A · Website B · Mobile app',['Edit shared record','Approve update','Distribute'],['Revision 2 drafted','Revision 2 approved','Website A · Website B · Mobile app received revision 2']]
  ];
  let platform,step;
  function inspect(i){
    platform=i;step=0;
    const buttons=root.querySelectorAll('#platforms table button');
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    const [heading,info,steps]=platforms[i];
    get('platformMap').replaceChildren(strong(heading),node('div',info),flow(...steps));
    put('advance',steps[0]);put('stage','Illustrative workflow · Ready to start');
  }
  root.querySelectorAll('#platforms table button').forEach((b,i)=>b.addEventListener('click',()=>inspect(i)));
  inspect(0);
  on('advance',()=>{
    const [,,steps,states]=platforms[platform];
    if(step===steps.length)return inspect(platform);
    put('stage',states[step++]);put('advance',steps[step]||'Reset workflow');
  });
  options('modes',i=>get('architecture').replaceChildren(
    i?flow('Edit and approve','API','Next.js experience'):flow('One platform','Content management + presentation'),
    i?'Independent layers need API, hosting and publishing maintenance.':'Fewer separate components can simplify management. Check capabilities and update responsibilities.'
  ),1);
  const gallery=options('gallery',i=>{
    const projects=['Commercial tower','Residential court','Hotel atrium','Commercial office','Garden villas','Guest suites','Townhouses','Apartments'];
    const list=projects.filter(x=>!i||i===1&&x.includes('Commercial'));
    get('tiles').replaceChildren(...list.map((x,j)=>group('we-tile',art(j%2),node('b',x))));
    if(!list.length)put('tiles','No projects match. Clear filters to return to all eight.');
    get('clear').hidden=!i;
  });
  on('clear',()=>{gallery(0);get('gallery').firstChild.focus()});

  // Each index holds its own published snapshot. Replace obsolete memberships on publish.
  {
    const fields=['title','industry','service','summary','image'];
    const draft=()=>Object.fromEntries(fields.map(k=>[k,val(k)]));
    const keys=['library','industry','service'];
    const labels=['Project library','Industry page','Service page'];
    let source,stores,dirty;
    function render(){
      get('source').replaceChildren(strong('Published · PRJ-024 / r'+source.revision),source.title);
      get('destinations').replaceChildren(...stores.map((store,i)=>{
        const [key,record]=[...store][0];
        return group('we-record',art(record.image==='Exterior concept'?0:1),
          group('',node('b',labels[i]+' · r'+record.revision),node('div',record.title),
          node('small',key+' · PRJ-024 · '+record.image),node('small',record.summary)));
      }));
    }
    const save=()=>keys.map(k=>new Map([[source[k],{...source}]]));
    function reset(){
      for(const k of [...fields,'connection']){
        const el=get(k);
        if(el.options)el.selectedIndex=0;else el.value=el.defaultValue;
      }
      source={...draft(),title:'Business Bay Office Development',revision:1,library:'All projects'};
      stores=save();dirty=true;get('fix').disabled=true;render();put('cmsStatus','Draft ready. Publish before verification.');
    }
    reset();on('resetCms',reset);
    on('cms',()=>{
      dirty=true;get('fix').disabled=!index('connection');
      put('cmsStatus','Changes pending. Publish and verify again.');
    },'input');
    on('publish',()=>{
      const missing=['title','summary'].find(k=>!val(k));
      if(missing){dirty=true;put('cmsStatus','Enter a project '+missing+' before publishing.');get(missing).focus();return}
      source={...source,...draft(),revision:source.revision+1};
      const next=save();
      if(index('connection'))next[2]=stores[2];
      stores=next;dirty=false;render();put('cmsStatus','Revision '+source.revision+' published. Verify all destinations.');
    });
    on('verify',()=>{
      if(dirty)return put('cmsStatus','Publish again before verifying.');
      const count=stores.filter((store,i)=>{
        const actual=store.get(source[keys[i]]);
        return store.size===1&&actual&&Object.keys(source).every(k=>actual[k]===source[k]);
      }).length;
      put('cmsStatus',count+' of 3 verified · r'+source.revision+(count===3?' matches all pages.':' · Service page is stale. Correct connection, publish again and verify.'));
    });
    on('fix',()=>{get('connection').selectedIndex=0;dirty=true;get('fix').disabled=true;put('cmsStatus','Connection corrected. Publish again, then verify.');});
  }

  {
    const contacts=new Map([['editor@example.invalid',{id:'C-18',first:'Search',prior:'Q-12'}]]);
    let quote,records;
    function setup(){
      const email=index('customer')?'new@example.invalid':'editor@example.invalid';
      const match=contacts.get(email);
      quote={customer:match?.id||'C-32',name:'Demo editor',email,service:'Website build',details:'Connect a project library',first:match?.first||'Referral',current:'Referral'};
      records=new Map();
      render();put('crmStatus',match?'Matched C-18 by email. Q-12 remains separate.':'New contact · C-32');
    }
    function render(){
      const labels=['Account','Customer','Contact','Service','Brief','Original source','Current source'];
      get('mapping').replaceChildren(line('Website','Field mapping','CRM · Q-42'),
        ...Object.keys(quote).map((key,i)=>line(quote[key],labels[i],records.get('Q-42')?.[key]||'Missing')));
    }
    function send(){
      if(index('fault')!==2){
        const record={...quote};
        if(index('fault')===1)delete record.service;
        records.set('Q-42',record);
      }
      render();put('crmStatus','Website accepted Q-42. Verify destination receipt.');
    }
    on('customer',setup,'change');on('fault',setup,'change');
    on('send',send);
    on('receipt',()=>{
      const actual=records.get('Q-42');
      const missing=Object.keys(quote).find(k=>actual?.[k]!==quote[k]);
      put('crmStatus',!actual?'No destination record. Send or reconnect and retry.':missing?'Missing '+missing+'. Correct mapping and retry.':'Verified · '+records.size+' enquiry for '+actual.customer+' · '+actual.first+' retained.');
    });
    on('repair',()=>{get('fault').selectedIndex=0;send()});
    on('resetCrm',()=>{get('customer').selectedIndex=get('fault').selectedIndex=0;setup()});setup();
    let request,slot;
    on('request',()=>{request='B-14';slot=null;put('bookingStatus','Request B-14 received. No reserved slot.')});
    on('reserve',()=>{
      if(!request)return put('bookingStatus','Request a time first.');
      slot={ref:request,time:'11:00 UAE'};put('bookingStatus','Destination · B-14 / '+slot.time+'. Verify the slot.');
    });
    on('confirm',()=>put('bookingStatus',slot&&slot.ref===request&&slot.time?'Verified reservation · '+slot.time:'No matching reserved slot.'));
    on('resetBooking',()=>{request=slot=null;put('bookingStatus','No request.')});
  }

  {
    let mobile,failed,screen,checks;
    function display(){
      put('screen', (mobile?'Mobile':'Desktop')+' · '+screen);
      get('screen').parentElement.classList.toggle('we-mobile',!!mobile);
      get('evidence').replaceChildren(...Object.entries(checks).map(([k,v])=>line(k,v)));
      get('recover').disabled=!failed;
    }
    function clear(){
      screen='Guide';
      checks={'Guide link':'Untested',Availability:'Untested',Return:'Untested','Mobile navigation':mobile?'Untested':'Test on mobile',Recovery:failed?'Untested':'No fault selected'};
      display();put('toolStatus','Open the calculator and return to the guide.');
    }
    const device=options('device',i=>{mobile=i;clear()});
    const scenario=options('availability',i=>{failed=i;clear()});
    on('openTool',()=>{
      screen=failed?'Load failed':'Calculator';
      checks['Guide link']='Reached calculator route';
      checks.Availability=failed?'Failed':'Available';
      checks.Return='Untested';
      if(mobile)checks['Mobile navigation']='Untested';
      if(failed)checks.Recovery='Repair available';
      display();put('toolStatus',failed?'Calculator unavailable. Return to the guide or repair and retest.':'Return to the guide to finish the journey.');
    });
    on('back',()=>{
      if(screen==='Guide')return;
      screen='Guide';checks.Return='Returned';
      if(mobile)checks['Mobile navigation']='Returned on phone';
      display();put('toolStatus','Back at the guide. Verify the journey.');
    });
    on('recover',()=>{scenario(0);checks.Recovery='Repaired · Retest';display()});
    on('testTool',()=>{
      const ok=checks.Availability==='Available'&&checks.Return==='Returned'&&screen==='Guide';
      if(ok&&checks.Recovery.startsWith('Repaired'))checks.Recovery='Retested';
      display();put('toolStatus',ok?(mobile?'Mobile journey verified.':'Desktop journey verified. Test mobile separately.'):'Incomplete. Open a working calculator and return first.');
    });
    on('resetTool',()=>{device(0);scenario(0)});
  }

  {
    const pages={
      '/en/services/design':['en','design','Design services'],
      '/ar/services/design':['ar','design','خدمات التصميم'],
      '/en/':['en','home','Homepage'],
      '/ar/':['ar','home','الصفحة الرئيسية']
    };
    const inventory=[
      ['Retained','/en/services/design','en'],
      ['Retired English','/en/design','en'],
      ['Retired Arabic','/ar/design','ar'],
      ['Legacy brochure','/brochures/design.pdf#services','en'],
      ['Campaign','/ar/offer?via=search','ar']
    ];
    let current,route;
    const modes=inventory.map(()=>[0,0]);
    const tabs=inventory.map(([title,path],i)=>{
      const b=node('button',title);
      b.append(node('small',path));b.onclick=()=>choose(i);return b;
    });
    get('inventory').replaceChildren(...tabs);
    function invalidate(){
      route=null;put('trace','Untested · Run a route test after any change.');
      put('customerView','Expected · '+inventory[current][2]+' / Design services');
    }
    function choose(i){
      current=i;pressed(get('inventory'),i);
      get('routeMode').selectedIndex=modes[i][0];get('switchMode').selectedIndex=modes[i][1];
      invalidate();
    }
    function reset(){
      modes.forEach(pair=>pair.fill(0));choose(0);
    }
    reset();on('resetRoutes',reset);
    for(const id of ['routeMode','switchMode'])on(id,()=>{
      modes[current]=[index('routeMode'),index('switchMode')];invalidate();
    },'change');
    function show(path,language,response,origin){
      route=pages[path];
      const [lang,service,title]=route||['none','none','Page missing'];
      const ok=lang===language&&service==='design';
      const heading=strong(title);
      heading.lang=lang==='ar'?'ar':'en';heading.dir=lang==='ar'?'rtl':'ltr';
      get('customerView').replaceChildren(heading,node('div',lang+' · '+path),node('b',ok?'Correct destination':'Incorrect destination'));
      put('trace','Simulated · '+origin+' → '+response+' → '+path+' · Language '+lang+' '+(lang===language?'matches':'mismatch')+' · Service '+(service==='design'?'matches':'mismatch')+' · '+(ok?'Verified':'Failed. Correct mapping and retest.'));
    }
    on('testRoute',()=>{
      const [,from,lang]=inventory[current];
      const target=['/'+lang+'/services/design','/en/','/missing'][index('routeMode')];
      show(target,lang,target===from?'200 retained':pages[target]?'301 → 200':'301 → 404',from);
    });
    on('switchLang',()=>{
      if(!route||route[1]!=='design')return put('trace','Test a valid replacement service page first.');
      const lang=route[0]==='en'?'ar':'en';
      show('/'+lang+(index('switchMode')?'/':'/services/design'),lang,'language switch · 200','/'+route[0]+'/services/design');
    });
    on('fixRoute',()=>{modes[current]=[0,0];choose(current)});
  }

  {
    const expected={id:'Q-71',team:'Sales',location:'Dubai',campaign:'Search',service:'Fit-out'};
    let inbox,staging,live,receipt,approved,version,newRecord,backup;
    function report(message){
      get('checks').replaceChildren(line('Staging',staging?'Templates and validation checked':'Pending'),
        line('Simulated domain',live?'Public routes reachable · Field performance needs real visits':'Pending'),
        line('Receipt',receipt?'Verified':'Blocking'),line('Release',approved?'Authorised':'Not authorised'));
      put('releaseStatus',message);
    }
    function submit(correct=false){
      inbox=new Map();
      if(correct)inbox.set(expected.id,{...expected});
      receipt=false;
      put('thanks','Q-71 · Fit-out / Dubai / Search · Thank you for your request.');
      put('inbox',inbox.size?'Q-71 · Sales · Fit-out · Dubai · Search · 1 record':'No record received');
      put('deliveryStatus',correct?'Retry sent. Verify again.':'Thank-you shown. Check the sales inbox.');
      report('Blocked until receipt is verified.');
    }
    function reset(){
      staging=live=approved=false;version=1;backup=newRecord=null;
      for(const id of ['submitQuote','fixQuote','authorize','auditQuote'])get(id).disabled=false;
      put('ledger','No new release records.');put('rollbackStatus','');submit();
    }
    reset();on('resetRelease',reset);
    on('submitQuote',()=>submit());on('fixQuote',()=>submit(true));
    on('auditQuote',()=>{
      const record=inbox.get(expected.id);
      receipt=inbox.size===1&&Object.keys(expected).every(k=>record?.[k]===expected[k]);
      put('deliveryStatus',receipt?'Verified · one routed enquiry with original source.':'Blocked · No sales receipt. Reconnect and retry.');
      report(receipt?'Review remaining checks.':'Release blocked by missing receipt.');
    });
    on('stageCheck',()=>{staging=true;report('Staging checked. Domain and receipt require separate evidence.')});
    on('publicCheck',()=>{live=true;report('Simulated public route checked. Real indexability and field data remain external.')});
    on('authorize',()=>{
      if(!receipt||!live||!staging)return report('Blocked. Complete all checks including sales receipt.');
      approved=true;version=2;newRecord={id:'Q-72',team:'Sales',campaign:'Referral'};
      for(const id of ['submitQuote','fixQuote','authorize','auditQuote'])get(id).disabled=true;
      put('ledger','Release 2 · Q-72 accepted after switch. A restore could lose this record.');
      report('Simulated release authorised by product owner.');
    });
    on('preserve',()=>{
      if(version!==2)return put('rollbackStatus','Switch the example release first.');
      backup={...newRecord};put('rollbackStatus','Q-72 preserved separately. Restore can proceed.');
    });
    on('rollback',()=>{
      if(version!==2)return put('rollbackStatus','No active release to restore.');
      if(!backup||backup.id!==newRecord.id)return put('rollbackStatus','Blocked. Preserve Q-72 before restoring.');
      inbox.set(backup.id,backup);version=1;approved=false;live=false;
      put('ledger','Release 1 restored · '+inbox.get('Q-72').id+' reconciled in Sales.');
      put('rollbackStatus','New record retained. Reset to try another release.');report('Previous release restored.');
    });
  }
  {
    const fields=[...get('requirements').querySelectorAll('select')];
    function update(){
      const [layouts,types,migration,divisions,forms,systems]=fields.map(el=>el.value);
      get('breakdown').replaceChildren(strong('Initial work'),
        line('Build',layouts+' layouts · '+types+' content types · '+forms+' forms'),
        line('Migration',migration+' · '+(divisions==='Different'?'Map divisional fields':'Shared fields')),
        line('Integration',systems==='0'?'Check form delivery':'Map and test '+systems+' external connections'));
    }
    options('presets',i=>{
      fields.forEach((el,j)=>el.selectedIndex=[[0,0,0,0,0,0],[1,2,2,1,1,1],[2,1,1,0,2,2]][i][j]);update();
    });
    on('requirements',()=>{pressed(get('presets'),-1);update()},'change');
    options('support',i=>put('terms',(i?'Adding an approval workflow changes the brief.':'An agreed form that fails to deliver needs investigation.')+' Check the agreed support terms.'));
  }

  root.classList.add('we-active');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      target.classList.add('we-in');observer.unobserve(target);
    }));
    root.querySelectorAll('[data-enter]').forEach(el=>observer.observe(el));
  }
})();
