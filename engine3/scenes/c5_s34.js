// c5 s34 (2.0 s): MS on Kirito, low, 35 mm, static. He nods and turns to the water (starts walking). N7.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
const KP = yawTo(SPOT.kirito, C5.POOL);
const KF = () => ({ brow: 0.1 }), NP = t => Object.assign({}, C5.POSES.stand, breathe(t)), NF = () => ({}), NL = null;
const turn = t => K.ease(Math.min(1, Math.max(0, (t - 0.7) / 0.6))), walk = t => Math.max(0, t - 1.2);
export const build = caveShot(60, { crowdLook: [[SPOT.kirito[0], 1.6, SPOT.kirito[2]], 1],
  cast: { kirito: { kind: 'kirito', at: t => { const d = dirTo(SPOT.kirito, C5.POOL), w = walk(t) * 0.9; return [SPOT.kirito[0] + d[0] * w, 0, SPOT.kirito[2] + d[1] * w]; },
      yaw: t => KN + (KP - KN) * turn(t), face: KF,
      pose: t => { const n = Math.sin(Math.min(1, Math.max(0, (t - 0.15) / 0.45)) * Math.PI), w = walk(t) * 7, a = Math.min(1, walk(t) * 3) * 0.45;
        return Object.assign({}, KSTAND, breathe(t), { neck: [0.3 * n, 0, 0], head: [0.25 * n, 0, 0], hipL: [-a * Math.sin(w), 0, -0.05], hipR: [a * Math.sin(w), 0, 0.05], knL: [a * Math.max(0, Math.cos(w)) * 1.2, 0, 0], knR: [a * Math.max(0, -Math.cos(w)) * 1.2, 0, 0], shL: [a * 0.6 * Math.sin(w), 0, -0.08], shR: [-a * 0.6 * Math.sin(w), 0, 0.08] }); } },
    nalu: { kind: 'nalu', at: SPOT.nalu, yaw: NKY, pose: NP, face: NF } },
  cam(c, t, A) { const d = dirTo(SPOT.kirito, SPOT.nalu); c.fov = 38; c.position.set(SPOT.kirito[0] + d[0] * 2.6 - d[1] * 1.2, 0.7, SPOT.kirito[2] + d[1] * 2.6 + d[0] * 1.2); c.lookAt(SPOT.kirito[0] - 0.3, 1.15, SPOT.kirito[2] + 0.4); } });
