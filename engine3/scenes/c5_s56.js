// c5 s56 (2.6 s): MS on the old woman by a lamp, eye level, 50 mm, static. She speaks without looking up from the flame. OLD @+0.1.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const L = [3.04, 0.25, -2.0];
export const build = caveShot(78, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, halo: 0.6, focus: OLDL,
  cast: { old: { lap: true, kind: 'old_woman', at: OLDL, yaw: yawTo(OLDL, L) + 0.25, pose: () => Object.assign({}, C5.POSES.sitCross, { spine: [0.3, 0, 0], neck: [0.3, 0, 0], head: [0.15, 0, 0] }), line: ['old_woman_01', 0.1], face: () => ({ look: [0, -0.7], brow: 0.1 }) } },
  cam(c, t, A) { const h = A.head('old'), y = yawTo(OLDL, L) + 0.25, f = [Math.sin(y), Math.cos(y)]; c.fov = 27; c.position.set(h.x + f[0] * 2.2 - f[1] * 1.0, h.y + 0.05, h.z + f[1] * 2.2 + f[0] * 1.0); c.lookAt(h.x, h.y - 0.25, h.z); } });
