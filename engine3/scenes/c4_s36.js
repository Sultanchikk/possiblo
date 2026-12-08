// c4 s36 — CU, his feet sinking, 50 mm, static. Plate for CHALK "WATER ≈ 800 × AIR" + chalk balloon vs block (post).
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = floorWorld(E); const k = W.k, A = W.A; const pf = D4.puff(E, [[0.08, 0.02, 0.1], [-0.08, 0.02, -0.1]], { n: 900, haze: 15, f0: 2, spread: 0.35, up: 0.15, col: '#8d978f' });
  const P = Object.assign({}, gait(0, 'heavy', 0), { hipL: [-0.1, 0, -0.1], hipR: [-0.1, 0, 0.1], knL: [0.25, 0, 0], knR: [0.25, 0, 0] });
  return { frames: 93, update(f) { const t = 4 + f / 30; W.update(t); k.set(P); k.root.position.set(0, 0, 0); k.root.rotation.y = Math.PI / 2 + 0.3; k.ground(0); k.root.position.y -= 0.075 * K.ease(f / 70);
    k.root.rotation.z = 0.01 * Math.sin(t * 23); carry(A, k); pf.update(f);
    camera.fov = FOV(50); camera.position.set(0.55, 0.16, 1.05); camera.lookAt(0.05, 0.12, 0); camera.updateMatrixWorld(); } };
}
