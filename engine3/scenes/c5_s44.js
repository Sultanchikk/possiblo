// c5 s44 (2.9 s): WS, the cave, eye level, 28 mm, slow pull-out. The old women watch the water. Pipi, in the pool, waves at it. N9.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot } from '/scenes/lib/c5/stage.js';
export const build = caveShot(87, { crowd: 'half', caveOpts: { lampR: 4.8 }, halo: 0.8, focus: [2, 0.5, 2], crowdLook: [[C5.POOL[0], 0, C5.POOL[2]], 1],
  cast: { pipi: { kind: 'pipi', at: [1.0, -0.95, 4.6], float: true, yaw: 2.9, face: () => ({ smile: 0.6, open: 0.3 }),
    pose: t => ({ shR: [-2.7, 0, -0.2 + 0.35 * Math.sin(t * 7)], elR: [-0.3, 0, 0], shL: [-0.6, 0, 0.4], hipL: [0.2 * Math.sin(t * 4), 0, 0], hipR: [-0.2 * Math.sin(t * 4), 0, 0] }) } },
  update(t, A) { A.pipi.root.position.y = -0.95 + 0.03 * Math.sin(t * 3); },
  cam(c, t) { const p = K.ease(t / 2.9); c.fov = 46; c.position.set(-3.2 - 1.2 * p, 1.3 + 0.2 * p, 6.8 + 1.4 * p); c.lookAt(1.5, 0.2, 1.0); } });
