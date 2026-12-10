// Render scene.html frames with headless Chromium and encode with ffmpeg.
// node render.mjs out.mp4 [f0] [f1]        -> video (30 fps)
// node render.mjs --stills outdir t1 t2 ... -> PNG stills at times (s)
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = (() => { for (const p of ['playwright', '../../engine3/node_modules/playwright', '/Users/sultan/Desktop/Possiblo 2.0/possiblo_engine/node_modules/playwright']) { try { return require(p); } catch (e) {} } throw new Error('playwright not found: run bash setup.sh'); })();
const here = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on('console', m => console.log('[page]', m.text()));
page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.goto('file://' + path.join(here, process.env.PAGE || 'scene.html'));
await page.waitForFunction(() => window.READY === true);
const DUR = await page.evaluate(() => window.DUR);

const args = process.argv.slice(2);
if (args[0] === '--stills') {
  const dir = args[1]; fs.mkdirSync(dir, { recursive: true });
  for (const ts of args.slice(2)) {
    const url = await page.evaluate(t => { renderFrame(+t); return document.getElementById('c').toDataURL('image/png'); }, ts);
    fs.writeFileSync(path.join(dir, `t_${ts}.png`), Buffer.from(url.split(',')[1], 'base64'));
  }
  await browser.close();
  process.exit(0);
}
const out = args[0];
const f0 = +(args[1] ?? 0), f1 = +(args[2] ?? Math.round(DUR * FPS));
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now();
for (let f = f0; f < f1; f++) {
  const url = await page.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.96); }, f / FPS);
  const buf = Buffer.from(url.split(',')[1], 'base64');
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (f % 30 === 0) console.log(`frame ${f}/${f1}  ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('done', out);
