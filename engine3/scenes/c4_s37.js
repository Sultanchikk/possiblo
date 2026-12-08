// c4 s37 — MWS, side tracking, 85 mm long lens, track. He runs (anchor on his shoulders); each step lifts a slow cloud.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = floorWorld(E); const k = W.k, A = W.A; const R = runner({ x0: -3, speed: 1.1, stride: 1.15 }); const sp = stepPuffs(E, R.contacts(66));
  return { frames: 66, update(f) { const t = 5 + f / 30; W.update(t); const { x, ph } = R.at(f);
    k.set(gait(ph, 'heavy')); k.root.position.set(x, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); k.root.position.y += bob(ph) * 0.7; carry(A, k); sp.update(f);
    camera.fov = FOV(85); camera.position.set(x + 0.4, 0.75, 7.5); camera.lookAt(x + 0.2, 0.7, 0); camera.updateMatrixWorld(); } };
}
