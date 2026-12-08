// Chunk 4, level 2 (1,000 m) open floor: a long flat sand plain (running lane along x, z in [-2, 2]), scattered rocks,
// the 1944 wreck looming behind (-z), the training anchor half buried by the wreck, plankton snow, green fungus glow.
// Also the gait cycle (walk / heavy run) in Kirito's pose convention.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { wreck, anchor } from '/scenes/lib/c4/wreck.js';
import { kidKirito, UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const WRECK_AT = [6, -0.9, -13], ANCHOR_AT = [3.2, 0, -5.2];

/** gait pose at phase ph (radians; one stride = 2π). kind: 'walk' | 'run' | 'heavy' (run with a load on the shoulders) */
export function gait(ph, kind = 'run', amt = 1) {
  const run = kind !== 'walk', load = kind === 'heavy', s = Math.sin(ph), c = Math.cos(ph), A = (run ? 0.75 : 0.45) * amt;
  const kneeL = (run ? 1.1 : 0.55) * Math.max(0, Math.sin(ph + 1.3)) * amt + 0.12, kneeR = (run ? 1.1 : 0.55) * Math.max(0, Math.sin(ph + 1.3 + Math.PI)) * amt + 0.12;
  const P = { spine: [(run ? 0.22 : 0.06) + (load ? 0.12 : 0), 0, 0], chest: [0.04, 0.1 * s * amt, 0], neck: [load ? 0.15 : -0.08, 0, 0], head: [-0.05, 0, 0],
    hipL: [-A * s - 0.05, 0, -0.06], hipR: [A * s - 0.05, 0, 0.06], knL: [kneeL, 0, 0], knR: [kneeR, 0, 0],
    anL: [-0.2 * c * amt, 0, 0], anR: [0.2 * c * amt, 0, 0], toeL: [0, 0, 0], toeR: [0, 0, 0] };
  if (load) Object.assign(P, { shL: [-0.9, 0, -1.3], shR: [-0.9, 0, 1.3], elL: [-1.75, 0, 0], elR: [-1.75, 0, 0] });   // hands up holding the anchor across the shoulders
  else Object.assign(P, { shL: [A * 0.9 * s, 0, -0.12], shR: [-A * 0.9 * s, 0, 0.12], elL: [-(run ? 1.3 : 0.35), 0, 0], elR: [-(run ? 1.3 : 0.35), 0, 0] });
  return P;
}
/** carry the anchor across the shoulders: shank along the hero's shoulder line, flukes hanging down on his left, ring on the right */
const CARRY = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, -1));
export function carry(A, k, { up = 0.08, back = 0.17 } = {}) { const par = k.root.parent; if (par && !par.isScene) par.updateMatrixWorld(true); k.root.updateMatrixWorld(true); const C = k.J.chest, N = new THREE.Vector3(0, up, -back).applyMatrix4(C.matrixWorld);
  const cq = new THREE.Quaternion(); C.getWorldQuaternion(cq); const q = new THREE.Quaternion().setFromRotationMatrix(CARRY).premultiply(cq); A.root.quaternion.copy(q);
  const ax = new THREE.Vector3(0, 1, 0).applyQuaternion(q); A.root.position.copy(N).addScaledVector(ax, -0.62 * A.size / 1.15); }
/** body bob for the gait (m): two bounces per stride */
export const bob = (ph, kind = 'run') => (kind === 'walk' ? 0.015 : 0.04) * Math.abs(Math.cos(ph));

export function floorWorld(E, { level = 1, hero, wreckAt = WRECK_AT, anchorAt = ANCHOR_AT, seed = 12, clear = [], lights = [], snowAt = [0, 1.5, 0] } = {}) {
  const { scene, G, addHalos } = E; const L = D4.look(E, level); const M = D4.mats(level); const r = K.rnd(seed);
  // plain: gently undulating sand, 140 x 80 m, with a soft rise toward the wreck
  const g = new THREE.PlaneGeometry(140, 80, 280, 160); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.04 * Math.sin(x * 1.3 + z * 0.5) + 0.03 * Math.sin(x * 3.7 - z * 2.3) + 0.6 * Math.exp(-((x - wreckAt[0]) ** 2 / 300 + (z - wreckAt[2]) ** 2 / 40)) * (Math.abs(z) > 3 ? 1 : 0)); }
  g.computeVertexNormals(); K.add(g, M.sand, K.M4([0, 0, -10]));
  for (let i = 0; i < 90; i++) { const x = (r() - 0.5) * 70, z = -2.5 - r() * 30 + (r() < 0.3 ? 32 : 0); const s = 0.1 + r() * r() * 1.1;
    if (Math.abs(z) < 2.4 + s) continue; if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr + s)) continue;
    K.add(new THREE.IcosahedronGeometry(s, 2), M.rock, K.M4([x, s * 0.3, z], [r() * 3, r() * 3, r() * 3], [1, 0.6 + r() * 0.4, 1 + r() * 0.4])); }
  K.add(new THREE.PlaneGeometry(200, 60, 120, 40), M.wall, K.M4([0, 10, -42]));
  K.flush(scene);
  const R = wreck(E, { at: wreckAt }); const A = anchor(scene); A.root.position.set(...anchorAt); A.root.rotation.set(0.25, 0.5, 1.15);   // lying on its side, half in the sand
  addHalos(R.glow, { size: 0.7, minPx: 3, col: '#6dffa0', intensity: 0.5 });
  D4.lights(E, [[[wreckAt[0] - 3, 1.5, wreckAt[2] + 4], '#5fe3a0', 9], [[0, 2.5, 3], L.glow, 7]].concat(lights));
  const k = (hero || kidKirito)(scene); k.curl('L', 0.35); k.curl('R', 0.35);
  const sn = D4.snow(E, { c: snowAt, size: [16, 5, 12], col: L.snow });
  return { L, M, k, R, A, sn, update(t) { G.uTime.value = t; sn.update(t); } };
}

/** a runner along +x: x(f), stride phase, foot contacts (frame, foot world position) for sand puffs.
 *  opts: x0, speed m/s, stride s (one full cycle), f0 start frame; returns {at(f) -> {x, ph}, contacts(frames, k)} */
export function runner({ x0 = -3, speed = 1.4, stride = 0.95, f0 = 0, z = 0 } = {}) {
  const at = f => { const t = Math.max(0, f - f0) / 30; return { x: x0 + speed * t, ph: t / stride * Math.PI * 2 }; };
  // contacts at ph = π/2 + nπ (a foot is fully forward and planted when the hip swing peaks)
  const contacts = (frames) => { const out = []; for (let f = f0; f < frames; f++) { const a = at(f).ph, b = at(f + 1).ph;
    if (Math.floor((a - Math.PI / 2) / Math.PI) !== Math.floor((b - Math.PI / 2) / Math.PI)) { const n = Math.floor((b - Math.PI / 2) / Math.PI); out.push([f, at(f).x + 0.18, z + (n % 2 ? 0.08 : -0.08)]); } }
    return out; };
  return { at, contacts };
}
/** slow sand clouds at the given contacts [[f, x, z]] (one small puff each) */
export function stepPuffs(E, contacts, { col = '#8d978f', spread = 0.45, up = 0.3, n = 380, haze = 50 } = {}) {
  const P = contacts.map(([f, x, z], i) => D4.puff(E, [[x, 0.02, z]], { n, haze, f0: f, spread, up, col, seed: 40 + i, size: 0.008 }));
  return { update(f) { for (const p of P) p.update(f); } };
}
