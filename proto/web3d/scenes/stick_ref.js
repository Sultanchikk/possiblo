// stick_ref (2026-12-12): Kirito's body redrawn in the proportions of the user's reference (big round head on a thin neck, a slim boxy top, thin limbs, white gloves),
// still black, still purple hoodie; four NEW face designs (F1..F4) to choose from. Render with STYLE=E (flat line look). A test: no film uses it.
// Stills: t=0 room wide, 1 F1+F2 medium, 2 F3+F4 medium, 3..14 face close-ups (face i = 0..3, expression e = 0..2: t = 3 + i*3 + e), 15 action wide, 16 side view, 17 back 3/4
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
scene.background = hex('#cfe4f2'); scene.fog = null;
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}
gl.shadowMap.type = THREE.PCFShadowMap;

// ---------------------------------------------------------------- a bright small room (original): pale walls, plank floor, a big window, shelf, table, plant, lamp
const pastel = (b, s, o = {}) => toon(b, s, Object.assign({ rimAmt: 0 }, o));
function buildRoom() {
  const planks = texCanvas(1024, 1024, (c, w, h) => { const r = rng(4); for (let i = 0; i < 10; i++) { const y = i * h / 10; c.fillStyle = `hsl(32,${38 + r() * 8}%,${70 + r() * 6}%)`; c.fillRect(0, y, w, h / 10);
      c.strokeStyle = 'rgba(90,60,40,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); const bx = r() * w; c.beginPath(); c.moveTo(bx, y); c.lineTo(bx, y + h / 10); c.stroke();
      c.strokeStyle = 'rgba(120,80,50,.12)'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { const yy = y + 10 + r() * (h / 10 - 20); c.beginPath(); c.moveTo(r() * w * 0.5, yy); c.lineTo(w * 0.5 + r() * w * 0.5, yy + (r() - 0.5) * 4); c.stroke(); } } });
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping; planks.repeat.set(2.5, 2.5);
  plane(14, 14, tmat(planks, '#c8b0a0'), V3(0, 1, 0), V3(0, 0, 1));
  const wall = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#d4e6de'; c.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(120,150,140,${r() * 0.05})`; c.fillRect(r() * w, r() * h, 2, 2); } });
  wall.wrapS = wall.wrapT = THREE.RepeatWrapping; wall.repeat.set(4, 2);
  const WM = tmat(wall, '#a9c2c0');
  plane(14, 6, WM, V3(0, 4.2, 3), V3(0, -1, 0));          // back wall (y = 4.2)
  plane(14, 6, WM, V3(-5, 1, 3), V3(1, 0, 0));            // left wall (x = -5)
  const trim = pastel('#ffffff', '#c4ccd8');
  box(14, 0.04, 0.14, trim, [0, 4.17, 0.07], 0); box(0.04, 14, 0.14, trim, [-4.97, 1, 0.07], 0);   // skirting boards
  // window in the back wall: frame, mullions, sky with a few flat clouds and rooftops
  const sky = texCanvas(1024, 640, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#7fbbe8'); gg.addColorStop(1, '#cfe8f6'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; for (const [x, y, s] of [[160, 140, 1], [620, 90, 1.3], [860, 210, 0.8]]) { for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + k * 46 * s, y - (k % 2) * 18 * s, 48 * s, 30 * s, 0, 0, 7); c.fill(); } }
    const r = rng(2); for (let i = 0; i < 9; i++) { const x = i * 120 - 20, bh = 120 + r() * 160; c.fillStyle = ['#9fb4c8', '#b6c4d4', '#8ea4bc'][i % 3]; c.fillRect(x, h - bh, 110, bh); c.fillStyle = 'rgba(255,255,255,.5)'; for (let k = 0; k < 6; k++) c.fillRect(x + 12 + (k % 3) * 32, h - bh + 20 + Math.floor(k / 3) * 40, 18, 22); } });
  plane(2.6, 1.6, new THREE.MeshBasicMaterial({ map: sky }), V3(1.2, 4.19, 1.9), V3(0, -1, 0));
  const WF = pastel('#ffffff', '#c8d0dc');
  box(2.8, 0.12, 0.1, WF, [1.2, 4.14, 2.75], 0.004); box(2.8, 0.12, 0.1, WF, [1.2, 4.14, 1.05], 0.004); box(0.1, 0.12, 1.8, WF, [-0.15, 4.14, 1.9], 0.004); box(0.1, 0.12, 1.8, WF, [2.55, 4.14, 1.9], 0.004);
  box(0.06, 0.08, 1.6, WF, [1.2, 4.14, 1.9], 0); box(2.6, 0.08, 0.06, WF, [1.2, 4.14, 1.9], 0); box(3.0, 0.28, 0.06, WF, [1.2, 4.0, 1.0], 0.004);   // sill
  // shelf with books on the left wall
  const wood = pastel('#d9a878', '#a8785a');
  for (const z of [0.9, 1.4, 1.9]) box(0.32, 1.6, 0.04, wood, [-4.82, 1.4, z], 0.004);
  box(0.32, 0.04, 1.2, wood, [-4.82, 0.6, 1.4], 0.004); box(0.32, 0.04, 1.2, wood, [-4.82, 2.2, 1.4], 0.004);
  const r = rng(11), BK = ['#e86a5a', '#5a8ae8', '#f2c84a', '#6ac48a', '#b07ad8', '#f29a5a'].map(c => pastel(c, new THREE.Color(c).multiplyScalar(0.72).getStyle()));
  for (const z of [0.92, 1.42]) { let y = 0.7; while (y < 2.1) { const t = 0.05 + r() * 0.05, hh = 0.28 + r() * 0.14; box(0.24, t, hh, BK[Math.floor(r() * BK.length)], [-4.8, y + t / 2, z + hh / 2], 0.003); y += t + 0.01; } }
  // table, two chairs, a cup
  const TB = pastel('#f2f4f8', '#c0c6d4'), LEG = pastel('#5a6070', '#30343e');
  box(1.4, 0.8, 0.05, TB, [2.4, 1.6, 0.76], 0.004); for (const [x, y] of [[1.78, 1.28], [3.02, 1.28], [1.78, 1.92], [3.02, 1.92]]) cyl(0.025, 0.74, LEG, [x, y, 0.37], 0.003, 10);
  for (const [x, y, a] of [[2.0, 0.9, 0], [3.3, 1.7, 1]]) { const CH = pastel('#f29a5a', '#c06a3a'); box(0.42, 0.42, 0.04, CH, [x, y, 0.46], 0.004); box(a ? 0.04 : 0.42, a ? 0.42 : 0.04, 0.42, CH, [x + (a ? 0.2 : 0), y + (a ? 0 : -0.2), 0.68], 0.004);
    for (const [dx, dy] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) cyl(0.018, 0.44, LEG, [x + dx, y + dy, 0.22], 0.003, 8); }
  cyl(0.045, 0.1, pastel('#ffffff', '#c4ccd8'), [2.2, 1.5, 0.84], 0.003, 16);
  // low-poly plant in a pot by the window
  const pot = new THREE.CylinderGeometry(0.2, 0.15, 0.36, 10); pot.rotateX(Math.PI / 2); const PM = M(pot, pastel('#e2725a', '#a84a3a'), 0.004); PM.position.set(3.4, 3.6, 0.18);
  for (const [dx, dy, dz, s] of [[0, 0, 0.62, 0.32], [0.12, -0.08, 0.86, 0.22], [-0.1, 0.06, 0.82, 0.2]]) { const ig = new THREE.IcosahedronGeometry(s, 0); const L = M(ig, pastel('#7ac48a', '#4a8a5c'), 0.004); L.position.set(3.4 + dx, 3.6 + dy, dz); L.rotation.set(dx * 3, dy * 5, dz); }
  // hanging lamp, a framed print, a round rug
  cyl(0.006, 0.9, LEG, [0.4, 1.6, 2.75], 0, 6); const sh = new THREE.ConeGeometry(0.26, 0.24, 14, 1, true); sh.rotateX(Math.PI / 2); const SHM = pastel('#f2c84a', '#c0942a'); SHM.side = THREE.DoubleSide; const S = M(sh, SHM, 0.004); S.position.set(0.4, 1.6, 2.2);
  const art = texCanvas(256, 320, (c, w, h) => { c.fillStyle = '#fff6e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#f29a5a'; c.beginPath(); c.arc(128, 130, 70, 0, 7); c.fill(); c.fillStyle = '#5a8ae8'; c.fillRect(0, 210, w, 110); c.fillStyle = '#ffffff'; c.fillRect(0, 230, w, 6); });
  box(0.7, 0.04, 0.9, pastel('#3a3e4a', '#22242c'), [-2.6, 4.16, 2.0], 0.004); plane(0.6, 0.78, new THREE.MeshBasicMaterial({ map: art }), V3(-2.6, 4.135, 2.0), V3(0, -1, 0));
  const rug = new THREE.CircleGeometry(1.4, 40); const RG = new THREE.Mesh(rug, pastel('#b8c8ec', '#8a9cc8')); RG.position.set(-1.2, 1.2, 0.006); RG.receiveShadow = true; scene.add(RG);
}
function lights() {
  const sun = new THREE.DirectionalLight(hex('#fff2dc'), 3.2); sun.position.set(-5, -7, 9); sun.target.position.set(0, 1, 0); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const sc = sun.shadow.camera; sc.left = -7; sc.right = 7; sc.top = 7; sc.bottom = -7; sc.near = 1; sc.far = 30; sun.shadow.bias = -0.0005;
  const fill = new THREE.DirectionalLight(hex('#dfe8ff'), 1.6); fill.position.set(-6, -8, 4); scene.add(fill);
  const fill2 = new THREE.DirectionalLight(hex('#ffffff'), 0.8); fill2.position.set(2, -6, 2); scene.add(fill2);
}
function grade() {
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.6, W / 2, H / 2, H * 1.2); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(40,40,70,.18)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
}

//#include lib/kref_char.js

// ---------------------------------------------------------------- four copies, one per face design
const FACE_CAM = -Math.PI / 2 + 0.3;
const SPOTS = [[-2.4, 0.4], [-1.1, 0.3], [0.2, 0.4], [1.5, 0.2]];
const ACTS = [
  CK.P0({ hz: hz - 0.03, lean: 0.1, twist: -0.2, LF: [0.22, 0.13], RF: [-0.18, -0.12], LH: [0.08, D0.shW + 0.1, hl(shZ + arm * 0.85, hz)], RH: [0.06, -D0.shW - 0.1, hl(shZ - arm * 0.85, hz)] }),   // wave
  CK.P0({ hz: hz - 0.05, lean: 0.18, twist: 0.3, LF: [0.25, 0.15], RF: [-0.22, -0.13], LH: [arm * 0.9, D0.shW * 0.4, hl(shA = shZ - 0.05, hz - 0.05)], RH: [-0.1, -D0.shW - 0.08, hl(shZ - arm * 0.8, hz)] }),   // point
  CK.P0({ hz: hz - 0.02, lean: -0.05, LH: [0.18, 0.06, hl(shZ - 0.15, hz)], RH: [0.18, -0.06, hl(shZ - 0.2, hz)] }),   // arms crossed-ish
  CK.P0({ hz: hz - 0.08, lean: 0.25, LF: [0.3, 0.14], RF: [-0.28, -0.14], LH: [0.25, D0.shW + 0.15, hl(shZ - 0.1, hz)], RH: [-0.25, -D0.shW - 0.1, hl(shZ - 0.35, hz)] }),   // run
];
var shA;
const PEOPLE = SPOTS.map(([x, y], i) => { const ch = CK.person('kref', { id: 'F' + (i + 1), home: [V3(x, y, 0), FACE_CAM + (i - 1.5) * 0.12], keys: t => (t >= 15 && t < 16) ? ACTS[i] : IDLE }); ch.fstyle = i; return ch; });
const LABELS = ['F1 овалы', 'F2 кольца', 'F3 хитрые', 'F4 минимал'];
function headAt(i) { return V3(SPOTS[i][0], SPOTS[i][1], hz + D0.torso + D0.neck + D0.headR * 0.93); }
function shotCam(t) {
  if (t < 1) return [V3(-0.2, -6.4, 2.1), V3(-0.4, 1.2, 1.15), 26];
  if (t < 2) return [V3(-1.9, -3.2, 1.45), V3(-1.75, 0.35, 1.25), 34];
  if (t < 3) return [V3(0.95, -3.2, 1.45), V3(0.85, 0.3, 1.25), 34];
  if (t < 15) { const i = Math.floor((t - 3) / 3), h = headAt(i), a = FACE_CAM + (i - 1.5) * 0.12; return [h.clone().add(V3(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0.05)), h.clone().add(V3(0, 0, -0.16)), 42]; }
  if (t < 16) return [V3(-0.2, -6.4, 2.0), V3(-0.4, 1.0, 1.1), 26];
  if (t < 17) return [V3(-7.5, 0.0, 1.3), V3(0, 0.3, 1.05), 30];
  if (t < 18) return [V3(2.8, 2.6, 1.7), V3(-0.5, 0.3, 1.1), 32];
  { const a = FACE_CAM - 0.18, h = V3(SPOTS[0][0], SPOTS[0][1], 0.95);   // 18: F1 full body front, 19: profile
    if (t < 19) return [h.clone().add(V3(Math.cos(a) * 4.2, Math.sin(a) * 4.2, 0.15)), h, 34];
    const b = a + Math.PI / 2 + 0.1; return [h.clone().add(V3(Math.cos(b) * 4.2, Math.sin(b) * 4.2, 0.15)), h, 34]; }
}
function labels(t) {
  if (t >= 3 && t < 15) { const i = Math.floor((t - 3) / 3), e = Math.floor(t - 3) % 3; tag(LABELS[i] + ' · ' + ['спокоен', 'удивлён', 'раздражён'][e], W / 2, H - 70); return; }
  if (t >= 16) return;
  PEOPLE.forEach((c, i) => { const p = V3(SPOTS[i][0], SPOTS[i][1], -0.12).project(cam); tag(LABELS[i], (p.x * 0.5 + 0.5) * W, (-p.y * 0.5 + 0.5) * H + 46); });
}
function tag(s, x, y) { g.save(); g.font = '700 30px sans-serif'; g.textAlign = 'center'; const tw = g.measureText(s).width; g.fillStyle = 'rgba(20,18,30,.75)'; g.fillRect(x - tw / 2 - 12, y - 32, tw + 24, 44); g.fillStyle = '#fff'; g.fillText(s, x, y); g.restore(); }
function renderFrame(t) {
  cache.clear(); EXPR = (t >= 3 && t < 15) ? Math.floor(t - 3) % 3 : (t >= 15 && t < 16) ? 0 : 0;
  for (const c of PEOPLE) CK.pose(c, t);
  look(...shotCam(t));
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(); labels(t);
}
buildRoom(); lights();
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = 20; window.READY = true;
