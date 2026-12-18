// qa_contacts.mjs: the contact audit of a scene, before any render (user 2026-12-18: "the engine must tell me, I must not hunt for it").
//   node qa_contacts.mjs <scene>      -> prints the scene's SceneCollision.plan lines (KEY_INTO_PROP + detour) and window.QA().contacts
//   exit code 1 if any contact interval remains (a part inside a prop by more than 4 mm), so a render script can refuse to start.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url), here = path.dirname(fileURLToPath(import.meta.url)), NM = path.join(here, '../../engine3/node_modules');
const { chromium } = require(NM + '/playwright');
const name = process.argv[2]; if (!name) { console.log('usage: node qa_contacts.mjs <scene>'); process.exit(2); }
const expand = s => s.replace(/^\/\/#include (\S+)\s*$/gm, (_, f) => expand(fs.readFileSync(path.join(here, f), 'utf8')));
const page0 = `<!doctype html><html><body><canvas id="c" width="1920" height="1080"></canvas>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
${fs.readFileSync(path.join(here, 'core/engine.js'), 'utf8')}
${expand(fs.readFileSync(path.join(here, 'scenes', name + '.js'), 'utf8')).replace(/window\.READY = true;/, 'window.__eval = s => eval(s); window.READY = true;')}
</script></body></html>`;
const srv = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]); if (u === '/p.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(page0); return; }
  let f = u.startsWith('/three/') ? path.join(NM, 'three', u.slice(7)) : path.join(here, u)
  if (u.startsWith('/scenes/lib/') && !fs.existsSync(f)) f = path.join(here, '../../engine3', u);   /* the approved 2D rigs (engine3/scenes/lib) for Card2D */ fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); res.end(d); }); }).listen(0);
const exe = fs.existsSync(chromium.executablePath()) ? undefined : '/opt/pw-browsers/chromium';
const b = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message)); p.on('console', m => console.log('[page]', m.text()));
await p.goto(`http://localhost:${srv.address().port}/p.html`, { waitUntil: 'commit' }); await p.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
if (process.argv[3]) { console.log(JSON.stringify(await p.evaluate(e => window.__eval(e), process.argv[3]), null, 0)); await b.close(); srv.close(); process.exit(0); }   // debug: evaluate an expression in the page
const r = await p.evaluate(() => window.QA ? window.QA() : null);
await b.close(); srv.close();
if (!r) { console.log('scene has no window.QA'); process.exit(0); }
console.log('PLAN', r.plan.length ? '\n  ' + r.plan.join('\n  ') : 'nothing'); console.log('CONTACTS', r.contacts.length ? '\n  ' + r.contacts.join('\n  ') : 'clean');
process.exit(r.contacts.length ? 1 : 0);
