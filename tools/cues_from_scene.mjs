// Exact sound sync from the finished studio scenes: builds and loads each chunk scene page (engines/descent/studio,
// no frame rendering), reads SCENE.cues ([[t, name], ...], chunk time in seconds) and SCENE.duration, and writes them to
// film/<slug>/sound/scene_cues.json; then tools/cues_from_scene.py turns them into film/<slug>/sound/cNN_cues.yml.
// A chunk scene is engines/descent/studio/scenes/<slug>_cNN.js (or cNN.js) and returns `cues` from build().
//   node tools/cues_from_scene.mjs film/<slug> [1-13]
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const studio = path.join(root, 'engines/descent/studio');
const require = createRequire(path.join(root, 'engines/descent/package.json'));
const { chromium } = require('playwright');
const [fdir, spec = '1-13'] = process.argv.slice(2);
if (!fdir) { console.log('usage: node tools/cues_from_scene.mjs film/<slug> [1-13]'); process.exit(1); }
const slug = path.basename(path.resolve(fdir));
const [a, b] = spec.includes('-') ? spec.split('-').map(Number) : [+spec, +spec];
const exe = ['/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find(f => fs.existsSync(f));
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const outp = path.join(root, fdir, 'sound', 'scene_cues.json');
fs.mkdirSync(path.dirname(outp), { recursive: true });
const all = fs.existsSync(outp) ? JSON.parse(fs.readFileSync(outp, 'utf8')) : {};
for (let n = a; n <= b; n++) {
  const c = 'c' + String(n).padStart(2, '0');
  const name = [`${slug}_${c}`, c].find(s => fs.existsSync(path.join(studio, 'scenes', s + '.js')));
  if (!name) { console.log(c, 'no scene'); continue; }
  execFileSync(process.execPath, [path.join(studio, 'build.mjs'), name], { stdio: 'inherit' });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', e => console.log(`[${name} pageerror]`, e.message));
  try {
    await page.goto('file://' + path.join(studio, 'out', name + '.html'), { waitUntil: 'load', timeout: 600000 });
    await page.waitForSelector('canvas[data-ready="1"]', { timeout: 600000 });
    const r = await page.evaluate(() => ({ DUR: SCENE.duration, CUES: SCENE.cues || null }));
    all[c] = r; console.log(c, 'DUR', r.DUR, 'CUES', r.CUES ? r.CUES.length : 'none');
  } catch (e) { console.log(c, 'failed:', e.message); }
  await page.close();
}
await browser.close();
fs.writeFileSync(outp, JSON.stringify(all, null, 1));
execFileSync('python3', [path.join(root, 'tools/cues_from_scene.py'), fdir], { stdio: 'inherit' });
