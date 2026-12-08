// c5 s35 (1.6 s): top-down on the pool, 35 mm, static. Black water; chalk in post: an arrow down to "11 km" and back up, "1 DAY + 1 NIGHT".
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KSTAND, TSTAND, mix, yawTo, dirTo, cu, KN, NKY, breathe } from '/scenes/lib/c5/stage.js';
export const build = caveShot(48, { crowd: false, focus: C5.POOL,
  cam(c, t) { c.fov = 38; c.up.set(0, 0, -1); c.position.set(C5.POOL[0], 8.5, C5.POOL[2] + 0.05); c.lookAt(C5.POOL[0], 0, C5.POOL[2]); } });
