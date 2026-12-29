// Fictional exercises. Each controller owns its drafts, decisions and reset.
(() => {
  const page = document.querySelector('.service-page.cs');
  if (!page) return;
  const el = id => page.querySelector('#cs-' + id);
  const put = (id, value) => { el(id).textContent = value; };
  const index = id => el(id).selectedIndex;
  const val = id => el(id).value;
  const select = (id, i) => { el(id).selectedIndex = i; };
  const click = (id, fn) => el(id).addEventListener('click', fn);
  const changes = (ids, fn) => ids.split(' ').forEach(id => el(id).addEventListener('change', fn));
  const buttons = id => [...el(id).querySelectorAll('button')];
  const mark = (id, i) => buttons(id).forEach((b,j) => b.setAttribute('aria-pressed', i === j));
  const choices = (id, fn) => buttons(id).forEach((b,i) => b.addEventListener('click', () => fn(i)));
  function verdict(id, ok, detail) {
    el(id).dataset.state = ok == null ? '' : ok ? 'yes' : 'no';
    put(id, detail);
  }
  const estimate = Object.freeze({version:2, amount:4600, site:'Sharjah', limit:5000});
  const prior = Object.freeze({version:1, amount:3200, site:'Sharjah'});
  const money = n => 'AED ' + n.toLocaleString('en-US');
  const describe = e => 'V'+e.version+' · '+money(e.amount);
  const report = checks => Object.entries(checks).map(([name,v]) =>
    name+' · '+(v === null ? 'Not applicable' : v ? 'Pass' : 'Fail')).join('\n');

  function engine() {
    const examples = [
      {manager:'Sharjah', approval:prior},
      {manager:'Dubai', approval:null},
      {exported:prior},
      {manager:'Sharjah', approval:estimate}
    ];
    function assess(run) {
      const {manager, approval, exported} = examples[index('scenario')];
      const matches = record => record?.version === estimate.version && record.amount === estimate.amount;
      const authorised = manager === estimate.site;
      const within = estimate.amount <= estimate.limit;
      put('sheet', exported ? 'Portal · '+describe(estimate)+'\nExport · '+describe(exported) :
        describe(prior)+' approved → '+describe(estimate)+' current\n'+manager+' manager'+
        (authorised ? '' : ' · No applicable delegation'));
      const checks = exported ? {'Portal authoritative':true,'Current version':estimate.version > exported.version,'Export matches':matches(exported)} :
        {'Within AED 5,000':within,'Building authority':authorised,'Current approval':authorised ? matches(approval) : null};
      put('checks', run ? report(checks) : 'Check authority, spending limit and version.');
      if (!run) return verdict('result',null,'Awaiting evaluation');
      const reason = exported && !matches(exported) ? 'Reconciliation required · Review record mismatch' :
        !within || !authorised ? 'Approval denied · Find authorised approver' :
        !matches(approval) ? 'New approval required · Previous approval retained. Request V2 approval' : '';
      verdict('result',!reason,reason || 'Eligible for release · Release eligibility confirmed');
    }
    click('evaluate',()=>assess(true));
    changes('scenario',()=>assess(false));
    click('restart',()=>{ select('scenario',0); assess(false); });
    assess(false);
  }

  function comparison() {
    const cases = [
      ['Unanswered quote → 3 days → notify quote owner',
        ['Capability confirmed','Capability unsupported','Capability unverified'],
        ['Configuration candidate · Test existing CRM','Review supported extensions or alternative CRM','Verify subscription, features and assignment capability']],
      ['ORD-2048 · Order system AED 1,250 → Accounting AED 1,200\nDifference '+money(1250-1200),
        ['Access and record matching verified','Access exists, matching unresolved','Access unconfirmed'],
        ['Controlled integration candidate · Prevent duplicates and handle mismatches','Reconciliation required','Verify interfaces, permissions and records']],
      ['CTR-204 V3 → AED 5,000 · Sharjah manager\nCTR-305 V1 → AED 2,500 · Dubai manager',
        ['Existing rules supported','Existing rules unsupported','Capability unverified'],
        ['Test configuration and exceptions','Scope focused custom tool','Review requirements']],
      ['Shared application → A / B / C\nSeparate users, records and permissions per organisation',
        ['Requirements defined','Customer boundaries unclear','Existing platform unreviewed'],
        ['SaaS discovery candidate · Tenancy, permissions, support and first release','Define customer boundaries','Review alternatives']]
    ];
    let current, drafts;
    function show(i) {
      current = i;
      mark('cases',i);
      // Only fixed vector paths, never user input.
      const paths=[
        'M5 13h54v34H5zM15 24h30M15 34h16M60 30h65m-9-8 9 8-9 8M134 30a16 16 0 1 0 32 0a16 16 0 1 0-32 0M150 19v11l7 5M174 30h65m-9-8 9 8-9 8M248 14h46v33h-46zM248 14l23 18 23-18',
        'M8 8h48v44H8zM18 20h26M18 31h20M65 30h60m-9-8 9 8-9 8M150 6l22 24-22 24-22-24zM150 20v12m0 6v2M178 30h60m-9-8 9 8-9 8M248 8h44v44h-44zM255 20h30M255 31h20',
        'M5 15h55v30H5zM60 30h80V10h90m-90 20v20h90M235 2h60v17h-60zM235 41h60v17h-60z',
        'M120 2h60v18h-60zM150 20v23M30 43V30h240v13M5 43h50v15H5zM125 43h50v15h-50zM245 43h50v15h-50z'
      ];
      put('architecture',cases[i][0]);
      const ns='http://www.w3.org/2000/svg';
      const svg=document.createElementNS(ns,'svg'), path=document.createElementNS(ns,'path');
      svg.setAttribute('viewBox','0 0 300 60');
      svg.setAttribute('aria-hidden','true');
      path.setAttribute('d',paths[i]);
      path.setAttribute('fill','none');
      path.setAttribute('stroke','#FCA311');
      path.setAttribute('stroke-width','2');
      svg.append(path);
      el('architecture').prepend(svg);
      el('evidence').replaceChildren(...cases[i][1].map(label=>new Option(label)));
      select('evidence',drafts[i].choice);
      put('decision',drafts[i].result);
    }
    function reset() {
      drafts = [2,2,2,1].map(choice=>({choice,result:''}));
      show(0);
    }
    choices('cases',show);
    changes('evidence',()=>{
      drafts[current] = {choice:index('evidence'),result:''};
      put('decision','');
    });
    click('assess',()=>put('decision', drafts[current].result = cases[current][2][index('evidence')]));
    click('clear',reset);
    reset();
  }

  function portal() {
    const jobs = [
      {org:'A',site:'Dubai',id:'REQ-1041',task:'Lighting repair',version:1,amount:1800,limit:5000},
      {...estimate,org:'A',id:'REQ-1042',task:'Air conditioning fault'},
      {org:'B'},
      {org:'A',site:'Sharjah',id:'REQ-1045',task:'Operational job'}
    ];
    const people = [
      {sites:['Dubai','Sharjah'],actions:[0,1]},
      {sites:['Dubai'],actions:[0,2]},
      {sites:['Sharjah'],actions:[0,2]},
      {assigned:'REQ-1042',actions:[0,3]}
    ];
    let role;
    function rights(job, action) {
      const actor = people[role];
      const organisation = job.org === 'A';
      const scope = organisation && (actor.assigned ? actor.assigned === job.id : actor.sites.includes(job.site));
      const allowed = scope && actor.actions.includes(action);
      const limit = allowed && action === 2 ? job.amount <= job.limit : null;
      return {Organisation:organisation,Scope:organisation ? scope : null,Role:scope ? allowed : null,Limit:limit};
    }
    function show(i) {
      role = i;
      mark('roles',i);
      const visible = jobs.filter(job=>rights(job,0).Scope);
      put('records',visible.map(j=>j.id+' · '+j.site+' · '+j.task+
        (!people[i].assigned && j.amount ? '\n'+describe(j) : '')).join('\n\n')+
        '\n\n'+people[i].actions.map(a=>el('request').options[a].text).join(' · '));
      verdict('permission',null,'Pending evaluation');
    }
    function reset() { select('target',1); select('request',2); show(2); }
    choices('roles',show);
    changes('target request',()=>show(role));
    click('access',()=>{
      const checks = rights(jobs[index('target')],index('request'));
      const failed = Object.keys(checks).find(k=>checks[k]===false);
      verdict('permission',!failed,(failed ? 'Denied · '+failed : 'Permitted · No change made')+'\n'+report(checks));
    });
    click('again',reset);
    reset();
  }

  function scheduling() {
    const fields = 'back clean inspect transfer branch pickup duration condition';
    const minutes = id => { const [h,m]=val(id).split(':').map(Number); return 60*h+m; };
    const time = n => new Date(n*60000).toISOString().slice(11,16);
    function plan(run) {
      const back=minutes('back'), clean=back+Number(val('clean')), prep=clean+Number(val('inspect'));
      const remote=index('branch')===1, arrival=prep+(remote ? Number(val('transfer')) : 0);
      const start=minutes('pickup'), end=start+60*Number(val('duration')), busy=el('busy').checked;
      el('transfer').disabled=!remote;
      const lanes = [['Previous rental',540,back],['Cleaning',back,clean],['Inspection',clean,prep],
        ['Transfer',prep,arrival],['Existing reservation',840,busy?960:840],['Requested rental',start,end]];
      el('lanes').replaceChildren(...lanes.map(([label,a,b])=>{
        const row=document.createElement('div');
        row.textContent=label+' · '+(a===b?'Not applicable':time(a)+'–'+time(b));
        const bar=document.createElement('i');
        bar.style.marginInlineStart=(a-540)/6+'%';
        bar.style.width=(b-a)/6+'%';
        row.append(bar);
        return row;
      }));
      el('lanes').append('Planned preparation '+time(prep)+' · '+val('branch')+' '+time(arrival)+
        (arrival>start?' · '+(arrival-start)+' minutes short':'')+' · Inspection '+val('condition'));
      const blockers=[];
      if (prep>start) blockers.push('Preparation incomplete');
      if (index('condition')) blockers.push('Inspection '+val('condition'));
      if (remote && arrival>start) blockers.push('Transfer incomplete');
      if (busy && start<960 && end>840) blockers.push('Reservation overlap');
      verdict('rental',run ? !blockers.length : null,!run ? '' : blockers.length ? 'Blocked · '+blockers.join(' · ') : 'Eligible under illustrative assumptions');
    }
    function reset() {
      fields.split(' ').forEach((id,i)=>select(id,[0,2,1,2,1,1,1,0][i]));
      el('busy').checked=true;
      plan(false);
    }
    changes(fields+' busy',()=>plan(false));
    click('plan',()=>plan(true));
    click('default',reset);
    reset();
  }

  function procurement() {
    const records = [
      ['PO-2084','HVAC replacement component','A','Sharjah Building B',15,18,'REQ-1042',true,0],
      ['PO-2087','Lighting components','B','Dubai Building A',16,19,'REQ-1041',false,1],
      ['PO-2091','Plumbing materials','C','Sharjah Building B',17,19,'REQ-1045',true,2]
    ];
    const steps = ['Revised date requested','Delivery confirmation requested','Delay escalated to procurement lead','Alternative supply investigated'];
    let orders, current;
    function draw(message='') {
      const pending = orders.filter(o=>!o.stage).length;
      const confirmed = orders.filter(o=>o.stage===3).length;
      const filter = index('filter');
      const visible = orders.filter(o=>!filter || (filter===1 ? o.risk : !o.stage));
      if (!visible.includes(current)) current=visible[0];
      put('notice',message+' '+(current ? 'Selected '+current.id : 'No matching orders. Change the queue filter.'));
      put('totals','Unassigned '+pending+' · In progress '+(orders.length-pending-confirmed)+' · Revised dates confirmed '+confirmed);
      el('counts').replaceChildren(...['12 open orders','3 overdue','2 linked jobs at risk',pending+' unassigned follow-ups'].map(s=>{
        const item=document.createElement('b');
        item.textContent=s;
        return item;
      }));
      el('orders').replaceChildren(...visible.map(o=>{
        const b=document.createElement('button');
        b.type='button';
        b.textContent=o.id+' · '+(20-o.due)+'d overdue';
        b.setAttribute('aria-pressed',o===current);
        b.onclick=()=>{ current=o; draw(); buttons('orders')[visible.indexOf(o)].focus({preventScroll:true}); };
        return b;
      }));
      const o=current;
      el('task').hidden=!o;
      if (!o) return put('investigation','No matching orders');
      select('action',o.action);
      select('deadline',o.deadline);
      el('date').value=o.date;
      const owner=o.action<2 ? o.buyer : 'Procurement lead';
      put('buyer','Follow-up owner · '+owner);
      put('investigation',[o.id+' · '+o.item,'Supplier '+o.supplier+' · '+o.site,'Buyer · '+o.buyer,
        'Placed '+o.placed+' January → due '+o.due+' January','Delivery not recorded',
        o.job+(o.risk?' · At risk':' · No risk flag'),'Recommended · '+el('action').options[o.recommended].text,...o.history].join('\n'));
      for (const id of ['assign','action','deadline']) el(id).disabled=o.stage!==0;
      el('record').disabled=o.stage!==1;
      el('date').disabled=o.stage===3;
      el('confirm').disabled=o.stage!==2;
      put('record','Simulate · '+steps[o.action]);
    }
    function reset() {
      orders=records.map(([id,item,supplier,site,placed,due,job,risk,recommended])=>({
        id,item,supplier,site,placed,due,job,risk,recommended,action:recommended,
        buyer:supplier==='B'?'Dubai purchasing officer':'Procurement coordinator',
        stage:0,deadline:0,date:'2027-01-21',history:[]
      }));
      current=orders[0];
      select('filter',0);
      draw();
    }
    changes('filter',()=>draw());
    changes('action deadline',()=>{
      if (!current || current.stage) return;
      current.action=index('action');
      current.deadline=index('deadline');
      draw();
    });
    changes('date',()=>{ if (current && current.stage<3) current.date=val('date'); });
    function advance(stage) {
      const o=current;
      if (!o || o.stage!==stage) return;
      if (stage===2 && (!val('date') || !el('date').checkValidity()))
        return put('notice','Choose 20 January through 28 February 2027.');
      const line=[val('action')+' · '+(o.action<2?o.buyer:'Procurement lead')+' · '+val('deadline'),
        steps[o.action],'Supplier confirmed revised date · '+val('date')][stage];
      o.history.push(line);
      o.stage++;
      draw(o.id+' · '+line+'.');
    }
    ['assign','record','confirm'].forEach((id,i)=>click(id,()=>advance(i)));
    click('ops-reset',reset);
    reset();
  }

  function support() {
    const agent='Support Agent 07', ticket='SUP-3017', workspace='A';
    let now, grant, state, history;
    const stamp = t => new Date(Date.UTC(2027,0,20,10,t)).toISOString().slice(0,16).replace('T',' ');
    function draw() {
      put('clock',stamp(now)+' UAE');
      put('session',grant ? [state,grant.agent,grant.workspace+' · '+grant.ticket,grant.scope,grant.authority,
        stamp(grant.start)+' → '+stamp(grant.expiry)].join('\n') : 'No grant');
      put('event',history.slice(-2).join('\n'));
      put('log',history.join('\n'));
    }
    function log(actor,target,operation,result) {
      history.push([stamp(now),actor,target,operation,result].join(' · '));
      draw();
    }
    function end(status) {
      state=status;
      put('diagnosis','');
    }
    function advance(delta) {
      const next=now+delta;
      if (state==='Active' && next>=grant.expiry) {
        now=grant.expiry;
        end('Expired');
        log('Clock',workspace+' / '+ticket,'Expiry','Expired');
      }
      now=next;
      draw();
    }
    click('quarter',()=>advance(15));
    click('half',()=>advance(30));
    click('grant',()=>{
      const allowed=!grant && index('identity')===0 && index('scope')===0 && [15,30,60].includes(+val('time'));
      if (allowed) {
        grant=Object.freeze({agent,ticket,workspace,scope:val('scope'),authority:val('identity'),start:now,expiry:now+Number(val('time'))});
        state='Active';
      }
      log(val('identity'),'A / '+ticket,'Grant '+val('scope'),allowed?'Granted':'Denied');
    });
    click('revoke',()=>{
      const allowed=state==='Active' && index('identity')===0;
      if (allowed) end('Revoked');
      log(val('identity'),'A / '+ticket,'Revoke',allowed?'Revoked':'Denied');
    });
    changes('tenant op',()=>put('diagnosis',''));
    click('attempt',()=>{
      const allowed=state==='Active' && grant.agent===agent && grant.workspace===val('tenant') &&
        grant.ticket===ticket && index('op')===0 && grant.scope==='Diagnostics read-only' && now<grant.expiry;
      verdict('diagnosis',allowed,allowed?'REQ-1042 · V2 · Authoritative status awaiting approval. Last display refresh 09:42. Possible stale display.':'Denied');
      log(agent,val('tenant'),val('op'),allowed?'Permitted':'Denied');
    });
    function reset() {
      now=0;
      history=[];
      grant=null;
      end('No grant');
      for (const id of ['identity','scope','tenant','op']) select(id,0);
      select('time',1);
      el('log').parentElement.open=false;
      draw();
    }
    click('cloud-reset',reset);
    reset();
  }

  function discovery() {
    const docs=[
      ['PM-01 · Process map',2,
        'Engineer sends photos and estimate → office coordinator checks contract → authorised manager reviews → engineer waits.',
        'EX-01 · Revised estimate after approval. Old email and current spreadsheet disagree.',
        'BR-03 · Approval must match the current estimate version. An authorised manager or named deputy with current applicable delegation must approve before release.'],
      ['INT-01 · Integration list',2,
        'Contract register → CTR-204 V3, site, limit and contract version · Contract administrator to validate.',
        'CRM → Customer and site references, organisation, site and relationship · CRM owner to validate.',
        'Supplier system → References and availability · Supplier technical contact to validate. Live capability unconfirmed.',
        'DEP-01 · Check access, fields, permissions and update behaviour before estimating live capability.'],
      ['FR-01 · First-release brief',3,
        'Included → Attach estimate to correct site, check contract limit, validate manager or deputy authority, keep estimate versions and approval history, prevent stale release.',
        'Later → Automated supplier purchasing, advanced financial reporting, native engineer mobile app and live supplier synchronisation.',
        'BR-03 · V1 AED 3,200 approved → V2 AED 4,600 requires a new decision.'],
      ['AT-01 · Acceptance tests',0,
        'Proposed only · Not executed · Owner: Facilities operations lead',
        'AT-01.1 · Authorised Sharjah manager approves V2 AED 4,600 within AED 5,000. Record current version and amount. Approval gate satisfied.',
        'AT-01.2 · BR-03 · V1 approved then revised to V2. Preserve history and block release.',
        'AT-01.3 · Authority · Dubai-only manager denied Sharjah approval.',
        'AT-01.4 · Limit · AED 6,200 exceeds AED 5,000. Block standard release. Further authority to be defined.']
    ];
    let active;
    function show(i) {
      active=(i+docs.length)%docs.length;
      mark('docs',active);
      const [title,related,...parts]=docs[active];
      const head=document.createElement('b');
      head.textContent=title+' · Facilities Operations Portal · Draft 01';
      el('document').replaceChildren(head,parts.join('\n\n'));
      put('related','Related · '+docs[related][0].split(' ')[0]);
    }
    function finding() {
      put('dependency',['Investigate access, sample records, permissions and update behaviour.',
        'Candidate for separate integration scoping including interface, fields, error handling and testing.',
        'Consider controlled file import, manual supplier reference or deferral.'][index('finding')]);
    }
    choices('docs',show);
    click('prev',()=>show(active-1));
    click('next',()=>show(active+1));
    click('related',()=>show(docs[active][1]));
    changes('finding',finding);
    function reset() { show(0); select('finding',0); finding(); }
    click('docs-reset',reset);
    reset();
  }

  // Shared immutable facts. All dates in the simulated approval exercises use UAE time.
  const fixed = Object.freeze;
  const at = Date.parse('2027-01-20T10:00:00+04:00');
  const uae = t => new Date(t+14400000).toISOString().slice(0,16).replace('T',' ')+' UAE';
  const contract = fixed({request:'REQ-1042',site:'Sharjah B',contract:'CTR-204',revision:3,limit:5000});
  const scopeName = 'Repair estimate approval';
  function deputy(id,start,end) {
    return fixed({actor:'Named deputy '+id,site:contract.site,scope:scopeName,id,
      start:Date.parse('2027-01-'+start+':00+04:00'),end:Date.parse('2027-01-'+end+':00+04:00')});
  }
  const grants = fixed([deputy('DEL-008','19T09:00','21T17:00'),deputy('DEL-009','18T09:00','19T17:00')]);
  const actors = fixed(['Sharjah manager','Dubai-only manager',...grants.map(g=>g.actor)]);
  const record = (version,amount) => fixed({...contract,version,amount});
  const matchesContract = r => ['request','site','contract','revision'].every(k=>r[k]===contract[k]);
  const withinLimit = r => Number.isFinite(r.amount) && r.amount>0 && r.amount<=contract.limit;
  function authority(actor,r,time,delegations=grants) {
    if (!matchesContract(r) || !withinLimit(r)) return null;
    if (actor==='Sharjah manager') return 'Site manager';
    const grant=delegations.find(g=>g.actor===actor && g.site===r.site && g.scope===scopeName &&
      g.start<=time && time<g.end);
    return grant?.id || null;
  }
  function decide(r,actor,action='Approved') {
    const mandate=authority(actor,r,at);
    if (!mandate) return null;
    return fixed({...r,actor,mandate,time:at,action,id:(action==='Approved'?'APR':'REV')+'-1042-V'+r.version});
  }
  const original=record(1,3200), historic=decide(original,actors[0]);
  function gate(r,approval,legacy=false) {
    const checks={
      'Request, site and contract version':matchesContract(r) && !!approval && matchesContract(approval),
      'Spending limit':withinLimit(r),
      'Recorded decision':approval?.action==='Approved',
      'Authority at decision':!!approval && !!approval.mandate &&
        approval.mandate===authority(approval.actor,approval,approval.time)
    };
    // Only the fictional 0.9.1 candidate omits these two comparisons.
    if (!legacy) {
      checks.Version=r.version===approval?.version;
      checks.Amount=r.amount===approval?.amount;
    }
    return {checks,ok:Object.values(checks).every(Boolean)};
  }
  const decisionLine=d=>[d.id,d.request,d.site,describe(d),d.action,d.actor,d.mandate,
    d.contract+' V'+d.revision,uae(d.time)].join(' · ');
  const amounts=[4600,6200,4200];
  const proposed=id=>amounts[index(id)];
  const disabled=(id,flag)=>{ el(id).disabled=flag; };
  const linesOf=(id,items)=>put(id,items.join('\n\n'));
  const closeHistory=id=>{el(id).parentElement.open=false;};
  function operations() {
    let records, decisions, stage, events, validation;
    function draw(message='') {
      const draft=stage==='Estimate', current=records.at(-1);
      const version=current.version+Number(draft);
      const item=draft ? record(version,proposed('offer')) : current;
      const decision=decisions.find(d=>d.version===version);
      const ok=!draft && validation?.valid && gate(current,decision).ok;
      const reason=decision?.action || ({Estimate:'Draft awaiting attachment',Contract:'Contract validation pending',
        Decision:'Awaiting authorised decision',Outcome:'Standard route blocked by contract'})[stage];
      put('stages',['Estimate','Contract','Decision','Outcome'].map(x=>x===stage?'● '+x:x).join(' → '));
      put('attached',describe(item)+(draft?' · Draft':' · Attached'));
      put('validation',validation?.detail || 'Contract check pending');
      put('outcome','Engineer outcome · '+describe(item)+' · '+reason+'\nApproval gate '+(ok?'satisfied':'blocked')+' · No actual release');
      for(const id of ['site','offer','attach']) disabled(id,!draft);
      disabled('validate',stage!=='Contract');
      for(const id of ['manager','approve','return']) disabled(id,stage!=='Decision');
      disabled('revise',stage!=='Outcome' || ok);
      linesOf('operations',events);
      put('engineer-result',message);
    }
    function log(actor,action,r) {
      const line=[uae(at),actor,action,r.request,r.site,describe(r),'CTR-204 V3'].join(' · ');
      events.push(line);
      draw(line);
    }
    function reset() {
      records=[original]; decisions=[historic]; events=[decisionLine(historic)];
      stage='Estimate'; validation=null;
      for(const id of ['site','offer','manager'])select(id,0);
      closeHistory('operations');draw();
    }
    changes('site offer manager',()=>draw());
    click('attach',()=>{
      if(stage!=='Estimate')return;
      const r=record(records.at(-1).version+1,proposed('offer'));
      if(index('site')!==0 || !matchesContract(r))return log('Engineer','Dubai A rejected · Wrong site for',r);
      records.push(r);stage='Contract';log('Engineer','Attached',r);
    });
    click('validate',()=>{
      if(stage!=='Contract')return;
      const r=records.at(-1);
      const checks={'Request and site':r.request===contract.request && r.site===contract.site,
        'CTR-204 V3':matchesContract(r),'AED 5,000 limit':withinLimit(r)};
      validation=fixed({valid:Object.values(checks).every(Boolean),detail:report(checks)});
      stage=validation.valid?'Decision':'Outcome';
      log('Contract register',validation.detail,r);
    });
    function submit(action) {
      if(stage!=='Decision' || !validation?.valid)return;
      const r=records.at(-1), actor=actors[index('manager')];
      const d=decide(r,actor,action);
      if(!d)return log(actor,action+' · Denied · No applicable site authority or current delegation',r);
      decisions.push(d);stage='Outcome';events.push(decisionLine(d));draw(decisionLine(d));
    }
    click('approve',()=>submit('Approved'));
    click('return',()=>submit('Revision requested'));
    click('revise',()=>{
      if(stage!=='Outcome' || (validation?.valid && decisions.at(-1).action!=='Revision requested'))return;
      stage='Estimate';validation=null;select('manager',0);
      log('Engineer','New draft after',records.at(-1));
    });
    click('engineer-reset',reset);reset();
  }

  function versions() {
    let records, decisions, events;
    function draw(message='',invalidate=false) {
      const r=records.at(-1);
      put('version-metrics',describe(r)+' · '+decisions.length+' recorded approval(s)');
      disabled('create',proposed('proposed')===r.amount);
      put('create','Create revision V'+(r.version+1));
      linesOf('estimates',records.map(item=>(item===r?'Current':'Historical')+' · '+describe(item)+
        (decisions.some(d=>d.version===item.version)?' · Approved':' · Pending')));
      linesOf('approvals',decisions.map(d=>(d.version===r.version?'Current':'Historical')+' · '+decisionLine(d)));
      if(invalidate)verdict('gate',null,'Pending · Identity, limit, version, amount and authority checks');
      put('lab-message',message);
      linesOf('recent',events.slice(-5));
      linesOf('older',events.slice(0,-5));
      el('older').parentElement.hidden=events.length<=5;
    }
    function reset(){
      records=[original];decisions=[historic];events=[decisionLine(historic)];
      select('proposed',0);select('approver',0);closeHistory('older');draw('',true);
    }
    changes('proposed approver',()=>draw());
    click('create',()=>{
      const last=records.at(-1), amount=proposed('proposed');
      if(amount===last.amount)return;
      const r=record(last.version+1,amount);
      records.push(r);
      events.push(uae(at)+' · Engineer created '+describe(r));
      draw('New decision required · '+describe(r),true);
    });
    click('authorise',()=>{
      const r=records.at(-1),actor=actors[index('approver')];
      if(decisions.some(d=>d.version===r.version))return draw('Already approved · No duplicate decision');
      const d=decide(r,actor);
      if(d)decisions.push(d);
      const line=d?decisionLine(d):[uae(at),actor,describe(r),'Denied',withinLimit(r)?'Site or delegation not applicable':'Over standard limit'].join(' · ');
      events.push(line);draw(line,!!d);
    });
    click('eligibility',()=>{
      const r=records.at(-1),result=gate(r,decisions.at(-1));
      const status=result.ok?'Eligible':'Blocked';
      verdict('gate',result.ok,status+' · No actual release\n'+report(result.checks));
      events.push(uae(at)+' · '+describe(r)+' · '+status);draw();
    });
    click('lab-reset',reset);reset();
  }

  function prototypes() {
    function show(i) {
      mark('views',i);
      const pending='V2 · AED 4,600 · Awaiting approval';
      put('engineer-view',pending+(i?' · Blocked':''));
      put('supervisor-view',i?pending+' · Blocked':'V1 · AED 3,200 · Approved');
      put('agreement',i?'APR-1042-V1 · AED 3,200 historical only. V2 blocked.':'Disagreement · Supervisor lacks current version context.');
    }
    choices('views',show);click('prototype-reset',()=>show(0));show(0);
  }

  const cases=[
    ['Sharjah manager · V2 AED 4,600 within CTR-204 V3','Release permitted'],
    ['V2 release using APR-1042-V1 · AED 3,200','Release rejected'],
    ['Dubai-only manager · Sharjah B','Approval rejected'],
    ['AED 6,200 exceeds AED 5,000','Approval rejected'],
    ['Create V2 and compare V1 estimate and decision','Historical record unchanged'],
    ['Expired deputy DEL-009 · 20 Jan 2027','Approval rejected']
  ];
  function observe(test,legacy) {
    const v1=record(1,3200),approval=decide(v1,actors[0]);
    const records=[v1], approvals=[approval];
    const before=JSON.stringify([records[0],approvals[0]]);
    records.push(record(2,test===3?6200:4600));
    const r=records.at(-1);
    if(test===4)return before===JSON.stringify([records[0],approvals[0]]) && r.version===2 ?
      'Historical record unchanged':'Historical record changed';
    if(test!==1) {
      const actor=actors[test===2?1:test===5?3:0];
      const decision=decide(r,actor);
      if(test!==0)return decision?'Approval permitted':'Approval rejected';
      if(decision)approvals.push(decision);
    }
    return gate(r,approvals.at(-1),legacy).ok?'Release permitted':'Release rejected';
  }
  function verification() {
    const builds=['0.9.1','0.9.2'],baseline='R1',owner='Facilities Operations Lead';
    const small=matchMedia('(max-width:767px)');
    const inspector=el('inspector'),home=inspector.parentElement;
    let states, candidate, selected, sequence;
    const testId=i=>'AT-01.'+(i+1);
    function position() {
      if(small.matches) {
        const target=el('test-'+selected);
        if(target.nextElementSibling!==inspector)target.after(inspector);
      } else if(inspector.parentElement!==home)home.prepend(inspector);
    }
    small.addEventListener('change',position);
    function evaluate() {
      const state=states[candidate];
      const current=cases.map((_,i)=>state.runs.findLast(run=>run.test===testId(i) &&
        run.build===builds[candidate] && run.baseline===baseline));
      const passed=current.filter(e=>e?.pass).length, ran=current.filter(Boolean).length;
      const set=current.map(e=>e?.id).join(', ');
      return {state,current,passed,ran,set,accepted:state.decisions.find(d=>d.set===set &&
        d.baseline===baseline && d.build===builds[candidate])};
    }
    function draw(message='') {
      const {state,current,passed,ran,accepted}=evaluate();
      const run=current[selected];
      mark('builds',candidate);
      put('score',passed+' passed · '+(ran-passed)+' failed · '+(6-ran)+' not run');
      current.forEach((result,i)=>{
        const b=el('test-'+i);
        b.setAttribute('aria-pressed',selected===i);
        b.dataset.result=!result?'Not run':result.pass?'Pass':'Fail';
        b.setAttribute('aria-label',b.textContent+' · '+b.dataset.result);
      });
      position();
      put('test-evidence',[testId(selected),cases[selected][0],'Expected · '+cases[selected][1],
        'Observed · '+(run?.observed||'Not run'),!run?'Select Run selected to collect evidence.':
          run.pass?'Pass · Matches expected behaviour':'Fail · Missing current version and amount checks'].join('\n'));
      put('accepted',accepted?'Accepted for current evidence · '+accepted.id:'No acceptance for current evidence');
      put('acceptance',message);
      linesOf('executions',[...state.runs,...state.decisions].sort((a,b)=>a.order-b.order).map(e=>
        [e.id,e.time,'Build '+e.build,e.baseline,...(e.test?[e.test,'Expected '+e.expected,'Observed '+e.observed,e.pass?'Pass':'Fail']:[e.actor,e.decision,e.set])].join(' · ')));
    }
    function execute(all) {
      const state=states[candidate];
      cases.forEach(([,expected],i)=>{
        if(!all && i!==selected)return;
        const observed=observe(i,candidate===0);
        state.runs.push(fixed({test:testId(i),build:builds[candidate],baseline,id:'EX-'+(++sequence),order:sequence,
          time:uae(at+sequence*60000),observed,expected,pass:expected===observed}));
      });
      draw('Evidence updated · '+evaluate().passed+' passing tests. Reassess acceptance.');
    }
    function reset() {
      states=builds.map(()=>({runs:[],decisions:[]}));
      candidate=sequence=0;selected=1;select('acceptor',0);closeHistory('executions');draw();
    }
    choices('builds',i=>{candidate=i;draw();});
    cases.forEach((_,i)=>click('test-'+i,()=>{selected=i;draw();}));
    click('run-all',()=>execute(true));
    click('run',()=>execute(false));
    click('accept',()=>{
      const {state,passed,ran,set,accepted}=evaluate();
      if(val('acceptor')!==owner)return draw('Denied · Designated owner required');
      if(ran!==cases.length || passed!==ran)return draw('Blocked · All six applicable tests must pass');
      if(accepted)return draw('Already accepted · Evidence unchanged');
      const id='ACC-M1-'+String(2+state.decisions.length).padStart(3,'0');
      state.decisions.push(fixed({id,build:builds[candidate],baseline,set,actor:owner,
        decision:'Milestone accepted',order:++sequence,time:uae(at+sequence*60000)}));
      draw(id+' · Milestone accepted only');
    });
    click('verify-reset',reset);reset();
  }

  function reconcile(local,incoming,processed) {
    if(!incoming)return {checks:'Source unavailable · Other checks not evaluated',result:'Current approval unverified · Release blocked'};
    const checks={'Source':incoming.source===local.source,'Record':incoming.id===local.id,
      'Newer revision':incoming.rev>local.rev,'New event':!!incoming.event && !processed.has(incoming.event)};
    const apply=Object.values(checks).every(Boolean);
    const result=!checks.Source || !checks.Record ? 'Quarantine mismatch · Local retained' :
      !checks['New event']?'Duplicate ignored':!checks['Newer revision']?'Older or equal revision ignored':'Verified status applied';
    return {checks:report(checks),result,apply};
  }
  function reconciliation() {
    const item=(source,id,status,rev,time,event)=>fixed({source,id,status,rev,time,event});
    const job=item('Mobile','JOB-1042','Inspection complete',5,'10:35','FIELD-5');
    const fixtures=[
      [item('Accounting','INV-1042','Unpaid',7,'10:15','INV-7'),item('Accounting','INV-1042','Paid',8,'10:42','INV-8')],
      [item('CRM','CUS-208','Customer',11,'10:20','CRM-11'),item('CRM','CUS-280','Customer',12,'10:40','CRM-12')],
      [job,job],[item('Portal','REQ-1042','V1 approved · V2 pending',2,'10:25','REQ-2'),null]
    ];
    const describeEvent=r=>r?[r.source,r.id,r.status,'rev'+r.rev,r.time+' UAE',r.event].join(' · '):'Source unavailable';
    let states,selected;
    function draw(i) {
      selected=i;mark('sources',i);
      const state=states[i];
      put('local',describeEvent(fixtures[i][0]));
      put('incoming',describeEvent(fixtures[i][1]));
      put('current-record','Retained record · '+describeEvent(state.local));
      put('sync-result',state.history.at(-1)||'Awaiting evaluation');
      linesOf('updates',state.history);
    }
    function reset() {
      states=fixtures.map(([local])=>({local,history:[],processed:new Set([local.event])}));
      closeHistory('updates');draw(0);
    }
    click('apply',()=>{
      const state=states[selected],incoming=fixtures[selected][1];
      const decision=reconcile(state.local,incoming,state.processed);
      if(state.history.length)return;
      if(decision.apply) {
        state.local=incoming;state.processed.add(incoming.event);
      }
      state.history.push((incoming?.time||state.local.time)+' UAE · '+decision.result+'\n'+decision.checks);
      draw(selected);
    });
    choices('sources',draw);
    click('sync-reset',reset);reset();
  }

  function roles() {
    const permissions=[[0,2],[1,2],[2],[]];
    const label=i=>el('new-role').options[i].text;
    const permitted=i=>permissions[current].includes(i);
    let current,history;
    function draw(message) {
      put('employee',label(current)+' · Permission revision '+(1+history.length));
      put('rights',Array.from(el('operation').options,(o,i)=>o.text+' · '+(permitted(i)?'Yes':'No')).join('\n'));
      put('role-change',message);
      put('original-approval','Historical approval · '+decisionLine(historic));
      linesOf('role-log',history);
    }
    click('assign-role',()=>{
      if(index('admin')!==0)return draw('Denied · Access administrator required');
      const next=index('new-role');
      if(next===current)return draw('No change · Already assigned');
      history.push([val('admin'),label(current)+' → '+label(next),uae(at+history.length*60000),
        'Revision '+(history.length+2)].join(' · '));
      current=next;
      put('permission-result','');
      draw(history.at(-1));
    });
    changes('operation',()=>put('permission-result',''));
    click('permission-test',()=>{
      const ok=permitted(index('operation'));
      verdict('permission-result',ok,(ok?'Permitted':'Denied')+' · Permission check only');
    });
    function reset() {
      history=[];current=0;select('admin',0);select('new-role',1);select('operation',0);
      put('permission-result','');closeHistory('role-log');draw('');
    }
    click('role-reset',reset);reset();
  }

  function handover() {
    const assets=[
      [
        "Custom source code",
        "What rights will organisation receive?",
        "Agreement, repository access, deliverables",
        "Modification/transfer restrictions"
      ],
      [
        "Third-party components",
        "Which licences/subscriptions apply?",
        "Dependency register, terms, subscription responsibilities",
        "Fees or transfer restrictions"
      ],
      [
        "Hosting & production accounts",
        "Who controls operational accounts?",
        "Account ownership and admin/access arrangements",
        "Provider-controlled accounts complicate continuity"
      ],
      [
        "Data ownership & export",
        "How retrieve usable records?",
        "Ownership terms, export formats, retention and procedures",
        "Incomplete/proprietary exports complicate migration"
      ],
      [
        "Technical documentation",
        "What is needed to maintain/deploy?",
        "Build instructions, architecture, integration and operating notes",
        "Missing documentation increases dependency"
      ],
      [
        "Provider transition",
        "What does another provider need?",
        "Handover plan, access inventory, dependencies, responsibilities",
        "Cost/feasibility of transition"
      ]
    ];
    let statuses;
    function show(i) {
      select('asset',i);select('discussion',statuses[i]);
      const [name,question,evidence,risk]=assets[i];
      linesOf('asset-detail',[name,question,'Evidence · '+evidence,'Potential dependency · '+risk]);
      const counts=[0,1,2].map(n=>statuses.filter(s=>s===n).length);
      put('checklist',assets.map(([asset],j)=>asset+' · '+el('discussion').options[statuses[j]].text).join('\n'));
      put('progress',counts[0]+' not reviewed · '+counts[1]+' require clarification · '+counts[2]+'/6 reviewed'+
        (counts[2]===6?' · Discussion checklist complete only. No legal certification.':''));
      disabled('asset-prev',i===0);disabled('asset-next',i===assets.length-1);
    }
    function reset(){statuses=assets.map(()=>0);show(0);}
    changes('asset',()=>show(index('asset')));
    changes('discussion',()=>{statuses[index('asset')]=index('discussion');show(index('asset'));});
    click('asset-prev',()=>show(Math.max(0,index('asset')-1)));
    click('asset-next',()=>show(Math.min(5,index('asset')+1)));
    click('handover-reset',reset);reset();
  }

  // Local scope trace IDs are separate from the BR-03 release requirement.
  const workByRequirement={
    fixed:['conditions','Approval conditions',['success','rejection']],
    contract:['contracts','Contract identity, version and limit',['applicable limit','incorrect contract']],
    delegation:['delegates','Scope, authority and expiry',['active','expired','wrong site']],
    crm:['identity','Ownership, identity and failure handling',['mismatch','delay','unavailable']],
    multiple:['reconcile','Accounting and field reconciliation',['duplicate','inconsistent updates']],
    active:['mapping','Mapping, validation and reconciliation',['completeness','reconciliation']],
    historical:['provenance','Provenance and version history',['historical integrity','stale approval rejection']]
  };
  function scopePlan([rules,systems,migration,testing]) {
    const ids=['fixed',rules>=1 && 'contract',rules===2 && 'delegation',systems>=1 && 'crm',
      systems===2 && 'multiple',migration>=1 && 'active',migration===2 && 'historical'].filter(Boolean);
    const tiers=[['success','rejection'],['applicable limit','incorrect contract','active','expired','wrong site'],
      ['mismatch','delay','unavailable','duplicate','inconsistent updates','completeness','reconciliation',
        'historical integrity','stale approval rejection']];
    const rows=ids.map(id=>{
      const [work,label,tests]=workByRequirement[id];
      return {id,work,label,tests};
    });
    const required=rows.flatMap(r=>r.tests);
    const covers=i=>new Set(tiers.slice(0,i+1).flat());
    const missing=required.filter(t=>!covers(testing).has(t));
    return {rows,missing,needed:tiers.findIndex((_,i)=>required.every(t=>covers(i).has(t)))};
  }
  function scopeWorkbench() {
    const factors=['Rules','Integrations','Migration','Testing'];
    const options=[
      ['Single approval fixed limit','Contract-specific approvals','Delegated authority'],
      ['Standalone','One CRM','CRM/accounting/field systems'],
      ['New records','Active records','Historical records'],
      ['Core successful/rejected','Role and exception','Connected release verification']
    ];
    let profile,current;
    function display() {
      const {rows,missing}=scopePlan(profile);
      put('profile',profile.map((v,i)=>factors[i]+' · '+options[i][v]).join('\n'));
      linesOf('mapping',rows.map(r=>r.id+' → '+r.label+'\nVerify · '+r.tests.map(t=>t+(missing.includes(t)?' (missing)':'')).join(', ')));
      disabled('cover',!missing.length);
    }
    function show(i) {
      current=i;mark('factors',i);
      const legend=document.createElement('legend');
      legend.textContent=factors[i];
      el('options').replaceChildren(legend,...options[i].map((value,v)=>{
        const label=document.createElement('label'),radio=document.createElement('input');
        radio.type='radio';radio.name='cs-scope-option';radio.checked=profile[i]===v;
        radio.onchange=()=>{
          if(!radio.checked || current!==i || profile[i]===v)return;
          profile[i]=v;verdict('coverage',null,'Selection changed · Review required');display();
        };
        label.append(radio,value);return label;
      }));
      disabled('factor-prev',i===0);disabled('factor-next',i===3);display();
    }
    choices('factors',show);
    click('factor-prev',()=>show(Math.max(0,current-1)));
    click('factor-next',()=>show(Math.min(3,current+1)));
    click('review-scope',()=>{
      const {missing}=scopePlan(profile);
      verdict('coverage',!missing.length,missing.length?'Blocked · Missing '+missing.join(', '):
        'Ready for estimate discussion · Discovery still needed');
    });
    click('cover',()=>{
      const {missing,needed}=scopePlan(profile);
      if(!missing.length)return;
      profile[3]=needed;show(current);verdict('coverage',null,'Testing updated · Review required');
    });
    function reset(){profile=[1,0,0,1];show(0);put('coverage','');}
    click('scope-reset',reset);reset();
  }

  function changeImpact() {
    const changes=[
      [
        "allow named deputy to approve while usual manager away",
        "grant/revoke delegation; building/scope validation; validity enforcement; authority/decision history",
        "agreed authority model/delegation policy",
        "active applicable deputy allowed; expired denied; wrong-site denied; historical approvals unchanged"
      ],
      [
        "display authoritative invoice status",
        "interface/credentials design; invoice ID mapping; status synchronisation; validation/reconciliation",
        "interface availability, permissions, ownership",
        "newer valid update applied; duplicate ignored; mismatched invoice quarantined; unavailable source flagged without invented status"
      ],
      [
        "import existing estimates and decisions",
        "inspect source records; map IDs/versions; preserve provenance and missing-evidence flags; reconcile imports",
        "source availability/completeness/quality",
        "historical amount preserved; duplicate import prevented; missing evidence flagged; historical approval cannot authorise new revision"
      ],
      [
        "prepare estimates without reliable internet",
        "local drafts/sync design; conflict handling; offline data security; retry/idempotency",
        "device capabilities, offline policy, sync behaviour",
        "offline submission pending; reconnect without duplicates; conflicting revisions require review; offline state cannot authorise release"
      ]
    ];
    const queue=buttons('queue');
    let selected,histories;
    function show(i) {
      selected=i;mark('queue',i);
      const [request,work,dependency,criteria]=changes[i];
      const history=histories[i];
      linesOf('proposal',[queue[i].textContent,'Request · '+request,'Outside original R1 · Baseline retained']);
      linesOf('impact-detail',history.length?['Engineering · '+work,'Dependency · '+dependency,
        'Acceptance criteria\n'+criteria.split('; ').map((t,j)=>(j+1)+'. '+t).join('\n'),
        'Reassess the estimate and schedule. No work authorised.']:['Awaiting assessment']);
      put('disposition',queue[i].textContent+' · '+(history.at(-1)||'Pending'));
      linesOf('change-log',history);
      disabled('analyse',!!history.length);
      disabled('estimate-review',!history.length || history.at(-1)==='Marked for estimate review');
      disabled('defer',!history.length || history.at(-1)==='Deferred');
    }
    function recordChange(action) {
      const history=histories[selected];
      if((!history.length)!==(action==='Assessed') || history.at(-1)===action)return;
      history.push(action);show(selected);
    }
    choices('queue',show);
    click('analyse',()=>recordChange('Assessed'));
    click('estimate-review',()=>recordChange('Marked for estimate review'));
    click('defer',()=>recordChange('Deferred'));
    function reset(){histories=changes.map(()=>[]);closeHistory('change-log');show(0);}
    click('impact-reset',reset);reset();
  }

  // Keep the reading order close to controls on small screens without duplicating live IDs.
  const desktop=matchMedia('(min-width:961px)');
  page.querySelectorAll('.cs-supplement').forEach(panel=>{
    const column=panel.closest('.cs-split').firstElementChild;
    const marker=document.createComment('Mobile reference panel');
    panel.before(marker);
    function place(){ if(desktop.matches)column.append(panel); else marker.after(panel); }
    desktop.addEventListener('change',place);
    place();
  });

  operations();
  versions();
  prototypes();
  verification();
  reconciliation();
  roles();
  handover();
  scopeWorkbench();
  changeImpact();
  engine();
  comparison();
  portal();
  scheduling();
  procurement();
  support();
  discovery();
  page.classList.add('cs-ready');
})();
