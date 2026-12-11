// set_town_night: the mountain town under the volcano (film absorb_touch, sets `mountain_town_night` and `volcano_crater`; helper bx-sets).
// Test scene: t = 0, 1, 2 ... picks a camera and a variant from TESTS (bottom of the file).
// The set itself is TOWN (options), buildTown(), buildVolcano(), townLights(), townLive(t): self-contained, ready to move into a shared
// set library once the renderer can include one (request: docs/requests/bx-sets.md).
//
// Plan in metres (Z up). The main road runs uphill along +y (7 % grade: road height z = GRADE * y), 7 m wide, pavements 2 m,
// house fronts at |x| = 5.5. Houses from y = -12 to y = 170, stepped down the slope; a cross lane at y = 38; the stone bridge and
// river are below the town (set river_bridge). The volcano stands at the top of the road: peak (0, 420, 250), crater radius 28.
// Variants (TOWN.light): lava (red-orange glow from above, rain, wet road; the film default), dusk (deep blue, no lava, dry),
//   rain_red (night rain, first red glow at the peak), dawn (grey-blue, wet, lamps still on), sunrise (warm gold low from the right).
scene.background = hex('#120810'); scene.fog = new THREE.FogExp2(hex('#3a1a1c'), 0.011);
cam.far = 1400;
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;   // absorb_touch: no head band (lead 2026-12-11); guarded until the core flag reaches this branch
K_FACE = [[[0, 'calm']], [0.5, 2.3, 4.1], []];
const GRADE = 0.07, RW = 3.5, SW = 2.0, BX = RW + SW;
const zr = y => GRADE * y;                               // road height at y
const TOWN = { light: 'lava' };
const VOLC = { peak: V3(0, 650, 340), crater: 28 };
const LIVE = { lamps: [], rain: null, steam: [], lights: {}, glowMats: [], view: null, ripples: [], drops: null };
HOME.K = [V3(0.4, 6, zr(6)), Math.PI / 2 + 0.05];
const KWALK = P({ twist: 0.1, lean: 0.06, hz: 0.82, hp: 0.02, hyw: -0.1, hr: 0.02, LF: [0.22, 0.1], RF: [-0.2, -0.1], LH: [0.08, 0.25, 0.8], RH: [0.02, -0.25, 0.79], idle: 0,
  poleL: [-0.2, 0.4, -1], poleR: [-0.2, -0.6, -1] });
KEYS = { K: [[0, KWALK], [30, KWALK]] };

// ---------------------------------------------------------------- painters
const PAL = [['#c8a878', '#8a6a48'], ['#d8c8a8', '#9a8a70'], ['#a8b4b8', '#687478'], ['#c89a84', '#8a5e4c'], ['#b8b090', '#7a7458'], ['#d0b090', '#8e7056'], ['#9aa890', '#5e6a54']];
const SHUT = ['#3a5a3a', '#5a3a26', '#2e4a5a', '#6a2e26', '#4a4a3a'];
const SIGNS = ['BREAD', 'TOOLS', 'CAFE', 'POST', 'BOOKS', 'MEAT', 'SHOES', 'HOTEL', 'CHEMIST', 'BAR'];
function houseTex(w, h, seed, o) {
  const PX = 40, cw = Math.round(w * PX), ch = Math.round(h * PX), r = rng(seed), pal = PAL[seed % PAL.length], sh = SHUT[seed % SHUT.length];
  const floors = Math.max(1, Math.floor((h - 0.6) / 2.9)), cols = Math.max(1, Math.floor(w / 2.1)), wins = [];
  const tex = texCanvas(cw, ch, (c) => {
    c.fillStyle = pal[0]; c.fillRect(0, 0, cw, ch);
    // plaster: blotches, cracks, damp from the foot, rain streaks under sills, a stone plinth
    for (let i = 0; i < cw * ch / 18; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '40,30,20' : '255,250,235'},${r() * 0.07})`; const s = 2 + r() * 16; c.fillRect(r() * cw, r() * ch, s, s * (0.5 + r())); }
    for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(40,30,20,.35)'; c.lineWidth = 1; c.beginPath(); let x = r() * cw, y = r() * ch; c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 12; y += 6 + r() * 8; c.lineTo(x, y); } c.stroke(); }
    let gg = c.createLinearGradient(0, ch - 1.4 * PX, 0, ch); gg.addColorStop(0, 'rgba(30,24,20,0)'); gg.addColorStop(1, 'rgba(30,24,20,.45)'); c.fillStyle = gg; c.fillRect(0, ch - 1.4 * PX, cw, 1.4 * PX);
    c.fillStyle = '#6a6258'; c.fillRect(0, ch - 0.55 * PX, cw, 0.55 * PX); for (let x = 0; x < cw; x += 0.5 * PX) { c.fillStyle = `rgba(0,0,0,${0.15 + r() * 0.2})`; c.fillRect(x, ch - 0.55 * PX, 2, 0.55 * PX); }
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 0, cw, 6); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 6, cw, 6);   // eaves shadow
    // ground floor: a shop front or a door + windows
    const shop = o.shop;
    if (shop) { const sx = 0.4 * PX, sw2 = cw - 0.8 * PX, sy = ch - 2.8 * PX, shh = 2.2 * PX; c.fillStyle = '#2a2420'; c.fillRect(sx - 4, sy - 4, sw2 + 8, shh + 8); c.fillStyle = '#141820'; c.fillRect(sx, sy, sw2, shh);
      wins.push([sx, sy, sw2, shh, 'shop']); c.fillStyle = '#3a2a22'; for (let x = sx; x < sx + sw2; x += 1.2 * PX) c.fillRect(x, sy, 4, shh);
      c.fillStyle = sh; c.fillRect(sx - 6, sy - 0.62 * PX, sw2 + 12, 0.5 * PX); c.fillStyle = '#f0e8d8'; c.font = `bold ${Math.round(0.36 * PX)}px Georgia, serif`; c.textAlign = 'center'; c.fillText(SIGNS[seed % SIGNS.length], cw / 2, sy - 0.24 * PX); }
    else { const dx = (0.3 + r() * 0.4) * cw, dw = 1.0 * PX, dh = 2.1 * PX; c.fillStyle = '#2a2018'; c.fillRect(dx - 5, ch - 0.15 * PX - dh - 5, dw + 10, dh + 5); c.fillStyle = sh; c.fillRect(dx, ch - 0.15 * PX - dh, dw, dh);
      c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(dx + dw / 2 - 1, ch - 0.15 * PX - dh, 2, dh); c.fillStyle = '#c8a040'; c.fillRect(dx + dw * 0.78, ch - 0.15 * PX - dh * 0.5, 4, 4); }
    for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
      if (f === 0 && shop) continue;
      const ww = 0.85 * PX, wh = 1.35 * PX, wx = (k + 0.5) * cw / cols - ww / 2, wy = ch - (0.9 + f * 2.9 + 1.55) * PX - (f === 0 ? -0.2 * PX : 0);
      if (f === 0 && !shop && Math.abs(wx + ww / 2 - (cw * 0.5)) < 0.1) continue;
      c.fillStyle = 'rgba(30,24,18,.6)'; c.fillRect(wx - 5, wy - 5, ww + 10, wh + 10); c.fillStyle = '#1a1e28'; c.fillRect(wx, wy, ww, wh);
      c.fillStyle = 'rgba(240,232,215,.75)'; c.fillRect(wx - 7, wy + wh + 3, ww + 14, 5);
      c.fillStyle = 'rgba(30,24,20,.25)'; c.fillRect(wx + 2, wy + wh + 8, ww - 4, 14 + r() * 20);
      if (r() < 0.7) { c.fillStyle = sh; c.fillRect(wx - ww * 0.48 - 4, wy - 2, ww * 0.46, wh + 4); c.fillRect(wx + ww + 4, wy - 2, ww * 0.46, wh + 4); c.fillStyle = 'rgba(0,0,0,.3)'; for (let q = 0; q < 6; q++) { const yy = wy + q * wh / 6; c.fillRect(wx - ww * 0.48 - 4, yy, ww * 0.46, 2); c.fillRect(wx + ww + 4, yy, ww * 0.46, 2); } }
      wins.push([wx, wy, ww, wh, r()]); }
  });
  // glow overlay: lit windows (curtains, a lamp, a silhouette), shop interiors
  const glow = texCanvas(cw, ch, (c) => {
    for (const [wx, wy, ww, wh, k] of wins) {
      if (k === 'shop') { const g2 = c.createLinearGradient(0, wy, 0, wy + wh); g2.addColorStop(0, '#ffd8a0'); g2.addColorStop(1, '#d88a48'); c.fillStyle = g2; c.globalAlpha = o.shopLit ? 1 : 0; c.fillRect(wx, wy, ww, wh);
        c.fillStyle = 'rgba(80,46,24,.7)'; for (let s = 0; s < 3; s++) c.fillRect(wx + 6, wy + wh * (0.3 + s * 0.25), ww - 12, 4); c.globalAlpha = 1; continue; }
      if (k > o.litP) continue;
      const col = k < o.litP * 0.7 ? ['#ffd890', '#ffae58'] : ['#e8f0ff', '#a8c0e8'];
      const g2 = c.createLinearGradient(0, wy, 0, wy + wh); g2.addColorStop(0, col[0]); g2.addColorStop(1, col[1]); c.fillStyle = g2; c.fillRect(wx, wy, ww, wh);
      c.fillStyle = 'rgba(120,60,30,.55)'; c.fillRect(wx, wy, ww * 0.28, wh); c.fillRect(wx + ww * 0.72, wy, ww * 0.28, wh);
      if (k * 13 % 1 < 0.3) { c.fillStyle = 'rgba(30,16,10,.8)'; c.beginPath(); c.arc(wx + ww * 0.5, wy + wh * 0.45, ww * 0.13, 0, 7); c.fill(); c.fillRect(wx + ww * 0.32, wy + wh * 0.55, ww * 0.36, wh * 0.45); }
      c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); c.fillRect(wx, wy + wh * 0.42, ww, 3); }
  });
  return [tex, glow];
}
function tileTex(seed) { return texCanvas(256, 256, (c, w, h) => { const r = rng(seed); c.fillStyle = '#7a4a36'; c.fillRect(0, 0, w, h);
  for (let row = 0; row < 16; row++) for (let k = 0; k < 12; k++) { const x = k * 22 + (row % 2) * 11, y = row * 16, v = 0.7 + r() * 0.45; c.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(86 * v)},${Math.round(62 * v)})`; c.beginPath(); c.ellipse(x + 11, y + 8, 10.5, 9, 0, 0, Math.PI); c.fill(); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, y + 14, 22, 2); }
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r() < 0.6 ? '20,30,10' : '0,0,0'},${r() * 0.25})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 4, 0, 7); c.fill(); } }); }

function rod(a, b, r0, mat, ol = 0.004) { const m = M(geo(...capsuleGeo(a.distanceTo(b), r0, r0, 10, 3)), mat, ol); segPlace(m, a, b); return m; }
// the ground outside the street: the town slope, side hills, the volcano cone with ridges and the crater bowl
function terrainH(x, y) {
  const P0 = VOLC.peak, cr = VOLC.crater, dx = x - P0.x, dy = y - P0.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
  const town = zr(Math.min(y, 200)) - 0.8 + Math.max(0, Math.abs(x) - 12) * 0.12, tw = y < 190 ? clamp((Math.abs(x) - 14) / 20, 0, 1) : 1;
  let cone; if (d < cr) cone = P0.z - 9 + 10 * (d / cr) ** 2; else { const u = (d - cr) / 380; cone = P0.z + 1 - (P0.z + 30) * Math.pow(Math.min(u, 1.6), 0.8); }
  const rough = (Math.sin(x * 0.05 + 1.3) * Math.sin(y * 0.043) * 6 + Math.sin(x * 0.13 + y * 0.09) * 2.5 + Math.sin(x * 0.31 - y * 0.27) * 1) * clamp((d - cr) / 60, 0, 1);
  const ridge = (Math.abs(Math.sin(a * 6 + d * 0.012)) - 0.5) * 14 * clamp((d - cr) / 120, 0, 1) * clamp(1 - (d - 200) / 200, 0, 1);
  const fine = (Math.sin(x * 0.7 + y * 0.31) * Math.sin(y * 0.83 - x * 0.2) * 0.9 + Math.sin(x * 1.9 - y * 1.3) * 0.35) * clamp((d - cr) / 30, 0, 1) * clamp(1 - (d - 250) / 150, 0, 1);
  return Math.max(town + rough * 0.3 * tw, cone + rough + ridge + fine);
}
// ---------------------------------------------------------------- the town
function house(side, y0, w, d, h, seed, o = {}) {
  const r = rng(seed * 7 + 1), zb = zr(y0 + w / 2) - 0.25 - w * GRADE * 0.5, xf = side * (BX + (o.inset || 0));
  const [tex, glowT] = houseTex(w, h + 0.4, seed, { shop: o.shop, litP: o.litP ?? 0.35, shopLit: o.shopLit ?? true });
  const fm = toon('#ffffff', '#3a2e30', { map: tex, rimAmt: 0, mid: '#8a7468', step: 0.34 });
  const f = plane(w, h + 0.4, fm, V3(xf, y0 + w / 2, zb + (h + 0.4) / 2), V3(-side, 0, 0)); f.castShadow = true;
  const gm = new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); LIVE.glowMats.push(gm);
  plane(w, h + 0.4, gm, V3(xf - side * 0.015, y0 + w / 2, zb + (h + 0.4) / 2), V3(-side, 0, 0));
  const body = new THREE.Mesh(new THREE.BoxGeometry(d, w - 0.02, h), toon(PAL[seed % PAL.length][1], '#1e1418', { rimAmt: 0 })); body.position.set(xf + side * (d / 2 + 0.01), y0 + w / 2, zb + h / 2); body.castShadow = true; body.receiveShadow = true; scene.add(body);
  // gable roof, ridge along the street, eaves over the pavement
  const pitch = 0.62 + r() * 0.15, ov = 0.45, half = d / 2 + ov, L = half / Math.cos(pitch), rh = Math.tan(pitch) * half, zt = zb + h + 0.4, xc = xf + side * d / 2;
  const tt = tileTex(seed); tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(w / 2.5, L / 2.5);
  const tm = toon('#ffffff', '#2a1414', { map: tt, rim: '#ff9a6a', rimAmt: 0.6, mid: '#6a3a30', step: 0.34 }); tm.side = THREE.DoubleSide; tm.shadowSide = THREE.DoubleSide;
  for (const s2 of [-1, 1]) { const n = V3(s2 * Math.sin(pitch), 0, Math.cos(pitch)), up = V3(-s2 * Math.cos(pitch), 0, Math.sin(pitch));
    const m = plane(w + 0.5, L, tm, V3(xc + s2 * half / 2, y0 + w / 2, zt + rh / 2 - 0.05), n, up); m.castShadow = true; }
  // ridge + ink edges of the roof (eaves line, ridge line)
  const ink = toon('#1a1012', '#0a0608', { rimAmt: 0 });
  box(0.12, w + 0.5, 0.12, ink, [xc, y0 + w / 2, zt + rh - 0.03], 0);
  for (const s2 of [-1, 1]) box(0.08, w + 0.5, 0.06, ink, [xc + s2 * half, y0 + w / 2, zt - 0.06], 0);
  // gable end triangles
  const gmat = toon(PAL[seed % PAL.length][0], '#2a1e20', { rimAmt: 0, mid: '#7a6458' }); gmat.side = THREE.DoubleSide;
  for (const yy of [y0 + 0.01, y0 + w - 0.01]) { const g2 = geo([V3(xc - d / 2, yy, zt), V3(xc + d / 2, yy, zt), V3(xc, yy, zt + rh * (d / 2) / half)], [[0, 1, 2]]); const m = new THREE.Mesh(g2, gmat); m.castShadow = true; m.receiveShadow = true; scene.add(m); }
  // chimney with a cap; a gutter + downpipe; a balcony or a sign bracket sometimes
  if (r() < 0.75) { const cx = xc + side * (r() - 0.3) * d * 0.4, cy = y0 + w * (0.2 + r() * 0.6), ch = 1.6; box(0.55, 0.55, ch, toon('#7a6a5a', '#241a16', { rim: '#ffb080' }), [cx, cy, zt + rh * 0.7 + ch / 2 - 0.3], 0.01);
    box(0.7, 0.7, 0.08, toon('#5a4a3e', '#1a1210'), [cx, cy, zt + rh * 0.7 + ch - 0.26], 0.006); LIVE.chimneys = (LIVE.chimneys || []).concat([V3(cx, cy, zt + rh * 0.7 + ch - 0.2)]); }
  const gut = toon('#4a4440', '#141210', { rim: '#ffd0a0', rimAmt: 0.8 }); cyl(0.06, w + 0.4, gut, [xf - side * (ov - 0.05), y0 + w / 2, zt - 0.1], 0.004).rotation.x = Math.PI / 2;
  cyl(0.04, zt - zb, gut, [xf - side * 0.08, y0 + 0.15, (zt + zb) / 2], 0.003);
  if (!o.shop && h > 6 && r() < 0.5) { const by = y0 + w * (0.3 + r() * 0.4), bz = zb + 0.9 + 2.9 + 0.1; box(0.8, 1.6, 0.1, toon('#6a5e56', '#201816'), [xf - side * 0.4, by, bz], 0.006);
    for (let k = 0; k <= 8; k++) cyl(0.015, 0.9, gut, [xf - side * 0.78, by - 0.75 + k * 0.19, bz + 0.5], 0.002); box(0.04, 1.6, 0.04, gut, [xf - side * 0.78, by, bz + 0.95], 0.002); }
  if (o.shop) { const sy = y0 + w * 0.5; box(1.3, w - 0.6, 0.06, toon(SHUT[seed % SHUT.length], '#140c08', { rim: '#ffd0a0' }), [xf - side * 0.65, sy, zb + 3.0], 0.006); }
  return zt + rh;
}
function buildTown() {
  const r = rng(13);
  // sky dome (variant gradient painted in setVariant)
  LIVE.skyM = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false }); const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), LIVE.skyM); sky.rotation.x = Math.PI / 2; scene.add(sky);
  // wet road: mirror under a see-through asphalt layer (puddles show more mirror)
  const RL = 220, RY = 80, tilt = Math.atan(GRADE);
  const refl = new Reflector(new THREE.PlaneGeometry(2 * RW + 0.2, RL), { textureWidth: W / 2, textureHeight: H / 2, color: 0x6a6a78, clipBias: 0.003 });
  refl.rotation.x = tilt; refl.position.set(0, RY, zr(RY) - 0.012); scene.add(refl); LIVE.refl = refl;
  const asph = texCanvas(512, 2048, (c, w, h) => { const rr = rng(2); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(0,0,0,${rr() * 0.14})`; c.fillRect(rr() * w, rr() * h, 2, 2); }
    for (let i = 0; i < 40; i++) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.beginPath(); let x = rr() * w, y = rr() * h; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (rr() - 0.5) * 30; y += (rr() - 0.5) * 30; c.lineTo(x, y); } c.stroke(); }
    for (let i = 0; i < 18; i++) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(rr() * w * 0.8, rr() * h, 60 + rr() * 120, 40 + rr() * 140); } });
  const alpha = texCanvas(256, 1024, (c, w, h) => { const rr = rng(4); c.fillStyle = '#d0d0d0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); c.save(); c.translate(rr() * w, rr() * h); c.scale(8 + rr() * 40, 14 + rr() * 60); gg.addColorStop(0, 'rgba(50,50,50,.95)'); gg.addColorStop(1, 'rgba(50,50,50,0)'); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); }
    const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(40,40,40,.9)'); g2.addColorStop(0.08, 'rgba(40,40,40,0)'); g2.addColorStop(0.92, 'rgba(40,40,40,0)'); g2.addColorStop(1, 'rgba(40,40,40,.9)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  for (const tx of [asph, alpha]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1, 9); }
  { const mat = toon('#46424a', '#1e1a22', { rimAmt: 0, map: asph, step: 0.3, mid: '#2e2a34' }); mat.transparent = true; mat.alphaMap = alpha; mat.depthWrite = false; LIVE.asphM = mat;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * RW, RL), mat); m.rotation.x = tilt; m.position.set(0, RY, zr(RY) + 0.002); m.receiveShadow = true; scene.add(m); }
  // lane marks (worn), a drain grate and a manhole every so often
  const markM = toon('#d8d0c0', '#6a6458', { rimAmt: 0 }); markM.transparent = true; markM.opacity = 0.55;
  for (let y = -8; y < 180; y += 7) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 3), markM); m.rotation.x = tilt; m.position.set(0, y, zr(y) + 0.006); m.receiveShadow = true; scene.add(m); }
  const grate = toon('#2a2a30', '#08080a', { rim: '#ffb080', rimAmt: 0.6 });
  for (let y = 4; y < 170; y += 22) for (const s of [-1, 1]) { box(0.35, 0.8, 0.02, grate, [s * (RW - 0.25), y, zr(y) + 0.008], 0).rotation.x = tilt; }
  for (let y = 12; y < 170; y += 37) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.36, 24), grate); m.rotation.x = tilt; m.position.set(1.4, y, zr(y) + 0.007); scene.add(m); }
  // pavements (stone setts) with kerbs, following the slope
  const sett = texCanvas(256, 256, (c, w, h) => { const rr = rng(9); c.fillStyle = '#5a5450'; c.fillRect(0, 0, w, h); for (let row = 0; row < 8; row++) for (let k = 0; k < 6; k++) { const v = 0.7 + rr() * 0.4; c.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(142 * v)},${Math.round(132 * v)})`; c.fillRect(k * 43 + (row % 2) * 21 + 2, row * 32 + 2, 39, 28); } });
  sett.wrapS = sett.wrapT = THREE.RepeatWrapping; sett.repeat.set(2, 110);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(SW, RL), toon('#ffffff', '#3a3238', { rimAmt: 0, map: sett, mid: '#7a7070', step: 0.32 })); m.rotation.x = tilt; m.position.set(s * (RW + SW / 2), RY, zr(RY) + 0.14); m.receiveShadow = true; scene.add(m);
    const k = box(0.2, RL, 0.17, toon('#a8a4a0', '#3a3436', { rimAmt: 0.5, rim: '#ffd0b0' }), [s * (RW + 0.1), RY, zr(RY) + 0.07], 0.004); k.rotation.x = tilt; }
  // houses both sides, stepped up the slope; a gap for the cross lane at y 36..42
  const tops = [];
  for (const side of [-1, 1]) { let y = -14 + (side > 0 ? 3 : 0), i = 0;
    while (y < 175) { if (y > 34 && y < 42) { y = 42; continue; }
      const w = 6 + r() * 5, h = 5.5 + r() * 5.5, d = 7 + r() * 3, seed = (side > 0 ? 100 : 200) + i;
      tops.push(house(side, y, w, d, h, seed, { shop: r() < 0.35, inset: (r() - 0.5) * 0.4, litP: 0.4 })); y += w + (r() < 0.2 ? 0.8 : 0.02); i++; } }
  // the slope the town stands on, climbing to the volcano's foot (fogged out in the distance)
  { const tT = texCanvas(512, 512, (c, w, h) => { const rr = rng(23); c.fillStyle = '#4a4040'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '20,24,16' : '90,80,70'},${rr() * 0.3})`; c.beginPath(); c.arc(rr() * w, rr() * h, 1 + rr() * 6, 0, 7); c.fill(); } });
    tT.wrapS = tT.wrapT = THREE.RepeatWrapping; tT.repeat.set(40, 40);
    
    // pines on the slopes above the town
    const pine = toon('#2a3a2e', '#0a120c', { rim: '#ff8a5a', rimAmt: 0.5, mid: '#1a261e' });
    for (let k = 0; k < 260; k++) { const side = r() < 0.5 ? -1 : 1, x = side * (30 + r() * 160), y = 40 + r() * 320, hh = 6 + r() * 6, m = M(new THREE.ConeGeometry(1.8 + r(), hh, 7).rotateX(Math.PI / 2), pine, 0.05); m.position.set(x, y, terrainH(x, y) + hh / 2 - 0.5); } }
  // the town behind the street: rows of roofs climbing the slope on both sides (silhouettes with lit windows)
  for (let k = 0; k < 90; k++) { const side = r() < 0.5 ? -1 : 1, x = side * (16 + r() * 60), y = -20 + r() * 220, w = 6 + r() * 6, d = 6 + r() * 5, h = 4 + r() * 6, zb = terrainH(x, y);
    const b = new THREE.Mesh(new THREE.BoxGeometry(d, w, h), toon(PAL[k % PAL.length][1], '#1a1216', { rimAmt: 0 })); b.position.set(x, y, zb + h / 2); b.receiveShadow = true; b.castShadow = true; scene.add(b);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.72, 2.6, 4, 1).rotateX(Math.PI / 2), toon('#6a3a2e', '#20100c', { rimAmt: 0.5, rim: '#ff9a6a' })); roof.rotation.z = Math.PI / 4; roof.scale.set(d / Math.max(w, d), w / Math.max(w, d), 1); roof.position.set(x, y, zb + h + 1.3); roof.castShadow = true; scene.add(roof);
    if (r() < 0.6) { const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.1), new THREE.MeshBasicMaterial({ color: hex(r() < 0.8 ? '#ffc070' : '#c8d8ff') })); lw.position.set(x - side * (d / 2 + 0.02), y + (r() - 0.5) * w * 0.6, zb + 1.5 + r() * (h - 2)); lw.up.set(0, 0, 1); lw.lookAt(lw.position.clone().add(V3(-side, 0, 0))); scene.add(lw); LIVE.farWins = (LIVE.farWins || []).concat([lw]); } }
  // steel street lamps (the film's lamp post for the touch in chunk 10) every 16 m, alternating sides
  const pole = toon('#5a5e66', '#16181c', { rim: '#ffc8a0', rimAmt: 0.9, mid: '#34383e' });
  for (let k = 0; k < 11; k++) { const s = k % 2 ? 1 : -1, y = -4 + k * 16, x = s * (RW + 0.45), z0 = zr(y) + 0.14;
    cyl(0.09, 0.5, pole, [x, y, z0 + 0.25], 0.006); cyl(0.06, 5.6, pole, [x, y, z0 + 2.8], 0.006);
    const arm = M(geo(...capsuleGeo(1.2, 0.035, 0.035)), pole, 0.004); segPlace(arm, V3(x, y, z0 + 5.5), V3(x - s * 1.2, y, z0 + 5.65));
    box(0.55, 0.3, 0.14, pole, [x - s * 1.3, y, z0 + 5.6], 0.005);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.03), new THREE.MeshBasicMaterial({ color: hex('#fff0d0') })); bulb.position.set(x - s * 1.3, y, z0 + 5.52); scene.add(bulb);
    const sp = new THREE.SpotLight(hex('#ffd8a8'), 30, 14, 0.8, 0.65, 1.4); sp.position.set(x - s * 1.3, y, z0 + 5.45); sp.target.position.set(x - s * 1.7, y, z0); scene.add(sp); scene.add(sp.target);
    LIVE.lamps.push({ sp, bulb, y, k }); }
  // overhead wires between the houses, a road sign at the cross lane, parked hatchback (no brand), a fallen bicycle, bins, a bench
  const wire = toon('#121014', '#060508', { rimAmt: 0 });
  for (const [yy, z0] of [[10, 9.2], [26, 10.4], [52, 11.4], [74, 12.6], [98, 14.2]]) for (const dz of [0, 0.4]) { const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(V3(-BX + u * 2 * BX, yy + u * 1.5, zr(yy) + z0 - 6 + dz - Math.sin(Math.PI * u) * 0.7)); } M(geo(...tubeGeo(pts, 0.014, 5)), wire, 0); }
  { const y = 36, x = RW + 0.6, z0 = zr(y) + 0.14; cyl(0.04, 2.4, pole, [x, y, z0 + 1.2], 0.004);
    const sT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#c82a2a'; c.beginPath(); c.moveTo(w / 2, 6); c.lineTo(w - 6, h - 10); c.lineTo(6, h - 10); c.closePath(); c.fill(); c.fillStyle = '#f4f0e8'; c.beginPath(); c.moveTo(w / 2, 26); c.lineTo(w - 24, h - 22); c.lineTo(24, h - 22); c.closePath(); c.fill(); c.fillStyle = '#1a1a1a'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.fillText('!', w / 2, h - 30); });
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.75), new THREE.MeshLambertMaterial({ map: sT, transparent: true })); sg.position.set(x, y - 0.02, z0 + 2.3); sg.up.set(0, 0, 1); sg.lookAt(sg.position.clone().add(V3(0, -1, 0))); scene.add(sg); }
  buildHatchback(V3(-(RW - 1.0), 24, zr(24)), Math.PI / 2 + 0.03, '#5a7a8a');
  buildHatchback(V3(RW - 1.0, 61, zr(61)), -Math.PI / 2 - 0.02, '#8a5a4a');
  { const bk = new THREE.Group(); scene.add(bk); bk.position.set(1.6, 18, zr(18) + 0.04); bk.rotation.z = 0.6; const fr = toon('#c83a3a', '#4a0e10', { rim: '#ffd0b0', rimAmt: 1 }), tyre = toon('#18161a', '#050406', { rim: '#8a8aa0' });
    for (const yy of [-0.52, 0.52]) { const t2 = M(new THREE.TorusGeometry(0.33, 0.025, 6, 28), tyre, 0.004); scene.remove(t2); t2.position.set(0, yy, 0.03); bk.add(t2); }
    for (const [a, b] of [[[0, -0.52], [0, 0.0]], [[0, 0.0], [0.05, 0.52]], [[0, -0.52], [0.02, -0.1]], [[0.0, 0.0], [0.06, -0.15]]]) { const m = rod(V3(a[0], a[1], 0.06), V3(b[0], b[1], 0.08), 0.018, fr); scene.remove(m); bk.add(m); } }
  const binM = toon('#3a5a4a', '#101a14', { rim: '#ffd0a0' });
  for (const [x, y] of [[-(RW + 1.2), 9], [RW + 1.3, 30], [-(RW + 1.4), 47]]) { box(0.6, 0.6, 1.0, binM, [x, y, zr(y) + 0.64], 0.008); }
  // trees on the cross lane corners and up the road
  const trunk = toon('#3a2a22', '#120a08', { rim: '#ff9a6a' }), crown = toon('#2e4a32', '#0c160e', { rim: '#ff9a6a', rimAmt: 0.6, mid: '#1e3222' });
  for (const [x, y] of [[-(RW + 1.1), 40], [RW + 1.0, 43], [-(RW + 1.2), 110], [RW + 1.2, 128]]) { const z0 = zr(y) + 0.14; rod(V3(x, y, z0), V3(x + 0.1, y, z0 + 3.4), 0.12, trunk, 0.006);
    for (let k = 0; k < 5; k++) { const m = M(geo(...ellipGeo(1.1 + r() * 0.5, 1.1 + r() * 0.5, 0.9 + r() * 0.4, 16, 10)), crown, 0.01); m.position.set(x + (r() - 0.5) * 1.4, y + (r() - 0.5) * 1.4, z0 + 3.6 + r() * 1.4); } }
  // rain: streaks in a box that follows the camera; ripples on the road; steam sheets on the hot asphalt
  { const n = 6000, pos = new Float32Array(n * 6), g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    LIVE.rain = new THREE.LineSegments(g2, new THREE.LineBasicMaterial({ color: hex('#c8b8c8'), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); LIVE.rain.frustumCulled = false; scene.add(LIVE.rain);
    LIVE.rainSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]); }
  { const ringM = new THREE.MeshBasicMaterial({ color: hex('#ffd0c0'), transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending }); LIVE.ringM = ringM;
    for (let k = 0; k < 500; k++) { const y = -4 + Math.pow(r(), 1.6) * 60, x = (r() - 0.5) * 2 * (RW + SW), rad = 0.04 + r() * 0.12, m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.86, rad, 20), ringM); m.rotation.x = Math.atan(GRADE); m.position.set(x, y, zr(y) + (Math.abs(x) > RW ? 0.155 : 0.008)); scene.add(m); LIVE.ripples.push([m, r(), rad]); } }
  { const stT = texCanvas(64, 64, (c) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,255,255,.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); });
    for (let k = 0; k < 60; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, opacity: 0.2, color: hex('#ffb090') })); scene.add(sp); LIVE.steam.push([sp, r(), r(), r()]); }
    LIVE.smokeT = stT; }
}
function buildHatchback(pos, yaw, col) {
  const G2 = new THREE.Group(); scene.add(G2); G2.position.copy(pos); G2.rotation.z = yaw; G2.rotation.y = 0; G2.rotation.x = 0;
  const add2 = m => { scene.remove(m); G2.add(m); return m; };
  const paint = toon(col, '#1a1418', { rim: '#ffc0a0', rimAmt: 0.9, mid: hex(col).multiplyScalar(0.6).getStyle() });
  add2(M(new RoundedBoxGeometry(3.8, 1.7, 0.7, 3, 0.16), paint, 0.012)).position.z = 0.62;
  const cab = add2(M(new RoundedBoxGeometry(2.2, 1.56, 0.62, 3, 0.14), toon('#2a2e3a', '#0c0e14', { rim: '#ffb0a0', rimAmt: 1 }), 0.01)); cab.position.set(-0.35, 0, 1.2);
  add2(M(new RoundedBoxGeometry(2.0, 1.5, 0.08, 2, 0.03), paint, 0.006)).position.set(-0.4, 0, 1.52);
  const tyre = toon('#1c1a20', '#060508', { rim: '#8a8aa0', rimAmt: 0.6 });
  for (const x of [-1.2, 1.2]) for (const s of [-1, 1]) { const w2 = add2(M(new THREE.CylinderGeometry(0.31, 0.31, 0.22, 24), tyre, 0.008)); w2.position.set(x, s * 0.78, 0.31); }
  for (const s of [-1, 1]) { const hl = add2(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.14), flatM('#d8d4c8'))); hl.position.set(1.91, s * 0.6, 0.78); const tl = add2(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.2), flatM('#8a1a1a'))); tl.position.set(-1.91, s * 0.62, 0.84); }
  return G2;
}
// ---------------------------------------------------------------- the volcano + crater (set volcano_crater at the peak)
function buildVolcano() {
  const r = rng(71), P0 = VOLC.peak, cr = VOLC.crater;
  // one heightfield for the whole backdrop: the slopes around the town rising into the volcano (ridges, gullies, the crater bowl);
  // vertex colours by height (scrub low, ash and rock high); fog-free so the mountain stands over the town at night
  const N = 420, SZ = 1500, hf = new THREE.PlaneGeometry(SZ, SZ, N, N), p = hf.attributes.position, cols = [];
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 520, z = Math.hypot(x - VOLC.peak.x, y - VOLC.peak.y) < VOLC.crater + 3 ? VOLC.peak.z - 30 : terrainH(x, y); p.setY(i, y); p.setZ(i, z);
    const u = clamp((z - zr(y)) / 200, 0, 1), k = 0.85 + 0.3 * Math.sin(x * 0.11 + y * 0.07) * Math.sin(x * 0.031 - y * 0.05);
    const c0 = [0.34, 0.33, 0.28], c1 = [0.36, 0.3, 0.3], c2 = [0.26, 0.22, 0.23]; const cc = u < 0.4 ? c0.map((q, n) => lerp(q, c1[n], u / 0.4)) : c1.map((q, n) => lerp(q, c2[n], (u - 0.4) / 0.6)); cols.push(...cc.map(q => q * k)); }
  hf.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); hf.computeVertexNormals();
  const vT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#c8c0b8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,16,16' : '255,240,230'},${r() * 0.16})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 5, 0, 7); c.fill(); } });
  vT.wrapS = vT.wrapT = THREE.RepeatWrapping; vT.repeat.set(60, 60);
  const vm = toon('#ffffff', '#5a4c50', { map: vT, rimAmt: 0, mid: '#8a7a7c', step: 0.3 }); vm.vertexColors = true; vm.fog = false; LIVE.volcM = vm;
  const v = new THREE.Mesh(hf, vm); v.receiveShadow = true; scene.add(v); LIVE.volc = v;
  // the crater: a magma lake with a cracked black crust (emissive), jagged rim rocks, smoke, a burnt tree
  const magT = texCanvas(512, 512, (c, w, h) => { const g2 = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g2.addColorStop(0, '#fff0a0'); g2.addColorStop(0.35, '#ffa030'); g2.addColorStop(0.75, '#e0400c'); g2.addColorStop(1, '#601008'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(20,10,8,.92)'; c.beginPath(); const cx = r() * w, cy = r() * h, rr = 10 + r() * 50; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28, q = rr * (0.6 + r() * 0.5); k ? c.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q) : c.moveTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } c.closePath(); c.fill(); } });
  LIVE.magM = new THREE.MeshBasicMaterial({ map: magT, fog: false }); const mag = new THREE.Mesh(new THREE.CircleGeometry(cr, 48), LIVE.magM); mag.position.set(P0.x, P0.y, P0.z - 12); scene.add(mag); LIVE.mag = mag;
  const rock = toon('#3a302e', '#0a0606', { rim: '#ff7a3a', rimAmt: 1, mid: '#22181a' }); rock.fog = false;
  for (let k = 0; k < 90; k++) { const a = r() * 6.28, d = cr + 2 + r() * 10, s = 0.5 + r() * r() * 3.5, m = M(new THREE.DodecahedronGeometry(s, 0), rock, 0.06); const rx = P0.x + Math.cos(a) * d, ry = P0.y + Math.sin(a) * d; m.position.set(rx, ry, (d < cr + 3 ? P0.z : terrainH(rx, ry)) - s * 0.3); m.scale.set(1, 0.7 + r() * 0.6, 0.5 + r() * 0.8); m.rotation.set(r() * 3, r() * 3, r() * 3); }
  // boulders, lava bombs and old flow tongues scattered over the upper cone (the slopes read as rock, not a smooth sheet)
  { const bomb = toon('#4a3c3a', '#0c0808', { rim: '#ff7a3a', rimAmt: 0.6, mid: '#2a2020' }); bomb.fog = false;
    for (let k = 0; k < 700; k++) { const a = r() * 6.28, d = cr + 4 + Math.pow(r(), 1.6) * 170, s = 0.3 + r() * r() * 3.2, bx = P0.x + Math.cos(a) * d, by = P0.y + Math.sin(a) * d, m = M(new THREE.DodecahedronGeometry(s, 0), bomb, d < 60 ? 0.02 : 0);
      m.position.set(bx, by, terrainH(bx, by) - s * 0.25); m.scale.set(1, 0.7 + r() * 0.5, 0.5 + r() * 0.4); m.rotation.set(r() * 3, r() * 3, r() * 3); m.castShadow = false; }
    const flow = toon('#2a2224', '#060404', { rim: '#ff6a3a', rimAmt: 0.5, mid: '#181214' }); flow.fog = false;
    for (let f = 0; f < 9; f++) { const a0 = r() * 6.28, pts = []; for (let i = 0; i <= 16; i++) { const d = cr + 3 + i * 9, a = a0 + 0.08 * Math.sin(i * 0.7 + f), px = P0.x + Math.cos(a) * d, py = P0.y + Math.sin(a) * d; pts.push(V3(px, py, terrainH(px, py) + 0.4)); }
      const [vs, fs] = tubeGeo(pts, 2.2, 7, u => 1 - 0.5 * u); const m = new THREE.Mesh(geo(vs, fs), flow); m.scale.z = 1; scene.add(m); } }
  // the rim point where the crater camera stands (south side, facing north into the crater): small rocks, ash, the burnt tree
  const RIM = V3(P0.x + cr + 1.5, P0.y + 3, 0); RIM.z = terrainH(RIM.x, RIM.y) + 0.5; LIVE.rim = RIM;
  { const wT = texCanvas(512, 128, (c, w, h) => { c.fillStyle = '#5a4a48'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4 + r() * 10) { c.fillStyle = ['#4a3a3a', '#6a5650', '#3a2e30', '#7a6458', '#2e2426'][Math.floor(r() * 5)]; c.globalAlpha = 0.6; c.fillRect(0, y, w, 3 + r() * 8); } c.globalAlpha = 1; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '10,6,6' : '140,110,100'},${r() * 0.35})`; c.fillRect(r() * w, r() * h, 2 + r() * 10, 2 + r() * 30); } const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(255,90,20,.6)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    wT.wrapS = THREE.RepeatWrapping; wT.repeat.set(5, 1); const wm = toon('#ffffff', '#2a1a1a', { map: wT, rim: '#ff7a3a', rimAmt: 0.6, mid: '#5a3a34' }); wm.side = THREE.BackSide; wm.fog = false;
    const wg = new THREE.CylinderGeometry(cr + 3.5, cr - 5, 34, 120, 24, true).rotateX(Math.PI / 2); { const wp = wg.attributes.position; for (let i = 0; i < wp.count; i++) { const x = wp.getX(i), y = wp.getY(i), z = wp.getZ(i), a = Math.atan2(y, x), rr = Math.hypot(x, y);
      const k = 1 + 0.05 * Math.sin(a * 9 + z * 0.3) + 0.035 * Math.sin(a * 23 - z * 0.7) + 0.02 * Math.sin(a * 51 + z * 1.9) + 0.03 * Math.round(Math.sin(z * 0.9 + a * 2)) ; wp.setX(i, x * k); wp.setY(i, y * k); } wg.computeVertexNormals(); }
    const wall = new THREE.Mesh(wg, wm); wall.position.set(P0.x, P0.y, P0.z - 15.5); wall.receiveShadow = true; scene.add(wall); }
  // ledges and fallen blocks inside the crater wall, a crust rim floating at the edge of the magma
  for (let k = 0; k < 140; k++) { const a = r() * 6.28, z = P0.z - 12 + r() * 12, d = cr - 4 + (z - (P0.z - 12)) / 12 * 6.5, s = 0.4 + r() * r() * 2.6, m = M(new THREE.DodecahedronGeometry(s, 0), rock, 0.03); m.position.set(P0.x + Math.cos(a) * d, P0.y + Math.sin(a) * d, z); m.scale.set(1, 0.6 + r() * 0.6, 0.4 + r() * 0.5); m.rotation.set(r() * 3, r() * 3, r() * 3); }
  { const crust = toon('#1a1414', '#050303', { rim: '#ff9a4a', rimAmt: 1 }); crust.fog = false; for (let k = 0; k < 60; k++) { const a = r() * 6.28, d = cr - 4 - r() * 6, m = M(new THREE.BoxGeometry(1 + r() * 3, 0.8 + r() * 2, 0.3), crust, 0.02); m.position.set(P0.x + Math.cos(a) * d, P0.y + Math.sin(a) * d, P0.z - 11.9); m.rotation.z = r() * 3; } }
  for (let k = 0; k < 60; k++) { const m = M(new THREE.DodecahedronGeometry(0.15 + r() * 0.5, 0), rock, 0.01); const qx = RIM.x + 2 + r() * 8, qy = RIM.y + (r() - 0.5) * 12; m.position.set(qx, qy, terrainH(qx, qy) - 0.1); m.rotation.set(r() * 3, r() * 3, r() * 3); }
  { const burnt = toon('#1a1414', '#050303', { rim: '#ff8a4a', rimAmt: 1 }); burnt.fog = false; const tx = RIM.x + 3.0, ty = RIM.y - 1.0, tz = terrainH(RIM.x + 3, RIM.y - 1) - 0.2;
    const br = (a, b, rr, d) => { M(geo(...tubeGeo([a, a.clone().lerp(b, 0.5).add(V3((r() - 0.5) * 0.3, (r() - 0.5) * 0.3, 0)), b], rr, 7, u => 1 - 0.5 * u)), burnt, 0.02); if (d > 3) return;
      for (let k = 0; k < 2; k++) { const dir = b.clone().sub(a).normalize(), nd = dir.clone().add(V3((r() - 0.5) * 1.4, (r() - 0.5) * 1.4, (r() - 0.2) * 0.6)).normalize(); br(b, b.clone().addScaledVector(nd, a.distanceTo(b) * (0.55 + r() * 0.2)), rr * 0.6, d + 1); } };
    br(V3(tx, ty, tz), V3(tx + 0.3, ty, tz + 3.2), 0.18, 0); }
  // the lava river (lava variants): a glowing ribbon down the south slope from a notch in the rim
  { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, rad = cr + (360 - cr) * Math.pow(u, 1.1), a = -Math.PI / 2 + 0.25 * Math.sin(u * 5) + 0.08;
      const px = P0.x + Math.cos(a) * rad, py = P0.y + Math.sin(a) * rad; pts.push(V3(px, py, terrainH(px, py) + 1.5)); }
    const lavT = texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#a01a08'); g2.addColorStop(0.5, '#ffb040'); g2.addColorStop(1, '#a01a08'); c.fillStyle = g2; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { c.fillStyle = 'rgba(30,10,8,.8)'; c.fillRect(r() * w, r() * h, 6 + r() * 20, 4 + r() * 12); } });
    const [vs, fs] = tubeGeo(pts, 5, 8, u => 0.5 + 0.9 * u); const lg2 = geo(vs, fs); LIVE.lavaM = new THREE.MeshBasicMaterial({ color: hex('#ff7a2a'), fog: false }); LIVE.lava = new THREE.Mesh(lg2, LIVE.lavaM); scene.add(LIVE.lava); LIVE.lavaPts = pts; }
  // smoke column from the crater (lit from below in lava variants)
  for (let k = 0; k < 26; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: LIVE.smokeT, transparent: true, depthWrite: false, fog: false, opacity: 0.5 })); scene.add(sp); LIVE.smoke = (LIVE.smoke || []).concat([[sp, r(), r()]]); }
}

// ---------------------------------------------------------------- lights and variants
function skyTex(stops, glowAt) { return texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); stops.forEach(([u, col]) => g2.addColorStop(u, col)); c.fillStyle = g2; c.fillRect(0, 0, w, h); }); }
const VARIANTS = {
  lava:     { sky: [[0, '#0a0408'], [0.42, '#2a0c10'], [0.5, '#8a2a14'], [0.53, '#3a1410'], [1, '#100808']], fog: '#3a1616', fogD: 0.011, glow: 1, lavaFlow: 1, rain: 1, lamps: 1, wins: 1, warm: 1, sun: 0, grade: 'lava', volc: '#a07c76' },
  dusk:     { sky: [[0, '#0a1030'], [0.4, '#1c2c5a'], [0.5, '#5a5a8a'], [0.53, '#2a2a50'], [1, '#0a0a18']], fog: '#2a3050', fogD: 0.009, glow: 0.05, lavaFlow: 0, rain: 0, lamps: 1, wins: 0.7, warm: 0, sun: 0, grade: 'dusk', volc: '#4a4c66' },
  rain_red: { sky: [[0, '#06060e'], [0.42, '#141428'], [0.5, '#4a1a20'], [0.53, '#1a1220'], [1, '#08060c']], fog: '#1c1824', fogD: 0.012, glow: 0.35, lavaFlow: 0, rain: 1, lamps: 1, wins: 0.8, warm: 0.3, sun: 0, grade: 'night', volc: '#5a5060' },
  dawn:     { sky: [[0, '#3a4a64'], [0.42, '#6a7a92'], [0.5, '#a8acb8'], [0.53, '#6a7080'], [1, '#2a2e38']], fog: '#7a808e', fogD: 0.01, glow: 0, lavaFlow: 0, rain: 0, lamps: 1, wins: 0.3, warm: 0, sun: 0, grade: 'dawn', volc: '#9a9ca8' },
  sunrise:  { sky: [[0, '#4a6a9a'], [0.42, '#a8b8d0'], [0.5, '#ffd8a0'], [0.53, '#d8b090'], [1, '#5a4a48']], fog: '#d8b8a0', fogD: 0.007, glow: 0, lavaFlow: 0, rain: 0, lamps: 0, wins: 0, warm: 0, sun: 1, grade: 'sunrise', volc: '#e8d0c0' },
};
let VAR = VARIANTS.lava;
function townLights() {
  const L = LIVE.lights;
  // lava glow: a hard key from up the road and high (shadows of the houses across the road), plus a broad warm point over the town
  const key = new THREE.DirectionalLight(hex('#ff6a2a'), 2.4); key.position.set(6, 160, 120); key.target.position.set(0, 20, 0); scene.add(key); scene.add(key.target); L.key = key;
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006; const sc = key.shadow.camera; sc.left = -30; sc.right = 30; sc.top = 40; sc.bottom = -40; sc.near = 10; sc.far = 400;
  const glow = new THREE.PointLight(hex('#ff4a1a'), 0, 220, 1.0); glow.position.set(0, 120, 60); scene.add(glow); L.glow = glow;
  // cold rain/moon fill from behind the camera (rims on the wet figures), sunrise key low from the right
  const fill = new THREE.DirectionalLight(hex('#6a7aff'), 0.25); fill.position.set(-20, -60, 30); scene.add(fill); L.fill = fill;
  const sun = new THREE.DirectionalLight(hex('#ffd8a0'), 0); sun.position.set(80, 10, 18); sun.target.position.set(0, 30, 0); scene.add(sun); scene.add(sun.target); L.sun = sun;
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 50, bottom: -50, near: 10, far: 300 });
  const crater = new THREE.PointLight(hex('#ff7a2a'), 0, 48, 1.2); crater.position.copy(VOLC.peak).add(V3(0, 0, 2)); scene.add(crater); L.crater = crater;
}
function setVariant(name) {
  VAR = VARIANTS[name]; TOWN.light = name;
  scene.fog.color = hex(VAR.fog); scene.fog.density = VAR.fogD; scene.background = hex(VAR.sky[1][1]);
  LIVE.skyM.map = skyTex(VAR.sky); LIVE.skyM.needsUpdate = true;
  const L = LIVE.lights; L.key.intensity = 2.4 * VAR.glow + 0.5 * (name === 'dusk' ? 1 : 0); L.key.color = hex(name === 'dusk' ? '#6a7ac8' : name === 'dawn' ? '#a8b0c8' : '#ff6a2a'); if (name === 'dawn') L.key.intensity = 0.9;
  L.glow.intensity = 1600 * VAR.glow; L.sun.intensity = 3.2 * VAR.sun; L.fill.intensity = name === 'sunrise' ? 0.5 : 0.25; L.fill.color = hex(name === 'sunrise' ? '#8ab0ff' : '#6a7aff');
  L.crater.intensity = 9000 * Math.max(VAR.glow, 0.15);
  LIVE.lava.visible = VAR.lavaFlow > 0; LIVE.volcM.color = hex(VAR.volc);
  LIVE.magM.color = hex(VAR.glow > 0.3 ? '#ffffff' : VAR.glow > 0 ? '#c08070' : '#6a5050');
  for (const lm of LIVE.lamps) { lm.sp.visible = VAR.lamps > 0; lm.bulb.material.color = hex(VAR.lamps > 0 ? '#fff0d0' : '#8a8a84'); }
  for (const gm of LIVE.glowMats) gm.opacity = VAR.wins;
  for (const fw of LIVE.farWins || []) fw.visible = VAR.wins > 0.2;
  LIVE.rain.visible = VAR.rain > 0; LIVE.ringM.opacity = 0.18 * VAR.rain;
  LIVE.asphM.color = hex(name === 'sunrise' ? '#8a8690' : '#46424a'); LIVE.asphM.opacity = 1;
  LIVE.ringM.color = hex(VAR.glow > 0.3 ? '#ffd0c0' : '#c8d4ff'); LIVE.rain.material.color = hex(VAR.glow > 0.3 ? '#ffb8a0' : '#c0ccff');
}
const noise = (t, s) => 0.5 + 0.25 * Math.sin(t * 7.3 + s) + 0.15 * Math.sin(t * 13.1 + s * 2.3) + 0.1 * Math.sin(t * 23.7 + s * 0.7);
function townLive(t) {
  const L = LIVE.lights;
  if (VAR.glow > 0) { const k = 0.85 + 0.25 * noise(t * 0.5, 1); L.glow.intensity = 1600 * VAR.glow * k; L.key.intensity = 2.4 * VAR.glow * (0.9 + 0.15 * noise(t * 0.4, 3)); }
  // lamps: one flickers (the steel lamp post in chunk 10)
  for (const lm of LIVE.lamps) if (lm.k === 2 && VAR.lamps > 0) { const on = (Math.sin(t * 37) > -0.7 || Math.sin(t * 3.1) > 0) ? 1 : 0.1; lm.sp.intensity = 30 * on; lm.bulb.material.color.setScalar(on > 0.5 ? 1 : 0.4); }
  // rain streaks around the camera (wrap in a 40 x 40 x 16 m box)
  if (VAR.rain > 0) { const P2 = LIVE.rain.geometry.attributes.position, c = cam.position;
    for (let i = 0; i < LIVE.rainSeeds.length; i++) { const [a, b, s, d] = LIVE.rainSeeds[i], x = c.x - 20 + ((a * 40 - c.x + 1000) % 40 + 40) % 40 + 0 * d, y = c.y - 6 + Math.pow(b, 1.4) * 46, z0 = c.z - 6, z = z0 + (16 - ((s * 16 + t * 11 * (0.85 + 0.3 * d)) % 16)), Lr = 0.5 + 0.4 * d;
      P2.setXYZ(2 * i, x, y, z); P2.setXYZ(2 * i + 1, x + 0.05 * Lr, y - 0.03 * Lr, z - Lr); }
    P2.needsUpdate = true;
    for (const [m, ph, rad] of LIVE.ripples) { const u = (t * 1.6 + ph) % 1; m.scale.setScalar(0.3 + u * 1.4); m.visible = u < 0.85; } }
  // steam sheets off the warm wet road (lava variant), drifting uphill
  for (const [sp, a, b, c2] of LIVE.steam) { const on = VAR.glow > 0.3 && VAR.rain > 0, life = (t * 0.12 * (0.6 + a) + b) % 1, y = cam.position.y + 3 + c2 * 50;
    sp.visible = on; sp.position.set((a - 0.5) * 2 * RW, y + life * 3, zr(y) + 0.2 + life * 1.6); const s = 1.4 + life * 3; sp.scale.set(s * 1.6, s * 0.6, 1); sp.material.opacity = 0.16 * Math.sin(Math.PI * life); }
  // smoke column over the crater
  for (const [sp, a, b] of LIVE.smoke) { const life = (t * 0.04 + b) % 1, P0 = VOLC.peak; sp.position.set(P0.x + (a - 0.5) * 30 + life * 60, P0.y + (b - 0.5) * 20 + life * 20, P0.z + 5 + life * 160); const s = 30 + life * 90; sp.scale.set(s, s, 1);
    sp.material.opacity = (VAR.name === 'sunrise' ? 0.2 : 0.55) * Math.sin(Math.PI * life); sp.material.color = hex(VAR.glow > 0.3 ? (life < 0.4 ? '#ff7a4a' : '#5a2a2a') : VAR.sun ? '#d8c8c0' : '#3a3440'); }
  LIVE.magM.color.setScalar((VAR.glow > 0.3 ? 1 : 0.5) * (0.9 + 0.12 * noise(t * 0.3, 7)));
}
// ---------------------------------------------------------------- grade
const GRADES = {
  lava:    { bloom: 0.85, top: 'rgba(255,90,40,.28)', mid: 'rgba(160,60,60,.12)', bot: 'rgba(90,60,120,.25)', vig: 'rgba(14,2,4,.6)', f: 'saturate(0.95) contrast(1.06)' },
  dusk:    { bloom: 0.6, top: 'rgba(90,110,220,.3)', mid: 'rgba(120,110,180,.15)', bot: 'rgba(200,150,120,.18)', vig: 'rgba(4,4,20,.55)', f: 'saturate(0.9) contrast(1.04)' },
  night:   { bloom: 0.75, top: 'rgba(110,100,180,.25)', mid: 'rgba(120,90,140,.12)', bot: 'rgba(200,120,90,.18)', vig: 'rgba(4,2,12,.6)', f: 'saturate(0.9) contrast(1.06)' },
  dawn:    { bloom: 0.5, top: 'rgba(170,185,210,.3)', mid: 'rgba(150,160,180,.15)', bot: 'rgba(120,125,140,.2)', vig: 'rgba(10,12,20,.45)', f: 'saturate(0.7) contrast(1.02) brightness(1.1)' },
  sunrise: { bloom: 0.6, top: 'rgba(255,210,150,.25)', mid: 'rgba(255,190,140,.12)', bot: 'rgba(150,130,160,.2)', vig: 'rgba(30,14,10,.4)', f: 'saturate(0.95) contrast(1.03) brightness(1.06)' },
};
function rain2d(seed) { if (!VAR.rain) return; const r = rng(seed); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 80; i++) { const x = r() * W, y = r() * H, L2 = 40 + r() * 170, a = 0.1 + r() * 0.35; g.strokeStyle = VAR.glow > 0.3 ? `rgba(255,200,180,${a})` : `rgba(225,232,255,${a})`; g.lineWidth = 1 + r() * 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L2 * 0.05, y + L2); g.stroke(); }
  g.restore(); }
function grade(seed) {
  const G3 = GRADES[VAR.grade];
  bg2.filter = 'brightness(0.66) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = G3.bloom; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, G3.top); gr.addColorStop(0.55, G3.mid); gr.addColorStop(1, G3.bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, G3.vig); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = G3.f; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
// ---------------------------------------------------------------- test stills
const TESTS = [
  // 0 c01_s001-like: low on the wet asphalt behind Kirito, up the road to the volcano (lava)
  { v: 'lava', cam: [V3(0.9, 1.2, zr(1.2) + 0.45), V3(-0.2, 60, zr(60) + 9), 18], k: true },
  // 1 worm-eye from the road, roof edge for scale, the sky over the town (lava)
  { v: 'lava', cam: [V3(2.6, 20, zr(20) + 0.25), V3(4.5, 34, zr(34) + 14), 14], k: false },
  // 2 c06_s026 dusk: from the bottom of the main road, the volcano a dark wedge over the roofs
  { v: 'dusk', cam: [V3(-1.2, -10, zr(-10) + 1.6), V3(0, 80, zr(80) + 14), 24], k: false },
  // 3 c09_s016: high top-down over the town, almost a map (rain_red)
  { v: 'lava', cam: [V3(-40, -50, 75), V3(0, 60, 0), 24], k: false },
  // 4 c10_s004-like: curb height at the steel lamp post (the flickering one), rain (lava)
  { v: 'lava', cam: [V3(-2.6, 26.2, zr(26) + 1.4), V3(-4.2, 28, zr(28) + 1.9), 32], k: false },
  // 5 c13_s002 sunrise: along the main road
  { v: 'sunrise', cam: [V3(3.0, 0, zr(0) + 1.8), V3(-2, 50, zr(50) + 4), 22], k: false },
  // 6 dawn: wet road, lamps still on
  { v: 'dawn', cam: [V3(-2.0, 30, zr(30) + 1.7), V3(1.5, 80, zr(80) + 4), 24], k: false },
  // 7 volcano_crater: very low on the rim, the burnt tree, the magma lake (lava)
  { v: 'lava', cam: [V3(0, 0, 0), V3(0, 0, 0), 20], k: false, crater: true, cpos: [60, 20, 40, 20] },
  { v: 'lava', cam: [V3(0, 0, 0), V3(0, 0, 0), 20], k: false, crater: true, cpos: [33.5, 4, 1.8, 18] },
];
let CH;
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.max(0, Math.floor(t))), T = TESTS[i];
  if (TOWN.light !== T.v || !renderFrame.done) { setVariant(T.v); renderFrame.done = true; }
  for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = T.k;
  if (T.k) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; }
  if (T.crater) { const R0 = LIVE.rim; { const cp = VOLC.peak.clone().add(V3(T.cpos[0], T.cpos[1], 0)); cp.z = Math.max(VOLC.peak.z, terrainH(cp.x, cp.y)) + T.cpos[2]; look(cp, VOLC.peak.clone().add(V3(-6, -4, -9)), T.cpos[3]); } }
  else look(...T.cam);
  cam.updateMatrixWorld();
  townLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  rain2d(i * 7 + 3); grade(i + 1);
}
buildTown(); buildVolcano(); townLights(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = TESTS.length; window.READY = true;
