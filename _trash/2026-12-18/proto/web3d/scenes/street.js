// Rainy neon street, two stills: Kirito with an umbrella on the zebra crossing (t=0), a 70s coupe driving away (t=1).
scene.background = hex('#1e2450'); scene.fog = new THREE.FogExp2(hex('#4a5490'), 0.022);

HOME.K = [V3(-1.3, 1.75, 0), Math.PI + 1.45];
const KWALK = P({ twist: 0.1, lean: 0.05, hz: 0.82, hp: -0.04, hyw: -0.3, hr: 0.08, roll: 0.03, LF: [0.2, 0.09], RF: [-0.18, -0.1], LH: [-0.03, 0.2, 0.76], poleL: [-0.2, 0.4, -1], RH: [0.22, -0.02, 1.17], idle: 0,
  poleR: [-0.2, -1, -0.6] });
KEYS = { K: [[0, KWALK], [10, KWALK]] };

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
// ---------------------------------------------------------------- 1970s coupe (local +x = forward)
function buildCar() {
  const G2 = new THREE.Group(); scene.add(G2); CAR.g = G2;
  const add2 = (m) => { scene.remove(m); G2.add(m); return m; };
  const paint = toon('#a8387e', '#4a1a42', { rim: '#ffb0e0', rimAmt: 0.9, mid: '#74265e', step: 0.32 });
  const L = 4.7, Wd = 1.86;
  const body = add2(M(new RoundedBoxGeometry(L, Wd, 0.56, 4, 0.13), paint, 0.014)); body.position.z = 0.62;
  const hood = add2(M(new RoundedBoxGeometry(1.5, Wd - 0.06, 0.12, 3, 0.05), paint, 0.008)); hood.position.set(1.45, 0, 0.9); hood.rotation.y = 0.04;
  // cabin: a tapered hull of dark glass + roof
  const cv2 = [[-1.15, -0.84, 0.88], [0.55, -0.84, 0.88], [0.55, 0.84, 0.88], [-1.15, 0.84, 0.88], [-0.85, -0.68, 1.36], [0.12, -0.68, 1.36], [0.12, 0.68, 1.36], [-0.85, 0.68, 1.36]].map(p => V3(...p));
  const cab = add2(M(geo(cv2, [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]), toon('#2a3068', '#12152e', { rim: '#ff9ad0', rimAmt: 1, mid: '#1e2250' }), 0.012));
  const roof = add2(M(new RoundedBoxGeometry(1.02, 1.4, 0.06, 2, 0.025), paint, 0.006)); roof.position.set(-0.36, 0, 1.38);
  for (const s of [-1, 1]) { const p = add2(M(new THREE.BoxGeometry(0.1, 0.04, 0.5), paint, 0.004)); p.position.set(-0.3, s * 0.77, 1.12); p.rotation.x = s * 0.3;
    const trim = add2(M(new THREE.BoxGeometry(L - 0.4, 0.02, 0.03), toon('#e8e8f8', '#7a7a9a', { rim: '#ffffff' }), 0)); trim.position.set(0, s * (Wd / 2 + 0.005), 0.66);
    const stripe = add2(new THREE.Mesh(new THREE.BoxGeometry(L - 0.6, 0.01, 0.06), toon('#f0d070', '#8a6a20', { rimAmt: 0.4 }))); stripe.position.set(0.1, s * (Wd / 2 + 0.006), 0.78); }
  // wheels
  const tyre = toon('#1c1a24', '#0a0a10', { rim: '#8a8ab8', rimAmt: 0.7 }), rimM = toon('#d0d0e0', '#5a5a78', { rim: '#ffffff', rimAmt: 1 }), hubD = toon('#2a2a3a', '#101018');
  CAR.wheels = [];
  for (const x of [-1.45, 1.42]) for (const s of [-1, 1]) { const w2 = new THREE.Group(); G2.add(w2); w2.position.set(x, s * 0.8, 0.34);
    const tg = new THREE.CylinderGeometry(0.34, 0.34, 0.27, 32); const t2 = M(tg, tyre, 0.01); scene.remove(t2); w2.add(t2);
    const rg = new THREE.CylinderGeometry(0.21, 0.21, 0.02, 28); const rm = M(rg, rimM, 0.004); scene.remove(rm); rm.position.y = s * 0.13; w2.add(rm);
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; const sl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.022, 0.11), hubD); sl.position.set(Math.cos(a) * 0.13, s * 0.142, Math.sin(a) * 0.13); sl.rotation.y = -a; w2.add(sl); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16), rimM); hub.position.y = s * 0.15; w2.add(hub); CAR.wheels.push(w2);
    const arch = add2(new THREE.Mesh(new THREE.CircleGeometry(0.4, 28, 0, Math.PI), flatM('#0c0a14'))); arch.rotation.x = s * Math.PI / 2; arch.position.set(x, s * (Wd / 2 + 0.003), 0.36); if (s < 0) arch.rotation.z = Math.PI, arch.rotation.x = Math.PI / 2; }
  // rear: tail lights, chrome bumper, plate
  const TLT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#c8c8d8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff2a4a'; c.fillRect(6, 6, w - 12, h - 12); c.fillStyle = 'rgba(120,0,20,.6)'; for (let x = 20; x < w; x += 22) c.fillRect(x, 6, 4, h - 12); c.fillStyle = 'rgba(255,200,210,.7)'; c.fillRect(10, 10, w - 20, 8); });
  const chrome = toon('#e0e0f0', '#6a6a8a', { rim: '#ffffff', rimAmt: 1 });
  for (const s of [-1, 1]) { const tl = add2(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.52, 0.13), new THREE.MeshBasicMaterial({ map: TLT, color: hex('#ffffff').multiplyScalar(2.2) }))); tl.position.set(-L / 2 - 0.005, s * 0.58, 0.72);
    const hl = add2(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 20).rotateZ(Math.PI / 2), flatM('#fff6dc', 3.5))); hl.position.set(L / 2 + 0.01, s * 0.6, 0.68); }
  const rb = add2(M(new RoundedBoxGeometry(0.14, Wd + 0.06, 0.11, 2, 0.04), chrome, 0.005)); rb.position.set(-L / 2 - 0.03, 0, 0.42);
  const fb = add2(M(new RoundedBoxGeometry(0.14, Wd + 0.06, 0.11, 2, 0.04), chrome, 0.005)); fb.position.set(L / 2 + 0.03, 0, 0.42);
  const pl = add2(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.4, 0.14), toon('#f4f0e0', '#8a8678'))); pl.position.set(-L / 2 - 0.02, 0, 0.56);
  const grille = add2(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.9, 0.16), flatM('#14121c'))); grille.position.set(L / 2 + 0.005, 0, 0.66);
  // lights that the car throws
  const rl = new THREE.PointLight(hex('#ff2a4a'), 2.5, 5, 1.5); rl.position.set(-L / 2 - 0.4, 0, 0.6); G2.add(rl);
  CAR.heads = []; for (const s of [-1, 1]) { const sp = new THREE.SpotLight(hex('#fff2d0'), 14, 30, 0.42, 0.5, 1.2); sp.position.set(L / 2 + 0.1, s * 0.6, 0.68); const tg2 = new THREE.Object3D(); tg2.position.set(L / 2 + 10, s * 0.6, -0.5); G2.add(sp); G2.add(tg2); sp.target = tg2; CAR.heads.push(sp); }
  // shadow blob under the car
  const shT = texCanvas(128, 128, (c) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(5,5,20,0.8)'); gg.addColorStop(1, 'rgba(5,5,20,0)'); c.fillStyle = gg; c.fillRect(0, 0, 128, 128); });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.8, Wd + 0.6), new THREE.MeshBasicMaterial({ map: shT, transparent: true, depthWrite: false })); sh.position.z = 0.008; G2.add(sh);
}
// ---------------------------------------------------------------- umbrella (canopy along local +z), held in Kirito's right hand
function buildUmbrella() {
  const R = 0.62, D = 0.26, NA = 64, NR = 10, vs = [], fs = [];
  for (let j = 0; j <= NR; j++) for (let i = 0; i < NA; i++) { const a = i / NA * Math.PI * 2, u = j / NR, scal = 1 - 0.05 * Math.abs(Math.sin(4 * a)) * u, rr = R * u * scal;
    vs.push(V3(Math.cos(a) * rr, Math.sin(a) * rr, -D * Math.pow(u, 1.7) + 0.025 * Math.cos(8 * a) * u * (1 - u) * 2 - 0.03 * Math.abs(Math.sin(4 * a)) * u * u)); }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * NA + i, b = j * NA + (i + 1) % NA; fs.push([a, b, b + NA, a + NA]); }
  const cm = toon('#f6f4ff', '#a8aad8', { rim: '#ffd8f0', rimAmt: 0.8, mid: '#d2d2f2', step: 0.3 }); cm.side = THREE.DoubleSide; cm.transparent = true; cm.opacity = 0.9;
  UMB.g = new THREE.Group(); scene.add(UMB.g);
  const can = M(geo(vs, fs), cm, 0.01); scene.remove(can); UMB.g.add(can);
  const rib = toon('#2a2a40', '#101018', { rimAmt: 0 });
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, pts = []; for (let j = 1; j <= 8; j++) { const u = j / 8; pts.push(V3(Math.cos(a) * R * u, Math.sin(a) * R * u, -D * Math.pow(u, 1.7) - 0.006)); } const m = M(geo(...tubeGeo(pts, 0.005, 5)), rib, 0); scene.remove(m); UMB.g.add(m);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), rib); tip.position.copy(pts[7]); UMB.g.add(tip); }
  const shaft = M(geo(...capsuleGeo(0.95, 0.011, 0.011)), toon('#d8d8e8', '#6a6a88', { rim: '#ffffff' }), 0.003); scene.remove(shaft); shaft.position.z = -0.95; UMB.g.add(shaft);
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.07, 10).rotateX(Math.PI / 2), rib); top.position.z = 0.03; UMB.g.add(top);
  const hnd = M(geo(...tubeGeo(Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return V3(0.05 - Math.cos(a) * 0.05, 0, -0.95 - 0.12 - Math.sin(a) * 0.05 * (i > 0 ? 1 : 0)); }).map((p, i) => i === 0 ? V3(0, 0, -0.95) : p), 0.016, 8)), toon('#2a1e3a', '#100a18', { rim: '#ffd8b0' }), 0.004); scene.remove(hnd); UMB.g.add(hnd);
  // rain beads on the canopy + drips hanging from the rim
  const dm = flatM('#ffffff', 1.3), rr = rng(5);
  for (let k = 0; k < 70; k++) { const a = rr() * 6.28, u = 0.2 + rr() * 0.78; const m = new THREE.Mesh(new THREE.SphereGeometry(0.008 + rr() * 0.006, 6, 4), dm); m.position.set(Math.cos(a) * R * u, Math.sin(a) * R * u, -D * Math.pow(u, 1.7) + 0.012); UMB.g.add(m); }
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; for (let j = 0; j < 3; j++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 5), dm); m.scale.z = 1.6; m.position.set(Math.cos(a) * R * 1.0, Math.sin(a) * R, -D - 0.03 - j * (0.12 + rr() * 0.2)); if (j === 0 || rr() < 0.5) UMB.g.add(m); } }
}
function placeUmbrella() {
  const J = rig('K', 0), d = J.wrR.clone().sub(J.elR).normalize(), hand = J.wrR.clone().addScaledVector(d, 0.05);
  const up = V3(0, 0, 1).add(ap(J.Y, -0.18, 0.1, 0)).normalize();
  UMB.g.position.copy(hand.clone().addScaledVector(up, 0.95 + 0.07)); UMB.g.quaternion.setFromUnitVectors(V3(0, 0, 1), up);
}

// ---------------------------------------------------------------- lights
function lighting() {
  const moon = new THREE.DirectionalLight(hex('#8a98ff'), 0.22); moon.position.set(-6, 30, 22); scene.add(moon);
  const key = new THREE.SpotLight(hex('#ffc890'), 6.5, 12, 0.5, 0.7, 1); key.position.set(-4.6, 0.2, 2.8); key.target.position.copy(HOME.K[0]).add(V3(0, 0, 1.1)); scene.add(key); scene.add(key.target); window.KEYL = [key];
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004;
  const rim = new THREE.SpotLight(hex('#ff8ad8'), 7, 14, 0.4, 0.6, 1); rim.position.set(-0.5, 8, 3.2); rim.target.position.copy(HOME.K[0]).add(V3(0, 0, 1.3)); scene.add(rim); scene.add(rim.target); window.KEYL.push(rim);
  const fill = new THREE.DirectionalLight(hex('#6a7aff'), 0.12); fill.position.set(3, -6, 2); scene.add(fill);
}
// ---------------------------------------------------------------- camera + 2D
let SHOT = { name: '', dof: 0 };
function rain2d(seed) { const r = rng(seed); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H, L = 40 + r() * 170, a = 0.12 + r() * 0.4; g.strokeStyle = `rgba(235,240,255,${a})`; g.lineWidth = 1 + r() * 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * 0.04, y + L); g.stroke(); }
  g.restore(); }
function grade(seed) {
  bg2.filter = 'brightness(0.7) contrast(2.6) blur(7px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.7; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(170,190,240,.34)'); gr.addColorStop(0.55, 'rgba(180,165,225,.14)'); gr.addColorStop(1, 'rgba(245,160,235,.42)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,6,30,.45)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = SHOTF; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
let CH, SHOTF = 'none';
function renderFrame(t) {
  cache.clear(); const shot = t < 0.5 ? 1 : 2; SHOTF = shot === 1 ? 'saturate(0.74) brightness(1.1)' : 'saturate(0.72) brightness(1.2)';
  const kirVis = shot === 1; for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = kirVis; UMB.g.visible = kirVis;
  if (kirVis) { poseChar(CH[0], 0); placeUmbrella(); }
  window.KEYL.forEach(l => l.visible = kirVis);
  if (shot === 1) { CAR.g.position.set(1.85, 36, 0); CAR.g.rotation.z = -Math.PI / 2; CAR.heads.forEach(h => h.visible = true);
    look(V3(1.05, -1.35, 0.62), V3(-0.35, 14, 1.75), 21, 0.0); }
  else { CAR.g.position.set(1.95, 12.0, 0); CAR.g.rotation.z = Math.PI / 2; CAR.heads.forEach(h => h.visible = false);
    look(V3(0.5, 8.6, 0.3), V3(-0.4, 39, 1.6), 21, 0.0); }
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  rain2d(shot * 7); grade(shot);
}
buildStreet(); buildCar(); buildUmbrella(); lighting(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
