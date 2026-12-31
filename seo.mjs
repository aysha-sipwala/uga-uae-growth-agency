// Pure head generation. Input is an editorial record, never a request URL,
// request Host header, private mapping, or filesystem location.
const brand = 'UAE Growth Agency';
// Static records come from the service directory and private renderer. Future
// article/listing adapters must resolve published slugs before calling this API.
const paths = new Map([
  ['home', /^\/$/],
  ['about', /^\/about-us\/$/],
  ['service', /^\/services\/[a-z0-9-]+\/$/],
  ['collection', /^\/portfolio\/$/],
  ['study', /^\/portfolio\/study-0[1-8]\/$/],
  ['article', /^\/blog\/(?!category\/|author\/|page\/)[a-z0-9-]+\/$/],
  ['archive', /^\/blog\/(?:(?:category|author)\/[a-z0-9-]+\/)?(?:page\/(?:[2-9]|[1-9][0-9]+)\/)?$/]
]);
export const reviewRobots = '<meta name="robots" content="noindex, nofollow">';

function required(value) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Missing SEO text');
  return value.trim();
}

function escape(value) {
  return required(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function checkPage({path, kind}) {
  if (typeof path !== 'string' || !paths.get(kind)?.test(path) ||
      !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(path) ||
      /\/(?:admin|drafts?|previews?|private|internal)\//.test(path) ||
      /[\r\n]/.test(path)) throw Error('Invalid SEO route');
}

function validateOrigin(origin) {
  if (typeof origin !== 'string' || !/^https:\/\/[a-z0-9.-]+\.[a-z]+$/.test(origin) ||
      new URL(origin).origin !== origin || origin.endsWith('.onrender.com') ||
      new URL(origin).hostname.split('.').some(part=>!/^([a-z0-9]+-)*[a-z0-9]+$/.test(part))) {
    throw Error('Invalid canonical origin');
  }
}

export function organization(origin) {
  validateOrigin(origin);
  return {'@type':'Organization', '@id':origin+'/#organization', name:brand, url:origin+'/'};
}

function graph(page, origin, url) {
  const org = organization(origin);
  const ref = node => ({'@id':node['@id']});
  const site = {'@type':'WebSite', '@id':origin+'/#website', url:origin+'/', name:brand, publisher:ref(org)};
  const type = {about:'AboutPage', archive:'CollectionPage'}[page.kind] || 'WebPage';
  const web = {'@type':type, '@id':url+'#webpage', url, name:page.title, description:page.description,
    inLanguage:'en', isPartOf:ref(site), publisher:ref(org)};
  const nodes = [org, site, web];
  if (page.kind === 'about') web.mainEntity = ref(org);
  if (page.kind !== 'home') {
    const trail = [{name:'Home', item:origin+'/'}];
    if (page.kind === 'service') trail.push({name:'Services', item:origin+'/#services'});
    if (page.path.startsWith('/blog/') && page.path !== '/blog/') trail.push({name:'Blog', item:origin+'/blog/'});
    trail.push({name:required(page.label), item:url});
    const breadcrumb = {'@type':'BreadcrumbList', '@id':url+'#breadcrumb',
      itemListElement:trail.map((crumb,i)=>({'@type':'ListItem', position:i+1, ...crumb}))};
    nodes.push(breadcrumb);
    web.breadcrumb = ref(breadcrumb);
  }
  if (page.kind === 'service') {
    const service = {'@type':'Service', '@id':url+'#service', name:page.label,
      description:page.description, url, provider:ref(org)};
    nodes.push(service);
    web.mainEntity = ref(service);
  }
  if (page.kind === 'article') {
    const article = {'@type':'BlogPosting', '@id':url+'#article', headline:page.label,
      mainEntityOfPage:ref(web), publisher:ref(org), url};
    nodes.push(article);
    web.mainEntity = ref(article);
  }
  return {'@context':'https://schema.org', '@graph':nodes};
}

// Only a trusted publisher can supply an origin and explicitly released page.
// There is no CLI, environment switch or request parameter for activation.
export function publication(page, {environment='review', origin, approvedPaths}={}) {
  checkPage(page);
  if (environment === 'review' && page.visibility === 'review') return null;
  if (page.path.startsWith('/portfolio/')) throw Error('Portfolio remains private');
  if (environment !== 'production' || page.visibility !== 'published' || page.indexable !== true ||
      !(approvedPaths instanceof Set) || !approvedPaths.has(page.path)) {
    throw Error('Page not approved for publication');
  }
  validateOrigin(origin);
  return {canonical:origin+page.path, family:page.kind === 'article' ? 'post' : 'page'};
}

function fields(page, policy) {
  const published = publication(page,policy);
  const base = '<title>'+escape(page.title)+'</title><meta name="description" content="'+escape(page.description)+'">';
  if (!published) return {base, robots:reviewRobots};
  const url = published.canonical;
  const {origin} = policy;
  const tags = ['<link rel="canonical" href="'+url+'">'];
  const social = (key,value) => tags.push('<meta '+(key.startsWith('og:')?'property':'name')+
    '="'+key+'" content="'+escape(value)+'">');
  social('og:type',page.kind === 'article'?'article':'website');
  social('og:site_name',brand);
  social('og:locale','en_AE');
  social('og:title',page.title);
  social('og:description',page.description);
  social('og:url',url);
  if (page.approvedImage) {
    if (typeof page.approvedImage !== 'string' || !/^\/assets\/social\/[a-z0-9-]+\.(?:png|jpe?g|webp)$/.test(page.approvedImage)) {
      throw Error('Invalid social asset');
    }
    social('og:image',origin+page.approvedImage);
    social('twitter:image',origin+page.approvedImage);
  }
  social('twitter:card',page.approvedImage?'summary_large_image':'summary');
  social('twitter:title',page.title);
  social('twitter:description',page.description);
  const json = JSON.stringify(graph(page,origin,url)).replaceAll('<','\\u003c');
  tags.push('<script type="application/ld+json">'+json+'</script>');
  return {base, robots:'<meta name="robots" content="index, follow">', discovery:tags.join('\n')};
}

function serialize({base, robots, discovery}) {
  return base+robots+(discovery ? '\n'+discovery : '');
}

export function metadata(page, policy) {
  return serialize(fields(page, policy));
}

// The approved HTML fragments remain the single source of editorial text.
// Parse only our controlled head format. Dynamic callers pass plain text directly.
export function staticHead(head, route, policy = {}) {
  const clean = head.replace(/<!--[\s\S]*?-->/g,'');
  const read = pattern => {
    const fields = [...clean.matchAll(pattern)];
    if (fields.length !== 1) throw Error('Missing or duplicate metadata on '+route.path);
    return fields[0][1].replaceAll('&amp;','&').replaceAll('&quot;','"');
  };
  const title = read(/<title>([^<]+)<\/title>/gi);
  const description = read(/<meta name="description"\s+content="([^"]+)">/gi);
  const record = {visibility:'review', ...route, title, description};
  const generated = fields(record, policy);
  if (/<link\b[^>]*canonical|application\/ld\+json|og:(url|image)|google-site-verification|googletagmanager/i.test(clean)) {
    throw Error('Unexpected release metadata on '+route.path);
  }
  // Preserve the frozen review bytes, including pre-existing social fields.
  const robots = clean.match(/<meta\b[^>]*name=["'](?:robots|googlebot)["'][^>]*>/gi) || [];
  if (route.kind === 'home' ? robots.length !== 1 || robots[0] !== reviewRobots : robots.length) {
    throw Error('Unexpected indexing policy on '+route.path);
  }
  if (record.visibility === 'review') {
    // Existing fragment whitespace and asset order are pinned by PF-07.
    return route.kind === 'home' ? head : head+generated.robots+'\n';
  }
  return clean.replace(/<meta (?:property="og:[^"]+"|name="(?:description|twitter:[^"]+|robots)")\s+content="[^"]+">/gi,'')
    .replace(/<title>[^<]+<\/title>/i,()=>serialize(generated));
}
