// stick_smiles (2026-12-12): 8 grin variants side by side (GRIN.style 0..7): t = i + 0.5 happy, t = 8 + i + 0.5 cocky;
// smirks (styles 8..11): t = 16 + i + 0.5 on the smug face, t = 20 + i + 0.5 on the cocky wink. Built from stick_vibe.js.
// stick_vibe (2026-12-12): the "cool lazy" attitude test on the rainy street: chill with both hands in the pocket, a cocky wink + grin + shrug,
// a lazy half-lidded wave, then happy (closed arc eyes, wide grin, as in the user's reference). Live face F5 (lib/kref_char.js) with the cocky / lazy / chill presets. 10 s. Render with STYLE=E.
// Stills for checking: t = 1.2 chill, 3.2 cocky shrug, 5.8 lazy wave, 8.5 laugh.
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
scene.background = hex('#1e2450'); scene.fog = new THREE.FogExp2(hex('#4a5490'), 0.022);
window.STYLE_EDGE_EVERY = true;   // style E: ink lines from the last (character) pass only, so the soft background gets none
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}

//#include lib/kref_char.js

// ---------------------------------------------------------------- street set
const RW = 3.6, SW = 2.6, BX = RW + SW;          // road half-width, sidewalk width, building line
const CAR = {}, UMB = {}, RIPPLES = [];
const glowM = (tex, k = 1.4) => new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: hex('#ffffff').multiplyScalar(k) });
// a facade plane facing the road (side = -1 left, +1 right), y0..y0+w along the street
function facadePlane(side, y0, w, h, mat, inset = 0, z0 = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.rotation.order = 'ZXY'; m.rotation.set(Math.PI / 2, 0, side < 0 ? Math.PI / 2 : -Math.PI / 2);
  m.position.set(side * (BX + inset), y0 + w / 2, z0 + h / 2); m.receiveShadow = true; scene.add(m); return m; }
const PALS = [['#4a60c4', '#2c3a84', '#6a80d6'], ['#3e8aa4', '#22526a', '#5aa6bc'], ['#5462b8', '#30387a', '#7484cc'], ['#4a72bc', '#284676', '#6a90d4'], ['#5e5ca8', '#363670', '#7c7ac0'], ['#3a8296', '#1e4a5a', '#56a0b4']];
function building(side, y0, w, h, pal, seed, opts = {}) {
  const r = rng(seed), PX = 48, cw = Math.round(w * PX), ch = Math.round(h * PX), inset = opts.inset ?? (r() - 0.5) * 0.6;
  const floors = Math.floor((h - 3.6) / 3.0), cols = Math.max(2, Math.floor(w / 1.7)), shopRoll = r(), shopK0 = r(), warmRow = side < 0 && y0 > 6 && y0 < 45, shop = opts.shop ?? (warmRow || shopRoll < 0.5), shopK = warmRow ? shopK0 * 0.5 : shopK0;
  const lit = [];
  const wall = texCanvas(cw, ch, (c) => {
    const gg = c.createLinearGradient(0, 0, 0, ch); gg.addColorStop(0, pal[2]); gg.addColorStop(1, pal[0]); c.fillStyle = gg; c.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(0,0,30,${r() * 0.06})`; c.fillRect(r() * cw, r() * ch, 2 + r() * 12, 2 + r() * 30); }
    // cornice + floor ledges
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, 0, cw, 10); c.fillStyle = 'rgba(0,0,40,.35)'; c.fillRect(0, 10, cw, 8);
    for (let f = 0; f <= floors; f++) { const y = ch - (3.6 + f * 3.0) * PX; c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(0, y - 4, cw, 5); c.fillStyle = 'rgba(0,0,40,.3)'; c.fillRect(0, y + 1, cw, 5); }
    for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
      const wx = (k + 0.5) * cw / cols - 0.45 * PX, wy = ch - (3.6 + f * 3.0 + 0.7 + 1.5) * PX, ww = 0.9 * PX, wh = 1.5 * PX;
      c.fillStyle = 'rgba(0,0,30,.45)'; c.fillRect(wx - 5, wy - 5, ww + 10, wh + 12);
      const gl2 = c.createLinearGradient(wx, wy, wx + ww, wy + wh); gl2.addColorStop(0, '#2a3478'); gl2.addColorStop(0.5, '#1a1f50'); gl2.addColorStop(1, '#3a4a9a'); c.fillStyle = gl2; c.fillRect(wx, wy, ww, wh);
      c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(wx - 6, wy + wh + 2, ww + 12, 5);
      c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); c.fillRect(wx, wy + wh * 0.4, ww, 3);
      if (r() < (opts.litP ?? 0.38)) lit.push([wx, wy, ww, wh, r()]); }
    if (shop) { c.fillStyle = '#141632'; c.fillRect(0, ch - 3.4 * PX, cw, 3.4 * PX); c.fillStyle = pal[1]; c.fillRect(0, ch - 3.6 * PX, cw, 0.3 * PX); }
    else { c.fillStyle = pal[1]; c.fillRect(0, ch - 3.4 * PX, cw, 3.4 * PX); c.fillStyle = 'rgba(0,0,0,.35)'; for (let k = 0; k < cw; k += 7) c.fillRect(k, ch - 2.8 * PX, 2, 2.6 * PX); }
  });
  facadePlane(side, y0, w, h, toon('#ffffff', '#7884c0', { rimAmt: 0, map: wall, step: 0.3, mid: '#b0b8e8' }), inset);
  // body behind the facade (side walls show the setbacks)
  const bm = toon(pal[0], pal[1], { rimAmt: 0 }); const b = new THREE.Mesh(new THREE.BoxGeometry(6, w - 0.02, h), bm); b.position.set(side * (BX + inset + 3.01), y0 + w / 2, h / 2); scene.add(b);
  // glowing windows + shop interior on an emissive overlay
  const glow = texCanvas(cw, ch, (c) => {
    for (const [wx, wy, ww, wh, k] of lit) { const col = k < 0.6 ? ['#ffd890', '#ffb860'] : k < 0.8 ? ['#ffe8c0', '#ffc890'] : k < 0.9 ? ['#a8f0ff', '#58b8e8'] : ['#ffa8d8', '#e868b0'];
      const gg = c.createLinearGradient(0, wy, 0, wy + wh); gg.addColorStop(0, col[0]); gg.addColorStop(1, col[1]); c.fillStyle = gg; c.fillRect(wx, wy, ww, wh);
      c.fillStyle = 'rgba(80,40,20,.55)'; if (k * 7 % 1 < 0.5) c.fillRect(wx, wy, ww * (0.2 + k * 0.3), wh); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); c.fillRect(wx, wy + wh * 0.4, ww, 3); }
    if (shop) { const sy = ch - 3.2 * PX, sh = 2.7 * PX, gg = c.createLinearGradient(0, sy, 0, sy + sh); const sc = shopK < 0.55 ? ['#ffc878', '#e07a34'] : shopK < 0.8 ? ['#8ee0f4', '#3a8cc0'] : ['#ffa8dc', '#c04a98']; gg.addColorStop(0, sc[0]); gg.addColorStop(1, sc[1]); c.fillStyle = gg; c.fillRect(6, sy, cw - 12, sh);
      for (let s = 0; s < 5; s++) { const yy = sy + 10 + s * sh / 5; c.fillStyle = 'rgba(110,60,30,.8)'; c.fillRect(6, yy + sh / 5 - 14, cw - 12, 5);
        let x = 12; while (x < cw - 14) { const bw = 3 + r() * 6, bh = sh / 5 - 22 - r() * 10; c.fillStyle = ['#e85a5a', '#5ab0e8', '#f2d25a', '#7a6ae8', '#5ad0a0', '#e87ab0', '#ffffff', '#d06030', '#4a80d0'][Math.floor(r() * 9)]; c.fillRect(x, yy + sh / 5 - 14 - bh, bw, bh); x += bw + 1 + (r() < 0.08 ? 14 : 0); } }
      c.fillStyle = 'rgba(30,20,60,.85)'; for (let x = 0; x < cw; x += 2.2 * PX) c.fillRect(x, sy, 6, sh); c.fillRect(0, sy + sh * 0.72, cw, 4); }
    if (opts.led) { const y = ch - 3.85 * PX; let x = 10; const cs = ['#ff4a8a', '#4affd8', '#ffe04a', '#7a5aff', '#4ab8ff', '#ff7a3a', '#5aff7a']; let i = 0; while (x < cw - 30) { c.fillStyle = cs[i++ % cs.length]; c.fillRect(x, y, 16, 22); x += 24; } }
  });
  facadePlane(side, y0, w, h, glowM(glow, 1.08), inset - 0.02);
  if (shop) { const pl = new THREE.PointLight(hex('#ffbe78'), 2.2, 7, 1.6); pl.position.set(side * (BX + inset - 1.2), y0 + w / 2, 1.8); scene.add(pl); }
  // vertical neon sign
  if (opts.neon) { const [ny, nh, col] = opts.neon; const t2 = texCanvas(64, 256, (c) => { c.fillStyle = '#1a0a20'; c.fillRect(0, 0, 64, 256); c.fillStyle = col; for (let i = 0; i < 6; i++) c.fillRect(14, 14 + i * 40, 36, 28); c.strokeStyle = col; c.lineWidth = 5; c.strokeRect(4, 4, 56, 248); });
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, nh), [flatM('#1a0a20'), flatM('#1a0a20'), new THREE.MeshBasicMaterial({ map: t2, color: hex('#ffffff').multiplyScalar(1.8) }), new THREE.MeshBasicMaterial({ map: t2, color: hex('#ffffff').multiplyScalar(1.8) }), flatM(col, 1.5), flatM(col, 1.5)]);
    m.rotation.z = Math.PI / 2; m.position.set(side * (BX + inset - 0.5), ny, opts.neonZ ?? 6.5); scene.add(m); const br = box(0.6, 0.05, 0.05, toon('#2a2a40', '#101018'), [side * (BX + inset - 0.25), ny, (opts.neonZ ?? 6.5) + nh / 2 - 0.1], 0.003);
    const pl = new THREE.PointLight(hex(col), 1.6, 6, 1.6); pl.position.set(side * (BX + inset - 0.9), ny, opts.neonZ ?? 6.5); scene.add(pl); }
}
function buildStreet() {
  const r = rng(31);
  // sky backdrop
  const skyT = texCanvas(64, 512, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#141a3a'); gg.addColorStop(0.55, '#2a3068'); gg.addColorStop(0.8, '#4a4a8a'); gg.addColorStop(1, '#6a5a9a'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(260, 80), new THREE.MeshBasicMaterial({ map: skyT, fog: false })); m.rotation.x = Math.PI / 2; m.position.set(0, 120, 30); scene.add(m); }
  // wet road = mirror under a semi-transparent asphalt layer (puddles show more mirror)
  const refl = new Reflector(new THREE.PlaneGeometry(2 * RW + 0.4, 220), { textureWidth: W / 2, textureHeight: H / 2, color: 0x9a9ad0, clipBias: 0.003 }); refl.position.set(0, 90, -0.001); scene.add(refl);
  const asphalt = texCanvas(512, 2048, (c, w, h) => { const rr = rng(2); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${rr() * 0.12})`; c.fillRect(rr() * w, rr() * h, 2, 2); } });
  const alpha = texCanvas(256, 1024, (c, w, h) => { const rr = rng(4); c.fillStyle = '#c4c4c4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); c.save(); c.translate(rr() * w, rr() * h); c.scale(10 + rr() * 50, 20 + rr() * 90); gg.addColorStop(0, 'rgba(60,60,60,.9)'); gg.addColorStop(1, 'rgba(60,60,60,0)'); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); } });
  for (const tx of [asphalt, alpha]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1, 10); }
  { const mat = toon('#3a3c78', '#22234e', { rimAmt: 0, map: asphalt, step: 0.3, mid: '#2e3064' }); mat.transparent = true; mat.alphaMap = alpha; mat.depthWrite = false;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * RW, 220), mat); m.position.set(0, 90, 0.002); m.receiveShadow = true; scene.add(m); }
  // lane marks: dashed centre line, edge lines
  const markM = toon('#d8d6f0', '#8a88b8', { rimAmt: 0 }); markM.transparent = true; markM.opacity = 0.75;
  for (let y = 6; y < 200; y += 6) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 3), markM); m.position.set(0, y, 0.004); m.receiveShadow = true; scene.add(m); }
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 220), markM); m.position.set(s * (RW - 0.25), 90, 0.004); scene.add(m); }
  // zebra crossing
  const zM = toon('#dcd2f2', '#968cc0', { rimAmt: 0, step: 0.3, mid: '#aeacdc' }); zM.transparent = true; zM.opacity = 0.8;
  for (let x = -RW + 0.35; x < RW - 0.3; x += 1.0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), zM); m.position.set(x + 0.27, 1.8, 0.005); m.receiveShadow = true; scene.add(m); }
  // stop lines
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(RW, 0.3), markM); m.position.set(RW / 2, 3.9, 0.005); scene.add(m); }
  // sidewalks with kerbs and tiles
  const tile = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,40,90,.35)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } const rr = rng(9); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,40,${rr() * 0.08})`; c.fillRect(rr() * w, rr() * h, 3, 3); } });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(1.3, 110);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(SW, 220), toon('#ffffff', '#6a6ea8', { rimAmt: 0, map: tile, mid: '#9a9ed0' })); m.position.set(s * (RW + SW / 2), 90, 0.15); m.receiveShadow = true; scene.add(m);
    box(0.18, 220, 0.16, toon('#b8bce8', '#5a5e98', { rimAmt: 0.4, rim: '#ffd8f0' }), [s * (RW + 0.09), 90, 0.075], 0.004); }
  // buildings: left and right rows down the street
  let y = -6, i = 0;
  while (y < 110) { const w = 7 + r() * 5, h = 11 + r() * 9; building(-1, y, w, h, PALS[i % 6], 100 + i, { led: i === 1, neon: i % 3 === 2 ? [y + w * 0.8, 2.4, ['#ff4aa8', '#4affe0', '#ffb84a'][i % 3]] : null, neonZ: 5 + r() * 3 }); y += w; i++; }
  y = -8; i = 0;
  while (y < 110) { const w = 7 + r() * 5, h = 11 + r() * 9; building(1, y, w, h, PALS[(i + 3) % 6], 200 + i, { led: i === 2, neon: i % 2 === 1 ? [y + w * 0.2, 2.6, ['#ff4aa8', '#ff5ad0', '#4ad8ff'][i % 3]] : null, neonZ: 5 + r() * 4 }); y += w; i++; }
  // far end of the street
  // street lamps
  const pole = toon('#3a3e6a', '#16182e', { rim: '#ffd8b0', rimAmt: 0.8 });
  for (const [s, yy] of [[1, 9], [-1, 16], [1, 30], [-1, 38], [1, 52], [-1, 60], [1, 75], [-1, 84]]) {
    const x = s * (RW + 0.5); cyl(0.07, 6.2, pole, [x, yy, 3.1]); const arm = M(geo(...capsuleGeo(1.3, 0.04, 0.04)), pole, 0.004); segPlace(arm, V3(x, yy, 6.1), V3(x - s * 1.3, yy, 6.15));
    box(0.5, 0.26, 0.12, pole, [x - s * 1.35, yy, 6.1], 0.005); const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.03), flatM('#fff4d8', 3)); bulb.position.set(x - s * 1.35, yy, 6.03); scene.add(bulb);
    const sp = new THREE.SpotLight(hex('#ffe2b8'), 9, 16, 0.75, 0.6, 1.5); sp.position.set(x - s * 1.35, yy, 6.0); sp.target.position.set(x - s * 1.6, yy, 0); scene.add(sp); scene.add(sp.target); }
  // traffic + pedestrian lights at the crossing
  for (const [x, yy, s] of [[RW + 0.4, -0.3, 1], [-RW - 0.4, 3.9, -1]]) { cyl(0.06, 3.4, pole, [x, yy, 1.85]); box(0.3, 0.28, 0.8, toon('#22243a', '#0c0c16', { rim: '#ffd8b0' }), [x, yy, 3.3], 0.005);
    for (const [z, c2] of [[3.55, '#2a1010'], [3.3, '#2a2410'], [3.05, '#3aff9a']]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), flatM(c2, c2 === '#3aff9a' ? 2.6 : 1)); l.rotation.x = Math.PI / 2; l.position.set(x, yy - 0.15, z); scene.add(l); }
    const gl3 = new THREE.PointLight(hex('#3aff9a'), 0.8, 4, 1.6); gl3.position.set(x, yy - 0.4, 3.0); scene.add(gl3); }
  // parked junk: bins, hydrant, bollards, a bench
  for (const [x, yy] of [[-(RW + 2.0), 7.5], [RW + 2.1, 13], [-(RW + 1.9), 23]]) { cyl(0.28, 0.85, toon('#2a6a5a', '#143430', { rim: '#ffd8b0' }), [x, yy, 0.58], 0.008); cyl(0.3, 0.06, toon('#1c4a40', '#0c2420'), [x, yy, 1.03]); }
  cyl(0.12, 0.6, toon('#c83a4a', '#5a1018', { rim: '#ffd8b0' }), [RW + 0.5, 6, 0.45], 0.006);
  for (let k = 0; k < 6; k++) cyl(0.06, 0.8, toon('#c8c8e0', '#5a5a80', { rim: '#fff' }), [-(RW + 0.35), -1.5 + k * 0.9 + (k > 2 ? 2.4 : 0), 0.55], 0.004);
  // overhead wires
  const wire = toon('#121222', '#080810', { rimAmt: 0 });
  for (const [yy, z0] of [[14, 9.5], [33, 10.5], [56, 11]]) for (const dz of [0, 0.35]) { const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(V3(-BX + u * 2 * BX, yy + u * 2, z0 + dz - Math.sin(Math.PI * u) * 0.8)); } M(geo(...tubeGeo(pts, 0.015, 5)), wire, 0); }
  // rain ripples on the road + sidewalks
  const ringM = new THREE.MeshBasicMaterial({ color: hex('#c8d4ff'), transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let k = 0; k < 420; k++) { const yy = -2 + Math.pow(r(), 1.7) * 40, x = (r() - 0.5) * 2 * (RW + SW), rad = 0.03 + r() * 0.12; const m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.86, rad, 24), ringM); m.position.set(x, yy, Math.abs(x) > RW ? 0.153 : 0.007); m.scale.y = 1; scene.add(m); RIPPLES.push(m); }
  // rain streaks
  const n = 5000, pos = new Float32Array(n * 6);
  for (let k = 0; k < n; k++) { const x = (r() - 0.5) * 12, yy = -3 + Math.pow(r(), 1.8) * 16, z = r() * 7, L = 0.3 + r() * 0.3; pos.set([x, yy, z, x + 0.04 * L, yy - 0.02 * L, z - L], k * 6); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#c0ccff'), transparent: true, opacity: 0.17, blending: THREE.AdditiveBlending, depthWrite: false })));
}

// ---------------------------------------------------------------- lights: the night street plus a soft key and a violet rim on Kirito
function lighting() {
  scene.add(new THREE.AmbientLight(hex('#6a6aa8'), 0.5));
  const moon = new THREE.DirectionalLight(hex('#8a98ff'), 0.3); moon.position.set(-6, 30, 22); scene.add(moon);
  const key = new THREE.DirectionalLight(hex('#ffe6d0'), 2.4); key.position.set(-3, -5, 4); key.target.position.copy(KPOS); scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(hex('#9aa4ff'), 1.0); fill.position.set(4, -4, 2); fill.target.position.copy(KPOS); scene.add(fill, fill.target);
  const rim = new THREE.DirectionalLight(hex('#c88aff'), 1.6); rim.position.set(1, 8, 3); rim.target.position.copy(KPOS); scene.add(rim, rim.target);
}
// ---------------------------------------------------------------- Kirito
const SHR = (typeof window !== 'undefined' && window.SHR_TEST) || -1.4, WVR = -0.9;
const KPOS = V3(0.6, 3.2, 0), KYAW = -Math.PI / 2 + 0.45;
const KIR = CK.person('kref', { id: 'K1', home: [KPOS, KYAW], keys: (t) => { const q = poseAt(t); return Object.assign({}, IDLE, liveHead(t), { LH: q.LH, RH: q.RH, LHr: q.LHr, RHr: q.RHr, LHc: q.LHc, RHc: q.RHc, shrug: q.shrug * 0.7, poleL: [-0.5, 0.6, -1], poleR: [-0.5, -0.6, -1] }); } });
const headZ = hz + D0.torso + D0.neck + D0.headR * 0.93;
// ---------------------------------------------------------------- 2D: rain, glow, grade
function rain2d(seed) { const r = rng(seed); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H, L = 40 + r() * 170, a = 0.12 + r() * 0.4; g.strokeStyle = `rgba(235,240,255,${a})`; g.lineWidth = 1 + r() * 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * 0.04, y + L); g.stroke(); }
  g.restore(); }

const glowC = document.createElement('canvas'); glowC.width = W; glowC.height = H; const gc2 = glowC.getContext('2d');
function glow() {   // a soft dark-violet aura hugging his silhouette, drawn behind him (from the keyed character's alpha)
  gc2.globalCompositeOperation = 'source-over'; gc2.clearRect(0, 0, W, H); gc2.filter = 'blur(26px)'; gc2.drawImage(keyC, 0, 0); gc2.drawImage(keyC, 0, 0); gc2.filter = 'none';
  gc2.globalCompositeOperation = 'source-in'; gc2.fillStyle = '#4a1890'; gc2.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = 0.9; g.drawImage(glowC, 0, 0); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.35; g.drawImage(glowC, 0, 0); g.restore(); }
// character pass on a key colour, keyed out in 2D (the renderer has no alpha)
const keyC = document.createElement('canvas'); keyC.width = W; keyC.height = H; const kg = keyC.getContext('2d', { willReadFrequently: true });
function keyOut() {
  kg.clearRect(0, 0, W, H); kg.drawImage(gl.domElement, 0, 0); const id = kg.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], b = d[i + 2], s = gg - Math.max(r, b);
    if (s > 40) { const a = clamp(1 - (s - 40) / 120, 0, 1); d[i + 3] = a * 255; d[i + 1] = Math.max(r, b) + Math.min(s, 40) * 0.2; } }
  kg.putImageData(id, 0, 0); }
const BGSET = [];   // everything but Kirito
LIVE.tl = [[0, 'chill'], [2.2, 'cocky'], [4.6, 'lazy'], [7.4, 'happy'], [9.2, 'chill']];
LIVE.talk = [[4.9, 5.9]];
// body poses, blended (0.35 s ease) on their own timeline: pocket = both hands in the kangaroo pocket, shrug = forearms out, palms up, wave = a lazy hand by the head
const PK2 = (o) => Object.assign({ LH: IDLE.LH, RH: IDLE.RH, LHr: IDLE.LHr, RHr: IDLE.RHr, LHc: IDLE.LHc, RHc: IDLE.RHc, hideL: 0, hideR: 0, shrug: 0 }, o);
const POSES = {
  pocket: PK2({ LH: [0.13, 0.07, hl(hz - 0.02, hz)], RH: [0.13, -0.07, hl(hz - 0.02, hz)], LHr: 0, RHr: 0, hideL: 1, hideR: 1 }),
  shrug:  PK2({ LH: [0.3, D0.shW + 0.16, hl(hz + 0.3, hz)], RH: [0.3, -D0.shW - 0.16, hl(hz + 0.3, hz)], LHr: 1.4, RHr: 1.4, shrug: 1, LHc: [0.2, 0.1, 0.12, 0.15, 0.18], RHc: [0.2, 0.1, 0.12, 0.15, 0.18] }),
  wave:   PK2({ LH: [0.16, D0.shW + 0.24, hl(shZ + 0.22, hz)], RH: [0.13, -0.07, hl(hz - 0.02, hz)], LHr: WVR, RHr: 0, LHc: [0.15, 0.05, 0.05, 0.08, 0.12], hideR: 1 }),
};
const PTL = [[0, 'pocket']];
function poseAt(t) { let cur = POSES[PTL[0][1]];
  for (let i = 1; i < PTL.length && PTL[i][0] <= t; i++) { const nx = POSES[PTL[i][1]], u = EASE.inOut ? EASE.inOut(clamp((t - PTL[i][0]) / 0.35, 0, 1)) : clamp((t - PTL[i][0]) / 0.35, 0, 1);
    const o = {}; for (const k in nx) o[k] = Array.isArray(nx[k]) ? nx[k].map((v, j) => cur[k][j] + (v - cur[k][j]) * u) : cur[k] + (nx[k] - cur[k]) * u; cur = o; }
  const o = Object.assign({}, cur); if (t > 4.6 && t < 7.3) o.LH = [o.LH[0], o.LH[1] + 0.03 * Math.sin((t - 4.6) * 9) * Math.min(1, (t - 4.6) * 3), o.LH[2]];   // the lazy wave
  return o; }
const RU = { cocky: 'дерзкий', lazy: 'ленивый', chill: 'чилл', neutral: 'спокоен', happy: 'счастлив', laugh: 'смеётся', surprised: 'удивлён', serious: 'серьёзный', angry: 'злится', nonchalant: 'nonchalant', sad: 'грустит', scared: 'испуган', thinking: 'думает' };
function tag(s2, x, y) { g.save(); g.font = '700 34px sans-serif'; g.textAlign = 'center'; const tw = g.measureText(s2).width; g.fillStyle = 'rgba(20,18,30,.7)'; g.fillRect(x - tw / 2 - 14, y - 36, tw + 28, 50); g.fillStyle = '#fff'; g.fillText(s2, x, y); g.restore(); }
function renderFrame(t) {
  cache.clear(); EXPR = 0; KIR.fstyle = 4; GRIN.style = t >= 16 ? 8 + Math.floor(t - 16) % 4 : Math.floor(t) % 8; LIVE.tl = [[0, t >= 20 ? 'cocky' : t >= 16 ? 'smug' : t < 8 ? 'happy' : 'cocky']]; LIVE.talk = [];
  CK.pose(KIR, t);
  { const q = poseAt(t); for (const [sn, hd] of [['L', q.hideL], ['R', q.hideR]]) { const H = KIR.hands[sn]; for (const m of [H.palm, ...H.f.flat(), ...H.th]) m.visible = hd < 0.5; } }   // hands tucked in the kangaroo pocket
  const cpos = KPOS.clone().add(V3(Math.cos(KYAW - 0.1) * 2.6, Math.sin(KYAW - 0.1) * 2.6, 0)); cpos.z = 1.45;
  look(cpos, V3(KPOS.x, KPOS.y, 1.3), 28);
  // 1) background without Kirito, soft
  const kv = []; scene.traverse(o => { if (o.userData.__kir) { kv.push([o, o.visible]); o.visible = false; } });
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'blur(9px) saturate(1.25) brightness(0.82)'; g.drawImage(gl.domElement, 0, 0); g.filter = 'none';
  for (const [o, v] of kv) o.visible = v;
  // 2) Kirito alone on green, sharp
  const hid = []; for (const o of BGSET) { hid.push([o, o.visible]); o.visible = false; }
  const bg0 = scene.background, fog0 = scene.fog; scene.background = hex('#00ff00'); scene.fog = null;
  gl.render(scene, cam); keyOut(); glow(); g.drawImage(keyC, 0, 0);
  scene.background = bg0; scene.fog = fog0; for (const [o, v] of hid) o.visible = v;
  rain2d(7 + Math.floor(t * 24));
  { let nm = 'neutral'; for (const [t0, n] of LIVE.tl) if (t0 <= t) nm = n; tag(t >= 16 ? 'ухмылка ' + 'АБВГ'[Math.floor(t - 16) % 4] : 'вариант ' + (Math.floor(t) % 8 + 1), W / 2, H - 50); }
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,6,30,.4)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
}
lighting();
{ const before = new Set(scene.children); buildStreet(); for (const o of scene.children) if (!before.has(o) && !o.isLight) BGSET.push(o); }
for (const m of KIR.all) m.traverse(o => o.userData.__kir = true);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = 24; window.READY = true;
