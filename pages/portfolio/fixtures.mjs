// Public-safe abstract demonstrations only. Never import personal project records here.
export const categories = ['SEO & AI Search','Local SEO','Performance Marketing','Landing Page Development','Website Development','App Store Optimisation'];
export const evidence = [
  ['Search observation','Query and surface','A search result, featured snippet and AI answer each need their own dated capture. None establishes a lasting position.'],
  ['Map coverage','Checked locations','A checked point outside the results differs from a missing observation. No keyword coordinates or ranks are disclosed.'],
  ['Campaign reporting','Platform actions','Compare like periods and conversion definitions. A platform action alone cannot establish a qualified enquiry or sale.'],
  ['Page composition','Page version','A layout can show message hierarchy. Conversion impact needs an independently measured comparison.'],
  ['Website structure','Page template','A document can illustrate scope. Authorship and current performance require independent verification.'],
  ['Store listing','Listing version','A cumulative download badge cannot establish incremental installs or attribution.']
];
const concepts = [
  ['The search journey','Property','UAE',[0,3,4],'How might a visitor move from a specific search to a relevant property page?','Search intent','Separate broad discovery from searches for a specific feature.','Page context','Carry the search topic through to the destination.'],
  ['A clearer catalogue','Property','UAE',[4,0],'How could a catalogue work for readers and search engines alike?','Navigation','Make categories understandable before asking visitors to choose.','Page identity','Give each destination a distinct purpose.'],
  ['Finding a local office','Property','UAE',[1],'What would help a nearby visitor distinguish one office from another?','Office identity','Check how the business name and address appear together.','Distance','Consider how a search location affects visibility.'],
  ['From advert to enquiry','Property','UAE',[2,3],'How could a property campaign separate early interest from enquiry intent?','Message continuity','Match the landing page to the advert.','Attribution','Distinguish a recorded action from a qualified lead.'],
  ['Reaching trade buyers','Workwear','International',[1,2],'How might trade buyers discover a specialist supplier nearby?','Buyer vocabulary','Distinguish product searches from customisation requests.','Local relevance','Identify the area a supplier could reasonably serve.'],
  ['Discovering a course','Education','International',[1,0],'How might a prospective student compare courses available locally?','Course choice','Separate course topics from institution names.','Location','Consider proximity alongside programme relevance.'],
  ['Seasonal demand','Retail','International',[2],'How could a shop assess seasonal conversations across different windows?','Timing','Keep overlapping reporting windows separate.','Order context','Avoid counting a conversation as a purchase.'],
  ['A private appointment','Healthcare','International',[2],'How could a team review appointment interest without disclosing personal information?','Privacy','Limit the review to non-identifying event definitions.','Comparison','Check tracking consistency before comparing periods.'],
  ['A store listing','Technology','International',[5]],
  ['A category index','Retail','UAE',[4]],
  ['A product introduction','Technology','UAE',[3]],
  ['A search collection','Education','International',[0]]
];
export const fixtures=concepts.map(([title,industry,market,tags,question,...notes],i)=>({
  id:'study-'+String(i+1).padStart(2,'0'),title,industry,market,tags,question,notes,
  approval:'illustrative',asset:'abstract',production:false
}));
// A closed catalogue prevents arbitrary fields, private data or permissive flags entering a render.
const approved=new Map(fixtures.map(x=>[x.id,JSON.stringify(x)]));
export function select(records, mode){
  const seen=new Set();
  return records.filter(x=>{
    if(!x || !approved.has(x.id)||seen.has(x.id)||JSON.stringify(x)!==approved.get(x.id)) throw Error('Invalid or duplicate preview fixture');
    seen.add(x.id);
    return mode==='local' && x.approval==='illustrative' && x.production===false;
  });
}
export function related(x,records,type){
  return rankRelated(x,select(records,'local'),type);
}
export function rankRelated(x,records,type){
  const shared=p=>x.tags.filter(t=>p.tags.includes(t)).length;
  const score=p=>100*Number(p.industry===x.industry)+10*shared(p)+Number(p.market===x.market);
  return records.filter(p=>p.question&&p.id!==x.id&&(
    type==='Same industry'?p.industry===x.industry:type==='Related services'?shared(p):type==='International work'&&p.market==='International'
  )).sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id)).slice(0,3);
}
