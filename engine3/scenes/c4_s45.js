// c4 s45 — Head-on, low, 24 mm, slow push-in, slow-mo. WIN 2 IMPACT: he runs straight at the lens with the anchor; sand explodes
// behind each step; a fish school splits around him.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
import { fish } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k, A = W.A; const SL = 0.45;    // slow-mo factor
  const R = runner({ x0: -1.7, speed: 2.6 * SL, stride: 0.6 / SL }); const sp = stepPuffs(E, R.contacts(84).map(([f, x, z]) => [f, x - 0.2, z]), { n: 1400, haze: 160, spread: 1.1, up: 0.9, col: '#9aa49c' });
  const r = K.rnd(45), F = []; for (let i = 0; i < 36; i++) { const o = fish(scene, { len: 0.22 + r() * 0.1, col: '#7f9aa0', shd: '#22343a', belly: '#b9c7c4', seed: i }); F.push({ o, y: 0.35 + r() * 1.1, z: (r() - 0.5) * 2.2, x: 0.2 + r() * 2.4, ph: r() * 6 }); }
  return { frames: 84, update(f) { const t = 12 + f / 30 * SL; W.update(t); const { x, ph } = R.at(f);
    k.set(gait(ph, 'heavy', 1.15)); k.root.position.set(x, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(0); k.root.position.y += bob(ph) * 1.4; carry(A, k); k.face({ open: 0.45, wide: 0.3 }); sp.update(f);
    for (const q of F) { const d = q.x - x; const push = Math.max(0, 1 - Math.abs(d) / 1.6); const side = Math.sign(q.z || 1);
      q.o.g.position.set(q.x - f / 30 * 0.3, q.y + push * 0.4 * Math.sign(q.y - 0.9), q.z + side * push * 1.4); q.o.g.rotation.y = Math.PI + side * push * 1.0; q.o.update(t + q.ph, 1 + push * 2); }
    const u = K.ease(f / 83); camera.fov = FOV(24); camera.position.set(3.6 - 0.5 * u, 0.3, 0.2); camera.lookAt(x, 0.75, 0); camera.updateMatrixWorld(); } };
}
