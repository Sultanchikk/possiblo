// Render frames of a built chapter page with headless Chromium.
//   node proto/lib/render.mjs <page.html> <outdir> --frames a:b      -> outdir/f_00000.jpg ... (global frame numbers, 30 fps)
//   node proto/lib/render.mjs <page.html> <outdir> --stills t1 t2 .. -> outdir/t_<t>.png (full size)
// No --gpu in the cloud (software GL gives the same picture). Use render_par.py to split a chapter over all cores.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = (() => { for (const p of ['playwright', '../../engine3/node_modules/playwright']) { try { return require(p); } catch (e) {} } throw new Error('playwright not found: run bash setup.sh'); })();
const [page0, dir, mode, ...rest] = process.argv.slice(2); fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on('console', m => console.log('[page]', m.text())); page.on('pageerror', e => { console.log('[pageerror]', e.message); process.exitCode = 2; });
await page.goto('file://' + path.resolve(page0)); await page.waitForFunction(() => window.READY === true);
const shot = async (t, fmt) => { const url = await page.evaluate(([t, f]) => { renderFrame(+t); return document.getElementById('c').toDataURL(f, 0.95); }, [t, fmt]); return Buffer.from(url.split(',')[1], 'base64'); };
if (mode === '--stills') { for (const t of rest) fs.writeFileSync(path.join(dir, `t_${(+t).toFixed(2)}.png`), await shot(t, 'image/png')); }
else { const [a, b] = rest[0].split(':').map(Number); const t0 = Date.now();
  for (let f = a; f <= b; f++) { fs.writeFileSync(path.join(dir, `f_${String(f).padStart(5, '0')}.jpg`), await shot(f / 30, 'image/jpeg')); if ((f - a) % 30 === 0) console.log(`frame ${f} ${((Date.now() - t0) / 1000).toFixed(0)}s`); } }
await browser.close();
