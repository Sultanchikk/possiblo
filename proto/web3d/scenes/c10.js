// c10 "Round one, round two" (film/absorb_touch/shots/c10.yml, 43.22 s): the main road in the rain, the lava giant, steel then diamond, back to skin at the bridge.
// Shots (chunk time): s001 0-1.40 crowd flees, Kirito walks uphill | s002 1.40 "Get everyone to the river." | s003 3.27 Lilia "Don't make me count from far" |
// s004 6.79 touch count: steel | s005-008 8.89 charge, speed insert, shoulder ram + hold + 540 kg, carried on the shin | s009a-d 14.49 the arm heats and sags |
// s010-011 17.49 thermal, 600 / 1,200 °C, sticker | s012 23.71 roll clear, pocket, touch count: diamond | s013-014 25.11 crane up, snap zoom |
// s015 26.61 fist, top-down impact, cracks | s016-018 28.71 Bram ghost, crack catches fire, sticker, flames | s019-021 34.59 burning hands, pull-out, pieces left |
// s022 39.41 the bridge: Lilia reaches down | s023 40.81 joined hands, "One, two, three", back to skin.
//#include sets/town.js
//#include sets/river.js
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
K_BLIND = false; K_BAND = false; CALM = 1;
DUR = 43.22;
//#include lib/kmat.js

// ================================================================ engine hooks (scene-local): function keys, post-rig fixes for Kirito
const keyed0 = keyed;
keyed = (k, t) => typeof k === 'function' ? k(t) : keyed0(k, t);
const rig0 = rig;
let KGROUND = null, KXF = null;   // per shot: ground height under a foot (slope), whole-body rigid transform (carried, rolling)
rig = (who, t) => { const J = rig0(who, t); if (who === 'K' && !J._post) { J._post = 1; postK(J, t); } return J; };
function postK(J, t) {
  const p = J.p, hz0 = HOME.K[0].z;
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    let dz = p['_lz' + s] || 0; if (KGROUND) dz += KGROUND(J['an' + s].x, J['an' + s].y) - hz0;
    if (Math.abs(dz) > 1e-4) { const [kn, an] = ik(J['hj' + s], J['an' + s].clone().add(V3(0, 0, dz)), DIM.th, DIM.sh, ap(J.Mp, 1, sd * 0.15, 0.1)); J['kn' + s] = kn; J['an' + s] = an; }
  }
  if (KXF) { const X = KXF(t); if (X) xfJ(J, X); }
}
// rigid transform of a rig frame: X = { pivot, q (quaternion), off (V3) }
const PTS = ['hip', 'neck', 'hc', 'shL', 'shR', 'elL', 'elR', 'wrL', 'wrR', 'hjL', 'hjR', 'knL', 'knR', 'anL', 'anR'];
function xfJ(J, X) {
  const R = new THREE.Matrix4().makeRotationFromQuaternion(X.q);
  for (const k of PTS) if (J[k]) J[k] = J[k].clone().sub(X.pivot).applyQuaternion(X.q).add(X.pivot).add(X.off);
  for (const k of ['Mp', 'Mc', 'Mh', 'Y']) J[k] = R.clone().multiply(J[k]);
  J.fdir = J.fdir.clone().applyQuaternion(X.q);
}
// Kirito's mouth shapes for speech and the anger zigzag (the core mouth has no zigzag; user rule: anger = zigzag, never teeth)
const mouth0 = mouth;
mouth = (F, G2, t, side = 1) => {
  const m = G2.mouth, my = -0.098, W2 = 0.075;
  if (m === 'zigzag') { const n = 7; F.stroke(Array.from({ length: n }, (_, i) => [-W2 * 0.62 + i * W2 * 1.24 / (n - 1), my + (i % 2 ? -0.012 : 0.008)]), 0.011, 0.011, 0, 0.004); return; }
  if (m === 'grim') { F.stroke([[-W2 * 0.55, my - 0.008], [-W2 * 0.4, my], [W2 * 0.4, my], [W2 * 0.55, my - 0.008]], 0.012, 0.012, 0, 0.004); return; }
  if (m === 'talkA' || m === 'talkE' || m === 'talkU') { const [rx, ry] = m === 'talkA' ? [0.4, 0.034] : m === 'talkE' ? [0.5, 0.018] : [0.24, 0.026];
    const sh = ell(0, my - 0.008, W2 * rx, ry, 20); F.fan(sh.map(([u, v]) => [u * 1.15, my - 0.008 + (v - my + 0.008) * 1.2]), 0, 0.0025); F.fan(sh, 2, 0.004); return; }
  mouth0(F, G2, t, side);
};
Object.assign(EMO, {
  grim: { lid: 0.28, tilt: 0.3, lidB: 0.06, open: 1, pup: 0.95, lx: 0, ly: 0, by: 0.094, bin: -0.026, bout: 0.012, arch: -0.002, mouth: 'grim' },
  focus: { lid: 0.34, tilt: 0.45, lidB: 0.1, open: 1, pup: 0.85, lx: 0, ly: 0, by: 0.09, bin: -0.032, bout: 0.014, arch: -0.004, mouth: 'line' },
  strain: { lid: 0.62, tilt: 0.9, lidB: 0.22, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.088, bin: -0.04, bout: 0.02, arch: -0.006, mouth: 'zigzag' },
  deadpan: { lid: 0.45, tilt: 0, lidB: 0.05, open: 1, pup: 0.9, lx: 0, ly: 0, by: 0.128, bin: 0.008, bout: 0.004, arch: 0.016, mouth: 'line' },
  alarm: { lid: 0, tilt: 0, lidB: 0, open: 1.15, pup: 0.55, lx: 0, ly: 0, by: 0.13, bin: 0.012, bout: 0.004, arch: 0.016, mouth: 'talkU' },
  dazed: { lid: 0.55, tilt: -0.3, lidB: 0.15, open: 1, pup: 0.8, lx: 0, ly: 0, by: 0.11, bin: 0.016, bout: -0.01, arch: 0.004, mouth: 'line' },
  hurt: { lid: 0.92, tilt: -0.6, lidB: 0.3, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.1, bin: 0.02, bout: -0.02, arch: 0, mouth: 'zigzag' },
});
for (const [k, b] of [['grimA', 'grim'], ['grimE', 'grim'], ['grimU', 'grim']]) EMO[k] = Object.assign({}, EMO[b], { mouth: { grimA: 'talkA', grimE: 'talkE', grimU: 'talkU' }[k] });

// ================================================================ the sets: town and river live in one scene, shown one at a time
const grabNew = f => { const b = new Set(scene.children); f(); return scene.children.filter(c => !b.has(c)); };
const TOWN_OBJS = grabNew(() => { buildTown(); buildVolcano(); townLights(); });
const RIVER_OBJS = grabNew(() => { buildRiver(); riverLights(); });
let curSet = null;
function useSet(name) {
  if (name === curSet) return; curSet = name;
  for (const o of TOWN_OBJS) o.visible = name === 'town'; for (const o of RIVER_OBJS) o.visible = name === 'river';
  if (name === 'town') townSetVariant('lava'); else riverSetVariant('lava');
}
const GZ = (x, y) => townZ(y) + (Math.abs(x) > TOWN_RW ? 0.155 : 0);   // town ground (road / pavement)

// ================================================================ cast
const KC = makeChar('K'); kmatChar(KC); setBare(KC, 'L', true); setBare(KC, 'R', false);
const KPARTS = Object.values(KC.o).filter(o => o && o.isObject3D);
// marks of age 17 (shots/BIBLE.md): glass nail on the left index, brass freckle on the left wrist, rubber knuckle, bark patch on the left elbow
const GLASSM = toon('#bfeaf4', '#4c90a8', { rim: '#ffffff', rimAmt: 1, mid: '#86c6d8' });
KC.o.nl0L.material = GLASSM;
const MARKS = {
  freckle: M(geo(...ellipGeo(0.016, 0.012, 0.005, 14, 8)), toon('#e8b048', '#7a4e10', { rim: '#fff4c8', rimAmt: 1 }), 0.002),
  knuckle: M(geo(...ellipGeo(0.014, 0.012, 0.006, 14, 8)), toon('#e0503e', '#5e1410', { rim: '#ffd0c4', rimAmt: 0.8 }), 0.002),
  bark: M(geo(...ellipGeo(0.034, 0.03, 0.008, 16, 8)), toon('#8a5a32', '#3a220e', { rim: '#e0b080', rimAmt: 0.6 }), 0.003),
  steelSh: M(geo(...ellipGeo(0.085, 0.09, 0.075, 20, 12)), toon('#b4bec8', '#3a424c', { rim: '#ffffff', rimAmt: 1, mid: '#78828e' }), 0.006),
};
const GLASSF = toon('#c4eef8', '#5aa0b8', { rim: '#ffffff', rimAmt: 1, mid: '#90cce0' });
let marksAfter = false;   // after the revert at the end: steel shoulder + two glass fingers
function placeMarks(t) {
  const o = KC.o, J = rig('K', story(t));
  const fa = J.wrL.clone().sub(J.elL).normalize(), side = ap(J.Mc, 0, 1, 0), up = fa.clone().cross(side).normalize();
  // freckle on the back of the left wrist, knuckle on the back of the hand, bark on the elbow
  const back = V3(0, 0, 1).applyQuaternion(o.glL.quaternion);
  MARKS.freckle.position.copy(J.wrL).addScaledVector(fa, -0.035).addScaledVector(back, 0.05); MARKS.freckle.quaternion.setFromUnitVectors(ZUP, back);
  MARKS.knuckle.position.copy(o.glL.position).addScaledVector(V3(1, 0, 0).applyQuaternion(o.glL.quaternion), 0.04).addScaledVector(back, 0.03); MARKS.knuckle.quaternion.setFromUnitVectors(ZUP, back);
  MARKS.bark.position.copy(J.elL).addScaledVector(up, -0.05); MARKS.bark.quaternion.setFromUnitVectors(ZUP, up.clone().negate());
  MARKS.steelSh.position.copy(J.shL).add(ap(J.Mc, -0.005, 0.02, 0.03)); MARKS.steelSh.quaternion.setFromRotationMatrix(J.Mc);
  const vis = o.glL.visible; MARKS.freckle.visible = MARKS.knuckle.visible = vis && o.bareL; MARKS.bark.visible = false; MARKS.steelSh.visible = vis && marksAfter;
  for (const k of ['f2aL', 'f2bL', 'f3aL', 'f3bL']) o[k].material = marksAfter ? GLASSF : o[k].userData.mats.bare;
}
// the sky-iron hammer on his belt (right hip)
const HAMMER = CK.hammerProp({ len: 0.36 });
function placeHammer(t) { const J = rig('K', story(t)); HAMMER.position.copy(J.hip).add(ap(J.Mp, 0.02, -0.17, -0.06)); HAMMER.quaternion.setFromRotationMatrix(mul(J.Mp, Rx(Math.PI / 2 + 0.15), Rz(0.2))); }
// the curved (toffee) forearm: a tube that replaces the straight forearm while the heated arm sags
const TOFFEE = M(new THREE.BufferGeometry(), KC.o.faL.material, 0.011); TOFFEE.visible = false;
// heat glow over the left arm (additive shell, a front that creeps from a contact point)
const HEATU = { uO: { value: V3() }, uR: { value: 0 }, uK: { value: 0 }, uA: { value: 0 } };
const HEATM = new THREE.ShaderMaterial({ uniforms: HEATU, transparent: true, depthWrite: false,
  vertexShader: 'varying vec3 vW; varying vec3 vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform vec3 uO; uniform float uR, uK, uA; varying vec3 vW; varying vec3 vN;
    void main(){ float d = distance(vW, uO); float m = 1.0 - smoothstep(uR - 0.08, uR + 0.015, d); vec3 v = normalize(cameraPosition - vW); float f = 1.0 - abs(dot(vN, v));
      vec3 c = mix(vec3(0.62, 0.06, 0.02), vec3(1.0, 0.42, 0.06), uK); c = mix(c, vec3(1.0, 0.86, 0.5), uK * uK * 0.45 * (1.0 - f));
      c *= 1.0 + 0.6 * uK * (1.0 - f) + 0.25 * sin(vW.z * 90.0 + vW.x * 40.0) * uK;
      gl_FragColor = vec4(c, m * uA * mix(0.55, 0.92, uK) * (0.75 + 0.25 * (1.0 - f))); }` });
const HEAT_PARTS = ['uaL', 'faL', 'cuffL', 'glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL'];
const HEATS = HEAT_PARTS.map(k => { const m = new THREE.Mesh(KC.o[k].geometry, HEATM); m.visible = false; m.renderOrder = 5; scene.add(m); return [k, m]; });
const HEATT = new THREE.Mesh(TOFFEE.geometry, HEATM); HEATT.visible = false; HEATT.renderOrder = 5; scene.add(HEATT);
function placeHeat(on) { for (const [k, m] of HEATS) { const o = KC.o[k]; m.visible = on && o.visible; if (m.visible) { m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); } }
  HEATT.visible = on && TOFFEE.visible; if (HEATT.visible) { HEATT.position.copy(TOFFEE.position); HEATT.quaternion.copy(TOFFEE.quaternion); } }
function setKVis(v) { for (const o of KPARTS) o.visible = v; HAMMER.visible = v; if (v) { setBare(KC, 'L', true); setBare(KC, 'R', false); KC.o.nl0L.material = GLASSM; for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; } if (!v) { for (const m of Object.values(MARKS)) m.visible = false; TOFFEE.visible = false; } }

// Lilia (14, yellow raincoat), the crowd, the giant
const LIL = CK.person('lilia14_rain', { id: 'L', home: [V3(), 0], keys: [[0, P0()]] });
const LS = LIL.s;
const GIANT = CK.lavaGiant({ home: [V3(0, 40, townZ(40)), -Math.PI / 2], cool: () => 0, face: [[[0, 'normal, level, dash']], [3.1, 9.4, 14.2, 21.0, 29.5, 37.0], []] });
const GS = GIANT.s;
function setVis(ch, v) { for (const m of ch.all) m.visible = v; if (ch.o && ch.o.face) ch.o.face.visible = v; for (const sk of ch.skirts || []) { sk.mesh.visible = v; if (sk.hemMesh) sk.hemMesh.visible = v; } for (const k in ch.held || {}) if (ch.held[k]) ch.held[k].visible = v;
  if (ch.light) { ch.light.visible = v; ch.light2.visible = v; } if (ch.faceM) ch.faceM.visible = v; }
// a small dog (carried) and a suitcase on wheels (dragged)
function makeDog() { const G = new THREE.Group(); scene.add(G); const fur = toon('#c89a5a', '#5a3a1a', { rim: '#ffd8a8', rimAmt: 0.9 }), dk = toon('#3a2414', '#120804', { rim: '#ffb080' });
  const add = (m, p) => { G.add(m); m.position.set(...p); return m; };
  add(M(geo(...ellipGeo(0.17, 0.09, 0.085, 18, 10)), fur, 0.006), [0, 0, 0]); add(M(geo(...ellipGeo(0.08, 0.07, 0.07, 16, 10)), fur, 0.005), [0.19, 0, 0.07]);
  add(M(geo(...ellipGeo(0.05, 0.035, 0.03, 12, 8)), fur, 0.004), [0.26, 0, 0.05]); add(M(geo(...ellipGeo(0.015, 0.015, 0.012, 8, 6)), dk, 0.002), [0.31, 0, 0.06]);
  for (const s of [-1, 1]) { const ear = add(M(geo(...ellipGeo(0.02, 0.035, 0.05, 10, 6)), dk, 0.003), [0.17, s * 0.06, 0.12]); ear.rotation.x = s * 0.5;
    for (const fx of [-0.1, 0.1]) { const l = add(M(geo(...capsuleGeo(0.09, 0.022, 0.02)), fur, 0.004), [fx, s * 0.05, -0.04]); l.rotation.y = Math.PI * 0.9; } }
  const tail = add(M(geo(...capsuleGeo(0.1, 0.018, 0.01)), fur, 0.003), [-0.16, 0, 0.04]); tail.rotation.y = -0.7;
  for (const s of [-1, 1]) add(new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), flatM('#0a0608')), [0.245, s * 0.032, 0.095]);
  return G; }
function makeCase() { const G = new THREE.Group(); scene.add(G); const sh = toonT2('#3a5a8a', '#121c30');
  const b = M(new THREE.BoxGeometry(0.42, 0.24, 0.62), sh, 0.008); G.add(b); b.position.set(0, 0, 0.36);
  const h2 = M(geo(...capsuleGeo(0.5, 0.012, 0.012)), toon('#2a2a30', '#0a0a0c', { rim: '#ffffff' }), 0.003); G.add(h2); h2.position.set(0, 0, 0.66);
  for (const s of [-1, 1]) { const w = M(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12), toon('#1a1a1e', '#050506'), 0.003); G.add(w); w.position.set(s * 0.15, 0, 0.04); }
  return G; }
function toonT2(b, s) { return toon(b, s, { rim: '#ffd0b0', rimAmt: 0.9 }); }

// ================================================================ gait: planted feet, real stride (walk duty 0.62, run 0.35)
// returns { hx, hzOff, LF:[x,y], RF, lzL, lzR, sw (arm swing -1..1) } in the character's local frame (units of the rig)
function gait(tl, o) {
  const Tc = o.Tc, v = o.v, du = o.duty, a = v * Tc * du / 2, hx = (o.x0 || 0) + v * tl;
  const foot = off => { const c = tl / Tc + off, n = Math.floor(c), p = c - n, td = (n - off) * Tc, X0 = (o.x0 || 0) + v * td + a;
    if (p < du) return [X0, 0]; const u = (p - du) / (1 - du); return [X0 + v * Tc * ss(u), Math.sin(Math.PI * u) * o.lift]; };
  const [xl, zl] = foot(0), [xr, zr] = foot(0.5), c = tl / Tc;
  return { hx, hzOff: -o.bob * Math.cos(4 * Math.PI * (c - du / 2)), LF: [xl, o.sw], RF: [xr, -o.sw], lzL: zl, lzR: zr, arm: Math.sin(2 * Math.PI * (c - du / 2)) };
}
// a cast person running (keys function, local time from t0)
function runKeysC(t0, o) { return t => { const G2 = gait(Math.max(0, t - t0), o), base = o.base || P0();
  return PK(base, { hx: G2.hx, hz: base.hz - (o.drop ?? 0.06) + G2.hzOff, lean: o.lean ?? 0.22, LF: G2.LF, RF: G2.RF, LFz: G2.lzL, RFz: G2.lzR, twist: -0.12 * G2.arm, hp: -0.05,
    LH: [0.04 + 0.26 * G2.arm, 0.2, 0.86 + 0.08 * Math.abs(G2.arm)], RH: [0.04 - 0.26 * G2.arm, -0.2, 0.86 + 0.08 * Math.abs(G2.arm)], LHc: CURL.hold, RHc: CURL.hold, poleL: [-0.5, 0.3, -0.6], poleR: [-0.5, -0.3, -0.6] }); }; }

// ================================================================ Kirito poses (core rig schema, units of Kirito)
const KST = P({ cL: 0.45, cR: 0.5, hz: 0.84, lean: 0.04, twist: 0, hp: 0.04, LF: [0.06, 0.13], RF: [-0.05, -0.13], LH: [0.05, 0.27, 0.8], RH: [0.05, -0.27, 0.8], poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1], idle: 1 });
const KA = kw => add(KST, kw);
function kWalk(tl, o) { const G2 = gait(tl, Object.assign({ Tc: 1.05, v: 1.35, duty: 0.62, lift: 0.07, bob: 0.018, sw: 0.11 }, o));
  return KA({ hx: G2.hx, hz: 0.83 + G2.hzOff, LF: G2.LF, RF: G2.RF, _lzL: G2.lzL, _lzR: G2.lzR, twist: -0.08 * G2.arm, lean: 0.06, hp: 0.02, idle: 0.4,
    LH: [0.05 + 0.13 * G2.arm, 0.24, 0.8], RH: [0.05 - 0.13 * G2.arm, -0.24, 0.8] }); }
function kRun(tl, o) { const G2 = gait(tl, Object.assign({ Tc: 0.6, v: 5.0, duty: 0.34, lift: 0.26, bob: 0.035, sw: 0.1 }, o));
  return KA({ hx: G2.hx, hz: 0.74 + G2.hzOff, LF: G2.LF, RF: G2.RF, _lzL: G2.lzL, _lzR: G2.lzR, twist: -0.22 * G2.arm, lean: 0.36, hp: -0.12, idle: 0, cL: 0.95, cR: 0.95,
    LH: [0.12 + 0.3 * G2.arm, 0.22, 1.0 + 0.12 * Math.max(0, G2.arm)], RH: [0.12 - 0.3 * G2.arm, -0.22, 1.0 + 0.12 * Math.max(0, -G2.arm)], poleL: [-0.6, 0.4, -0.4], poleR: [-0.6, -0.4, -0.4] }); }

// ================================================================ shots
// each: [t0, t1, name]; per shot functions set HOME, keys, cameras and the overlays
const SH = [
  [0.00, 1.40, 's001'], [1.40, 3.27, 's002'], [3.27, 6.79, 's003'], [6.79, 8.52, 's004'], [8.52, 8.89, 's004e'],
  [8.89, 10.30, 's005'], [10.30, 10.80, 's006'], [10.80, 12.60, 's007'], [12.60, 14.49, 's008'],
  [14.49, 15.21, 's009a'], [15.21, 15.99, 's009b'], [15.99, 16.89, 's009c'], [16.89, 17.49, 's009d'],
  [17.49, 21.30, 's010'], [21.30, 23.71, 's011'], [23.71, 24.15, 's012a'], [24.15, 24.45, 's012b'], [24.45, 25.11, 's012c'],
  [25.11, 26.00, 's013'], [26.00, 26.61, 's014'], [26.61, 27.06, 's015a'], [27.06, 27.80, 's015b'], [27.80, 28.71, 's015c'],
  [28.71, 30.45, 's016'], [30.45, 32.75, 's017'], [32.75, 34.59, 's018'], [34.59, 35.95, 's019'], [35.95, 37.25, 's020'], [37.25, 39.41, 's021'],
  [39.41, 40.81, 's022'], [40.81, 43.22, 's023'],
];
const shotAt = t => { for (const s of SH) if (t < s[1]) return s; return SH[SH.length - 1]; };

// ---------------------------------------------------------------- places (metres)
const KY1 = 20.2;                                  // s001: Kirito walks uphill from here (x 0.7)
const KTALK = V3(0.7, 22.3, 0), LTALK = V3(-0.25, 21.95, 0);   // s002-003
const POST = V3(-3.95, 28, 0); POST.z = townZ(28) + 0.14;  // the flickering steel lamp post (sets/town.js lamp k = 2), radius 0.06
const KPYAW = Math.PI + 1.0, KPOST = V3(-3.78, 28.55, townZ(28.55) + 0.155);   // Kirito on the pavement at the post, facing south-west (post front-left)
// the giant mid-stride on the main road, facing downhill: front LEFT foot (east) at y 32, rear RIGHT foot (west) at y 42
const GH0 = V3(0, 37, townZ(37) - 0.4);
const G_FRONT = 0.303, G_SW = 0.14;
const gStand = P0({ hz: 0.66, lean: 0.16, hp: 0.14, LH: [0.1, 0.33, 0.68], RH: [-0.04, -0.33, 0.68], LHc: CURL.fist, RHc: CURL.fist, LF: [G_FRONT, G_SW], RF: [-G_FRONT, -G_SW] });

// ---------------------------------------------------------------- the crowd (s001-s003): runners downhill, a man with a child on his shoulders, a woman with a dog, a suitcase
const RUN = [];
const RUNSPEC = [[-2.6, 1.0, 4.6], [2.4, 2.2, 4.2], [-1.5, 3.6, 5.0], [1.7, 0.2, 4.4], [3.0, 4.8, 3.9], [-3.0, 5.5, 4.3], [-0.5, 6.5, 4.8], [-2.0, 7.4, 4.0], [2.2, 8.2, 4.5], [-1.0, -1.0, 4.1], [2.0, 11.0, 4.7], [-3.2, 12.0, 3.8], [3.2, -1.5, 4.4], [-2.4, -2.5, 4.2]];
RUNSPEC.forEach(([x, dy, v], i) => { const ch = CK.townsfolk(40 + i * 3, { umbrella: i === 4 || i === 9, id: 'r' + i });
  ch.rs = { x, dy, v, ph: (i * 0.37) % 1 }; const go = { Tc: 0.62 * (4.4 / v) ** 0.3, v: v / ch.s, duty: 0.36, lift: 0.2, bob: 0.03, sw: 0.1, lean: 0.24 };
  const look = i % 3 === 0 ? 0.9 * (i % 2 ? 1 : -1) : 0;   // some look back over the shoulder at the danger
  ch.keys = t => { const ts = ch.ts || 0, ph = ch.rs.ph * go.Tc; return PK(runKeysC(ts - ph, Object.assign({ x0: -go.v * ph }, go))(t), { hyw: look * ss(Math.sin((t + i) * 1.3) * 2), hp: look ? 0.1 : -0.05 }); };
  if (ch.held.R) { ch.grip = { R: true }; ch.keys = (k0 => t => PK(k0(t), { RH: [0.18, -0.16, 1.15], RHc: CURL.grip, RHa: 1.35 }))(ch.keys); }
  RUN.push(ch); });
// per shot: where the stream of runners passes (y of the crowd's front at the shot start, x shift)
const CROWD = { s001: { y0: KY1 + 2.5, dx: 0 }, s002: { y0: KTALK.y + 3, dx: 0 }, s003: { y0: KTALK.y + 5, dx: 0 } };
const RIDER = CK.person('child', { id: 'c', home: [V3(), 0], keys: [[0, P0()]], face: [[[0, 'wide, raised, o']], [0.8], []] });
const DOG = makeDog(), CASE = makeCase();
function crowdHome(ch, t, sh) { const C = CROWD[sh]; if (!C) return null; const t0 = SH.find(s => s[2] === sh)[0]; ch.ts = t0;
  const y0 = C.y0 + ch.rs.dy, yh = y0 - ch.rs.v * (t - t0); return [V3(ch.rs.x + C.dx, y0, GZ(ch.rs.x, yh)), -Math.PI / 2]; }

// ================================================================ effects: steam, flames, flecks, sparks, pop text, cracks
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.9)'); gg.addColorStop(0.45, 'rgba(255,255,255,.35)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const FLAMET = texCanvas(64, 128, (c, w, h) => { const gg = c.createRadialGradient(32, 92, 2, 32, 80, 60); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.25, 'rgba(190,230,255,.95)'); gg.addColorStop(0.6, 'rgba(70,140,255,.5)'); gg.addColorStop(1, 'rgba(40,60,255,0)');
  c.fillStyle = gg; c.beginPath(); c.moveTo(32, 2); c.bezierCurveTo(58, 50, 62, 96, 32, 124); c.bezierCurveTo(2, 96, 6, 50, 32, 2); c.fill(); });
const STEAM = Array.from({ length: 110 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF, color: hex('#e8dcd8'), transparent: true, depthWrite: false })); m.visible = false; scene.add(m); return m; });
const FLAMES = Array.from({ length: 170 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMET, color: hex('#ffffff'), transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })); m.renderOrder = 9; m.visible = false; m.center.set(0.5, 0.08); scene.add(m); return m; });
// steam emitters: {at: t => V3, t0, t1, n, life, rise, spread, size, grow, op, col, drift: V3}
let EMIT = [];
function steamFx(t) {
  let k = 0; for (const e of EMIT) { if (t < e.t0 || t > e.t1 + e.life) continue; const r = rng(e.seed || 7), o = e.at(t);
    for (let i = 0; i < e.n && k < STEAM.length; i++) { const ph = r(), bt = e.t0 + ((ph * e.life + (t - e.t0)) % e.life) * 0, age = ((t - e.t0) / e.life + ph) % 1, born = t - age * e.life;
      if (born < e.t0 - 0.01 || born > e.t1) { r(); r(); continue; } const m = STEAM[k++]; void bt;
      const a = r() * 6.283, sp = e.spread * (0.3 + 0.7 * r());
      m.position.copy(o).add(V3(Math.cos(a) * sp * (0.3 + age), Math.sin(a) * sp * (0.3 + age), e.rise * age)).addScaledVector(e.drift || V3(), age);
      const s = e.size * (1 + e.grow * age); m.scale.set(s, s, 1); m.material.opacity = e.op * Math.sin(Math.PI * age) ** 0.8; m.material.color = hex(e.col || '#e8dcd8'); m.visible = true; } }
  for (; k < STEAM.length; k++) STEAM[k].visible = false;
}
// flame points on Kirito: list of world points + size; flicker
function flameFx(t, pts) { let k = 0; for (const [p, s, seed] of pts) { if (k >= FLAMES.length) break; const m = FLAMES[k++], fl = 0.75 + 0.25 * Math.sin(t * 31 + seed * 7) + 0.15 * Math.sin(t * 53 + seed * 3);
    m.position.copy(p); m.scale.set(s * 0.6 * fl, s * (1.1 + 0.4 * Math.sin(t * 23 + seed)), 1); m.material.opacity = 0.85; m.visible = true; }
  for (; k < FLAMES.length; k++) FLAMES[k].visible = false; }
// rainbow flecks thrown by the diamond body onto the wet road
const FLECK_N = 260, fleckPos = new Float32Array(FLECK_N * 3), fleckCol = new Float32Array(FLECK_N * 3);
const FLECKS = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ size: 0.035, map: PUFF, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
FLECKS.geometry.setAttribute('position', new THREE.BufferAttribute(fleckPos, 3)); FLECKS.geometry.setAttribute('color', new THREE.BufferAttribute(fleckCol, 3)); FLECKS.visible = false; FLECKS.frustumCulled = false; scene.add(FLECKS);
function flecks(t, c, R, amt) { const r = rng(5); for (let i = 0; i < FLECK_N; i++) { const a = r() * 6.283, d = 0.4 + r() * R, x = c.x + Math.cos(a) * d, y = c.y + Math.sin(a) * d, tw = Math.max(0, Math.sin(t * (4 + r() * 6) + r() * 6)) * amt;
    fleckPos.set([x, y, GZ(x, y) + 0.02 + (r() < 0.3 ? r() * 3 : 0)], i * 3); const col = new THREE.Color().setHSL(r(), 1, 0.6); fleckCol.set([col.r * tw, col.g * tw, col.b * tw], i * 3); }
  FLECKS.geometry.attributes.position.needsUpdate = FLECKS.geometry.attributes.color.needsUpdate = true; FLECKS.visible = amt > 0; }
// sparks from steel feet on the asphalt (2D, at each touchdown)
function sparks2d(x, y, age, seed, n = 14, col = '#ffd890') { if (age < 0 || age > 0.35) return; const r = rng(seed); g.save(); g.lineCap = 'round'; g.globalCompositeOperation = 'lighter';
  for (let j = 0; j < n; j++) { const an = -Math.PI * (0.05 + 0.9 * r()), sp = 300 + r() * 700, life = 0.15 + r() * 0.2; if (age > life) continue; const px = x + Math.cos(an) * sp * age, py = y + Math.sin(an) * sp * age + 900 * age * age;
    g.globalAlpha = 1 - age / life; g.strokeStyle = j % 3 ? col : '#ffffff'; g.lineWidth = 2 + r() * 2.5; g.beginPath(); g.moveTo(px, py); g.lineTo(px - Math.cos(an) * sp * 0.03, py - (Math.sin(an) * sp + 1800 * age) * 0.03); g.stroke(); } g.restore(); }
// pop text (ROUND 1, STEEL ...): slams in 3 frames, small settle, leaves with a quick scale-out
function popText(t, o) { const k = t - o.t0, t1 = o.t1 - o.t0; if (k < 0 || k > t1 + 0.2) return;
  const u = clamp(k / 0.1, 0, 1), sc = k < 0.1 ? lerp(1.9, 1, u * u) : 1 + 0.05 * Math.exp(-(k - 0.1) * 22) * Math.cos((k - 0.1) * 50), out = clamp((k - t1) / 0.2, 0, 1);
  g.save(); g.translate(o.x, o.y); g.rotate(o.rot ?? -0.06); g.scale(sc * (1 + out * 0.3), sc * (1 - out)); g.globalAlpha = (k < 0.1 ? u : 1) * (1 - out);
  const fs = o.size || 120; g.font = `900 ${fs}px ${FX.FONT.big}`; g.textAlign = o.align || 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.fillStyle = o.shadow || '#5b2fc4'; g.fillText(o.text, fs * 0.06, fs * 0.08);
  g.lineWidth = fs * 0.14; g.strokeStyle = '#0c0712'; g.strokeText(o.text, 0, 0); g.fillStyle = o.col || '#ffffff'; g.fillText(o.text, 0, 0);
  g.restore(); }
const POPS = [
  { t0: 6.87, t1: 8.2, text: 'ROUND 1', x: 110, y: 150, size: 130 }, { t0: 7.79, t1: 9.0, text: 'STEEL', x: 128, y: 290, size: 96, col: '#d8e2ee', shadow: '#3e4650' },
  { t0: 23.78, t1: 25.0, text: 'ROUND 2', x: 110, y: 150, size: 130 }, { t0: 25.10, t1: 26.5, text: 'DIAMOND', x: 128, y: 290, size: 96, col: '#e8f8ff', shadow: '#4c78b8' },
  { t0: 36.13, t1: 37.25, text: '2 / 4', x: W - 120, y: 120, size: 84, align: 'right', rot: 0.04 },
];
// cracks on the diamond chest: polylines in chest-local space on the ellipsoid front (chest mesh: ellipsoid a .125 b .175 c .27 centred z .25, y squashed)
function chestPt(y, zz, lift = 0.004) { const k = 0.86 + 0.14 * (zz + 0.27) / 0.54, q = 1 - (y / (0.175 * k)) ** 2 - (zz / 0.27) ** 2; const x = 0.125 * Math.sqrt(Math.max(q, 0.02)); return V3(x + lift, y, zz + 0.25); }
const CRACKS = []; { const r = rng(41); const branch = (y, z, a, n, lv) => { const pts = [[y, z]]; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.9; y += Math.cos(a) * 0.016; z += Math.sin(a) * 0.016; if (Math.abs(y) > 0.15 || Math.abs(z) > 0.24) break; pts.push([y, z]);
      if (lv < 2 && r() < 0.18) branch(y, z, a + (r() < 0.5 ? 1 : -1) * (0.6 + r() * 0.6), Math.floor(n * 0.5), lv + 1); } CRACKS.push({ pts, lv, d0: CRACKS.length }); };
  for (let i = 0; i < 7; i++) branch(0.015, 0.06, i * 0.9 + r() * 0.4, 9 + Math.floor(r() * 6), 0); const ok = CRACKS.filter(c => c.pts.length >= 3); CRACKS.length = 0; CRACKS.push(...ok); }
const CRACKM = flatM('#f6fcff', 1.15), CRACKD = toon('#2a4a7a', '#0c1830', { rimAmt: 0 });
const CRACK_MESH = CRACKS.map(c => { const m = M(new THREE.BufferGeometry(), CRACKM, 0.0025, false); m.visible = false; return m; });
function cracksFx(on, grow, J) { if (!on) { for (const m of CRACK_MESH) m.visible = false; return; } const R = J.Mc, o = J.hip.clone().add(ap(R, 0, 0, 0.02));
  CRACKS.forEach((c, i) => { const m = CRACK_MESH[i], n = c.pts.length, kk = clamp(grow * (1 + c.lv * 0.6) * 1.4 - c.lv * 0.35, 0, 1) * (n - 1); if (!on || kk < 0.5) { m.visible = false; return; }
    const pts = []; for (let j = 0; j <= Math.floor(kk); j++) pts.push(chestPt(...c.pts[j])); if (pts.length < 2) { m.visible = false; return; }
    const [vs, fs] = tubeGeo(pts, 0.0032 * (c.lv ? 0.7 : 1), 5); setGeo(m, vs, fs); m.position.copy(o); m.quaternion.setFromRotationMatrix(R); m.visible = true; });
}
function crackWorld(J, i, u) { const c = CRACKS[i], n = c.pts.length, j = Math.min(n - 1, Math.floor(u * (n - 1))); return J.hip.clone().add(ap(J.Mc, 0, 0, 0.02)).add(chestPt(...c.pts[j]).applyMatrix4(J.Mc)); }
// props: the diamond (pocket / palm), a steel drip on the road, a burning diamond splinter, a glowing footprint
const DIA = M(new THREE.OctahedronGeometry(0.022, 0), toon('#f4fbff', '#6a9ad0', { rim: '#ffffff', rimAmt: 1, mid: '#b8d8f4' }), 0.002); DIA.scale.set(1, 1, 0.75); DIA.visible = false;
const DRIP = M(geo(...ellipGeo(0.22, 0.13, 0.03, 24, 10, (x, y, z) => [x, y * (1 - 0.5 * Math.max(0, x / 0.22)), Math.max(z, -0.005)])), toon('#b8c2cc', '#3a424c', { rim: '#ffffff', rimAmt: 1, mid: '#7a848e' }), 0.004); DRIP.visible = false;
const SPLINT = M(new THREE.OctahedronGeometry(0.05, 0), toon('#e8f6ff', '#5a8ac8', { rim: '#ffffff', rimAmt: 1 }), 0.003); SPLINT.scale.set(1.6, 0.6, 0.5); SPLINT.visible = false;
const FOOTPRINT = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: hex('#ff5a14'), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); FOOTPRINT.visible = false; scene.add(FOOTPRINT);
const PUDDLE = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshLambertMaterial({ color: hex('#1a1620'), transparent: true, opacity: 0.85 })); PUDDLE.visible = false; scene.add(PUDDLE);
const CRATER = new THREE.Mesh(new THREE.RingGeometry(0.2, 1.6, 40), new THREE.MeshBasicMaterial({ color: hex('#0a0608'), transparent: true, opacity: 0.75, depthWrite: false })); CRATER.visible = false; scene.add(CRATER);

// ================================================================ timelines
// ---- Kirito: material, flood, heat; face
let KM = { name: null, prev: null, org: V3(0, 0, -9), r: 0, seam: 0 };
function kMaterial(t) {
  // steel from the fingertip on the post (3 at 7.79), diamond from the palm (3 at 24.94), skin from Lilia's grip (3 at 42.63)
  if (t < 7.79) KM = { name: null, prev: null, r: 0, seam: 0 };
  else if (t < 24.94) KM = { name: 'steel', prev: null, r: t < 8.9 ? 2.1 * EASE.io(clamp((t - 7.79) / 1.0, 0, 1)) ** 1.1 : 9, seam: t < 8.8 ? 1 : 0, org: 'tipL' };
  else if (t < 42.63) KM = { name: 'diamond', prev: 'steel', r: t < 25.6 ? 2.1 * EASE.out(clamp((t - 24.94) / 0.4, 0, 1)) : 9, seam: t < 25.4 ? 1 : 0, org: 'palmL' };
  else KM = { name: 'skin', prev: 'diamond', r: 2.2 * EASE.io(clamp((t - 42.63) / 0.55, 0, 1)), seam: 1, org: 'grip' };
}
function applyMaterial(t, J) {
  if (!KM.name) { setMat('steel', null); SPREAD.uRadius.value = 0; SPREAD.uPPat.value = -1; faceMaterial(KC, 0, null); return; }
  setMat(KM.name, KM.prev);
  const o = KC.o; let org = V3();
  if (KM.org === 'tipL') org = o.f1bL.position.clone().add(V3(0, 0, 1).applyQuaternion(o.f1bL.quaternion).multiplyScalar(0.04));
  else if (KM.org === 'palmL') org = o.glL.position.clone();
  else org = J.wrL.clone().lerp(o.glL.position, 0.5);
  SPREAD.uOrigin.value.copy(org); SPREAD.uRadius.value = KM.r; SPREAD.uSeam.value = KM.seam;
  const hd = J.hc.distanceTo(org); const u = clamp((KM.r - hd + 0.1) / 0.25, 0, 1);
  if (KM.name === 'skin') faceMaterial(KC, 1 - u, 'diamond'); else if (KM.prev && u < 1) faceMaterial(KC, 1, KM.prev); else faceMaterial(KC, u, KM.name);
}
// ---- Kirito pose per shot (chunk time)
const L1 = [[1.40, 'grim'], [1.47, 'grimE', 0.03]];
function lipKeys(t0, str, base) { const map = { m: base, e: base + 'E', a: base + 'A', o: base + 'U', u: base + 'U' }; const out = []; let last = null;
  for (let i = 0; i < str.length; i++) { const e = map[str[i]]; if (e !== last) { out.push([t0 + i / 30, e, 0.03]); last = e; } } out.push([t0 + str.length / 30, base, 0.05]); return out; }
K_FACE = [[
  [0, 'grim'], [0.9, 'focus', 0.2],
  ...lipKeys(1.40, 'mmaaaammmmmaaaaeeauuuaaaeeeaaaaeeaaaaeeaeeemmmmmmmmm', 'grim'),
  [3.0, 'grim', 0.2], [5.55, 'focus', 0.15], [6.2, 'grim', 0.2],
  [6.79, 'focus', 0.1], [7.85, 'strain', 0.05], [8.6, 'focus', 0.1],
  [8.89, 'focus'], [10.9, 'strain', 0.04], [12.0, 'strain'], [13.2, 'alarm', 0.12],
  [14.49, 'strain'], [15.3, 'deadpan', 0.2], [16.2, 'alarm', 0.06], [16.5, 'deadpan', 0.25],
  [17.49, 'deadpan'], [23.71, 'alarm', 0.05], [24.2, 'focus', 0.08], [24.9, 'strain', 0.05], [25.15, 'focus', 0.15],
  [26.0, 'grim', 0.1], [26.95, 'alarm', 0.05], [27.13, 'hurt', 0.03], [27.9, 'dazed', 0.2], [29.0, 'alarm', 0.2], [30.6, 'dazed', 0.3],
  [32.9, 'alarm', 0.08], [34.6, 'deadpan', 0.2], [36.0, 'dazed', 0.2], [39.41, 'hurt', 0.05], [40.0, 'grim', 0.2], [40.81, 'hurt'], [42.7, 'dazed', 0.3],
], [0.6, 3.1, 4.4, 9.8, 15.0, 18.6, 21.0, 22.6, 26.3, 31.0, 35.2, 38.2, 41.3], [[1.3, -0.6, 0], [1.8, 0.7, -0.2], [3.3, 0.6, 0], [5.6, 0.5, 0.3], [6.85, 0.3, -0.6], [8.6, 0, 0.1], [9.0, 0, 0.3],
  [14.6, -0.5, -0.6], [16.0, -0.6, -0.7], [17.5, -0.5, -0.6], [21.4, 0.2, 0.9], [23.75, 0.7, 0.4], [24.5, -0.3, -0.7], [25.2, 0, 0.3], [26.1, 0, 0.5], [27.9, 0.3, 0.6], [29.0, -0.2, -0.6],
  [32.9, -0.4, -0.3], [34.6, 0.1, -0.2], [36.0, -0.2, -0.4], [39.5, 0.3, 0.8], [40.85, 0.4, 0.6], [42.7, 0.2, 0.4]]];

let kShot = null;   // the active Kirito setup
const KDEF = {};    // per shot: { home: [V3, yaw], pose: tl => pose, ground, xf }
// s001 walk uphill
KDEF.s001 = { home: [V3(0.7, KY1, townZ(KY1)), Math.PI / 2], ground: true, pose: tl => kWalk(tl + 0.4, { x0: -0.55 }) };
// s002 turns to Lilia, points downhill with the bare left hand
{ const face = Math.PI + 0.32, A = KA({ hz: 0.84, twist: 0.05, hp: 0.0, hyw: 0.05, LF: [0.08, 0.13], RF: [-0.06, -0.13] });
  const PT = add(A, { LH: [0.36, 0.5, 1.28], cL: 0.92, ixL: 1, prL: 0.5, twist: 0.25, hyw: -0.12, lean: 0.02, poleL: [-0.3, 1, -0.2] });
  KDEF.s002 = { home: [KTALK.clone().setZ(townZ(KTALK.y)), face], ground: true, pose: tl => keyed0([[0, A], [0.35, A], [0.62, PT, 'out'], [1.4, add(PT, { LH: [0.38, 0.52, 1.3] })], [1.87, add(PT, { LH: [0.34, 0.48, 1.26] })]], tl) };
  const NOD = add(A, { hp: 0.22 }), A2 = add(A, { hp: -0.02, hyw: -0.05 });
  KDEF.s003 = { home: KDEF.s002.home, ground: true, pose: tl => keyed0([[0, add(PT, { LH: [0.2, 0.32, 1.0] })], [0.35, A2], [2.9, A2], [3.05, NOD, 'out'], [3.25, A2, 'io'], [3.52, add(A2, { hyw: -0.35 })]], tl) }; }
// s004 palm on the post, fingertips flat: the hand's target is fitted at load (fitPost)
const TOUCH = KA({ hz: 0.84, lean: 0.08, twist: 0.12, hp: 0.12, hyw: 0.2, LF: [0.1, 0.14], RF: [-0.08, -0.12], LH: [0.48, 0.16, 1.22], cL: 0.12, ixL: 0.6, prL: -0.2, wfL: -0.55, poleL: [-0.2, 0.9, -0.4] });
KDEF.s004 = { home: [KPOST, KPYAW], ground: true, pose: tl => keyed0([[0, add(TOUCH, { LH: [TOUCH.LH[0] - 0.08, TOUCH.LH[1] + 0.04, TOUCH.LH[2] - 0.02] })], [0.08, TOUCH, 'out'], [2.0, add(TOUCH, { hp: 0.14 })]], tl) };
KDEF.s004e = { home: [KPOST, KPYAW], ground: true, pose: tl => add(TOUCH, { hp: 0.06, hyw: -0.1, lean: 0.08 }) };
// s005-s006 the charge uphill along x = -2.1 (run starts at the post, y 29.6 at 8.89)
const RUNO = { Tc: 0.58, v: 5.4, duty: 0.34, lift: 0.28, bob: 0.035, sw: 0.1 };
let RUN_T0 = 8.2;   // run clock start (chunk time), fitted at load so the run reaches the shin at T_RAM
KDEF.run = { home: [V3(-2.1, 26.0, townZ(26)), Math.PI / 2], ground: true, pose: tl => kRun(tl, RUNO) };
// s007 the ram: last strides, the left shoulder drops and leads (twist toward the shin), 2-frame strike at T_RAM, hold, slide down
const T_RAM = 10.95;
// filled at load by fitRam(): world position of the contact point on the right shin, Kirito's home at the ram
let RAM = { contact: V3(), home: V3(), x: 0 };
function ramPose(tl) { // tl = chunk time
  const run = kRun(tl - RUN_T0, RUNO);
  const pre = add(run, { twist: run.twist * 0.5 - 0.25, lean: 0.42 });
  const hitP = KA({ hx: RAM.x, hz: 0.7, lean: 0.55, twist: -0.95, roll: 0.35, hp: -0.2, hyw: 0.6, LF: [RAM.x + 0.25, 0.16], RF: [RAM.x - 0.75, -0.12], cL: 1, cR: 1, LH: [RAM.x - 0.05, 0.3, 0.95], RH: [RAM.x + 0.1, -0.1, 1.15], poleL: [-0.6, 1, -0.2], poleR: [-0.6, -0.4, -0.4], idle: 0 });
  if (tl < T_RAM - 0.12) return run;
  if (tl < T_RAM - 0.066) return pre;
  if (tl < T_RAM) return keyed0([[T_RAM - 0.066, pre], [T_RAM, hitP, 'snap']], tl);
  return keyed0([[T_RAM, hitP], [T_RAM + 1.0, add(hitP, { lean: 0.6, hp: -0.25 })], [12.6, add(hitP, { lean: 0.62, hp: -0.18, hz: 0.68 }), 'io']], tl);
}
// ================================================================ load-time fits
function poseGiantAt(t) { GIANT._c.clear(); CK.poseGiant(GIANT, t); }
const gRay = new THREE.Raycaster();
function shinHit(from, dir) { for (const L of GIANT.lumps) L.m.updateMatrixWorld(true); gRay.set(from, dir); const hits = gRay.intersectObjects(GIANT.lumps.filter(L => /^shnR|^footR|^tgR/.test(L.bn)).map(L => L.m), false); return hits.length ? hits[0].point : null; }

// ================================================================ shot setups: each returns { cam, post, over, heat, crack, flames, k, shake, render, noRain, noGrade }
const BRAM = CK.person('bram', { id: 'g', home: [V3(), 0], keys: [[0, P0()]], face: [[[0, 'normal, level, grim']], [29.6], []] });
const BHAM = CK.hammerProp({ len: 0.36 }); BRAM.held.R = BHAM; BRAM.grip = { R: true };
setVis(BRAM, false);
const FLAMEL = new THREE.PointLight(hex('#7ab8ff'), 0, 4, 1.5); scene.add(FLAMEL);
const RINGS = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 48), new THREE.MeshBasicMaterial({ color: hex('#ffd8c8'), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })); m.visible = false; scene.add(m); return m; });
function ripples(t, c, t0, R = 6) { RINGS.forEach((m, i) => { const k = (t - t0 - i * 0.12) / 1.1; m.visible = k > 0 && k < 1; if (!m.visible) return; m.position.set(c.x, c.y, GZ(c.x, c.y) + 0.02); m.rotation.x = Math.atan(TOWN_SLOPE); m.scale.setScalar(0.3 + R * EASE.out(k)); m.material.opacity = 0.55 * (1 - k); }); }
const prj = v => FX.project(v);
const kJ = t => rig('K', story(t));
const facing = J => ap(J.Mc, 1, 0, 0).setZ(0).normalize();
// giant helpers: local foot x from a world y (giant facing -y, home y = hy)
const gLoc = (hy, y) => (hy - y) / GS;
// the step the giant takes in s008 (right leg, with Kirito on the shin)
const gStep = (t) => keyed0([[12.62, gStand], [14.45, PK(gStand, { RF: [G_FRONT + 0.48, -G_SW], hx: 0.3, lean: 0.2, stepH: 0.14 }), 'io'], [99, PK(gStand, { RF: [G_FRONT + 0.48, -G_SW], hx: 0.3, lean: 0.17, stepH: 0.14 })]], t);
// Kirito after the drop (s009b-s011): in front of the planted right foot
const KDROP = V3(-2.15, 19.3, townZ(19.3)), KDYAW = Math.PI / 2 + 0.75;
const KNEEL = KA({ hz: 0.47, lean: 0.12, hp: 0.05, LF: [0.34, 0.15], RF: [-0.32, -0.1], LH: [0.32, 0.24, 1.15], RH: [0.1, -0.24, 0.6], cL: 0.3, idle: 0.6, poleL: [-0.3, 0.8, -0.6] });
const DROOP = KA({ hz: 0.83, lean: 0.06, hp: 0.16, hyw: 0.18, LF: [0.07, 0.13], RF: [-0.06, -0.13], LH: [0.52, 0.2, 1.24], cL: 0.15, wfL: 0.9, RH: [0.05, -0.26, 0.8], poleL: [-0.2, 0.9, -0.6] });
let TOFF = () => 0;
// the sag: in postK the left wrist drops along a curve (toffee); the curved tube replaces the forearm
const postK0 = postK;
postK = (J, t) => { postK0(J, t); const k = TOFF(t); if (k > 0) { J._el = J.elL.clone(); J._wr0 = J.wrL.clone(); const d0 = J.wrL.clone().sub(J.elL), L = d0.length(); d0.normalize();
  const sag = J.elL.clone().addScaledVector(d0, L * (0.7 - 0.2 * k)).add(V3(0, 0, -0.62 * k)).addScaledVector(facing(J), 0.02 * k); J.wrL = J.wrL.clone().lerp(sag, k); } };
function toffeeArm(J, k) { const a = J.elL, c = J._wr0 || J.wrL, b = J.wrL, ctl = a.clone().lerp(c, 0.85); const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push(a.clone().multiplyScalar((1 - u) ** 2).addScaledVector(ctl, 2 * u * (1 - u)).addScaledVector(b, u * u)); }
  const [vs, fs] = tubeGeo(pts, 0.056 * 0.92, 14, u => 1 - 0.12 * u + 0.1 * k * Math.sin(Math.PI * u)); setGeo(TOFFEE, vs, fs); TOFFEE.position.set(0, 0, 0); TOFFEE.quaternion.identity(); TOFFEE.visible = true; }
// whole-body transform helper for the shin ride: the shin's frame at time t (ankle position + knee->ankle basis)
function shinFrame(t) { GIANT._c.clear(); const J = CK.rigC(GIANT, t), a = J.anR.clone(), d = J.knR.clone().sub(J.anR).normalize(), sd = ap(J.Mp, 0, 1, 0); const x = sd.clone().cross(d).normalize(), y = d.clone().cross(x);
  return { a, q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, d)) }; }
let RIDE0 = null;
const SHOT = {};
SHOT._none = () => ({ cam: [V3(0, 0, 3), V3(0, 10, 3), 30] });

// ---------------------------------------------------------------- s001: the crowd runs down, Kirito walks up, Lilia cuts across and skids beside him
const L1A = V3(-3.1, KY1 + 5.6, 0), L1B = LTALK.clone(), L1DIR = L1B.clone().sub(L1A).setZ(0), L1LEN = L1DIR.length(); L1DIR.normalize();
const L1YAW = Math.atan2(L1DIR.y, L1DIR.x), L1T0 = 0.05, L1V = 4.6, L1STOP = L1T0 + (L1LEN - 0.55) / L1V;
const L1RUN = runKeysC(L1T0, { Tc: 0.56, v: L1V / LS, duty: 0.36, lift: 0.2, bob: 0.03, sw: 0.09, lean: 0.26 });
const LSTAND = P0({ lean: 0.04, hp: -0.04, LF: [0.03, 0.11], RF: [-0.03, -0.11] });
function lilS1(t) { if (t < L1STOP) return L1RUN(t); const r = L1RUN(L1STOP), hx = r.hx;
  const skid = PK(LSTAND, { hx: hx + 0.32 / LS, hz: 0.7, lean: -0.22, LF: [hx + 0.55 / LS, 0.13], RF: [r.RF[0], -0.1], yaw: 0.25, LH: [0.2, 0.3, 0.95], RH: [0.1, -0.32, 0.9] });
  const st = PK(LSTAND, { hx: hx + 0.42 / LS, LF: [hx + 0.55 / LS, 0.1], RF: [hx + 0.3 / LS, -0.12], yaw: L1YAW > 0 ? 0 : -L1YAW + 0.35 - 0 , hp: -0.02 });
  return keyed0([[L1STOP, r], [L1STOP + 0.16, skid, 'out'], [L1STOP + 0.55, st, 'io']], t); }
SHOT.s001 = (t, tl) => { kUse('s001'); CROWD_ON = 's001'; LIL_ON = true;
  LIL.home = [L1A.clone().setZ(GZ(L1A.x, L1A.y)), L1YAW]; LIL.keys = lilS1; LIL.face = [[[0, 'normal, frown, dash'], [1.15, 'normal, frown, o', 0.08]], [0.7], [[0.9, 0.6, 0]]];
  const J = kJ(t), y = J.hip.y; const cy = y + 4.4 + 0.35 * tl;
  return { cam: [V3(0.25, cy, townZ(cy) + 0.42), V3(0.55, y - 0.4, townZ(y) + 1.05), 22] }; };
// ---------------------------------------------------------------- s002 / s003: the exchange
const LTFACE = (() => { const map = { m: 'normal, frown, dash', e: 'normal, frown, o', a: 'normal, frown, shout', o: 'normal, frown, o', u: 'normal, frown, o' };
  const str = 'eaaoommmaaaoooommmmmmmmmmeeeeaammmmmmmmmuummeeeoooouaaaaeeaammmaaaammmaaammmmaaaaeeeeaaemmmmmmm', out = [[0, 'normal, frown, dash']];
  for (let i = 0; i < str.length; i++) { const ft = i / 30, ct = ft < 1.304 ? 3.27 + ft - 0.005 : 4.77 + ft - 1.304; out.push([ct, map[str[i]], 0.03]); }
  out.push([6.3, 'normal, frown, dash', 0.1]); out.push([6.35, 'normal, frown, grim', 0.2]); return out.sort((a, b) => a[0] - b[0]); })();
const LYAW = Math.atan2(KTALK.y - LTALK.y, KTALK.x - LTALK.x);
const LTALKP = PK(LSTAND, { hp: -0.06, lean: 0.06, LH: [0.06, 0.22, 0.74], RH: [0.08, -0.2, 0.78] });
const LCOUNT = CK.countKeys(LTALKP, 'R', [5.62, 5.82, 6.02], { down: 6.25 });
const LRUN3 = runKeysC(6.42, { Tc: 0.56, v: 4.4 / LS, duty: 0.36, lift: 0.2, bob: 0.03, sw: 0.09, lean: 0.26 });
function lilTalk(t) { if (t < 6.25) { const p = keyed0(LCOUNT, t); return p; }
  // pivot to face downhill (-y), then run: feet re-expressed in the run frame at 6.42
  return t < 6.42 ? keyed0([[6.25, keyed0(LCOUNT, 6.25)], [6.42, PK(LSTAND, { yaw: -Math.PI / 2 - LYAW + 0.0, lean: 0.2, hz: 0.74, hp: -0.08, LF: [0.12, 0.05], RF: [-0.05, -0.14] }), 'in']], t) : LRUN3(t); }
const lilHomeTalk = t => t < 6.42 ? [LTALK.clone().setZ(GZ(LTALK.x, LTALK.y)), LYAW] : [LTALK.clone().setZ(GZ(LTALK.x, LTALK.y)), -Math.PI / 2];
SHOT.s002 = (t, tl) => { kUse('s002'); CROWD_ON = 's002'; LIL_ON = true; LIL.home = lilHomeTalk; LIL.keys = lilTalk;
  LIL.face = [[[0, 'normal, frown, dash'], [2.05, 'normal, raised, dash', 0.15], [2.7, 'normal, frown, dash', 0.2], ...LTFACE.filter(k => k[0] > 3)], [2.4], [[1.45, 0.2, 0.3], [2.0, 0.8, -0.3], [2.75, 0.2, 0.3]]];
  const kz = townZ(KTALK.y), back = V3(Math.cos(LYAW), Math.sin(LYAW), 0).multiplyScalar(-1);
  const side = V3(-back.y, back.x, 0); const cp = LTALK.clone().addScaledVector(back, 1.25).addScaledVector(side, 0.62).add(V3(0, 0, kz + 1.5));
  return { cam: [cp, KTALK.clone().add(V3(-0.05, 0.05, kz + 1.42)), 42] }; };
SHOT.s003 = (t, tl) => { kUse('s003'); CROWD_ON = 's003'; LIL_ON = true; LIL.home = lilHomeTalk; LIL.keys = lilTalk; LIL.face = [LTFACE, [3.9, 5.2], [[3.3, 0.1, 0.25], [5.5, 0.2, 0.2], [6.3, -0.8, -0.2]]];
  const kz = townZ(KTALK.y), f = V3(Math.cos(KDEF.s002.home[1]), Math.sin(KDEF.s002.home[1]), 0), right = V3(f.y, -f.x, 0);
  const cp = KTALK.clone().addScaledVector(f, -1.2).addScaledVector(right, 0.85).add(V3(0, 0, kz + 1.58)), k = EASE.io(tl / 3.52);
  return { cam: [cp.clone().addScaledVector(f, 0.18 * k), LTALK.clone().add(V3(0, 0.1, kz + 1.22)), 38 + 8 * k] }; };
// ---------------------------------------------------------------- s004: the touch count on the steel lamp post (fitted at load: the index fingertip on the post)
let CONTACT = V3();
const TC1 = { t0: 6.85, ticks: [0.3, 0.62, 0.94], color: 'purple', tint: '#e8f0f8', r: 150 };
SHOT.s004 = (t, tl) => { kUse('s004');
  const camP = CONTACT.clone().add(V3(0.42, -0.24, 0.06)), tgt = CONTACT.clone().add(V3(0.05, 0.03, -0.03));
  return { cam: [camP.addScaledVector(V3(0.42, -0.24, 0.06).normalize(), -0.04 * tl), tgt, 34],
    post: [t2 => { const r = FX.touchCount(t2, Object.assign({ at: CONTACT }, TC1)); }] }; };
SHOT.s004e = (t, tl) => { kUse('s004e'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0);
  return { cam: [J.hc.clone().addScaledVector(f, 0.62).addScaledVector(right, 0.08).add(V3(0, 0, 0.0)), J.hc.clone().add(V3(0, 0, 0.0)), 52 + 10 * tl] }; };
// ---------------------------------------------------------------- s005-s007: the charge and the ram
KDEF.s005 = { home: [V3(-2.1, 26.0, townZ(26)), Math.PI / 2], ground: true, abs: true, pose: t => ramPose(t) };
KDEF.s006 = { home: KDEF.s005.home, ground: true, abs: true, pose: t => add(ramPose(t), { twist: -0.42, roll: 0.12, hyw: 0.3 }) };
KDEF.s007 = KDEF.s005;
const gKeysRam = t => PK(gStand, { hx: 0.02 * clamp((t - 8.9) / 3.7, 0, 1), hp: 0.14 });
function footStrikes(t, t0, t1, cb) { // Kirito's run touchdowns (chunk time) in [t0, t1]
  for (const off of [0, 0.5]) { const c0 = Math.floor((t0 - RUN_T0) / RUNO.Tc + off) - 1; for (let n = c0; n < c0 + 6; n++) { const td = RUN_T0 + (n - off) * RUNO.Tc; if (td >= t0 && td <= Math.min(t1, T_RAM - 0.1) && t >= td) cb(td, off === 0 ? 'L' : 'R'); } } }
function runFx(t, a, b) { // sparks + splashes at Kirito's touchdowns
  return t2 => footStrikes(t2, a, b, (td, s) => { const J = rig('K', story(td + 0.01)), p = J['an' + s], [x, y, z] = prj(p); if (z < 1) sparks2d(x, y + 8, t2 - td, Math.floor(td * 100), 16); }); }
function runEmit(a, b) { footStrikes(b, a, b, (td, s) => { const J = rig('K', story(td + 0.01)), p = J['an' + s].clone(); EMIT.push({ at: () => p, t0: td, t1: td + 0.05, n: 4, life: 0.5, rise: 0.3, spread: 0.25, size: 0.35, grow: 1.5, op: 0.35, col: '#e0d0d0', seed: Math.floor(td * 77) }); }); }
SHOT.s005 = (t, tl) => { kUse('s005'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam; runEmit(8.6, t);
  const J = kJ(t), y = J.hip.y; const cy = y - 1.9 + 0.2 * tl;
  return { cam: [V3(-3.3, cy, townZ(cy) + 0.45), V3(-0.8, y + 9, townZ(y + 9) + 7.5), 17], post: [runFx(t, 8.6, 10.3)] }; };
SHOT.s006 = (t, tl) => { kUse('s006'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam;
  const J = kJ(t), f = facing(J), left = V3(-f.y, f.x, 0); const tgt = J.neck.clone().add(V3(0, 0, 0.05)).addScaledVector(left, 0.05);
  return { cam: [tgt.clone().addScaledVector(left, 0.78).addScaledVector(f, 0.62).add(V3(0, 0, 0.05)), tgt, 34],
    render: t2 => { FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), ...CRACK_MESH, TOFFEE], () => FX.speedBG(t2, { dir: 0.04, dark: 0.5 })); },
    over: [t2 => { const J2 = kJ(t2), [x, y] = prj(J2.hc), [x2, y2] = prj(J2.hip); FX.windLines(t2, [Math.min(x, x2) - 250, y - 160, 420, y2 - y + 300], { n: 16 });
      const r = rng(Math.floor(t2 * 30)); g.save(); g.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 5; i++) { const a = r() * 6.28, d = 40 + r() * 60; g.globalAlpha = 0.5 + r() * 0.5; g.fillRect(x + Math.cos(a) * d * 1.4, y + Math.sin(a) * d - 20, 3, 3); } g.restore(); }] }; };
const RAMFX = { swoosh: { t0: T_RAM - 0.1, t1: T_RAM, life: 0.45, w: 60, path: s => rig('K', T_RAM - 0.1 + 0.1 * s).shL.clone() } };
SHOT.s007 = (t, tl) => { kUse('s007'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam;
  const c = RAM.contact;
  if (t > T_RAM) { EMIT.push({ at: () => c.clone().add(V3(0, 0, 0.1)), t0: T_RAM, t1: T_RAM + 0.25, n: 26, life: 1.6, rise: 1.4, spread: 1.2, size: 0.9, grow: 2.5, op: 0.5, col: '#f0e4e0', drift: V3(1.2, -0.6, 0), seed: 3 });
    EMIT.push({ at: () => c.clone().add(V3(0, 0, -1.0)), t0: T_RAM, t1: 12.6, n: 10, life: 1.2, rise: 1.6, spread: 0.6, size: 0.6, grow: 2, op: 0.3, col: '#ffc8b0', seed: 9 }); }
  ripples(t, V3(c.x, c.y - 0.3, 0), T_RAM + 0.02, 5);
  const camP = V3(0.9, c.y - 3.4, townZ(c.y - 3.4) + 0.55);
  return { cam: [camP, V3(c.x - 0.1, c.y - 0.3, townZ(c.y) + 1.35), 24], shake: t > T_RAM && t < T_RAM + 0.3 ? 0.06 * (1 - (t - T_RAM) / 0.3) : 0,
    post: [runFx(t, 10.6, T_RAM), t2 => FX.swoosh(t2, RAMFX.swoosh), t2 => FX.impactFrame(t2, { t0: T_RAM, at: c, color: '#ffffff', sparkColor: '#ffd8a0' }), t2 => chips(t2, c, T_RAM)],
    over: [t2 => FX.odometer(t2, { t0: T_RAM + 0.12, dur: 0.95, value: 540, suffix: ' kg', at: (() => { const [x, y] = prj(kJ(t2).hc); return [x - 480, y - 210]; })(), size: 104, hold: 0.55 })] }; };
function chips(t, c, t0) { const k = t - t0; if (k < 0.03 || k > 1.4) return; const [x, y] = prj(c), r = rng(5); g.save(); g.fillStyle = '#1a1210'; g.strokeStyle = '#ff7a2a'; g.lineWidth = 2;
  for (let i = 0; i < 18; i++) { const an = -Math.PI * (0.1 + 0.8 * r()) + (r() < 0.5 ? 0 : 0), sp = 500 + r() * 900, px = x + Math.cos(an) * sp * k * (r() < 0.5 ? -1 : 1), py = y + Math.sin(an) * sp * k + 1200 * k * k, s = 8 + r() * 16;
    g.save(); g.translate(px, py); g.rotate(k * (r() * 20 - 10)); g.beginPath(); g.moveTo(-s, -s * 0.4); g.lineTo(s * 0.6, -s * 0.8); g.lineTo(s, s * 0.5); g.lineTo(-s * 0.3, s * 0.7); g.closePath(); g.fill(); g.stroke(); g.restore(); } g.restore(); }
// ---------------------------------------------------------------- s008: the giant's next step carries him on the shin
KDEF.s008 = { home: KDEF.s005.home, ground: false, abs: true, pose: t => { const h = ramPose(12.6), k = ss((t - 12.75) / 0.6);
  return add(h, { air: 0.9 * k, LFa: [0.1, 0.12, -0.74], RFa: [-0.12, -0.12, -0.72], lean: h.lean + 0.05 * k, hp: h.hp + 0.2 * k * Math.sin((t - 12.6) * 3) }); } };
function rideXF(t) { if (!RIDE0) return null; const F = shinFrame(t); const dq = F.q.clone().multiply(RIDE0.q.clone().invert()); return { pivot: RIDE0.a, q: dq, off: F.a.clone().sub(RIDE0.a) }; }
SHOT.s008 = (t, tl) => { kUse('s008'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gStep; KXF = rideXF;
  const gy = 37 - 6, gz = townZ(gy);
  return { cam: [V3(2.6, 11.5, townZ(11.5) + 0.5), V3(-1.6, 31, gz + 7.5), 16] }; };
// ---------------------------------------------------------------- s009a-d: heat climbs the steel arm, the arm sags like toffee
KDEF.s009a = KDEF.s008;
SHOT.s009a = (t, tl) => { kUse('s009a'); GIANT_ON = true; GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gStep; KXF = rideXF;
  const J = kJ(t), a = J.shL.clone(), b = J.wrL.clone(), u = EASE.io(tl / 0.72), p = a.clone().lerp(b, 0.1 + 0.8 * u), out = ap(J.Mc, 0.2, 1, 0.3).normalize();
  HEATU.uO.value.copy(a); HEATU.uR.value = 0.08 + 0.8 * u; HEATU.uK.value = 0.12;
  EMIT.push({ at: () => p.clone(), t0: 14.49, t1: 15.21, n: 10, life: 0.5, rise: 0.25, spread: 0.12, size: 0.07, grow: 3, op: 0.6, col: '#f4e8e4', seed: 31 });
  return { cam: [p.clone().addScaledVector(out, 0.42), p.clone().addScaledVector(b.clone().sub(a).normalize(), 0.08), 34], heat: 1 }; };
KDEF.s009b = { home: [KDROP, KDYAW], ground: true, pose: tl => add(KNEEL, { LH: [0.3 + 0.02 * tl, 0.22, 1.15 + 0.03 * tl] }) };
const GH1 = GH0.clone().add(V3(0, -0.3 * GS, 0));   // the giant after the step (hips moved 5 m downhill)
const gAfter = t => PK(gStand, { RF: [G_FRONT + 0.48 - 0.3, -G_SW], LF: [G_FRONT - 0.3, G_SW], hx: 0.02, lean: 0.17 });
SHOT.s009b = (t, tl) => { kUse('s009b'); GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter;
  const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = lerp(0.25, 0.85, ss(tl / 0.7));
  EMIT.push({ at: () => J.elL.clone().lerp(J.wrL, 0.5), t0: 15.21, t1: 16.0, n: 22, life: 0.9, rise: 1.0, spread: 0.08, size: 0.12, grow: 3, op: 0.55, col: '#f0e0dc', seed: 33 });
  const f = facing(J), right = V3(f.y, -f.x, 0), tg = J.elL.clone().lerp(J.hc, 0.45);
  return { cam: [tg.clone().addScaledVector(f, 0.95).addScaledVector(right, -0.35).add(V3(0, 0, -0.05)), tg, 40], heat: 1 }; };
KDEF.s009c = { home: [KDROP, KDYAW], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.32, 0.22, 1.18] })], [0.32, add(DROOP, { hz: 0.8 }), 'out'], [0.9, DROOP]], tl) };
SHOT.s009c = (t, tl) => { kUse('s009c'); GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter; TOFF = t2 => ss((t2 - 16.22) / 0.55);
  const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.85;
  EMIT.push({ at: () => (J._wr0 || J.wrL).clone().lerp(J.elL, 0.4), t0: 15.99, t1: 16.9, n: 20, life: 0.9, rise: 1.0, spread: 0.1, size: 0.14, grow: 3, op: 0.5, col: '#f0e0dc', seed: 35 });
  // the drip: a bright bead falls from the fingertips at 16.62, sizzles on the asphalt
  const d0 = 16.62, kd = t - d0; if (kd > 0) { const J0 = kJ(d0), p0 = KC.o.f1bL.position.clone(); const z = Math.max(GZ(p0.x, p0.y) + 0.01, p0.z - 4.9 * kd * kd); DIA.visible = false;
    BEAD.visible = kd < 0.8; BEAD.position.set(p0.x, p0.y, z); BEAD.scale.set(1, 1, z > GZ(p0.x, p0.y) + 0.02 ? 1.4 : 0.35); if (z <= GZ(p0.x, p0.y) + 0.02) EMIT.push({ at: () => BEAD.position.clone(), t0: d0 + 0.3, t1: d0 + 0.5, n: 6, life: 0.6, rise: 0.4, spread: 0.06, size: 0.08, grow: 3, op: 0.6, seed: 37 }); void J0; }
  const f = facing(J), left = V3(-f.y, f.x, 0), tg = J.hip.clone().add(V3(0, 0, 0.32)).addScaledVector(f, 0.25);
  return { cam: [tg.clone().addScaledVector(left, 2.1).addScaledVector(f, 0.9).add(V3(0, 0, 0.2)), tg, 30], heat: 1, toffee: 1 }; };
const BEAD = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), flatM('#ffd060', 2.2)); BEAD.visible = false; scene.add(BEAD);
KDEF.s009d = { home: [KDROP, KDYAW], ground: true, pose: tl => add(DROOP, { hp: 0.2 + 0.02 * tl }) };
SHOT.s009d = (t, tl) => { kUse('s009d'); TOFF = () => 1; const J = kJ(t); HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.85;
  const f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hc.clone().add(V3(0, 0, -0.04));
  return { cam: [tg.clone().addScaledVector(f, 1.15 - 0.12 * tl).addScaledVector(right, 0.3).add(V3(0, 0, -0.18)), tg.clone().add(V3(0, 0, -0.08)), 45], heat: 1, toffee: 1,
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), TOFFEE, ...HEATS.map(h => h[1]), HEATT], () => FX.bokehBG(t2, { blur: 20, dark: 0.7 })),
    over: [t2 => { const k = t2 - 17.12; if (k < 0 || k > 0.3) return; const [x, y] = prj(kJ(t2).hc.clone().add(V3(0, 0, 0.17))); g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.globalAlpha = 1 - k / 0.3;
      for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 6); g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); g.lineTo(x + Math.cos(a) * (14 + 70 * k), y + Math.sin(a) * (14 + 70 * k) + 200 * k * k); g.stroke(); } g.restore(); }] }; };
// ---------------------------------------------------------------- s010-s011: thermal (the film's single use)
const KHOT = new Set(['uaL', 'faL', 'cuffL', 'glL', 'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL'].map(k => KC.o[k]));
const KALL = new Set(KPARTS), GALL = new Set(GIANT.all);
function heatOf(m) { if (KHOT.has(m) || m === TOFFEE) return m === KC.o.uaL ? 0.5 : 0.66; if (KALL.has(m) || m.parent && KALL.has(m.parent)) return 0.17; if (GALL.has(m)) return 1; if (m === HAMMER || HAMMER.children.includes(m)) return 0.2;
  if (m.material && m.material.isMeshBasicMaterial && m.material.color && m.material.color.r > 0.8 && m.material.color.g < 0.7) return 0.9; return 0.07; }
function thermalRender(spot) { return t2 => { for (const s of STEAM) s.visible = false; if (TOWN_LIVE.rain) TOWN_LIVE.rain.visible = false; FX.thermal(heatOf, { spot, max: 1200, min: 0, seed: t2 }); if (TOWN_LIVE.rain) TOWN_LIVE.rain.visible = true; }; }
KDEF.s010 = { home: [KDROP, KDYAW], ground: true, pose: tl => add(DROOP, { hp: 0.18, hyw: 0.12 }) };
SHOT.s010 = (t, tl) => { kUse('s010'); TOFF = () => 1; GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter;
  const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hip.clone().add(V3(0, 0, 0.35)), arm = J.elL.clone().lerp(J.wrL, 0.6);
  return { cam: [tg.clone().addScaledVector(f, 3.0).addScaledVector(right, -1.4).add(V3(0, 0, 0.1)), tg.clone().add(V3(0, 0, 0.2)), 30], toffee: 1, noRain: true, noGrade: true,
    render: thermalRender(arm),
    over: [t2 => FX.odometer(t2, { t0: 17.8, dur: 1.0, value: 600, suffix: '°C', sep: ',', at: (() => { const [x, y] = prj(arm); return [x + 120, y - 60]; })(), size: 100, hold: 2.25 })] }; };
KDEF.s011 = KDEF.s010;
SHOT.s011 = (t, tl) => { kUse('s011'); TOFF = () => 1; GIANT_ON = true; GIANT.home = [GH1, -Math.PI / 2]; GIANT.keys = gAfter;
  const J = kJ(t), GJ = CK.rigC(GIANT, t), u = EASE.io(clamp((tl - 0.1) / 1.4, 0, 1));
  const tg = J.hip.clone().add(V3(0, 0, 0.5)).lerp(GJ.neck.clone().add(V3(0, 0, -2)), u);
  return { cam: [V3(-3.2, 1.5, townZ(1.5) + 1.0), tg, 26 - 9 * u], toffee: 1, noRain: true, noGrade: true, render: thermalRender(J.wrL),
    over: [t2 => FX.odometer(t2, { t0: 21.62, dur: 1.1, value: 1200, from: 600, suffix: '°C', sep: ',', at: (() => { const [x, y] = prj(CK.rigC(GIANT, t2).neck); return [Math.min(x + 260, W - 640), Math.max(140, y)]; })(), size: 110, hold: 0.95 })] }; };
// ---------------------------------------------------------------- s012: the foot comes down, he rolls clear; the hand dives into the pocket; touch count: diamond
const KROLL = V3(-3.55, 19.4, townZ(19.4));
KDEF.s012a = { home: [KDROP, KDYAW], ground: true, pose: tl => { const k = ss((tl - 0.03) / 0.3); return add(DROOP, { hz: lerp(0.83, 0.5, k), lean: lerp(0.06, 0.4, k), air: 0.85 * k, LFa: [0.2, 0.12, -0.42], RFa: [0.15, -0.12, -0.4], hp: 0.1, RH: [0.25, -0.2, 0.9] }); } };
function rollXF(t) { const k = ss((t - 23.74) / 0.36), J0 = rig0('K', 23.72); const ax = V3(Math.cos(KDYAW), Math.sin(KDYAW), 0); const q = new THREE.Quaternion().setFromAxisAngle(ax, -2.6 * k);
  const piv = J0.hip.clone(); return { pivot: piv, q, off: KROLL.clone().sub(KDROP).setZ(0).multiplyScalar(k).add(V3(0, 0, -0.32 * Math.sin(Math.PI * k))) }; }
const gSlam = t => keyed0([[23.6, PK(gStand, { LF: [-0.3, -0.06], RF: [0, -G_SW], hx: -0.15, lean: 0.2 })], [23.92, PK(gStand, { LF: [0.6, -0.06], RF: [0, -G_SW], hx: 0.3, lean: 0.24, stepH: 0.06 }), 'in'], [30, PK(gStand, { LF: [0.6, -0.06], RF: [0, -G_SW], hx: 0.3, lean: 0.2 })]], t);
const GH12 = V3(-1.0, 19.7 + 0.6 * GS, townZ(19.7 + 0.3 * GS) - 0.4);
SHOT.s012a = (t, tl) => { kUse('s012a'); TOFF = () => 1; KGROUND = null; KXF = rollXF; GIANT_ON = true; GIANT.home = [GH12, -Math.PI / 2]; GIANT.keys = gSlam;
  const fp = V3(-2.0, 19.7, townZ(19.7)); if (t > 23.92) { EMIT.push({ at: () => fp.clone().add(V3(0, 0, 0.3)), t0: 23.92, t1: 24.1, n: 30, life: 1.4, rise: 2.4, spread: 2.2, size: 1.0, grow: 2, op: 0.45, col: '#f0dcd8', seed: 41 }); }
  ripples(t, fp, 23.93, 7);
  return { cam: [V3(-5.6, 13.0, townZ(13) + 0.35), V3(-2.6, 20.2, townZ(20) + 1.6), 20], toffee: 1, heat: 0.6, shake: t > 23.92 && t < 24.15 ? 0.08 : 0 }; };
KDEF.s012b = { home: [KROLL, KDYAW + 0.6], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.35, 0.3, 0.9], cL: 0.2, wfL: 0.6, hp: 0.25 })], [0.28, add(KNEEL, { LH: [0.13, 0.04, 0.86], cL: 0.5, wfL: 0.2, hp: 0.3, lean: 0.2 }), 'out']], tl) };
SHOT.s012b = (t, tl) => { kUse('s012b'); TOFF = t2 => 0.75; const J = kJ(t), f = facing(J), left = V3(-f.y, f.x, 0), tg = J.hip.clone().add(ap(J.Mc, 0.14, 0.02, 0.12));
  HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = 0.7;
  return { cam: [tg.clone().addScaledVector(f, 0.5).addScaledVector(left, 0.32).add(V3(0, 0, 0.12)), tg.clone().addScaledVector(left, 0.08), 28], toffee: 1, heat: 0.8,
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), TOFFEE, ...HEATS.map(h => h[1]), HEATT], () => FX.speedBG(t2, { dir: -0.6, dark: 0.45 })) }; };
const TC2 = { t0: 24.5, ticks: [0.12, 0.27, 0.44], pace: 'snap', color: 'purple', tint: '#f0fbff', r: 140 };
KDEF.s012c = { home: [KROLL, KDYAW + 0.6], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.2, 0.08, 0.95], cL: 0.5, wfL: 0.4, hp: 0.3, lean: 0.2 })], [0.25, add(KNEEL, { LH: [0.34, 0.12, 1.12], cL: 0.55, prL: -1.2, wfL: 0.2, hp: 0.32, lean: 0.18 }), 'out'],
  [0.49, add(KNEEL, { LH: [0.34, 0.12, 1.14], cL: 0.8, prL: -1.2, wfL: 0, hp: 0.32, lean: 0.18 })], [0.56, add(KNEEL, { LH: [0.36, 0.14, 1.2], cL: 0.95, prL: -1.0, wfL: 0, hp: 0.25, lean: 0.14 }), 'snap']], tl) };
SHOT.s012c = (t, tl) => { kUse('s012c'); TOFF = t2 => t2 < 24.93 ? 0.6 : 0.6 * (1 - ss((t2 - 24.93) / 0.07)); const J = kJ(t);
  HEATU.uO.value.copy(J.shL); HEATU.uR.value = 2; HEATU.uK.value = t < 24.94 ? 0.6 : 0.6 * (1 - ss((t - 24.94) / 0.12));
  const pal = () => { const o = KC.o.glL; return o.position.clone().addScaledVector(V3(0, 0, -1).applyQuaternion(o.quaternion), 0.035).addScaledVector(V3(1, 0, 0).applyQuaternion(o.quaternion), 0.02); };
  const f = facing(J), left = V3(-f.y, f.x, 0); const tg = J.wrL.clone().lerp(J.hc, 0.2);
  return { cam: [tg.clone().addScaledVector(f, 0.85).addScaledVector(left, 0.55).add(V3(0, 0, 0.05)), tg, 36], toffee: 1, heat: t < 25.1 ? 1 : 0, dia: pal,
    post: [t2 => { FX.touchCount(t2, Object.assign({ at: pal() }, TC2)); burst(t2, pal(), 24.94); }] }; };
function burst(t, p, t0) { const k = t - t0; if (k < 0 || k > 0.6) return; const [x, y] = prj(p), r = rng(17); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) { const a = r() * 6.283, d = 60 + 520 * EASE.out(k / 0.6) * (0.5 + r()), s = (18 + r() * 30) * (1 - k / 0.6); FX.star4(g, x + Math.cos(a) * d, y + Math.sin(a) * d, s, `hsl(${Math.floor(r() * 360)},100%,80%)`); }
  g.restore(); }
// ---------------------------------------------------------------- s013-s014: he rises, a clear blazing figure; snap zoom on the faceted face
KDEF.s013 = { home: [KROLL, KDYAW - 0.25], ground: true, pose: tl => keyed0([[0, add(KNEEL, { LH: [0.3, 0.2, 1.1], cL: 0.95 })], [0.2, add(KNEEL, { LH: [0.3, 0.2, 1.1], cL: 0.95 })], [0.75, KA({ hz: 0.82, lean: 0.06, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.12, 0.3, 0.9], cL: 1, cR: 1, hp: -0.04 }), 'io']], tl) };
SHOT.s013 = (t, tl) => { kUse('s013'); const J = kJ(t); flecks(t, J.hip, 4.5, 1); const u = EASE.io(tl / 0.89), f = facing(J), right = V3(f.y, -f.x, 0);
  const base = KROLL.clone(); return { cam: [base.clone().addScaledVector(f, 3.4 - 0.4 * u).addScaledVector(right, 1.3).add(V3(0, 0, 0.3 + 2.4 * u)), base.clone().add(V3(0, 0, 0.9)), 24] }; };
KDEF.s014 = { home: [KROLL, KDYAW - 0.25], ground: true, pose: tl => KA({ hz: 0.82, lean: 0.06, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.12, 0.3, 0.9], cL: 1, cR: 1, hp: -0.06 }) };
SHOT.s014 = (t, tl) => { kUse('s014'); const J = kJ(t); flecks(t, J.hip, 4.5, 1); const f = facing(J), z = EASE.snap(clamp(tl / 0.1, 0, 1));
  return { cam: [J.hc.clone().addScaledVector(f, 2.6 - 1.85 * z).add(V3(0, 0, -0.04)), J.hc.clone(), 30 + 22 * z],
    over: [t2 => { const [x, y] = prj(kJ(t2).hc), r = rng(3); g.save(); g.fillStyle = 'rgba(230,245,255,0.9)'; for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 80 + r() * 140, yy = y + Math.sin(a) * d + ((t2 * 120 + r() * 200) % 200); g.beginPath(); g.ellipse(x + Math.cos(a) * d, yy, 4, 7, 0, 0, 7); g.fill(); } g.restore(); }] }; };
// ---------------------------------------------------------------- s015: the fist (speed insert), top-down impact, cracks race across the chest
const KHIT = V3(-2.7, 16.6, townZ(16.6)), T_FIST = 27.13;
const GUARD = KA({ hz: 0.76, lean: 0.12, hp: -0.25, LF: [0.18, 0.17], RF: [-0.2, -0.15], LH: [0.28, -0.02, 1.36], RH: [0.26, 0.04, 1.3], cL: 1, cR: 1, poleL: [-0.5, 0.8, -0.2], poleR: [-0.5, -0.8, -0.2] });
const HITK = KA({ hz: 0.6, lean: -0.25, hp: -0.35, LF: [0.18, 0.2], RF: [-0.3, -0.16], LH: [0.05, 0.4, 1.1], RH: [0.05, -0.4, 1.05], cL: 0.6, cR: 0.6, poleL: [-0.5, 0.8, -0.2], poleR: [-0.5, -0.8, -0.2] });
const KFIST = t => keyed0([[26.6, GUARD], [T_FIST - 0.04, GUARD], [T_FIST, add(GUARD, { hz: 0.66, lean: -0.1 }), 'snap'], [T_FIST + 0.05, HITK, 'out'], [27.8, add(HITK, { hz: 0.58 })], [28.71, add(HITK, { hz: 0.62, lean: -0.15, hp: -0.15 }), 'io']], t);
KDEF.s015a = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, abs: true, pose: KFIST };
KDEF.s015b = KDEF.s015a; KDEF.s015c = KDEF.s015a;
const GH15 = V3(-1.2, KHIT.y + 9.5, townZ(KHIT.y + 9.5) - 0.4);
const gPunch0 = PK(gStand, { LF: [0.15, G_SW], RF: [-0.2, -G_SW], hz: 0.5, lean: 0.55, hp: 0.4, RH: [-0.25, -0.5, 1.4], RHc: CURL.fist, LH: [0.3, 0.45, 0.55] });
const gPunch1 = PK(gStand, { LF: [0.15, G_SW], RF: [-0.2, -G_SW], hz: 0.42, lean: 0.9, hp: 0.6, RH: [0.55, -0.12, 0.05], RHc: CURL.fist, LH: [0.3, 0.45, 0.35] });
const gPunch = t => keyed0([[26.3, gPunch0], [T_FIST - 0.07, gPunch0], [T_FIST, gPunch1, 'snap'], [27.8, gPunch1], [28.7, PK(gPunch1, { RH: [0.4, -0.3, 0.7], lean: 0.7, hz: 0.48 }), 'io']], t);
function fistOnChest(t) { if (t < T_FIST - 0.07) return; const J = kJ(Math.min(t, 27.8)), tgt = J.hip.clone().add(ap(J.Mc, 0.14, 0, 0.32)).add(V3(0, 1.9, 1.2)); const w = t < T_FIST ? ss((t - T_FIST + 0.07) / 0.07) : t < 27.8 ? 1 : 1 - ss((t - 27.8) / 0.5); fitGiant('R', t, tgt, w); }
const G_FIST = { R: GIANT.lumps.find(L => L.bn === 'fistR'), L: GIANT.lumps.find(L => L.bn === 'fistL') };
function fitGiant(sn, t, target, w = 1) { GIANT.hoffV = GIANT.hoffV || {}; const acc = V3(); for (let i = 0; i < 3; i++) { GIANT.hoffV[sn] = acc.clone(); GIANT._c.clear(); CK.poseGiant(GIANT, t); acc.add(target.clone().sub(G_FIST[sn].m.position)); } GIANT.hoffV[sn] = acc.multiplyScalar(w); GIANT._c.clear(); }
SHOT.s015a = (t, tl) => { kUse('s015a'); GIANT_ON = true; GIANT.home = [GH15, -Math.PI / 2]; GIANT.keys = gPunch; GIANT.hoffV = {};
  const GJ = CK.rigC(GIANT, t), fist = GJ.wrR.clone(), d = GJ.wrR.clone().sub(GJ.elR).normalize(), side = V3(-d.y, d.x, 0).normalize();
  return { cam: [fist.clone().addScaledVector(side, 9).add(V3(0, 0, 1.5)).addScaledVector(d, -2), fist.clone().addScaledVector(d, 2), 26], k: false,
    render: t2 => FX.split(GIANT.lumps.filter(L => /R/.test(L.bn) && /fa|fist|fing/.test(L.bn)).map(L => L.m), () => FX.speedBG(t2, { dir: -0.9, dark: 0.5 })) }; };
SHOT.s015b = (t, tl) => { kUse('s015b'); GIANT_ON = true; GIANT.home = [GH15, -Math.PI / 2]; GIANT.keys = gPunch; GIANT.hoffV = {}; fistOnChest(t);
  const c = KHIT.clone().add(V3(0, 0, 0.1)); if (t > T_FIST) { CRATER.visible = true; CRATER.position.set(c.x, c.y, GZ(c.x, c.y) + 0.015); CRATER.rotation.x = Math.atan(TOWN_SLOPE); CRATER.scale.setScalar(1);
    EMIT.push({ at: () => c.clone(), t0: T_FIST, t1: T_FIST + 0.2, n: 26, life: 1.3, rise: 1.5, spread: 3.0, size: 0.8, grow: 2, op: 0.45, col: '#f0e0dc', seed: 51 }); }
  ripples(t, c, T_FIST + 0.01, 9);
  const J = kJ(t), cp = J.hip.clone();
  return { cam: [cp.clone().add(V3(3.2, -4.2, 10.5)), cp.clone().add(V3(0.1, 0.3, 0.5)), 28], shake: t > T_FIST && t < T_FIST + 0.3 ? 0.25 * (1 - (t - T_FIST) / 0.3) : 0,
    post: [t2 => FX.swoosh(t2, { t0: T_FIST - 0.07, t1: T_FIST, life: 0.45, w: 120, path: s => { GIANT._c.clear(); return CK.rigC(GIANT, T_FIST - 0.07 + 0.07 * s).wrR.clone(); } }), t2 => FX.impactFrame(t2, { t0: T_FIST, at: c, flat: 1, shake: 30 }),
      t2 => shockRing(t2, c, T_FIST)] }; };
function shockRing(t, c, t0) { const k = (t - t0) / 0.5; if (k < 0 || k > 1) return; const [x, y] = prj(c); g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#d8ecff'; g.lineWidth = 30 * (1 - k) + 2; g.beginPath(); g.ellipse(x, y, 80 + 900 * EASE.out(k), 80 + 900 * EASE.out(k), 0, 0, 7); g.stroke();
  const r = rng(9); g.fillStyle = 'rgba(220,235,255,0.8)'; for (let i = 0; i < 60; i++) { const a = r() * 6.283, d = 100 + 950 * EASE.out(k) * (0.6 + 0.4 * r()); g.beginPath(); g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, 6, 3, a, 0, 7); g.fill(); } g.restore(); }
SHOT.s015c = (t, tl) => { kUse('s015c'); const J = kJ(t), cr = clamp((t - 27.85) / 0.75, 0, 1);
  EMIT.push({ at: () => J.hip.clone().add(ap(J.Mc, 0.15, 0, 0.38)), t0: 27.95, t1: 28.71, n: 12, life: 1.1, rise: 0.6, spread: 0.08, size: 0.08, grow: 4, op: 0.4, col: '#9a9aa4', seed: 55 });
  const f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hip.clone().add(ap(J.Mc, 0.1, 0, 0.32));
  return { cam: [tg.clone().addScaledVector(f, 0.78 - 0.06 * tl).addScaledVector(right, 0.22).add(V3(0, 0, 0.05)), tg, 38], crack: EASE.out(cr) }; };
// ---------------------------------------------------------------- s016-s018: Bram's ghost taps the same crack; the crack catches fire; flames over the body
KDEF.s016 = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, pose: tl => add(HITK, { hz: 0.7, lean: -0.05, hp: 0.15, LH: [0.1, 0.3, 0.95], RH: [0.1, -0.3, 0.95] }) };
KDEF.s017 = KDEF.s016; KDEF.s018 = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, pose: tl => { const fl = tl > 0.25 ? Math.sin((tl - 0.25) * 2 * Math.PI * 3.2) : 0;
  return KA({ hz: 0.8, lean: 0.02, hp: 0.12, hyw: 0.35, LF: [0.12, 0.15], RF: [-0.12, -0.14], LH: [0.32, 0.36 + 0.06 * fl, 1.15 + 0.22 * fl], cL: 0.3, wfL: 0.4 * fl, RH: [0.15, -0.28, 0.85], idle: 0.5 }); } };
const BRAMP = P0({ lean: 0.1, hp: 0.05, LH: [0.06, 0.25, 0.74], RHc: CURL.grip, RHa: 0.1 });
function bramKeys(t) { return keyed0(CK.hammerKeys(BRAMP, [29.3], { hit: [0.42, -0.08, 1.02], up: [0.15, -0.24, 1.45] }), t); }
function ghostRender(t) { // normal render without Bram, then Bram alone (screen blend, warm, soft): a memory of chunk 5 over the same crack
  setVis(BRAM, false); gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  const keep = new Set([...BRAM.all, ...BHAM.children, BHAM, ...BRAM.skirts.map(s => s.mesh), BRAM.o.face]); const saved = []; const bg = scene.background, fog = scene.fog;
  for (const c of scene.children) { if (c.isLight) continue; saved.push([c, c.visible]); c.visible = keep.has(c); } setVis(BRAM, true); CK.pose(BRAM, t); BRAM.held.R.visible = true;
  scene.background = hex('#000000'); scene.fog = null; gl.render(scene, cam); scene.background = bg; scene.fog = fog; for (const [c, v] of saved) c.visible = v; setVis(BRAM, false);
  const a = Math.sin(Math.PI * clamp((t - 28.75) / 1.6, 0, 1)) ** 0.7;
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.75 * a; g.filter = 'sepia(1) saturate(2.2) hue-rotate(-12deg) brightness(1.25) blur(1.5px)'; g.drawImage(gl.domElement, 0, 0); g.restore(); }
SHOT.s016 = (t, tl) => { kUse('s016'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = J.hip.clone().add(ap(J.Mc, 0.1, 0, 0.34)), u = EASE.io(tl / 1.74);
  BRAM.home = [J.hip.clone().addScaledVector(f, 0.3).addScaledVector(right, 0.72).setZ(GZ(J.hip.x, J.hip.y)), Math.atan2(-right.y, -right.x) - 0.42]; BRAM.keys = bramKeys;
  EMIT.push({ at: () => J.hip.clone().add(ap(J.Mc, 0.15, 0, 0.38)), t0: 28.7, t1: 30.5, n: 10, life: 1.2, rise: 0.6, spread: 0.08, size: 0.08, grow: 4, op: 0.4, col: '#9a9aa4', seed: 57 });
  return { cam: [tg.clone().addScaledVector(f, 2.1 - 0.7 * u).addScaledVector(right, 0.35).add(V3(0, 0, 0.2)), tg.clone().addScaledVector(right, 0.28).add(V3(0, 0, 0.12)), 30], crack: 1, render: ghostRender,
    post: [t2 => { const k = t2 - 29.3; if (k > 0 && k < 0.35) { const [x, y] = prj(crackWorld(kJ(t2), 0, 0)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - k / 0.35; FX.star4(g, x, y, 60 + 200 * k, '#ffe0b0'); g.restore(); } }] }; };
function crackFlames(J, u, t, step = 1) { const pts = []; CRACKS.forEach((c, i) => { const n = c.pts.length; for (let j = 0; j < n; j += step) { const v = j / (n - 1); if (v > u * (1.2 + c.lv * 0.4)) continue; pts.push([crackWorld(J, i, v).add(ap(J.Mc, 0.012, 0, 0)), 0.045 + 0.02 * Math.sin(i + j), i * 13 + j]); } }); return pts; }
function bodyFlames(J, u, t) { const pts = []; const segs = [['hip', 'neck', 7], ['shL', 'elL', 4], ['elL', 'wrL', 4], ['shR', 'elR', 3], ['elR', 'wrR', 3], ['hjL', 'knL', 3], ['knL', 'anL', 3], ['hjR', 'knR', 3], ['knR', 'anR', 3], ['neck', 'hc', 2]];
  let k = 0; for (const [a, b, n] of segs) for (let i = 0; i < n; i++) { k++; if ((k * 0.37) % 1 > u) continue; const v = (i + 0.5) / n, p = J[a].clone().lerp(J[b], v), r = rng(k * 7); p.add(V3((r() - 0.5) * 0.12, (r() - 0.5) * 0.12, (r() - 0.5) * 0.08)); pts.push([p, 0.13 + 0.08 * r(), k]); }
  return pts; }
SHOT.s017 = (t, tl) => { kUse('s017'); const J = kJ(t), f = facing(J), right = V3(f.y, -f.x, 0), tg = crackWorld(J, 0, 0.3);
  const fu = clamp((t - 30.95) / 1.0, 0, 1), sm = clamp((t - 30.45) / 0.5, 0, 1);
  EMIT.push({ at: () => tg.clone(), t0: 30.45, t1: 32.75, n: 16, life: 1.0, rise: 0.35, spread: 0.06, size: 0.04 + 0.04 * sm, grow: 4, op: 0.35 + 0.2 * sm, col: '#8a8a96', seed: 61 });
  FLAMEL.intensity = 2 * fu; FLAMEL.position.copy(tg).addScaledVector(f, 0.15);
  return { cam: [tg.clone().addScaledVector(f, 0.62).addScaledVector(right, 0.12).add(V3(0, 0, 0.06)), tg, 42], crack: 1, flames: fu > 0 ? crackFlames(J, fu, t) : [] }; };
SHOT.s018 = (t, tl) => { kUse('s018'); const J = kJ(t), f = facing(J), tg = J.hip.clone().add(V3(0, 0, 0.35)), fu = clamp((t - 32.75) / 0.8, 0, 1);
  EMIT.push({ at: () => J.hip.clone().add(V3(0, 0, 0.4)), t0: 32.75, t1: 34.6, n: 22, life: 1.2, rise: 1.2, spread: 0.5, size: 0.4, grow: 2, op: 0.25, col: '#e8e0e8', seed: 63 });
  FLAMEL.intensity = 6; FLAMEL.position.copy(J.hip).addScaledVector(f, 0.4).add(V3(0, 0, 0.5));
  return { cam: [tg.clone().addScaledVector(f, 2.7).add(V3(0, 0, 0.12)), tg, 34], crack: 1, flames: [...crackFlames(J, 1, t, 3), ...bodyFlames(J, fu, t)] }; };
// ---------------------------------------------------------------- s019-s021: burning hands; the pull-out; what he left in the road
KDEF.s019 = { home: [KHIT, Math.PI / 2 + 0.1], ground: true, pose: tl => KA({ hz: 0.82, lean: 0.02, hp: 0.16, LF: [0.1, 0.14], RF: [-0.1, -0.14], LH: [0.4, 0.22, 1.42], RH: [0.4, -0.22, 1.4], cL: 0.25, cR: 0.25, prL: -1.2, prR: -1.2, wfL: -0.3, wfR: -0.3, poleL: [-0.4, 0.9, -0.3], poleR: [-0.4, -0.9, -0.3], idle: 0.6 }) };
SHOT.s019 = (t, tl) => { kUse('s019'); const J = kJ(t), f = facing(J), tg = J.hc.clone().add(V3(0, 0, -0.12));
  FLAMEL.intensity = 7; FLAMEL.position.copy(J.wrL.clone().lerp(J.wrR, 0.5)).addScaledVector(f, 0.05);
  const pts = []; for (const s of ['L', 'R']) for (let i = 0; i < 7; i++) { const r = rng(i + (s === 'L' ? 0 : 9)), p = J['wr' + s].clone().lerp(J['el' + s], -0.2 + 0.25 * r()).add(V3((r() - 0.5) * 0.1, (r() - 0.5) * 0.1, (r() - 0.3) * 0.06)); pts.push([p, 0.09 + 0.05 * r(), i * 3 + (s === 'L' ? 1 : 2)]); }
  return { cam: [tg.clone().addScaledVector(f, 1.05 - 0.08 * tl).add(V3(0, 0, -0.02)), tg, 40], crack: 1, flames: [...pts, ...bodyFlames(J, 0.6, t)],
    render: t2 => FX.split([...KPARTS, HAMMER, ...Object.values(MARKS), ...CRACK_MESH, ...FLAMES], () => FX.bokehBG(t2, { blur: 22, dark: 0.7 })) }; };
const KSTAG = V3(-1.6, 14.6, townZ(14.6));
KDEF.s020 = { home: [KSTAG, -Math.PI / 2 + 0.15], ground: true, pose: tl => { const w = kWalk(tl, { v: 1.2, Tc: 1.1, lift: 0.06 }); return add(w, { lean: 0.15, hp: 0.25, roll: 0.12 * Math.sin(tl * 2.6), LH: [0.2, 0.3, 1.0], cL: 0.3, RH: [0.15, -0.3, 0.95] }); } };
const gFollow = t => { const k = (t - 35.95) / 1.3; return keyed0(CK.walkKeys(35.6, 0, 3, { L: 0.5, T: 1.0, sw: G_SW, base: gStand, lift: 0.06 }), t); };
SHOT.s020 = (t, tl) => { kUse('s020'); GIANT_ON = true; GIANT.home = [V3(-0.6, KSTAG.y + 11, townZ(KSTAG.y + 11) - 0.4), -Math.PI / 2]; GIANT.keys = gFollow;
  const J = kJ(t), u = EASE.io(tl / 1.3), c = J.hip.clone(); return { cam: [c.clone().add(V3(0.4, -5 - 5 * u, 12 + 14 * u)), c.clone().add(V3(0, 4.5 + 2 * u, 0)), 28], flames: bodyFlames(J, 1, t), crack: 1 }; };
const DRIPP = V3(-1.7, 17.4, 0), SPLP = V3(-2.4, 18.5, 0), FOOTP = V3(-1.6, 21.8, 0);
SHOT.s021 = (t, tl) => { const u = EASE.io(tl / 2.16); DRIP.visible = true; DRIP.scale.setScalar(0.55); DRIP.position.set(DRIPP.x, DRIPP.y, GZ(DRIPP.x, DRIPP.y) + 0.005); DRIP.rotation.set(Math.atan(TOWN_SLOPE), 0, 0.7);
  SPLINT.visible = true; SPLINT.position.set(SPLP.x, SPLP.y, GZ(SPLP.x, SPLP.y) + 0.03); SPLINT.rotation.set(0.2, 0.1, 0.5);
  FOOTPRINT.visible = true; FOOTPRINT.position.set(FOOTP.x, FOOTP.y, GZ(FOOTP.x, FOOTP.y) + 0.01); FOOTPRINT.rotation.x = Math.atan(TOWN_SLOPE); FOOTPRINT.scale.set(1.8, 2.6, 1); FOOTPRINT.material.opacity = 0.32 + 0.08 * Math.sin(t * 5);
  const fo = clamp((t - 38.3) / 0.6, 0, 1), sp = SPLINT.position.clone();
  EMIT.push({ at: () => sp.clone(), t0: 37.25, t1: 39.41, n: 12, life: 1.2, rise: 0.5, spread: 0.03, size: 0.04, grow: 4, op: 0.3 + 0.3 * fo, col: '#8a8a96', seed: 71 });
  EMIT.push({ at: () => DRIP.position.clone(), t0: 37.25, t1: 39.41, n: 8, life: 1.0, rise: 0.25, spread: 0.1, size: 0.06, grow: 3, op: 0.25, col: '#e0d8d8', seed: 73 });
  const fl = fo < 1 ? [[sp.clone().add(V3(0, 0, 0.02)), 0.09 * (1 - fo), 3], [sp.clone().add(V3(0.04, 0.02, 0.02)), 0.06 * (1 - fo), 5]] : [];
  const p = DRIPP.clone().lerp(SPLP, u); p.z = GZ(p.x, p.y);
  return { k: false, cam: [p.clone().add(V3(0.75, -0.55, 0.62)), p.clone().add(V3(-0.1, 0.35, 0.0)), 30], flames: fl }; };
// ---------------------------------------------------------------- s022-s023: the bridge: Lilia reaches down, "One, two, three"
let BR = { k: V3(), l: V3() };   // filled at load: Kirito's spot at the foot of the bridge, Lilia on the deck
KDEF.s022 = { home: [V3(), 0], ground: false, pose: tl => keyed0([[0, KA({ hz: 0.95, lean: 0.4, hp: 0.1, LF: [-0.2, 0.15], RF: [-0.3, -0.12], LH: [0.3, 0.4, 1.2], RH: [0.3, -0.4, 1.15], air: 0.8, LFa: [0.1, 0.12, -0.6], RFa: [-0.1, -0.12, -0.55] })], [0.12, KA({ hz: 0.42, lean: 0.55, hp: 0.25, LF: [0.25, 0.16], RF: [-0.25, -0.13], LH: [0.32, 0.3, 0.5], RH: [0.3, -0.3, 0.48] }), 'in'],
  [0.45, KA({ hz: 0.55, lean: 0.1, hp: -0.3, LF: [0.25, 0.15], RF: [-0.25, -0.12], LH: [0.2, 0.25, 0.8], RH: [0.15, -0.3, 0.6] }), 'out'],
  [1.0, KA({ hz: 0.8, lean: -0.05, hp: -0.6, LF: [0.12, 0.14], RF: [-0.12, -0.14], LH: [0.15, 0.12, 2.0], cL: 0.4, RH: [0.1, -0.25, 0.8], poleL: [-0.3, 0.9, -0.2] }), 'io'], [1.4, KA({ hz: 0.8, lean: -0.05, hp: -0.62, LF: [0.12, 0.14], RF: [-0.12, -0.14], LH: [0.15, 0.12, 2.02], cL: 0.55, RH: [0.1, -0.25, 0.8], poleL: [-0.3, 0.9, -0.2] })]], tl) };
KDEF.s023 = { home: [V3(), 0], ground: false, pose: tl => KA({ hz: 0.8, lean: -0.05, hp: -0.62, LF: [0.12, 0.14], RF: [-0.12, -0.14], LH: [0.15, 0.12, 2.02], cL: 0.55, RH: [0.1, -0.25, 0.8], poleL: [-0.3, 0.9, -0.2], idle: 0.4 }) };
const LLEAN = P0({ hz: 0.74, lean: 1.2, hp: 0.45, LF: [-0.08, 0.12], RF: [-0.16, -0.12], LH: [0.42, 0.3, 1.02], RH: [0.2, -0.2, 0.9], poleL: [-0.3, 0.8, -0.3] });
const LREACH = PK(LLEAN, { RH: [0.72, -0.05, 0.42], RHc: CURL.grip, poleR: [-0.4, -0.6, -0.3] });
function lilBridge(t) { return keyed0([[39.41, PK(LLEAN, { RH: [0.25, -0.12, 1.45], RHc: CURL.grip, lean: 0.6, hp: 0.1 })], [39.62, PK(LLEAN, { RH: [0.28, -0.08, 1.48], lean: 0.6, hp: 0.05, hyw: 0.3 })], [39.8, PK(LLEAN, { RH: [0.35, -0.2, 1.2], lean: 0.7 }), 'out'],
  [40.3, LREACH, 'io'], [43.3, PK(LREACH, { hp: 0.4 })]], t); }
SHOT.s022 = (t, tl) => { kUse('s022'); HOME.K = [BR.k.clone(), BR.kyaw]; LIL_ON = true; LIL.home = [BR.l.clone(), BR.lyaw]; LIL.keys = lilBridge; LIL.gl.R.on = t2 => t2 < 39.66 ? 1 : 0;
  LIL.face = [[[0, 'normal, frown, shout'], [39.5, 'normal, frown, grim', 0.1], [39.85, 'normal, frown, shout', 0.08], [40.3, 'normal, frown, dash', 0.2]], [40.1], [[39.5, 0.4, -0.8], [40.0, 0.2, -0.9]]];
  if (t > 40.25) CK.fit(LIL, 'R', t, KC.o.glL.position.clone().lerp(rig('K', t).wrL, 0.35), CK.palmAt(LIL, 'R'), ss((t - 40.25) / 0.3));
  const P2 = BR.k.clone(); KGROUND = () => BR.k.z; PUDDLE.visible = true; PUDDLE.position.set(P2.x - 0.35, P2.y, P2.z + 0.012); PUDDLE.scale.set(0.8, 1.2, 1);
  EMIT.push({ at: () => P2.clone().add(V3(0, 0, 0.2)), t0: 39.41, t1: 39.7, n: 22, life: 1.3, rise: 2.0, spread: 1.0, size: 0.55, grow: 2.2, op: 0.28, col: '#e8dcdc', seed: 81 });
  const fl = t < 39.6 ? bodyFlames(kJ(t), 1 - (t - 39.41) / 0.19, t) : [];
  return { cam: [P2.clone().add(BR.camOff), P2.clone().add(V3(0.2, 0, 1.3)).lerp(BR.l.clone().add(V3(0, 0, 0.9)), 0.45), 21], crack: 1, flames: fl }; };
const TC3 = { t0: 40.75, ticks: [0.08, 0.95, 1.92], color: 'yellow', tint: '#ffe8a0', r: 170 };
SHOT.s023 = (t, tl) => { kUse('s023'); HOME.K = [BR.k.clone(), BR.kyaw]; KGROUND = () => BR.k.z; LIL_ON = true; LIL.home = [BR.l.clone(), BR.lyaw]; LIL.keys = lilBridge; LIL.gl.R.on = 0;
  LIL.face = [[[0, 'normal, frown, dash']], [], []];
  CK.fit(LIL, 'R', t, KC.o.glL.position.clone().lerp(rig('K', t).wrL, 0.35), CK.palmAt(LIL, 'R'), 1);
  const J = kJ(t), hp = KC.o.glL.position.clone().lerp(J.wrL, 0.5);
  return { cam: [hp.clone().add(V3(-0.12, -0.6, 0.06)), hp.clone().add(V3(0, 0, -0.02)), 36], crack: t < 42.7 ? 1 : 0,
    post: [t2 => FX.touchCount(t2, Object.assign({ at: hp }, TC3))] }; };

// ================================================================ the crowd's extras: a child on a man's shoulders, a dog under an arm, a suitcase dragged
const MAN = RUN[2], WOMAN = RUN[5], DRAG = RUN[7];
MAN.keys = (k0 => t => PK(k0(t), { LH: [0.02, 0.17, 1.62], RH: [0.02, -0.17, 1.62], LHc: CURL.grip, RHc: CURL.grip, poleL: [-0.3, 1, 0.2], poleR: [-0.3, -1, 0.2], lean: 0.12, twist: 0 }))(MAN.keys);
WOMAN.keys = (k0 => t => PK(k0(t), { LH: [0.22, 0.05, 1.08], LHc: CURL.hold, poleL: [-0.4, 0.9, -0.4] }))(WOMAN.keys);
DRAG.keys = (k0 => t => PK(k0(t), { RH: [-0.32, -0.24, 0.62], RHc: CURL.grip, lean: 0.18 }))(DRAG.keys);
RIDER.keys = [[0, P0({ hz: 0.5, LH: [0.15, 0.2, 0.95], RH: [0.15, -0.2, 0.95], air: 1, LFa: [0.25, 0.14, -0.22], RFa: [0.25, -0.14, -0.22], LHc: CURL.grip, RHc: CURL.grip })]];
function crowdExtras(t) {
  const on = !!CROWD_ON && MAN.all[0].visible; setVis(RIDER, on); DOG.visible = on && WOMAN.all[0].visible; CASE.visible = on && DRAG.all[0].visible;
  if (on) { const J = CK.rigC(MAN, t), f = ap(J.Mc, 1, 0, 0); RIDER.home = [J.neck.clone().add(V3(0, 0, -0.12)).addScaledVector(f, -0.05), Math.atan2(f.y, f.x)]; RIDER._c.clear(); CK.pose(RIDER, t); }
  if (DOG.visible) { const J = CK.rigC(WOMAN, t); DOG.position.copy(J.hip).add(ap(J.Mc, 0.16, 0.12, 0.36)); DOG.quaternion.setFromRotationMatrix(mul(J.Mc, Rz(0.3))); }
  if (CASE.visible) { const J = CK.rigC(DRAG, t), f = ap(J.Y, 1, 0, 0), w = J.wrR; CASE.position.set(w.x, w.y, 0).addScaledVector(f, -0.55); CASE.position.z = GZ(CASE.position.x, CASE.position.y) + Math.abs(Math.sin(t * 14)) * 0.03;
    CASE.quaternion.setFromRotationMatrix(mul(Rz(Math.atan2(f.y, f.x)), Ry(-0.55))); }
}
// per-shot crowd filter: lanes that do not cross the two of them in s002 / s003
const LANE_OK = { s001: ch => Math.abs(ch.rs.x - 0.7) > 0.9, s002: ch => ch.rs.x > 1.3, s003: ch => ch.rs.x > 1.3 || ch.rs.x < -1.7 };
const crowdHome0 = crowdHome;

// story time (no global warp: holds are authored in the keys; the two sticker freezes are applied in renderFrame)
story = t => t;
// Kirito's keys: one function for the whole chunk, dispatching to the shot's setup (local time unless abs)
KEYS = { K: t => { const s = shotAt(t), d = KDEF[s[2]] || KDEF.s001; return d.pose(t - (d.abs ? 0 : s[0])); } };
function kUse(name) { const d = KDEF[name]; HOME.K = [d.home[0].clone(), d.home[1]]; KGROUND = d.ground ? (x, y) => GZ(x, y) : null; }

// ---------------------------------------------------------------- per-frame
let LIL_ON = false, GIANT_ON = false, CROWD_ON = null;
const FREEZES = [[20.10, 0.6], [31.20, 0.6]];
const twarp = t => { for (const [a, d] of FREEZES) if (t >= a && t < a + d) return a; return t; };
function renderFrame(t0) {
  const t = twarp(t0);
  cache.clear(); for (const c of [LIL, GIANT, RIDER, BRAM, ...RUN]) c._c.clear();
  const [s0, s1, sh] = shotAt(t), tl = t - s0;
  useSet(sh === 's022' || sh === 's023' ? 'river' : 'town');
  kMaterial(t);
  EMIT = []; LIL_ON = GIANT_ON = false; CROWD_ON = null; KGROUND = null; KXF = null; TOFF = () => 0; marksAfter = sh === 's023' && t > 42.75; FLAMEL.intensity = 0;
  FLECKS.visible = false; DIA.visible = DRIP.visible = SPLINT.visible = FOOTPRINT.visible = PUDDLE.visible = CRATER.visible = BEAD.visible = false; for (const m of RINGS) m.visible = false;
  LIL.gl.R.on = 1; LIL.gl.L.on = 1; LIL.hoffV = {}; GIANT.hoffV = {};
  const res = (SHOT[sh] || SHOT._none)(t, tl) || {};
  // Kirito
  const kOn = res.k !== false; setKVis(kOn);
  if (kOn) { const J = rig('K', story(t)); poseChar(KC, t); placeMarks(t); placeHammer(t); applyMaterial(t, J);
    const tf = TOFF(t); if (tf > 0) toffeeArm(J, tf); else TOFFEE.visible = false; KC.o.faL.visible = KC.o.cuffL.visible = !(tf > 0);
    HEATU.uA.value = res.heat || 0; placeHeat((res.heat || 0) > 0); cracksFx((res.crack || 0) > 0, res.crack || 0, J);
    if (res.dia) { DIA.visible = true; DIA.position.copy(res.dia()); DIA.rotation.set(t * 3, 0.4, 0.2); } }
  else { placeHeat(false); cracksFx(false, 0, null); }
  setVis(LIL, LIL_ON); if (LIL_ON) CK.pose(LIL, t);
  setVis(GIANT, GIANT_ON); if (GIANT_ON) CK.poseGiant(GIANT, t);
  for (const c of RUN) { const hm = CROWD_ON && LANE_OK[CROWD_ON](c) ? crowdHome0(c, t, CROWD_ON) : null; setVis(c, !!hm); if (hm) { c.home = hm; c._c.clear(); CK.pose(c, t); } }
  crowdExtras(t);
  steamFx(t); flameFx(t, res.flames || []);
  // camera, set life, render
  if (globalThis.DBGCAM) res.cam = globalThis.DBGCAM(t, res.cam);
  look(...res.cam);
  const shake = res.shake || 0; if (shake > 0) { cam.updateMatrixWorld(); const r2 = V3().setFromMatrixColumn(cam.matrixWorld, 0), u2 = V3().setFromMatrixColumn(cam.matrixWorld, 1); cam.position.addScaledVector(r2, Math.sin(t0 * 97) * shake).addScaledVector(u2, Math.cos(t0 * 83) * shake * 0.7); }
  cam.updateMatrixWorld();
  if (curSet === 'town') { townLive(t); if (t > 8.25) { const lm = TOWN_LIVE.lamps[2]; lm.sp.intensity = 0; lm.bulb.material.color.setScalar(0.22); } } else riverLive(t);
  if (res.render) res.render(t); else { gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); }
  for (const f of res.post || []) f(t0);
  if (!res.noRain) { if (curSet === 'town') townRain2d(Math.floor(t0 * 30) % 53 + 1); else riverRain2d(Math.floor(t0 * 30) % 53 + 1); }
  if (!res.noGrade) { if (curSet === 'town') townGrade(Math.floor(t0 * 30) % 97 + 1); else riverGrade(Math.floor(t0 * 30) % 97 + 1); }
  for (const f of res.over || []) f(t0);
  for (const p of POPS) popText(t0, p);
  FX.sticker(t0, { t0: 20.12, t1: 21.75, big: '≈50 %', cap: 'steel strength at 600 °C', src: 'Source: Eurocode 3, fire design (EN 1993-1-2)' });
  FX.sticker(t0, { t0: 31.22, t1: 32.85, big: '≈900 °C', cap: 'diamond burns in air', src: 'Source: West Texas A&M, Science Questions (700–900 °C)' });
}

// ================================================================ load-time fits
// 1. the index fingertip flat on the lamp post (s004): move the hand target until the tip sits on the post's skin facing Kirito
{ kUse('s004'); const tk = 7.2; const surf = (p) => { const d = V3(p.x - POST.x, p.y - POST.y, 0); const L = d.length() || 1; return V3(POST.x + d.x / L * 0.072, POST.y + d.y / L * 0.072, p.z); };
  for (let it = 0; it < 8; it++) { cache.clear(); poseChar(KC, tk); const o = KC.o, tip = o.f1bL.position.clone().add(V3(0, 0, 1).applyQuaternion(o.f1bL.quaternion).multiplyScalar(0.04));
    const want = surf(V3(tip.x, tip.y, POST.z + 1.22)), dd = want.sub(tip); TOUCH.LH = [TOUCH.LH[0] + (dd.x * Math.cos(KPYAW) + dd.y * Math.sin(KPYAW)), TOUCH.LH[1] + (-dd.x * Math.sin(KPYAW) + dd.y * Math.cos(KPYAW)), TOUCH.LH[2] + dd.z];
    if (it === 7) { CONTACT = surf(tip); console.log('post fit err', dd.length().toFixed(4)); } } }
// 2. the ram: ray from Kirito's lane at shoulder height into the giant's right shin; contact point, his hip x at the hit, the run clock
{ GIANT.home = [GH0, -Math.PI / 2]; GIANT.keys = gKeysRam; poseGiantAt(T_RAM);
  const from = V3(-2.1, 33, townZ(33) + 1.34), hit = shinHit(from, V3(0, 1, TOWN_SLOPE).normalize()) || V3(-2.1, 40, townZ(40) + 1.3);
  RAM.contact = hit.clone(); RAM.x = hit.y - 0.38 - 26.0; console.log('ram contact', hit.x.toFixed(2), hit.y.toFixed(2), hit.z.toFixed(2), 'run x', RAM.x.toFixed(2));
  // the run reaches the hit at T_RAM: hx(t) = v (t - RUN_T0)  ->  RUN_T0 = T_RAM - (RAM.x - 0.1) / v
  RUN_T0 = T_RAM - (RAM.x - 0.1) / RUNO.v; console.log('run clock', RUN_T0.toFixed(3)); }
// 3. the shin ride: Kirito's frame at the hold end, relative to the shin
{ GIANT.keys = gStep; RIDE0 = shinFrame(12.62); }
// 4. the bridge: Kirito at the south foot of the bridge (west side, under the parapet), Lilia on the deck leaning over
{ const ky = -21.3, kx = -4.02; BR.k = V3(kx, ky, 4.23); BR.kyaw = 0.12; BR.l = V3(-3.18, ky + 0.06, RIVER_DECK); BR.lyaw = Math.PI;
  // a stone apron at the foot of the spandrel wall: a flat ledge he lands on, a rain pool on it
  const ap2 = box(2.0, 2.8, 1.4, toon('#8a8478', '#3a3630', { rim: '#ffc8a0', rimAmt: 0.6, mid: '#625c52' }), [kx - 0.55, ky, 4.23 - 0.7], 0.01); RIVER_OBJS.push(ap2); ap2.visible = false;
  BR.camOff = V3(-2.3, 1.35, -0.1); console.log('bridge: kirito ground', BR.k.z.toFixed(2), 'deck', RIVER_DECK, 'drop', (RIVER_DECK + 1.05 - BR.k.z).toFixed(2)); }
CK.qa([[LIL, 0, 6.79], [GIANT, 8.89, 14.49]]);
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
