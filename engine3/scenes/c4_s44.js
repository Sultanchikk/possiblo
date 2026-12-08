// c4 s44 — MS, head-on, knee height, 35 mm, frozen. WIN 2 anticipation: he stands with the anchor, looks down the floor. Music stops.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = floorWorld(E); const k = W.k, A = W.A;
  return { frames: 15, update(f) { W.update(12); k.set(Object.assign({}, gait(0, 'heavy', 0), { hipL: [-0.35, 0, -0.12], knL: [0.5, 0, 0], hipR: [0.15, 0, 0.12], knR: [0.15, 0, 0], neck: [0.0, 0, 0], head: [0.05, 0, 0] }));
    k.root.position.set(0, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); carry(A, k); k.face({ open: 0.0, eyes: 0.75, lookY: -0.2 });
    camera.fov = FOV(35); camera.position.set(2.1, 0.45, 0.1); camera.lookAt(0, 0.85, 0); camera.updateMatrixWorld(); } };
}
