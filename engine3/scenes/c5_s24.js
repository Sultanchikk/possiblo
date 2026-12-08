// c5 s24 (1.6 s): MS, 50 mm, static. A mother pulls her child into her lap (the faces start turning toward Kirito).
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KYAW, mix } from '/scenes/lib/c5/stage.js';
const M = [-4.5, 0, -4.4], KID0 = [-5.3, 0, -2.7], LAP = [-4.4, 0, -3.85];
const KIDSTAND = { hipL: [0, 0, 0], hipR: [0, 0, 0], knL: [0, 0, 0], knR: [0, 0, 0], shL: [0, 0, 0.1], shR: [0, 0, -0.1] };
export const build = caveShot(48, { skip: [1, 2], crowdLook: [[...SPOT.kirito.slice(0, 1), 1.0, SPOT.kirito[2]], 0.6].length ? (t, i) => [[SPOT.kirito[0], 1, SPOT.kirito[2]], K.ease(Math.min(1, t / 1.4))] : null,
  cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KYAW, pose: () => KSIT },
    mom: { kind: 'mother', at: M, yaw: 0.45, pose: t => { const k = K.ease(Math.min(1, t / 0.7)); return Object.assign({}, C5.SIT, { shL: [-1.2 + 0.5 * k, 0, 0.5 - 0.2 * k], shR: [-1.2 + 0.5 * k, 0, -0.5 + 0.2 * k], elL: [-0.4 - 0.9 * k, 0, 0], elR: [-0.4 - 0.9 * k, 0, 0], spine: [0.3 - 0.1 * k, 0, 0] }); },
      face: t => ({ look: [0.8, 0] }) },
    kid: { kind: 'crowdKid', at: t => { const k = K.ease(Math.min(1, t / 0.7)); return [KID0[0] + (LAP[0] - KID0[0]) * k, 0, KID0[2] + (LAP[2] - KID0[2]) * k]; }, yaw: t => 1.2 + 0.5 * K.ease(Math.min(1, t / 0.7)),
      sink: 0, pose: t => mix(KIDSTAND, C5.SIT, K.ease(Math.min(1, t / 0.7))), face: () => ({ look: [-0.7, 0] }) } },
  cam(c, t) { c.fov = 27; c.position.set(-3.3, 0.9, -1.9); c.lookAt(-4.6, 0.5, -4.0); } });
