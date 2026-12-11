// kit_e.js: shared scene kit of chunk session ch-E (absorb_touch c10, c11): engine hooks (function keys, post-rig fixes, rigid body transforms),
// Kirito with marks, hammer, toffee arm and heat glow, Lilia and the lava giant, gait (walk/run with planted feet), effects (steam, flames, flecks, sparks, pop text,
// cracks, ripples, shock ring, chips, Bram ghost), set registry and the generic renderFrame. A chunk scene includes its sets, then //#include scenes/kit_e.js,
// builds + registerSet()s the sets, then defines SH, SHOT, KDEF, POPS, STICKERS, FREEZES and the FRAME hooks. Candidate for the core (docs/requests/ch-e.md).
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
K_BLIND = false; K_BAND = false; CALM = 1;
//#include lib/kmat.js
//#include lib/kmarks.js

// ================================================================ engine hooks (scene-local): function keys, post-rig fixes for Kirito
const keyed0 = keyed;
keyed = (k, t) => typeof k === 'function' ? k(t) : keyed0(k, t);
const rig0 = rig;
let KGROUND = null, KXF = null;   // per shot: ground height under a foot (slope), whole-body rigid transform (carried, rolling)
rig = (who, t) => { const J = rig0(who, t); if (who === 'K' && !J._post) { J._post = 1; postK(J, t); } return J; };
function postK(J, t) {
  const p = J.p; let hz0 = HOME.K[0].z;
  // the body rides the ground under the hip (a run up a slope from a home far away), then each foot finds its own ground
  if (KGROUND) { const dh = KGROUND(J.hip.x, J.hip.y) - hz0; if (Math.abs(dh) > 1e-4) { const o = V3(0, 0, dh); for (const k of PTS) if (J[k]) J[k] = J[k].clone().add(o); hz0 += dh; } }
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
  focus: { lid: 0.34, tilt: 0.45, lidB: 0.1, open: 1, pup: 0.85, lx: 0, ly: 0, by: 0.09, bin: -0.032, bout: 0.014, arch: -0.004, mouth: 'flat' },
  strain: { lid: 0.62, tilt: 0.9, lidB: 0.22, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.088, bin: -0.04, bout: 0.02, arch: -0.006, mouth: 'zigzag' },
  deadpan: { lid: 0.45, tilt: 0, lidB: 0.05, open: 1, pup: 0.9, lx: 0, ly: 0, by: 0.128, bin: 0.008, bout: 0.004, arch: 0.016, mouth: 'flat' },
  alarm: { lid: 0, tilt: 0, lidB: 0, open: 1.15, pup: 0.55, lx: 0, ly: 0, by: 0.13, bin: 0.012, bout: 0.004, arch: 0.016, mouth: 'talkU' },
  dazed: { lid: 0.55, tilt: -0.3, lidB: 0.15, open: 1, pup: 0.8, lx: 0, ly: 0, by: 0.11, bin: 0.016, bout: -0.01, arch: 0.004, mouth: 'down' },
  hurt: { lid: 0.92, tilt: -0.6, lidB: 0.3, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.1, bin: 0.02, bout: -0.02, arch: 0, mouth: 'zigzag' },
});
for (const [k, b] of [['grimA', 'grim'], ['grimE', 'grim'], ['grimU', 'grim']]) EMO[k] = Object.assign({}, EMO[b], { mouth: { grimA: 'talkA', grimE: 'talkE', grimU: 'talkU' }[k] });

// ================================================================ sets: several in one scene, shown one at a time. The scene builds them, then registerSet(name, objs, api)
// api: { variant(v), live(t), rain(seed), grade(seed), def: default variant }
const grabNew = f => { const b = new Set(scene.children); f(); return scene.children.filter(c => !b.has(c)); };
const SETS = {}; let curSet = null, curVar = null;
function registerSet(name, objs, api) { SETS[name] = Object.assign({ objs }, api); for (const o of objs) o.visible = false; }
function useSet(name, v) { const S2 = SETS[name]; v = v || S2.def;
  if (name !== curSet) { for (const k in SETS) for (const o of SETS[k].objs) o.visible = k === name; curSet = name; curVar = null; }
  if (v !== curVar) { S2.variant(v); curVar = v; } }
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
// ---- marks: the shared library lib/kmarks.js (ch-A). useKmarks(st) once in the scene; marks after a revert (shoulder + glass fingers) can be switched on with
// marksAfter. Mark materials on Kirito's own parts (upper arm, two glass fingers) give way to the flood while he is fully another material.
const KMK = { swap: [] };
function useKmarks(st) { const before = {}; for (const k of ['uaL', 'f0aL', 'f0bL', 'f1aL', 'f1bL']) before[k] = { m: KC.o[k].material, mats: Object.assign({}, KC.o[k].userData.mats || {}) };
  kmarks(KC, CK, st); KMK.st = st; KMK.before = before; for (const m of Object.values(MARKS)) m.visible = false; }
function placeMarks(t) {
  const o = KC.o, vis = o.head.visible;
  if (KC.marks) { poseMarks(KC, t); showMarks(KC, vis); for (const m of Object.values(MARKS)) m.visible = false;
    const flooded = KM.name && KM.name !== 'skin' && KM.r >= 2.0, B = KMK.before   /* back to skin is not a flood: the glass fingers must stay (critic: they vanished after 3) */, MT = KC.marks.mats;
    const sh = KMK.st.steelShoulder || marksAfter, gf = KMK.st.glassFingers || marksAfter;
    o.uaL.material = B.uaL.m;   // the sleeve stays on: steel only on the deltoid cap (kmarks shoulder patch), matching c01 (a whole steel upper arm read as a carried plank)
    for (const k of ['f0aL', 'f0bL', 'f1aL', 'f1bL']) o[k].material = gf && !flooded ? MT.GLASS : (o.glL.userData.bare ? B[k].mats.bare : B[k].mats.glove);
    if (gf) { o.nl0L.visible = false; o.nl1L.visible = false; }
    MARKS.steelSh.visible = vis && marksAfter && !KMK.st.steelShoulder; if (MARKS.steelSh.visible) { const J = rig('K', story(t)); MARKS.steelSh.material = MT.STEEL; MARKS.steelSh.position.copy(J.shL).add(ap(J.Mc, -0.005, 0.03, 0.03)); MARKS.steelSh.quaternion.setFromRotationMatrix(J.Mc); }
    return; }
  const J = rig('K', story(t));
  const fa = J.wrL.clone().sub(J.elL).normalize(), side = ap(J.Mc, 0, 1, 0), up = fa.clone().cross(side).normalize();
  const back = V3(0, 0, 1).applyQuaternion(o.glL.quaternion);
  MARKS.freckle.position.copy(J.wrL).addScaledVector(fa, -0.035).addScaledVector(back, 0.05); MARKS.freckle.quaternion.setFromUnitVectors(ZUP, back);
  MARKS.knuckle.position.copy(o.glL.position).addScaledVector(V3(1, 0, 0).applyQuaternion(o.glL.quaternion), 0.04).addScaledVector(back, 0.03); MARKS.knuckle.quaternion.setFromUnitVectors(ZUP, back);
  MARKS.steelSh.position.copy(J.shL).add(ap(J.Mc, -0.005, 0.02, 0.03)); MARKS.steelSh.quaternion.setFromRotationMatrix(J.Mc);
  MARKS.freckle.visible = MARKS.knuckle.visible = vis && !!o.glL.userData.bare; MARKS.bark.visible = false; MARKS.steelSh.visible = vis && marksAfter;
}
// the sky-iron hammer on his belt (right hip)
const HAMMER = CK.hammerProp({ len: 0.36 });
let HAMMER_IN_HAND = false, HAMMER_BY_HEAD = false;   // c11: the bare hand closes around the iron head (touching the wooden handle would make him wood)
function placeHammer(t) { const J = rig('K', story(t)); if (HAMMER_IN_HAND) { const o = KC.o.glL, X = V3(1, 0, 0).applyQuaternion(o.quaternion), Y = V3(0, 1, 0).applyQuaternion(o.quaternion), Z = V3(0, 0, 1).applyQuaternion(o.quaternion);
    HAMMER.position.copy(o.position).addScaledVector(X, 0.035).addScaledVector(Z, -0.02); HAMMER.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); if (HAMMER_BY_HEAD) HAMMER.position.addScaledVector(Y, -0.26); return; } HAMMER.position.copy(J.hip).add(ap(J.Mp, 0.02, -0.17, -0.06)); HAMMER.quaternion.setFromRotationMatrix(mul(J.Mp, Rx(Math.PI / 2 + 0.15), Rz(0.2))); }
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
const HEAT_PARTS = ['glL',   // hands only: the sleeve keeps its colour (user rule); shells inflated 4% so they don't z-fight
  'thL', 'th2L', 'f0aL', 'f0bL', 'f1aL', 'f1bL', 'f2aL', 'f2bL', 'f3aL', 'f3bL'];
const HEATS = HEAT_PARTS.map(k => { const m = new THREE.Mesh(KC.o[k].geometry, HEATM); m.visible = false; m.renderOrder = 5; scene.add(m); return [k, m]; });
const HEATT = new THREE.Mesh(TOFFEE.geometry, HEATM); HEATT.visible = false; HEATT.renderOrder = 5; scene.add(HEATT);
const HEATUR = { uO: { value: V3() }, uR: { value: 0 }, uK: { value: 0 }, uA: { value: 0 } };
const HEATMR = HEATM.clone(); HEATMR.uniforms = HEATUR;
const HEATSR = [...HEAT_PARTS.map(k => k.replace(/L$/, 'R')), 'gcfR'].map(k => { const m = new THREE.Mesh(KC.o[k].geometry, HEATMR); m.visible = false; m.renderOrder = 5; scene.add(m); return [k, m]; });
let KNUCKLE_ONLY = false;   // c11 sets it: heated right glove stays white, glow only at the knuckles (older chunks keep the ember glove)
const EMBERGL = toon('#5a2414', '#1e0804', { rim: '#ff9a50', rimAmt: 0.7 }), GLR_M = {};   /* the heated right glove goes ember-dark under the glow shell: a white glove under it blew out to a white blob with orange fingers */
// gloveHeat (lead rule): the right glove stays white in every shot s018-s034; heat only adds an orange glow at the knuckles (no colour swap, no black or brown glove)
function gloveHeat(on) { if (!on) return; const a = KC.o.f1aR, b = KC.o.f2aR; if (!a || !b) return; HEATUR.uO.value.copy(a.position).lerp(b.position, 0.5); HEATUR.uR.value = 0.055; }
function placeHeatR(on) { const emb = on && !KNUCKLE_ONLY; if (KNUCKLE_ONLY) gloveHeat(on); const cf = KC.o.gcfR; if (cf) { if (!('gcfR' in GLR_M)) GLR_M.gcfR = cf.material; cf.material = emb ? EMBERGL : GLR_M.gcfR; } /* the glove cuff joins hand and wrist: ember + glow like the hand (white, it read as a disc) */ for (const [k, m] of HEATSR) { const o = KC.o[k]; const ud = o.userData.mats; if (ud) { if (!(k in GLR_M)) GLR_M[k] = ud.glove; ud.glove = emb ? EMBERGL : GLR_M[k]; if (!o.userData.bare && KC.o.glR.userData.bare === false) o.material = ud.glove; } m.visible = on && o.visible; if (m.visible) { m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale).multiplyScalar(1.04); } } }
function placeHeat(on) { for (const [k, m] of HEATS) { const o = KC.o[k]; m.visible = on && o.visible; if (m.visible) { m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale).multiplyScalar(1.04); } }
  HEATT.visible = false;   /* the drooping arm is in the sleeve: no heat noise on cloth */ if (HEATT.visible) { HEATT.position.copy(TOFFEE.position); HEATT.quaternion.copy(TOFFEE.quaternion); } }
function setKVis(v) { for (const o of KPARTS) o.visible = v; HAMMER.visible = v; if (v) { setBare(KC, 'L', true); setBare(KC, 'R', false); KC.o.nl0L.material = GLASSM; for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; } if (!v) { for (const m of Object.values(MARKS)) m.visible = false; if (KC.marks) showMarks(KC, false); TOFFEE.visible = false; } }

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
    _stepL: [[0, 0], G2.lzL > 1e-4 ? [1, 1] : [0, 0], 0], _stepR: [[0, 0], G2.lzR > 1e-4 ? [1, 1] : [0, 0], 0],   // marks the swing for the motion QA only (phase 0 = no extra lift)
    LH: [0.04 + (o.armSw ?? 0.26) * G2.arm, 0.2, (o.armZ ?? 0.86) + 0.08 * Math.abs(G2.arm)], RH: [0.04 - (o.armSw ?? 0.26) * G2.arm, -0.2, (o.armZR ?? o.armZ ?? 0.86) + 0.08 * Math.abs(G2.arm)], LHc: CURL.hold, RHc: CURL.hold, poleL: [-0.5, 0.3, -0.6], poleR: [-0.5, -0.3, -0.6] }); }; }

// ================================================================ Kirito poses (core rig schema, units of Kirito)
const KST = P({ cL: 0.45, cR: 0.5, hz: 0.84, lean: 0.04, twist: 0, hp: 0.04, LF: [0.06, 0.13], RF: [-0.05, -0.13], LH: [0.05, 0.27, 0.8], RH: [0.05, -0.27, 0.8], poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1], idle: 1 });
const KA = kw => add(KST, kw);
function kWalk(tl, o) { const G2 = gait(tl, Object.assign({ Tc: 1.05, v: 1.35, duty: 0.62, lift: 0.07, bob: 0.018, sw: 0.11 }, o));
  return KA({ hx: G2.hx, hz: 0.83 + G2.hzOff, LF: G2.LF, RF: G2.RF, _lzL: G2.lzL, _lzR: G2.lzR, twist: -0.08 * G2.arm, lean: 0.06, hp: 0.02, idle: 0.4,
    LH: [0.05 + 0.15 * G2.arm, 0.2, 0.74], RH: [0.05 - 0.15 * G2.arm, -0.2, 0.74], cL: 0.55, cR: 0.55 }); }
function kRun(tl, o) { const G2 = gait(tl, Object.assign({ Tc: 0.6, v: 5.0, duty: 0.34, lift: 0.26, bob: 0.035, sw: 0.1 }, o));
  return KA({ hx: G2.hx, hz: 0.74 + G2.hzOff, LF: G2.LF, RF: G2.RF, _lzL: G2.lzL, _lzR: G2.lzR, twist: -0.22 * G2.arm, lean: 0.36, hp: -0.12, idle: 0, cL: 0.95, cR: 0.95,
    LH: [0.12 + 0.3 * G2.arm, 0.22, 1.0 + 0.12 * Math.max(0, G2.arm)], RH: [0.12 - 0.3 * G2.arm, -0.22, 1.0 + 0.12 * Math.max(0, -G2.arm)], poleL: [-0.6, 0.4, -0.4], poleR: [-0.6, -0.4, -0.4] }); }

// ================================================================ effects: steam, flames, flecks, sparks, pop text, cracks
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.9)'); gg.addColorStop(0.45, 'rgba(255,255,255,.35)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const FLAMET = texCanvas(64, 128, (c, w, h) => { const gg = c.createRadialGradient(32, 92, 2, 32, 80, 60); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.25, 'rgba(190,230,255,.95)'); gg.addColorStop(0.6, 'rgba(70,140,255,.5)'); gg.addColorStop(1, 'rgba(40,60,255,0)');
  c.fillStyle = gg; c.beginPath(); c.moveTo(32, 2); c.bezierCurveTo(58, 50, 62, 96, 32, 124); c.bezierCurveTo(2, 96, 6, 50, 32, 2); c.fill(); });
const STEAM = Array.from({ length: 110 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF, color: hex('#e8dcd8'), transparent: true, depthWrite: false })); m.visible = false; scene.add(m); return m; });
const FLAMES = Array.from({ length: 170 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMET, color: hex('#ffffff'), transparent: true, depthWrite: false, depthTest: false, blending: THREE.NormalBlending })); m.renderOrder = 9;   /* normal blending: additive tongues vanished into glare on the white diamond */ m.visible = false; m.center.set(0.5, 0.08); scene.add(m); return m; });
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
function flameFx(t, pts) { let k = 0; for (const [p, s, seed, col] of pts) { if (k >= FLAMES.length) break; const m = FLAMES[k++], fl = 0.75 + 0.25 * Math.sin(t * 31 + seed * 7) + 0.15 * Math.sin(t * 53 + seed * 3);
    m.position.copy(p); m.scale.set(s * 0.6 * fl, s * (1.1 + 0.4 * Math.sin(t * 23 + seed)), 1); m.material.opacity = 0.85; m.material.color.set(col || '#ffffff'); m.visible = true; }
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
// cracks on the diamond chest: polylines in chest-local space on the ellipsoid front (chest mesh: ellipsoid a .125 b .175 c .27 centred z .25, y squashed)
function chestPt(y, zz, lift = 0.004) { const k = 0.86 + 0.14 * (zz + 0.27) / 0.54, q = 1 - (y / (0.175 * k)) ** 2 - (zz / 0.27) ** 2; const x = 0.125 * Math.sqrt(Math.max(q, 0.02)); return V3(x + lift, y, zz + 0.25); }
const CRACKS = []; { const r = rng(41); const branch = (y, z, a, n, lv) => { const pts = [[y, z]]; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.38; y += Math.cos(a) * 0.02; z += Math.sin(a) * 0.02; if (Math.abs(y) > 0.15 || Math.abs(z) > 0.24 || z < 0.085) break; pts.push([y, z]);
      if (lv < 2 && r() < 0.18) branch(y, z, a + (r() < 0.5 ? 1 : -1) * (0.6 + r() * 0.6), Math.floor(n * 0.5), lv + 1); } CRACKS.push({ pts, lv, d0: CRACKS.length }); };
  /* critic: cracks read as scribbled wire over the eyes -> radiate from a point on the brow-temple, upward and sideways only, shorter, finer ink */
  for (let i = 0; i < 6; i++) branch(-0.1, 0.13, -0.35 + i * 0.6 + r() * 0.15, 5 + Math.floor(r() * 3), 0); const ok = CRACKS.filter(c => c.pts.length >= 3); CRACKS.length = 0; CRACKS.push(...ok); }
const CRACKM = flatM('#35587e', 1.0), CRACKD = toon('#2a4a7a', '#0c1830', { rimAmt: 0 });
const CRACK_MESH = CRACKS.map(c => { const m = M(new THREE.BufferGeometry(), CRACKM, 0.0012, false); m.visible = false; return m; });
// the cracks live on his skin (lead 05:38: face, not the hoodie): crack paths mapped onto the front of the head sphere
const KHR = (() => { const gm = KC.o.head.geometry; if (!gm.boundingSphere) gm.computeBoundingSphere(); return gm.boundingSphere.radius * KC.o.head.scale.x; })();
function headPt(y, z, lift = 0.004) { const yy = y * 0.95 * KHR / 0.2, zz = (z * 0.62 - 0.035) * KHR / 0.2, q = KHR * KHR - yy * yy - zz * zz; return V3(Math.sqrt(Math.max(q, KHR * KHR * 0.05)) + lift, yy, zz); }
function cracksFx(on, grow, J) { if (!on) { for (const m of CRACK_MESH) m.visible = false; return; } const R = J.Mh, o = J.hc.clone();
  CRACKS.forEach((c, i) => { const m = CRACK_MESH[i], n = c.pts.length, kk = clamp(grow * (1 + c.lv * 0.6) * 1.4 - c.lv * 0.35, 0, 1) * (n - 1); if (!on || kk < 0.5) { m.visible = false; return; }
    const pts = []; for (let j = 0; j <= Math.floor(kk); j++) pts.push(headPt(...c.pts[j])); if (pts.length < 2) { m.visible = false; return; }
    const [vs, fs] = tubeGeo(pts, 0.0017 * (c.lv ? 0.7 : 1), 4); setGeo(m, vs, fs); m.position.copy(o); m.quaternion.setFromRotationMatrix(R); m.visible = true; });
}
function crackWorld(J, i, u) { const c = CRACKS[i], n = c.pts.length, j = Math.min(n - 1, Math.floor(u * (n - 1))); return J.hc.clone().add(headPt(...c.pts[j]).applyMatrix4(J.Mh)); }
// props: the diamond (pocket / palm), a steel drip on the road, a burning diamond splinter, a glowing footprint
const DIA = M(new THREE.OctahedronGeometry(0.034, 0), toon('#f4fbff', '#6a9ad0', { rim: '#ffffff', rimAmt: 1, mid: '#b8d8f4' }), 0.002); DIA.scale.set(1, 1, 0.75); DIA.visible = false;
const DRIP = M(geo(...ellipGeo(0.22, 0.13, 0.03, 24, 10, (x, y, z) => [x, y * (1 - 0.5 * Math.max(0, x / 0.22)), Math.max(z, -0.005)])), CK.toonT('#8e96a2', '#262b33', { map: CK.TX.steel, ts: 8, rim: '#c8d0dc', rimAmt: 0.35, mid: '#5a626c', spec: 0.6, specCol: '#f0f4ff' }), 0.004); DRIP.visible = false; DRIP.scale.set(1.5, 1, 1);   // a brushed-steel drip, not a glowing lozenge
const SPLINT = M(new THREE.OctahedronGeometry(0.05, 0), toon('#d8eefc', '#4a7ab8', { rim: '#ffffff', rimAmt: 0.5, mid: '#8ab4e0' }), 0.003); SPLINT.scale.set(1.0, 0.7, 1.1); SPLINT.visible = false;
const FOOTPRINT = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: hex('#ff5a14'), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); FOOTPRINT.visible = false; scene.add(FOOTPRINT);
const PUDDLE = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshLambertMaterial({ color: hex('#1a1620'), transparent: true, opacity: 0.85 })); PUDDLE.visible = false; scene.add(PUDDLE);
const CRATER = new THREE.Mesh(new THREE.RingGeometry(0.2, 1.6, 40), new THREE.MeshBasicMaterial({ color: hex('#0a0608'), transparent: true, opacity: 0.75, depthWrite: false })); CRATER.visible = false; scene.add(CRATER);

// ---- Kirito material state: KM = { name, prev, r (front radius), seam, org: tipL | palmL | grip }; the scene fills KM per frame (FRAME.pre)
let KM = { name: null, prev: null, org: V3(0, 0, -9), r: 0, seam: 0 };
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
const BEAD = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), flatM('#ffd060', 2.2)); BEAD.visible = false; scene.add(BEAD);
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
// Kirito after the drop (s009b-s011): in front of the planted right foot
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

// ---- 2D debris: chips, a sparkle burst, a shock ring over the water
function chips(t, c, t0) { const k = t - t0; if (k < 0.03 || k > 1.4) return; const [x, y] = prj(c), r = rng(5); g.save(); g.fillStyle = '#1a1210'; g.strokeStyle = '#ff7a2a'; g.lineWidth = 2;
  for (let i = 0; i < 18; i++) { const an = -Math.PI * (0.1 + 0.8 * r()) + (r() < 0.5 ? 0 : 0), sp = 500 + r() * 900, px = x + Math.cos(an) * sp * k * (r() < 0.5 ? -1 : 1), py = y + Math.sin(an) * sp * k + 1200 * k * k, s = 8 + r() * 16;
    g.save(); g.translate(px, py); g.rotate(k * (r() * 20 - 10)); g.beginPath(); g.moveTo(-s, -s * 0.4); g.lineTo(s * 0.6, -s * 0.8); g.lineTo(s, s * 0.5); g.lineTo(-s * 0.3, s * 0.7); g.closePath(); g.fill(); g.stroke(); g.restore(); } g.restore(); }
function burst(t, p, t0) { const k = t - t0; if (k < 0 || k > 0.6) return; const [x, y] = prj(p), r = rng(17); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) { const a = r() * 6.283, d = 60 + 520 * EASE.out(k / 0.6) * (0.5 + r()), s = (18 + r() * 30) * (1 - k / 0.6); FX.star4(g, x + Math.cos(a) * d, y + Math.sin(a) * d, s, `hsl(${Math.floor(r() * 360)},100%,80%)`); }
  g.restore(); }
function shockRing(t, c, t0) { const k = (t - t0) / 0.5; if (k < 0 || k > 1) return; const [x, y] = prj(c); g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#d8ecff'; g.lineWidth = 30 * (1 - k) + 2; g.beginPath(); g.ellipse(x, y, 80 + 900 * EASE.out(k), 80 + 900 * EASE.out(k), 0, 0, 7); g.stroke();
  const r = rng(9); g.fillStyle = 'rgba(220,235,255,0.8)'; for (let i = 0; i < 60; i++) { const a = r() * 6.283, d = 100 + 950 * EASE.out(k) * (0.6 + 0.4 * r()); g.beginPath(); g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, 6, 3, a, 0, 7); g.fill(); } g.restore(); }
let LIL_ON = false, GIANT_ON = false, CROWD_ON = null; const CLEARRC = new THREE.Raycaster();
// scene hooks (a chunk overrides what it needs): FRAME.set(sh, t) -> [set, variant]; FRAME.pre(t, sh) before the shot setup (materials, marks);
// FRAME.crowd(t) poses background people; FRAME.live(t) after the set's live step; FRAME.over(t0) last overlays (stickers)
const FRAME = { set: () => ['town'], pre: () => {}, crowd: () => {}, post3d: () => {}, live: () => {}, over: () => {} };
let FREEZES = [], POPS = [], STICKERS = [], CASTS = [];
const twarp = t => { for (const [a, d] of FREEZES) if (t >= a && t < a + d) return a; return t; };
let marksAfter = false;
const KRIM = new THREE.PointLight(hex('#cfe0ff'), 0, 4, 1.2); scene.add(KRIM);
function renderFrame(t0) {
  const t = twarp(t0);
  cache.clear(); for (const c of [LIL, GIANT, BRAM, ...CASTS]) c._c.clear();
  const [s0, s1, sh] = shotAt(t), tl = t - s0;
  const [setName, setVar] = FRAME.set(sh, t); useSet(setName, setVar);
  const reset = () => { EMIT = []; LIL_ON = GIANT_ON = false; CROWD_ON = null; KGROUND = null; KXF = null; TOFF = () => 0; FLAMEL.intensity = 0;
    FLECKS.visible = false; DIA.visible = DRIP.visible = SPLINT.visible = FOOTPRINT.visible = PUDDLE.visible = CRATER.visible = BEAD.visible = false; for (const m of RINGS) m.visible = false;
    LIL.gl.R.on = 1; LIL.gl.L.on = 1; LIL.hoffV = {}; GIANT.hoffV = {}; HAMMER_IN_HAND = false; FRAME.pre(t, sh); };
  // two passes: the first sets this shot's home and ground and poses Kirito, so the setup can read his hands (KC.o.*) of this very frame
  reset(); let res = (SHOT[sh] || SHOT._none)(t, tl) || {};
  if (res.k !== false) { cache.clear(); poseChar(KC, t); cache.clear(); for (const c of [LIL, GIANT, BRAM, ...CASTS]) c._c.clear(); reset(); res = (SHOT[sh] || SHOT._none)(t, tl) || {}; }
  // Kirito (the hand smear only on real strikes: res.strike)
  if (typeof SMEAR_MIN !== 'undefined') SMEAR_MIN = res.strike ? 4.5 : 9;
  const kOn = res.k !== false; setKVis(kOn);
  if (kOn) { const J = rig('K', story(t)); poseChar(KC, t); placeMarks(t); placeHammer(t); applyMaterial(t, J);
    const tf = TOFF(t); if (tf > 0) toffeeArm(J, tf); else TOFFEE.visible = false; KC.o.faL.visible = KC.o.cuffL.visible = !(tf > 0);
    HEATU.uA.value = res.heat || 0; placeHeat((res.heat || 0) > 0); HEATUR.uA.value = res.heatR || 0; placeHeatR((res.heatR || 0) > 0); cracksFx((res.crack || 0) > 0, res.crack || 0, J);
    if (res.dia) { DIA.visible = true; DIA.position.copy(res.dia()); DIA.rotation.set(t * 3, 0.4, 0.2); const k = res.diaK || 1; DIA.scale.set(k, k, 0.75 * k); } }
  else { placeHeat(false); placeHeatR(false); cracksFx(false, 0, null); }
  if (res.hammer === false) HAMMER.visible = false;
  setVis(LIL, LIL_ON); if (LIL_ON) CK.pose(LIL, t);
  setVis(GIANT, GIANT_ON); if (GIANT_ON) { CK.poseGiant(GIANT, t); if (res.giantXF) res.giantXF(t); }
  FRAME.crowd(t); FRAME.post3d(t, res);
  // a rim light that separates Kirito from a dark background (res.krim = intensity; it sits behind him, away from the camera)
  KRIM.intensity = res.krim || 0; if (KRIM.intensity > 0) { const J = rig('K', story(t)), back = J.hip.clone().sub(V3(res.cam[0].x, res.cam[0].y, J.hip.z)).normalize(); KRIM.position.copy(J.neck).addScaledVector(back, 1.2).add(V3(0, 0, 0.6)); }
  steamFx(t); flameFx(t, res.flames || []);
  // camera, set life, render
  if (globalThis.DBGCAM) res.cam = globalThis.DBGCAM(t, res.cam);
  // never film from inside the 30 m giant: if a giant mesh lies between the target and the camera, pull the camera in front of it
  if (GIANT_ON && !res.noClear && res.k !== false) {   /* only shots aimed at Kirito: a target inside the giant (its overlapping lumps) would drag the camera in */ const tg = res.cam[1], cp = res.cam[0], d = cp.clone().sub(tg), L = d.length(); if (L > 0.05) { d.divideScalar(L);
    CLEARRC.set(tg, d); CLEARRC.far = L; for (const m of GIANT.all) m.updateMatrixWorld(); const h = CLEARRC.intersectObjects(GIANT.all.filter(m => m.isMesh && m.visible), false).find(x => x.face && x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(d) < 0);   /* only a surface facing the target occludes it (a target inside the head exits through back faces) */
    if (h && h.distance > 0.2) res.cam = [tg.clone().addScaledVector(d, h.distance - 0.25), tg, ...res.cam.slice(2)]; } }
  look(...res.cam);
  const shake = res.shake || 0; if (shake > 0) { cam.updateMatrixWorld(); const r2 = V3().setFromMatrixColumn(cam.matrixWorld, 0), u2 = V3().setFromMatrixColumn(cam.matrixWorld, 1); cam.position.addScaledVector(r2, Math.sin(t0 * 97) * shake).addScaledVector(u2, Math.cos(t0 * 83) * shake * 0.7); }
  cam.updateMatrixWorld();
  const S2 = SETS[curSet]; S2.live(t); FRAME.live(t);
  if (res.render) res.render(t); else { gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); }
  for (const f of res.post || []) f(t0);
  if (!res.noRain && S2.rain) S2.rain(Math.floor(t0 * 30) % 53 + 1);
  if (!res.noGrade && S2.grade) S2.grade(Math.floor(t0 * 30) % 97 + 1);
  for (const f of res.over || []) f(t0);
  for (const p of POPS) popText(t0, p);
  for (const st of STICKERS) FX.sticker(t0, st);
  FRAME.over(t0);
}
