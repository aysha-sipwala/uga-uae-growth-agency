// The homepage owns the shared shell, sprite and directory. Generate nested
// pages from reviewed fragments so links and content work before JS starts.
import { cpSync, existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const home = read('public/index.html');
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
// A local review build never writes to the deployment directory or enables a menu item.
const modes = process.argv.slice(2).filter(arg => arg.startsWith('--preview'));
if (modes.length > 1 || modes.some(arg => !['--preview-seo', '--preview-performance-marketing', '--preview-lead-generation', '--preview-conversion-rate-optimisation', '--preview-crm-automation', '--preview-brand-strategy', '--preview-website-design', '--preview-ui-ux-design', '--preview-landing-page-design', '--preview-website-development', '--preview-ecommerce-development', '--preview-custom-software-development', '--preview-mobile-app-development', '--preview-ai-automation'].includes(arg))) {
  throw new Error('Choose exactly one supported preview mode');
}
const preview = modes[0]?.slice('--preview-'.length);
const output = new URL(preview ? 'tests/.out/' + preview + '-preview/' : 'public/', import.meta.url);
if (entries.some(([, , slug]) => slug === 'performance-marketing') ||
    existsSync(new URL('public/services/performance-marketing/index.html', import.meta.url))) {
  throw new Error('Performance Marketing is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'lead-generation') ||
    existsSync(new URL('public/services/lead-generation/', import.meta.url))) {
  throw new Error('Lead Generation is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'conversion-rate-optimisation') ||
    existsSync(new URL('public/services/conversion-rate-optimisation/', import.meta.url))) {
  throw new Error('CRO is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'crm-automation') ||
    existsSync(new URL('public/services/crm-automation/', import.meta.url))) {
  throw new Error('CRM is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'brand-strategy') ||
    existsSync(new URL('public/services/brand-strategy/', import.meta.url))) {
  throw new Error('Brand Strategy is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'website-design') ||
    existsSync(new URL('public/services/website-design/', import.meta.url))) {
  throw new Error('Website Design is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'ui-ux-design') ||
    existsSync(new URL('public/services/ui-ux-design/', import.meta.url))) {
  throw new Error('UI/UX Design is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'landing-page-design') ||
    existsSync(new URL('public/services/landing-page-design/', import.meta.url))) {
  throw new Error('Conversion Design is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'website-development') ||
    existsSync(new URL('public/services/website-development/', import.meta.url))) {
  throw new Error('Website Development is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'ecommerce-development') ||
    existsSync(new URL('public/services/ecommerce-development/', import.meta.url))) {
  throw new Error('Ecommerce Development is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'custom-software-development') ||
    existsSync(new URL('public/services/custom-software-development/', import.meta.url))) {
  throw new Error('Custom Software Development is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'mobile-app-development') ||
    existsSync(new URL('public/services/mobile-app-development/', import.meta.url))) {
  throw new Error('Mobile App Development is preview-only. Check directory links and stale production output.');
}
if (entries.some(([, , slug]) => slug === 'ai-automation') ||
    existsSync(new URL('public/services/ai-automation/', import.meta.url))) {
  throw new Error('AI & Automation is preview-only. Check directory links and stale production output.');
}
if (preview) {
  const assets = ['index.html', 'css/styles.css', 'css/service.css', 'assets', 'fonts', 'images', 'img', 'js/main.js'];
  if (preview === 'seo') assets.push('css/seo.css', 'js/seo.js');
  else if (preview === 'lead-generation') assets.push('css/lead-generation.css', 'js/lead-generation.js');
  else if (preview === 'conversion-rate-optimisation') assets.push('css/conversion-rate-optimisation.css', 'js/conversion-rate-optimisation.js');
  else if (preview === 'crm-automation') assets.push('css/crm-automation.css', 'js/crm-automation.js');
  else if (preview === 'brand-strategy') assets.push('css/brand-strategy.css', 'js/brand-strategy.js');
  else if (preview === 'website-design') assets.push('css/website-design.css', 'js/website-design.js');
  else if (preview === 'landing-page-design') assets.push('css/landing-page-design.css', 'js/landing-page-design.js');
  else if (preview === 'mobile-app-development') assets.push('css/mobile-app-development.css', 'js/mobile-app-development.js');
  else if (preview === 'ai-automation') assets.push('css/ai-automation.css', 'js/ai-automation.js');
  else if (preview === 'custom-software-development') assets.push('css/custom-software-development.css', 'js/custom-software-development.js');
  else if (preview === 'ecommerce-development') assets.push('css/ecommerce-development.css', 'js/ecommerce-development.js');
  else if (preview === 'website-development') assets.push('css/website-development.css', 'js/website-development.js');
  else if (preview === 'ui-ux-design') assets.push('css/ui-ux-design.css', 'js/ui-ux-design.js');
  else assets.push('css/performance-marketing.css', 'js/performance-marketing.js');
  for (const asset of assets) {
    cpSync(new URL('public/' + asset, import.meta.url), new URL(asset, output), { recursive: true });
  }
  // No provider credentials or live submissions in the review copy.
  writeFileSync(new URL('js/web3forms-config.js', output), '');
  entries.push([null, '/services/' + preview + '/', preview]);
}
for (const entry of entries) {
  const [, path, slug] = entry;
  const source = read('pages/' + slug + '.html');
  const [head, fragment] = source.split('<!-- CONTENT -->');
  if (!fragment) throw new Error('Missing page content for ' + slug);
  const metadata = preview === slug
    ? head + '<meta name="robots" content="noindex, nofollow">\n' : head;
  // No publication permission. Keep the private example outside the deployed tree.
  const content = fragment.replace('<!-- SEO_PROJECT_PREVIEW -->', () =>
    preview === 'seo' && slug === 'seo' ? read('pages/seo-insight.html') : ''
  ).replace('<!-- DEVELOPMENT_INSIGHT -->', () =>
    preview === 'website-development' && slug === preview ? read('pages/website-development-insight.html') : ''
  );
  const header = shell
    .replace('class="logo" href="#top"', 'class="logo" href="/"')
    .replace(/<a href="#(growth-model|services|differentiation|industries|process|blueprint-form)"/g, '<a href="/#$1"')
    .replace('href="' + path + '"', 'aria-current="page" href="' + path + '"');
  const html = (start + metadata + assets +
    '<link rel="stylesheet" href="/css/styles.css">\n<link rel="stylesheet" href="/css/service.css">\n</head>\n' +
    header + content + '</main>\n' + footer.replace('href="#top"', 'href="/"'))
    .replaceAll('href="#blueprint"', 'href="' + (['crm-automation', 'brand-strategy', 'website-design', 'ui-ux-design', 'landing-page-design', 'website-development', 'ecommerce-development', 'custom-software-development', 'mobile-app-development', 'ai-automation'].includes(slug) ? '/#final-form' : review) + '"')
    .replace(/(src|href)="(assets|fonts|js)\//g, '$1="/$2/');
  const dir = new URL(path.slice(1), output);
  mkdirSync(dir, {recursive:true});
  writeFileSync(new URL('index.html', dir), html);
}
