// Exact sound sync from the finished web3d scenes: loads each chunk scene page (same page as proto/web3d/render3d.mjs,
// no frame rendering), reads window.CUES ([[t, name], ...], chunk time in seconds) and window.DUR, and writes them to
// film/<slug>/sound/scene_cues.json; then tools/cues_from_scene.py turns them into film/<slug>/sound/cNN_cues.yml.
//   node tools/cues_from_scene.mjs film/<slug> [1-13]
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const here = path.join(root, 'proto/web3d');
const NM = path.join(root, 'engine3/node_modules');
const { chromium } = require(NM + '/playwright');
const [fdir, spec = '1-13'] = process.argv.slice(2);
if (!fdir) { console.log('usage: node tools/cues_from_scene.mjs film/<slug> [1-13]'); process.exit(1); }
const [a, b] = spec.includes('-') ? spec.split('-').map(Number) : [+spec, +spec];

function buildPage(name) {   // as render3d.mjs buildPage
  const core = fs.readFileSync(path.join(here, 'core/engine.js'), 'utf8');
  const expand = (src) => src.replace(/^\/\/#include (\S+)\s*$/gm, (_, f) => expand(fs.readFileSync(path.join(here, f), 'utf8')));
  const sc = expand(fs.readFileSync(path.join(here, 'scenes', name + '.js'), 'utf8'));
  return `<!doctype html><html><head><meta charset="utf-8"></head><body><canvas id="c" width="1920" height="1080"></canvas>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
${core}
${sc}
</script></body></html>`;
}
let page0 = '';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/__scene.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(page0); return; }
  const f = u.startsWith('/three/') ? path.join(NM, 'three', u.slice(7)) : path.join(here, u);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
}).listen(0);
const port = srv.address().port;
const exe = fs.existsSync(chromium.executablePath()) ? undefined : (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const browser = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const outp = path.join(root, fdir, 'sound', 'scene_cues.json');
const all = fs.existsSync(outp) ? JSON.parse(fs.readFileSync(outp, 'utf8')) : {};
for (let n = a; n <= b; n++) {
  const name = 'c' + String(n).padStart(2, '0');
  if (!fs.existsSync(path.join(here, 'scenes', name + '.js'))) { console.log(name, 'no scene'); continue; }
  page0 = buildPage(name);
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', e => console.log(`[${name} pageerror]`, e.message));
  try {
    await page.goto(`http://localhost:${port}/__scene.html`);
    await page.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
    const r = await page.evaluate(() => ({ DUR: window.DUR, CUES: window.CUES || null }));
    all[name] = r; console.log(name, 'DUR', r.DUR, 'CUES', r.CUES ? r.CUES.length : 'none');
  } catch (e) { console.log(name, 'failed:', e.message); }
  await page.close();
}
await browser.close(); srv.close();
fs.writeFileSync(outp, JSON.stringify(all, null, 1));
execFileSync('python3', [path.join(root, 'tools/cues_from_scene.py'), fdir], { stdio: 'inherit' });
