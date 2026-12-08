// c5 s26 (2.0 s): MS, slow pan across faces, 50 mm. One by one, every face turns the same way (screen right, toward Kirito).
import * as K from '/core/kit.js'; import { caveShot, SPOT, KSIT, KYAW } from '/scenes/lib/c5/stage.js';
const KH = [SPOT.kirito[0], 1.0, SPOT.kirito[2]];
export const build = caveShot(60, { crowdLook: (t, i, A) => { const P = A.crowd[i]; const d = Math.min(1, Math.max(0, (t - 0.25 - (-P.home.x + 9) * 0.07) / 0.3)); return [KH, K.ease(d)]; },
  cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KYAW, pose: () => KSIT } },
  cam(c, t) { const p = K.ease(t / 2); c.fov = 27; c.position.set(-2.5 + 3.5 * p, 1.05, 2.6); c.lookAt(-6.0 + 6.5 * p, 0.7, -3.6); } });
