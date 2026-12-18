// node botza-preview.mjs [--flat]  ->  ../botza/preview.png
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { fileURLToPath } from 'node:url'; import { chromium } from 'playwright-core';
const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.join(here, '..');
const flat = process.argv.includes('--flat');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const f = u.startsWith('/node_modules/') || u.endsWith('.html') ? path.join(here, u) : path.join(root, u);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
}).listen(0, '127.0.0.1'); await new Promise(r => server.once('listening', r));
const exe = path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe');
const browser = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1800, height: 1000 } });
page.on('pageerror', e => console.error('pageerror', e.message)); page.on('console', m => m.type() === 'error' && console.error(m.text()));
await page.goto(`http://127.0.0.1:${server.address().port}/botza-preview.html?flat=${flat ? 1 : 0}`);
await page.waitForFunction(() => window.ready); await page.evaluate(() => window.run());
const out = path.join(root, 'botza', flat ? '_preview_flat.png' : 'preview.png'); await page.screenshot({ path: out }); console.log(out);
await browser.close(); server.close();
