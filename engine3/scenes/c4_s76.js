// c4 s76 — WS, low, 24 mm, slow pull-out (slow-mo then 150%). The boulder splits, the halves slide apart; pull back: the canyon wall
// behind has cracked too.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k;
  const pf = D4.puff(E, [[BOULDER.x, 0.1, BOULDER.z], [BOULDER.x - 0.5, 0.05, BOULDER.z], [BOULDER.x + 0.5, 0.05, BOULDER.z]], { n: 2200, haze: 200, f0: 6, spread: 1.4, up: 0.8, col: '#9b97b8', seed: 76 });
  const N = 80, D = E.addParticles(N, { col: '#6c6a88', col2: '#2a2840', soft: 0.15 }), r = K.rnd(77), q = []; for (let i = 0; i < N; i++) q.push([(r() - 0.5) * 1.2, 0.3 + r() * 0.9, (r() - 0.5) * 0.6, (r() - 0.5) * 2, 0.3 + r() * 1.5, (r() - 0.5) * 1, 0.01 + r() * 0.03]);
  return { frames: 84, update(f) { const t = 12 + f / 30; W.update(t); W.pose(PUNCH); k.face({ open: 0.3, wide: 0.7 });
    const tt = f < 40 ? f * 0.45 : 18 + (f - 40) * 1.5;   // slow-mo, then 150%
    W.split(Math.min(1, Math.max(0, (tt - 3) / 22))); W.crack(Math.min(1, Math.max(0, (tt - 12) / 40))); pf.update(Math.round(tt));
    for (let i = 0; i < N; i++) { const [x, y, z, vx, vy, vz, s] = q[i], a = Math.max(0, tt - 4) / 30; D.pos[i * 3] = BOULDER.x + x + vx * a; D.pos[i * 3 + 1] = Math.max(0.02, y + vy * a - a * a * 0.6); D.pos[i * 3 + 2] = BOULDER.z + z + vz * a; D.size[i] = s; D.alpha[i] = tt > 4 ? 1 : 0; }
    D.commit();
    const u = K.ease(f / 83); camera.fov = FOV(24); camera.position.set(-1.6 - 1.8 * u, 0.45 + 0.9 * u, 1.4 + 3.2 * u); camera.lookAt(0, 0.9 + 2.2 * u, -2.5 - 1.5 * u); camera.updateMatrixWorld(); } };
}
