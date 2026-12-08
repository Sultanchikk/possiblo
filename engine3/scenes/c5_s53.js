// c5 s53 (2.0 s): ECU on his hand, 100 mm, slow-mo 25 %. The stone slips from his fingers and sinks out of frame. Background soft. [SLOW-MO]
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const KWP = t => ({ shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], hipL: [0.15 * Math.sin(t * 2), 0, -0.05], hipR: [-0.15 * Math.sin(t * 2), 0, 0.05], knL: [0.3, 0, 0], knR: [0.3, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
let S, put, fall = null, v0;
export const build = caveShot(60, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, halo: 0.25, glow: 0.6, focus: [1.5, 0.5, 3],
  cast: { kirito: { kind: 'kirito', float: true, yaw: Math.PI, at: KW, pose: t => Object.assign(KWP(t), { shR: [-0.7, 0, 1.15], elR: [-0.6, 0, 0], wrR: [0.2, 0, 0] }) } },
  setup(E, A) { S = stone(E.scene); put = inHand(A.kirito, S); },
  post(t, A) { const o = K.ease(Math.min(1, Math.max(0, (t - 0.3) / 0.9))); A.kirito.curl('R', 0.85 - 0.6 * o, 0.85 - 0.5 * o);
    if (t < 0.9) put(); else { if (!fall) fall = S.position.clone(); const a = (t - 0.9) * 0.25; S.position.set(fall.x, fall.y - 4.9 * a * a * 16 * 0.25 - a * 0.2, fall.z); S.rotation.x = a * 3; } },
  cam(c, t, A) { if (!S.userData.aim || t < 0.9) { put(); S.userData.aim = S.position.clone(); } const m = S.userData.aim; c.fov = 14; c.position.set(m.x - 0.3, m.y - 0.12, m.z + 1.4); c.lookAt(m.x, m.y - 0.05, m.z); } });
