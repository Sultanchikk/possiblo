// Chunk 4 WIN 4 (s104-s113): Kirito stands his ground on the level-4 floor and punches Biscuit on the nose.
// Kirito at the origin facing -z (yaw PI); the shark charges along +z (yaw -PI/2). nose(A, P, yaw, t, o) places the shark so its snout tip is at P.
import * as K from '/core/kit.js'; const { THREE } = K;
export const HERO_YAW = Math.PI, SHARK_YAW = -Math.PI / 2, FIST_Y = 1.38;
export const STANCE = { spine: [0.18, 0, 0], chest: [0.05, 0, 0], neck: [-0.12, 0, 0], head: [-0.06, 0, 0],
  shL: [-1.05, 0, -0.15], elL: [-1.7, 0, 0], wrL: [0, 0, 0], shR: [0.35, 0, 0.3], elR: [-2.1, 0, 0], wrR: [0, 0, 0],
  hipL: [-0.55, 0, -0.18], hipR: [0.3, 0, 0.2], knL: [0.65, 0, 0], knR: [0.45, 0, 0], anL: [-0.1, 0, 0], anR: [-0.3, 0, 0], toeL: [0, 0, 0], toeR: [0, 0, 0] };
export const PUNCH = { spine: [0.05, 0, 0], chest: [-0.05, 0, 0], neck: [-0.02, 0, 0], head: [0.0, 0, 0],
  shL: [0.25, 0, -0.3], elL: [-1.9, 0, 0], wrL: [0, 0, 0], shR: [-1.55, 0, 0.02], elR: [-0.05, 0, 0], wrR: [0, 0, 0],
  hipL: [-0.65, 0, -0.18], hipR: [0.5, 0, 0.2], knL: [0.55, 0, 0], knR: [0.15, 0, 0], anL: [-0.05, 0, 0], anR: [-0.35, 0, 0], toeL: [0, 0, 0], toeR: [0.3, 0, 0] };
const NV = new THREE.Vector3();
/** shark root placed so that the snout tip lands on P (world); returns the shark root */
export function nose(A, P, yaw, t, o = {}) { A.sharkAt([0, 0, 0], yaw, t, o); const R = A.S.root; R.updateMatrixWorld(true); NV.set(0.475 * 18, 0, 0); R.localToWorld(NV); R.position.set(P[0] - NV.x, P[1] - NV.y, P[2] - NV.z); R.updateMatrixWorld(true);
  if (o.light !== false) { const G = A._G; } return R; }
/** world point on the shark: local (x along nose in units of length L=18, y up, z side) */
export function onShark(A, x, y = 0, z = 0) { const v = new THREE.Vector3(x * 18, y * 18, z * 18); A.S.root.localToWorld(v); return v; }
