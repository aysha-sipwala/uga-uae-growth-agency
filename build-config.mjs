import { writeFileSync } from 'node:fs';

// Only this public form identifier belongs in the static publish directory.
const key = process.env.WEB3FORMS_ACCESS_KEY ?? '';
const valid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(key);
const output = new URL('./public/js/web3forms-config.js', import.meta.url);

// Clear stale configuration on a failed build without logging the supplied value.
writeFileSync(output, 'window.WEB3FORMS_ACCESS_KEY = ' + JSON.stringify(valid ? key : '') + ';\n');
if (!valid) {
  console.error('Missing or invalid WEB3FORMS_ACCESS_KEY. Expected a UUID.');
  process.exitCode = 1;
} else {
  await import('./build-pages.mjs');
}
