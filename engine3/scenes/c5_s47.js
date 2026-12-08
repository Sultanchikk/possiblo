// c5 s47 (2.2 s): his point of view from the pool, slow pan, 35 mm. The cave is half empty: half the lamps out, old people, mothers, kids. No warriors.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
export const build = caveShot(66, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, focus: [0, 0.5, -3],
  cam(c, t) { const p = K.ease(t / 2.2); c.fov = 38; c.position.set(KW[0], 0.32, KW[2] - 0.2); c.lookAt(-7 + 13 * p, 0.6, -4.5 + 0.5 * Math.sin(p * 3)); } });
