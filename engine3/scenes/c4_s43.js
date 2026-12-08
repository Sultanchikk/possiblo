// c4 s43 — MS, sand level, 85 mm, static. MONTAGE: a crab overtakes him, slowly, sideways.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
import { crab } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k, A = W.A; const C = crab(scene, { w: 0.3 });
  return { frames: 39, update(f) { const t = 11 + f / 30; W.update(t); const ph = t / 1.6 * 6.28, x = -0.3 + f / 30 * 0.25;
    k.set(gait(ph, 'heavy', 0.45)); k.root.position.set(x, 0, -0.5); k.root.rotation.y = Math.PI / 2; k.ground(-0.04); carry(A, k); k.face({ open: 0.4 });
    C.g.position.set(-0.6 + f / 30 * 0.75, 0, 0.45); C.g.rotation.y = 0; C.update(t, 1);
    camera.fov = FOV(85); camera.position.set(0.1, 0.12, 5.2); camera.lookAt(0.1, 0.35, 0); camera.updateMatrixWorld(); } };
}
