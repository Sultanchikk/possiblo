// c4 s46 — Low side, 20 mm, whip-pan, 150% speed. He blows past the camera; speed lines (stretched specks).
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, addParticles } = E; const W = floorWorld(E); const k = W.k, A = W.A; const R = runner({ x0: -2.6, speed: 4.2, stride: 0.42 });
  const N = 160, P = addParticles(N, { col: '#cfe6ea', soft: 0.3, stretch: 1.2 }), r = K.rnd(46), q = []; for (let i = 0; i < N; i++) q.push([r() * 8 - 4, 0.2 + r() * 1.4, (r() - 0.5) * 2, 0.004 + r() * 0.006]);
  const sp = stepPuffs(E, R.contacts(30), { n: 600, haze: 60, spread: 0.9, up: 0.5 });
  return { frames: 30, update(f) { const t = 13 + f / 20; W.update(t); const { x, ph } = R.at(f);
    k.set(gait(ph, 'heavy', 1.2)); k.root.position.set(x, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); k.root.position.y += bob(ph); carry(A, k); sp.update(f);
    for (let i = 0; i < N; i++) { const a = q[i]; P.pos[i * 3] = a[0]; P.pos[i * 3 + 1] = a[1]; P.pos[i * 3 + 2] = a[2]; P.vel[i * 3] = -0.6 * Math.max(0, 1 - Math.abs(x) / 2); P.size[i] = a[3]; P.alpha[i] = 0.6 * Math.max(0, 1 - Math.abs(a[0] - x) / 2); }
    P.commit(); camera.fov = FOV(20); camera.position.set(0, 0.3, 0.9); camera.lookAt(x * 0.85 + 0.3, 0.6, 0); camera.updateMatrixWorld(); } };
}
