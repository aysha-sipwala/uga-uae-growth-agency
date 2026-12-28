(() => {
  'use strict';
  const root = document.querySelector('.ec.service-page');
  if (!root) return;
  const get = id => root.querySelector('#ec-' + id);
  const on = (id, fn, type='click') => get(id).addEventListener(type, fn);
  const pick = id => get(id).selectedIndex;
  const read = id => get(id).value.trim();
  const set = (id, value) => { get(id).textContent=value; };
  const say = (id, value) => set(id+'Msg',value);
  const show = (id, visible) => { get(id).hidden=!visible; };
  const node = (tag, text, cls) => {
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    el.textContent=text;
    return el;
  };
  const cell = ([label,value]) => {
    const el=node('div','','ec-cell');
    el.append(node('small',label),node('b',value));
    return el;
  };
  const cells = (id,...rows) => get(id).replaceChildren(...rows.map(cell));
  const trace = (id,events) => get(id).replaceChildren(...events.map((v,i)=>node('span',(i+1)+' · '+v)));
  const buttons = id => [...get(id).querySelectorAll('button')];
  const press = (id,index) => buttons(id).forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  function choices(id,fn){
    const select=i=>{press(id,i);fn(i)};
    buttons(id).forEach((b,i)=>b.onclick=()=>select(i));
    select(0);
    return select;
  }
  const listen = (ids,fn,event='change') => ids.split(' ').forEach(id=>on(id,fn,event));
  const tabs = (id,panels,update) => choices(id,i=>{
    [...get(panels).children].forEach((el,j)=>el.hidden=i!==j);
    update(i);
  });
  const number = n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
  const money = fils=>'AED '+number(fils===0?0:fils/100);
  const percent = ratio=>number(Math.round(ratio*1000)/10)+'%';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function pulse(id){
    if(!reduce.matches) get(id).animate([{outline:'3px solid #fca311'},{outline:'3px solid transparent'}],450);
  }

  // Display freshness and exclusive allocation are separate decisions.
  {
    let units=1,connected=0;
    function display(message){
      set('show',units+' on hand');
      set('online',(connected?units:1)+' displayed');
      set('truth',units+' available · '+units+' on hand');
      set('checkout',units?'No hold':'Unavailable');
      say('hero',message);
    }
    const mode=choices('mode',i=>{
      connected=i;display(i?'Current availability still needs a reservation check.':'Cached quantity · Check the stock system before taking payment.');
    });
    on('sell',()=>{
      if(!units)return display('Already sold. No additional sale recorded.');
      units=0;display('Sold in Dubai. The stock system has no available units.');
    });
    on('check',()=>display(units?'Available now · Check only. No reservation created.':'Reservation rejected · Sold out. No payment created.'));
    on('heroReset',()=>{units=1;mode(0)});
  }
  {
    let hand=4,held=0,live=0;
    function render(message){
      const available=hand-held;
      cells('balance',['On hand',hand],['Reserved',held],['Available',available]);
      set('cached',(live?available:4)+' displayed');
      get('units').replaceChildren(...Array.from({length:4},(_,i)=>{
        const state=i>=hand?'Sold':i<held?'Reserved':'Available';
        const el=node('div',state,'ec-'+state);
        el.prepend(root.querySelector('.ec-core svg').cloneNode(true));
        return el;
      }));
      say('stock',message);
    }
    const sync=choices('sync',i=>{
      live=i;render(live?'Connected display follows available stock.':'Cached display uses the opening snapshot of four. Allocation checks current stock.');
    });
    for(const id of ['pos','hold'])on(id,()=>{
      if(hand===held)return render('Rejected · No available units. Reserved units cannot be sold.');
      if(id==='pos')hand--;else held++;
      render(id==='pos'?'Counter sale · One unit left physical stock.':'Online hold · One unit reserved, still on hand.');
    });
    on('stockReset',()=>{hand=4;held=0;sync(0)});
  }

  // Each event changes only the evidence it establishes.
  {
    let state,route,events;
    const reserve=['Reserved',{hold:'Held',available:0}];
    const dubai={branch:'Dubai',hand:1,available:1,hold:'None',pay:'Not started',ship:'Awaiting allocation'};
    const paths=[
      [reserve,['Paid',{pay:'Confirmed',ship:'Picking requested'}],['Staff ready',{ship:'Ready for collection'}],
        ['Collected',{hand:0,hold:'Consumed',ship:'Collected'}]],
      [['Rejected',{ship:'Dubai sold out · choose another branch'}]],
      [reserve,['Payment failed',{pay:'Failed'}],['Hold released',{hold:'Released',available:1,ship:'Stopped'}]],
      [reserve,['Hold expired',{hold:'Expired · released',available:1,pay:'Unpaid',ship:'Late confirmation requires availability and order review'}]],
      [['Staff review',{ship:'Fulfilment exception · retain paid hold'}],['Alternative reviewed',{ship:'Awaiting customer decision'}]],
      [['Return received',{hand:1,ship:'Inspection pending'}]]
    ];
    function render(message){
      const i=pick('case'),s=state;
      trace('trail',events);
      cells('states',['Reservation',s.hold],['Payment',s.pay],['Fulfilment',s.ship],
        [s.branch+' inventory',s.hand+' on hand · '+s.available+' available']);
      show('step',route.length);
      show('alt',i===1&&s.ship.startsWith('Dubai'));
      show('inspect',i===5&&s.ship==='Inspection pending');
      for(const id of ['sub','refund'])show(id,s.ship==='Awaiting customer decision');
      say('life',message);
    }
    function reset(){
      const i=pick('case');
      state={...dubai};
      if(i===1||i===5)Object.assign(state,{hand:0,available:0,ship:i===1?'Counter sale complete':'Return expected'});
      if(i===4)Object.assign(state,{available:0,hold:'Held',pay:'Paid',ship:'Allocated'});
      route=paths[i].slice();events=['DXB-1042'];
      render('CH-104 · '+read('case'));
    }
    on('case',reset,'change');on('lifeReset',reset);reset();
    function advance(label,delta){
      Object.assign(state,delta);events.push(label);render(label+' · '+state.ship);
      const target=['step','alt','sub','inspect','lifeReset'].find(id=>!get(id).hidden);
      get(target).focus({preventScroll:true});
    }
    on('step',()=>{if(route.length)advance(...route.shift())});
    on('alt',()=>{
      if(!state.ship.startsWith('Dubai'))return;
      route=[['Reserved',{hold:'Held',available:1,ship:'Ready for payment'}]];
      advance('Abu Dhabi selected',{hand:2,available:2,branch:'Abu Dhabi',ship:'Check alternative allocation'});
    });
    for(const id of ['sub','refund'])on(id,()=>{
      if(state.ship!=='Awaiting customer decision')return;
      if(id==='sub')advance('Customer approved substitute',{ship:'Alternative allocation still required'});
      else advance('Customer requested refund',{pay:'Paid · refund requested, pending approval',ship:'Staff resolution pending'});
    });
    on('inspect',()=>{if(state.ship==='Inspection pending')advance('Staff clearance',{ship:'Cleared for resale',available:1})});
  }
  {
    const tasks=[
      ['Catalogue configuration|Location inventory|Variant checkout','Product options or apps|Service-area integration|Booking handover','Buyer accounts|Plan or app requirements|Pricing approval'],
      ['Variable product setup|Stock extension compatibility|Checkout performance','Product and service extensions|Scheduling compatibility|Hosting integration','Account pricing extensions|Approval compatibility|Accounts integration'],
      ['Product data model|Inventory integration|Custom checkout validation','Eligibility rules|Scheduling|Order orchestration','Contract pricing|Access approval|Accounts and fulfilment integration']
    ];
    function clear(){
      press('platforms',pick('system'));
      set('tasks',['Match the chosen variant to stock and order lines.','Check service eligibility, slot and fulfilment.','Match buyer access, approved price and invoice.'][pick('need')]);
      say('platform','Awaiting review · No platform capability assumed.');
    }
    buttons('platforms').forEach((b,i)=>b.onclick=()=>{get('system').selectedIndex=i;clear()});
    listen('system need',clear);
    on('trace',()=>{
      trace('tasks',tasks[pick('system')][pick('need')].split('|'));
      say('platform',read('system')+' · Proposed checks only. Confirm support and ongoing work separately.');
    });
    on('platformReset',()=>{get('system').selectedIndex=get('need').selectedIndex=0;clear()});clear();
  }

  // The address choices are fictional. Language changes retain the same selection indexes.
  {
    const fields={
      size:['Size|160 cm|200 cm','المقاس|160 سم|200 سم'],
      finish:['Finish|Natural oak|Dark walnut','التشطيب|بلوط طبيعي|جوز داكن'],
      area:['Delivery area|Dubai|Abu Dhabi|Other area','منطقة التوصيل|دبي|أبوظبي|منطقة أخرى'],
      address:['Example address|Building 12, Apartment 304|Building 8, Apartment 102','عنوان افتراضي|المبنى 12، الشقة 304|المبنى 8، الشقة 102'],
      slot:['Delivery slot|Weekday · 10am–2pm|Saturday · 2pm–6pm|Sunday · unavailable','موعد التوصيل|يوم عمل · 10 صباحًا إلى 2 ظهرًا|السبت · 2 إلى 6 مساءً|الأحد · غير متاح'],
      install:['Installation · Saturday only|No installation|Add installation · AED 150','التركيب يوم السبت فقط|بدون تركيب|إضافة التركيب · 150 درهمًا']
    };
    let ar=0,reviewed=false;
    const t=(en,arabic)=>ar?arabic:en;
    function render(){
      const size=pick('size'),area=pick('area'),slot=pick('slot'),installation=pick('install');
      const price=size?220000:180000,shipping=[8000,12000,null][area],fee=installation*15000;
      const reason=slot===2?t('Sunday is unavailable. Choose another slot.','الأحد غير متاح. اختر موعدًا آخر.'):
        installation&&!slot?t('Choose Saturday for installation.','اختر يوم السبت للتركيب.'):
        shipping===null?t('Delivery eligibility and charge need review.','نحتاج إلى مراجعة إمكانية التوصيل وتكلفته.'):'';
      const pending=t('Pending','قيد المراجعة');
      const wood=get('shopping').querySelector('.ec-wood');
      wood.style.color=pick('finish')?'#593426':'#ac7345';
      wood.style.transform='scaleX('+(size?1:.8)+')';
      const info=get('productInfo');
      info.replaceChildren(node('small',t('Illustrative · Oak & Form','مثال توضيحي · أوك آند فورم')),
        node('strong',t('Modular dining table','طاولة طعام قابلة للتعديل')),
        node('bdi','DT-208'),node('div',t('A timber table for flexible dining spaces.','طاولة خشبية تناسب مساحات الطعام المختلفة.')));
      cells('total',[t('Item × 1','قطعة واحدة'),money(price)],[t('Delivery','التوصيل'),shipping===null?pending:money(shipping)],
        [t('Installation','التركيب'),money(fee)],[t('Total','الإجمالي'),reason?pending:money(price+shipping+fee)]);
      get('total').querySelectorAll('b').forEach(b=>b.dir='ltr');
      get('review').disabled=!!reason;
      say('shop',reason|| (reviewed?[t('Confirmation preview · No order placed','معاينة التأكيد · لم يُرسل أي طلب'),'\u2066DT-208\u2069',
        ...Object.keys(fields).map(read),'\u2066'+money(price+shipping+fee)+'\u2069'].join(' · '):t('Ready for a sample review.','جاهز لمراجعة الطلب التجريبي.')));
      return !reason;
    }
    const change=choices('lang',i=>{
      ar=i;get('store').dir=ar?'rtl':'ltr';get('store').lang=ar?'ar':'en';
      for(const [id,labels] of Object.entries(fields)){
        const [name,...opts]=labels[i].split('|'),el=get(id);
        el.parentNode.firstChild.textContent=name;
        opts.forEach((s,j)=>el.options[j].textContent=s);
      }
      set('review',t('Review order','مراجعة الطلب'));set('shopReset',t('Reset','إعادة ضبط'));render();
    });
    listen(Object.keys(fields).join(' '),()=>{reviewed=false;render()});
    on('review',()=>{if(render()){reviewed=true;render()}});
    on('shopReset',()=>{for(const id of Object.keys(fields))get(id).selectedIndex=0;reviewed=false;change(0)});
  }
  {
    const collected=['Courier collected parcel',{ship:'Collected'}],transit=['In transit',{ship:'In transit'}],
      delivered=['Delivered',{ship:'Delivered'}],paid=['Payment confirmed',{pay:'Confirmed'}],
      dispatch=['Dispatched',{ship:'Dispatched'}],review=['Merchant review',{review:'Merchant records reviewed'}],
      refused=['Refused',{ship:'Refused'}],returned=['Returned',{ship:'Returned · review delivery fees and inspect stock before resale'}],
      cash=['Money reported',{pay:'Cash collected',cash:'AED 1,920 collected',settle:'Remittance pending'}];
    const routes=[
      [paid,['Await collection',{ship:'Awaiting collection'}],collected,transit,delivered,review],
      [['Staff check',{pay:'Pending verification · staff checked'}],paid,collected,transit,delivered,review],
      [paid,collected,transit,refused,returned,['Review fees',{pay:'Captured · refund decision pending'}]],
      [dispatch,collected,delivered,cash,['Reconcile remittance',{settle:'AED 1,920 reconciled'}]],
      [dispatch,collected,['Refused',{ship:'Refused',pay:'Unpaid',cash:'No money collected',settle:'No settlement'}],returned],
      [dispatch,collected,delivered,cash,['Compare remittance',{settle:'Expected AED 1,920 · reported AED 1,800 · discrepancy AED 120'}],
        ['Staff investigation',{review:'Unresolved · investigate remittance before settlement'}]]
    ];
    let method,events,index,state;
    const checks=[...get('shipping').querySelectorAll('input')];
    function planning(){
      set('planning',checks.filter(x=>x.checked).length+'/3 planning checks only · Provider approval and compatibility remain separate.');
    }
    checks.forEach(x=>x.onchange=planning);
    function draw(){
      const path=routes[method*3+pick('journey')];
      trace('log',events);cells('dispatch',['Payment',state.pay],['Fulfilment',state.ship],['Cash collection',state.cash],['Settlement',state.settle]);
      get('next').disabled=index>=path.length;
      say('ship',state.review|| (path[index]?'Next · '+path[index][0]:'End of example · Check outstanding actions above.'));
    }
    function reset(){
      state={pay:method?'COD outstanding':pick('journey')===1?'Pending verification':'Pending',ship:'Not dispatched',
        cash:method?'Awaiting collection report':'Not applicable',settle:method?'Awaiting cash evidence':'Outside card example'};
      events=['UGA-1048'];index=0;draw();
    }
    choices('payType',i=>{
      method=i;set('gateway',i?'COD payment record':'Payment gateway');
      get('journey').replaceChildren(...(i?['Successful COD','Refused COD delivery','COD reconciliation discrepancy']:
        ['Successful card payment','Delayed card confirmation','Refused prepaid delivery']).map(x=>node('option',x)));
      reset();
    });
    on('journey',reset,'change');
    on('shipReset',()=>{checks.forEach(x=>x.checked=false);planning();reset()});planning();
    on('next',()=>{
      const event=routes[method*3+pick('journey')][index];
      if(!event)return;
      const [label,changes]=event;
      if(changes.ship&&!method&&state.pay!=='Confirmed')return;
      Object.assign(state,changes);events.push(label);index++;draw();pulse(changes.ship?'courier':'gateway');
    });
  }
  {
    let scenario,phase,ledger,attempt,hold,charge,refund,returned,restored;
    const amount=()=>pick('line')?180000:45000*(pick('qty')+1);
    const actions={pay:['ready','received'],expire:['pending'],staff:['pending'],retry:['declined'],confirm:['checked','retry'],
      approve:['requested'],complete:['approved'],restock:['refunded']};
    function draw(message){
      const held=returned&&!restored;
      cells('tx',['Order',phase==='ready'?'Not submitted':'O-26 · 1 order'],['Payment',attempt],
        ['Captured',money(charge)],['Stock',scenario===3?(held?'Inspection hold · 0 restored':restored?'Cleared · '+restored+' restored':'Delivered'):hold],
        ['Refund',money(refund)+' completed'],['Balance',money(charge-refund)]);
      trace('history',ledger);
      set('buyer',({ready:'Basket ready',pending:'Payment pending verification',checked:'Awaiting confirmation',
        declined:'Card declined · Basket retained',retry:'Retry pending',paid:'Payment received',received:'Delivered order · Select a return',
        requested:'Refund requested',approved:'Approved · Awaiting completion',refunded:'Refund complete · Awaiting inspection',cleared:'Inspection cleared'})[phase]);
      for(const [id,list] of Object.entries(actions))show(id,list.includes(phase));
      if(scenario===1&&hold==='Expired')show('expire',false);
      show('returns',scenario===3);
      get('line').disabled=!!returned;
      get('qty').disabled=!!returned||!!pick('line');
      say('lab',message);
    }
    function reset(i){
      scenario=i;press('cases',i);
      phase=i===3?'received':'ready';attempt=i===3?'A1 confirmed':'None';charge=i===3?270000:0;
      refund=returned=restored=0;hold='None';ledger=[i===3?'O-26 delivered':'C-26 opened'];
      get('line').selectedIndex=get('qty').selectedIndex=0;
      set('pay',['Tap Pay twice','Attempt payment','Attempt payment','Request refund'][i]);
      draw(i===3?'Selected line · '+money(amount()):'Choose an action to begin.');
    }
    buttons('cases').forEach((b,i)=>b.onclick=()=>reset(i));
    on('labReset',()=>reset(scenario));reset(0);
    listen('line qty',()=>{
      if(returned)return;
      if(pick('line'))get('qty').selectedIndex=0;
      draw('Selected line · '+money(amount()));
    });
    for(const [id,list] of Object.entries(actions))on(id,()=>{
      if(!list.includes(phase))return;
      if(id==='pay'){
        if(scenario===0){
          const orders=new Set(),receipts=new Set();
          for(let i=0;i<2;i++){
            if(orders.has('C-26')||receipts.has('A1')){ledger.push('Duplicate C-26 / A1 ignored');continue}
            orders.add('C-26');receipts.add('A1');charge+=270000;ledger.push('C-26 → O-26 · A1 captured');
          }
          phase='paid';attempt='A1 · 1 capture';hold='Allocated';
        }else if(scenario===1){
          phase='pending';hold='Reserved';attempt='A1 pending';ledger.push('O-26 · A1 pending');
        }else if(scenario===2){
          phase='declined';attempt='A1 declined';hold='Released';ledger.push('O-26 · A1 declined');
        }else{
          returned=pick('qty')+1;phase='requested';ledger.push('L'+(pick('line')+1)+' · '+money(amount())+' requested');
        }
      }else if(id==='expire'){
        if(hold!=='Reserved')return;
        hold='Expired';ledger.push('Unpaid hold expired');
      }else if(id==='staff'){phase='checked';ledger.push('A1 checked · pending')}
      else if(id==='retry'){phase='retry';attempt='A1 declined · A2 pending';hold='Reserved';ledger.push('O-26 · A2 retry')}
      else if(id==='confirm'){
        if(charge)return;
        charge=270000;attempt=phase==='retry'?'A1 declined · A2 confirmed':'A1 confirmed';
        phase='paid';hold=hold==='Expired'?'Expired · availability and order review required':'Allocated';ledger.push(attempt);
      }else if(id==='approve'){phase='approved';ledger.push('Approved · '+money(amount()))}
      else if(id==='complete'){
        if(refund||amount()>=charge)return;
        refund=amount();phase='refunded';ledger.push(money(refund)+' issued');
      }else if(id==='restock'){if(restored)return;restored=returned;phase='cleared';ledger.push('Returned units cleared')}
      draw(ledger.at(-1));
      if(get(id).hidden)get([...Object.keys(actions),'labReset'].find(key=>!get(key).hidden)).focus({preventScroll:true});
    });
  }

  {
    // An immutable export plus two independent event streams.
    const snapshot={
      products:[{sku:'CH-104',image:'chair',width:1400},{sku:'DT-208',image:'table',width:1600}],
      variants:[{sku:'CH-104-S',parent:'CH-104',price:'450.00'},{sku:'DT-208-O',parent:'DT-208',price:'1800.00'}],
      customers:['C1','C2'],orders:{D1:{customer:'C1',sku:'CH-104-S',value:45000},D2:{customer:'C2',sku:'DT-208-O',value:180000}},
      stock:{'CH-104-S':4,'DT-208-O':2}
    };
    const changes={
      order:['E1 · New D3',s=>{s.orders.D3={customer:'C2',sku:'CH-104-S',value:45000};s.stock['CH-104-S']--}],
      cancel:['E2 · Cancel D1',s=>{s.orders.D1.cancelled=45000;s.stock['CH-104-S']++}],
      credit:['E3 · Refund D2',s=>{s.orders.D2.refund=180000}],
      adjust:['E4 · Receive one table',s=>s.stock['DT-208-O']++]
    };
    let events,applied,catalogue,verified;
    function store(ids){
      const s=structuredClone(snapshot);
      for(const id of ids)changes[id][1](s);
      return s;
    }
    function draw(id,s){
      const orders=Object.values(s.orders),sum=k=>orders.reduce((n,o)=>n+(o[k]||0),0);
      const gross=sum('value'),cancel=sum('cancelled'),refund=sum('refund');
      cells(id,[id==='old'?'Existing store':'New store',orders.length+' orders · '+money(gross)],
        ['Cancelled / refunded',money(cancel)+' / '+money(refund)],['Net order value',money(gross-cancel-refund)],
        ['Chairs / tables',Object.values(s.stock).join(' / ')]);
    }
    function matches(){
      const a=store(events),b=store(applied);
      return events.size===applied.size && JSON.stringify(a.orders)===JSON.stringify(b.orders)&&
        Object.keys(a.stock).every(k=>a.stock[k]===b.stock[k]);
    }
    const mapped=()=>[0,1,2].every(i=>pick('url'+i)===i+1);
    function render(message){
      draw('old',store(events));draw('new',store(applied));
      trace('ledger',events.size?[...events].map(id=>changes[id][0]+(applied.has(id)?' · copied':' · pending')):['No later events']);
      set('match',[catalogue?'Catalogue checked':'Catalogue pending',mapped()?'URLs reviewed':'URLs unresolved',
        verified?'Orders, values and stock matched':matches()?'Reconciliation pending':'Mismatch · transfer required'].join(' / '));
      say('move',message);
    }
    function reset(){
      events=new Set();applied=new Set();catalogue=verified=false;
      for(let i=0;i<3;i++)get('url'+i).selectedIndex=0;
      set('snapshot','Initial export · CH-104-S × 4 / DT-208-O × 2 · C1, C2 · D1 + D2 = '+money(225000));
      set('quality','Review the two parent products and their variants.');
      render('Plan around trading hours. A checkout pause may be necessary.');
    }
    reset();on('moveReset',reset);
    for(const id in changes)on(id,()=>{
      if(events.has(id))return render('Already recorded · '+changes[id][0]);
      events.add(id);verified=false;render('Source changed · Transfer activity and reconcile again.');
    });
    on('transfer',()=>{
      if(events.size===applied.size)return render('No new events. No duplicates transferred.');
      for(const id of events)applied.add(id);
      verified=false;pulse('new');render('Subsequent events transferred once. Reconcile both stores.');
    });
    on('catalogue',()=>{
      const {products,variants}=snapshot,codes=new Set(products.map(p=>p.sku));
      catalogue=products.every(p=>p.image&&p.width>=1200)&&new Set([...products,...variants].map(p=>p.sku)).size===products.length+variants.length&&
        variants.every(v=>codes.has(v.parent)&&v.sku.startsWith(v.parent+'-')&&/^\d+\.\d{2}$/.test(v.price));
      trace('quality',products.map((p,i)=>p.image+' · '+p.width+'px / '+p.sku+' → '+variants[i].sku+' / '+variants[i].price+' AED → '+Math.round(Number(variants[i].price)*100)+' fils'));
      render(catalogue?'Sample widths meet the 1200px example rule. Codes, parents and price format checked.':'Catalogue mismatch.');
    });
    listen('url0 url1 url2',()=>render(mapped()?'Three example decisions recorded. No redirects activated.':'Review each destination against the old content.'));
    on('reconcile',()=>{verified=matches();render(verified?'Reconciliation complete.':'Blocked · Order records or stock differ.')});
    on('cutover',()=>render(catalogue&&mapped()&&verified&&matches()?'Illustrative cutover readiness reviewed. Agree timing and any pause separately.':'Blocked · Resolve all pending checks before cutover.'));
  }

  {
    const permissions=[['save'],['schedule','verifyAd','fixAd','receipt','audit'],['ask'],['authorise','issue'],['save','schedule','verifyAd','fixAd','receipt','audit']];
    const role=()=>permissions[pick('role')];
    const labels=['Save products','Schedule promotions and check reporting','Request refunds','Approve and confirm refunds','Manage catalogue, promotions and reporting'];
    const done=[false,false,false,false];
    let refund,variant,proof,receipt;
    const refundValue=()=>pick('returnLine')?180000:90000;
    const discount=()=>Number(read('discount'));
    const validRate=()=>read('discount')&&Number.isInteger(discount())&&discount()>0&&discount()<=100;
    function render(message){
      done[2]=refund===3;done[3]=variant&&proof;
      set('progress',done.filter(Boolean).length+'/4 complete · '+['Product','Promotion','Refund','Reporting'].filter((_,i)=>done[i]).join(', '));
      set('price',validRate()?money(1800*(100-discount())):'Enter a whole discount from 1 to 100%.');
      set('refundState',money(refundValue())+' · '+['No request','Requested','Approved','Refund confirmed'][refund]+(refund?' · Inspection hold, none restocked':''));
      get('returnLine').disabled=refund>0;
      set('proof',(variant?'Variant verified':'Variant unchecked')+' · '+Number(receipt)+' receipt · '+(proof?'Reporting verified':'Reporting pending'));
      say('team',message);
    }
    cells('matrix',...labels.map((value,i)=>[get('role').options[i].textContent,value]));
    function reset(){
      get('team').querySelectorAll('input').forEach(e=>e.value=e.defaultValue);
      get('team').querySelectorAll('select').forEach(e=>e.selectedIndex=0);
      done.fill(false);refund=0;variant=proof=receipt=false;
      render('Fictional exercises · '+labels[0]);
    }
    reset();
    const select=tabs('exercise','work',()=>render(labels[pick('role')]));
    on('teamReset',()=>{reset();select(0)});
    on('role',()=>render(labels[pick('role')]),'change');
    listen('name sku parent',()=>{done[0]=false;render('Product draft changed.')},'input');
    listen('start end discount',()=>{done[1]=false;render('Review the changed promotion.')},'input');
    on('returnLine',()=>render('Confirm the selected line.'),'change');
    on('landing',()=>{variant=false;render('Recheck the landing variant.')},'change');
    on('purchase',()=>{receipt=proof=false;render('Test status changed · Check reporting again.')},'change');
    const actions={
      save(){
        done[0]=!!read('name')&&/^(CH-104|DT-208)-[A-Z0-9]+$/.test(read('sku'))&&read('sku').startsWith(read('parent')+'-');
        return done[0]?'Draft saved locally.':'Enter a name and a matching variant code, e.g. CH-104-S.';
      },
      schedule(){
        done[1]=!!read('start')&&read('end')>read('start')&&!!validRate();
        return done[1]?'Illustrative schedule saved.':'Check discount and choose an end date after the start.';
      },
      verifyAd(){variant=pick('landing')===1;return variant?'Correct variant verified.':'Variant mismatch · Correct and recheck.'},
      fixAd(){get('landing').selectedIndex=1;variant=false;return 'Corrected · Verify again.'},
      receipt(){
        if(!pick('purchase'))return 'Incomplete orders cannot create receipts.';
        if(receipt)return 'Duplicate M-24 ignored.';
        receipt=true;return 'M-24 received. Check reporting.';
      },
      audit(){proof=receipt&&pick('purchase')===1;return proof?'Reporting verified for M-24.':'No matching completed purchase.'}
    };
    ['ask','authorise','issue'].forEach((id,i)=>actions[id]=()=>{
      if(refund!==i)return 'Invalid or repeated refund step.';
      refund++;return ['Request recorded.','Approved · Confirmation pending.','One line refunded. Inspection pending.'][i];
    });
    for(const [id,action] of Object.entries(actions))on(id,()=>{
      if(!role().includes(id))return render('Permission denied · '+read('role')+' cannot perform this action.');
      render(action());
    });
  }

  {
    const orders=Array.from({length:100},(_,i)=>'O-'+(101+i));
    let receipts,baseline,commercial;
    function metrics(){
      cells('metrics',['Actual orders · ledger',orders.length],['Recorded purchases · ledger',receipts.length],
        ['Retained orders · model',commercial?.retained??'Pending'],['Contribution margin · model',commercial?money(commercial.margin):'Pending']);
    }
    function bar(label,count,max){
      const row=node('div',label,'ec-bar');
      const fill=node('div','');
      fill.style.width=count/max*100+'%';row.append(fill);return row;
    }
    const cohorts=[
      [['Mobile',800,64],['Desktop',300,36]],
      [['Card',700,70],['COD',400,30]],
      [['Dubai',650,65],['Abu Dhabi',450,35]]
    ];
    function conversion(){
      get('dimension').disabled=!baseline;
      if(!baseline)return set('cohorts','Locked · Resolve individual receipts and review the baseline first.');
      const group=cohorts[pick('dimension')];
      const sum=k=>group.reduce((v,x)=>v+x[k],0);
      get('cohorts').replaceChildren(...[...group,['Overall',sum(1),sum(2)]].map(([name,n,d])=>
        bar(name+' · '+d+' / '+number(n)+' eligible starts · '+percent(d/n),d,n)));
    }
    function measure(action){
      const ids=new Set(receipts);
      const extra=receipts.filter((x,i)=>receipts.indexOf(x)!==i);
      const missing=orders.filter(x=>!ids.has(x));
      if(action==='baseline')baseline=!extra.length&&!missing.length;
      const max=Math.max(orders.length,receipts.length);
      get('bars').replaceChildren(bar('Actual orders · '+orders.length,orders.length,max),bar('Purchase events · '+receipts.length,receipts.length,max));
      cells('exceptions',['Excess duplicates',extra.length+' · '+extra.join(', ')],['Missing receipts',missing.length+' · '+missing.join(', ')]);
      set('records',orders.map(id=>id+' × '+receipts.filter(x=>x===id).length).join(' / '));
      say('data',baseline?'Baseline reviewed · Conversion available.':extra.length||missing.length?
        'Blocked · Match individual receipts, even when totals agree.':'Records match · Review the baseline.');
      conversion();metrics();
    }
    function reset(){
      receipts=[...orders.slice(3),...orders.slice(3,pick('dataset')?6:7)];
      baseline=false;get('dimension').selectedIndex=0;measure();
    }
    reset();on('dataset',reset,'change');on('measureReset',reset);
    for(const id of ['dedup','recover','baseline'])on(id,()=>{
      const size=receipts.length;
      if(id==='dedup')receipts=[...new Set(receipts)];
      if(id==='recover')receipts.push(...orders.filter(x=>!receipts.includes(x)));
      if(size!==receipts.length)baseline=false;
      measure(id);
    });
    on('dimension',conversion,'change');
    function model(promo,rate,cancelled,returned,delivery){
      const placed=promo?120:100,shipped=placed-cancelled,retained=shipped-returned;
      const parts=[retained*1800*(100-(promo?rate:0)),-retained*105000,-shipped*delivery,-returned*8000];
      const margin=parts.reduce((a,b)=>a+b,0);
      return {placed,shipped,retained,parts,margin,cancelled,returned};
    }
    const base=model(false,0,5,5,12000);
    function chart({parts,margin}){
      const amounts=[...parts,margin];
      const names=['Net merchandise revenue','Product cost','Outbound delivery','Return handling','Contribution margin'];
      const top=Math.max(0,parts[0]),low=Math.min(0,margin);
      const y=v=>12+174*(top-v)/(top-low||1);
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 500 230');svg.setAttribute('aria-hidden','true');
      let total=0;
      svg.innerHTML='<path stroke="#b9c6da" d="M0 '+y(0)+'h500"/>'+amounts.map((v,i)=>{
        const start=i===4?0:total,end=start+v,x=12+i*100;
        total=end;
        return '<rect x="'+x+'" width="76" y="'+Math.min(y(start),y(end))+'" height="'+Math.abs(y(start)-y(end))+'" fill="'+(i===0?'#fff':i===4?'#fca311':'#94b0d0')+'"/>'+
          (i<4?'<path stroke="#fca311" stroke-dasharray="3 3" d="M'+(x+76)+' '+y(end)+'h24"/>':'')+
          '<text x="'+(x+38)+'" y="218" fill="white" text-anchor="middle">'+(i+1)+'</text>';
      }).join('');
      get('chart').replaceChildren(svg);
      cells('values',...amounts.map((v,i)=>[(i+1)+' · '+names[i],money(v)]));
    }
    function calculate(){
      const promo=pick('promo')===0,ids=['rate','cancelled','returned','cost'];
      get('rate').disabled=!promo;
      const [rate,cancelled,returned,cost]=ids.map(k=>Number(read(k)));
      const valid=ids.every(k=>k==='rate'&&!promo||read(k)!==''&&Number(read(k))>=0&&
        (k==='cost'?/^\d+(\.\d{1,2})?$/.test(read(k))&&Number(read(k))<=1000000:Number.isSafeInteger(Number(read(k)))));
      if(!valid||(promo&&rate>100)||returned+cancelled>(promo?120:100)){
        commercial=null;metrics();set('chart','');set('values','');
        set('funnel','Review quantities and costs.');
        return say('data','Use whole percentages 0–100, non-negative counts within placed orders and AED delivery up to 1,000,000 with two decimal places.');
      }
      commercial=model(promo,rate,cancelled,returned,Math.round(cost*100));
      const s=commercial;
      metrics();chart(s);
      cells('funnel',['Placed / cancelled',s.placed+' / '+cancelled],['Shipped / delivered',s.shipped+' / '+s.shipped],
        ['Returned / retained',returned+' / '+s.retained],['Fixed baseline · 100 placed, 90 retained',money(base.margin)]);
      say('data','Illustrative assumption · '+percent(s.placed/base.placed-1)+' change in placed orders · '+
        percent((s.margin-base.margin)/base.margin)+' change in contribution margin versus baseline.');
    }
    listen('rate cost cancelled returned',calculate,'input');on('promo',calculate,'change');
    on('dataReset',()=>{
      for(const id of ['rate','cost','cancelled','returned'])get(id).value=get(id).defaultValue;
      get('promo').selectedIndex=0;calculate();
    });
    calculate();
    tabs('module','analysis',i=>{
      if(i===0)measure();
      if(i===1){conversion();say('data',baseline?'Eligible checkout starts only.':'Conversion locked pending baseline review.')}
      if(i===2)calculate();
    });
  }

  // Timings are relative to the first viewport entry. No business actions run here.
  const sequences={
    engine:[['.ec-pair',0,.7],['.ec-wire,.ec-core',.7,1.1],['.ec-trio',1.8,1.2],['.ec-foot',3,1]],
    stock:[['.ec-centre',0,.6],['.ec-channel:first-child',.6,.9],['.ec-channel:nth-child(3)',1.5,.9],['button,.ec-feedback',2.4,.8]],
    life:[['label',0,.6],['.ec-trace',.6,1],['.ec-msg',1.6,1],['.ec-pair',2.6,.8]],
    platform:[['.ec-product',0,.7],['.ec-stack',.7,.8],['.ec-output',1.5,1],['.ec-actions',2.5,.7]],
    shopping:[['.ec-tabs',0,.6],['.ec-sceneBox',.6,.8],['#ec-variants',1.4,.8],['#ec-delivery',2.2,.8],['#ec-summary',3,.6]],
    shipping:[[':scope > div:first-child',0,.6],['#ec-gateway',.6,.7],['#ec-courier',1.3,.7],['.ec-trio',2,.8],['.ec-stack',2.8,.6]],
    lab:[['table',0,.8],['#ec-basket',.8,.8],['#ec-tx',1.6,.8],['#ec-events',2.4,.8]],
    move:[['.ec-bridge',0,.7],['#ec-snapshot',.7,.7],['#ec-transfer',1.4,.7],['#ec-ledger',2.1,.7],['#ec-decisions',2.8,.8]],
    team:[[':scope',0,.5],['.ec-night',.5,.6],['#ec-role',1.1,.7],['#ec-work',1.8,.8],['#ec-progress',2.6,.6]],
    data:[['.ec-tag',0,.6],['#ec-metrics',.6,.8],['#ec-module',1.4,.8],['#ec-bars',2.2,.9],['#ec-exceptions',3.1,.7]],
    call:[['.comparison-label,h2,p',0,.5],['.ec-links',.5,.6],['.ec-pane',1.1,.6],['.ec-points',1.7,.6],['.ec-map',2.3,.5]]
  };
  root.classList.add('ec-ready');
  if(!reduce.matches&&'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      observer.unobserve(target);
      for(const [selector,start,duration] of sequences[target.dataset.sequence]){
        for(const el of selector===':scope'?[target]:target.querySelectorAll(selector)){
          el.style.setProperty('--ec-time',duration+'s');
          el.style.setProperty('--ec-delay',start+'s');
          el.classList.add('ec-enter');
        }
      }
    }));
    root.querySelectorAll('[data-sequence]').forEach(el=>observer.observe(el));
  }
})();
