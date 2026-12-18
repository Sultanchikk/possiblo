// Abandoned metro station at night, built from scratch: Kirito in a moonlight shaft from a broken ceiling grate.
// Stills: t=0 wide along the platform, t=1 low close, t=2 face close-up, t=3 station sign head-on (orientation check).
scene.background = hex('#040709'); scene.fog = new THREE.FogExp2(hex('#0e1c22'), 0.028);
K_BLIND = false;   // user, 2026-12-10: no blindfold in this scene, real eyes instead
K_FACE = [[[0, 'calm']], [], [[0, 0.15, 0.35]]];

// Kirito stands at the platform edge in the moonlight shaft, face tilted up, hands in the hoodie pocket
HOME.K = [V3(-1.75, 15.1, 1.0), -1.2];
const KSTAND = P({ twist: 0.04, lean: 0.0, hz: 0.84, hp: -0.14, hyw: 0.1, hr: -0.05, roll: 0.0, LF: [0.04, 0.12], RF: [-0.05, -0.12], LH: [0.15, 0.06, 0.97], RH: [0.15, -0.06, 0.97], idle: 0, poleL: [-0.4, 1, -0.4], poleR: [-0.4, -1, -0.4] });
KEYS = { K: [[0, KSTAND], [10, KSTAND]] };

// ---------------------------------------------------------------- abandoned metro station set (built from scratch, no reference)
// cross-section: left wall XW, platform edge XP (platform top PZ), track centre TX, right wall XE; vault springs at VZ
const XW = -7.0, XE = 2.7, XP = -0.95, PZ = 1.0, TX = 0.55, VC = (XW + XE) / 2, VR = (XE - XW) / 2, VZ = 3.8;
const L0 = -4, L1 = 50, LM = (L0 + L1) / 2, LL = L1 - L0, TY0 = 19, TL = 19;
const vaultZ = x => VZ + Math.sqrt(Math.max(VR * VR - (x - VC) ** 2, 0));
const HOLE = V3(-2.15, 13.75, VZ + VR), SPOT = V3(-1.75, 15.1, PZ);
const MOONP = HOLE.clone().add(HOLE.clone().sub(SPOT).multiplyScalar(0.75));
const RIPPLES = [], FIX = [];

// ---- painted textures
const GRAF = ['#ff4aa8', '#4ae0ff', '#ffd23a', '#8aff5a', '#ff7a3a', '#b48aff'];
function graffiti(c, r, x, y, s) {
  const col = GRAF[(r() * GRAF.length) | 0], col2 = GRAF[(r() * GRAF.length) | 0], n = 3 + (r() * 4 | 0), L = [];
  c.save(); c.translate(x, y); c.rotate((r() - 0.5) * 0.25); c.lineJoin = 'round';
  let px = 0; for (let i = 0; i < n; i++) { const w = s * (0.55 + r() * 0.5), h = s * (0.85 + r() * 0.5); L.push([px, -h / 2 + (r() - 0.5) * s * 0.35, w, h, r()]); px += w * 0.8; }
  const path = () => { c.beginPath(); for (const [lx, ly, w, h] of L) c.roundRect(lx, ly, w, h, w * 0.38); };
  c.save(); c.translate(s * 0.14, s * 0.12); path(); c.fillStyle = '#1a1020'; c.fill(); c.restore();
  path(); c.lineWidth = s * 0.17; c.strokeStyle = '#140c18'; c.stroke(); const gg = c.createLinearGradient(0, -s, 0, s); gg.addColorStop(0, col); gg.addColorStop(1, col2); c.fillStyle = gg; c.fill();
  path(); c.lineWidth = s * 0.05; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke();
  for (const [lx, ly, w, h, k] of L) { c.fillStyle = '#140c18'; if (k < 0.5) c.fillRect(lx + w * 0.42, ly + h * 0.28, w * 0.16, h * 0.44); else c.fillRect(lx + w * 0.3, ly + h * 0.55, w * 0.7, h * 0.12);
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(lx + w * 0.3, ly + h * 0.2, w * 0.12, h * 0.05, -0.4, 0, 7); c.fill(); }
  c.strokeStyle = col2; c.lineWidth = 2.5; for (let i = 0; i < 6; i++) { const dx = r() * px; c.beginPath(); c.moveTo(dx, s * 0.45); c.lineTo(dx, s * 0.6 + r() * s * 0.8); c.stroke(); }
  c.restore();
}
function tag(c, r, x, y, s) { c.save(); c.strokeStyle = r() < 0.6 ? '#141018' : GRAF[(r() * 6) | 0]; c.lineWidth = 2 + r() * 2.5; c.lineCap = 'round'; c.beginPath(); let px = x, py = y; c.moveTo(px, py);
  for (let i = 0; i < 7; i++) { const nx = px + s * (0.2 + r() * 0.3), ny = y + (r() - 0.5) * s * 0.8; c.quadraticCurveTo(px + (r() - 0.5) * s, py - s * 0.7 * r(), nx, ny); px = nx; py = ny; } c.stroke(); c.restore(); }
function poster(c, r, x, y) { const w = 170, h = 230; c.fillStyle = '#23282a'; c.fillRect(x - 9, y - 9, w + 18, h + 18); c.fillStyle = '#4a5052'; c.fillRect(x - 9, y - 9, w + 18, 4);
  const pal = [['#e8a070', '#3a5a7a'], ['#d8cc70', '#8a3a4a'], ['#70c0b8', '#d85a5a']][(r() * 3) | 0];
  c.fillStyle = pal[0]; c.fillRect(x, y, w, h); c.fillStyle = pal[1]; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.38, w * 0.27, 0, 7); c.fill();
  for (let k = 0; k < 5; k++) c.fillRect(x + 14, y + h * 0.72 + k * 12, (w - 28) * (k === 4 ? 0.5 : 1), 6);
  c.fillStyle = 'rgba(210,214,196,.4)'; c.fillRect(x, y, w, h);
  c.fillStyle = '#6e7c76'; c.beginPath(); c.moveTo(x + w, y + h * 0.45); c.lineTo(x + w * 0.55, y + h); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,250,230,.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w, y + h * 0.45); c.lineTo(x + w * 0.55, y + h); c.stroke(); }
function tileTex(seed, o = {}) { return texCanvas(1024, 512, (c, w, h) => { const r = rng(seed);
  c.fillStyle = '#6e7c76'; c.fillRect(0, 0, w, h);
  const tw = 34, th = 17, base = o.base || [214, 228, 218];
  for (let y = 0; y < h; y += th) for (let x = ((y / th) % 2) ? -tw / 2 : 0; x < w; x += tw) {
    if (r() < (o.miss ?? 0.04)) { c.fillStyle = '#4c5852'; c.fillRect(x, y, tw, th); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, y, tw, 4); continue; }
    const k = 0.84 + r() * 0.16; c.fillStyle = `rgb(${base[0] * k | 0},${base[1] * k | 0},${base[2] * k | 0})`; c.fillRect(x + 1.5, y + 1.5, tw - 3, th - 3);
    c.fillStyle = 'rgba(255,255,255,.42)'; c.fillRect(x + 3, y + 3, tw - 10, 2); }
  if (o.band) { const by = o.bandY; c.fillStyle = o.band; c.fillRect(0, by, w, 34); c.fillStyle = 'rgba(0,0,0,.28)'; for (let x = 0; x < w; x += 34) c.fillRect(x, by, 1.5, 34); c.fillRect(0, by + 16, w, 1.5); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(0, by + 2, w, 3);
    for (let i = 0; i < 12; i++) { c.fillStyle = '#4c5852'; c.fillRect(r() * w, by + (r() < 0.5 ? 0 : 17), 34, 17); } }
  for (const px of (o.posters || [])) poster(c, r, px, h * 0.22);
  let gg = c.createLinearGradient(0, h, 0, h * (o.grimeTop ?? 0.35)); gg.addColorStop(0, 'rgba(30,36,24,.92)'); gg.addColorStop(1, 'rgba(30,36,24,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
  gg = c.createLinearGradient(0, 0, 0, h * 0.22); gg.addColorStop(0, 'rgba(26,30,28,.65)'); gg.addColorStop(1, 'rgba(26,30,28,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { const x = r() * w, y0 = r() * h * 0.3, L = h * (0.3 + r() * 0.6), ww = 3 + r() * 11; gg = c.createLinearGradient(0, y0, 0, y0 + L); gg.addColorStop(0, 'rgba(96,70,34,.55)'); gg.addColorStop(1, 'rgba(96,70,34,0)'); c.fillStyle = gg; c.fillRect(x, y0, ww, L); }
  c.strokeStyle = 'rgba(16,20,16,.75)'; c.lineWidth = 1.7; for (let i = 0; i < 8; i++) { let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (r() - 0.5) * 40; y += (r() - 0.3) * 30; c.lineTo(x, y); } c.stroke(); }
  for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${50 + r() * 40 | 0},${104 + r() * 60 | 0},${44 + r() * 24 | 0},${0.45 + r() * 0.45})`; c.beginPath(); c.arc(r() * w, h - r() * r() * 80, 4 + r() * 13, 0, 7); c.fill(); }
  for (let i = 0; i < (o.graf || 0); i++) graffiti(c, r, 30 + r() * (w - 330), h * (o.grafY ?? 0.62) + (r() - 0.5) * h * 0.18, 42 + r() * 40);
  for (let i = 0; i < (o.tags || 0); i++) tag(c, r, r() * w * 0.9, h * (0.35 + r() * 0.5), 30 + r() * 30);
}); }
function signTex(txt) { return texCanvas(1024, 224, (c, w, h) => { const r = rng(txt.length * 7);
  c.fillStyle = '#9aa4a4'; c.fillRect(0, 0, w, h); c.fillStyle = '#1e3266'; c.fillRect(10, 10, w - 20, h - 20);
  c.strokeStyle = '#e8eef0'; c.lineWidth = 5; c.strokeRect(24, 24, w - 48, h - 48);
  c.fillStyle = '#eef2f0'; c.font = 'bold 128px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 6);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${120 + r() * 50 | 0},${60 + r() * 20 | 0},20,${0.3 + r() * 0.5})`; c.beginPath(); c.arc(r() * w, r() < 0.5 ? r() * 30 : h - r() * 30, 3 + r() * 9, 0, 7); c.fill(); }
  const gg = c.createLinearGradient(0, h * 0.4, 0, h); gg.addColorStop(0, 'rgba(90,60,30,0)'); gg.addColorStop(1, 'rgba(90,60,30,.55)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
  tag(c, r, w * 0.62, h * 0.7, 60); c.fillStyle = '#6e7c76'; c.beginPath(); c.moveTo(w, h * 0.55); c.lineTo(w - 70, h); c.lineTo(w, h); c.fill(); }); }

function trainSide(seed) { return texCanvas(2048, 512, (c, w, h) => { const r = rng(seed);
  c.fillStyle = '#d4cbae'; c.fillRect(0, 0, w, h); c.fillStyle = '#3c7876'; c.fillRect(0, h * 0.6, w, h * 0.4); c.fillStyle = '#a8423a'; c.fillRect(0, h * 0.565, w, h * 0.035);
  c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, h * 0.05, w, 3); for (let x = 128; x < w; x += 256) c.fillRect(x, 0, 2, h);
  for (let x = 20; x < w; x += 46) { c.fillStyle = 'rgba(40,30,20,.35)'; c.beginPath(); c.arc(x, h * 0.075, 2.5, 0, 7); c.fill(); }
  const doors = [0.16, 0.5, 0.84], DW = 150;
  for (let i = 0; i < 4; i++) { const a = i === 0 ? 0 : doors[i - 1] * w + DW / 2 + 10, b = i === 3 ? w : doors[i] * w - DW / 2 - 10, n = Math.max(1, Math.round((b - a) / 240));
    for (let k = 0; k < n; k++) { const ww = (b - a) / n, x = a + k * ww + 22, wy = h * 0.16, wh = h * 0.32, wd = ww - 44;
      c.fillStyle = '#2a3236'; c.beginPath(); c.roundRect(x - 5, wy - 5, wd + 10, wh + 10, 16); c.fill();
      let gg = c.createLinearGradient(x, wy, x + wd, wy + wh); gg.addColorStop(0, '#2c4048'); gg.addColorStop(0.5, '#162228'); gg.addColorStop(1, '#0c1418'); c.fillStyle = gg; c.beginPath(); c.roundRect(x, wy, wd, wh, 12); c.fill();
      c.fillStyle = 'rgba(200,230,240,.22)'; c.beginPath(); c.moveTo(x + wd * 0.15, wy); c.lineTo(x + wd * 0.35, wy); c.lineTo(x + wd * 0.15, wy + wh); c.lineTo(x - wd * 0.05, wy + wh); c.fill();
      const q = r(); if (q < 0.25) { c.strokeStyle = 'rgba(220,240,250,.6)'; c.lineWidth = 1.5; const cx = x + wd * (0.3 + r() * 0.4), cy = wy + wh * (0.3 + r() * 0.4); for (let j = 0; j < 9; j++) { const a2 = j * 0.7 + r(); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a2) * wd * 0.4, cy + Math.sin(a2) * wh * 0.6); c.stroke(); } }
      else if (q < 0.35) { c.fillStyle = '#05080a'; c.beginPath(); c.moveTo(x + wd * 0.2, wy + wh * 0.1); for (let j = 0; j < 12; j++) { const a2 = j / 12 * 6.28; c.lineTo(x + wd * 0.45 + Math.cos(a2) * wd * (0.15 + r() * 0.2), wy + wh * 0.5 + Math.sin(a2) * wh * (0.2 + r() * 0.25)); } c.fill(); }
      gg = c.createLinearGradient(0, wy + wh, 0, wy + wh + 90); gg.addColorStop(0, 'rgba(140,70,30,.6)'); gg.addColorStop(1, 'rgba(140,70,30,0)'); c.fillStyle = gg; for (let j = 0; j < 3; j++) c.fillRect(x + r() * wd, wy + wh, 5 + r() * 8, 60 + r() * 60); } }
  for (const d of doors) { const x = d * w - DW / 2, y0 = h * 0.1, y1 = h * 0.97;
    c.fillStyle = '#262c2e'; c.fillRect(x - 6, y0 - 6, DW + 12, y1 - y0 + 6);
    if (d === 0.5) { const gg = c.createLinearGradient(x, y0, x + DW, y1); gg.addColorStop(0, '#16382a'); gg.addColorStop(1, '#040a08'); c.fillStyle = gg; c.fillRect(x, y0, DW, y1 - y0);
      c.fillStyle = 'rgba(120,255,170,.35)'; c.fillRect(x + DW * 0.62, y0 + 10, 6, y1 - y0 - 30); c.fillStyle = '#0a1a14'; c.beginPath(); c.roundRect(x + 10, y1 - 150, DW * 0.5, 60, 10); c.fill();
      c.fillStyle = '#d4cbae'; c.fillRect(x - 40, y0, 34, y1 - y0); }
    else { for (const s of [0, 1]) { const dx = x + s * DW / 2; c.fillStyle = '#d4cbae'; c.fillRect(dx + 2, y0, DW / 2 - 4, (y1 - y0) * 0.55); c.fillStyle = '#3c7876'; c.fillRect(dx + 2, y0 + (y1 - y0) * 0.55, DW / 2 - 4, (y1 - y0) * 0.45);
      c.fillStyle = '#121c20'; c.beginPath(); c.roundRect(dx + 12, y0 + 18, DW / 2 - 24, (y1 - y0) * 0.42, 8); c.fill(); c.fillStyle = 'rgba(200,230,240,.2)'; c.fillRect(dx + 16, y0 + 22, 8, (y1 - y0) * 0.38); } } }
  c.fillStyle = '#1e2a2a'; c.font = 'bold 44px Arial, sans-serif'; c.fillText('0 7 3', 0.31 * w, h * 0.54); c.beginPath(); c.arc(0.69 * w, h * 0.5, 22, 0, 7); c.lineWidth = 6; c.strokeStyle = '#a8423a'; c.stroke();
  graffiti(c, r, 0.04 * w, h * 0.8, 70); graffiti(c, r, 0.57 * w, h * 0.79, 62); tag(c, r, 0.25 * w, h * 0.74, 50); tag(c, r, 0.9 * w, h * 0.3, 40);
  let gg = c.createLinearGradient(0, h, 0, h * 0.6); gg.addColorStop(0, 'rgba(40,30,20,.85)'); gg.addColorStop(1, 'rgba(40,30,20,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(${150 + r() * 40 | 0},${70 + r() * 30 | 0},30,${0.25 + r() * 0.4})`; c.beginPath(); c.ellipse(r() * w, h * (0.55 + r() * 0.45), 4 + r() * 18, 3 + r() * 8, 0, 0, 7); c.fill(); }
}); }
const trainFront = () => texCanvas(512, 512, (c, w, h) => { const r = rng(91);
  c.fillStyle = '#d4cbae'; c.fillRect(0, 0, w, h); c.fillStyle = '#3c7876'; c.fillRect(0, h * 0.6, w, h * 0.4); c.fillStyle = '#a8423a'; c.fillRect(0, h * 0.565, w, h * 0.035);
  c.fillStyle = '#20282a'; c.beginPath(); c.roundRect(150, 14, 212, 44, 6); c.fill(); c.fillStyle = '#c8e0a0'; c.font = 'bold 30px Arial, sans-serif'; c.textAlign = 'center'; c.fillText('ДЕПО', 256, 47);
  for (const [x0, cr] of [[34, true], [266, false]]) { c.fillStyle = '#2a3236'; c.beginPath(); c.roundRect(x0 - 6, 66, 224, 178, 18); c.fill();
    const gg = c.createLinearGradient(x0, 72, x0 + 210, 236); gg.addColorStop(0, '#30464e'); gg.addColorStop(1, '#0a1216'); c.fillStyle = gg; c.beginPath(); c.roundRect(x0, 72, 212, 166, 14); c.fill();
    c.fillStyle = 'rgba(210,235,245,.25)'; c.beginPath(); c.moveTo(x0 + 40, 72); c.lineTo(x0 + 80, 72); c.lineTo(x0 + 20, 238); c.lineTo(x0 - 10, 238); c.fill();
    if (cr) { c.strokeStyle = 'rgba(230,245,250,.7)'; c.lineWidth = 1.6; for (let j = 0; j < 10; j++) { const a2 = j * 0.63; c.beginPath(); c.moveTo(x0 + 140, 130); c.lineTo(x0 + 140 + Math.cos(a2) * 90, 130 + Math.sin(a2) * 70); c.stroke(); } } }
  c.fillStyle = '#20282a'; c.font = 'bold 54px Arial, sans-serif'; c.textAlign = 'center'; c.fillText('073', 256, 350);
  c.fillStyle = '#20282a'; c.fillRect(30, 420, 452, 10);
  let gg = c.createLinearGradient(0, h, 0, h * 0.55); gg.addColorStop(0, 'rgba(40,30,20,.85)'); gg.addColorStop(1, 'rgba(40,30,20,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { gg = c.createLinearGradient(0, 240, 0, 420); gg.addColorStop(0, 'rgba(140,70,30,.55)'); gg.addColorStop(1, 'rgba(140,70,30,0)'); c.fillStyle = gg; c.fillRect(r() * w, 240, 3 + r() * 6, 90 + r() * 90); }
  tag(c, r, 300, 470, 50); });

// ---- set pieces
function bench(x, y, broken) {
  const wood = toon('#b47c4a', '#4a2c1a', { rim: '#ffe0b0', mid: '#7a4e30' }), iron = toon('#3a4246', '#101416', { rim: '#ffd8b0' });
  for (const dy of [-0.8, 0.8]) { box(0.06, 0.06, 0.45, iron, [x + 0.16, y + dy, PZ + 0.225], 0.004); box(0.06, 0.06, 0.92, iron, [x - 0.14, y + dy, PZ + 0.46], 0.004); box(0.36, 0.06, 0.05, iron, [x + 0.01, y + dy, PZ + 0.44], 0.004); }
  for (let k = 0; k < 3; k++) { if (broken && k === 1) continue; box(0.12, 1.9, 0.045, wood, [x + 0.15 - k * 0.135, y, PZ + 0.48], 0.006); }
  box(0.04, 1.9, 0.12, wood, [x - 0.16, y, PZ + 0.68], 0.006);
  if (broken) { const s = box(0.04, 1.9, 0.12, wood, [x - 0.02, y + 0.2, PZ + 0.62], 0.006); s.rotation.set(0.5, 0.9, 0.1); }
  else box(0.04, 1.9, 0.12, wood, [x - 0.16, y, PZ + 0.86], 0.006);
}
function fixture(x, y, state) {
  const metal = toon('#5a6664', '#1a2220', { rim: '#ffe8c8' }), zc = vaultZ(x), G = new THREE.Group();
  const own = m => { G.add(m); return m; };
  const z0 = 4.75;
  const body = own(M(new THREE.BoxGeometry(0.34, 1.7, 0.1), metal, 0.006)); body.position.set(0, 0, 0);
  const tubeM = state === 'lit' ? flatM('#dcfff4', 2.6) : state === 'dim' ? flatM('#a8d8cc', 1.15) : toon('#b8c6c2', '#4a5654', { rimAmt: 0 });
  for (const dx of [-0.08, 0.08]) { const t2 = own(new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.5, 0.055), tubeM)); t2.position.set(dx, 0, -0.07); if (state === 'broken' && dx > 0) t2.visible = false; }
  if (state === 'fallen') { G.position.set(x, y + 0.6, z0 - 0.05); G.rotation.x = -1.15; cyl(0.012, zc - z0, metal, [x, y + 0.6, (z0 + zc) / 2], 0.003); const ch = cyl(0.01, 0.7, metal, [x, y - 0.3, z0 + 0.1], 0.003); ch.rotation.x = 0.9; }
  else { G.position.set(x, y, z0); for (const dy of [-0.6, 0.6]) cyl(0.012, zc - z0, metal, [x, y + dy, (z0 + zc) / 2], 0.003); }
  if (state === 'fallen') { for (const m of G.children) m.position.y -= 0.6; }
  scene.add(G);
  if (state === 'lit' || state === 'dim') { const L = new THREE.PointLight(hex('#bfffe8'), state === 'lit' ? 7 : 2.2, 15, 1.25); L.position.set(x, y, z0 - 0.3); scene.add(L); FIX.push(L); }
}
function vine(p0, len, r) {
  const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10; pts.push(p0.clone().add(V3(Math.sin(u * 5 + r() * 3) * 0.12, Math.cos(u * 4) * 0.08, -u * len))); }
  const leaf = toon('#5ab04a', '#1c4a24', { rim: '#e0ffb0', mid: '#347a34' });
  M(geo(...tubeGeo(pts, 0.012, 6)), leaf, 0.004);
  for (let k = 1; k < 10; k++) { const p = pts[k], m = M(geo(...ellipGeo(0.045, 0.02, 0.03, 8, 6)), leaf, 0.003); m.position.copy(p).add(V3((r() - 0.5) * 0.05, 0, 0)); m.rotation.set(r() * 3, r() * 3, r() * 3); }
}

function buildStation() {
  const r = rng(51);
  const conc = toon('#8e9a92', '#34403c', { rim: '#ffe6c0', mid: '#5e6a64' });
  // vault (concrete, stained) + ribs + pilasters
  const vT = texCanvas(512, 1024, (c, w, h) => { const rr = rng(8); c.fillStyle = '#8a948c'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '0,0,0' : '255,255,255'},${rr() * 0.07})`; c.fillRect(rr() * w, rr() * h, 3, 3); }
    c.strokeStyle = 'rgba(30,36,32,.35)'; c.lineWidth = 2; for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    for (let i = 0; i < 26; i++) { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); gg.addColorStop(0, 'rgba(40,46,30,.55)'); gg.addColorStop(1, 'rgba(40,46,30,0)'); c.save(); c.translate(rr() * w, rr() * h); c.scale(20 + rr() * 70, 30 + rr() * 120); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${50 + rr() * 30 | 0},${100 + rr() * 50 | 0},50,${0.3 + rr() * 0.4})`; c.beginPath(); c.arc(rr() * w, rr() * h, 3 + rr() * 10, 0, 7); c.fill(); }
    for (let i = 0; i < 50; i++) { c.fillStyle = 'rgba(230,236,226,.5)'; c.fillRect(rr() * w, rr() * h, 6 + rr() * 16, 4 + rr() * 10); } });
  vT.wrapS = vT.wrapT = THREE.RepeatWrapping; vT.repeat.set(1, 5);
  { const gv = new THREE.CylinderGeometry(VR, VR, LL + 1, 72, 1, true, -Math.PI / 2, Math.PI); const mat = tmat(vT, '#3a4642', { mid: '#64706a' }); mat.side = THREE.BackSide;
    const m = new THREE.Mesh(gv, mat); m.position.set(VC, LM, VZ); m.receiveShadow = true; scene.add(m); }
  for (let y = L0 + 2; y < L1; y += 4.5) {
    const tg = new THREE.TorusGeometry(VR - 0.06, 0.14, 8, 56, Math.PI); tg.rotateX(Math.PI / 2); const rib = M(tg, conc, 0.008); rib.position.set(VC, y, VZ); rib.castShadow = false;
    box(0.26, 0.55, VZ - PZ, conc, [XW + 0.13, y, (VZ + PZ) / 2]); box(0.26, 0.55, VZ, conc, [XE - 0.13, y, VZ / 2]);
  }
  // walls: tile segments (each its own painted texture) — left above the platform, right down to the track bed
  for (let k = 0, y = L0; y < L1; y += 9, k++) {
    plane(9, VZ - PZ, tmat(tileTex(300 + k, { band: '#2c8c84', bandY: 120, posters: k % 2 ? [120, 640] : [420], graf: k === 3 ? 2 : 1, tags: 3, grimeTop: 0.55 }), '#3e4a46', { mid: '#7a8884' }), V3(XW, y + 4.5, (VZ + PZ) / 2), V3(1, 0, 0));
    plane(9, VZ, tmat(tileTex(400 + k, { band: '#2c8c84', bandY: 76, graf: 2, tags: 5, grafY: 0.58, grimeTop: 0.45 }), '#3e4a46', { mid: '#7a8884' }), V3(XE, y + 4.5, VZ / 2), V3(-1, 0, 0));
  }
  plane(3.4, 0.74, tmat(signTex('ТИХАЯ'), '#3a4458'), V3(XE - 0.02, 8.8, 2.75), V3(-1, 0, 0));
  plane(3.4, 0.74, tmat(signTex('ТИХАЯ'), '#3a4458'), V3(XW + 0.02, 21.5, PZ + 1.85), V3(1, 0, 0));
  // end wall with the tunnel mouth, red emergency lamp, signal
  const endT = tmat(tileTex(77, { base: [150, 170, 160], band: '#2c8c84', bandY: 160, tags: 4, graf: 1 }), '#2a3432');
  plane(TX - 1.9 - XW, 9, endT, V3((XW + TX - 1.9) / 2, L1, 4.5), V3(0, -1, 0)); plane(XE - TX - 1.9, 9, endT, V3((XE + TX + 1.9) / 2, L1, 4.5), V3(0, -1, 0));
  plane(3.8, 5.0, endT, V3(TX, L1, 3.7 + 2.5), V3(0, -1, 0));
  { const tt = new THREE.CylinderGeometry(2.1, 2.1, 34, 40, 1, true); const mat = toon('#3e4a48', '#121816', { rimAmt: 0 }); mat.side = THREE.BackSide; const m = new THREE.Mesh(tt, mat); m.position.set(TX, L1 + 17, 1.6); m.receiveShadow = true; scene.add(m);
    for (let y = L1 + 4; y < L1 + 34; y += 5) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.1), flatM('#ffb860', 2.2)); l.position.set(TX + 1.85, y, 2.7); scene.add(l); } }
  box(0.6, 0.12, 0.22, toon('#2a2e30', '#0c0e10'), [TX, L1 - 0.08, 4.0], 0.005);
  { const l = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.13), flatM('#ff2a3a', 3.2)); l.position.set(TX, L1 - 0.15, 3.98); scene.add(l); }
  cyl(0.06, 2.2, toon('#30383a', '#0e1214'), [XE - 0.55, L1 - 1.2, 1.1], 0.004);
  box(0.3, 0.18, 0.62, toon('#22282a', '#0a0c0e', { rim: '#ffd8b0' }), [XE - 0.55, L1 - 1.2, 2.4], 0.005);
  for (const [z2, c2, k] of [[2.55, '#ff3a3a', 3], [2.25, '#1a3a24', 1]]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), flatM(c2, k)); l.rotation.x = Math.PI / 2; l.position.set(XE - 0.55, L1 - 1.3, z2); scene.add(l); }
  // platform: body, edge face, coping with a faded yellow line, floor slabs with puddles over a mirror
  box(XP - XW, LL, PZ, toon('#5a6660', '#1e2624', { rimAmt: 0 }), [(XW + XP) / 2, LM, PZ / 2], 0);
  const edgeT = texCanvas(2048, 128, (c, w, h) => { const rr = rng(12); c.fillStyle = '#4c5a54'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 24) { c.fillStyle = `rgba(0,0,0,${0.1 + rr() * 0.2})`; c.fillRect(x, 0, 2, h); }
    c.fillStyle = '#080c0a'; c.fillRect(0, h * 0.62, w, h * 0.38); for (let x = 30; x < w; x += 160) { c.fillStyle = '#1a2220'; c.fillRect(x, h * 0.62, 10, h * 0.38); }
    const gg = c.createLinearGradient(0, 0, 0, h * 0.6); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(20,26,18,.7)'); c.fillStyle = gg; c.fillRect(0, 0, w, h * 0.62); for (let i = 0; i < 8; i++) tag(c, rr, rr() * w, h * 0.35, 40); });
  plane(LL, PZ - 0.1, tmat(edgeT, '#1c2422'), V3(XP + 0.004, LM, (PZ - 0.1) / 2), V3(1, 0, 0));
  box(0.42, LL, 0.1, toon('#c4c0ae', '#4e5048', { rim: '#ffe8c8', mid: '#888a7c' }), [XP - 0.19, LM, PZ + 0.05], 0.004);
  const yl = texCanvas(64, 1024, (c, w, h) => { const rr = rng(5); c.fillStyle = '#d8b030'; c.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(120,120,100,${rr() * 0.8})`; c.fillRect(rr() * w, rr() * h, 3 + rr() * 10, 3 + rr() * 14); } });
  yl.wrapT = THREE.RepeatWrapping; yl.repeat.set(1, 6);
  plane(0.16, LL, tmat(yl, '#6a5a20'), V3(XP - 0.24, LM, PZ + 0.102), V3(0, 0, 1), V3(0, 1, 0));
  const floorT = texCanvas(1024, 1536, (c, w, h) => { const rr = rng(7); c.fillStyle = '#5c5e58'; c.fillRect(0, 0, w, h);
    const sx = w / 6, sy = h / 9; for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) { const k = ((i + j) % 2 ? 0.8 : 1) * (0.9 + rr() * 0.1); c.fillStyle = `rgb(${188 * k | 0},${184 * k | 0},${172 * k | 0})`; c.fillRect(i * sx + 2, j * sy + 2, sx - 4, sy - 4); }
    for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '20,20,20' : '255,255,250'},${rr() * 0.22})`; c.fillRect(rr() * w, rr() * h, 2, 2); }
    for (let i = 0; i < 30; i++) { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); gg.addColorStop(0, 'rgba(40,36,24,.45)'); gg.addColorStop(1, 'rgba(40,36,24,0)'); c.save(); c.translate(rr() * w, rr() * h); c.scale(30 + rr() * 90, 30 + rr() * 90); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); }
    c.strokeStyle = 'rgba(20,20,16,.7)'; c.lineWidth = 2; for (let i = 0; i < 12; i++) { let x = rr() * w, y = rr() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (rr() - 0.5) * 60; y += (rr() - 0.5) * 60; c.lineTo(x, y); } c.stroke(); }
    for (let i = 0; i < 140; i++) { c.fillStyle = ['#8a5a2a', '#a8742e', '#6a4a24', '#c8c4b0'][(rr() * 4) | 0]; c.save(); c.translate(rr() * w, rr() * h); c.rotate(rr() * 6); c.beginPath(); c.ellipse(0, 0, 5 + rr() * 6, 2.5 + rr() * 3, 0, 0, 7); c.fill(); c.restore(); } });
  floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(1, 6);
  const puddA = texCanvas(256, 2048, (c, w, h) => { const rr = rng(4); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    const blob = (u, v, sx, sy, a) => { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); gg.addColorStop(0, `rgba(40,40,40,${a})`); gg.addColorStop(0.75, `rgba(40,40,40,${a})`); gg.addColorStop(1, 'rgba(40,40,40,0)'); c.save(); c.translate(u * w, (1 - v) * h); c.scale(sx, sy); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); };
    blob((SPOT.x - XW) / (XP - XW) - 0.06, (SPOT.y - L0) / LL - 0.012, 70, 130, 0.9);
    for (let i = 0; i < 26; i++) blob(rr(), rr(), 14 + rr() * 40, 20 + rr() * 90, 0.6 + rr() * 0.3); });
  { const refl = new Reflector(new THREE.PlaneGeometry(XP - XW, LL), { textureWidth: W / 2, textureHeight: H / 2, color: 0x8a9a98, clipBias: 0.003 }); refl.position.set((XW + XP) / 2, LM, PZ + 0.001); scene.add(refl);
    const mat = tmat(floorT, '#2a2e2a', { mid: '#4e524c' }); mat.transparent = true; mat.alphaMap = puddA; mat.depthWrite = false;
    plane(XP - XW, LL, mat, V3((XW + XP) / 2, LM, PZ + 0.004), V3(0, 0, 1), V3(0, 1, 0)); }
  // track bed: flooded — sleepers and rails stick out of a dark mirror
  { const refl = new Reflector(new THREE.PlaneGeometry(XE - XP, LL + 34), { textureWidth: W / 2, textureHeight: H / 2, color: 0x6a8a86, clipBias: 0.003 }); refl.position.set((XP + XE) / 2, LM + 17, 0.1); scene.add(refl);
    const murk = texCanvas(256, 2048, (c, w, h) => { const rr = rng(9); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${rr() * 0.2})`; c.fillRect(rr() * w, rr() * h, 3, 3); } });
    const mA = texCanvas(128, 1024, (c, w, h) => { const rr = rng(10); c.fillStyle = '#5a5a5a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(20,20,20,${0.4 + rr() * 0.4})`; c.beginPath(); c.ellipse(rr() * w, rr() * h, 10 + rr() * 30, 20 + rr() * 60, 0, 0, 7); c.fill(); } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(200,200,200,.7)'; c.beginPath(); c.ellipse(rr() * w, rr() * h, 4 + rr() * 8, 8 + rr() * 20, 0, 0, 7); c.fill(); } });
    const mat = toon('#3a4a44', '#141e1c', { map: murk, rimAmt: 0, mid: '#24302c' }); mat.transparent = true; mat.alphaMap = mA; mat.depthWrite = false;
    plane(XE - XP, LL + 34, mat, V3((XP + XE) / 2, LM + 17, 0.104), V3(0, 0, 1), V3(0, 1, 0));
    const bed = toon('#3a3430', '#141210', { rimAmt: 0 }); const bm = new THREE.Mesh(new THREE.PlaneGeometry(XE - XP, LL + 34), bed); bm.position.set((XP + XE) / 2, LM + 17, 0); scene.add(bm); }
  { const slM = toon('#6a5a48', '#241c16', { rim: '#ffd8b0', mid: '#46392e' }); const gS = new THREE.BoxGeometry(2.5, 0.24, 0.14), n = Math.floor((LL + 34) / 0.68);
    const im = new THREE.InstancedMesh(gS, slM, n), ih = new THREE.InstancedMesh(gS, inkMat(0.006), n), d = new THREE.Object3D();
    for (let k = 0; k < n; k++) { d.position.set(TX + (r() - 0.5) * 0.06, L0 + 0.3 + k * 0.68, 0.07); d.rotation.set(0, 0, (r() - 0.5) * 0.05); d.updateMatrix(); im.setMatrixAt(k, d.matrix); ih.setMatrixAt(k, d.matrix); }
    im.receiveShadow = true; scene.add(im); scene.add(ih);
    const railM = toon('#7a6a5c', '#2a2220', { rim: '#ffcfa0', mid: '#4e4238' }), topM = toon('#c8d0d4', '#5a6266', { rim: '#ffffff' });
    for (const s of [-1, 1]) { box(0.07, LL + 34, 0.16, railM, [TX + s * 0.76, LM + 17, 0.22], 0.004); box(0.08, LL + 34, 0.025, topM, [TX + s * 0.76, LM + 17, 0.31], 0); } }
  // ceiling hole with a bent grate, sky disc, vines, loose cables
  { const disc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 40), flatM('#a8c4f0', 1.7)); disc.rotation.x = Math.PI; disc.position.set(HOLE.x, HOLE.y, HOLE.z - 0.03); scene.add(disc);
    const rim2 = M(new THREE.TorusGeometry(0.98, 0.09, 8, 40), conc, 0.006); rim2.position.set(HOLE.x, HOLE.y, HOLE.z - 0.06);
    const bar = toon('#4a4440', '#141210', { rim: '#ffe0c0' });
    for (let k = -3; k <= 3; k++) { if (k === 1) continue; const b = box(0.045, 1.9 * Math.sqrt(1 - (k / 3.9) ** 2), 0.05, bar, [HOLE.x + k * 0.26, HOLE.y, HOLE.z - 0.12], 0.003); if (k === 2) { b.rotation.x = 0.35; b.position.z -= 0.15; } }
    for (const dy of [-0.4, 0.4]) box(1.8, 0.05, 0.05, bar, [HOLE.x, HOLE.y + dy, HOLE.z - 0.14], 0.003);
    for (let k = 0; k < 7; k++) { const a = r() * 6.28; vine(V3(HOLE.x + Math.cos(a) * 0.95, HOLE.y + Math.sin(a) * 0.95, HOLE.z - 0.1), 0.6 + r() * 1.9, r); }
    const cab = toon('#222428', '#0a0a0c', { rim: '#ffd8b0' });
    for (const [x, y, L] of [[-3.6, 9.2, 2.6], [-0.4, 18.6, 1.6], [-4.8, 27.0, 2.2]]) { const z0 = vaultZ(x); const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10; pts.push(V3(x + Math.sin(u * 3) * 0.2, y + u * 0.3, z0 - u * L)); } M(geo(...tubeGeo(pts, 0.016, 6)), cab, 0.004); } }
  // cable bundles along the track wall, sagging between ribs
  { const cab = toon('#26282c', '#0a0a0c', { rim: '#ffd8b0' });
    for (let j = 0; j < 4; j++) { const pts = []; for (let y = L0; y <= L1; y += 0.5) { const u = ((y - L0 - 2) / 4.5) % 1; pts.push(V3(XE - 0.32 - j * 0.035, y, 3.05 - j * 0.07 - 0.22 * Math.sin(Math.PI * u))); } M(geo(...tubeGeo(pts, 0.022, 6)), cab, 0.004); }
    for (let y = L0 + 2; y < L1; y += 4.5) box(0.3, 0.05, 0.05, toon('#5a5450', '#1a1816'), [XE - 0.4, y, 3.08], 0.003); }
  // lamps: mostly dead, one lit, one dim, one fallen
  for (let y = L0 + 4.25, k = 0; y < L1; y += 4.5, k++) { const st = k === 1 ? 'dim' : k === 6 ? 'lit' : k === 5 ? 'fallen' : k === 8 ? 'broken' : 'dead'; fixture(-3.9, y, st); }
  // benches along the wall (one broken), clock, barrier, boxes, papers, rubble, bottles
  for (const [y, b] of [[2.2, false], [11.2, false], [24.6, true], [33.6, false], [42.6, false]]) bench(XW + 0.55, y, b);
  { const metal = toon('#3a4246', '#101416', { rim: '#ffd8b0' }); const zc = vaultZ(-3.0); cyl(0.015, zc - 5.1, metal, [-3.0, 31.2, (zc + 5.1) / 2], 0.003);
    const cg = new THREE.CylinderGeometry(0.36, 0.36, 0.14, 40); const c3 = M(cg, metal, 0.006); c3.position.set(-3.0, 31.2, 4.75);
    const ft = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#e8ecde'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.strokeStyle = '#1a1e20'; c.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; c.lineWidth = i % 3 ? 4 : 9; c.beginPath(); c.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); c.lineTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); c.stroke(); }
      c.lineWidth = 9; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + 52 * Math.cos(-1.57 + 4.8 / 12 * 6.28), 128 + 52 * Math.sin(-1.57 + 4.8 / 12 * 6.28)); c.stroke();
      c.lineWidth = 6; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + 88 * Math.cos(-1.57 + 47 / 60 * 6.28), 128 + 88 * Math.sin(-1.57 + 47 / 60 * 6.28)); c.stroke();
      c.strokeStyle = 'rgba(60,70,70,.7)'; c.lineWidth = 1.5; for (let j = 0; j < 8; j++) { const a = j * 0.8; c.beginPath(); c.moveTo(170, 80); c.lineTo(170 + Math.cos(a) * 70, 80 + Math.sin(a) * 70); c.stroke(); }
      const gg = c.createRadialGradient(128, 128, 60, 128, 128, 128); gg.addColorStop(0, 'rgba(90,70,40,0)'); gg.addColorStop(1, 'rgba(90,70,40,.5)'); c.fillStyle = gg; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); });
    for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.32, 40), tmat(ft, '#5a6260')); f.position.set(-3.0, 31.2 + s * 0.072, 4.75); f.up.set(0, 0, 1); f.lookAt(f.position.clone().add(V3(0, s, 0))); f.receiveShadow = true; scene.add(f); } }
  { const st = texCanvas(512, 64, (c, w, h) => { for (let x = 0; x < w; x += 64) { c.fillStyle = (x / 64) % 2 ? '#e8e8e0' : '#d83a3a'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 64, 0); c.lineTo(x + 32, h); c.lineTo(x - 32, h); c.fill(); } c.fillStyle = 'rgba(60,40,20,.35)'; c.fillRect(0, h * 0.6, w, h * 0.4); });
    const leg = toon('#b8b4a4', '#4a4840', { rim: '#ffe8c8' }); const bx = -2.6, by = 37.5;
    const pl = box(0.05, 1.6, 0.22, toon('#ffffff', '#6a5a58', { map: st, rimAmt: 0 }), [bx, by, PZ + 0.9], 0.005);
    for (const dy of [-0.65, 0.65]) for (const dx of [-0.22, 0.22]) { const l = box(0.05, 0.05, 1.0, leg, [bx + dx * 0.5, by + dy, PZ + 0.48], 0.003); l.rotation.y = dx > 0 ? 0.24 : -0.24; } }
  { const card = toon('#c8965a', '#5a3c20', { rim: '#ffe0b0', mid: '#8e6638' });
    for (const [x, y, z, s, rz] of [[-6.4, 38.6, 0, 0.6, 0.1], [-6.35, 39.3, 0, 0.5, -0.2], [-6.4, 38.9, 0.6, 0.45, 0.3], [-5.9, 15.8, 0, 0.42, 0.6]]) { const b = box(s, s * 1.2, s * 0.8, card, [x, y, PZ + z + s * 0.4], 0.006); b.rotation.z = rz;
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(s * 0.12, s * 1.21, s * 0.81), toon('#a8a898', '#4a4a40', { rimAmt: 0 })); b.add(t2); } }
  const paperT = texCanvas(128, 160, (c, w, h) => { c.fillStyle = '#ddd8c4'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a3a3a'; c.fillRect(8, 8, w - 16, 18); c.fillStyle = 'rgba(40,40,40,.55)'; for (let y = 34; y < h - 6; y += 6) { c.fillRect(8, y, w / 2 - 12, 2.5); c.fillRect(w / 2 + 4, y, w / 2 - 12, 2.5); } c.fillStyle = '#8a8a80'; c.fillRect(w / 2 + 4, 40, w / 2 - 12, 40); });
  const pM = tmat(paperT, '#5a5850'); pM.side = THREE.DoubleSide;
  for (let k = 0; k < 34; k++) { const x = XW + 0.4 + r() * (XP - XW - 0.8), y = L0 + 2 + r() * (LL - 6); if (Math.hypot(x - SPOT.x, y - SPOT.y) < 0.6) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.44), pM); p.position.set(x, y, PZ + 0.008 + r() * 0.01); p.rotation.set((r() - 0.5) * 0.25, (r() - 0.5) * 0.25, r() * 6.28); p.receiveShadow = true; scene.add(p); }
  { const crum = toon('#e4e0cc', '#6a6858', { rim: '#ffffff' }); for (let k = 0; k < 22; k++) { const m = M(new THREE.IcosahedronGeometry(0.05 + r() * 0.04, 0), crum, 0.004); m.position.set(XW + 0.4 + r() * (XP - XW - 0.8), L0 + 2 + r() * (LL - 6), PZ + 0.04); m.rotation.set(r() * 3, r() * 3, r() * 3); } }
  for (let k = 0; k < 16; k++) { const a = r() * 6.28, d = 0.4 + r() * 1.0, s = 0.08 + r() * 0.2; const m = box(s, s * (0.6 + r()), s * 0.5, conc, [HOLE.x - 0.5 + Math.cos(a) * d, HOLE.y - 0.9 + Math.sin(a) * d * 0.7, PZ + s * 0.2], 0.005); m.rotation.set(r() * 0.6, r() * 0.6, r() * 3); }
  { const tl = toon('#dce8e2', '#6a7a74', { rim: '#ffffff' }); for (let k = 0; k < 14; k++) { const m = box(0.25, 0.12, 0.02, tl, [XW + 0.3 + r() * 0.8, L0 + 4 + r() * 40, PZ + 0.02], 0.003); m.rotation.set(r() * 0.4, r() * 0.4, r() * 3); } }
  { const bot = toon('#3aa86a', '#0e3a22', { rim: '#e0ffe8' }), bot2 = toon('#a86a2a', '#3a2008', { rim: '#ffe0b0' }); for (let k = 0; k < 8; k++) { const m = cyl(0.035, 0.24, k % 2 ? bot : bot2, [XW + 0.5 + r() * 2.5, L0 + 3 + r() * 40, PZ + 0.035], 0.003); m.rotation.set(Math.PI / 2, 0, r() * 6.28); } }
  // drizzle through the grate, dust in the beam, ripples on the water and on the puddle
  { const n = 260, pos = new Float32Array(n * 6); for (let k = 0; k < n; k++) { const u = r(), z = PZ + u * (HOLE.z - PZ), c0 = HOLE.clone().lerp(SPOT, 1 - u), rad = 0.85 * u + 1.6 * (1 - u), a = r() * 6.28, rr2 = Math.sqrt(r()) * rad * 0.8; const x = c0.x + Math.cos(a) * rr2, y = c0.y + Math.sin(a) * rr2, L = 0.12 + r() * 0.2; pos.set([x, y, z, x, y, z - L], k * 6); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); scene.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#cfe0ff'), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })));
    const spr = texCanvas(32, 32, (c) => { const gg = c.createRadialGradient(16, 16, 0, 16, 16, 16); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, 32, 32); });
    const m2 = 700, dp = new Float32Array(m2 * 3); for (let k = 0; k < m2; k++) { const u = r(), c0 = HOLE.clone().lerp(SPOT, 1 - u), rad = 0.85 * u + 1.7 * (1 - u), a = r() * 6.28, rr2 = Math.sqrt(r()) * rad; dp.set([c0.x + Math.cos(a) * rr2, c0.y + Math.sin(a) * rr2, PZ + 0.1 + u * (HOLE.z - PZ - 0.3)], k * 3); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); scene.add(new THREE.Points(dg, new THREE.PointsMaterial({ map: spr, size: 0.035, color: hex('#e8f0ff'), transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })));
    const ringM = new THREE.MeshBasicMaterial({ color: hex('#cfe0ff'), transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending });
    for (let k = 0; k < 40; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * 1.3, rad = 0.03 + r() * 0.09, m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.85, rad, 24), ringM); m.position.set(SPOT.x - 0.35 + Math.cos(a) * d * 0.6, SPOT.y - 0.2 + Math.sin(a) * d, PZ + 0.012); scene.add(m); }
    for (let k = 0; k < 70; k++) { const rad = 0.03 + r() * 0.1, m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.85, rad, 24), ringM); m.position.set(XP + 0.2 + r() * (XE - XP - 0.4), L0 + Math.pow(r(), 1.3) * 26, 0.106); scene.add(m); } }
  // the light shaft itself: two nested additive cones from the hole to the floor
  { const gT = texCanvas(4, 256, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.7, 'rgba(255,255,255,.55)'); gg.addColorStop(1, 'rgba(255,255,255,.12)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
    const dir = HOLE.clone().sub(SPOT), L = dir.length(); dir.normalize();
    for (const [r0, r1, op] of [[0.9, 1.75, 0.32], [0.55, 1.15, 0.26]]) { const cg = new THREE.CylinderGeometry(r0, r1, L, 48, 1, true), mat = new THREE.ShaderMaterial({ uniforms: { col: { value: hex('#b8d0ff') }, op: { value: op } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float a = pow(f, 2.5) * mix(0.12, 1.0, vY * vY) * op; gl_FragColor = vec4(col * a, 1.0); }' });
      const m = new THREE.Mesh(cg, mat); m.position.copy(HOLE).add(SPOT).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); scene.add(m); } }
}

// ---- the abandoned train (local: along +y from TY0)
function buildTrain() {
  const body = toon('#d4cbae', '#5e5c50', { rim: '#ffe8c8', mid: '#9a9480' }), z0 = 0.9, hB = 2.45, zc = z0 + hB / 2, x0 = TX - 1.35;
  box(2.7, TL, hB, body, [TX, TY0 + TL / 2, zc], 0.012);
  plane(TL, hB, tmat(trainSide(61), '#4a5054', { mid: '#8a8e88' }), V3(x0 - 0.006, TY0 + TL / 2, zc), V3(-1, 0, 0));
  plane(2.7, hB, tmat(trainFront(), '#4a5054', { mid: '#8a8e88' }), V3(TX, TY0 - 0.006, zc), V3(0, -1, 0));
  { const rg = new THREE.CylinderGeometry(1.36, 1.36, TL, 32, 1, false, -Math.PI / 2, Math.PI); const m = M(rg, toon('#8e9290', '#343836', { rim: '#ffe8c8', mid: '#5e6260' }), 0.01); m.scale.set(1, 1, 0.28); m.position.set(TX, TY0 + TL / 2, z0 + hB); }
  for (const y of [3, 8, 13]) box(0.9, 1.2, 0.18, toon('#6a6e6c', '#242826', { rim: '#ffe8c8' }), [TX, TY0 + y, z0 + hB + 0.38], 0.006);
  const dark = toon('#2a2e30', '#0a0c0e', { rim: '#ffd8b0' }), wheel = toon('#5a5650', '#1a1816', { rim: '#ffcfa0' });
  box(2.4, TL - 0.6, 0.32, dark, [TX, TY0 + TL / 2, 0.74], 0.006);
  for (const by of [2.8, TL - 2.8]) { box(2.0, 2.6, 0.26, dark, [TX, TY0 + by, 0.58], 0.006);
    for (const s of [-1, 1]) for (const dy of [-0.95, 0.95]) { const wg = new THREE.CylinderGeometry(0.36, 0.36, 0.12, 24); wg.rotateZ(Math.PI / 2); const w2 = M(wg, wheel, 0.006); w2.position.set(TX + s * 0.76, TY0 + by + dy, 0.66); } }
  box(2.6, 0.16, 0.2, dark, [TX, TY0 - 0.08, 1.02], 0.006); box(0.32, 0.6, 0.26, dark, [TX, TY0 - 0.35, 0.86], 0.006);
  const glass = toon('#c8c09a', '#5a5440', { rim: '#ffffff' }), chrome = toon('#d8dce0', '#5a6066', { rim: '#ffffff' });
  for (const hx of [x0 + 0.47, x0 + 2.23]) { const rg2 = new THREE.TorusGeometry(0.17, 0.035, 8, 24); rg2.rotateX(Math.PI / 2); const ring = M(rg2, chrome, 0.004); ring.position.set(hx, TY0 - 0.03, 1.53);
    const l = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), glass); l.position.set(hx, TY0 - 0.02, 1.53); l.up.set(0, 0, 1); l.lookAt(l.position.clone().add(V3(0, -1, 0))); scene.add(l); }
  for (const s of [-1, 1]) box(0.04, 0.04, 1.6, chrome, [TX + s * 1.0, TY0 - 0.05, 2.2], 0.003);
  const L = new THREE.PointLight(hex('#58ff98'), 3.5, 6, 1.4); L.position.set(x0 - 0.5, TY0 + TL / 2, 2.0); scene.add(L);
}

// ---------------------------------------------------------------- lights
function lighting() {
  const moon = new THREE.SpotLight(hex('#aac6ff'), 34, 40, 0.19, 0.35, 1); moon.position.copy(MOONP); moon.target.position.copy(SPOT); scene.add(moon); scene.add(moon.target);
  moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); moon.shadow.bias = -0.0003; moon.shadow.camera.near = 2; moon.shadow.camera.far = 30;
  const red = new THREE.PointLight(hex('#ff3040'), 14, 28, 1.2); red.position.set(TX, L1 - 1.0, 3.7); scene.add(red);
  const rim = new THREE.SpotLight(hex('#ff5a6a'), 9, 16, 0.1, 0.5, 1); rim.position.set(0.4, 24, 3.2); rim.target.position.copy(SPOT).add(V3(0, 0, 1.3)); scene.add(rim); scene.add(rim.target);
  const fill = new THREE.DirectionalLight(hex('#4a7a88'), 0.1); fill.position.set(-3, -10, 8); scene.add(fill);
}
function grade(seed) {
  bg2.filter = 'brightness(0.66) contrast(2.8) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.75; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(120,170,200,.32)'); gr.addColorStop(0.6, 'rgba(90,140,150,.18)'); gr.addColorStop(1, 'rgba(60,100,110,.3)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(2,6,8,.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = 'saturate(0.88) contrast(1.05)'; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
let CH;
const SHOTS = [
  [V3(-3.7, 7.0, 2.4), V3(-1.6, 34, 3.0), 19],
  [V3(-1.15, 12.0, 1.4), V3(-1.85, 15.3, 2.35), 23],
  [V3(-1.3, 13.95, 2.4), V3(-1.75, 15.1, 2.55), 55],
  [V3(-4.0, 21.5, 2.85), V3(-7, 21.5, 2.85), 40],
];
function renderFrame(t) {
  cache.clear(); const shot = t < 0.5 ? 0 : t < 1.5 ? 1 : t < 2.5 ? 2 : 3;
  poseChar(CH[0], 0); if (!K_BLIND) for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; look(...SHOTS[shot]);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(shot + 1);
}
buildStation(); buildTrain(); lighting(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
