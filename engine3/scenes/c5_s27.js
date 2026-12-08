// c5 s27 (1.5 s): WS, low, behind Kirito, 28 mm, static. Reverse: all of them looking at him; he sits in the centre, a silhouette. N6a.
import * as K from '/core/kit.js'; import { caveShot, SPOT, KSIT, KYAW } from '/scenes/lib/c5/stage.js';
const KH = [SPOT.kirito[0], 1.0, SPOT.kirito[2]];
export const build = caveShot(45, { crowdLook: [KH, 1], key: { at: [SPOT.kirito[0] - 1.2, 0.4, SPOT.kirito[2] - 1.4], col: '#ffb060', r: 3 },
  cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: -2.2, pose: () => KSIT } },
  cam(c, t) { c.fov = 46; c.position.set(SPOT.kirito[0] + 2.9, 0.8, SPOT.kirito[2] + 2.9); c.lookAt(-0.5, 0.6, -4.0); } });
