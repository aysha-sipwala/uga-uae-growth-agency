// Shared settings for every Node suite in tests/tools. Nothing here is machine specific:
// paths are worked out from this file's own location, and the browsers are looked up
// (or taken from the environment).
//
//   SITE_DIR      folder served as the site root (default: <repo>/public)
//   PORT          port the static server listens on (default 5703)
//   BASE_URL      full base URL, overrides PORT (default http://127.0.0.1:<PORT>/)
//   CHROME_PATH   Chrome or Chromium executable (default: first one found)
//   EDGE_PATH     Edge executable for kb2 and icontest (default: Edge, else Chrome)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));      // tests/tools/lib
export const TESTS = path.resolve(here, '..', '..');            // tests
export const ROOT = path.resolve(TESTS, '..');                  // repo root
export const SITE_DIR = path.resolve(process.env.SITE_DIR || path.join(ROOT, 'public'));
export const PORT = process.env.PORT || '5703';
export const BASE = process.env.BASE_URL || `http://127.0.0.1:${PORT}/`;
export const OUT = path.join(TESTS, '.out');                    // screenshots and results (git-ignored)
fs.mkdirSync(OUT, { recursive: true });

const firstExisting = (list) => list.filter(Boolean).find((p) => { try { return fs.statSync(p).isFile(); } catch { return false; } });
const pf = process.env['ProgramFiles'] || 'C:/Program Files';
const pf86 = process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)';
const CHROME_CANDIDATES = [
  `${pf}/Google/Chrome/Application/chrome.exe`, `${pf86}/Google/Chrome/Application/chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
];
const EDGE_CANDIDATES = [
  `${pf86}/Microsoft/Edge/Application/msedge.exe`, `${pf}/Microsoft/Edge/Application/msedge.exe`,
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/microsoft-edge',
];
export const CHROME = process.env.CHROME_PATH || firstExisting(CHROME_CANDIDATES);
export const EDGE = process.env.EDGE_PATH || firstExisting(EDGE_CANDIDATES) || CHROME;
if (!CHROME) { console.error('No Chrome or Chromium found. Set CHROME_PATH to its executable.'); process.exit(2); }
