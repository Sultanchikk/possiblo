// c5 s27 (1.5 s): WS, low, behind Kirito, 35 mm, static. Reverse: all of them looking at him; he sits in the centre, a silhouette. N6a.
// For this reverse the crowd is re-seated in two rows on an arc facing him (the wide master spreads them round the cave,
// which reads as empty from behind him); the key lights their faces, not him.
import * as K from '/core/kit.js'; import { caveShot, SPOT, KSIT, yawTo } from '/scenes/lib/c5/stage.js';
const KP = SPOT.kirito, KH = [KP[0], 1.0, KP[2]], CC = [-0.6, 0, -3.6], D = [CC[0] - KP[0], CC[2] - KP[2]], L = Math.hypot(...D), U = [D[0] / L, D[1] / L];
const A0 = Math.atan2(U[0], U[1]);
export const build = caveShot(45, { crowdLook: [KH, 1], key: { at: [KP[0] + U[0] * 3.0, 1.7, KP[2] + U[1] * 3.0], col: '#ffb060', r: 5 },
  cast: { kirito: { kind: 'kirito', at: KP, yaw: A0, pose: () => KSIT, sink: 0.05 } },
  setup(E, A) { const n = A.crowd.length, front = Math.ceil(n / 2);
    A.crowd.forEach((P, i) => { const row = i < front ? 0 : 1, j = row ? i - front : i, m = row ? n - front : front;
      const a = A0 + (j / (m - 1) - 0.5) * (row ? 1.5 : 1.2) + (row ? 0.07 : 0), r = row ? 4.3 : 3.0;
      const x = KP[0] + Math.sin(a) * r, z = KP[2] + Math.cos(a) * r; P.root.position.set(x, 0, z); P.root.rotation.y = yawTo([x, 0, z], KP); P.ground(0); P.root.traverse(o => { o.frustumCulled = false; }); }); },
  cam(c, t) { const b = 2.3 + 0.04 * t, sd = 0.75; c.fov = 40; c.position.set(KP[0] - U[0] * b + U[1] * sd, 0.8, KP[2] - U[1] * b - U[0] * sd); c.lookAt(KP[0] + U[0] * 3.2, 0.55, KP[2] + U[1] * 3.2); } });
