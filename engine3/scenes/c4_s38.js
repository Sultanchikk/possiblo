// c4 s38 — Insert, sand level, 50 mm, track. Feet sink ankle-deep; plumes curl up slowly.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = floorWorld(E); const k = W.k, A = W.A; const R = runner({ x0: -1, speed: 0.9, stride: 1.25 }); const sp = stepPuffs(E, R.contacts(42).map(([f, x, z]) => [f, x - 0.1, z]), { n: 700, haze: 90, spread: 0.3, up: 0.35 });
  return { frames: 42, update(f) { const t = 6 + f / 30; W.update(t); const { x, ph } = R.at(f);
    k.set(gait(ph, 'heavy')); k.root.position.set(x, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(-0.06); carry(A, k); sp.update(f);
    camera.fov = FOV(50); camera.position.set(x + 0.35, 0.09, 1.25); camera.lookAt(x + 0.1, 0.1, 0); camera.updateMatrixWorld(); } };
}
