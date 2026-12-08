// c5 s31 (2.6 s): over Nalu's shoulder, high, onto the pool, 35 mm, static. He nods at the black water: down. (NAL1 finishes over it.)
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
const KF = () => ({ brow: 0 }), NF = () => ({}), NL = ['nalu_16', 2.7];
const NP = t => { const k = Math.sin(Math.min(1, Math.max(0, (t - 0.6) / 0.6)) * Math.PI); return Object.assign({}, C5.POSES.stand, breathe(t), { neck: [0.25 * k, -0.35, 0], head: [0.35 * k, -0.2, 0] }); };
export const build = caveShot(78, { cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KN, pose: t => Object.assign({}, KSTAND, breathe(t)), face: KF }, nalu: { kind: 'nalu', at: SPOT.nalu, yaw: NKY, pose: NP, face: NF, line: NL } },
  cam(c, t, A) { const h = A.head('nalu'), d = dirTo(SPOT.nalu, C5.POOL); c.fov = 38; c.position.set(h.x - d[0] * 0.9 + d[1] * 0.45, h.y + 0.75, h.z - d[1] * 0.9 - d[0] * 0.45); c.lookAt(C5.POOL[0] + 0.6, -0.3, C5.POOL[2] - 0.8); } });
