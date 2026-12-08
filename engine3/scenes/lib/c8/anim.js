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
