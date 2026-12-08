// c5 s30 (2.6 s): CU on Nalu, eye level, 85 mm, static. Calm; he shakes his head once. NAL1 "Not yet. One last dive. Go to the very bottom and bring me a stone from there."
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
const KF = () => ({ brow: 0 }), NF = () => ({ brow: 0.1 }), NL = ['nalu_16', 0.1];
const NP = t => { const s = Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.5) / 0.7)) * Math.PI * 2)) * 0.25 - Math.max(0, -Math.sin(Math.min(1, Math.max(0, (t - 0.5) / 0.7)) * Math.PI * 2)) * 0.25;
  return Object.assign({}, C5.POSES.stand, breathe(t), { head: [0, s, 0] }); };
export const build = caveShot(78, { key: { at: [SPOT.nalu[0] - 0.6, 1.2, SPOT.nalu[2] + 0.9], r: 2.5 }, halo: 0.6, cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KN, pose: t => Object.assign({}, KSTAND, breathe(t)), face: KF }, nalu: { kind: 'nalu', at: SPOT.nalu, yaw: NKY, pose: NP, face: NF, line: NL } },
  cam(c, t, A) { cu(c, A.head('nalu'), dirTo(SPOT.nalu, SPOT.kirito), 1.6, 0.02, -0.75, 20, 0.06); } });
