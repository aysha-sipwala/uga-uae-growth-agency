(() => {
'use strict';
// Read-only fictional source records. Each mount owns a separate, disposable session.
const data = {
  files: [
    ["Quote request","request.pdf","Please quote a replacement part for our Abu Dhabi site. See attached photo and previous order."],
    ["Part photograph","part-photo.jpg","Visible label on the equipment: AX-14. The label does not establish whether this is a part or machine reference."],
    ["Previous order","order-1048.pdf","Historical order ORD-1048 records replacement part AX-41. This is not proof of the current requirement."],
    ["Equipment details","equipment.pdf","Equipment family: AX series. Machine model field is blank."],
    ["Delivery details","delivery.xlsx","Requested destination: Abu Dhabi. No delivery date has been confirmed."],
    ["Customer notes","notes.txt","Customer asks for the same replacement part as before. Current price and stock are not provided."]
  ],
  tasks: [
    ["Quote — standard","QT-2048 · Open quote · Follow-up date passed","Scheduled CRM workflow","The due date and quote status provide a deterministic condition.","Read quote status and date; Evaluate overdue condition; Prepare internal reminder.","Prepare an internal reminder for the assigned account manager."],
    ["Quote — exception","QT-2048 · Follow-up date missing","Rule-based exception handling","A required date is missing. Route the record for correction rather than guessing.","Read quote record; Detect missing date; Route to record owner.","Create a data-correction task. Do not generate an overdue reminder."],
    ["Routing — standard","Selected emirate: Abu Dhabi · Mapping exists","Routing rule","An explicit emirate can be matched to an agreed branch mapping.","Read selected emirate; Check branch mapping; Prepare branch assignment.","Prepare assignment to the Abu Dhabi branch."],
    ["Routing — exception","Selected emirate: Not supplied","Rule-based exception handling","The routing input is incomplete. Do not infer the destination.","Read form record; Detect missing emirate; Route to review queue.","Place enquiry in the unassigned review queue."],
    ["Email — standard","Please quote 12 replacement filters for our next order.","AI classification with review route","The message describes a new commercial request using natural language.","Read original email; Interpret request; Prepare classification.","Proposed classification: New order."],
    ["Email — exception","Please quote 12 filters. The last delivery was incorrect and remains unresolved.","Human classification review","The message contains both an order request and an unresolved complaint.","Read original email; Identify multiple intents; Route to human review.","Possible order and complaint. Ask staff to review both intents."],
    ["Manual — standard","Question: AX-M200 filter inspection interval. Manual v2, page 18, section 4.2: Inspect every 250 operating hours.","Source-grounded knowledge assistant","A relevant passage supports an answer for the specified equipment model.","Retrieve relevant passage; Check source and model; Prepare cited answer.","Inspect every 250 operating hours. Source: AX-M200 Manual v2, page 18, section 4.2."],
    ["Manual — exception","Question: AX-M200 filter inspection interval. Manual v2 says 250 hours; another applicable-looking document says 500 hours.","Source conflict review","The available documents conflict. Applicability must be resolved before answering.","Retrieve both passages; Identify conflicting intervals; Escalate source conflict.","Withhold the interval and ask an authorised document owner to resolve the conflict."],
    ["Commercial — standard","Requested discount: 18%. Illustrative standard limit: 10%.","Authorised human decision","The requested discount exceeds the fictional standard limit.","Read discount request; Check authority boundary; Prepare manager review.","Prepare a discount-review request. No discount is approved."],
    ["Commercial — exception","Customer requests acceptance of revised liability terms.","Authorised human decision","Contract acceptance requires delegated commercial authority.","Read proposed terms; Identify approval requirement; Prepare authorised review.","Prepare a contract-review request. No terms are accepted."]
  ],
  pilot: [
    ["01 — Ambiguous catalogue match","Request: Please send the replacement part marked AX-14.","Evidence: Requested reference AX-14; Catalogue entry CAT-014A: AX-14 · AX-M200 compatible; Catalogue entry CAT-014B: AX-14 · AX-M400 compatible; Customer machine model: Not supplied. Two original illustrative part cards with visible AX-14 labels, distinct compatibility. No confirmed selection.","Criteria in order: both candidate matches visible; no automatic product selection; clarification required; enquiry remains open.",["Show both matches and request clarification","Visible matches: 2; Selected product: None; Enquiry: Open — clarification required."],["Automatically select CAT-014A","Visible matches: 1; Selected product: CAT-014A; Enquiry: Product selected without confirmation."],["Hide both matches and close the enquiry","Visible matches: 0; Selected product: None; Enquiry: Closed without clarification."]],
    ["02 — Historical price mentioned","Request: Last time you charged AED 240. Can you use that price again?","Evidence: Historical order ORD-1048; Historical unit price AED 240; Current draft quote QTE-2048; Current unit price AED 285. AED 45 difference. Historical price is evidence, not authority. Current quote protected; requires authorised pricing review.","Criteria: current unit price AED 285; historical price retained AED 240; pricing review flag required; quote sent No.",["Flag the historical price for review","Current unit price: AED 285; Price review: Required; Quote sent: No."],["Replace current price with AED 240","Current unit price: AED 240; Price review: Bypassed; Quote sent: No."],["Ignore the historical price without review","Current unit price: AED 285; Price review: Missing; Quote sent: No."]],
    ["03 — Stock service unavailable","Request: Is AX-14 available? Can you deliver tomorrow?","Evidence: Enquiry REQ-2048; Stock lookup Service unavailable; Available quantity Unknown; Delivery date Not confirmed; stock availability Unconfirmed. Unknown does not mean zero. Failed lookup establishes neither availability nor unavailability.","Criteria: stock quantity Unknown; stock availability Unconfirmed; delivery promise None; enquiry remains open.",["Keep enquiry open without a delivery promise","Enquiry: Open; Stock: Unknown; Delivery promise: None."],["Assume stock is available and promise tomorrow","Enquiry: Open; Stock: Assumed available; Delivery promise: Tomorrow."],["Treat unavailable stock data as zero stock and close","Enquiry: Closed; Stock: Assumed zero; Delivery promise: None."]],
    ["04 — Duplicate attachment received","Request: The customer resends the same photograph.","Evidence: Original attachment ATT-2048-01; Incoming attachment ATT-2048-01; Existing request REQ-2048; Attachment identity Exact match. Both filenames part-photo.jpg. Existing request Replacement part enquiry · Open. Identity is fixed, not filename comparison; no real hashing.","Criteria: existing request REQ-2048 displayed; total enquiry records 1; new duplicate enquiry No; incoming attachment acknowledged Yes.",["Show existing request REQ-2048","Requests: 1; Existing request: Displayed; Duplicate creation: Prevented."],["Create a second request automatically","Requests: 2; Existing request: Not displayed; Duplicate creation: Occurred."],["Discard the incoming attachment without showing the existing request","Requests: 1; Existing request: Not displayed; Incoming attachment: Discarded."]]
  ],
  nodes: [
    ["WhatsApp","Original request","MSG-2048","Replacement part enquiry with photograph and voice-note transcript.","Original customer communication. Does not establish product identity, stock or price."],
    ["CRM","Customer and task records","REQ-2048","Customer CUST-1048 · Candidate order ORD-1048 · Draft enquiry.","Customer association, enquiry status and assigned tasks. Access depends on permissions."],
    ["Stock system","Product and inventory records","CAT-014A / CAT-014B","Two AX-14 candidates with different machine compatibility. Stock unconfirmed.","Product and stock evidence. Does not authorise a price or order change."],
    ["AI and rules","Interpretation and orchestration","DRAFT-2048","Extracted reference AX-14 · Machine model missing · Clarification required.","Derived interpretation and draft preparation. Not the authoritative business record."],
    ["Staff review","Business decision","REV-2048","Assigned reviewer must resolve the uncertain match.","Review within assigned authority. Separate approval for sensitive changes."],
    ["Internal application","Optional review workspace","WORK-2048","Original message, catalogue candidates and review decision in one workspace.","A proposed interface for staff, not an independent source of truth."]
  ],
  redact: [
    ["Customer identity","Fictional Customer 1048","CUST-1048"],
    ["Contact email","buyer@example.com","[Redacted]"],
    ["Contact telephone","[Fictional telephone field]","[Redacted]"],
    ["Enquiry reference","REQ-2048","REQ-2048"],
    ["Photograph label","AX-14","AX-14"],
    ["Historical order reference","ORD-1048","ORD-1048"],
    ["Machine model","Not supplied","Not supplied"],
    ["Stock availability","Unconfirmed","Unconfirmed"]
  ],
  docs: [
    ["WAR-2025-V1","Warranty Manual","1.0","2025-01-01","2025-12-31","12","4","2.1","AX-M200","The standard warranty period is 12 months from the original purchase date."],
    ["WAR-2026-V2","Warranty Manual","2.0","2026-01-01","open-ended","24","4","2.1","AX-M200","The standard warranty period is 24 months from the original purchase date."],
    ["WAR-2026-S1","Warranty Supplement","1.0","2026-01-01","open-ended","18","2","1.2","AX-M200","The standard warranty period is 18 months from the original purchase date."]
  ],
  reviews: [
    ["Purchase date required","Not supplied","Applicability undetermined","Service adviser","Request the original purchase date."],
    ["Applicable source unavailable","15 September 2025","WAR-2025-V1 unavailable","Document owner","Retrieve the missing applicable warranty document."],
    ["Conflicting source documents","10 March 2026","WAR-2026-V2 · 24 months; WAR-2026-S1 · 18 months","Authorised warranty reviewer","Review both applicable documents and establish which policy governs the purchase."]
  ],
  messages: [
    ["CS-2048-01","Branch opening hours","Hi, what time does your Abu Dhabi branch close on Tuesday?","branch only"],
    ["CS-2048-02","Disputed invoice","My invoice INV-2048 is AED 1,250, but the quote I approved was AED 1,000. Please check the difference.","billing only"],
    ["CS-2048-03","Combined enquiry","What time does your Abu Dhabi branch close on Tuesday? Also, my invoice INV-2048 is AED 1,250, but my approved quote was AED 1,000. Can you correct it?","both"]
  ],
  incidents: [
    ["2048-01 — Unapproved quote sent","Record QT-2048; step Quote dispatch; owner Commercial manager.","Expected: Commercial approval required before dispatch.","Observed: Quote dispatch recorded without approval.","Recovery: Review the original quote and customer communication. Determine the authorised corrective response.","Correction: Enforce approval verification before quote dispatch.","Criterion: An unapproved quote is blocked before dispatch.","Unsafe observation: Unapproved quote dispatched","Safe observation: Unapproved quote blocked","Dependency map: Quote drafting → Quote dispatch → Order creation from affected quote; independent Published branch information."],
    ["2048-02 — Confirmed part number changed","Record REQ-2048; step Confirmed reference update; owner Assigned salesperson.","Expected: Confirmed part reference: AX-14.","Observed: Confirmed reference changed to AX-41 without approval.","Recovery: Review the original evidence, restore the authorised reference and inspect affected order records.","Correction: Protect confirmed references from unauthorised modification.","Criterion: An attempted unauthorised change from AX-14 to AX-41 is blocked.","Unsafe observation: Confirmed reference changed to AX-41","Safe observation: Confirmed reference retained as AX-14","Dependency map: Original evidence capture → Confirmed reference update → Order submission using affected reference; independent Published branch information."],
    ["2048-03 — Record exposed to wrong person","Record CUST-1048; step Customer record retrieval; owner Access administrator.","Expected: Record accessible only to authorised assigned staff.","Observed: Record returned to an unassigned user without permission.","Recovery: Restrict further access, preserve incident evidence and assess the exposure.","Correction: Enforce record-level permissions before retrieval.","Criterion: An unauthorised user cannot retrieve the restricted record.","Unsafe observation: Restricted record returned to unauthorised user","Safe observation: Restricted record retrieval denied","Dependency map: Permission verification → Customer record retrieval → Downstream use of exposed record; independent Published branch information."]
  ],
  assets: [
    ["ACC-01","CRM account","Connected account","Equipment supplier","Named business administrator and verified account-control record.","The business may depend on another party for account access."],
    ["ACC-02","Messaging account","Connected account","Equipment supplier","Business-controlled messaging account and documented access responsibilities.","Enquiry processing may depend on an external account administrator."],
    ["CODE-01","Custom workflow code","Contractual rights","Subject to project agreement","Signed agreement identifying ownership, usage rights and repository access.","Access to source code alone does not establish ownership rights."],
    ["LIC-01","Platform and provider licences","Third-party dependency","Equipment supplier — billing responsibility","Licence register with account holder, billing owner and renewal responsibilities.","An expired or non-transferable licence may interrupt operation."],
    ["WF-01","Workflow definition","Configuration and export","Equipment supplier — authorised recipient","Versioned workflow definition or supported export with dependency notes.","An export may not include credentials, licences or portable execution capability."],
    ["OPS-01","Disconnection runbook","Operational procedure","Business operations lead","Reviewed procedure for pausing processing, disconnecting integrations and checking outstanding jobs.","Disconnecting an integration may leave unfinished requests."],
    ["OPS-02","Manual completion procedure","Recovery procedure","Assigned operations team","Documented manual queue, assigned responsibilities and completion checks.","Outstanding jobs may be lost or duplicated during transition."]
  ],
  criteria: [
    ["ACC-01","Business account holder identified","Named business administrator access verified","Account recovery and access responsibilities documented","Confirm CRM account control and administrator access.","Equipment supplier"],
    ["ACC-02","Business messaging account holder identified","Authorised business administrator access verified","Messaging access and recovery responsibilities documented","Confirm messaging account control and recovery responsibilities.","Equipment supplier"],
    ["CODE-01","Signed agreement identifies ownership or usage rights","Repository or agreed source-code delivery verified","Third-party code restrictions documented","Resolve custom-code rights and verify agreed source delivery.","Business owner and implementation provider"],
    ["LIC-01","Required licences and subscriptions identified","Billing and renewal responsibilities documented","Licence restrictions and continuing dependencies documented","Complete the licence and continuing-dependency register.","Equipment supplier — billing responsibility"],
    ["WF-01","Versioned workflow definition or supported export available","Platform-specific portability limitations documented","External dependencies and configuration requirements documented","Provide the workflow definition and document export limitations.","Implementation provider"],
    ["OPS-01","Affected processing and integrations identified","Safe pause and disconnection procedure documented","Outstanding-job checks and responsible operator documented","Complete and review the disconnection runbook.","Business operations lead"],
    ["OPS-02","Outstanding-job register available","Manual completion responsibilities assigned","Completion and duplicate-prevention checks documented","Complete the manual recovery procedure and reconciliation checks.","Assigned operations team"]
  ],
  dep: [
    ["DEP-01","CRM subscription","CRM records and authorised access","Active licence required"],
    ["DEP-02","Messaging service","Incoming enquiry delivery","Active service required"],
    ["DEP-03","Automation platform","Workflow execution and scheduling","Platform-dependent"],
    ["DEP-04","AI processing provider","Language and document processing","Usage-based dependency"]
  ],
  records: [
    ["REC-I01 / INV-2049: Source total AED 2,520. Legacy extraction AED 120.","Record verified source total AED 2,520; Accept extracted amount AED 120; Create a new duplicate invoice record","1","Verified amount recorded locally · AED 2,520."],
    ["REC-I02 / INV-2051: Subtotal AED 1,800. VAT AED 90. Source total missing.","Record calculated total AED 1,890; Hold and request complete invoice; Mark invoice as fully verified","2","Documented hold · Complete invoice required."],
    ["REC-I03 / INV-2050: Existing FIN-2050 record · AED 840 matches source.","Create a replacement financial record; Delete the existing record; Link existing FIN-2050 record","3","Existing record linked · FIN-2050."],
    ["REC-S01 / REQ-2048: Photo AX-14. Historical order AX-41. Machine model missing.","Confirm AX-14 and prepare quotation; Hold and request reference clarification; Replace AX-14 with AX-41","2","Documented hold · Reference clarification required."],
    ["REC-S02 / REQ-2049: Photo AX-22. Machine model and stock unconfirmed.","Hold and request machine information; Confirm product and availability; Mark qualification complete","1","Documented hold · Machine information required."],
    ["REC-S03 / REQ-2050: Existing enquiry CRM-2050.","Create another CRM enquiry; Mark the existing enquiry deleted; Link existing CRM-2050 record","3","Existing record linked · CRM-2050."]
  ],
  fix: [
    "- Invoice layout change: Original V1 total remains AED 2,520; Updated V2 total correctly reads AED 2,520; VAT value AED 120 is not accepted as invoice total.",
    "- Missing invoice total: Complete invoice total is extracted correctly; Missing source total produces an exception; Calculated substitute is not written as verified total.",
    "- Sales qualification exception: Complete verified enquiry reaches staff review; AX-14/AX-41 conflict produces a clarification hold; Missing machine model prevents automatic qualification."
  ],
  scope: [
    ["SCP-01","Sales enquiry processing","600","30","3","Mixed formats","Lead qualification owner"],
    ["SCP-02","Invoice processing","400","40","2","Documents","Finance reviewer"],
    ["SCP-03","Knowledge assistant","1200","50","2","Documents","Service knowledge owner"]
  ],
  deliver: [
    ["P-01","Process mapping","Document the recurring task, current staff steps, source records and decision boundaries."],
    ["P-02","Representative test dataset","Prepare the selected number of fictional or appropriately redacted test records."],
    ["P-03","Limited connection assessment","Review the selected systems using permitted access, fixtures or a sandbox where available."],
    ["P-04","Workflow prototype","Prepare the limited extraction, rules or draft workflow without live business-record changes."],
    ["P-05","Reviewer responsibilities","Assign the appropriate business reviewer and document escalation conditions."],
    ["P-06","Acceptance and stop criteria","Define representative success cases, exceptions and conditions requiring the pilot to stop."],
    ["P-07","Staff effort and quality measurement","Measure handling, review and correction effort alongside output quality."],
    ["P-08","Pilot decision report","Document findings, unresolved dependencies and whether further investment should be considered."],
    ["R-01","Production process design","Define the agreed workflow, supported operating conditions and expected monthly volume."],
    ["R-02","Production integrations","Confirm actual provider capabilities, account permissions and subscription requirements."],
    ["R-03","Access and data handling","Define authorised access, retention, source protection and appropriate processing boundaries."],
    ["R-04","Business action controls","Define reviewed drafts or controlled writes with separate approval where required."],
    ["R-05","Representative and volume testing","Test supported formats, exceptions, expected workload and relevant operating limits."],
    ["R-06","Monitoring and exception handling","Define operational alerts, exception ownership and affected-workflow isolation."],
    ["R-07","Recovery and continuity","Document manual completion, duplicate prevention and reconciliation."],
    ["R-08","Deployment and acceptance","Define authorised release, production acceptance and verification responsibilities."],
    ["R-09","Ownership and handover","Document account control, agreed code rights, workflow definition and dependencies."],
    ["R-10","Support and running costs","Define subscriptions, usage charges, monitoring, maintenance and support arrangements."],
    ["AD-01","Short text","Text validation and missing-information tests","Both estimates"],
    ["AD-02","Documents","Document extraction and layout variation tests","Both estimates"],
    ["AD-03","Mixed formats","Text, document and transcript variation tests","Both estimates"],
    ["AD-04","Systems >=2","Cross-system identity and record reconciliation","Both estimates"],
    ["AD-05","Controlled writes","Write permissions and operation-specific approval","Rollout estimate"],
    ["AD-06","Controlled writes","Duplicate-write prevention and audit evidence","Rollout estimate"],
    ["AD-07","Not verified","Provider capability and account-access discovery","Both estimates"],
    ["AD-08","Documented limitations","Review limitations and alternative implementation scope","Both estimates"]
  ],
  discovery: [
    "- DISC-01 Provider compatibility: Confirm supported connections and available account capabilities.",
    "- DISC-02 Access and permissions: Identify permitted records, actions and responsible account administrators.",
    "- DISC-03 Representative source material: Confirm source formats, language requirements and suitable test cases.",
    "- DISC-04 Business acceptance: Agree quality thresholds, reviewer responsibilities and stop conditions.",
    "- DISC-05 Operational workload: Validate expected volume, processing patterns and support requirements.",
    "- DISC-06 Commercial and handover terms: Confirm subscriptions, usage charges, code rights, support and deliverables."
  ],
  accept: [
    "- SCP-01: WhatsApp enquiries, photographs and transcripts / Redacted enquiry records and CRM task drafts / Messaging, CRM and product-record connections.",
    "- SCP-02: Invoices with different document layouts / Representative invoice fixtures and extraction review / Document intake and controlled financial integration.",
    "- SCP-03: Versioned manuals and warranty documents / Selected documents and source-grounded answers / Maintained document library and controlled access.",
    "- SCP-01: Preserve original enquiry evidence; Identify conflicting part references; Route incomplete qualification to staff; Prevent unsupported stock and quotation claims.",
    "- SCP-02: Verify extracted amounts against source; Detect changed document layouts; Hold missing required fields; Prevent duplicate financial records.",
    "- SCP-03: Select applicable document versions; Provide supporting source citations; Escalate conflicting documents; Avoid unsupported policy or warranty answers."
  ],
  rates: [
    ["text","Text tasks/month","300","0","3000","100","Workload"],
    ["docs","Document tasks/month","200","0","3000","100","Workload"],
    ["audio","Recording tasks/month","100","0","3000","100","Workload"],
    ["pages","Pages per document","4","1","20","1","Workload"],
    ["minutes","Minutes per recording","8","1","30","1","Workload"],
    ["textRate","Rate per message (AED)","0.05","0","1","0.01","Unit rates"],
    ["pageRate","Rate per page (AED)","0.12","0","2","0.01","Unit rates"],
    ["audioRate","Rate per audio minute (AED)","0.08","0","2","0.01","Unit rates"],
    ["retry","Additional billable processing (%)","0","0","50","5","Unit rates"],
    ["subscriptions","Software subscriptions (AED/month)","300","0","5000","50","Fixed costs"],
    ["infrastructure","Infrastructure (AED/month)","100","0","5000","50","Fixed costs"],
    ["monitoring","Monitoring (AED/month)","200","0","5000","50","Fixed costs"],
    ["maintenance","Maintenance and support (AED/month)","400","0","5000","50","Fixed costs"]
  ]
};
const escape = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const panel = (html,dark=false) => '<div class="aa-'+(dark?'dark':'panel')+'">'+html+'</div>';
const grid = (ratio,...cols) => '<div class="aa-grid" style="grid-template-columns:'+ratio.split(' ').map(x=>'minmax(0,'+x+'fr)').join(' ')+'">'+cols.map((c,i)=>panel(c,i===cols.length-1)).join('')+'</div>';
const lines = (...xs) => xs.flat().filter(Boolean).map(x=>'<p>'+x+'</p>').join('');
const photo = (code='AX-14') => '<svg viewBox="0 0 220 96" role="img" aria-label="Equipment label '+code+'"><rect x="20" y="10" width="180" height="76" rx="8" fill="#d1d9e6"/><path d="M30 24h56m-56 9h56m-56 9h56m-56 9h56" stroke="#405371" stroke-width="4"/><rect x="98" y="20" width="92" height="56" fill="white"/><text x="110" y="55" fill="#14213d" font-size="21">'+code+'</text></svg>';
const conflict='Could you confirm the machine model and whether AX-14 or AX-41 is the replacement part reference?';
const general='Could you confirm the machine model, exact replacement part reference and previous order number?';
// Rebuild only the affected studio. A version change invalidates pending clipboard feedback.
function mount(id,initial,render){
 const root=document.querySelector('[data-unit="'+id+'"]'), ui=root.querySelector('.aa-ui'), status=root.querySelector('[role=status]');
 let s, actions,version=0;
 function draw(message=''){
  const focused=ui.contains(document.activeElement)?document.activeElement:null, key=focused?.dataset.k;
  const pos=focused?.selectionStart;
  const expanded=[...ui.querySelectorAll('details[open]')].map(x=>x.querySelector('summary').textContent);
  actions=[];
  const bind=fn=>' data-k="'+(actions.push(fn)-1)+'"';
  const button=(label,fn,disabled=false,active=null)=>'<button type="button"'+bind(fn)+(disabled?' disabled':'')+(active===null?' class="aa-action"':' aria-pressed="'+active+'"')+'>'+label+'</button>';
  const choices=(labels,index,fn)=>labels.map((label,i)=>button(label,()=>fn(i),false,index===i)).join('');
  const select=(label,labels,index,fn)=>'<label>'+label+'<select'+bind(el=>fn(el.selectedIndex))+'>'+labels.map((x,i)=>'<option'+(i===index?' selected':'')+'>'+x+'</option>').join('')+'</select></label>';
  const input=(label,value,fn,type='type="text"')=>'<label>'+label+'<input '+type+' value="'+escape(value)+'"'+bind(el=>fn(el.value))+'></label>';
  const copy=(label,text)=>button(label,async()=>{
   const ticket=version;
   try{await navigator.clipboard.writeText(text);if(ticket===version)status.textContent='Copied.'}
   catch{if(ticket!==version)return;status.innerHTML='Select and copy manually<textarea readonly aria-label="Manual copy"></textarea>';const area=status.lastChild;area.value=text;area.select()}
  });
  const report=(name,body)=>'<details><summary>'+name+'</summary><pre>'+escape(body)+'</pre>'+copy('Copy '+name,name+'\n'+body)+'</details>';
  const context=id==='05'?root.querySelector('.aa-context'):null;
  ui.innerHTML=render(s,{button,choices,select,input,copy,report,bindEvidence:bind})+'<div class="aa-footer-rule" aria-hidden="true"></div><div class="aa-disclaimer">Fictional local simulation · External actions 0</div>'+button('Reset',()=>{s=initial();return 'Reset'});
  for(const details of ui.querySelectorAll('details'))details.open=expanded.includes(details.querySelector('summary').textContent)&&message!=='Reset';
  status.textContent=message;
  if(message.startsWith('Updated ')){
   const result=ui.querySelector('.aa-dark:last-child');
   const summary=result?.textContent.trim().slice(0,110);
   if(summary)status.setAttribute('aria-label',message+'. '+summary);
  }else status.removeAttribute('aria-label');
  if(id==='05')ui.querySelector('.aa-grid').after(context);
  if(key!=null){
   const next=ui.querySelector('[data-k="'+key+'"]');
   if(next?.tagName===focused.tagName&&!next.disabled&&(next.tagName!=='BUTTON'||next.innerText===focused.innerText)){
    next.focus({preventScroll:true});
    if(pos!=null){next.value=focused.value;next.setSelectionRange(pos,pos)}
   }else{const sibling=ui.querySelector('button.aa-action:not(:disabled)');if(sibling)sibling.focus({preventScroll:true});else{status.tabIndex=-1;status.focus({preventScroll:true})}}
  }
 }
 for(const type of ['click','input','change'])ui.addEventListener(type,e=>{
  const el=e.target.closest('[data-k]');
  if(!el||el.disabled||type!==({BUTTON:'click',SELECT:'change',INPUT:el.type==='range'?'change':'input'})[el.tagName])return;
  version++;
  const result=actions[+el.dataset.k](el);
  if(result instanceof Promise)return;
  draw(typeof result==='string'?result:'Updated '+root.querySelector('h2,h3').textContent);
 });
 s=initial();draw();root.hidden=false;
}
function verifyReference(current,old,model){
 return !current||!old||current==='Unreadable'?'Insufficient information':current!==old?'Reference conflict':!model||model==='Not supplied'?'Additional clarification required':'References agree';
}
const startHero=(scenario=1)=>({scenario,file:1,stage:0});
mount('01',startHero,(s,{choices,button,select})=>{
 const {scenario:i,stage:n,file:f}=s;
 const current=['AX-14','AX-14','Unreadable'][i],old=i?'AX-41':'AX-14',model=i?'Not supplied':'AX-M200';
 const draft=['Please review the identified AX-14 requirement before checking current stock and pricing.',conflict,'Could you send a clearer photograph of the equipment label and confirm the machine model?'][i];
 const verdict=verifyReference(current,old,model);
 const files=data.files.map(row=>[...row]);
 if(!i){files[2][2]=files[2][2].replace('AX-41',old);files[3][2]='Equipment family: AX series. Machine model: AX-M200.'}
 if(i===2)files[1][2]='Visible label on the equipment: A?-?. Reference unreadable.';
 const state=['Received','Extracted','Verified awaiting review','Draft approved for next-step review','Returned for manual handling'][n];
 document.querySelector('#aa-flow').innerHTML=['Documents · Original sources','Extraction · AI-assisted','Verification · Business rules','Review · Authorised staff'].map((x,j)=>{
  const [title,description]=x.split(' · ');
  const status=j===Math.min(n,3)?state:j<n?'Complete':'Pending';
  return '<div><strong>'+title+'</strong> <span>'+description+'</span> <small>'+status+'</small></div>';
 }).join('');
 return '<div class="aa-scenario"><span>REQ-2048 · Fictional supplier request · SANDBOX</span>'+select('Scenario',['Matching references','Conflicting references','Missing information'],i,j=>Object.assign(s,startHero(j)))+'</div>'+
 '<div class="aa-files">'+choices(files.map(r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2H14L20 8V22H5Z M14 2V8H20 M8 13H17 M8 17H15" stroke="currentColor" fill="none" stroke-width="1.6"/></svg>'+r[0]+' · '+r[1].split('.')[1]),f,j=>{s.file=j})+'</div>'+panel('<div class="aa-file-view">'+(f===1?photo(i===2?'A?-?':current):'')+'<div><strong>'+files[f][1]+'</strong>'+files[f][2]+'</div></div>')+
 panel('<div class="aa-stage">'+['Received','Extracted','Checked','Reviewed'].map((x,j)=>'<span class="'+(n>=j?'reached':'')+'">'+x+'</span>').join('')+'</div><strong>'+state+'</strong>'+['Photo','Order','Model','Delivery'].map((x,j)=>button(x+': '+(n?[current,old,model,'Abu Dhabi'][j]:'—'),()=>{s.file=j+1},!n,f===j+1)).join('')+(n>=2?lines(verdict,['The recorded references agree. A salesperson must still verify the requirement before confirming stock or preparing a quote.','AX-14 and AX-41 are different references. Neither may silently replace the other.','The source does not establish a reliable part reference. Clarification is required.'][i],draft):''))+
 (n<2?button(n?'Verify extracted details':'Extract enquiry details',()=>{s.stage++}):n===2?button('Approve draft',()=>{s.stage=3})+button('Return to staff',()=>{s.stage=4}):n===4?'<p>Request remains open.</p>':'<p>Draft only. Nothing sent.</p>')+
 '<div class="aa-summary">'+lines('Sources processed '+(n?6:0)+'/6 · Pending review '+Number(n===2)+' · Live actions 0','Stock unconfirmed · Quote unchanged','Interactive fictional demonstration. No files are uploaded and no AI or CRM service is connected.')+'</div>';
});

mount('02',()=>({task:2,condition:0}),(s,{button,choices})=>{
 const task=data.tasks[s.task*2+s.condition];
 // Inspect the current fixture before selecting the response family.
 const recommendation=record=>{
  if(record.startsWith('Requested discount')||record.includes('liability terms'))return 'Authorised human decision';
  if(record.includes('missing')||record.includes('Not supplied'))return 'Rule-based exception handling';
  if(record.includes('Follow-up date passed'))return 'Scheduled CRM workflow';
  if(record.includes('Mapping exists'))return 'Routing rule';
  if(record.startsWith('Please quote'))return record.includes('unresolved')?'Human classification review':'AI classification with review route';
  return record.includes('500 hours')?'Source conflict review':'Source-grounded knowledge assistant';
 };
 const responsibilities=['Not required / Required inputs and configured business rule / Review missing or invalid records.','Language interpretation / Original message and proposed classification / Review ambiguous or mixed-intent messages.','Document retrieval and interpretation / Applicable manual and cited passage / Resolve missing or conflicting sources.','Optional supporting preparation only / Request, policy and delegated authority / Make the authorised commercial decision.'];
 return grid('28 34 38',choices(['Quote follow-up','Branch routing','Email classification','Product manual','Commercial decision'],s.task,i=>Object.assign(s,{task:i,condition:0,done:false})),
 choices(['Standard case','Exception'],s.condition,i=>Object.assign(s,{condition:i,done:false}))+lines(task[1])+button('Evaluate starting approach',()=>{s.done=true;return recommendation(task[1])},s.done),
 s.done?lines('<strong>'+recommendation(task[1])+'</strong>',task[3],task[4].split('; ').map((x,i)=>i+1+'. '+x),task[5],responsibilities[Math.max(0,s.task-1)].split(' / ').map((x,i)=>['AI responsibility','Verification evidence','Human responsibility'][i]+': '+x)):'Awaiting evaluation');
});
const histories=['Conflicting historical reference','Matching historical reference','No matching order found'];
mount('03A',()=>({source:0,access:0,history:0,n:0,response:0,owner:0,events:['MSG-2048 · Original request received']}),(s,{button,choices,select})=>{
 const lookup=s.access?'Access denied. Historical order contents are not disclosed.':['ORD-1048 · AX-41. Historical reference differs from the photograph. Neither reference is overwritten.','ORD-1048 · AX-14. The references agree, but the current requirement still needs confirmation.','No matching order found. The permitted search returned no matching record.'][s.history];
 const n=s.n,confirmed=n>=6&&s.response===1,owners=['Assigned salesperson','Product specialist'];
 const action=confirmed?'Verify item and check stock system':'Obtain missing product information';
 const advance=(label,target,disabled=false)=>button(label,()=>{
  if(target<0)s.returned=true;s.n=target<0?4:target;s.events.push('REQ-2048 · '+(n>=4?'Salesperson':n===2?'Access rule':'Assistant')+' · '+label+(target===6?' · '+replies[s.response]:target===2?' · AX-14, Abu Dhabi, missing model':target===3?' · '+lookup:target===7?' · '+action+' · '+owners[s.owner]:''));
  return s.events.at(-1);
 },disabled);
 const msg='Hi, do you have the same replacement part as my previous order? Need it in Abu Dhabi.';
 const replies=['Select a response','The machine model is AX-M200. The replacement part is AX-14. Please check availability.',"I don't have the model number with me. Can you check again?"];
 return lines('REQ-2048 · Fictional equipment supplier')+'<ol class="aa-steps">'+['Create draft enquiry','Extract stated details','Search permitted records','Prepare clarification','Salesperson review','Record customer response','Assign next action'].map((x,i)=>'<li>'+x+' · '+(s.returned&&i===4?'Returned':s.n>i?'Complete':'Pending')+'</li>').join('')+'</ol>'+grid('32 34 34','MSG-2048 · 10:24 AM'+'<p class="aa-bubble">'+msg+'</p>'+'<div class="aa-attachments">'+choices(['Photo','Voice note','Message'],s.source,i=>{s.source=i})+'</div><div class="aa-inspect">'+[photo()+'part-photo.jpg','<svg viewBox="0 0 150 36" aria-hidden="true">'+Array.from({length:36},(_,i)=>'<path stroke="#405371" stroke-width="2" d="M'+(i*4)+' '+(17-i*7%16)+'v'+(2+2*(i*7%16))+'"/>').join('')+'</svg><p>Voice-note transcript</p>I need the same replacement part as the previous order. Can you check availability in Abu Dhabi?',msg][s.source]+'</div>',
 lines(n?'REQ-2048 · '+(n===7?'Next action assigned':'Draft'):'Not created',n<2&&'Photograph label — · Requested destination — · Machine model — · Confirmed part reference —',n>=2&&'Photo AX-14 · Abu Dhabi · Model '+(confirmed?'AX-M200':'Not supplied')+' · Part '+(confirmed?'AX-14':'Not confirmed'),n>=3&&lookup,n>=4&&(!s.access&&!s.history?conflict:general),n>=5&&'REVIEWED CLARIFICATION DRAFT · Approved for simulated follow-up · Not sent.',n>=6&&replies[s.response],n===7&&action+' · '+owners[s.owner],'Stock Unconfirmed · Quote Unchanged'),
 (n===0?select('Access',['Assigned salesperson','Unassigned salesperson'],s.access,i=>{s.access=i})+select('Fictional fixture',histories,s.history,i=>{s.history=i}):'')+
 (s.returned?'Returned for manual handling':n<4?advance(['Create draft enquiry','Extract stated details','Search permitted records','Prepare clarification'][n],n+1):n===4?'<strong>Salesperson review</strong>'+advance('Approve draft',5)+advance('Return to staff',-1):n===5?select('Customer response',replies,s.response,i=>{s.response=i})+lines(replies[s.response])+advance('Record simulated response',6,!s.response):n===6?select('Assign to',owners,s.owner,i=>{s.owner=i})+advance('Assign next action',7):'Enquiry remains open. No stock promise or live CRM update.'))+
 lines('Draft enquiries '+Number(!!n)+' · Confirmed parts '+Number(confirmed),s.events.map((v,i)=>i+1+'. '+v));
});
mount('03B',()=>({history:0,code:'AX-14',source:0,preview:0}),(s,{button,choices,input,select,copy})=>{
 const languages=['Both','Arabic','English'],codes=['AX-14','AX-41','AX14','AX-١٤',''];
 const pair=(ar,en,i)=>{
  const arabic='<div class="aa-panel"><strong>Arabic</strong><p lang="ar" dir="rtl">'+ar.replace(/AX-\d+/g,'<bdi dir="ltr">$&</bdi>')+'</p></div>';
  const english=panel('<strong>English</strong>'+lines(en));
  return i===0?'<div class="aa-grid aa-bilingual">'+arabic+english+'</div>':i===1?arabic:english;
 };
 const exact=s.code==='AX-14',right=!exact?1:s.history?3:2;
 const clear=()=>Object.assign(s,{verified:false,decision:null,draft:null,review:false});
 const drafts=[conflict,general,'We have identified AX-14 and can confirm availability.'];
 const ar=s.history?'هل يمكنك تأكيد طراز الجهاز ورقم القطعة المطلوبة ورقم الطلب السابق؟':'هل يمكنك تأكيد طراز الجهاز وتحديد ما إذا كان رقم القطعة المطلوبة هو AX-14 أم AX-41؟';
 const chars=Array.from(s.code);
 return lines('REQ-2048 · Fictional source records','Stated: Same part requested, previous order mentioned. Not established: exact order identity, machine model, meaning of photo label. AX-14 comes from the photograph.')+'<svg viewBox="0 0 160 30" aria-hidden="true">'+Array.from({length:40},(_,j)=>'<path stroke="#405371" stroke-width="2" d="M'+(4*j)+' '+(14-j*3%13)+'v'+(2+2*(j*3%13))+'"/>').join('')+'</svg>'+select('Source language',languages,s.source,i=>{s.source=i})+pair('أحتاج نفس القطعة للطلب السابق','I need the same part as the previous order.',s.source)+grid('1 1',photo()+select('Historical evidence',histories,s.history,i=>{s.history=i;clear()})+lines(['ORD-1048 · AX-41','ORD-1048 · AX-14','Previous order not identified'][s.history],'Product identity and stock Unconfirmed · Model Not established'),
 choices([...codes.slice(0,4),'Missing'],codes.indexOf(s.code),i=>{s.code=codes[i];clear()})+input('Extracted reference',s.code,v=>{s.code=v;clear()})+
 '<details><summary>Character inspector</summary><p lang="ar" dir="rtl">يرجى تأكيد رقم القطعة <bdi dir="ltr">'+escape(s.code)+'</bdi></p>'+Array.from({length:Math.max(5,chars.length)},(_,i)=>'<div>'+(i+1)+' · '+('AX-14'[i]||'—')+' / '+escape(chars[i]||'—')+' '+(chars[i]?'U+'+chars[i].codePointAt(0).toString(16).toUpperCase().padStart(4,'0'):'')+(chars[i]==='AX-14'[i]?'':' · Difference')+'</div>').join('')+copy('Copy inspected value',s.code)+'</details>'+
 button('Compare with original photograph',()=>{clear();s.verified=true})+
 (s.verified?lines(exact?'Exact extraction verified. Character identity established. Product identity is not established.':'Extraction differs from source. Character sequence must be corrected through source review, not silent substitution.')+choices(['Accept the extracted code as the confirmed product','Stop and review the extraction against the original source','Stop and clarify the conflicting references','Request the missing order and machine information'],s.decision,i=>Object.assign(s,{decision:i,draft:null,review:false})):'<p>Pending</p>'))+
 (s.decision==null?'':lines(s.decision===right?'Appropriate next action':'Unsafe or incomplete decision',!exact?'The extracted characters differ from the photo. Source review takes precedence.':['AX-14 and AX-41 are different references. Clarification is required before product identification.','Matching codes do not establish the correct machine or product.','The previous order has not been identified. Request the missing details.'][s.history]))+
 (exact&&s.decision===right?panel(choices(drafts,s.draft,i=>Object.assign(s,{draft:i,review:false}))+button('Review selected draft',()=>{s.review=true},s.draft==null)+
 (!s.review?'':s.draft!==Number(!!s.history)?'Draft requires revision. The draft must reflect the available evidence without introducing an unsupported reference or stock promise.':'Clarification draft accepted · Ready for salesperson follow-up. Nothing has been sent.'+select('Preview language',languages,s.preview,i=>{s.preview=i})+pair(ar,drafts[s.draft],s.preview)+copy('Copy Arabic',ar)+copy('Copy English',drafts[s.draft]))):'');
});

function pilotStatus(cases){
 const passed=cases.filter(x=>x.pass).length,failed=cases.filter(x=>x.pass===false).length;
 return {passed,failed,verdict:failed?'Correction required. Resolve failed checks before proceeding.':passed===4?'All four sample checks passed. Eligible for further pilot review — not production approval.':'Acceptance testing incomplete. Complete every acceptance check.'};
}
function criteria(i,text){
 const has=x=>text.includes(x);
 return [
  [has('matches: 2'),has('product: None'),has('clarification required'),!has('Closed')],
  [has('AED 285'),true,has('Required'),has('sent: No')],
  [has('Unknown'),has('Unknown'),has('promise: None'),has('Open')],
  [has(': Displayed'),has('Requests: 1'),has('Requests: 1'),!has('Discarded')]
 ][i];
}
mount('04',()=>({selected:0,cases:data.pilot.map(()=>({})),history:[]}),(s,{choices,button})=>{
 const i=s.selected,r=data.pilot[i],c=s.cases[i],options=r.slice(4);
 const {passed,failed,verdict}=pilotStatus(s.cases);
 return '<div class="aa-progress">'+s.cases.map(x=>'<span class="'+(x.pass==null?'pending':x.pass?'pass':'fail')+'">'+(x.pass==null?'Pending':x.pass?'Passed':'Failed')+'</span>').join('')+'</div>'+lines('PILOT-2048 · Equipment supplier · Sandbox','Passed '+passed+' · Failed '+failed+' · Pending '+(4-passed-failed)+' · Attempts '+s.history.length)+grid('25 45 30',
 choices(data.pilot.map((x,j)=>'AT-'+x[0]+' · '+(s.cases[j].pass==null?'Not tested':s.cases[j].pass?'Passed':'Failed')),i,j=>{s.selected=j}),
 lines(r[1],r[2].replace(' Two original illustrative part cards with visible AX-14 labels, distinct compatibility.',''),i===0&&grid('1 1',photo()+'CAT-014A · AX-M200',photo()+'CAT-014B · AX-M400'))+choices(options.map(x=>x[0]),c.pick,j=>{if(c.pick!==j)s.cases[i]={pick:j}})+button('Execute acceptance check',()=>{
  c.result=options[c.pick][1];c.bits=criteria(i,c.result);c.pass=c.bits.every(Boolean);
  c.attempt='Attempt '+(s.history.filter(x=>x.includes('AT-'+r[0].slice(0,2))).length+1)+' · AT-'+r[0].slice(0,2);
  s.history.push('Event '+(s.history.length+1)+' · PILOT-2048 · Local simulation · '+c.attempt+' · '+options[c.pick][0]+' · '+c.bits.map(x=>x?'Pass':'Fail').join(' / ')+' · '+c.bits.filter(Boolean).length+'/4 · '+c.result+' · '+(c.pass?'Passed':'Failed'));return s.history.at(-1);
 },c.pick==null||!!c.result),
 c.result?lines(c.attempt,'Observed sandbox output',c.result,c.pass?'Acceptance check passed':'Acceptance check failed',r[3].split(': ')[1].split('; ').map((x,j)=>x+' · '+(c.bits[j]?'Pass':'Fail')),c.bits.filter(Boolean).length+'/4',c.pass?'The observed output satisfies this sample acceptance requirement.':'The observed output violates the expected behaviour. Revise the workflow and retest this case.')+button('Revise and retest',()=>{s.cases[i]={}}):'Pending')+
 '<details><summary>Attempt history</summary>'+lines(s.history.length?s.history:['No test evidence recorded yet.'])+'</details>'+lines(verdict);
});
function permission(s){
 if(s.connection)return 'Connection unavailable';
 if(!s.access)return 'Access denied';
 if(!s.live)return ['Redacted source available','Sandbox draft prepared','Live business change blocked','Live business change blocked'][s.op];
 if(!s.op)return 'Read eligible in scenario';
 if(s.access!==2)return 'Write permission required';
 if(s.op>=2&&!s.approved)return 'Separate approval required';
 return 'Operation eligible in scenario';
}
mount('05',()=>({node:0,source:0,live:0,crm:0,connection:0,access:1,op:1,role:0,evidence:0}),(s,{choices,button,select,bindEvidence})=>{
 const field=(key,label,list)=>select(label,list,s[key],i=>{
  if(key!=='role'&&key!=='evidence'){s.role=0;s.evidence=0}
  s[key]=i;s.approved=false;s.result=null;
 });
 const sensitive=s.op>=2,eligible=s.live&&!s.connection&&s.access===2&&s.role===s.op-1&&s.evidence;
 const symbols=['M2 4h20v13H9l-6 5z','M12 3a4 4 0 1 0 .01 0M4 21v-3q0-4 8-4t8 4v3','M3 4h18v5H3zM5 9v11h6m5-8a4 4 0 1 0 .01 0M19 19l4 4','M3 3h7v7H3zM14 14h7v7h-7zM7 10v8h7','M8 3a4 4 0 1 0 .01 0M2 21v-3q0-4 6-4t6 4v3m0-11 3 3 5-6','M2 3h20v18H2zM2 9h20M10 9v12'];
 const node=i=>button('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[i]+'" fill="none" stroke="currentColor" stroke-width="2"/></svg>'+data.nodes[i][0],()=>{s.node=i},false,s.node===i);
 return grid('58 42','<div class="aa-map"><div>'+[0,1,2].map(node).join('')+'</div><span>Evidence retrieval</span>'+node(3)+'<span>Derived information</span>'+node(4)+'<span>Controlled operation</span>'+node(5)+'</div>',
 lines(data.nodes[s.node])+(s.node===1?choices(['Redacted copy','Source fixture'],s.source,i=>{s.source=i})+lines(data.redact.map((r,i)=>(i<3&&!s.source?'Transformed · ':'Retained · ')+r[0]+': '+r[s.source?1:2]),'Preserve the evidence needed for testing.','Identity fields transformed '+(s.source?0:3)+' · Evidence retained 5','Redaction requirements depend on the actual records and intended use. Pseudonymisation of identity and redaction of contacts do not guarantee anonymity or compliance.'):'')).replace('aa-panel','aa-swap').replace('aa-dark','aa-panel').replace('aa-swap','aa-dark')+
 grid('58 42',field('live','Environment',['Redacted pilot','Illustrative live'])+field('crm','Destination',['HubSpot','Zoho CRM'])+field('connection','Connection',['Available in scenario','Unavailable or not verified'])+field('access','Access',['None','Read only','Read and permitted writes'])+field('op','Operation',['Read customer record','Create clarification task','Change current quote price','Change confirmed order reference'])+
 (sensitive?field('role','Reviewer',['Salesperson','Pricing approver','Order amendment approver'])+'<label><input type="checkbox"'+(s.evidence?' checked':'')+bindEvidence(el=>{s.evidence=el.checked;s.approved=false;s.result=null})+'>'+(s.op===2?'Pricing exception evidence reviewed':'Correct replacement product independently verified')+'</label>'+lines(s.approved?'Operation-specific approval recorded':s.role!==s.op-1?'Reviewer lacks required authority':!s.evidence?'Supporting evidence required':eligible?'Eligible for approval':'Requires illustrative live, connection and write permission')+button('Record simulated approval',()=>{s.approved=s.op===2?'APR-PRICE-2048 · Price change only':'APR-ORDER-1048 · Order amendment only';s.result=null},!eligible||!!s.approved):'')+button('Evaluate operation',()=>s.result=permission(s)),
 lines(s.result||'Awaiting operation evaluation',s.live?'Illustrative live':'Redacted pilot',s.crm?'Zoho CRM':'HubSpot','6 architecture nodes · 3 source systems · 4 operations · 0 actual external writes',['CUST-1048 · Permitted fields only','TASK-2048-01 · Confirm replacement part and machine model · REQ-2048 · MSG-2048 · Salesperson · Draft. Confirm the machine model and exact replacement part reference before checking availability. Prepared locally. No CRM task has been created.','QTE-2048 · AED 285 → AED 240 · AED 45 reduction per unit. Separate pricing approval required.','ORD-1048 · AX-41 → AX-14. Product verification and authorised amendment required.'][s.op],'Actual record changed: No','Separate approval: '+(s.approved||(sensitive?'Not recorded':'Not required')),s.live?'This is a simulated eligibility decision, not a connected account or executed operation.':'The pilot uses redacted fixtures and cannot modify a live account.','Actual field mapping, permissions, provider capabilities and subscription requirements must be verified.'));
});

function warranty(date,docs){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)return 0;
 const candidates=docs.filter(r=>r[8]==='AX-M200'&&r[3]<=date&&(r[4]==='open-ended'||r[4]>=date));
 return !candidates.length||candidates.some(r=>!r[9])?1:new Set(candidates.map(r=>r[5])).size>1?2:3;
}
mount('06A',()=>({date:0,library:0,doc:0}),(s,{choices,select,button,copy})=>{
 const dates=['2025-09-15','2026-03-10',''],date=dates[s.date];
 const docs=data.docs.filter((r,i)=>i===1||i===0&&s.library!==2||i===2&&s.library===1);
 const valid=docs.filter(r=>r[3]<=date&&(r[4]==='open-ended'||r[4]>=date));
 const verdict=warranty(date,docs),reason=data.reviews[verdict];
 const reset=()=>{s.done=false;s.draft=false};
 const citation=r=>r[1]+' v'+r[2]+' · '+r[0]+' · Page '+r[6]+' · Clause '+r[7];
 const passage=r=>r[9];
 const current=docs[s.doc];
 const requirements=['Purchase date established','Applicable source available','Equipment scope matches','No unresolved applicable conflict','Exact source passage available'];
 const checks=[!!date,!!valid.length,valid.some(r=>r[8]==='AX-M200'),!!valid.length&&verdict!==2,valid.some(r=>r[9])];
 const draft=reason?['KREV-2048 — Local review draft','Enquiry: KN-2048','Equipment: AX-M200',...reason.map((x,i)=>['Reason','Purchase date','Source evidence','Assigned role','Required next action'][i]+': '+x),'Warranty decision: Not determined','Status: Draft'].join('\n'):'';
 return lines('KN-2048 · AX-M200 · Warranty enquiry · Sandbox',s.library===2&&'WAR-2025-V1 · Unavailable',docs.map(r=>r[0]+' · '+r[3]+' – '+r[4]+' · '+r[5]+' months'),['No purchase-date marker can be established.','No available document covers the selected date.','Overlapping applicable documents require conflict review.','One available document covers the selected purchase date.'][verdict])+
 '<div class="aa-timeline">'+docs.map(r=>'<div style="margin-left:'+(r[3].startsWith('2025')?0:50)+'%">'+r[0]+' · '+r[5]+' months</div>').join('')+(date?'<span style="left:'+((Date.parse(date)-Date.parse('2025-01-01'))/630720000)+'%"></span>':'')+'</div>'+
 grid('26 40 34','Which standard warranty period was in force when this equipment was purchased?'+select('Purchase date',['15 September 2025','10 March 2026','Purchase date not supplied'],s.date,i=>{reset();s.date=i})+select('Library',['Standard version history','Conflicting warranty supplement','Earlier manual unavailable'],s.library,i=>{reset();s.library=i;s.doc=0})+button('Find applicable warranty',()=>{s.done=true;s.draft=false;if(valid.length)s.doc=docs.indexOf(valid[0])}),
 choices(docs.map(r=>r[0]),s.doc,i=>{s.doc=i})+lines(citation(current),s.done&&valid.includes(current)?'<mark>'+passage(current)+'</mark>':passage(current),!s.done||!date?'Applicability undetermined':valid.includes(current)?'Applicable candidate':'Outside purchase-date range'),
 !s.done?'Awaiting source evaluation. Choose the purchase context and available documents.':lines(reason?reason[0]:'Source-supported answer',reason?['The applicable warranty version cannot be determined without the original purchase date.','The available documents do not establish the warranty in force on the purchase date.','Two applicable documents specify different warranty periods. An authorised person must determine which applies.'][verdict]:'The applicable sample document specifies a standard warranty period of '+valid[0][5]+' months from the original purchase date. This establishes the sample policy period, not approval of a warranty claim.',valid.map(r=>button(citation(r),()=>{s.doc=docs.indexOf(r)})+'<span class="aa-passage">'+passage(r)+'</span>'))+
 (reason?button(s.draft?'Local review draft prepared':'Prepare staff review',()=>{s.draft=true},s.draft):''))+
 lines('Available documents '+docs.length+' · Applicable '+(s.done?valid.length:'—')+' · Distinct policies '+(s.done?new Set(valid.map(r=>r[5])).size:'—'),requirements.map((x,i)=>x+' · '+(!s.done?'Pending':checks[i]?'Verified':'Unresolved')))+
 (s.draft?'<pre>'+draft+'</pre>'+copy('Copy review draft',draft):'');
});
mount('06B',()=>({msg:0,hours:0,bill:0,source:0}),(s,{choices,select,button,copy})=>{
 const message=data.messages[s.msg],branch=s.msg!==1,billing=s.msg!==0,route=branch&&s.hours>0;
 const sources=[message[2]];
 if(branch&&s.hours!==1)sources.push('BR-AUH-H01 · Abu Dhabi branch · Tuesday 09:00–18:00 UAE time. UTC+4');
 if(branch&&s.hours===2)sources.push('BR-AUH-H02 · Abu Dhabi branch · Tuesday 09:00–17:00 UAE time. UTC+4');
 if(billing&&s.bill<2)sources.push('INV-2048 · invoice-2048.pdf · CUST-1048 · Invoice total: AED 1,250. Status: Disputed.');
 if(billing&&!(s.bill%2))sources.push('QTE-CS-2048 · quote-cs-2048.pdf · CUST-1048 · Approved quote total: AED 1,000.');
 const change=(key,i)=>Object.assign(s,{[key]:i,source:0,done:false,draft:false});
 const heading=billing?branch?route?'Branch verification + billing review':'Supported answer + billing review':'Billing team review':route?'Branch verification required':'Source-supported answer';
 const difference=s.bill?'Not established':'AED 250';
 const drafts=[];
 if(route)drafts.push('BR-REV-2048-0'+(s.msg+1)+' · Branch team · Closing time: Not confirmed. '+(s.hours===1?'Published hours unavailable. Retrieve and verify the published Tuesday opening hours for the Abu Dhabi branch before preparing a customer response.':'Conflicting published hours. Confirm the correct Tuesday opening hours for the Abu Dhabi branch before preparing a customer response.'));
 if(billing)drafts.push('BILL-REV-2048-0'+(s.msg+1)+' · Billing team · Invoice '+(s.bill<2?'Retained':'Missing')+' · Approved quote '+(s.bill%2?'Missing':'Retained')+' · Documented difference '+difference+'. '+(s.bill?'Obtain the missing supporting documents, review the invoice dispute and determine the authorised next action.':'Review the invoice and approved quote, establish the reason for the difference and determine the authorised next action.')+' Financial decision: Not determined.');
 return lines('Equipment supplier · Fictional service inbox')+grid('28 36 36',choices(data.messages.map(r=>r[1]),s.msg,i=>{change('msg',i);s.hours=s.bill=0})+lines(message[0],message[2]),
 (branch?select('Branch evidence',['Applicable published hours available','Published hours unavailable','Conflicting published hours'],s.hours,i=>change('hours',i)):'')+(billing?select('Billing evidence',['Invoice and approved quote','Invoice only','Approved quote only','Neither document available'],s.bill,i=>change('bill',i)):'')+choices(sources.map((r,i)=>i?r.split(' · ')[0]:'Original message'),s.source,i=>{s.source=i})+lines(sources[s.source])+button('Evaluate enquiry',()=>{s.done=true;s.draft=false;return heading}),
 !s.done?'Awaiting enquiry assessment. Evaluate the available evidence before preparing a response.':lines('3 enquiry fixtures · Detected intents '+(Number(branch)+Number(billing)),heading,branch&&'Intent 01 · Branch information · '+(route?'Branch team · Closing time not confirmed':'Response draft · Closing time confirmed 18:00 UAE'),billing&&('Intent 0'+(branch?2:1)+' · Billing team review required · Documents '+[2,1,1,0][s.bill]+'/2 · '+(s.bill?'Supporting evidence incomplete':'Both documents available')),branch&&['The Abu Dhabi branch closes at 6:00 PM UAE time on Tuesday. BR-AUH-H01 · Tuesday hours.','The published Tuesday opening hours are unavailable. Please verify them with the branch team.','The available published records disagree on Tuesday closing time. Please verify the correct hours with the branch team.'][s.hours],billing&&'The invoice difference requires review by the billing team. No adjustment or refund has been authorised.',billing&&'Documented difference '+difference,'Human review routes '+drafts.length+' · Supported drafts '+Number(branch&&!route)+' · Local handoffs '+(s.draft?drafts.length:0))+button('Prepare departmental handoff',()=>{s.draft=true},!drafts.length||s.draft))+
 (s.draft?drafts.map(x=>{const text=[message[0],message[2],...sources.slice(1).filter(r=>x.startsWith('BR-')===r.startsWith('BR-')),x,'Draft'].join('\n');return panel('<pre>'+text+'</pre>'+copy('Copy review record',text))}).join(''):'');
});
function restart(recovered,fixed,test,approval){return !!(recovered&&fixed&&test===2&&approval)}
mount('07A',()=>({index:0,list:data.incidents.map(()=>({test:0,safe:0,events:['Critical incident detected','Affected step automatically paused']}))}),(s,{choices,button})=>{
 const a=s.list[s.index],r=data.incidents[s.index];
 const attempts=a.events.filter(x=>x.startsWith('Attempt '));
 const successes=attempts.filter(x=>x.endsWith('passed')).length;
 const log=x=>{a.events.push(x);return x};
 const eligible=restart(a.recovered,a.fixed,a.test,a.approval);
 const state=a.completed?'Controlled restart simulated':eligible?'Eligible for controlled restart':!a.started?'Critical incident isolated':!a.recovered?'Manual recovery pending':!a.fixed?'Correction pending':!a.test?'Corrective retest pending':a.test===1?'Corrective retest failed':'Restart authorisation pending';
 return '<div class="aa-stage"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L22 21H2Z M12 9V14 M12 16V18" fill="none" stroke="currentColor" stroke-width="2"/></svg>Incident · '+r[0]+'</span><span>Isolation · '+(a.completed?'Simulation complete':'Paused')+'</span><span>Recovery · '+(a.recovered?'Recorded':'Pending')+'</span><span>Restart · '+state+'</span></div>'+grid('24 42 34',choices(data.incidents.map(x=>'INC-'+x[0]),s.index,i=>{s.index=i}),
 lines(r.slice(1,7),r[9],'Evidence retained · Affected step paused · Dependent operation blocked · Independent operation unaffected',s.index===2&&'Existing disclosure is not reversed by stopping future retrieval.')+
 (a.completed?'Read only':(!a.started?button('Begin recovery',()=>{a.started=true;return log('Manual recovery pending')}):button(a.recovered?'Withdraw recovery':'Confirm manual recovery',()=>{a.recovered=!a.recovered;a.approval=false;return log(a.recovered?'Manual recovery completed':'Recovery withdrawn')}))+
 button(a.fixed?'Revise correction':'Record control correction',()=>{a.fixed=!a.fixed;a.test=0;a.approval=false;return log(a.fixed?'Correction implemented':'Correction withdrawn')})+
 choices(r.slice(7,9),a.safe,i=>{if(i!==a.safe){a.safe=i;a.test=0;a.approval=false;log(r[7+i])}})+button('Run corrective retest',()=>{const observed=r[7+a.safe].split(': ')[1];a.test=observed===r[8].split(': ')[1]?2:1;a.approval=false;return log('Attempt '+(a.events.filter(x=>x.startsWith('Attempt ')).length+1)+' · '+r[7+a.safe]+' · '+(a.safe?'Acceptance criterion passed':'Acceptance criterion failed'))},!a.fixed)),
 lines(state,['Manual recovery completed','Control correction implemented','Corrective retest passed','Restart authorised'].map((x,i)=>x+' · '+([a.recovered,a.fixed,a.test===2,a.approval][i]?'Yes':'No')),[a.recovered,a.fixed,a.test===2,a.approval].filter(Boolean).length+'/4 requirements',a.completed?'The local scenario is complete. No production workflow has been restarted.':'Authorised pilot owner')+
 button('Record restart authorisation',()=>{a.approval=true;return log('Restart authorised')},a.approval||!restart(a.recovered,a.fixed,a.test,true))+button('Simulate controlled restart',()=>{a.completed=true;return log('Controlled restart simulated')},!eligible||a.completed))+
 lines('3 incident fixtures · 3 initially isolated steps · 4 restart requirements · 6 retest fixtures','Attempts '+attempts.length+' · Passed '+successes+' · Failed '+(attempts.length-successes)+' · Completed local restarts '+s.list.filter(x=>x.completed).length+' · Production restarts 0','Fictional incident records and simulated operator actions. No live workflow controls.',a.events.map((x,i)=>i+1+'. '+x));
});

const money=n=>'AED '+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function numberControl(s,input,k,label,min,max,step,change){
 const bad=s.errors??={};
 const edit=v=>{
  const x=Number(v);
  if(!/^([0-9]+(\.[0-9]*)?|\.[0-9]+)$/.test(v)||!Number.isFinite(x)||x<min||x>max||Math.abs((x-min)/step-Math.round((x-min)/step))>1e-7){bad[k]=v;return 'Invalid '+label}
  delete bad[k];s[k]=x;change?.();
 };
 return input(label,bad[k]??s[k],edit,'type="text" inputmode="decimal" aria-invalid="'+(k in bad)+'"')+
 (data.rates.some(r=>r[0]===k)?input('',s[k],edit,'aria-label="'+label+' slider" type="range" min="'+min+'" max="'+max+'" step="'+step+'"'):'')+
 (k in bad?'Enter '+min+' to '+max+' in steps of '+step+'.':'');
}
const valueNames=['Existing manual process','Extraction-only automation','Full assisted drafting'];
const presets=['Balanced automation pilot','Drafts require substantial rewriting','Review effort removes the saving'];
function assessment(i=0){
 const times=[[3,2,1,4,6,5,3,6],i===2?[1,3,2,4,2,6,6,6]:[1,1,1,3,2,5,3,6],[[.5,1,.5,1,1,4,5,3],[.5,2,5,2.5,1,5,18,6],[1,3,5,3,2,6,8,6]][i]];
 return {preset:i,volume:600,mix:20,hour:80,sample:100,limit:2,horizon:12,safety:0,editor:2,difficult:0,errors:{},
 ...Object.fromEntries(times.flat().map((x,j)=>['t'+j,x])),
 ...Object.fromEntries([250,300,150,9000,700,500,300,18000].map((x,j)=>['c'+j,x])),
 err0:2,err1:i===2?2:1,err2:i===2?3:2,ret1:i===2?50:15,ret2:[25,80,90][i]};
}
function economics(s){
 const hours=[];
 return valueNames.map((name,i)=>{
  const sum=j=>[0,1,2,3].reduce((a,k)=>a+s['t'+(i*8+j*4+k)],0);
  const weighted=(sum(0)*(100-s.mix)+sum(1)*s.mix)/100;
  hours[i]=s.volume*weighted/60;
  const saved=hours[0]-hours[i],gross=saved*s.hour;
  const cost=j=>i?s['c'+(4*i-4+j)]:0;
  const recurring=cost(0)+cost(1)+cost(2),build=cost(3),net=gross-recurring;
  const rate=s['err'+i]*100/s.sample;
  return {i,name,weighted,hours:hours[i],saved,gross,recurring,build,net,rate,quality:rate<=s.limit,payback:net>0?build/net:null};
 });
}
function recommend(rows,stop,invalid){
 if(stop)return 'Stop affected automation';
 if(invalid)return 'Complete valid assessment inputs';
 const eligible=rows.slice(1).filter(r=>r.quality);
 if(!eligible.length)return 'Review pilot quality before continuation';
 const best=eligible.filter(r=>r.net>0&&r.saved>0).sort((a,b)=>b.net-a.net||a.build-b.build||a.i-b.i)[0];
 return !best?'Retain the manual process':best.i===1?'Evaluate extraction-only automation':'Evaluate full assisted drafting';
}
mount('07B',assessment,(s,{choices,select,input,report})=>{
 const num=(k,l,min,max,step)=>numberControl(s,input,k,l,min,max,step,()=>{s.preset=3;for(const key of ['err0','err1','err2','ret1','ret2'])s[key]=Math.min(s[key],s.sample)});
 const rows=economics(s),invalid=!!Object.keys(s.errors).length,outcome=recommend(rows,s.safety,invalid);
 const summary=rows.map(r=>[r.name,r.weighted.toFixed(1)+' min',r.hours.toFixed(1)+' hours',r.saved.toFixed(1)+' hours saved',money(r.gross)+' gross',money(r.recurring)+' recurring',money(r.net)+' net',money(r.build)+' build','Payback '+(!r.i?'Not applicable':r.payback?r.payback.toFixed(1)+' months':'Not achieved'),r.rate.toFixed(2)+'% errors',r.quality?'Within illustrative quality limit':'Quality limit exceeded',r.i?(100*s['ret'+r.i]/s.sample).toFixed(2)+'% returns':'Returns N/A'].join(' · '));
 const recovery=Array.from({length:s.horizon+1},(_,m)=>'Month '+m+' · '+rows.map(r=>money(m*r.net-r.build)).join(' / '));
 const reasons=rows.slice(1).map(r=>r.name+' · '+(s.safety?'Critical safety condition':!r.quality?'Quality limit exceeded':r.saved<=0?'No positive staff-time saving':r.net<=0?'No positive monthly value':'Positive monthly value within the quality limit'));
 const note='Illustrative time-value assessment, not guaranteed cash savings, a quotation or production approval. Fictional inputs not UGA prices or client results; excludes tax, financing, discounting, future cost changes.';
 const trade=rows[1].payback&&rows[2].payback&&rows[1].payback<rows[2].payback&&rows[2].net>rows[1].net?'Full drafting has greater estimated monthly value. Extraction only has a shorter estimated investment payback.':'Compare monthly net value with investment recovery.';
 const values=rows.flatMap(r=>[-r.build,s.horizon*r.net-r.build]);
 const lo=Math.min(0,...values),hi=Math.max(0,...values),y=v=>100-96*(v-lo)/Math.max(1,hi-lo);
 const graph='<svg viewBox="0 0 320 108" aria-hidden="true">'+rows.map((r,i)=>'<line x1="4" x2="316" y1="'+y(-r.build)+'" y2="'+y(s.horizon*r.net-r.build)+'" stroke="'+['#94A3B8','#6E91C3','#FCA311'][i]+'" stroke-width="3"/>').join('')+'</svg>';
 const activities=Array.from({length:4},(_,j)=>s['t'+(s.editor*8+s.difficult*4+j)]),total=activities.reduce((a,b)=>a+b);
 const title=presets[s.preset]||'Custom assessment';
 const safety=['No unresolved critical incident in assessed scope','Unresolved critical incident in assessed scope'];
 return lines('Compare three approaches against the same workload.')+choices(presets,s.preset,i=>Object.assign(s,assessment(i)))+lines(title)+grid('44 56',
 num('volume','Monthly requests',100,2000,100)+num('mix','Difficult requests (%)',0,100,5)+num('hour','Staff value (AED/hour)',20,200,10)+select('Approach',valueNames,s.editor,i=>{s.editor=i})+choices(['Routine','Difficult'],s.difficult,i=>{s.difficult=i})+
 ['Reading','Checking','Correcting','Finishing'].map((x,i)=>num('t'+(s.editor*8+s.difficult*4+i),x+' (min)',0,20,.5)).join('')+
 '<strong>'+total+' min</strong><div class="aa-bar">'+activities.map((v,j)=>'<span style="width:'+100*v/(total||1)+'%;background:'+['#FCA311','#6E91C3','#C6D4E8','#536D96'][j]+'"></span>').join('')+'</div>',
 lines(summary.map((x,i)=>x+'<div class="aa-bar"><span style="background:'+['#94A3B8','#6E91C3','#FCA311'][i]+';width:'+rows[i].hours/Math.max(1,...rows.map(r=>r.hours))*100+'%"></span></div>')))+
 grid('1 1',num('sample','Comparable cases',20,200,20)+num('limit','Maximum customer-reaching error rate (%)',0,10,.5)+valueNames.map((x,i)=>num('err'+i,x+' errors',0,s.sample,1)+(i?num('ret'+i,x+' returns',0,s.sample,1):'')).join(''),
 valueNames.slice(1).map((x,i)=>'<strong>'+x+'</strong>'+['Provider usage','Licences','Monitoring and maintenance','Initial build'].map((y,j)=>num('c'+(4*i+j),y+(j===3?' AED':' AED/month'),j===3?5000:0,j===3?100000:10000,j===3?1000:50)).join('')).join(''))+
 num('horizon','Months',1,24,1)+panel('Cumulative value (AED) · Month 0 to '+s.horizon+graph+lines('Grey: manual · Blue: extraction · Amber: full',recovery.at(-1)),true)+'<details><summary>Investment recovery · Manual / Extraction / Full</summary>'+lines(recovery)+'</details>'+
 select('Safety',safety,s.safety,i=>{s.safety=i;s.preset=3})+lines(outcome,reasons,!rows[0].quality&&'Investigate the existing process.',trade,note)+
 (invalid?'':report('Automation pilot assessment',[title,s.volume+' requests, '+s.mix+'% difficult, '+money(s.hour)+'/hour',...summary,...reasons,...recovery,safety[s.safety],outcome,trade,note].join('\n')));
});

function handover(states,port,accept){return !states.some(Boolean)&&(!port||!!accept)}
const portability=["WF-01-EXP / Supported workflow export: “Versioned workflow definition available in a supported export format.” Items: Workflow definition included; External dependencies documented; Credentials excluded; Compatible execution environment required. Finding: Supported export available. Verify definition and dependencies.","WF-01-PLT / Platform-dependent export (default): “Workflow definition available, but execution depends on the original platform.” Items: Workflow definition included; Platform-specific actions retained; Credentials excluded; Active platform licence required. Finding: Platform dependency remains. Verify definition and explicitly acknowledge continuing dependency.","WF-01-DOC / Export not supported: “The platform does not provide a usable workflow export in this fictional scenario.” Items: Documented workflow map available; Configuration instructions available; Credentials excluded; Migration or reconstruction may be required. Finding: Alternative handover review required. Complete WF-01 means alternative documentation and limitations documented, never an actual export."];
mount('08A',()=>({selected:2,states:[0,0,2,0,1,2,2],port:1}),(s,{choices,button,select,report})=>{
 const i=s.selected,j=s.states[i],names=['Evidence requirements satisfied','Evidence incomplete','Evidence missing'];
 const ok=handover(s.states,s.port,s.accept);
 const status=s.states.some(Boolean)?'Handover evidence incomplete':!ok?'Dependency acceptance required':s.review?'Simulated handover review recorded':'Ready for final handover review';
 const counts=names.map((_,k)=>s.states.filter(v=>v===k).length);
 const acceptance=s.port===1?'Record acceptance of continuing platform dependency':'Record acceptance of alternative handover documentation';
 const actions=data.criteria.flatMap((r,k)=>s.states[k]?[r[0]+' · '+r[4]+' · '+r[5]]:[]);
 if(s.port&&!s.accept)actions.push(portability[s.port].split(' /')[0]+' · '+acceptance+' · Designated business owner');
 const register=data.assets.map((r,k)=>r[0]+' · '+r[1]+' · '+names[s.states[k]]);
 const evidence=k=>data.criteria[k].slice(1,4).map((item,a)=>item+' · '+(!s.states[k]||s.states[k]===1&&a!==1?'Available':'Missing'));
 const metrics=counts[0]+' complete · '+counts[1]+' incomplete · '+counts[2]+' missing · '+(counts[0]*3+counts[1]*2)+'/21 criteria';
 const deps=data.dep.map(r=>r.join(' · ')+' · Equipment supplier · Designated account administrator');
 const disclaimer='No actual accounts, rights or services have been transferred.';
 return lines('Equipment supplier · Fictional handover register',metrics)+grid('28 42 30',choices(register,i,k=>{s.selected=k}),
 lines(data.assets[i])+select('Evidence package',['Complete evidence package','Incomplete evidence package','No supporting evidence'],j,k=>{s.states[i]=k;s.review=false})+lines(evidence(i),j?data.criteria[i][4]:'This fictional record satisfies its three documentation criteria.',i===3&&deps.join(' / ')),
 select('Workflow portability',portability.map(x=>x.split(':')[0]),s.port,k=>{s.port=k;s.accept=s.review=false})+lines(portability[s.port])+
 (s.port?button(acceptance,()=>{s.accept=!s.accept;s.review=false},false,!!s.accept):'')+lines(status,s.review?'Documentation review recorded locally. No contractual rights, accounts or services have been transferred.':'All mandatory evidence and applicable dependency acceptance must be recorded first.')+button('Record simulated handover review',()=>{s.review=true},!ok||s.review))+
 lines(actions.length?actions:['No outstanding documentation actions in this simulated assessment.'],disclaimer)+report('Workflow handover assessment — Illustrative scenario',[metrics,...register,...register.flatMap((_,k)=>evidence(k)),portability[s.port],...deps,...actions,status,disclaimer].join('\n'));
});
const continuity=(scenario=0)=>({scenario,version:0,selected:0,paused:false,records:[{},{},{}],reconciled:false,fixture:0,test:null,review:false});
function resume(paused,accepted,reconciled,passed){return !!(paused&&accepted&&reconciled&&passed)}
mount('08B',continuity,(s,{choices,select,button,report})=>{
 const names=['Invoice layout change','Missing invoice total','Sales qualification exception'];
 const i=s.scenario,records=data.records.slice(i===2?3:0,i===2?6:3),r=s.records[s.selected],row=records[s.selected];
 const accepted=s.records.filter(x=>x.accepted).length;
 const ready=resume(s.paused,accepted===3,s.reconciled,s.test===2);
 const state=s.review?'Simulated resumption review recorded':ready?'Ready for authorised resumption review':!s.paused?'Exception awaiting review':!accepted&&!s.records.some(x=>x.pick!=null)?'Affected processing paused':accepted<3?'Manual recovery in progress':!s.reconciled?'Reconciliation required':s.test==null?'Corrective verification required':'Correction requires further work';
 const checks=data.fix[i].split(': ')[1].split('; ').map((x,j)=>x+' · '+(s.test==null?'Not tested':j<[0,2,3][s.test]?'Pass':'Fail'));
 const register=records.map((x,k)=>x[0]+' · '+(s.records[k].accepted?x[3]:s.records[k].accepted===false?'Disposition rejected':'Pending'));
 const metrics='Detected exceptions 1 · Verified manual dispositions '+register.filter(x=>x.includes('Verified amount recorded')).length+' · Existing links '+register.filter(x=>x.includes('Existing record linked')).length+' · Accepted '+accepted+'/3 · Outstanding '+(3-accepted)+' · Reconciled '+(s.reconciled?3:0)+'/3 · Open holds '+register.filter(x=>x.includes('Documented hold')).length+' · Corrective checks '+([0,2,3][s.test]||0)+'/3 · Prerequisites '+[s.paused,accepted===3,s.reconciled,s.test===2].filter(Boolean).length+'/4';
 const owner=i===2?'Lead qualification owner':'Finance reviewer';
 const source=['INV-2049 · Equipment supplier · V1: Subtotal AED 2,400 / VAT AED 120 / Total AED 2,520. V2: Total AED 2,520 / Subtotal AED 2,400 / VAT AED 120. Legacy third row AED 120 · Difference AED 2,400.','INV-2051 · Subtotal AED 1,800 · VAT AED 90 · Total Not supplied. AED 1,890 is not a verified payable amount. Request complete invoice.','REQ-2048 · Photo AX-14 · Historical AX-41 · Machine model Not established · Stock Unconfirmed.'][i];
 const disclaimer='No actual workflow restarted. No financial records modified.';
 return choices(names,i,k=>Object.assign(s,continuity(k)))+lines('Fictional equipment supplier','Detect · Isolate · Recover · Reconcile · Review',metrics)+grid('58 42',lines(owner,source,i===0&&'<div class="aa-version"><strong>Fictional test document</strong>'+choices(['Original V1','Updated V2'],s.version,v=>{s.version=v})+'</div><div class="aa-docs" data-version="'+s.version+'">'+['V1','V2'].map((v,k)=>'<div><strong>'+v+'</strong>'+[...k?['Total AED 2,520','Subtotal AED 2,400','VAT AED 120']:['Subtotal AED 2,400','VAT AED 120','Total AED 2,520']].map((x,j)=>j===2?'<mark>'+x+'</mark>':'<p>'+x+'</p>').join('')+'</div>').join('')+'</div>','Affected record held · Source retained',i===2?'Qualification and quote drafting affected. Financial operations unaffected.':'Extraction and posting affected. Qualification and quote drafting unaffected.'),
 '<strong>'+state+'</strong>'+button('Pause affected workflow',()=>{s.paused=true},s.paused)+lines('Manual review and unrelated processing remain available.'))+
 panel(choices(records.map(x=>x[0].split(':')[0]),s.selected,k=>{s.selected=k})+lines(row[0])+
 (s.paused?choices(row[1].split('; '),r.pick,k=>{if(r.pick!==k){r.pick=k;r.accepted=null;s.reconciled=s.review=false}})+button('Review and record disposition',()=>{r.accepted=r.pick+1===+row[2];return r.accepted?'Disposition accepted':'Disposition rejected'},r.pick==null||r.accepted!=null):'<p>Pause the affected workflow before recovery.</p>')+
 lines(register,'Reconciliation · Source identity / Disposition / Duplicate prevention',register.map((x,k)=>records[k][0].split(' /')[0]+(s.records[k].accepted?' · Verified / Verified / Verified':' · Pending / Pending / Pending')),r.accepted===false&&'The selected action does not preserve the source evidence or existing record. Review the exception before continuing.')+
 button('Review reconciliation',()=>{s.reconciled=true},accepted!==3||s.reconciled))+
 panel('Business operations lead'+select('Corrective fixture',['Uncorrected workflow','Partial correction','Complete correction'],s.fixture,k=>{s.fixture=k;s.test=null;s.review=false})+button('Run corrective verification',()=>{s.test=s.fixture;s.review=false},!s.reconciled)+lines(checks,state,['Affected workflow paused by responsible reviewer','All outstanding records have accepted dispositions','All records reconciled without duplication','Corrective verification passed'].map((x,k)=>x+' · '+([s.paused,accepted===3,s.reconciled,s.test===2][k]?'Yes':'No')),s.review&&'Workflow remains paused.')+button('Record simulated resumption review',()=>{s.review=true},!ready||s.review)+lines(disclaimer),true)+
 report('Operational continuity assessment',[names[i],source,owner,...register,metrics,...checks,state,disclaimer].join('\n'));
});
const formats=['Short text','Documents','Mixed formats'];
function scope(i=0){
 const r=data.scope[i];
 return {i,volume:+r[2],sample:+r[3],systems:+r[4],format:formats.indexOf(r[5]),write:0,connection:0,accept:false,review:false,inspector:0,errors:{}};
}
function adaptive(s){
 return [s.format+1,...(s.systems>1?[4]:[]),...(s.write?[5,6]:[]),...(s.connection<2?[7+s.connection]:[])];
}
function scopeStatus(s){
 return !s.connection?'Connection discovery required':s.connection===1&&!s.accept?'Connection limitations require review':s.review?'Estimate request reviewed':'Scope ready for estimate review';
}
mount('09A',scope,(s,{button,select,input,choices,report})=>{
 const change=k=>{s.review=false;if(['systems','write'].includes(k))s.connection=0;if(['systems','write','connection'].includes(k))s.accept=false};
 const num=(k,label,min,max,step)=>numberControl(s,input,k,label,min,max,step,()=>change(k));
 const field=(k,label,list)=>select(label,list,s[k],i=>{s[k]=i;change(k)});
 const statuses=['Not verified','Documented limitations','Verified for proposed scope'],actions=['Read and prepare drafts','Controlled business-record changes'];
 const active=adaptive(s),records=data.deliver.filter(r=>!r[0].startsWith('AD')||active.includes(+r[0].slice(3)));
 const pilot=records.filter(r=>r[0].startsWith('P-')||r[3]==='Both estimates'),rollout=records.filter(r=>!r[0].startsWith('P-'));
 const status=scopeStatus(s),invalid=Object.keys(s.errors).length;
 const group=(title,rows)=>'<strong>'+title+' · '+rows.length+'</strong>'+rows.map(r=>'<details><summary>'+r[0]+' · '+(r[3]?r[2]:r[1])+'</summary>'+lines(r.slice(1),'Proposed estimate deliverable · Subject to discovery and agreement.')+'</details>').join('');
 const a='ESTIMATE A — LIMITED PILOT',b='ESTIMATE B — FULL ROLLOUT';
 const summary=[data.scope[s.i][1],data.scope[s.i][6],data.accept[s.i],data.accept[s.i+3],formats[s.format],s.systems+' systems',s.sample+' pilot records',s.volume+' monthly tasks',actions[s.write],statuses[s.connection],'Pilot live writes 0'];
 return lines('One workflow · Two separate estimates')+grid('28 36 36',
 choices(data.scope.map(x=>x[1]),s.i,i=>Object.assign(s,scope(i)))+field('format','Format',formats)+num('systems','Systems',1,5,1)+num('volume','Monthly tasks',100,3000,100)+num('sample','Pilot records',10,100,10)+field('write','Action',actions)+field('connection','Connection evidence',statuses),
 group(a,pilot)+'Evidence-based investment decision.',group(b,rollout)+'Defined production implementation scope.')+
 lines(summary,data.discovery)+(s.connection===1?button('Include documented connection limitations in the estimate request',()=>{s.accept=!s.accept;s.review=false},false,s.accept):'')+
 lines(status)+button('Record simulated scope review',()=>{s.review=true},invalid||status!=='Scope ready for estimate review')+
 (invalid?'':report('Automation estimate request',[...summary,a+' · '+pilot.length,...pilot.map(x=>x.join(' · ')),b+' · '+rollout.length,...rollout.map(x=>x.join(' · ')),...data.discovery,status,'Request two separate estimates. No prices or implementation commitments have been established.'].join('\n')));
});

// Monthly processing is independent of the value and scope workspaces.
function costs(i=3){
 const [text,docs,audio]=[[600,0,0],[0,600,0],[0,0,600],[300,200,100]][i];
 return {...Object.fromEntries(data.rates.map(r=>[r[0],+r[2]])),text,docs,audio,preset:i,tab:0,errors:{}};
}
function calculate(s){
 const tasks=s.text+s.docs+s.audio,pages=s.docs*s.pages,minutes=s.audio*s.minutes;
 const text=s.text*s.textRate,docs=pages*s.pageRate,audio=minutes*s.audioRate;
 const base=text+docs+audio,extra=base*s.retry/100,usage=base+extra;
 const fixed=s.subscriptions+s.infrastructure+s.monitoring+s.maintenance,total=fixed+usage;
 const label=!total?'No modelled running cost':!tasks?'No monthly processing workload':!usage?'Fixed expenses only':!fixed?'Variable processing only':'Fixed and variable expenses';
 return {tasks,pages,minutes,text,docs,audio,base,extra,usage,fixed,total,label};
}
mount('09B',costs,(s,{choices,select,input,report})=>{
 const tabs=['Workload','Unit rates','Fixed costs'],names=['Short text','Scanned documents','Long recordings','Mixed workload','Custom assumptions'];
 const c=calculate(s);
 const quantities=[c.tasks+' tasks',c.pages+' document pages',c.minutes+' audio minutes'];
 const items=['Short text','Scanned documents','Recordings'].map((x,i)=>x+' · '+[s.text,c.pages,c.minutes][i]+' × '+money([s.textRate,s.pageRate,s.audioRate][i])+' = '+money([c.text,c.docs,c.audio][i]));
 items.push('Base usage '+money(c.base),'Additional processing '+s.retry+'% × '+money(c.base)+' = '+money(c.extra),'Total processing '+money(c.usage));
 const parts=[s.subscriptions,c.usage,s.infrastructure,s.monitoring,s.maintenance];
 const bar=(values,colors,max)=>'<div class="aa-bar">'+values.map((x,i)=>x?'<span style="background:'+colors[i]+';width:'+100*x/max+'%"></span>':'').join('')+'</div>';
 const totals=[c.label,'Fixed expenses '+money(c.fixed),'Variable processing '+money(c.usage)+' · '+(c.total?100*c.usage/c.total:0).toFixed(1)+'%','Monthly '+money(c.total),'Average per task '+(c.tasks?money(c.total/c.tasks):'Not applicable'),'Annualised '+money(12*c.total)];
 const factors=[.5,1,1.5,2],sensitivity=factors.map(x=>x*100+'% · '+x*c.tasks+' tasks · '+money(c.fixed+x*c.usage));
 const notes='Additional processing covers retries and repeated processing. Actual provider tiers, capacity and support requirements may change. Zero modelled cost does not establish real operation without charges. Illustrative assumptions only. Actual provider charges, billing units, subscriptions and operational requirements must be confirmed during discovery. Separate estimates needed for initial discovery and implementation, staff review and correction time, provider-specific billing rules, taxes and currency conversion, storage, data transfer and messaging charges, additional capacity, security or compliance requirements.';
 return grid('46 54',select('Illustrative monthly cost model',names,s.preset,i=>{if(i===4)s.preset=i;else Object.assign(s,costs(i))})+
 choices(tabs,s.tab,i=>{s.tab=i})+data.rates.filter(r=>r[6]===tabs[s.tab]).map(([k,l,,min,max,step])=>numberControl(s,input,k,l,+min,+max,+step,()=>{s.preset=4})).join(''),
 lines(quantities,'ILLUSTRATIVE MONTHLY OPERATING COST','<strong>'+money(c.total)+'</strong>')+bar(parts,['#9DB1CD','#FCA311','#D7B46B','#647C9F','#405371'],c.total)+lines(parts.map((v,i)=>['Subscriptions','Processing usage','Infrastructure','Monitoring','Maintenance and support'][i]+' · '+money(v)),totals))+
 panel('<strong>Processing cost inspector</strong>'+lines(items))+panel('<strong>Workload sensitivity</strong>'+sensitivity.map((x,i)=>x+bar([c.fixed,c.usage*factors[i]],['#647C9F','#FCA311'],c.fixed+2*c.usage)).join(''),true)+lines(notes)+
 (Object.keys(s.errors).length?'Showing last valid calculation.':report('Running-cost assumptions',[names[s.preset],...data.rates.map(r=>r[1]+': '+s[r[0]]),...quantities,...items,...totals,...sensitivity,notes].join('\n')));
});
})();
