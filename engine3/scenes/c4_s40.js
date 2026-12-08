// c4 s40 — CU, front, 35 mm, static. MONTAGE: faceplant toward the lens.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
function pivot(scene, k) { const p = new THREE.Group(); scene.add(p); p.add(k.root); return { p, set(x, z, a, yaw = Math.PI / 2) { p.position.set(x, 0, z); p.rotation.set(0, yaw, 0); p.rotateX(a); } }; }
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k, A = W.A; const pv = pivot(scene, k); const pf = D4.puff(E, [[1.25, 0.05, 0], [1.05, 0.05, 0.15], [1.1, 0.05, -0.15]], { n: 1500, haze: 160, f0: 9, spread: 0.6, up: 0.35, col: '#8d978f' });
  const LIE = Object.assign({}, UP.stand, { shL: [-0.3, 0, -0.9], shR: [-0.3, 0, 0.9], neck: [-0.3, 0, 0] });
  return { frames: 21, update(f) { const t = 8 + f / 30; W.update(t); const u = Math.min(1, f / 9); const a = (Math.PI / 2 - 0.1) * u * u;
    k.set(blendPose(gait(1.2, 'heavy', 0.5), LIE, u)); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0, 0); k.ground(0); pv.set(0, 0, a); k.face({ open: 0.6, wide: 1, eyes: f > 9 ? 0.2 : 1 }); carry(A, k); pf.update(f);
    const sh = f >= 9 && f < 13 ? (13 - f) * 0.01 : 0; camera.fov = FOV(35); camera.position.set(2.3 + sh, 0.25 + sh, 0.15); camera.lookAt(0.8, 0.3, 0); camera.updateMatrixWorld(); } };
}
