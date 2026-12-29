(() => {
  'use strict';
  const root = document.querySelector('.service-page.ma');
  if (!root) return;
  const el = id => root.querySelector('#ma-' + id);
  const ix = id => el(id).selectedIndex;
  const value = id => el(id).value;
  const put = (id, text) => { el(id).textContent = text; };
  const lock = (id, flag) => { el(id).disabled = flag; };
  const click = (id, fn) => el(id).addEventListener('click', fn);
  const change = (ids, fn) => ids.split(' ').forEach(id => el(id).addEventListener('change', fn));
  const defaults = ids => ids.split(' ').forEach(id => { el(id).selectedIndex = 0; });
  const tabs = (id, fn) => {
    const buttons = [...el(id).children];
    const select = n => {
      buttons.forEach((b,i) => b.setAttribute('aria-pressed', i === n));
      fn(n);
    };
    buttons.forEach((b,i) => b.onclick = () => select(i));
    return select;
  };
  const ref = 'DXB-2048';
  const booking = 'Marina Residence · DXB-2048\nConfirmed · Saturday 23 Jan 2027 · 15:00 UAE';
  const job = 'Sharjah Building B · JOB-1042\nBasement inspection · Assigned';

  function retrieval() {
    function render(done) {
      const field = ix('scenario'), offline = ix('network'), cached = el('saved').checked;
      el('stay').hidden = !!field;
      el('field').hidden = !field;
      put('app', field ? 'FIELD WORK' : 'MY STAY');
      put('retrieve', field ? 'Open job' : 'Retrieve booking');
      put('api', field ? 'Assigned-job API' : 'Reservation API');
      el('api').classList.toggle('active', !!done && !offline);
      el('cache').classList.toggle('active', !!(done && offline && cached));
      const result = offline ? cached ? 'Saved copy · current status unverified' : 'Unavailable · reconnect' : 'Current backend record';
      put('retrieved', done ? result + (offline && !cached ? '' : '\n' + (field ? job : booking)) : 'Ready to retrieve');
    }
    change('scenario network saved', () => render(false));
    click('retrieve', () => render(true));
    click('hero-reset', () => {
      defaults('scenario network');
      el('saved').checked = true;
      render(false);
    });
    render(false);
  }

  function payment() {
    let attempt, checked, fresh, prepared, reservation, log;
    function render(event) {
      const declined = checked && attempt.outcome === 1;
      const held = el('held').checked;
      const unknown = 'Payment status unknown. “We’re checking your payment. Keep this reference if you contact us.”';
      const result = reservation ? booking : declined ? 'Payment declined. ' + (held ? 'Dates held.' : 'Hold expired. ' + fresh) : unknown;
      put('guest', attempt ? 'BR-2048 · PAY-2048\n' + result : 'Ready for payment');
      put('desk', reservation || 'No confirmed booking');
      put('counts', Number(!!attempt) + ' attempts · ' + (attempt?.outcome === 2 ? 'unknown' : Number(attempt?.outcome === 0)) + ' charges · ' + Number(!!reservation) + ' reservations');
      if (event) log.push('BR-2048 · PAY-2048 · ' + event);
      put('payment-log', log.join('\n'));
      put('payment-result', prepared ? 'PAY-2048-02 prepared only. Original decline retained.' : event || 'Awaiting payment');
      lock('provider', !!attempt);
      lock('submit', !!attempt);
      lock('lookup', !attempt || prepared);
      lock('back', !attempt);
      lock('held', !declined || prepared || !held);
      lock('availability', !declined || held || prepared);
      lock('recheck', !declined || held || prepared);
      lock('retry', !declined || !held || prepared);
    }
    click('submit', () => {
      attempt = Object.freeze({id:'PAY-2048', outcome:ix('provider')});
      render('Submitted once · response interrupted');
    });
    click('back', () => render('Reopened original booking'));
    click('lookup', () => {
      checked = true;
      if (!attempt.outcome) reservation = booking;
      render('Original payment lookup · ' + ['confirmed and reconciled','declined','unavailable · still unresolved'][attempt.outcome]);
    });
    change('held', () => {
      render('Hold changed');
    });
    click('recheck', () => {
      fresh = ix('availability') ? 'Dates unavailable' : 'New hold established';
      el('held').checked = !ix('availability');
      render(fresh);
    });
    click('retry', () => { prepared = true; render('PAY-2048-02 prepared · no charge'); });
    function reset() {
      defaults('provider availability');
      el('held').checked = true;
      attempt = reservation = null;
      checked = prepared = false;
      fresh = 'Recheck availability.';
      log = [];
      render();
    }
    click('pay-reset', reset);
    reset();
  }

  function decision() {
    const ids = ['freq','reuse','offline','feature','audience'];
    const pending = () => put('recommendation','Choose requirements and evaluate.');
    const preset = tabs('presets', n => {
      ids.forEach((id,i) => { el(id).selectedIndex = [[0,0,0,0,0],[1,1,0,0,0],[2,1,1,1,1]][n][i]; });
      pending();
    });
    change(ids.join(' '), () => {
      for (const b of el('presets').children) b.setAttribute('aria-pressed','false');
      pending();
    });
    click('choice-reset', () => preset(0));
    click('recommend', () => {
      const [freq,reuse,offline,feature,staff] = ids.map(ix);
      const direction = offline || feature === 2 ? 'Technical feasibility test first\nTest device access and recovery on real hardware before choosing web or app.' :
        !freq ? 'Mobile-friendly website first\nCheck whether occasional visits justify installation. Try a browser journey.' :
        reuse || feature || staff ? 'Mobile app worth evaluating\nCompare repeated task effort with a saved web shortcut.' :
        'Compare mobile web and app\nCheck repeat use before committing to installation.';
      put('recommendation',direction + '\n\n' + ids.map((id,i) => ['Usage','Reuse','Offline need','Device access','Audience'][i] + ' · ' + value(id)).join('\n'));
    });
  }

  function upload() {
    const photo = Object.freeze({job:'JOB-1042', file:'PHOTO-1042-01.jpg', op:'UPL-1042-01'});
    let runs, run, closed, temp, local, status, selectedJob;
    const seen = type => run.events.some(e => e.type === type && e.capture === local?.capture);
    function log(event) { run.events.push(Object.freeze({type:event, capture:(local || temp)?.capture})); }
    function render(message) {
      if (message) log(message);
      put('upload-msg', message || 'Capture a sample offline to begin.');
      put('camera', closed ? 'App closed' : value('job') + (temp ? '\nTemporary · ' + temp.file : ''));
      put('queue',local ? [local.job,local.file,local.op].join('\n')+'\n'+status : 'No saved photo');
      const records = run.records;
      put('server',records.map(r=>[r.job,r.file,r.op,r.id].join('\n')).join('\n') || 'No attachment');
      put('upload-counts',run.attempts+' attempts\n'+['JOB-1042','JOB-1043'].map(j=>j+' · '+records.filter(r=>r.job===j).length).join('\n')+'\nDuplicates · '+(records.length-new Set(records.map(r=>r.op)).size));
      const criteria = ['Offline capture and save','Saved across restart','Switched job · original destination verified','Pre-save failure recovered','Lost acknowledgement recovered once','Matching receipt'];
      const observed = criteria.map((_,i)=>runs.some(r=>r.events.some(e=>e.type==='FT0'+(i+1))));
      put('proof',observed.filter(Boolean).length+'/6 · illustrative only\n'+criteria.map((c,i)=>'FT0'+(i+1)+' · '+c+' — '+(observed[i]?'Observed':'Unobserved')).join('\n'));
      put('events',runs.map((r,i)=>'Run '+(i+1)+'\n'+r.events.map(e=>(e.capture ? 'C'+e.capture+' · ' : '')+e.type).join('\n')+'\nAttachments · '+r.records.length).join('\n'));
      lock('capture',closed || !!local || !!temp || !!ix('job'));
      lock('save',closed || !temp);
      lock('close',closed);
      lock('open',!closed);
      for (const id of ['send','mismatch']) lock(id,closed || !local || status==='Confirmed' || !ix('signal'));
    }
    click('capture',()=>{temp=Object.freeze({...photo,capture:++run.sequence});render(ix('signal')?'Captured':'Captured offline');});
    click('save',()=>{
      local=temp; temp=null; status='Pending';
      if (!ix('signal') && seen('Captured offline')) log('FT01');
      render('Saved locally · '+local.op);
    });
    click('close',()=>{closed=true;temp=null;render(local?'Closed with saved record':'Closed · temporary capture discarded');});
    click('open',()=>{closed=false;if(local)log('FT02');render('Reopened');});
    change('job signal delivery',()=>{
      if(selectedJob!==ix('job')){
        selectedJob=ix('job');
        log(selectedJob?'Switched':'Returned to JOB-1042');
      }
      if(run.records[0]?.job===photo.job && seen('Switched'))log('FT03');
      render([value('job'),value('signal'),value('delivery')].join(' · '));
    });
    function receive(receipt) {
      if(['op','job','file','capture'].some(k=>receipt[k]!==local[k]) || !run.records.some(r=>r.id===receipt.id))return render('Rejected mismatched operation, photo or job');
      status='Confirmed';
      if(seen('Failed before save'))log('FT04');
      if(seen('Acknowledgement lost') && run.records.length===1)log('FT05');
      log('FT06');
      render('Confirmed · '+receipt.id);
    }
    click('mismatch',()=>receive({op:'other',job:'JOB-1043',file:'other'}));
    click('send',()=>{
      run.attempts++;
      log('Submitted '+local.op);
      const existing=run.records.find(r=>r.op===local.op);
      if(existing)return receive(existing);
      if(ix('delivery')===1){status='Failed';return render('Failed before save');}
      const receipt=Object.freeze({...local,id:'RCP-1042-01'});
      run.records.push(receipt);
      if(seen('Switched') && receipt.job===photo.job)log('FT03');
      if(!ix('delivery')){status='Unconfirmed';return render('Acknowledgement lost');}
      receive(receipt);
    });
    function start() {
      selectedJob=0;
      run={records:[],events:[],attempts:0,sequence:0}; runs.push(run);
      closed=false; temp=local=null; status='';
      defaults('job signal delivery');
      render();
    }
    function reset(){runs=[];start();}
    click('new-upload',start);
    click('upload-reset',reset);
    reset();
  }

  function bilingual() {
    let results, integrity, generation=0;
    const report=()=>put('evidence',value('device')+' · '+value('language')+'\nRead-back · '+results+'\nReference integrity · '+integrity);
    const mode=tabs('mode',n=>{el('read').hidden=!!n;el('integrity').hidden=!n;});
    function configure() {
      generation++;
      const ar=!ix('language');
      for(const id of ['screen','copy']){
        el(id).dir=ar?'rtl':'ltr';
        el(id).lang=ar?'ar':'en';
      }
      put('copy',ar?'نسخ رقم الحجز':'Copy booking reference');
      el('screen').innerHTML=(ar?'حجزك مؤكد<br>مارينا ريزيدنس<br>رقم الحجز':'Confirmed · Marina Residence<br>Booking reference')+
        ' <bdi dir="ltr">DXB-2048</bdi><br>'+(ar?'تاريخ الوصول · السبت، 23 يناير 2027<br>وقت الوصول · <bdi dir="ltr">15:00 UAE</bdi>':'Arrival · Saturday 23 Jan 2027<br>3 PM UAE');
      el('screen').parentNode.dataset.device=value('device');
      put('copied',value('device')+' · No clipboard evidence');
      defaults('date time');
      el('reference').value=el('draft').value='';
      results=integrity='Unchecked';
      report();
    }
    change('device language',configure);
    const invalidate=()=>{results='Unchecked';report();};
    el('reference').oninput=invalidate;
    change('date time',invalidate);
    click('evaluate',()=>{
      const ok=[value('reference')===ref,ix('date')===3,ix('time')===3];
      results=ok.filter(Boolean).length+'/3 · '+ok.map((b,i)=>['Reference','Date','Time'][i]+(b?' correct':' incorrect')).join(', ');
      report();
    });
    click('copy',async()=>{
      const current=generation;
      try {
        await navigator.clipboard.writeText(ref);
        if(generation===current)put('copied','Clipboard write succeeded · '+ref);
      } catch {
        if(generation!==current)return;
        const range=document.createRange();
        range.selectNodeContents(el('screen').querySelector('bdi'));
        getSelection().removeAllRanges();getSelection().addRange(range);
        put('copied','Clipboard unavailable · copy the selected reference manually');
      }
    });
    el('draft').oninput=()=>{integrity='Unchecked';report();};
    click('insert',()=>{el('draft').value=ref;integrity='Simulated insertion only · unchecked';report();});
    click('compare',()=>{integrity=value('draft')===ref?'Exact match':'Mismatch';report();});
    click('bi-reset',()=>{defaults('device language');mode(0);configure();});
    configure();
  }

  function lifecycle() {
    let run=0, tx, events, saved, current, displayed, accepted, step;
    function checks(){
      return [tx.length>0 && events.includes('Interrupted'),events.includes('Closed'),
        !!displayed && displayed.version===current.version,new Set(tx.map(t=>t.id)).size===1,
        !!displayed && displayed.ref===current.ref && saved.ref===current.ref && tx.every(t=>t.ref===displayed.ref)];
    }
    function render(note=''){
      const ar=ix('locale'), score=checks().filter(Boolean).length;
      const issue=tx.length>1?'Duplicate charge · release blocked':score<5?'Verification incomplete':'Eligible for owner acceptance';
      const screen=el('display');
      screen.lang=ar?'ar':'en';screen.dir=ar?'rtl':'ltr';
      const labels=ar?['جاهز','انقطع الاتصال','التطبيق مغلق','التطبيق مغلق','غير مؤكد','حجزك مؤكد']:['Ready','Response interrupted','Closed','Closed','Unverified','Confirmed'];
      screen.innerHTML=labels[step]+(displayed?'<br><bdi dir="ltr">'+displayed.ref+' · v'+displayed.version+' · '+displayed.time+' UAE</bdi>':'');
      put('ledger',tx.map(t=>t.id+' · '+t.ref+' · AED 1,200').join('\n')+'\nSuccessful transactions · '+new Set(tx.map(t=>t.id)).size+'\n'+events.join(' → '));
      put('checks',score+'/5 · '+issue+'\n'+checks().map((v,i)=>(v?'✓ ':'— ')+['Interrupted payment','Closure','Current version','One transaction','Matching identities'][i]).join('\n')+'\n'+note);
      put('release','Run '+run+' · '+value('build')+' · iPhone · '+value('locale')+'\n'+(saved?
        ref+' · Marina Residence · 23 Jan 2027\nNotification v1 · '+saved.time+' UAE\nBackend v'+current.version+' · '+current.time+' UAE\nRetrieved '+(displayed?'v'+displayed.version:'—'):'No reservation')+
        '\n'+tx.length+' transactions · '+score+'/5 · '+issue+'\n'+(accepted?'Accepted by '+accepted.actor+' · run '+accepted.run:'Awaiting authorised owner'));
      ['interrupt','shut','update'].forEach((id,i)=>lock(id,step!==i));
      lock('notice',step<3);
      lock('fetch',step<4);
      lock('accept',score!==5 || !ix('reviewer') || !!accepted);
    }
    function start(){
      run++;step=0;tx=[];events=[];current=saved=displayed=accepted=null;
      render();
    }
    click('interrupt',()=>{
      tx.push(Object.freeze({id:'TX-01',ref}));
      saved=current=Object.freeze({ref,version:1,time:'15:00'});
      events.push('Interrupted');step=1;render();
    });
    click('shut',()=>{events.push('Closed');step=2;render();});
    click('update',()=>{current=Object.freeze({...current,version:2,time:'16:30'});step=3;render();});
    click('notice',()=>{step=Math.max(step,4);render('Opened v1 · retrieve latest');});
    click('fetch',()=>{
      if(ix('online') || saved.ref!==current.ref)return render('Offline or invalid reservation · unverified. Reconnect and retry.');
      if(!ix('build') && tx.length===1)tx.push(Object.freeze({id:'TX-02',ref}));
      displayed=current;step=5;render('Retrieved v2');
    });
    click('accept',()=>{
      accepted=Object.freeze({actor:value('reviewer'),candidate:value('build'),device:'iPhone',language:value('locale'),run,evidence:Object.freeze(checks())});
      render();
    });
    change('build locale',start);
    change('online reviewer',()=>render());
    click('new-life',start);
    click('life-reset',()=>{defaults('build locale online reviewer');run=0;start();});
    start();
  }

  function stores(){
    const blank=()=>({build:0,metadata:1,gates:Array(6).fill(null),prepared:false,verified:false,
      stage:'Preparation',history:[],submissions:[],revision:null,scope:0});
    let platforms;
    const selected=()=>platforms[ix('store')];
    const record=(s,action)=>{
      const item=Object.freeze({id:value('store')+' #'+(s.history.length+1),action,build:'1.0.'+s.build,metadata:s.metadata});
      s.history.push(item);
      return item.id;
    };
    function render(){
      const s=selected(), role=ix('actor'), pending=s.stage==='Changes requested';
      const preparing=['Preparation','Ready'].includes(s.stage);
      const last=s.submissions.at(-1);
      if(preparing)s.stage=s.gates.every(Boolean)?'Ready':'Preparation';
      put('guide',['Confirm authorised access and submit. Coordinate reviewer responses.','Prepare builds and correct defects.','Verify the affected build.','Confirm business ownership, design team screenshots, description, declarations, verified candidate and extra work.'][role]);
      lock('prepare',!preparing || role!==1 || s.prepared);
      lock('verify',!preparing || role!==2 || !s.prepared || s.verified);
      s.gates.forEach((g,i)=>{
        lock('gate'+i,!preparing || !!g || role!==(i===1?0:3) || (i===2 && !s.verified));
        el('gate'+i).setAttribute('aria-pressed',!!g);
      });
      put('listing',value('store')+' · 1.0.'+s.build+' · metadata v'+s.metadata+'\n'+(s.metadata===1?'Discover properties and manage your stay.':'Retrieve confirmed reservations and manage arrival information.'));
      put('ready',s.gates.filter(Boolean).length+'/6 · '+s.stage+'\n'+(last?.id||'No submissions'));
      lock('submit-store',s.stage!=='Ready'||role!==0);
      lock('review',s.stage!=='Under simulated review');
      lock('publish',s.stage!=='Await publication'||!last||s.approved!==last.id);
      lock('scope-state-apply',!pending || role!==(ix('scope-state')===2?3:0));
      lock('revise',!pending || !s.scope || role!==(s.revision===1?1:0));
      put('store-status',pending?['Description clarification · submission lead','Booking recovery defect · developer'][s.revision]+' · '+['Investigation only','Included','Additional work approved'][s.scope]:'Design team prepares screenshots. External decisions are illustrative. Approval and publication are separate.');
      put('submissions',s.history.map(e=>e.id+' · '+e.action+' · '+e.build+' · v'+e.metadata).join('\n'));
    }
    const act=(id,fn)=>click(id,()=>{fn(selected());render();});
    act('prepare',s=>{s.prepared=record(s,'Developer prepared build');});
    act('verify',s=>{s.verified=record(s,'QA verified '+s.prepared);});
    for(let i=0;i<6;i++)act('gate'+i,s=>{
      s.gates[i]=record(s,value('actor')+' · '+el('gate'+i).textContent+(i===2?' · '+s.verified:''));
    });
    act('submit-store',s=>{
      const id=value('store')+' S'+(s.submissions.length+1);
      s.submissions.push(Object.freeze({id,platform:value('store'),build:'1.0.'+s.build,metadata:s.metadata,actor:value('actor'),approvals:Object.freeze([...s.gates])}));
      record(s,id+' · '+value('actor')+' submitted · '+s.gates.join(', '));
      s.stage='Under simulated review';
    });
    act('review',s=>{
      const id=s.submissions.at(-1).id;
      record(s,id+' · External · '+value('outcome'));
      if(ix('outcome')===2){
        s.approved=id;
        record(s,id+' · Store approved');
        s.stage='Await publication';
      }else{
        s.stage='Changes requested';s.revision=ix('outcome');s.scope=0;
        defaults('scope-state');
      }
    });
    act('publish',s=>{s.stage='Publication confirmed';record(s,s.approved+' · External publication confirmed');});
    act('scope-state-apply',s=>{s.scope=ix('scope-state');record(s,value('actor')+' · '+value('scope-state'));});
    act('revise',s=>{
      if(s.revision){
        s.build++;s.gates[2]=null;s.verified=false;
        s.prepared=record(s,'Developer investigated, corrected and prepared new build');
      }else{
        s.metadata++;s.gates[4]=null;record(s,'Lead revised description');
      }
      s.stage='Preparation';s.revision=null;s.scope=0;
    });
    change('actor outcome scope-state',render);
    change('store',()=>{el('scope-state').selectedIndex=selected().scope;render();});
    act('clear-store',()=>{platforms[ix('store')]=blank();defaults('scope-state');});
    function reset(){platforms=[blank(),blank()];defaults('store actor outcome scope-state');render();}
    click('reset-stores',reset);reset();
  }

  function rates(row) {
    const [sessions,crashes,starts,completed,eligible,returned]=row;
    if(row.length!==6 || row.some(n=>!Number.isSafeInteger(n)||n<0) || crashes>sessions || completed>starts || returned>eligible)throw new RangeError('Invalid counts');
    return [sessions,sessions?100*(sessions-crashes)/sessions:null,starts?100*completed/starts:null,eligible?100*returned/eligible:null];
  }

  function health(){
    const data=[
      [[4000,20,2000,1700,800,400],[6000,60,3000,2400,1200,500]],
      [[4800,48,2400,1920,960,432],[7200,192,3600,2280,1440,528]]
    ];
    function analytics(){
      const [base,current]=data.map(pair=>ix('os')?pair[ix('os')-1]:pair[0].map((n,i)=>n+pair[1][i]));
      const chosen=ix('version')?base:current;
      const a=rates(base),b=rates(chosen);
      const fmt=n=>n===null?'Not available':String(+n.toFixed(2));
      const counts=(row,i)=>[row[0],(row[0]-row[1])+'/'+row[0],row[3]+'/'+row[2],row[5]+'/'+row[4]][i];
      el('kpi').innerHTML=['Sessions','Crash-free','Completion','Repeat use'].map((name,i)=>{
        const delta=i?b[i]-a[i]:a[i]?100*(b[i]-a[i])/a[i]:null;
        const unit=i?'%':'';
        const max=i?100:Math.max(a[i],b[i],1);
        return '<div class="ma-box ma-pale"><strong>'+name+'</strong><br>'+fmt(a[i])+unit+' → '+fmt(b[i])+unit+
          '<i style="width:'+100*a[i]/max+'%"></i><i style="width:'+100*b[i]/max+'%"></i>'+
          (delta>0?'+':'')+fmt(delta)+(i?' pp':'%')+'<br><small>'+counts(base,i)+' → '+counts(chosen,i)+'</small></div>';
      }).join('');
      put('analysis',ix('version')?'Baseline selected · same observation window.':'Check Android 1.1.0 in particular. The comparison suggests investigation, not a cause.');
    }
    const needs=[['Device and OS','Reproduction steps','Sanitised diagnostics'],['Affected OS and devices','Test matrix','Affected tasks'],['User requirement','Affected systems','Agreed acceptance criteria']];
    const blank=()=>({flags:[false,false,false],scope:0,stage:0,history:[]});
    let issues;
    const current=()=>issues[ix('ticket')];
    const record=(s,action)=>{
      const id='MOB-'+(101+ix('ticket'))+' #'+(s.history.length+1);
      s.history.push(Object.freeze({id,action,actor:value('role'),flags:Object.freeze([...s.flags]),scope:s.scope}));
      return id;
    };
    function render(){
      const s=current(),role=ix('role');
      if(s.stage===1||s.stage===2)s.stage=s.flags.every(Boolean)&&s.scope?2:1;
      s.flags.forEach((v,i)=>{
        const item=el('item'+i);
        item.checked=v;item.parentNode.lastChild.textContent=needs[ix('ticket')][i];
        item.disabled=!!role || s.stage<1 || s.stage>2;
      });
      lock('investigate',!!role||s.stage!==0);
      lock('coverage-apply',role!==(ix('coverage')===2?2:0)||s.stage<1||s.stage>2);
      lock('complete',!!role||s.stage!==2);
      lock('pass',role!==1||s.stage!==3);
      lock('fail',role!==1||s.stage!==3);
      lock('resolve',role!==2||s.stage!==4);
      lock('reopen',role!==2||s.stage!==5);
      put('support',['Reported','Investigating','Work authorised','Work completed · awaiting QA verification','Verified · awaiting client owner','Authorised closure'][s.stage]+' · '+s.flags.filter(Boolean).length+'/3 · '+['Scope pending','Included','Additional work approved'][s.scope]);
      put('tickets',s.history.map(e=>e.id+' · '+e.actor+' · '+e.action).join('\n'));
    }
    const act=(id,fn)=>click(id,()=>{fn(current());render();});
    act('investigate',s=>{record(s,'Investigating');s.stage=1;});
    act('coverage-apply',s=>{s.scope=ix('coverage');record(s,value('coverage'));});
    needs.forEach((_,i)=>change('item'+i,()=>{
      const s=current();s.flags[i]=el('item'+i).checked;record(s,needs[ix('ticket')][i]+' · '+s.flags[i]);render();
    }));
    act('complete',s=>{s.work=record(s,'Completed');s.stage=3;});
    act('pass',s=>{s.qa=record(s,'Verified '+s.work);s.stage=4;});
    act('resolve',s=>{record(s,'Closed against '+s.qa);s.stage=5;});
    for(const id of ['fail','reopen'])act(id,s=>{
      record(s,id+' · investigation reopened for '+s.work);
      s.flags.fill(false);s.stage=1;s.work=s.qa=null;
    });
    change('os version',analytics);
    change('role coverage',render);
    change('ticket',()=>{el('coverage').selectedIndex=current().scope;render();});
    function reset(){
      issues=needs.map(blank);
      defaults('os version ticket role coverage');
      analytics();render();
    }
    click('reset-health',reset);
    reset();
  }


  function platform() {
    const inputs=['devices','capability','similarity','maintainer'];
    const domains=['IAB','OSX','EMD','KU'];
    const presets=['BOEK','BOEK','ISEK','AODK','BODK','AXEK','BSMU'];
    const designs={
      T:['Technical investigation required','Target devices','Capability probe','Open decision','Test the specific constraint before selecting a platform.'],
      I:['Native iOS','iPhone','iOS client','Service','One Apple audience. Assign iOS release and update ownership.'],
      A:['Native Android','Android','Android client','Service','One Android audience. Maintain the device range and OS compatibility.'],
      N:['Separate native implementations','iOS · Android','iOS client · Android client','One service','Distinct core flows need two release and maintenance tracks.'],
      F:['Flutter','iOS · Android','Shared Flutter client','iOS build · Android build','Equivalent standard journeys allow shared maintenance with native plugin review.']
    };
    function draw(type){
      const shapes=designs[type]?.slice(1,4)||['Devices','Client architecture','Delivery'];
      el('diagram').replaceChildren();
      shapes.forEach((label,i)=>{
        if(i){
          const split=type==='N'||(type==='F'&&i===1);
          const path=!type?'':type==='N'&&i===1?'M50 0V36M150 0V36':type==='F'&&i===2?'M100 0V18H50V36M100 18H150V36':
            split?'M50 0V18H100V36M150 0V18H100': 'M100 0V36';
          el('diagram').insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 200 36"><path d="'+path+'"/></svg>');
        }
        const tag=document.createElement('b');
        tag.textContent=label;
        el('diagram').append(tag);
      });
    }
    function clear(){
      draw();
      put('direction','Choose requirements and evaluate.');
      put('maintenance-note','Verify device features on actual target devices.');
    }
    function apply(){
      const tuple=presets[ix('preset')];
      if(!domains.every((domain,i)=>domain.includes(tuple[i]))){
        defaults('preset');
        clear();
        put('direction','This preset has no valid similarity setting. Choose the requirements individually.');
        return;
      }
      inputs.forEach((id,i)=>{el(id).selectedIndex=domains[i].indexOf(tuple[i]);});
      clear();
    }
    change('preset',apply);
    change(inputs.join(' '),()=>{defaults('preset');clear();});
    click('native-reset',()=>{defaults('preset');apply();});
    click('decide',()=>{
      const [d,c,s,m]=inputs.map((id,i)=>domains[i][ix(id)]);
      const rule=[c==='X',d==='I',d==='A',s==='D',c==='S'||s==='M'||m==='U',true].indexOf(true)+1;
      const type=' TIANTF'[rule];
      const design=designs[type];
      draw(type);
      put('direction',design[0]+' · Rule '+rule+'\n'+design[4]);
      put('maintenance-note',[inputs.map(value).join(' · '),
        c==='X'&&'Test specialist hardware or background behaviour.',
        c==='S'&&'Test camera or notification delivery.',
        s!=='E'&&'Compare the differing journey steps.',
        m==='U'&&'Nominate a maintenance owner before delivery.',
        d==='B'&&'Test both platforms separately, even with shared code.',
        'Verify device features on actual target devices. This example cannot establish feasibility.'
      ].filter(Boolean).join('\n'));
    });
    apply();
  }

  function estimate(){
    const items=[
      ["B01","G","Always","Pick dates","bound stay"],
      ["B02","G","Always","Review property","identify venue"],
      ["B03","G","Always","Retrieve booking","show status"],
      ["B04","B","Always","Check inventory","prevent unavailable stays"],
      ["B05","B","Always","Identify payment","reconcile retry"],
      ["B06","B","Always","Confirm booking","issue one reference"],
      ["B07","S","Always","Find reservation","support guest"],
      ["B08","S","Always","View payment","answer uncertainty"],
      ["B09","S","Always","Record exception","assign follow-up"],
      ["B10","T","Always","Device checks","validate layout"],
      ["B11","T","Always","Recovery test","detect duplicate"],
      ["B12","T","Always","Release sign-off","assign decision"],
      ["B13","P","Always","Failure log","trace incidents"],
      ["B14","P","Always","Support contact","route reports"],
      ["B15","P","Always","Update review","assess compatibility"],
      ["O01","G","L","Arabic labels","localise screens"],
      ["O02","G","L","Isolated reference","preserve order"],
      ["O03","S","L","Arabic reception view","compare records"],
      ["O04","T","L","RTL regression","check direction"],
      ["O05","G","C","Saved itinerary","support offline access"],
      ["O06","B","C","Version endpoint","detect stale copy"],
      ["O07","T","C","Restart test","check saved data"],
      ["O08","P","C","Sync alert","flag stale retrieval"],
      ["O09","G","N","Reminder settings","capture opt-in"],
      ["O10","B","N","Reminder queue","deduplicate sends"],
      ["O11","G","N","Deep link","open current record"],
      ["O12","T","N","Stale alert test","verify refresh"],
      ["O13","P","N","Notification log","trace delivery"],
      ["O14","G","A","Change form","request arrival edit"],
      ["O15","B","A","Version guard","block conflicts"],
      ["O16","S","A","Staff decision","review amendment"],
      ["O17","T","A","Conflict test","verify rejection"],
      ["O18","P","A","Change audit","retain history"]
    ];
    // ID, required switch, invalidating switches, operation, expected observation.
    const probes=[
      ["E01","Always","","Read booking","DXB-2048"],
      ["E02","Always","A","Query 23–25 Jan stock",1],
      ["E03","Always","","Retry PAY-2048 twice and count charges",1],
      ["E04","Always","L","Lookup BR-2048 at reception","DXB-2048"],
      ["E05","L","L","Read Arabic reference direction on Arabic screen","ltr"],
      ["E06","L","L","Copy displayed reference preserving hyphen","DXB-2048"],
      ["E07","C","C","Close and reopen saved v1 offline","v1 unverified"],
      ["E08","C","CA","Reconnect after arrival changed to v2","16:30"],
      ["E09","N","N","Queue same reminder ID twice and count",1],
      ["E10","N","CN","Open stale v1 link with backend v2","v2"],
      ["E11","A","A","Submit v1 change against v2 and count writes",0],
      ["E12","A","NA","Approve valid v1 edit and inspect new arrival","16:30"]
    ];
    const switches=[0,1,2,3].map(i=>'req'+i);
    const bits=()=>switches.map(k=>Number(el(k).checked)).join('');
    const active=row=>row[1]==='Always'||bits()['LCNA'.indexOf(row[1])]==='1';
    const modes=new Map(),valid=new Map();
    let revision,reviews,config;
    function observe(id,bad){
      const [arabic,cache,notify,edit]=config.split('').map(Number);
      const booking={ref,version:'v1',time:'15:00',inventory:1};
      const prior={...booking};
      const records=new Map();
      const insert=key=>records.set(bad?records.size:key,true);
      const amend=()=>{
        booking.time='16:30';
        booking.version='v2';
        if(notify)booking.reminder={time:booking.time};
      };
      switch(id){
        case 'E01': return bad?'DXB-2049':booking.ref;
        case 'E02':
          if(edit)amend();
          if(bad)booking.inventory--;
          return booking.inventory;
        case 'E03': case 'E09': {
          const key=id==='E03'?'PAY-2048':'REM-2048';
          insert(key); insert(key);
          return records.size;
        }
        case 'E04': {
          const desk=new Map();
          if(!bad)desk.set('BR-2048',{en:ref,ar:ref});
          return desk.get('BR-2048')?.[arabic?'ar':'en']||'absent';
        }
        case 'E05': case 'E06': {
          const screen=document.createElement('div');
          screen.lang='ar';screen.dir='rtl';screen.textContent='رقم الحجز ';
          const code=document.createElement('bdi');
          code.dir=bad?'rtl':'ltr';code.textContent=ref;screen.append(code);
          if(id==='E05')return code.dir;
          return bad?code.textContent.replace('-',''):code.textContent;
        }
        case 'E07': {
          const restored=JSON.parse(JSON.stringify(prior));
          return restored.version+(bad?' current':' unverified');
        }
        case 'E08': case 'E10': {
          if(edit)amend();
          else Object.assign(booking,{version:'v2',time:'16:30'});
          const saved=cache?{...prior}:prior;
          const current=bad?saved:booking;
          return id==='E08'?current.time:current.version;
        }
        case 'E11':
          amend();
          if(bad||prior.version===booking.version)insert('EDIT-2048');
          return records.size;
        case 'E12':
          if(!bad)amend();
          return booking.reminder?.time||booking.time;
      }
    }
    function render(){
      const list=items.filter(r=>r[2]==='Always'||config['LCNA'.indexOf(r[2])]==='1');
      const required=probes.filter(active);
      const selected=value('probe').slice(0,3);
      el('probe').replaceChildren(...required.map(([id,,,name])=>new Option(id+' · '+name)));
      el('probe').selectedIndex=Math.max(0,required.findIndex(r=>r[0]===selected));
      const id=required[ix('probe')][0];
      el('fault').selectedIndex=modes.get(id)||0;
      put('total','Revision '+revision+' · '+config+' · '+list.length+' work items');
      put('categories',['Guest app','Booking system','Staff access','Testing and release','Ongoing support']
        .map((s,i)=>s+' · '+list.filter(r=>r[1]==='GBSTP'[i]).length).join('\n'));
      put('items',list.map(([key,,,name,why])=>key+' · '+name+' · '+why).join('\n'));
      const count=required.filter(([k])=>valid.get(k)?.pass).length;
      const result=valid.get(id);
      put('observed',result?result.summary+(result.revision!==revision?' · carried forward':''):'Awaiting observation · '+id);
      put('progress',count+'/'+required.length+' passed'+(count===required.length?' · Ready for scope review only':'')+'\n'+
        required.map(([k])=>k+' '+(valid.has(k)?valid.get(k).pass?'✓':'failed':'—')).join(' · '));
      put('reviews',reviews.map(r=>r.summary+' · '+r.config+' · '+r.event+' · '+r.mode).join('\n'));
    }
    switches.forEach((key,i)=>change(key,()=>{
      if(config===bits())return;
      config=bits(); revision++;
      for(const [id,,dependencies] of probes)if(dependencies.includes('LCNA'[i]))valid.delete(id);
      render();
    }));
    change('probe',render);
    change('fault',()=>{
      const id=value('probe').slice(0,3);
      if((modes.get(id)||0)!==ix('fault'))valid.delete(id);
      modes.set(id,ix('fault'));render();
    });
    click('check',()=>{
      const row=probes.find(r=>r[0]===value('probe').slice(0,3));
      if(!row||!active(row)||config!==bits())return;
      const [id,,deps,event,expected]=row;
      const observed=observe(id,ix('fault')),pass=observed===expected;
      const signature=[...deps].map(k=>config['LCNA'.indexOf(k)]).join('');
      const summary=id+' · r'+revision+' · expected '+expected+' · observed '+observed+(pass?' · Pass':' · Fail');
      const review=Object.freeze({id,config,revision,event,signature,expected,observed,pass,mode:value('fault'),summary});
      reviews.push(review);valid.set(id,review);render();
    });

    let sample,transaction,confirmed;
    function compare(){
      put('sample',['BR-2048 · Illustrative screens only','Sample BR-2048 · Marina Residence','DXB-2048 preview only · no payment'][sample]);
      lock('sample-open',sample!==0);lock('sample-confirm',sample!==1);
      lock('reply',!!transaction);lock('compare-pay',!!transaction);
      lock('compare-check',!transaction||confirmed);lock('lookup-mode',!transaction||confirmed);
      put('comparison',!transaction?'BR-2048 · One stay available':(confirmed?'Confirmed · DXB-2048':'Unknown · check original')+
        '\nPAY-2048 · '+transaction.charges.length+' charge · '+transaction.bookings.length+' reservation');
    }
    function reconcile(mode){
      const response=mode===1?null:{payment:transaction.charges[0],request:transaction.key,booking:mode===2?'DXB-9999':transaction.bookings[0]};
      confirmed=!!response&&response.payment==='PAY-2048'&&response.request==='BR-2048'&&response.booking===ref&&
        transaction.charges.length===1&&transaction.bookings.length===1;
      compare();
    }
    click('sample-open',()=>{sample=1;compare();});
    click('sample-confirm',()=>{sample=2;compare();});
    click('compare-pay',()=>{
      if(transaction)return;
      transaction=Object.freeze({key:'BR-2048',charges:Object.freeze(['PAY-2048']),bookings:Object.freeze([ref])});
      reconcile(ix('reply')?0:1);
    });
    click('compare-check',()=>reconcile(ix('lookup-mode')));
    function clear(){sample=0;transaction=null;confirmed=false;defaults('reply lookup-mode');compare();}
    function reset(){
      switches.forEach(id=>{el(id).checked=false;});
      revision=0;config=bits();reviews=[];valid.clear();modes.clear();defaults('probe');clear();render();
    }
    click('comparison-reset',clear);click('estimate-reset',reset);reset();
  }


  function architecture(){
    const nodes=[
      ["N01","Guest app","Input and display, session draft only","Send request ID and own booking key, display returned projection, no direct writes"],
      ["N02","App backend","Association check and orchestration, request ledger","Route permitted lookup or staff referral, expose only correlated status"],
      ["N03","Reservation system","Confirmed booking and arrival version","Read by booking key, return reference, arrival, version and status, no app edits"],
      ["N04","Payment provider","Payment ledger","Lookup PAY-2048 by BR-2048, return status and payment key only, never charge"],
      ["N05","Staff desk","Exception case register","Create once by request key, return case ID, no booking mutation"],
      ["N06","Retail inventory","SKU quantity and allocation ledger","Check SKU and allocate at most once per key, return availability and allocation ID only"]
    ];
    // Directed exchanges. The backend is the only route to a record owner.
    const routes=[
      [[1,2,ref],[2,3,'Read own booking'],[3,2,'Confirmed v1 · 15:00'],[2,1,'Confirmed · 15:00']],
      [[1,2,'BR-2048'],[2,4,'Check original payment'],[4,2,'PAY-2048 settled'],[2,3,'Find associated stay'],[3,2,ref],[2,1,'Reconciled · no new charge']],
      [[1,2,'Propose 16:30'],[2,3,'Read booking'],[3,2,'v1 · 15:00'],[2,5,'Direct edit unsupported · refer CASE-03'],[5,2,'CASE-03 recorded'],[2,1,'Pending staff review · unchanged']],
      [[1,2,'Saved v1 · '+ref],[2,3,'Read latest'],[3,2,'v2 · 16:30'],[2,1,'Refreshed v2 · 16:30']]
    ];
    const faults=['Booking missing','Payment unavailable · unresolved','Case rejected','DXB-9999 · reference mismatch'];
    const map=root.querySelector('.ma-map');
    map.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"></svg>');
    const svg=map.firstElementChild;
    function connect(){
      const center=i=>{
        const b=el('node'+i);
        return [b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2];
      };
      const [x,y]=center(1);
      svg.innerHTML=[0,2,3,4,5].map((i,k)=>{
        const [a,b]=center(i);
        const side=i%2?map.clientWidth-3:3;
        const d=k?'M'+x+' '+y+' H'+side+' V'+b+' H'+a:'M'+x+' '+y+' V'+b;
        return '<path d="'+d+'"/>';
      }).join('');
    }
    new ResizeObserver(connect).observe(map);
    let selected,log,finished,cases,generation=0,retailGeneration=0,retail;
    function inspect(n){
      selected=n;
      nodes.forEach((_,i)=>el('node'+i).setAttribute('aria-pressed',i===n));
      const last=log.filter(e=>[e.from,e.to].includes(n+1)).at(-1);
      const summary=[ref,'C01 · assigned',ix('journey')===3?'v2 · 16:30':'v1 · 15:00','PAY-2048 · settled',cases.size+' case(s)','DT-208-160-OAK'][n];
      put('inspection',nodes[n].join('\n')+'\n'+summary+'\n'+(last?last.output:'No journey exchange'));
    }
    nodes.forEach((_,i)=>click('node'+i,()=>inspect(i)));
    function render(){
      const j=ix('journey'),last=log.at(-1);
      lock('advance',finished);
      lock('journey',!!last);lock('journey-mode',!!last);
      put('stage','REQ-0'+(j+1)+' · '+log.length+'/'+routes[j].length+'\n'+
        (last?last.output:'Ready to send')+(finished?(last.failed?' · Stopped':' · Complete'):''));
      put('steps',log.map(e=>e.ordinal+' · N0'+e.from+' → N0'+e.to+' · '+e.output).join('\n'));
      nodes.forEach((_,i)=>el('node'+i).classList.toggle('ma-current',last?.to===i+1));
      inspect(selected);
    }
    function next(ordinal,customer='C01'){
      const j=ix('journey'),route=routes[j],key=generation+'/REQ-0'+(j+1);
      if(finished||customer!=='C01'||ordinal!==log.length||!route[ordinal]||
        (ordinal && log.at(-1).key!==key))return;
      const [from,to,normal]=route[ordinal];
      const failed=!!ix('journey-mode')&&ordinal===[2,2,4,2][j];
      const output=failed?faults[j]+' · N02 → N01':normal;
      if(from===5&&!failed)cases.add(key);
      log.push(Object.freeze({key,ordinal:ordinal+1,from,to,input:log.at(-1)?.output||customer,output,failed}));
      finished=failed||log.length===route.length;
      render();
    }
    function arm(){
      const expected=log.length;
      el('advance').onclick=()=>{next(expected);arm();};
    }
    change('journey journey-mode',render);
    function reset(){
      generation++;selected=0;log=[];finished=false;cases=new Set();
      defaults('journey journey-mode');render();arm();
    }
    function allocate(sku='DT-208-160-OAK',qty=1){
      if(sku!=='DT-208-160-OAK'||qty!==1)return;
      if(!retail){
        const stock=ix('stock')?0:1;
        const allocated=stock>=qty;
        retail=Object.freeze({key:retailGeneration+'/RET-01',sku,qty,remaining:stock-(allocated?qty:0),allocation:allocated?'ALLOC-01':'Unavailable'});
      }
      lock('stock',true);
      put('allocation','RET-01 · '+retail.allocation+' · Remaining '+retail.remaining);
      put('hops','N01 → N02 · '+sku+' × 1\nN02 → N06 · Check and allocate\nN06 → N02 · '+retail.allocation+'\nN02 → N01 · Result returned');
    }
    function clear(){
      retailGeneration++;retail=null;defaults('stock');lock('stock',false);
      put('allocation','RET-01 · Awaiting request');put('hops','');
    }
    click('allocate',()=>allocate());click('retail-reset',clear);
    click('journey-reset',reset);click('arch-reset',()=>{reset();clear();});
    reset();clear();
  }


  // Each run owns its ledger. A successor replaces the active pointer only.
  const roleMask=['','1100','1100','0100','0100','0100','0010','0100','1100','0010','0100','0001','0001'];
  const actors=['C01','D01','A01','X01'];
  const phases=['Ready','Denied','Read','Checking','Version conflict','Slot changed or unavailable',
    'Validated','Authorised','Committed','Receipt unavailable','Receipt rejected','Receipt matched','Eligible','Accepted'];
  const freeze=Object.freeze;
  const sameFields=(a,b)=>!!a&&!!b&&Object.keys(b).every(k=>a[k]===b[k]);
  function amendment(id,profile,own,current,available){
    const initial=freeze({id,profile,own,current,available});
    const events=[],proof=new Map(),ledger=new Map(),requests=[],validations=[],approvals=[],acceptances=[];
    let record=freeze({ref,owner:own?'C01':'C99',version:current?1:2,time:current?'15:00':'15:30',available,generation:0});
    let state=0,request,version,slot,validation,approval,matched,commit;
    const key=()=>id+'/'+request?.name;
    function allowed(p,actor){
      if(roleMask[p]?.[actor]!=='1'||!actors[actor])return false;
      if(p===1)return true;
      if(!own||profile===0||!state)return false;
      if(p>=11)return state>=3&&state<=7;
      switch(p){
        case 2:return state===2;
        case 3:return state===3&&!version;
        case 4:return state===3&&!!version&&!slot;
        case 5:return state===3&&!!slot;
        case 6:return state===6;
        case 7:return state===7||!!commit;
        case 8:return !!commit;
        case 9:return state===12;
        case 10:return state===4||(state===5&&record.available&&record.generation!==request.generation);
        default:return false;
      }
    }
    function clear(){
      version=slot=validation=approval=null;
    }
    function conflict(){
      if(record.version!==request.version||record.time!==request.source)return 4;
      if(!record.available||record.generation!==request.generation)return 5;
      return 0;
    }
    function award(code){
      if(!proof.has(code))proof.set(code,freeze({run:id,through:events.length,request:request?.name}));
    }
    function perform(p,actor,mode=0,params={}){
      const prior=state;
      const finish=(next,message,success=true)=>{
        state=next;
        events.push(freeze({seq:events.length+1,run:id,actor:actors[actor],p,prior,next,
          request:request?.name,version:record.version,generation:record.generation,available:record.available,message,success}));
        return message;
      };
      const deny=()=>finish(state,'Operation unavailable',false);
      if(!allowed(p,actor)){
        const msg=deny();
        if(p===2&&profile===0&&state===2&&own&&actor<2)award('AC02');
        return msg;
      }
      if(p===1){
        if(!own){finish(1,'Access denied',false);award('AC01');return 'Access denied';}
        return finish(state||2,'Authorised booking lookup');
      }
      if(record.owner!=='C01'||record.ref!==ref||params.key&&params.key!==key())return deny();
      if(p===2||p===10){
        const parent=request?.name;
        request=freeze({run:id,profile,ref,owner:'C01',target:'16:30',root:'AMD-2048-R01',parent,
          name:'AMD-2048-R'+String(requests.length+1).padStart(2,'0'),
          source:parent?record.time:'15:00',version:parent?record.version:1,generation:parent?record.generation:0});
        requests.push(request);clear();
        return finish(3,request.name+' · '+(parent?'successor of '+parent:'opened'));
      }
      if(p===11||p===12){
        const old=record;
        record=freeze(p===11?{...record,version:record.version+1,time:record.time==='15:00'?'15:30':'15:00'}:
          {...record,available:!record.available,generation:record.generation+1});
        clear();
        return finish(conflict(),p===11?'External update v'+old.version+' → v'+record.version:
          'Slot '+(old.available?'withdrawn':'restored')+' · generation '+record.generation);
      }
      if(p===7&&commit){
        if(!sameFields(params.payload||request,commit.request))return deny();
        const msg=finish(state,'Replay · '+commit.receipt.commit+' · no new write');
        if(ledger.size===1&&record.version===commit.receipt.after)award('AC05');
        return msg;
      }
      if(p<=7){
        const issue=conflict();
        if(issue===4||issue===5&&p!==3){
          clear();return finish(issue,issue===4?'Version conflict':'Slot unavailable or changed',false);
        }
      }
      if(p===3){
        version=record;
        const msg=finish(3,'Observed v'+version.version);
        if(request.parent&&events.some(e=>e.request===request.parent&&e.next===4))award('AC03');
        return msg;
      }
      if(p===4){
        if(version!==record)return deny();
        slot=record;
        const msg=finish(3,'16:30 slot available');
        const unavailable=events.find(e=>!e.available&&e.next===5);
        if(request.parent&&unavailable&&events.some(e=>e.seq>unavailable.seq&&e.p===12&&e.success&&e.available))award('AC04');
        return msg;
      }
      if(p===5){
        if(version!==record||slot!==record)return deny();
        validation=freeze({name:'VAL/'+key()+'/1',request,record,actor:actors[actor],checks:freeze([version,slot])});
        validations.push(validation);return finish(6,validation.name);
      }
      const valid=validation?.request===request&&validation.record===record;
      if(p===6){
        if(!valid||validation.actor===actors[actor])return deny();
        approval=freeze({name:'AUTH/'+key()+'/1',validation,actor:actors[actor]});
        approvals.push(approval);return finish(7,approval.name);
      }
      if(p===7){
        if(!valid||approval?.validation!==validation||approval.actor!=='A01'||approval.actor===actors[actor]||
          ledger.size||params.fail||!sameFields(params.payload||request,request))return deny();
        const receipt=freeze({id:'RCP/'+key(),commit:'COM/'+key(),run:id,request:request.name,ref,
          owner:record.owner,target:request.target,before:record.version,after:record.version+1,
          validation:validation.name,approval:approval.name});
        const after=freeze({...record,time:request.target,version:receipt.after,available:false});
        // No asynchronous boundary between checking the snapshot and publishing it.
        commit=freeze({request,validation,approval,receipt,after});
        ledger.set(receipt.commit,commit);record=after;
        return finish(8,(profile===1?'Staff desk':'Delegated API')+' · '+receipt.commit);
      }
      if(p===8){
        const expected=commit.receipt;
        const response=mode===1?null:mode===2?{...expected,ref:'DXB-9999'}:params.response||expected;
        const good=sameFields(response,expected);
        const outcome=good?'Matching receipt':response?'Mismatched receipt':'Receipt unavailable';
        if(state===13)return finish(13,outcome,good);
        const next=!good?(response?10:9):matched?12:11;
        matched=good?expected:null;
        return finish(next,outcome,good);
      }
      if(p===9&&matched===commit.receipt&&record===commit.after&&ledger.size===1&&
          commit.approval.validation===commit.validation&&commit.request===request&&commit.approval.actor===actors[actor]){
        acceptances.push(freeze({actor:actors[actor],key:key(),commit,events:freeze(events.slice())}));
        const msg=finish(13,'Accepted by '+actors[actor]);
        if(events.some(e=>e.p===8&&(e.next===9||e.next===10)))award('AC06');
        return msg;
      }
      return deny();
    }
    function snapshot(){
      return {initial,state,events,proof,ledger,requests,validations,approvals,acceptances,request,record,commit,
        counts:[requests.length,validations.length,approvals.length,ledger.size,new Set([...ledger.values()].map(c=>c.receipt.id)).size,acceptances.length]};
    }
    return {allowed,perform,snapshot};
  }

  function exceptions(){
    let run,archives;
    const fixture=['profile','own','current','available'];
    function create(){
      run=amendment(archives.length+1,ix('profile'),...fixture.slice(1).map(k=>el(k).checked));
      render();
    }
    function render(message=''){
      const s=run.snapshot(),actor=ix('person'),phase=s.state;
      const readOnly=s.initial.profile===0;
      const assigned=s.initial.own&&phase>=2;
      const review=assigned&&actor===2&&[6,12].includes(phase);
      const internal=assigned&&actor===1;
      const guest=assigned&&!actor;
      fixture.forEach(k=>lock(k,phase!==0));
      put('op2',readOnly?'Check amendment capability':'Open amendment');
      put('op7',phase>=8&&actor===1?'Retry commit':'Commit');
      for(let p=1;p<=12;p++){
        const b=el('op'+p);
        b.hidden=actor===3?p<11:p>=11;
        b.disabled=!run.allowed(p,actor)&&!(p===2&&assigned&&readOnly&&actor<2);
      }
      lock('receipt',!guest&&!internal||phase<8);
      const log=el('trail').parentNode;
      log.hidden=!internal;
      if(!internal)log.open=false;
      put('trail','');put('projection','');put('acceptance','');
      if(!guest&&!internal&&!review){
        put('verdict',!phase?'Select Guest or Coordinator to read the booking.':
          actor===3?'External fixture controls · '+(message?'Event processed':'Ready'):
          !assigned?'Access denied':message==='Accepted by A01'?'Acceptance recorded':'No review available for this role.');
        return;
      }
      const heading='S'+String(phase).padStart(2,'0')+' · '+phases[phase];
      const stay='Marina Residence · '+ref+' · 23–25 Jan 2027\nv'+s.record.version+' · '+s.record.time+' UAE';
      const request=s.request;
      put('projection',stay+(request?'\n'+request.name+' · proposed 16:30':''));
      if(review){
        put('verdict',heading+' · Evaluated by D01');
        put('acceptance',phase===6?'Validated · awaiting approval':'Receipt verified twice · awaiting acceptance');
        return;
      }
      if(guest){
        put('verdict',heading+(readOnly?' · Lookup only':'')+(message==='Operation unavailable'?' · Amendment unavailable':''));
        put('acceptance',phase>=11?'Receipt confirmed · '+ref+' · 16:30':'');
        return;
      }
      const guide=['','','Open an amendment.','Check version and availability, then validate.',
        'Create a successor against the latest version.','Restore the slot via the fixture driver, then create a successor.',
        'Switch to Authoriser for approval.','Commit once.','Retrieve the independent receipt.',
        'Try the original receipt again.','Reject this response and retrieve again.',
        'Retrieve again to verify repeat safety.','Switch to Authoriser to accept.','Acceptance recorded.'];
      put('verdict',heading+'\n'+(readOnly?'Lookup only':guide[phase])+'\n'+message);
      const proof=new Set([...archives,s].flatMap(r=>[...r.proof.keys()]));
      put('acceptance','Run '+s.initial.id+' · '+(s.record.available?'Slot open':'Slot closed')+
        '\n'+['Requests','Validations','Approvals','Commits','Receipts','Acceptances'].map((name,i)=>
          name+' · '+s.counts[i]+' (archived '+archives.reduce((sum,r)=>sum+r.counts[i],0)+')').join('\n')+
        '\nEvidence '+proof.size+'/6 · '+[...proof].join(', '));
      put('trail',[...archives,s].map(r=>'Run '+r.initial.id+'\n'+r.events.map(e=>e.seq+' · '+e.actor+' · P'+e.p+
        ' · '+e.prior+' → '+e.next+' · '+e.message).join('\n')).join('\n'));
    }
    for(let p=1;p<=12;p++)click('op'+p,()=>render(run.perform(p,ix('person'),ix('receipt'))));
    change('person receipt',()=>render());
    change(fixture.join(' '),()=>{if(!run.snapshot().state)create();});
    click('api-new',()=>{archives.push(run.snapshot());create();});
    function reset(){
      archives=[];defaults('person receipt');el('profile').selectedIndex=2;
      fixture.slice(1).forEach(k=>{el(k).checked=true;});create();
    }
    click('api-reset',reset);reset();
  }

  function entrances(){
    if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.classList.add('ma-enter');
        observer.unobserve(entry.target);
      }
    });
    root.querySelectorAll('.ma-studio').forEach(panel=>observer.observe(panel));
  }

  platform();
  estimate();
  architecture();
  exceptions();
  entrances();

  // Native selects may truncate long choices on compact screens.
  const measure = document.createElement('canvas').getContext('2d');
  const choices = [...root.querySelectorAll('select')].map(select => {
    const hint = document.createElement('small');
    hint.className = 'ma-choice-value';
    hint.setAttribute('aria-hidden','true');
    select.after(hint);
    return () => {
      const style = getComputedStyle(select);
      measure.font = style.fontSize + ' ' + style.fontFamily;
      const clipped = measure.measureText(select.value).width + 48 > select.clientWidth;
      hint.hidden = !clipped;
      hint.textContent = clipped ? select.value : '';
    };
  });
  let frame;
  const refresh = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => choices.forEach(update => update()));
  };
  root.addEventListener('change', refresh);
  root.addEventListener('click', refresh);
  window.addEventListener('resize', refresh);
  document.fonts.ready.then(refresh);

  retrieval();
  payment();
  decision();
  upload();
  bilingual();
  lifecycle();
  stores();
  health();
})();
