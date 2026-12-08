// c4 s47 — MWS, side tracking, 50 mm, track. Next to a slow deep-sea fish; he overtakes it, proud grin. (No anchor: year 3.)
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
import { fish } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k; W.A.root.visible = false; const R = runner({ x0: -1.6, speed: 1.6, stride: 0.75 }); const sp = stepPuffs(E, R.contacts(66), { n: 300, haze: 40 });
  const F = fish(scene, { len: 0.7, col: '#4f5a6b', shd: '#151a22', belly: '#8d8f86', seed: 4 });
  return { frames: 66, update(f) { const t = 14 + f / 30; W.update(t); const { x, ph } = R.at(f);
    k.set(gait(ph, 'run')); k.root.position.set(x, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); k.root.position.y += bob(ph); sp.update(f);
    const g = K.ease((f - 34) / 12); k.face({ open: 0.15 + 0.1 * g, eyes: 1 - 0.45 * g, lookX: g > 0.5 ? -0.6 : 0.5 }); k.J.head.rotation.y = 0.5 * g;
    F.g.position.set(-0.9 + f / 30 * 1.05, 0.5, -0.8); F.update(t, 0.6);
    camera.fov = FOV(50); camera.position.set(x * 0.85 + 0.1, 0.8, 3.6); camera.lookAt(x * 0.85 + 0.1, 0.65, 0); camera.updateMatrixWorld(); } };
}
