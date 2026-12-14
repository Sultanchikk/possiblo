// web3d renderer: builds a scene page (core/engine.js + scenes/<name>.js) in memory and renders it in headless Chromium.
//   node render3d.mjs <scene> out.mp4 [f0] [f1]        -> video, 30 fps (frames f0..f1-1, default the whole DUR)
//   node render3d.mjs <scene> --stills dir t1 t2 ...   -> PNG stills at times t (seconds)
//   node render3d.mjs <scene> --frames dir f0 f1       -> PNG sequence
//   STYLE=B|C|D node render3d.mjs ...                -> same, through the art-style test layer lib/style.js
// <scene> = a name in scenes/ (metro, street, ...) or a path to a standalone .html (legacy/gym.html).
// GPU: Metal on macOS; software GL (SwiftShader) elsewhere, e.g. in the cloud (GL=soft forces it on a Mac). Split long renders with render_par.sh.
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const NM = path.join(here, 'node_modules');
const { chromium } = require(NM + '/playwright-core');
const FPS = 30;
const [sceneArg, ...args] = process.argv.slice(2);
if (!sceneArg) { console.log('usage: node render3d.mjs <scene> (out.mp4 [f0] [f1] | --stills dir t... | --frames dir f0 f1)'); process.exit(1); }

export function buildPage(name) {
  const core = fs.readFileSync(path.join(here, 'core/engine.js'), 'utf8');
  const expand = (src) => src.replace(/^\/\/#include (\S+)\s*$/gm, (_, f) => expand(fs.readFileSync(path.join(here, f), 'utf8')));   // '//#include sets/forge.js' pulls a shared file into the page
  let sc = expand(fs.readFileSync(path.join(here, 'scenes', name + '.js'), 'utf8'));
  if (process.env.STYLE && process.env.STYLE !== 'A') sc += `\n// ================================================================ style test layer\nconst STYLE_NAME = '${process.env.STYLE}';\n` + fs.readFileSync(path.join(here, 'lib/style.js'), 'utf8');   // STYLE=B|C|D: art-style tests (lib/style.js); unset = the film's look
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head>
<body><canvas id="c" width="1280" height="720"></canvas>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
${core}
// ================================================================ scene: ${name}
${sc}
</script></body></html>`;
}
const isHtml = sceneArg.endsWith('.html');
const viewing=args[0]==='--view';
const page0 = isHtml ? null : buildPage(sceneArg).replace('</body>',()=> (viewing?fs.readFileSync('controls.html','utf8'):'')+'</body>');
const TYPES = { '.wav': 'audio/wav', '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/__scene.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(page0); return; }
  const f = u.startsWith('/three/') ? path.join(NM, 'three', u.slice(7)) : path.join(here, u);
  if(!f.startsWith(here+path.sep)){res.writeHead(403);res.end();return;}
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
});
await new Promise(ok=>srv.listen(viewing?8415:0,'127.0.0.1',ok));
const port = srv.address().port;
if(viewing) {console.log('http://127.0.0.1:8415/__scene.html');await new Promise(()=>{});}
const gpu = process.platform === 'darwin' && process.env.GL !== 'soft' ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] : ['--use-gl=angle', '--use-angle=swiftshader'];
const exe = fs.existsSync(chromium.executablePath()) ? undefined : (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);   // cloud box: preinstalled browser when the npm playwright is a newer build
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || (process.platform==='linux' ? await require('@sparticuz/chromium').executablePath() : undefined), ...(process.platform==='darwin'&&!process.env.CHROME_PATH?{channel:'chrome'}:{}), args: ['--no-sandbox',...gpu, '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('console', m => console.log('[page]', m.text()));
page.on('pageerror', e => console.log('[pageerror]', e.message, (e.stack || '').split('\n').slice(1, 3).join(' | ')));
await page.goto(`http://127.0.0.1:${port}/${isHtml ? path.relative(here, path.resolve(sceneArg)) : '__scene.html'}`);
await page.waitForFunction(() => window.READY === true, null, { timeout: +(process.env.READY_TIMEOUT || 300000) });
const DUR = await page.evaluate(() => window.DUR);
const grab = async (t, type, q) => { const url = await page.evaluate(([t, type, q]) => { renderFrame(t); return document.getElementById('c').toDataURL(type, q); }, [t, type, q]); return Buffer.from(url.split(',')[1], 'base64'); };
const t0 = Date.now();
if (args[0] === '--stills') {
  fs.mkdirSync(args[1], { recursive: true });
  for (const ts of args.slice(2)) {
    const [seconds,angle]=ts.split('@')
    if(!Number.isFinite(+seconds)||(angle!==undefined&&!Number.isFinite(+angle)))throw Error('Expected seconds or seconds@radians')
    await page.evaluate(a=>{window.orbitZ=a},angle===undefined?null:+angle)
    fs.writeFileSync(path.join(args[1], `t_${ts}.png`), await grab(+seconds, 'image/png'))
  }
} else if (args[0] === '--frames') {
  fs.mkdirSync(args[1], { recursive: true });
  for (let f = +args[2]; f < +args[3]; f++) { fs.writeFileSync(path.join(args[1], `f${String(f).padStart(4, '0')}.png`), await grab(f / FPS, 'image/png')); if (f % 30 === 0) console.log(`frame ${f}  ${((Date.now() - t0) / 1000).toFixed(1)}s`); }
} else {
  const out = args[0], f0 = +(args[1] ?? 0), f1 = +(args[2] ?? Math.round(DUR * FPS));
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) {
    const buf = await grab(f / FPS, 'image/jpeg', 0.95);
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 30 === 0) console.log(`frame ${f}/${f1}  ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}
console.log('done', ((Date.now() - t0) / 1000).toFixed(1) + 's');
await browser.close(); srv.close();

