import { reviewRobots, staticHead } from './seo.mjs';
import { services, validate } from './service-routes.mjs';
// The homepage owns the shared shell, sprite and directory. Generate nested
// pages from reviewed fragments so links and content work before JS starts.
import { readdirSync, lstatSync, cpSync, existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const home = read('public/index.html');
const headSource = home.match(/<head>([\s\S]*?)<\/head>/)?.[1];
if (!headSource || staticHead(headSource, {path:'/',kind:'home'}) !== headSource) {
  throw Error('Homepage review metadata drift');
}
function at(marker) {
  const i = home.indexOf(marker);
  if (i < 0) throw new Error('Missing shared layout marker: ' + marker);
  return i;
}
const start = home.slice(0, at('<title>'));
const assets = home.slice(at('<link rel="icon"'), at('<!-- Hero photo:'));
const shell = home.slice(at('<body>'), at('<!-- 01. HERO'));
const footer = home.slice(at('<!-- FOOTER -->'));
const review = '#get-your-uae-growth-blueprint';

const directory = home.slice(at('<div id="directory"'), at('<div class="directory__foot">'));
const entries = [...directory.matchAll(/<a\b[^>]*\bhref="(\/services\/([a-z0-9-]+)\/)"/g)];
if (!entries.length) throw new Error('No active service pages found in the directory');
const args = process.argv.slice(2);
const about = args[0]==='--preview-about-us';
const selected = about ? {
  slug:'about-us', path:'/about-us/', source:'pages/about-us.html', conversion:'consultation',
  assets:['css/about-us.css', ...['pallav','ritik'].flatMap(name =>
    [320,640,960].map(width => 'images/about-us/'+name+'-'+width+'.webp'))]
} : services.find(s => s.individual && args[0]==='--preview-'+s.slug);
const integrated = args[0]==='--preview-integrated';
if (args.length>1 || (args.length && !selected && !integrated)) {
  throw Error('Choose exactly one supported preview mode');
}
const preview = selected?.slug;
const output = new URL(integrated ? 'tests/.out/website-integration-preview/' :
  preview ? 'tests/.out/'+preview+'-preview/' : 'public/', import.meta.url);
const local = path => new URL(path, import.meta.url);
const allowed = services.filter(s=>s.production);
for (const s of services.filter(s=>!s.production)) {
  const dir = 'public'+s.path;
  if (directory.includes('href="'+s.path+'"') || existsSync(local(dir)) || existsSync(local(dir+'index.html'))) {
    throw Error(s.slug+' is preview-only. Check directory links and stale production output.');
  }
}
validate(services, home);
if (entries.length!==allowed.length || entries.some(([,path],i)=>path!==allowed[i].path)) {
  throw Error('Unexpected production service directory');
}

const sharedAssets = ['index.html','css/styles.css','css/service.css','assets','fonts','images','img','js/main.js'];
const pages = new Map();
let shared = shell;

function once(input, token, replacement) {
  if (input.split(token).length!==2) throw Error('Missing or repeated marker '+token);
  return input.replace(token,()=>replacement);
}

if (integrated) {
  let index = home;
  for (const s of services.slice(1)) {
    const marker = '<span role="link" aria-disabled="true" data-path="'+s.path+'">';
    const label = directory.split(marker)[1]?.split('</span>')[0];
    const link = '<a href="'+s.path+'">'+label+'</a>';
    shared = once(shared,marker+label+'</span>',link);
    index = once(index,marker+label+'</span>',link);
    const heading = '<h4 id="svc-'+s.card+'">';
    const text = home.split(heading)[1]?.split('</h4>')[0];
    if (!text || text.includes('<')) throw Error('Invalid service heading '+s.slug);
    index = once(index,heading+text+'</h4>',heading+'<a href="'+s.path+'">'+text+'</a></h4>');
  }
  pages.set('index.html',index);
} else if (preview) {
  for (const asset of [...sharedAssets,...selected.assets]) {
    cpSync(local('public/'+asset), new URL(asset,output), {
      recursive:true,
      filter: source => !source.replaceAll('\\','/').endsWith('/images/about-us')
    });
  }
  writeFileSync(new URL('js/web3forms-config.js',output),'');
  if (about) writeFileSync(new URL('index.html',output),home);
}

let related = 0;
function activate(fragment, service) {
  const body = fragment.replace(/<span data-related="([^"]+)">([^<]+)<\/span>/g,(_,path,text)=>{
    if (!services.some(s=>s.path===path && s!==service)) throw Error('Invalid reference '+path);
    related++;
    return '<a class="related-service" href="'+path+'">'+text+'</a>';
  });
  if (body.includes('data-related=')) throw Error('Unresolved reference '+service.slug);
  return body;
}

for (const service of integrated ? services : selected ? [...allowed,selected] : allowed) {
  const {slug,path} = service;
  const source = read(service.source);
  const [head, fragment] = source.split('<!-- CONTENT -->');
  if (!fragment) throw new Error('Missing page content for ' + slug);
  const metadata = staticHead(head, {path,kind:slug==='about-us'?'about':'service'});
  // No publication permission. Keep the private example outside the deployed tree.
  const content = fragment.replace('<!-- SEO_PROJECT_PREVIEW -->', () =>
    preview === 'seo' && slug === 'seo' ? read('pages/seo-insight.html') : ''
  ).replace('<!-- DEVELOPMENT_INSIGHT -->', () =>
    preview === 'website-development' && slug === preview ? read('pages/website-development-insight.html') : ''
  );
  const header = shared
    .replace('class="logo" href="#top"', 'class="logo" href="/"')
    .replace(/<a href="#(growth-model|services|differentiation|industries|process|blueprint-form)"/g, '<a href="/#$1"')
    .replace('href="' + path + '"', 'aria-current="page" href="' + path + '"');
  const html = (start + metadata + assets +
    '<link rel="stylesheet" href="/css/styles.css">\n<link rel="stylesheet" href="/css/service.css">\n</head>\n' +
    header + (integrated ? activate(content,service) : content) + '</main>\n' + footer.replace('href="#top"', 'href="/"'))
    .replaceAll('href="#blueprint"', 'href="' + (service.conversion==='consultation' ? '/#final-form' : review) + '"')
    .replace(/(src|href)="(assets|fonts|js)\//g, '$1="/$2/');
  if (integrated) pages.set(path.slice(1)+'index.html',html);
  else {
    const dir = new URL(path.slice(1), output);
    mkdirSync(dir, {recursive:true});
    writeFileSync(new URL('index.html', dir), html);
  }
}

if (integrated) {
  if (related!==66 || pages.size!==16) throw Error('Unexpected integrated link or page count');
  for (const [path,html] of pages) {
    if (html.split(reviewRobots).length!==2 || (html.match(/<meta name="robots"/g)||[]).length!==1 ||
        !html.includes('id="site-menu"') || !html.includes('<footer')) throw Error('Incomplete page '+path);
  }
  // Collect the entire allowed tree before writing. Reject stale files and links, never clean by deletion.
  function inspect(dir, visit, prefix='') {
    for (const item of readdirSync(dir,{withFileTypes:true})) {
      if (!/^[a-z0-9_.-]+$/i.test(item.name)) throw Error('Unexpected asset name');
      const name = prefix+item.name;
      if (visit===asset && name==='images/about-us' && item.isDirectory()) continue;
      if (item.isDirectory()) inspect(new URL(item.name+'/',dir),visit,name+'/');
      else if (item.isFile()) visit(name);
      else throw Error('Unsafe entry '+name);
    }
  }
  for (const name of ['tests','tests/.out','tests/.out/website-integration-preview']) {
    if (existsSync(local(name)) && lstatSync(local(name)).isSymbolicLink()) throw Error('Unsafe preview path');
  }
  function asset(name) {
    const file = local('public/'+name);
    const stat = lstatSync(file);
    if (stat.isDirectory()) return inspect(local('public/'+name+'/'),asset,name+'/');
    if (!stat.isFile() || !/(\.(css|js|woff2|webp|avif|jpg|png|svg|txt)|\/LICENSE)$/.test(name)) {
      throw Error('Unexpected asset '+name);
    }
    pages.set(name,readFileSync(file));
  }
  [...sharedAssets.slice(1),...services.flatMap(s=>s.assets)].forEach(asset);
  pages.set('js/web3forms-config.js','');
  const css = pages.get('css/styles.css').toString();
  pages.set('css/styles.css',css.replaceAll('#svc-strategy a','h4[id^="svc-"] a')+
    '\n.pm-white p a.related-service { color: inherit; }\n.related-service:is(:hover,:focus-visible) { text-decoration-color: var(--amber); text-decoration-thickness: 2px; }\n');
  for (const [name,html] of pages) {
    if (!name.endsWith('.html')) continue;
    for (const [,asset] of html.matchAll(/(?:src|href)="\/?((?:js|css|assets|fonts|images|img)\/[^"]+)"/g)) {
      if (!pages.has(asset)) throw Error('Missing required asset '+asset+' on '+name);
    }
  }
  if (existsSync(output)) inspect(output,name=>{
    if (!pages.has(name) || lstatSync(new URL(name,output)).nlink!==1) throw Error('Unexpected or linked preview file '+name);
  });
  for (const [name,data] of pages) {
    const dest = new URL(name,output);
    if (!dest.href.startsWith(output.href)) throw Error('Unsafe output '+name);
    mkdirSync(new URL('.',dest),{recursive:true});
    writeFileSync(dest,data);
  }
}
