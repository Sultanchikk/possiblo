// bx-cast: scale test for the big cast in a night-town stand-in (the real mountain_town_night set is bx-sets' job).
// 0-4.6 the 30 m lava giant walks down the road and steps over a house (people with umbrellas for scale); 4.6-6.4 his face: small human eyes, glowing crack mouth;
// 6.4-9 he cools to basalt (time-lapse, steam); 9-13 Vey (3 m concrete statue) next to Kirito, touches a steel lamppost and takes it: grows to 4 m.
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const { P0, PK, CURL } = CK;
scene.background = hex('#0a0608'); scene.fog = new THREE.FogExp2(hex('#2a1418'), 0.006);
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}   // no head band in absorb_touch (user, 2026-12-11; core flag reaches main with the lead's push)
K_FACE = [[[0, 'calm'], [11.0, 'shock', 0.06]], [9.5, 12.2], [[10.9, 0.5, 0.3]]];
const DURG = 13;
const shotOf = t => t < 4.6 ? 'walk' : t < 6.4 ? 'face' : t < 9 ? 'cool' : 'vey';

// ---------------------------------------------------------------- town stand-in: wet road, houses with tile roofs and lit windows, a volcano with lava, rain
const HOUSES = [];
function house(x, y, w, d, h, rot, seed) {
  const r = rng(seed), G = new THREE.Group(); scene.add(G); G.position.set(x, y, 0); G.rotation.z = rot;
  const wallT = texCanvas(512, 512, (c, W2, H2) => { c.fillStyle = ['#8a7a6a', '#7a6a5e', '#9a8a72', '#6a6a72'][seed % 4]; c.fillRect(0, 0, W2, H2); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.15})`; c.fillRect(r() * W2, r() * H2, 3, 3); }
    const gg = c.createLinearGradient(0, H2 * 0.6, 0, H2); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(20,10,5,.5)'); c.fillStyle = gg; c.fillRect(0, 0, W2, H2);
    for (let k = 0; k < 3; k++) for (let f = 0; f < 2; f++) { const wx = 60 + k * 150, wy = 90 + f * 200; c.fillStyle = '#2a1a14'; c.fillRect(wx - 6, wy - 6, 92, 122); c.fillStyle = r() < 0.6 ? '#ffc070' : '#1a1418'; c.fillRect(wx, wy, 80, 110); c.fillStyle = '#2a1a14'; c.fillRect(wx + 37, wy, 6, 110); c.fillRect(wx, wy + 50, 80, 6); c.fillStyle = '#d8c8b0'; c.fillRect(wx - 8, wy + 112, 96, 8); } });
  const wm = toon('#ffffff', '#3a2a2a', { map: wallT, rimAmt: 0.5, rim: '#ff9a60', mid: '#7a5a50' });
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, d, h), wm); b.position.z = h / 2; b.castShadow = b.receiveShadow = true; G.add(b);
  const roofT = texCanvas(512, 256, (c, W2, H2) => { c.fillStyle = '#5a2a1e'; c.fillRect(0, 0, W2, H2); for (let row = 0; row < 12; row++) for (let k = 0; k < 24; k++) { c.fillStyle = `hsl(${10 + r() * 10},${40 + r() * 20}%,${22 + r() * 14}%)`; c.beginPath(); c.arc(k * 22 + (row % 2) * 11, row * 22 + 18, 11, 0, Math.PI); c.fill(); } });
  const rm = toon('#ffffff', '#2a1210', { map: roofT, rimAmt: 0.8, rim: '#ffb080', mid: '#6a3a30' });
  const rh = h * 0.45, sl = Math.hypot(w / 2 + 0.3, rh);
  for (const sd of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(sl, d + 0.6, 0.18), rm); p.position.set(sd * (w / 4 + 0.07), 0, h + rh / 2); p.rotation.y = sd * Math.atan2(rh, w / 2 + 0.3); p.castShadow = p.receiveShadow = true; G.add(p);
    const ol = new THREE.Mesh(p.geometry, inkMat(0.06)); p.add(ol); }
  const gable = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rh)]); for (const sd of [-1, 1]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(gable), wm); m.rotation.x = Math.PI / 2; m.position.set(0, sd * d / 2 * 0.999, h); if (sd < 0) m.rotation.y = Math.PI; G.add(m); }
  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, rh + 1.2), toon('#6a4a40', '#2a1a16', { rim: '#ff9a60' })); chim.position.set(w * 0.2, d * 0.2, h + rh * 0.6); G.add(chim);
  const lt = new THREE.PointLight(hex('#ffb060'), 30, 10, 1.8); lt.position.set(0, -d / 2 - 1, h * 0.4); G.add(lt);
  HOUSES.push({ G, x, y, w, d, h: h + rh });
  return G;
}
let RAIN, RIPPLES = [];
function buildTown() {
  const r = rng(5);
  const refl = new Reflector(new THREE.PlaneGeometry(300, 300), { textureWidth: W / 2, textureHeight: H / 2, color: 0x887070, clipBias: 0.003 }); refl.position.z = -0.01; scene.add(refl);
  const asphalt = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.14})`; c.fillRect(r() * w, r() * h, 2, 2); } });
  const alpha = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#c8c8c8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); c.save(); c.translate(r() * w, r() * h); c.scale(10 + r() * 40, 10 + r() * 30); gg.addColorStop(0, 'rgba(50,50,50,.9)'); gg.addColorStop(1, 'rgba(50,50,50,0)'); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); } });
  for (const tx of [asphalt, alpha]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(20, 20); }
  const mat = toon('#4a3a3a', '#1a1214', { rimAmt: 0, map: asphalt, mid: '#2e2224' }); mat.transparent = true; mat.alphaMap = alpha; mat.depthWrite = false;
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), mat); gnd.receiveShadow = true; scene.add(gnd);
  // houses on both sides of the road (x = +-9..), and the one in the giant's path
  let k = 0; for (const sd of [-1, 1]) for (let y = -30; y < 120; y += 11 + r() * 4) house(sd * (12 + r() * 3), y, 8 + r() * 3, 7 + r() * 2, 5 + r() * 4, 0, 10 + k++);
  // sky with the volcano and lava rivers
  const sky = texCanvas(1024, 512, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#08040a'); gg.addColorStop(0.6, '#2a0c10'); gg.addColorStop(1, '#5a1a10'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    c.fillStyle = '#140a0c'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.25, h * 0.7); c.lineTo(w * 0.44, h * 0.32); c.lineTo(w * 0.52, h * 0.3); c.lineTo(w * 0.72, h * 0.66); c.lineTo(w, h * 0.8); c.lineTo(w, h); c.fill();
    c.strokeStyle = '#ff6a1a'; c.lineWidth = 5; c.shadowColor = '#ff8a2a'; c.shadowBlur = 20; for (let i = 0; i < 4; i++) { c.beginPath(); let x = w * (0.46 + i * 0.015), y = h * 0.31; c.moveTo(x, y); for (let k2 = 0; k2 < 12; k2++) { x += (r() - 0.5 + (i - 1.5) * 0.4) * 18; y += h * 0.05; c.lineTo(x, y); } c.stroke(); }
    const gl2 = c.createRadialGradient(w * 0.48, h * 0.28, 0, w * 0.48, h * 0.28, h * 0.4); gl2.addColorStop(0, 'rgba(255,120,40,.7)'); gl2.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = gl2; c.fillRect(0, 0, w, h); });
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(600, 240), new THREE.MeshBasicMaterial({ map: sky, fog: false })); sk.position.set(0, 260, 80); sk.rotation.x = Math.PI / 2; scene.add(sk);
  // rain
  const n = 9000, pos = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 60, y = -10 + r() * 90, z = r() * 40, L = 0.5 + r() * 0.4; pos.set([x, y, z, x + 0.05 * L, y - 0.03 * L, z - L], i * 6); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  RAIN = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#ffc8b0'), transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(RAIN);
  const ringM = new THREE.MeshBasicMaterial({ color: hex('#ffd0c0'), transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let i = 0; i < 500; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.1, 20), ringM); m.position.set((r() - 0.5) * 20, 40 + r() * 40, 0.01); scene.add(m); RIPPLES.push(m); }
  // street lamps: one of them is the steel post Vey takes
  for (const [x, y] of [[-6.5, 48], [6.5, 62], [-6.5, 76]]) lamp(x, y);
}
const LAMPS = [];
function lamp(x, y) { const G = new THREE.Group(); scene.add(G); G.position.set(x, y, 0);
  const st = CK.toonT('#7a828c', '#1e2228', { map: CK.TX.steel, ts: 3, rim: '#ffd0b0', rimAmt: 0.9, spec: 0.5 });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 5.2, 14), st); post.rotation.x = Math.PI / 2; post.position.z = 2.6; G.add(post); post.add(new THREE.Mesh(post.geometry, inkMat(0.02)));
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.08), st); arm.position.set(Math.sign(-x) * 0.65, 0, 5.1); G.add(arm);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 0.08), flatM('#ffe0b0', 2.5)); bulb.position.set(Math.sign(-x) * 1.3, 0, 5.0); G.add(bulb);
  const sp = new THREE.SpotLight(hex('#ffd8a0'), 80, 14, 0.8, 0.6, 1.5); sp.position.set(Math.sign(-x) * 1.3, 0, 4.9); sp.target.position.set(Math.sign(-x) * 1.6, 0, 0); G.add(sp, sp.target);
  LAMPS.push({ G, x, y, st }); }

// ---------------------------------------------------------------- the giant walks +y down the road; step 3 goes over the house in its path
const GY0 = 2, GS = 16.5;
const gBase = P0({ hz: 0.7, lean: 0.14, hp: 0.12, stepH: 0.2, LH: [0.1, 0.36, 0.66], RH: [0.1, -0.36, 0.66], LHc: CURL.fist, RHc: CURL.fist });
const gKeys = CK.walkKeys(0.2, 0, 4, { L: 0.62, T: 1.05, sw: 0.14, base: gBase, lift: 0.05 });
// step 3 (keys 5, 6): lift high over the roof, lean in, arms out for balance
for (const i of [5, 6]) gKeys[i][1] = PK(gKeys[i][1], { stepH: 0.1, lean: 0.26 });
gKeys[5][1] = PK(gKeys[5][1], { hz: 0.66, LFz: 0.44, LH: [0.05, 0.5, 0.95], RH: [0.3, -0.45, 0.9] });   // step 3 is the left foot: knee high over the roof
const gEnd = gKeys[gKeys.length - 1][1], gStill = PK(gBase, { hx: gEnd.hx, LF: gEnd.LF, RF: gEnd.RF });
const G1 = CK.lavaGiant({ home: [V3(0, GY0, 0), Math.PI / 2], keys: gKeys.concat([[6.4, gStill], [7.0, PK(gStill, { hp: -0.3, hr: 0.15, lean: 0.02, LH: [0.3, 0.4, 1.1], RH: [0.25, -0.4, 1.0] }), 'out'], [8.4, PK(gStill, { hp: -0.2, hr: 0.08, lean: 0.1 }), 'io']]),
  cool: t => clamp((t - 6.6) / 2.2, 0, 1), face: [[[0, 'normal, frown, grim'], [5.2, 'normal, sad, o', 0.3], [6.4, 'normal, sad, dash'], [6.7, 'closed, sad, grim', 0.25], [8.3, 'normal, sad, dash', 0.4]], [5.0, 8.2], [[4.8, -0.3, 0.2]]] });
// where is the over-step? put the house under the middle of that foot path
const stepFrom = gKeys[4][1].RF[0] ?? gKeys[4][1].RF[0], stepFoot = gKeys[6][1].LF[0] !== gKeys[4][1].LF[0] ? 'L' : 'R';
const p4 = gKeys[4][1][stepFoot + 'F'][0], p6 = gKeys[6][1][stepFoot + 'F'][0], hy = GY0 + (p4 + p6) / 2 * GS, hxw = (stepFoot === 'L' ? -1 : 1) * 0.14 * GS;
house(-hxw * 0.2, hy, 5.5, 4.5, 3.6, 0, 99);
// people with umbrellas for scale (foreground, looking up)
const PEOPLE = [0, 1, 2, 3].map(i => CK.townsfolk(20 + i, { umbrella: true, home: [V3(1.2 + i * 1.3 + (i % 2) * 0.4, hy + 27 + (i % 2) * 1.2, 0), -Math.PI / 2 - 0.25 + (i - 1.5) * 0.2],
  keys: (() => { const U = { RH: [0.12, -0.3, 1.04], RHc: CURL.grip, RHa: 1.4 }, a = P0(Object.assign({ hp: -0.45 }, U)), d = 0.05 * i;
    return [[0, a], [3.33 + d, a], [3.45 + d, P0(Object.assign({ hp: -0.75, lean: -0.3, hx: -0.25, RF: [-0.42, -0.12], LF: [-0.1, 0.12], LH: [0.25, 0.3, 1.15], LHc: CURL.open, RHa: 1.0 }, U)), 'snap'], [4.1 + d, P0(Object.assign({ hp: -0.65, lean: -0.12, hx: -0.28, RF: [-0.42, -0.12], LF: [-0.1, 0.12], LH: [0.12, 0.24, 0.9] }, U)), 'out']]; })(),
  face: [[[0, 'normal, raised, o'], [3.22 + 0.05 * i, 'wide, raised, shout', 0.06], [4.0 + 0.05 * i, 'wide, sad, o', 0.3]], [1.6 + i * 0.3], [[0, 0, 0.8], [3.2 + 0.05 * i, 0.3, 0.9]]] }));
for (const p of PEOPLE) { p.held.R.userData.gz = 0.035; p.grip = { R: true }; }
// Vey (3 m) by the lamppost, Kirito near; at 10.2 Vey grips the post and holds; by 12.2 the post is gone into him and he stands 4 m
const VX = -6.5, VYp = 48;
const VEY = CK.person('vey', { home: [V3(VX + 0.72, VYp - 0.1, 0), -Math.PI / 2 + 0.35], s: t => lerp(1.62, 2.16, ss((t - 10.9) / 1.4)),
  keys: [[0, P0({ hp: -0.05 })], [9.8, P0({ hp: -0.05 })], [10.2, P0({ lean: 0.1, RH: [0.3, -0.3, 1.0], RHc: CURL.grip, RHr: 1.0, hp: 0.05, hyw: -0.35 }), 'io'], [12.4, P0({ lean: 0.04, RH: [0.25, -0.3, 0.95], RHc: CURL.grip, RHr: 1.0, hp: -0.1 })]],
  face: [[[0, 'normal, sad, dash'], [10.2, 'rage, frown, zigzag', 0.15], [12.3, 'normal, level, dash', 0.4]], [9.4], [[9.6, 0.4, 0]]] });
const POST_AT = t => V3(VX, VYp, 1.55 + (VEY.s(t) - 1.62) * 0.5);
const TAKE_K = t => ss((t - 10.9) / 1.3);
CK.hold(VEY, 'R', t => { const w = ss((t - 9.9) / 0.3); return [POST_AT(t).add(V3(0.2, -0.05, -0.05)).lerp(V3(VX + 0.6, VYp - 0.35, 1.9 + (VEY.s(t) - 1.62) * 0.9), TAKE_K(t) * 0.6), w]; }); VEY.gripDir = { R: t => t > 9.9 ? V3(0, 0, 1) : null };
HOME.K = [V3(VX + 2.1, VYp + 1.3, 0), -2.4];   // behind Vey, facing him and three-quarter to the camera
KEYS = { K: [[0, P({ twist: 0, lean: 0.02, hz: 0.8, hp: -0.2, LF: [0.02, 0.12], RF: [-0.04, -0.12], LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72], idle: 1, poleL: [-0.3, 0.3, -1], poleR: [-0.3, -0.3, -1] })],
  [10.95, P({ twist: 0, lean: 0.02, hz: 0.8, hp: -0.2, LF: [0.02, 0.12], RF: [-0.04, -0.12], LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72], idle: 1, poleL: [-0.3, 0.3, -1], poleR: [-0.3, -0.3, -1] })],
  [11.1, P({ twist: 0.1, lean: -0.2, hz: 0.76, hp: -0.35, hx: -0.3, LF: [-0.22, 0.12], RF: [-0.48, -0.13], LH: [0.16, 0.2, 1.08], RH: [0.18, -0.18, 1.05], idle: 1, poleL: [-0.3, 0.6, -0.8], poleR: [-0.3, -0.6, -0.8] }), 'out'],
  [12.4, P({ twist: 0.05, lean: -0.1, hz: 0.78, hp: -0.4, hx: -0.35, LF: [-0.22, 0.12], RF: [-0.48, -0.13], LH: [0.1, 0.22, 0.95], RH: [0.12, -0.2, 0.92], idle: 1, poleL: [-0.3, 0.6, -0.8], poleR: [-0.3, -0.6, -0.8] }), 'out']] };

// ---------------------------------------------------------------- fx: steam from hot rock in the rain, lava drips
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.85)'); gg.addColorStop(0.5, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const STEAM = Array.from({ length: 70 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF, color: hex('#e8d8d0'), transparent: true, depthWrite: false })); m.visible = false; scene.add(m); return m; });
const DRIPS = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), flatM('#ffb040', 2)); m.visible = false; scene.add(m); return m; });
function giantFx(t) {
  const c = G1.cool(t), r = rng(3), amt = c < 1 ? 0.35 + 0.65 * Math.sin(Math.PI * clamp(c, 0, 1)) : 0.1;
  const UP = G1.lumps.filter(L => ['head', 'brow', 'padL', 'padR', 'chest', 'uaL', 'uaR'].includes(L.bn)); STEAM.forEach((m, i) => { const L = UP[Math.floor(r() * UP.length)], ph = (t * (0.25 + r() * 0.2) + r()) % 1; m.position.copy(L.m.position).add(V3((r() - 0.5) * 4, (r() - 0.5) * 4, 3 + ph * 16)); m.scale.setScalar(1.5 + ph * 5);
    m.material.opacity = amt * 0.17 * Math.sin(Math.PI * ph); m.visible = true; });
  DRIPS.forEach((m, i) => { const sd = i % 2 ? 'L' : 'R', J = rigC2(t), ph = (t * 0.7 + i * 0.137) % 1, base = J['wr' + sd]; m.position.copy(base).add(V3((r() - 0.5) * 1.5, (r() - 0.5) * 1.5, -ph * ph * base.z)); m.scale.setScalar(0.18 * (1 - ph * 0.5)); m.visible = c < 0.4; });
}
const rigC2 = t => CK.rigC(G1, t);

// ---------------------------------------------------------------- cameras, grade, render
function camFor(t) {
  const J = CK.rigC(G1, t);
  if (t < 4.6) return [V3(5.5, hy + 34, 1.1), V3(-1.5, hy, 12 + t * 1.1), 18];
  if (t < 6.4) { const hc = J.hc, f = ap(J.Mh, 1, 0, 0); return [hc.clone().addScaledVector(f, 13).add(V3(1.5, 0, -2.5 - (t - 4.6) * 0.4)), hc.clone().add(V3(0, 0, 0.6)), 40]; }
  if (t < 9) { const hc = J.hc; return [hc.clone().add(V3(9, 31, -11)), hc.clone().add(V3(0, 0, -3.6)), 30]; }
  return [V3(VX + 1.5, VYp - 8.4, 1.3), V3(VX + 1.2, VYp - 0.6, 2.2), 25];
}
function grade(seed) {
  bg2.filter = 'brightness(0.62) contrast(2.6) blur(10px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.7; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
let KC;
function setVis(ch, v) { for (const m of ch.all) m.visible = v; if (ch.o && ch.o.face) ch.o.face.visible = v; for (const sk of ch.skirts) { sk.mesh.visible = v; if (sk.hemMesh) sk.hemMesh.visible = v; } for (const k in ch.held) if (ch.held[k]) ch.held[k].visible = v; }
function renderFrame(t) {
  cache.clear(); for (const c of [G1, VEY, ...PEOPLE]) c._c.clear();
  const sh = shotOf(t);
  setVis(G1, sh !== 'vey'); G1.light.visible = G1.light2.visible = sh !== 'vey'; if (sh !== 'vey') { CK.poseGiant(G1, t); giantFx(t); } else { for (const m of STEAM) m.visible = false; for (const m of DRIPS) m.visible = false; }
  for (const p of PEOPLE) { setVis(p, sh === 'walk'); if (sh === 'walk') CK.pose(p, t); }
  setVis(VEY, sh === 'vey'); if (sh === 'vey') { CK.pose(VEY, t); if (t > 10.1 && t < 10.9) CK.fit(VEY, 'R', t, POST_AT(t), CK.fistAt(VEY, 'R'), ss((t - 10.1) / 0.15)); VEY.fistNow = CK.fistAt(VEY, 'R')(); }
  const kv = sh === 'vey'; for (const k in KC.o) if (KC.o[k] && KC.o[k].isObject3D) KC.o[k].visible = kv; if (kv) { poseChar(KC, t); for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; }
  // the lamppost Vey takes: it greys out and sinks into his hand from 10.9 to 12.2
  // the post flows into his fist: it shrinks toward the grip point
  const L0 = LAMPS[0], k = TAKE_K(t), gp = (k > 0 && VEY.fistNow) ? VEY.fistNow : POST_AT(t), sc = 1 - k; L0.G.position.set(gp.x + (L0.x - gp.x) * sc, gp.y + (L0.y - gp.y) * sc, gp.z * (1 - sc)); L0.G.scale.setScalar(Math.max(sc, 0.001)); L0.G.visible = k < 0.99;
  RAIN.position.set(sh === 'vey' ? VX : 0, sh === 'vey' ? VYp - 30 : 0, -((t * 14) % 14));
  look(...camFor(t));
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(Math.floor(t * 30) % 97 + 1);
}
const amb = new THREE.HemisphereLight(hex('#3a2030'), hex('#100808'), 0.4); scene.add(amb);
const lavaSky = new THREE.DirectionalLight(hex('#ff6a3a'), 0.9); lavaSky.position.set(0, 100, 60); scene.add(lavaSky);
const moon = new THREE.DirectionalLight(hex('#8a9ad8'), 0.5); moon.position.set(-40, -30, 50); scene.add(moon);
buildTown(); KC = makeChar('K');
CK.qa([[G1, 0, 9], [VEY, 9, 13]]);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DURG; window.READY = true;
