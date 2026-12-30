// Order is the approved directory order. Production eligibility is independent of markup.
const definitions = [
  ['01','Grow','growth-strategy','strategy','Growth strategy','local','hospitality-review'],
  ['02','Grow','seo','search','SEO & AI search','local','individual-insight'],
  ['03','Grow','performance-marketing','performance','Paid media','local'],
  ['04','Grow','lead-generation','leads','Lead generation','local'],
  ['05','Grow','conversion-rate-optimisation','cro','CRO','local'],
  ['06','Grow','crm-automation','crm','CRM & automation','consultation'],
  ['07','Design','brand-strategy','brand','Brand strategy','consultation'],
  ['08','Design','website-design','web','Website design','consultation'],
  ['09','Design','ui-ux-design','ux','UI/UX design','consultation'],
  ['10','Design','landing-page-design','conversion','Conversion design','consultation'],
  ['11','Build','website-development','dev','Web development','consultation','individual-insight'],
  ['12','Build','ecommerce-development','commerce','Ecommerce','consultation'],
  ['13','Build','custom-software-development','custom','Custom web apps','consultation'],
  ['14','Build','mobile-app-development','mobile','Mobile apps','consultation'],
  ['15','Build','ai-automation','ai','AI & automation','consultation']
];

export const services = definitions.map(([id,category,slug,card,option,conversion,policy='approved-template']) => ({
  id,category,slug,card,option,conversion,policy,
  path: '/services/'+slug+'/', source: 'pages/'+slug+'.html',
  assets: id==='01' ? [] : ['css/'+slug+'.css','js/'+slug+'.js'],
  production: slug==='growth-strategy', individual: id!=='01', integrated: true
}));

export function validate(routes, home) {
  const options = [...home.matchAll(/<option(?: value="([^"]*)")?>([^<]+)<\/option>/g)]
    .map(([,value,label]) => (value ?? label).replaceAll('&amp;', '&'));
  if (routes.length!==15) throw Error('Expected 15 services');
  for (const key of ['id','slug','path','card','option']) {
    if (new Set(routes.map(s=>s[key])).size!==15) throw Error('Duplicate '+key);
  }
  routes.forEach((s,i)=>{
    const category = i<6 ? 'Grow' : i<10 ? 'Design' : 'Build';
    const policy = i===0 ? 'hospitality-review' : [1,10].includes(i) ? 'individual-insight' : 'approved-template';
    const group = home.split('id="directory-'+category.toLowerCase()+'">')[1]?.split('</ul>')[0];
    if (s.category!==category || s.id!==String(i+1).padStart(2,'0') ||
        !/^[a-z0-9-]+$/.test(s.slug) || s.path!=='/services/'+s.slug+'/' ||
        s.source!=='pages/'+s.slug+'.html' || !group?.includes('"'+s.path+'"') ||
        !/^[a-z]+$/.test(s.card) || !home.includes('id="svc-'+s.card+'"') ||
        s.option!==options[i] || s.conversion!==(i<5?'local':'consultation') ||
        s.production!==(s.slug==='growth-strategy') || s.production!==(i===0) ||
        s.individual!==(i>0) || s.integrated!==true || s.policy!==policy ||
        JSON.stringify(s.assets)!==JSON.stringify(i ? ['css/'+s.slug+'.css','js/'+s.slug+'.js'] : [])) {
      throw Error('Invalid service registry entry '+s.id+' '+s.slug);
    }
  });
}
