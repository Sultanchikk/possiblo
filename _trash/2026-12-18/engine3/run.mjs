// Possiblo engine3 runner: serves the engine over local http, drives headless Chromium, writes frames.
// node run.mjs <scene> <outdir> [--frames a:b] (film is 30 fps) [--w 1920 --h 1080] [--gpu]   (default: software GL = same as the cloud)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright'; import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const A = process.argv.slice(2); const opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : (A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : true); };
const scene = A[0], outdir = path.resolve(A[1] || 'out'); fs.mkdirSync(outdir, { recursive: true });
const W = +opt('w', 1920), H = +opt('h', 1080), SS = +opt('ss', 2); const [f0, f1] = String(opt('frames', '0:0')).split(':').map(Number);
const MIME = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(0, res)); const port = srv.address().port;
const args = opt('gpu', false) ? ['--ignore-gpu-blocklist', '--enable-gpu'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-gl=angle'];
const exe = process.env.PW_CHROMIUM;   // offline bundle: path to the shipped chrome-headless-shell
const SYS_CHROME = '/opt/pw-browsers/chromium';   // cloud box: Chromium preinstalled for an older Playwright; used when this Playwright's own browser is not downloaded
const br = await chromium.launch({ args, ...(exe ? { executablePath: exe } : {}) }).catch(e => {
  if (exe || !/Executable doesn't exist/.test(e.message) || !fs.existsSync(SYS_CHROME)) throw e;
  console.log('[run] Playwright browser not installed; using ' + SYS_CHROME); return chromium.launch({ args, executablePath: SYS_CHROME }); }); const pg = await br.newPage({ viewport: { width: W, height: H } });
pg.on('console', m => { const t = m.text(); if (!t.includes('GPU stall')) console.log('[page]', t); }); pg.on('pageerror', e => console.log('[pageerror]', e.message));
await pg.goto(`http://localhost:${port}/core/render.html${opt("dbg", false) ? "?dbg" : ""}`); await pg.waitForFunction('window.ENGINE_READY === true');
const info = await pg.evaluate(async ([s, W, H, SS]) => window.E.load(s, W, H, SS), [scene, W, H, SS]); console.log('scene', scene, JSON.stringify(info));
const t0 = Date.now();
for (let f = f0; f <= f1; f++) {
  const t1 = Date.now(); const url = await pg.evaluate(f => window.E.frame(f), f);
  fs.writeFileSync(path.join(outdir, `f_${String(f).padStart(5, '0')}.png`), Buffer.from(url.split(',')[1], 'base64'));
  console.log(`frame ${f} ${(Date.now() - t1)} ms`);
}
console.log(`total ${((Date.now() - t0) / 1000).toFixed(1)} s`); await br.close(); srv.close();
