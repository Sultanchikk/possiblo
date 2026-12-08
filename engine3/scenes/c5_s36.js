// c5 s36 (3.3 s): CU on Kirito in profile at the pool edge, low, 50 mm, slow push-in. He takes a breath and looks down into the water. N8a, N8b.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
const EY = yawTo(SPOT.edge, C5.POOL);
export const build = caveShot(99, { glow: 0.45, crowd: false, key: { at: [SPOT.edge[0] + 0.6, 1.0, SPOT.edge[2] - 1.0], r: 3 },
  cast: { kirito: { kind: 'kirito', at: SPOT.edge, yaw: EY, face: t => ({ brow: 0, lookY: -0.6 * K.ease(Math.min(1, t / 1.5)) }),
    pose: t => { const b = Math.sin(Math.min(1, t / 1.4) * Math.PI), d = K.ease(Math.min(1, Math.max(0, (t - 0.9) / 1.2)));
      return Object.assign({}, KSTAND, { spine: [0.1 * d - 0.05 * b, 0, 0], chest: [-0.08 * b, 0, 0], neck: [0.35 * d, 0, 0], head: [0.3 * d, 0, 0] }); } } },
  cam(c, t, A) { const h = A.head('kirito'), f = [Math.sin(EY), Math.cos(EY)], p = K.ease(t / 3.3), d = 1.9 - 0.35 * p; c.fov = 27;
    c.position.set(h.x + (f[1] * 0.87 + f[0] * 0.5) * d, h.y - 0.3, h.z + (-f[0] * 0.87 + f[1] * 0.5) * d); c.lookAt(h.x + f[0] * 0.25, h.y - 0.05, h.z + f[1] * 0.25); } });
