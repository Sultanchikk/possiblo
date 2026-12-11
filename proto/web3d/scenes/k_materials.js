// Kirito's material look (lead, film absorb_touch): he pulls the right glove off, touches a steel bar, steel floods out from the
// fingertips over skin and clothes with a glowing seam; then quick cuts through the film's materials, each a fast re-flood from the hand.
// The material system (KMAT) is meant to move into core/engine.js once the user approves the look.
scene.background = hex('#0d0a12'); scene.fog = new THREE.FogExp2(hex('#1a1424'), 0.06);
K_BLIND = false; K_BAND = false; CALM = 1;
HOME.K = [V3(0, 0, 0), 0.0];
const STAND = P({ cL: 0.45, cR: 0.45, hz: 0.85, lean: 0.04, twist: 0.0, hp: 0.04, hyw: 0, LF: [0.06, 0.13], RF: [-0.05, -0.13], LH: [0.05, 0.27, 0.8], RH: [0.05, -0.27, 0.8],
  poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1], idle: 1 });
const PULL0 = add(STAND, { cL: 0.85, cR: 0.2, prR: 0.9, LH: [0.3, -0.02, 1.08], RH: [0.32, -0.14, 1.02], twist: -0.1, hp: 0.22, lean: 0.08, poleL: [-0.4, 0.3, -1], poleR: [-0.4, -0.5, -1] });
const PULL1 = add(PULL0, { LH: [0.22, 0.3, 1.0], RH: [0.33, -0.16, 1.0] });
const REACH = add(STAND, { cR: 0.8, ixR: 1, prR: 1.45, wfR: 0.75, RH: [0.43, -0.31, 1.05], LH: [0.06, 0.27, 0.82], twist: -0.22, lean: 0.14, hyw: -0.25, hp: 0.2, LF: [0.1, 0.13], RF: [-0.02, -0.16], poleR: [-0.3, -1, -0.5] });
const HOLD = add(REACH, { hp: 0.02, hyw: -0.05, lean: 0.1 });
KEYS = { K: [[0, STAND], [0.35, STAND], [0.6, PULL0, 'out'], [0.95, PULL1, 'out'], [1.25, STAND], [1.7, REACH, 'io'], [2.0, REACH], [3.4, HOLD, 'io'], [10, HOLD]] };
K_FACE = [[[0, 'calm'], [2.05, 'shock', 0.12], [3.6, 'calm', 0.4], [5.0, 'smug', 0.3]], [1.1, 3.9, 6.4, 8.6], [[0.3, 0.2, -0.3], [1.3, 0.7, -0.6], [3.7, 0.3, 0], [6.0, 0.5, 0.1]]];

//#include lib/kmat.js

// ---------------------------------------------------------------- set: a dark stone workshop corner (a stage for the look test)
const SET = {};
function buildSet() {
  const r = rng(11);
  const stone = texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const ox = (y % 2) * 64; c.fillStyle = `rgba(30,20,40,${0.05 + r() * 0.12})`; c.fillRect(x * 128 + ox + 4, y * 128 + 4, 120, 120); }
    c.strokeStyle = 'rgba(10,6,16,.6)'; c.lineWidth = 6; for (let y = 0; y <= 8; y++) { c.beginPath(); c.moveTo(0, y * 128); c.lineTo(w, y * 128); c.stroke(); for (let x = 0; x <= 8; x++) { const ox = (y % 2) * 64; c.beginPath(); c.moveTo(x * 128 + ox, y * 128); c.lineTo(x * 128 + ox, y * 128 + 128); c.stroke(); } }
    for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.1})`; c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); } });
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(5, 5);
  const refl = new Reflector(new THREE.PlaneGeometry(14, 14), { textureWidth: W / 2, textureHeight: H / 2, color: 0x8a7a90, clipBias: 0.003 }); refl.position.z = -0.001; scene.add(refl);
  const fm = toon('#4a3a4c', '#1c1420', { rimAmt: 0, map: stone, mid: '#33263a' }); fm.transparent = true; fm.opacity = 0.86;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), fm); fl.receiveShadow = true; scene.add(fl);
  // back walls: brick with an arch, a shelf of jars and tools
  const brick = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 17; x++) { const ox = (y % 2) * 32; c.fillStyle = `rgba(${60 + r() * 40},${30 + r() * 20},${40 + r() * 20},${0.15 + r() * 0.25})`; c.fillRect(x * 64 - ox + 3, y * 32 + 3, 58, 26); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(20,10,20,${0.06 + r() * 0.1})`; c.beginPath(); c.ellipse(r() * w, r() * h, 10 + r() * 40, 6 + r() * 20, 0, 0, 7); c.fill(); } });
  brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(3, 2);
  const wm = toon('#8a5a5a', '#2a1820', { rimAmt: 0, map: brick, mid: '#5a3a42' });
  plane(12, 6, wm, V3(-1.5, 1, 3), V3(1, 0, 0)); plane(12, 6, wm, V3(1, -1.6, 3), V3(0, 1, 0));
  // shelf with jars and a hanging chain
  const wood = toon('#6a4630', '#2a1810', { rim: '#ffb070', rimAmt: 0.6 });
  box(0.3, 2.2, 0.05, wood, [-1.35, 0.5, 1.7]);
  const jarCols = ['#3a6a5a', '#7a5a2a', '#4a4a7a', '#6a3a3a', '#5a6a3a'];
  for (let i = 0; i < 9; i++) { const y = -0.5 + i * 0.22 + r() * 0.05, h2 = 0.12 + r() * 0.12; cyl(0.05 + r() * 0.03, h2, toon(jarCols[i % 5], '#141018', { rim: '#ffd0a0', rimAmt: 0.8 }), [-1.38, y + 0.9, 1.725 + h2 / 2]); }
  for (let i = 0; i < 4; i++) { const y = 0.1 + i * 0.35; box(0.02, 0.03, 0.45, toon('#8a8a94', '#2a2a30', { rim: '#ffd0a0' }), [-1.46, y - 0.4, 1.25], 0.003); box(0.03, 0.12, 0.05, toon('#8a8a94', '#2a2a30'), [-1.46, y - 0.4, 1.02], 0.003); }
  // pedestal (an old anvil stump) with the steel bar
  cyl(0.24, 0.88, toon('#6a4a34', '#24160e', { rim: '#ffb070', rimAmt: 0.6, mid: '#4a3222' }), [0.62, -0.36, 0.44], 0.01, 20);
  const ringM = toon('#3a3640', '#121016', { rim: '#ffd0a0' }); cyl(0.245, 0.04, ringM, [0.62, -0.36, 0.2]); cyl(0.245, 0.04, ringM, [0.62, -0.36, 0.72]);
  SET.bar = cyl(0.028, 0.5, toon('#c2ccd8', '#4c5664', { rim: '#ffffff', rimAmt: 1, mid: '#8d98a8' }), [0.6, -0.33, 0.915], 0.005, 20); SET.bar.rotation.set(0, 0, 0); SET.bar.rotation.x = 0;
  SET.bar.geometry.rotateX(-Math.PI / 2); SET.bar.geometry.rotateZ(Math.PI / 2 - 0.5);
  // the glove that drops
  { const gm = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 }), G0 = new THREE.Group(); scene.add(G0); SET.glove = G0;   // an empty glove: flat palm, limp fingers, open cuff
    const pm = M(geo(...ellipGeo(0.065, 0.066, 0.022, 24, 12)), gm, 0.009); G0.add(pm);
    [[0.038, 0.09, 0.15], [0.013, 0.1, 0.05], [-0.012, 0.093, -0.06], [-0.036, 0.075, -0.18]].forEach(([y, L, a2]) => { const f = M(geo(...capsuleGeo(L, 0.017, 0.015)), gm, 0.007); G0.add(f);
      f.position.set(0.055, y, 0); f.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(a2 * 0.5), Math.sin(a2 * 0.5), -0.12).normalize()); });
    const th = M(geo(...capsuleGeo(0.06, 0.018, 0.016)), gm, 0.007); G0.add(th); th.position.set(0.0, 0.055, 0); th.quaternion.setFromUnitVectors(ZUP, V3(0.5, 0.86, -0.1).normalize());
    const cf = M(geo(...capsuleGeo(0.035, 0.06, 0.066)), gm, 0.008); G0.add(cf); cf.position.set(-0.05, 0, 0); cf.quaternion.setFromUnitVectors(ZUP, V3(-1, 0, 0.05).normalize()); cf.scale.set(1, 0.55, 1); }
  // hanging bulb + dust
  const cord = M(geo(...tubeGeo([V3(1.2, 0.9, 3.5), V3(1.2, 0.9, 2.35)], 0.008, 6)), toon('#141018', '#060408'), 0);
  SET.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), flatM('#fff0c8', 2.6)); SET.bulb.position.set(1.2, 0.9, 2.3); scene.add(SET.bulb);
  cyl(0.11, 0.08, toon('#2a2430', '#0c0a10', { rim: '#ffd0a0' }), [1.2, 0.9, 2.4], 0.004);
  const n = 900, pos = new Float32Array(n * 3); for (let k = 0; k < n; k++) pos.set([r() * 3.4 - 1.4, r() * 3.4 - 1.5, r() * 2.6], k * 3);
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  SET.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: hex('#ffd8a8'), size: 0.012, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(SET.dust);
}
function lighting() {
  const key = new THREE.SpotLight(hex('#ffc890'), 9, 12, 0.55, 0.6, 1.2); key.position.set(1.4, 1.1, 2.6); key.target.position.set(0.2, -0.1, 0.9); scene.add(key); scene.add(key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004;
  const rim = new THREE.SpotLight(hex('#8a9aff'), 10, 12, 0.5, 0.6, 1.2); rim.position.set(-1.6, 1.6, 2.4); rim.target.position.set(0.1, 0, 1.1); scene.add(rim); scene.add(rim.target);
  const low = new THREE.PointLight(hex('#ff7a3a'), 1.6, 4, 1.8); low.position.set(1.0, -1.2, 0.4); scene.add(low);
  const fill = new THREE.DirectionalLight(hex('#5a4a8a'), 0.12); fill.position.set(-2, -3, 2); scene.add(fill);
}

// ---------------------------------------------------------------- timeline
// [t0, material, previous material, camera]
const CUTS = [[4.4, 'brass', 'steel', 0], [5.2, 'glass', 'brass', 1], [6.0, 'diamond', 'glass', 2], [6.8, 'tungsten', 'diamond', 3], [7.6, 'meteor', 'tungsten', 4], [8.4, 'rubber', 'meteor', 5], [9.2, 'ice', 'rubber', 6]];
const ORBIT = [[0.15, 1.5, 2.7], [1.25, 1.8, 2.5], [0.45, 0.7, 1.8], [0.95, 1.3, 2.4], [-0.05, 1.0, 2.9], [1.45, 0.9, 2.4], [0.7, 1.6, 3.0]];   // [angle, cam height, distance]

let CH, SHOTF = 'none';
function renderFrame(t) {
  cache.clear(); const ch = CH[0], J = rig('K', t);
  // glove: comes off at 0.78, falls to the floor
  setBare(ch, 'R', t >= 0.78);
  if (t < 0.78) SET.glove.visible = false;
  else { SET.glove.visible = true; const J0 = rig('K', 0.78), p0 = J0.wrR.clone().add(V3(0.02, 0.06, 0)), k = Math.min(t - 0.78, 0.5), z = Math.max(0.025, p0.z - 4.9 * k * k);
    SET.glove.position.set(p0.x + 0.25 * k, p0.y + 0.35 * k, z); SET.glove.rotation.set(1.2 * k * 4, 0.6 * k * 4, 0); if (z <= 0.025) SET.glove.rotation.set(0, 0, 0.9); }
  poseChar(ch, t);
  // the flood
  let name = 'steel', prev = null, u = 0, tc = 2.0, span = 1.6;
  for (const c of CUTS) if (t >= c[0]) { name = c[1]; prev = c[2]; tc = c[0]; span = 0.32; }
  u = clamp((t - tc) / span, 0, 1); setMat(name, prev);
  const org = handTip(ch); SPREAD.uOrigin.value.copy(org);
  SPREAD.uRadius.value = t < 2.0 ? 0 : (span > 1 ? 2.1 * EASE.io(u) ** 1.15 : 2.1 * EASE.out(u));
  SPREAD.uSeam.value = u < 1 ? 1 : 0;
  const headD = J.hc.distanceTo(org); faceMaterial(ch, t < 2 ? 0 : clamp((SPREAD.uRadius.value - headD + 0.1) / 0.25, 0, 1), name);
  // dust drifts
  SET.dust.position.z = (t * 0.03) % 0.2; SET.dust.rotation.z = t * 0.01;
  // cameras
  let lens = 35, roll = 0;
  if (t < 2.0) { const k = EASE.io(t / 2); look(V3(2.4 - 0.3 * k, 1.5 - 0.15 * k, 0.85), V3(0.25, -0.1, 0.95), 30 + 5 * k); }
  else if (t < 2.75) { const k = (t - 2) / 0.75; look(org.clone().add(V3(0.62 - 0.08 * k, 0.78 - 0.1 * k, 0.22)), org.clone().add(V3(-0.18, 0.08, 0.02)), 30 + 4 * k); }
  else if (t < 4.4) { const k = EASE.io((t - 2.75) / 1.65); look(V3(2.3 - 0.45 * k, 1.35 - 0.2 * k, 0.6 + 0.1 * k), V3(0.15, -0.05, 1.05 + 0.1 * k), 28 + 8 * k, 0.02); }
  else { const i = CUTS.findIndex(c => c[1] === name), o = ORBIT[i], k = (t - tc) / 0.8, a = o[0] + 0.06 * k, rr = o[2] - 0.1 * k;
    look(V3(0.1 + Math.cos(a) * rr, -0.05 + Math.sin(a) * rr, o[1]), V3(0.15, -0.05, i === 2 ? 1.3 : 1.12), i === 2 ? 40 : 30); }
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(Math.floor(t * 30));
}
function grade(seed) {
  bg2.filter = 'brightness(0.75) contrast(2.4) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.65; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,190,130,.32)'); gr.addColorStop(1, 'rgba(120,130,255,.30)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(6,4,12,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed + 1); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
buildSet(); lighting(); CH = [makeChar('K')]; kmatChar(CH[0]);
// fit the reach so the bare index fingertip rests on the top of the steel bar (a few rounds of "measure the tip, move the wrist target")
{ const ax = V3(-Math.sin(Math.PI / 2 - 0.5), Math.cos(Math.PI / 2 - 0.5), 0), c0 = V3(0.6, -0.33, 0.915 + 0.028 + 0.016);
  for (const [K, tk] of [[REACH, 2.0], [HOLD, 5.0]]) for (let it = 0; it < 6; it++) { cache.clear(); setBare(CH[0], 'R', true); poseChar(CH[0], tk); const tip = handTip(CH[0]);
    const q = c0.clone().addScaledVector(ax, clamp(tip.clone().sub(c0).dot(ax), -0.15, 0.15)), dd = q.sub(tip);
    K.RH = [K.RH[0] + dd.x, K.RH[1] + dd.y, K.RH[2] + dd.z];
    if (it === 5) console.log('tip fit error', tk, dd.length().toFixed(4)); } }
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
