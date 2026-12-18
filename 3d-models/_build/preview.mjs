// node preview.mjs [male|female] [id-filter] [--lineup] [--face v]
// Renders <id>/preview.png (body + 14 faces) and ../<set>/_lineup.png
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const args = process.argv.slice(2);
const set = args[0] || 'male';
const filter = args[1] && !args[1].startsWith('--') ? args[1] : '';
const lineupOnly = args.includes('--lineup');
const { MALES } = await import('./males.mjs');
let FEMALES = []; try { ({ FEMALES } = await import('./females.mjs')); } catch {}
const list = (set === 'female' ? FEMALES : MALES).filter(c => !filter || c.id.includes(filter));

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const f = u.startsWith('/node_modules/') || u === '/preview.html' ? path.join(here, u) : path.join(root, u);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const port = server.address().port;

const exe = path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe');
const browser = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
async function shot(query, w, h, out, dir, prefix, title) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', e => console.error('pageerror', e.message));
  await page.goto(`http://127.0.0.1:${port}/preview.html?w=${w}&h=${h}&${query}`);
  await page.waitForFunction(() => window.ready);
  await page.evaluate(([d, p, t]) => window.run(d, p, t), [dir, prefix, title]);
  await page.screenshot({ path: out });
  await page.close();
}
if (args.includes('--heads')) { const all = (set === 'female' ? FEMALES : MALES).map(c => ({ dir: `/${set}/${c.id}`, prefix: c.prefix, name: c.prefix })); await shot('mode=heads&items=' + encodeURIComponent(JSON.stringify(all)), 1600, 760, path.join(root, set, '_faces.png')); await browser.close(); server.close(); process.exit(0); }
const rig = args.includes('--rig');
if (rig) { for (const C of list) await shot('mode=rig', 800, 1000, path.join(root, set, C.id, '_rigtest.png'), `/${set}/${C.id}`, C.prefix, C.prefix); await browser.close(); server.close(); process.exit(0); }
const face = args.indexOf('--face');
if (face >= 0) {
  const v = args[face + 1];
  for (const C of list) await shot(`mode=face&v=${v}&${args[face + 2] || ''}`, 900, 900, path.join(root, set, C.id, `_face_${v}.png`), `/${set}/${C.id}`, C.prefix, C.label);
} else {
  if (!lineupOnly) for (const C of list) { await shot('mode=sheet', 1600, 1000, path.join(root, set, C.id, 'preview.png'), `/${set}/${C.id}`, C.prefix, C.label); console.log('preview', C.id); }
  if (!filter || lineupOnly) {
    const all = (set === 'female' ? FEMALES : MALES).map(c => ({ dir: `/${set}/${c.id}`, prefix: c.prefix, name: c.prefix }));
    await shot('mode=lineup&items=' + encodeURIComponent(JSON.stringify(all)), 2200, 900, path.join(root, set, '_lineup.png'));
    console.log('lineup');
  }
}
await browser.close(); server.close();
