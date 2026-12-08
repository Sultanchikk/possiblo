// c5 s28 (2.6 s): MS on Kirito, camera at knee height looking up, 28 mm, slow tilt up. He stands up. N6b.
import * as K from '/core/kit.js'; import { caveShot, SPOT, KSIT, KSTAND, KYAW, mix } from '/scenes/lib/c5/stage.js';
const KH = [SPOT.kirito[0], 1.6, SPOT.kirito[2]];
export const build = caveShot(78, { crowdLook: [KH, 1],
  cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: -2.2, pose: t => { const k = K.ease(Math.min(1, Math.max(0, (t - 0.3) / 1.4)));
    const mid = Object.assign({}, KSTAND, { spine: [0.55, 0, 0], hipL: [-1.0, 0, -0.1], hipR: [-1.0, 0, 0.1], knL: [1.3, 0, 0], knR: [1.3, 0, 0], anL: [-0.3, 0, 0], anR: [-0.3, 0, 0] });
    return k < 0.5 ? mix(KSIT, mid, k * 2) : mix(mid, KSTAND, k * 2 - 1); } } },
  cam(c, t, A) { const p = K.ease(t / 2.6), d = [Math.sin(-2.2), Math.cos(-2.2)]; c.fov = 46; c.position.set(SPOT.kirito[0] + d[0] * 2.3 + 0.4, 0.45, SPOT.kirito[2] + d[1] * 2.3);
    c.lookAt(SPOT.kirito[0], 0.55 + 0.75 * p, SPOT.kirito[2]); } });
