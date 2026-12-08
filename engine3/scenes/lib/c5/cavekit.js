// Chunk 5 only: shared staging for the cave shots (year 10): who sits where, Kai at the pool, the sand drawing.
// Uses c3's shared assets lib/cave.js and lib/tribe.js (ready in main).
import * as K from '/core/kit.js';
import { cave as caveC3 } from '/scenes/lib/cave.js';
import { tribesman, POSES } from '/scenes/lib/tribe.js';
const { THREE } = K;
export { tribesman, POSES };
/** c3's cave; update(t) defaults the camera argument to E.camera (flames face it) */
export function cave(E, opts) { const C = caveC3(E, opts), u = C.update, G = E.G;
  C.update = (t, cam) => { u.call(C, t, cam || E.camera); const k = C.key; if (k && G.uNPL.value < 8) { const i = G.uNPL.value; G.uPL.value[i].set(...k.at); G.uPLc.value[i].set(K.hex(k.col || '#ffb35a')); G.uPLr.value[i] = k.r || 2.6; G.uNPL.value = i + 1; } };
  /** an extra warm key light near a face (takes one of the 7 lamp slots) */
  C.setKey = k => { C.key = k; C.focus(k.at, 6); };
  return C; }
export const POOL = [1.5, 0, 6.0];
export const KAI = [1.5, 0, 2.55], SAND = [1.5, 0.12, 1.55], KIRITO = [-2.2, 0, -1.0], NALU = [-5.5, 0, -2.6], OLDW = [4.6, 0, -4.4];
export const SIT = POSES.sitCross;
export const KNEEL = POSES.kneel;
// the crowd: [kind, x, z, yaw (0 = faces +Z = toward the pool), sitting]
export const CROWD = [['crowdM', -6.5, -3.5, 0.5, 1], ['crowdF', -4.5, -4.4, 0.3, 1], ['crowdKid', -5.3, -2.7, 0.6, 1], ['old_woman', OLDW[0], OLDW[2], -0.3, 1], ['crowdF', 7.6, -2.5, -0.8, 1],
  ['crowdM', 2.5, -6.8, 0.1, 1], ['crowdM', -1.2, -5.8, 0.2, 1], ['crowdKid', 6.8, -1.2, -0.7, 1], ['crowdF', -8.5, -0.6, 1.0, 1], ['crowdM', 9.2, 0.6, -1.3, 1],
  ['crowdF', 0.6, -4.2, 0.1, 1], ['crowdKid', 1.6, -4.6, 0.0, 1], ['crowdM', -3.2, -7.5, 0.3, 1], ['crowdF', 5.6, -6.6, -0.4, 1], ['old_woman', -7.2, -6.2, 0.6, 1], ['crowdM', 4.0, -2.0, -0.3, 1]];
export function people(scene, { skip = [] } = {}) {
  return CROWD.map((c, i) => { if (skip.includes(i)) return null; const [kind, x, z, yaw, sit] = c; const P = tribesman(scene, kind, { lod: true }); P.root.rotation.y = yaw; P.root.position.set(x, 0, z);
    if (sit) { P.set(SIT); lap(P); } P.ground(0); P.home = { x, z, yaw }; return P; }).filter(Boolean);
}
/** turn a person's head/chest toward a world point, amount 0..1 */
export function lookAt(P, target, a = 1) { const p = new THREE.Vector3(); P.root.getWorldPosition(p); const yaw = Math.atan2(target[0] - p.x, target[2] - p.z) - P.root.rotation.y;
  const w = Math.atan2(Math.sin(yaw), Math.cos(yaw)) * a; P.J.chest.rotation.y = w * 0.4; P.J.neck.rotation.y = w * 0.3; P.J.head.rotation.y = w * 0.3; }
/** the sand drawing: a 1.6 m square of wet sand by the pool with Kai's finger lines. draw(stage, p): stage 0 hulls, 1 cages, 2 suits; p 0..1 within the stage */
export function sand(scene) {
  const S = 1.6, cv = document.createElement('canvas'); cv.width = cv.height = 1024; const g = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = K.toon('#7a6858', '#1e1713', { mid: '#4a3d33', uniforms: { uT: { value: tex } }, decl: 'uniform sampler2D uT;',   // floor tones (c3 cave), ragged edge
    surface: 'vec2 e = abs(vUv - 0.5); float rg = 0.43 + 0.05 * sin(vUv.x * 37.0 + vUv.y * 23.0) * sin(vUv.y * 29.0 - vUv.x * 11.0); if (max(e.x, e.y) > rg) discard;',
    post: '{ vec4 d = texture(uT, vUv); col = mix(col * 0.85, col * 0.4, d.r); }' });
  const geo = new THREE.PlaneGeometry(S, S); geo.rotateX(-Math.PI / 2); const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...SAND); scene.add(m);
  const hull = i => { const r = i < 6 ? 0 : 1, c = i % 6; const x = 110 + c * 140, y = 170 + r * 230; return [[x, y], [x + 110, y], [x + 95, y + 40], [x + 15, y + 40], [x, y]]; };
  const cage = i => { const [[x, y]] = hull(i); return [[x + 25, y], [x + 25, y - 45], [x + 80, y - 45], [x + 80, y], [x + 52, y], [x + 52, y - 45]]; };
  const suit = i => { const x = 180 + i * 190, y = 820; return [[x - 30, y], [x - 20, y - 70], [x - 35, y - 140], [x + 35, y - 140], [x + 20, y - 70], [x + 30, y], [x, y - 70], [x, y - 140], [x - 20, y - 175], [x + 20, y - 175], [x, y - 140]]; };
  // the whole drawing sits in the half of the square nearest Kai (he kneels at the near edge and must reach every stroke)
  const near = ([x, y]) => [512 + (x - 512) * 0.55, 520 + (y - 100) * 0.55];
  const strokes = [Array.from({ length: 12 }, (_, i) => hull(i)), Array.from({ length: 12 }, (_, i) => cage(i)), [[[90, 840], [930, 840]], ...Array.from({ length: 4 }, (_, i) => suit(i))]]
    .map(st => st.map(pts => pts.map(near)));
  let tip = [0, 0];
  const poly = (pts, p) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let rem = tot * p; g.beginPath(); g.moveTo(...pts[0]); tip = pts[0]; for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / L[i - 1]); tip = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; g.lineTo(...tip); rem -= L[i - 1]; } g.stroke(); };
  const draw = (stage, p) => { g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round';
    for (let s = 0; s <= stage; s++) { const list = strokes[s], n = list.length, q = s < stage ? n : p * n; for (let i = 0; i < n; i++) if (q > i) poly(list[i], Math.min(1, q - i)); if (s === stage && q <= 0) tip = list[0][0]; }
    tex.needsUpdate = true; return new THREE.Vector3(SAND[0] + (tip[0] / 1024 - 0.5) * S, SAND[1], SAND[2] + (tip[1] / 1024 - 0.5) * S); };
  return { mesh: m, draw, S };
}
/** an insert forearm + hand with the index finger out (for the top-down drawing shots) */
export function finger(scene) {
  const skin = K.toon('#553829', '#281917', { mid: '#3e281f' }), g = new THREE.Group(); scene.add(g);   // Kai's skin (c3 CAST.kai)
  const add = (geo, p, r) => { const m = K.tagMesh(new THREE.Mesh(geo, skin)); m.position.set(...p); if (r) m.rotation.set(...r); g.add(m); };
  add(new THREE.CapsuleGeometry(0.05, 0.9, 4, 12), [0, 0.27, -0.6], [Math.PI / 2 - 0.42, 0, 0]);           // forearm, runs out of frame toward Kai
  add(new THREE.BoxGeometry(0.085, 0.035, 0.11), [0, 0.06, -0.1], [0.45, 0, 0]);                         // hand (back up)
  add(new THREE.CapsuleGeometry(0.012, 0.075, 4, 8), [0, 0.022, -0.02], [Math.PI / 2 + 0.75, 0, 0]);       // index finger, tip at the origin
  add(new THREE.CapsuleGeometry(0.013, 0.05, 4, 8), [-0.05, 0.05, -0.08], [0.2, 0, 0.9]);                 // thumb
  for (const x of [-0.012, 0.012, 0.034]) add(new THREE.SphereGeometry(0.017, 8, 6), [x, 0.03, -0.05]);   // curled fingers
  const grit = K.toon('#a89276', '#4a3d30'); for (let i = 0; i < 14; i++) { const m = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.0018 + (i % 3) * 0.0008, 5, 4), grit));   // sand on the fingers
    m.position.set(-0.02 + ((i * 37) % 9) * 0.006, 0.012 + ((i * 13) % 5) * 0.008, -0.01 - ((i * 7) % 8) * 0.008); g.add(m); }
  return g;
}

/** Kai himself drawing: c3's 'kai' kneels at the sand's near edge, leans in, right index finger on the tip (CCD IK).
 *  update(tip, lift): tip = world point of the fingertip. Replaces the insert hand finger(). */
export function kaiHand(scene, zFix) {   // zFix: kneel at this z (the sand's near edge) instead of following the tip
  const P = tribesman(scene, 'kai'); P.root.rotation.y = Math.PI;
  const IK = (chain, tipB, T, n = 12) => { const w = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), pq = new THREE.Quaternion();
    for (let it = 0; it < n; it++) for (const nm of [...chain].reverse()) { const B = P.J[nm]; P.root.updateMatrixWorld(true); B.getWorldPosition(b); P.J[tipB].getWorldPosition(w);
      const v1 = w.sub(b).normalize(), v2 = T.clone().sub(b).normalize(); if (v1.dot(v2) > 0.99999) continue; q.setFromUnitVectors(v1, v2); B.parent.getWorldQuaternion(pq); B.quaternion.premultiply(pq.clone().invert().multiply(q).multiply(pq)); }
    P.root.updateMatrixWorld(true); };
  const POSE = Object.assign({}, POSES.kneel, { spine: [0.55, 0, 0], chest: [0.25, 0, 0], neck: [0.2, 0, 0], head: [0.35, 0, 0], shL: [0.2, 0, 0.25], elL: [-0.4, 0, 0], shR: [-0.9, 0, -0.1], elR: [-0.3, 0, 0], wrR: [0, 0, 0] });
  return { P, update(tip, lift = 0) { const T = new THREE.Vector3(tip.x, tip.y + 0.012 + lift, tip.z);
    P.root.position.set(T.x + 0.2, 0, zFix ?? T.z + 0.5); P.set(POSE); P.ground(0); P.face({ look: [0, -0.6], brow: 0.2 });
    P.curl('R', 1); for (let k = 0; k < 3; k++) P.J['idx' + k + 'R'].rotation.set(0, 0, k === 0 ? -0.15 : 0);
    IK(['shR', 'elR'], 'wrR', T.clone().add(new THREE.Vector3(0.02, 0.07, 0.07))); IK(['wrR'], 'idx2R', T, 4); } };   // arm first, then aim the hand: no wrist roll
}
/** c3's dress is a rigid tube from the hips: sitting cross-legged the knees poke through it. A cloth fold over the lap hides them
 *  (dress wearers only; sized by the cast height). */
export const LAP = false;   // c3's dress follows the thighs since main 9f15369: the fold is off (kept for reference)
export function lap(P) { if (!LAP || !P.c || P.c.wrap !== 'dress') return null; const k = P.c.h / 0.96;
  const m = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), K.toon(P.c.cloth, P.c.clothS, { mid: K.hex(P.c.cloth).lerp(K.hex(P.c.clothS), 0.5).getStyle() })));
  m.scale.set(0.27 * k, 0.11 * k, 0.2 * k); m.position.set(0, 0.14 * k, 0.12 * k); P.root.add(m); return m; }
