// The homepage owns the shared shell, sprite and directory. Generate nested
// pages from reviewed fragments so links and content work before JS starts.
import { cpSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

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
const preview = process.argv.includes('--preview-seo');
const output = new URL(preview ? 'tests/.out/seo-preview/' : 'public/', import.meta.url);
if (preview) {
  for (const asset of ['index.html', 'css', 'assets', 'fonts', 'images', 'img', 'js/main.js', 'js/seo.js']) {
    cpSync(new URL('public/' + asset, import.meta.url), new URL(asset, output), { recursive: true });
  }
  // No provider credentials or live submissions in the review copy.
  writeFileSync(new URL('js/web3forms-config.js', output), '');
  entries.push([null, '/services/seo/', 'seo']);
}
for (const entry of entries) {
  const [, path, slug] = entry;
  const source = read('pages/' + slug + '.html');
  const [head, fragment] = source.split('<!-- CONTENT -->');
  if (!fragment) throw new Error('Missing page content for ' + slug);
  const metadata = preview && slug === 'seo'
    ? head + '<meta name="robots" content="noindex, nofollow">\n' : head;
  // No publication permission. Keep the private example outside the deployed tree.
  const content = fragment.replace('<!-- SEO_PROJECT_PREVIEW -->', () =>
    preview && slug === 'seo' ? read('pages/seo-insight.html') : ''
  );
  const header = shell
    .replace('class="logo" href="#top"', 'class="logo" href="/"')
    .replace(/<a href="#(growth-model|services|differentiation|industries|process|blueprint-form)"/g, '<a href="/#$1"')
    .replace('href="' + path + '"', 'aria-current="page" href="' + path + '"');
  const html = (start + metadata + assets +
    '<link rel="stylesheet" href="/css/styles.css">\n<link rel="stylesheet" href="/css/service.css">\n</head>\n' +
    header + content + '</main>\n' + footer.replace('href="#top"', 'href="/"'))
    .replaceAll('href="#blueprint"', 'href="' + review + '"')
    .replace(/(src|href)="(assets|fonts|js)\//g, '$1="/$2/');
  const dir = new URL(path.slice(1), output);
  mkdirSync(dir, {recursive:true});
  writeFileSync(new URL('index.html', dir), html);
}
