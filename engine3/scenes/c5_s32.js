// c5 s32 (2.4 s): CU on Kirito, low, 50 mm, static. He frowns, glances at the crowd. KIR2 "Now? They could be here any day."
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
const KF = t => { const g = Math.sin(Math.min(1, Math.max(0, (t - 1.0) / 0.9)) * Math.PI); return { brow: 0.45, lookX: -g, lookY: -0.3 * g }; };
const NP = t => Object.assign({}, C5.POSES.stand, breathe(t)), NF = () => ({}), NL = null;
export const build = caveShot(72, { glow: 0.45, key: { at: [SPOT.kirito[0] + 0.2, 1.4, SPOT.kirito[2] + 1.2], r: 3 }, cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KN, pose: t => Object.assign({}, KSTAND, breathe(t)), face: KF }, nalu: { kind: 'nalu', at: SPOT.nalu, yaw: NKY, pose: NP, face: NF, line: NL } },
  update(t, A) { const g = Math.sin(Math.min(1, Math.max(0, (t - 1.0) / 0.9)) * Math.PI); A.kirito.J.head.rotation.y = -0.35 * g; },
  cam(c, t, A) { cu(c, A.head('kirito'), dirTo(SPOT.kirito, SPOT.nalu), 1.6, -0.22, 0.35, 27, 0.08); } });
