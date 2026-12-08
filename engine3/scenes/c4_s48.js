// c4 s48 — MWS, same set-up, 50 mm, whip-pan. A faster fish shoots past him. His grin drops.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
import { fish } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k; W.A.root.visible = false; const R = runner({ x0: 0.5, speed: 1.6, stride: 0.75 }); const sp = stepPuffs(E, R.contacts(45), { n: 300, haze: 40 });
  const F = fish(scene, { len: 0.5, col: '#9fc4cf', shd: '#2c4954', belly: '#e9f1ef', seed: 8 });
  return { frames: 45, update(f) { const t = 16 + f / 30; W.update(t); const { x, ph } = R.at(f);
    k.set(gait(ph, 'run')); k.root.position.set(x, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); k.root.position.y += bob(ph); sp.update(f);
    const d = K.ease((f - 16) / 6); k.face({ open: d > 0.5 ? 0.5 : 0, eyes: d > 0.5 ? 1 : 0.55, wide: d, lookX: d > 0.5 ? 0.7 : -0.4 }); k.J.head.rotation.y = 0.4 * (1 - d);
    const fx = x - 3 + Math.max(0, f - 8) / 30 * 9; F.g.position.set(fx, 0.85, 0.5); F.update(t * 2, 2);
    const pan = K.ease((f - 12) / 8) * 1.4; camera.fov = FOV(50); camera.position.set(x * 0.85 + 0.25, 0.8, 3.6); camera.lookAt(x * 0.85 + 0.25 + pan, 0.65, 0); camera.updateMatrixWorld(); } };
}
