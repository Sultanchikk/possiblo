// c5 s29 (1.8 s): CU on Kirito, low, 50 mm, static. Level brows, steady. KIR1 "I'll go up. I'm ready." (Kirito's face has no mouth animation.)
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
const KF = () => ({ brow: 0 }), NP = t => Object.assign({}, C5.POSES.stand, breathe(t)), NF = () => ({}), NL = null;
export const build = caveShot(54, { glow: 0.45, halo: 0.2, key: { at: [SPOT.kirito[0] + 0.2, 1.4, SPOT.kirito[2] + 1.2], r: 3 }, crowdLook: [[SPOT.kirito[0], 1.6, SPOT.kirito[2]], 1], cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KN, pose: t => Object.assign({}, KSTAND, breathe(t)), face: KF }, nalu: { kind: 'nalu', at: SPOT.nalu, yaw: NKY, pose: NP, face: NF, line: NL } },
  cam(c, t, A) { cu(c, A.head('kirito'), dirTo(SPOT.kirito, SPOT.nalu), 1.6, -0.22, 0.35, 27, 0.08); } });
