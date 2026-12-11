// town_square (absorb_touch, chunk 6 + c01_s004): market day in the mountain town, flat grey daylight, wet cobbles.
// Clutter list: cobbles (wet, shining), the round stone fountain with a carved basin, a column and spraying jets; market stalls with striped
// awnings (apples, fish on steaming ice, pans and keys hanging at the hardware stall, a radio), crates, a lamp post, bunting flags,
// old stone houses around with shutters, balconies, shop signs (invented), the volcano above the roofs with a thin smoke plume.
// Live: fountain spray, flags and awnings flapping, pigeons, fish-ice steam. Plan (m, Z up): fountain at the origin (basin r 2.4);
// stalls on a ring r 6..8; houses on a ring r 12..14; the road leaves north (+Y) up toward the volcano.
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
scene.background = hex('#b8bec4'); scene.fog = new THREE.FogExp2(hex('#aeb4ba'), 0.018);
K_BLIND = false; try { K_BAND = false; } catch (e) { } try { CALM = 1; } catch (e) { }   // CALM: no idle fighter bounce (MOTION_RULES §2c)   // no head band in this film (core flag K_BAND; the try keeps older cores working)
const R0 = rng(303);
const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
const TX = {
  cobble: texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#3e3c3a'; c.fillRect(0, 0, w, h); const r = rng(1), s = 64;
    for (let y = 0; y < h; y += s * 0.8) for (let x = -(y / (s * 0.8) % 2) * s / 2; x < w; x += s) { const v = 105 + r() * 50, ww = s * (0.8 + r() * 0.12), hh = s * 0.66;
      c.fillStyle = `rgb(${v},${v - 4},${v - 10})`; c.beginPath(); c.roundRect(x + 4, y + 4, ww, hh, 14); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.14)'; c.beginPath(); c.roundRect(x + 8, y + 6, ww * 0.7, hh * 0.3, 10); c.fill();
      for (let k = 0; k < 20; k++) { c.fillStyle = `rgba(0,0,0,${r() * 0.15})`; c.fillRect(x + 4 + r() * ww, y + 4 + r() * hh, 2, 2); } }
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(60,80,40,${r() * 0.4})`; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2); } }),
  stone: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#b4ac9c'; c.fillRect(0, 0, w, h); const r = rng(2); for (let y = 0; y < h; y += 64) { c.fillStyle = 'rgba(70,64,54,0.5)'; c.fillRect(0, y, w, 4); for (let x = (y / 64 % 2) * 64; x < w; x += 128) c.fillRect(x, y, 4, 64); }
    for (let i = 0; i < 8000; i++) { const v = 120 + r() * 100; c.fillStyle = `rgba(${v},${v - 6},${v - 16},0.15)`; c.fillRect(r() * w, r() * h, 2, 2); }
    for (let i = 0; i < 20; i++) { c.fillStyle = `rgba(60,70,40,${0.15 + r() * 0.2})`; c.beginPath(); c.ellipse(r() * w, h - r() * 80, 20 + r() * 40, 8 + r() * 14, 0, 0, 7); c.fill(); } }),
  awning: [['#c8302a', '#f2ece0'], ['#2a6a9a', '#f2ece0'], ['#3a8a4a', '#f4e8c8'], ['#e0a020', '#f2ece0']].map(([a, b]) => texCanvas(256, 64, (c, w, h) => { for (let x = 0; x < w; x += 32) { c.fillStyle = (x / 32) % 2 ? a : b; c.fillRect(x, 0, 32, h); } c.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 200; i++) c.fillRect(Math.random() * w, Math.random() * h, 2, 2); })),
  house: [0, 1, 2, 3, 4, 5].map(k => texCanvas(512, 768, (c, w, h) => { const r = rng(40 + k), cols = ['#d8c8a8', '#c8a888', '#b8c0b0', '#e0d0b8', '#c0a8a0', '#d0c098'];
    c.fillStyle = cols[k]; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(60,50,40,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 3, 3); }
    const gr = c.createLinearGradient(0, h * 0.8, 0, h); gr.addColorStop(0, 'rgba(60,50,40,0)'); gr.addColorStop(1, 'rgba(60,50,40,0.4)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    for (let fl = 0; fl < 3; fl++) for (let i = 0; i < 2; i++) { const x = 90 + i * 220, y = 80 + fl * 220; c.fillStyle = '#2a3038'; c.fillRect(x, y, 110, 150); c.fillStyle = 'rgba(200,210,220,0.35)'; c.fillRect(x + 8, y + 8, 40, 60);
      c.fillStyle = ['#3a6a4a', '#7a3a2a', '#3a4a7a'][k % 3]; c.fillRect(x - 46, y, 40, 150); c.fillRect(x + 116, y, 40, 150); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let s2 = 0; s2 < 8; s2++) { c.fillRect(x - 46, y + 10 + s2 * 18, 40, 4); c.fillRect(x + 116, y + 10 + s2 * 18, 40, 4); }
      c.fillStyle = '#e8e0d0'; c.fillRect(x - 6, y + 150, 122, 12); if (fl === 1 && r() > 0.4) { c.fillStyle = '#c83a3a'; for (let f = 0; f < 5; f++) { c.beginPath(); c.arc(x + 10 + f * 22, y + 145, 9, 0, 7); c.fill(); } } }
    c.fillStyle = '#4a3020'; c.fillRect(w / 2 - 60, h - 190, 120, 190); c.fillStyle = 'rgba(255,220,160,0.6)'; c.fillRect(w / 2 - 50, h - 180, 100, 60);
    const names = ['BREAD', 'POST', 'CAFÉ LUMA', 'TAILOR', 'KEYS & LOCKS', 'BOOKS']; c.fillStyle = '#2a2a2a'; c.fillRect(60, h - 250, w - 120, 50); c.fillStyle = '#f4ecd8'; c.font = 'bold 34px "PB Display", sans-serif'; c.textAlign = 'center'; c.fillText(names[k], w / 2, h - 213); })),
  volcano: texCanvas(1024, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9aa2aa'); gr.addColorStop(1, '#c0c4c8'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = '#6a6a70'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.32, h * 0.3); c.lineTo(w * 0.44, h * 0.22); c.lineTo(w * 0.56, h * 0.24); c.lineTo(w * 0.7, h * 0.36); c.lineTo(w, h * 0.8); c.lineTo(w, h); c.fill();
    c.fillStyle = '#585860'; c.beginPath(); c.moveTo(w * 0.44, h * 0.22); c.lineTo(w * 0.4, h); c.lineTo(w * 0.62, h); c.lineTo(w * 0.56, h * 0.24); c.fill();
    for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(200,200,205,${0.25 - i * 0.015})`; c.beginPath(); c.ellipse(w * 0.5 + i * 18, h * 0.18 - i * 14, 30 + i * 8, 18 + i * 4, 0, 0, 7); c.fill(); } }),
};
for (const t of TX.house) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; }   // box faces show the canvas mirrored
const MT = {
  cobble: tmat(rep(TX.cobble, 36, 36), '#1e1e1e', { mid: '#4a4846' }), stone: tmat(rep(TX.stone, 2, 1), '#4e483e', { mid: '#8a8272' }),
  wood: toon('#8a6038', '#30200e', { rim: '#ffffff', rimAmt: 0.4, mid: '#664424' }), dark: toon('#3a3a40', '#121216', { rim: '#ffffff', rimAmt: 0.5 }),
  water: toon('#6a8a96', '#203038', { rim: '#e8f6ff', rimAmt: 0.8, mid: '#4a6a76' }), red: toon('#d83a2a', '#5a1008', { rim: '#ffffff', rimAmt: 0.5 }), green: toon('#5a9a3a', '#1a3a10', { rim: '#ffffff', rimAmt: 0.5 }),
  fish: toon('#b8c4cc', '#4a5660', { rim: '#ffffff', rimAmt: 1, mid: '#8a98a2' }), ice: toon('#e8f4fa', '#8aa8b8', { rim: '#ffffff', rimAmt: 1 }), steel: toon('#c8d0d8', '#4a5058', { rim: '#ffffff', rimAmt: 0.9 }),
  roof: toon('#8a4a34', '#341810', { rim: '#ffffff', rimAmt: 0.3, mid: '#6a3424' }),
};
const STALLS = [];
function build() {
  plane(80, 80, MT.cobble, V3(0, 0, 0), V3(0, 0, 1), V3(0, 1, 0));
  { const refl = new Reflector(new THREE.CircleGeometry(16, 48), { textureWidth: W / 3, textureHeight: H / 3, color: 0x6a6e72, clipBias: 0.003 }); refl.position.set(0, 0, -0.01); scene.add(refl); }
  const wetC = plane(80, 80, tmat(rep(TX.cobble.clone(), 36, 36), '#1e1e1e', { mid: '#4a4846' }), V3(0, 0, 0.002), V3(0, 0, 1), V3(0, 1, 0)); wetC.material.transparent = true; wetC.material.opacity = 0.78;
  // the fountain: basin ring, water, a column with two bowls
  const STN = tmat(rep(TX.stone, 6, 1), '#4e483e', { mid: '#8a8272' });
  const lath = (pts, mat, pos, seg = 48) => { const lg = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); lg.rotateX(Math.PI / 2); const m = M(lg, mat, 0.006); m.position.copy(pos); return m; };
  lath([[2.15, 0], [2.45, 0], [2.5, 0.12], [2.42, 0.55], [2.55, 0.62], [2.55, 0.7], [2.15, 0.7], [2.15, 0.1]], STN, V3(0, 0, 0), 64);
  const water = new THREE.Mesh(new THREE.CircleGeometry(2.16, 48), MT.water); water.position.set(0, 0, 0.5); scene.add(water);
  lath([[0, 0], [0.35, 0], [0.3, 0.3], [0.22, 1.3], [0.3, 1.4], [0.22, 1.5], [0.2, 2.3], [0, 2.3]], STN, V3(0, 0, 0.4));
  lath([[0, 0], [0.2, 0], [1.1, 0.25], [1.2, 0.35], [0.0, 0.2]], STN, V3(0, 0, 1.55)); lath([[0, 0], [0.12, 0], [0.6, 0.18], [0.65, 0.26], [0, 0.14]], STN, V3(0, 0, 2.45));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; const lion = M(geo(...ellipGeo(0.18, 0.14, 0.16)), STN, 0.004); lion.position.set(Math.cos(a) * 0.28, Math.sin(a) * 0.28, 1.15); }
  // market stalls on a ring
  const goods = (k, x, y, a) => { const up = V3(Math.cos(a), Math.sin(a), 0);
    if (k === 0) for (let i = 0; i < 24; i++) { const ap2 = M(new THREE.SphereGeometry(0.06, 10, 8), i % 3 ? MT.red : MT.green, 0.002); ap2.position.set(x + (R0() - 0.5) * 1.4, y + (R0() - 0.5) * 0.4, 0.95 + R0() * 0.06); }
    if (k === 1) { box(1.5, 0.6, 0.08, MT.ice, [x, y, 0.92], 0.003); for (let i = 0; i < 6; i++) { const f = M(geo(...ellipGeo(0.2, 0.05, 0.035)), MT.fish, 0.002); f.position.set(x - 0.6 + i * 0.24, y + (R0() - 0.5) * 0.3, 0.99); f.rotation.z = 0.3 * (R0() - 0.5); } window.FISHP = V3(x, y, 1.0); }
    if (k === 2) { for (let i = 0; i < 6; i++) { const pan = cyl(0.11, 0.02, MT.steel, [x - 0.6 + i * 0.24, y + 0.2, 1.75], 0.002, 20); pan.rotation.set(Math.PI / 2, 0, a); } for (let i = 0; i < 14; i++) { const key = box(0.015, 0.004, 0.07, toon('#d8b860', '#6a5010', { rim: '#fff', rimAmt: 1 }), [x - 0.7 + i * 0.1, y + 0.25, 1.95], 0.001); key.rotation.z = a; }
      const radio = M(new RoundedBoxGeometry(0.3, 0.12, 0.18, 2, 0.02), MT.red, 0.002); radio.position.set(x + 0.5, y, 1.0); }
    if (k === 3) for (let i = 0; i < 5; i++) { const jar = cyl(0.06, 0.16, toon('#e0a030', '#6a4010', { rim: '#fff', rimAmt: 0.9 }), [x - 0.5 + i * 0.25, y, 1.0], 0.002, 14); jar.rotation.x = 0; jar.geometry = new THREE.CylinderGeometry(0.06, 0.06, 0.16, 14); jar.geometry.rotateX(Math.PI / 2); jar.children[0].geometry = jar.geometry; }
    void up; };
  for (let i = 0; i < 7; i++) { const a = -0.4 + i * 0.75, r = 7.2, x = Math.cos(a) * r, y = Math.sin(a) * r, k = i % 4;
    const G0 = new THREE.Group(); scene.add(G0);
    const table = box(1.8, 0.8, 0.08, MT.wood, [x, y, 0.86], 0.004); table.rotation.z = a + Math.PI / 2;
    for (const [dx, dy] of [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]]) { const c2 = Math.cos(a + Math.PI / 2), s2 = Math.sin(a + Math.PI / 2); box(0.06, 0.06, 2.2, MT.wood, [x + dx * c2 - dy * s2, y + dx * s2 + dy * c2, 1.1], 0.003); }
    const aw = M(new THREE.PlaneGeometry(2.1, 1.3, 12, 6), tmat(TX.awning[k], '#3a3030'), 0.003, true); aw.material.side = THREE.DoubleSide; aw.position.set(x, y, 2.25); aw.rotation.set(-0.35, 0, a + Math.PI / 2, 'ZXY'); aw.rotation.order = 'ZXY'; aw.rotation.set(-0.35, 0, a + Math.PI / 2);
    aw.userData.base = aw.geometry.attributes.position.array.slice(); STALLS.push(aw);
    goods(k, x, y, a);
    for (let j = 0; j < 3; j++) box(0.5, 0.35, 0.3, MT.wood, [x + Math.cos(a) * 0.8 + (R0() - 0.5), y + Math.sin(a) * 0.8 + (R0() - 0.5), 0.15], 0.003);
  }
  // houses ring with roofs; the road north is left open
  for (let i = 0; i < 14; i++) { const a = i * (Math.PI * 2 / 14) + 0.1; if (Math.abs(a - Math.PI / 2) < 0.28) continue; const r = 14, x = Math.cos(a) * r, y = Math.sin(a) * r, hgt = 8 + (i % 3) * 1.5;
    const hs = M(new THREE.BoxGeometry(6.2, 5, hgt), toon('#ffffff', '#5a5448', { rimAmt: 0, map: TX.house[i % 6], mid: '#a09888' }), 0.006); hs.position.set(x, y, hgt / 2); hs.rotation.z = a + Math.PI / 2;
    const rf = M(new THREE.ConeGeometry(4.6, 2.4, 4), MT.roof, 0.006); rf.position.set(x, y, hgt + 1.2); rf.rotation.set(Math.PI / 2, a + Math.PI / 4, 0); rf.rotation.order = 'ZYX'; rf.rotation.set(Math.PI / 2, 0, 0); rf.rotateY(a + Math.PI / 4); rf.scale.set(1, 1, 0.6);
    const ch2 = box(0.6, 0.6, 1.4, MT.dark, [x + Math.cos(a) * 1.4, y + Math.sin(a) * 1.4, hgt + 1.8], 0.004); void ch2; }
  // volcano backdrop north
  plane(160, 80, new THREE.MeshBasicMaterial({ map: TX.volcano, fog: false }), V3(0, 70, 30), V3(0, -1, 0));
  // lamp post + bunting
  const lp = cyl(0.07, 4, MT.dark, [3.4, -3.4, 2], 0.004, 10); lp.rotation.x = 0; lp.geometry = new THREE.CylinderGeometry(0.06, 0.09, 4, 10); lp.geometry.rotateX(Math.PI / 2); lp.children[0].geometry = lp.geometry;
  const lantern = M(new RoundedBoxGeometry(0.3, 0.3, 0.45, 2, 0.03), toon('#e8e0c0', '#6a6040', { rim: '#fff', rimAmt: 0.8 }), 0.004); lantern.position.set(3.4, -3.4, 4.2);
  window.FLAGS = []; for (let i = 0; i < 26; i++) { const u = i / 25, p = V3(3.4, -3.4, 3.9).lerp(V3(-9, 10, 6), u); p.z -= Math.sin(u * Math.PI) * 1.2; const fl = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.3, 3), toon(['#d83a2a', '#f2c234', '#3a7ad8', '#3a9a4a'][i % 4], '#2a2020', { rimAmt: 0.3 })); fl.position.copy(p); fl.rotation.x = Math.PI; scene.add(fl); window.FLAGS.push(fl); }
}
function lighting() {
  const sky = new THREE.DirectionalLight(hex('#e8ecf0'), 2.2); sky.position.set(-6, -10, 20); sky.castShadow = true; sky.shadow.mapSize.set(4096, 4096); const sc = sky.shadow.camera; sc.left = sc.bottom = -20; sc.right = sc.top = 20; sc.far = 60; sky.shadow.bias = -0.0004; scene.add(sky);
  const fill = new THREE.HemisphereLight(hex('#c8d0d8'), hex('#4a4640'), 0.0); scene.add(fill);
  const bounce = new THREE.DirectionalLight(hex('#a8b0b8'), 0.55); bounce.position.set(8, 6, 4); scene.add(bounce);
  for (let i = 0; i < 7; i++) { const a = -0.4 + i * 0.75; const b = new THREE.PointLight(hex('#ffc070'), 1.6, 3, 1.5); b.position.set(Math.cos(a) * 7.2, Math.sin(a) * 7.2, 1.9); scene.add(b); }
}
// ---------------------------------------------------------------- live: spray, awnings, flags, pigeons, fish-ice steam
const JETS = Array.from({ length: 4 }, (_, i) => i * Math.PI / 2 + 0.4);
function spray(t) { g.save(); g.globalCompositeOperation = 'screen'; const r = rng(Math.floor(t * 30));
  for (const a of JETS) for (let k = 0; k < 40; k++) { const s = ((t * 0.9 + k / 40) % 1), p = V3(Math.cos(a) * (0.3 + s * 1.6), Math.sin(a) * (0.3 + s * 1.6), 1.15 + s * 0.9 - s * s * 1.6); const [x, y, z] = FX.project(p); if (z > 1) continue;
    g.fillStyle = `rgba(235,245,255,${0.5 * (1 - s)})`; g.beginPath(); g.arc(x + (r() - 0.5) * 4, y, 2 + s * 3, 0, 7); g.fill(); }
  // top bowl overflow sheet
  for (let k = 0; k < 60; k++) { const a = k / 60 * 6.283, s = (t * 1.2 + k * 0.37) % 1, p = V3(Math.cos(a) * 0.66, Math.sin(a) * 0.66, 2.7 - s * 0.9); const [x, y, z] = FX.project(p); if (z > 1) continue; g.fillStyle = `rgba(230,240,250,${0.35})`; g.fillRect(x, y, 2, 6); }
  g.restore(); }
const PIG = Array.from({ length: 14 }, (_, i) => ({ x: (R0() - 0.5) * 8, y: -2 - R0() * 4, ph: R0() * 6, fly: i < 5 }));
function pigeons(t) { g.save(); for (const p of PIG) { let P3 = V3(p.x + Math.sin(t * 0.7 + p.ph) * 0.2, p.y, 0.1);
    if (p.fly) { const k = clamp((t % 4) / 4, 0, 1); P3 = V3(p.x + k * 6, p.y + k * 3, 0.1 + k * 6); }
    const [x, y, z] = FX.project(P3); if (z > 1) continue; const s = 0.16 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / Math.max(1, cam.position.distanceTo(P3)); g.fillStyle = '#5a5e66'; g.beginPath(); g.ellipse(x, y - s * 0.4, s * 0.5, s * 0.3, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x + s * 0.4, y - s * 0.7, s * 0.18, 0, 7); g.fill();
    if (p.fly) { const fl = Math.sin(t * 30 + p.ph) * s * 0.7; g.beginPath(); g.moveTo(x - s * 0.3, y - s * 0.5); g.lineTo(x - s * 0.2, y - s * 0.5 - fl); g.lineTo(x + s * 0.2, y - s * 0.5); g.fill(); } } g.restore(); }
function live(t) { for (const aw of STALLS) { const p = aw.geometry.attributes.position, b = aw.userData.base; for (let i = 0; i < p.count; i++) { const y = b[i * 3 + 1]; p.array[i * 3 + 2] = Math.sin(t * 3 + b[i * 3] * 2) * 0.03 * (0.65 - y) / 1.3; } p.needsUpdate = true; }
  window.FLAGS.forEach((f, i) => { f.rotation.y = Math.sin(t * 4 + i) * 0.4; }); }
function grade(seed) {
  bg2.filter = 'brightness(0.7) contrast(2.2) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.2; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = 'saturate(0.8) contrast(1.06)'; g.drawImage(satC, 0, 0); g.restore();   // flashback: slightly desaturated grey day
  g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,12,16,.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
let CH;
HOME.K = [V3(1.2, -3.2, 0), Math.PI / 2 + 0.2];
KEYS = { K: [[0, P({ LH: [0.03, 0.22, 0.86], RH: [0.03, -0.22, 0.86], twist: 0, lean: 0.03, idle: 1, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] })], [9, P({ twist: 0, lean: 0.03 })]] };
const SHOTS = [
  [V3(2.5, -11, 2.2), V3(0, 2, 2.0), 22, true],          // c01_s004 / c06 wide: the fountain, stalls, houses, the volcano above, Kirito for scale
  [V3(-4, -14, 16), V3(0, 0, 0.5), 22, false],           // c06_s001 crane: high over the stalls (look-down 45°)
  [V3(6.4, -6.2, 1.3), V3(1.0, -3.0, 1.2), 28, true],    // c06_s002 over the shoulder of the hardware stall (pans and keys in the foreground)
  [V3(0.8, -3.4, 0.35), V3(0, 0, 1.6), 20, false],       // low at the basin: spray against the sky
];
function renderFrame(t) {
  cache.clear(); const i = clamp(Math.floor(t), 0, SHOTS.length - 1), [p, tg, lens, kir] = SHOTS[i], k = t - i;
  for (const n in CH[0].o) if (CH[0].o[n] && CH[0].o[n].isObject3D) CH[0].o[n].visible = kir; if (kir) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) CH[0].o[n].visible = false; }
  live(t); look(p.clone().add(V3(0.05 * k, 0, 0)), tg, lens);
  gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  spray(t); pigeons(t); grade(i + 5);
}
build(); lighting(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = SHOTS.length; window.READY = true;
