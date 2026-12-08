// c8 animation helpers: pose blending and a heavy, calm walk for Kirito.
import { POSES } from '/scenes/lib/kirito.js';
export const mix = (A, B, u) => { const P = {}; for (const n of new Set([...Object.keys(A), ...Object.keys(B)])) { const a = A[n] || [0, 0, 0], b = B[n] || [0, 0, 0]; P[n] = a.map((v, i) => v + (b[i] - v) * u); } return P; };
/** walk pose at phase p (radians; one stride = 2π). amp 0..1 */
export function walk(p, amp = 1, base = POSES.stand) {
  const s = Math.sin(p), c = Math.cos(p), P = Object.assign({}, base);
  P.hipL = [-0.42 * s * amp, 0, -0.04]; P.hipR = [0.42 * s * amp, 0, 0.04];
  P.knL = [(0.15 + 0.55 * Math.max(0, -c)) * amp, 0, 0]; P.knR = [(0.15 + 0.55 * Math.max(0, c)) * amp, 0, 0];
  P.anL = [0.15 * s * amp, 0, 0]; P.anR = [-0.15 * s * amp, 0, 0];
  P.shL = [0.32 * s * amp, 0, 0.08]; P.shR = [-0.32 * s * amp, 0, -0.08]; P.elL = [-0.25 - 0.15 * Math.max(0, s) * amp, 0, 0]; P.elR = [-0.25 - 0.15 * Math.max(0, -s) * amp, 0, 0];
  P.spine = [0.04, 0.06 * s * amp, 0]; P.chest = [0.02, -0.1 * s * amp, 0]; P.hips = [0, -0.08 * s * amp, 0.03 * c * amp];
  return P;
}
/** shift Kirito's root so the given bone (e.g. 'idxTR' fingertip, 'handR') lands on world point P */
export function placeBone(k, bone, P) {
  k.root.updateMatrixWorld(true); const v = new P.constructor(); k.J[bone].getWorldPosition(v); k.root.position.add(P.clone().sub(v)); k.root.updateMatrixWorld(true);
}
/** log the screen position (pixels, 1920x1080) of a world point for post overlays: "[page] TRACK name f x y" */
export function track(name, f, P, camera, W = 1920, H = 1080) { const v = P.clone().project(camera); console.log(`TRACK ${name} ${f} ${((v.x + 1) / 2 * W).toFixed(1)} ${((1 - v.y) / 2 * H).toFixed(1)}`); }
/** rough lower body for a human.js person() (root = base of the neck): hips capsule + legs + shoes, feet ~1.47 m below the root. */
import * as K from '/core/kit.js';
export function legs(p, cloth = ['#3a3f4c', '#1a1d26'], shoeC = ['#1c1a1c', '#0a090a']) {
  const { THREE } = K; const c = K.toon(cloth[0], cloth[1]), s = K.toon(shoeC[0], shoeC[1]);
  const m = (geo, mat, pos, par) => { const o = K.tagMesh(new THREE.Mesh(geo, mat)); o.position.set(...pos); par.add(o); return o; };
  m(new THREE.CapsuleGeometry(0.15, 0.22, 6, 16), c, [0, -0.5, 0], p.torso);
  const hip = new THREE.Group(); hip.position.set(0, -0.62, 0); p.root.add(hip); const L = [];
  for (const sd of [-1, 1]) { const g = new THREE.Group(); g.position.set(sd * 0.1, 0, 0); hip.add(g); m(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), c, [0, -0.41, 0], g); m(new THREE.BoxGeometry(0.1, 0.07, 0.26), s, [0, -0.82, 0.04], g); L.push(g); }
  return { hip, L };
}
