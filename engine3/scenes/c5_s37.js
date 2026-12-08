// c5 s37 (1.6 s): WS, the pool from inside the cave, 24 mm, static. Kirito dives; the surface closes. [SILENT] Lamps burn low.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSTAND, mix, yawTo } from '/scenes/lib/c5/stage.js'; const { THREE } = K;
const EY = yawTo(SPOT.edge, C5.POOL), F = [Math.sin(EY), Math.cos(EY)], T0 = 0.32, T1 = 0.78, WY = -0.38;
const CROUCH = Object.assign({}, KSTAND, { spine: [0.5, 0, 0], hipL: [-0.9, 0, -0.08], hipR: [-0.9, 0, 0.08], knL: [1.3, 0, 0], knR: [1.3, 0, 0], anL: [-0.4, 0, 0], anR: [-0.4, 0, 0], shL: [0.6, 0, -0.2], shR: [0.6, 0, 0.2] });
const DIVE = Object.assign({}, KSTAND, { shL: [-3.0, 0, 0.12], shR: [-3.0, 0, -0.12], elL: [0, 0, 0], elR: [0, 0, 0], neck: [0.2, 0, 0], hipL: [0.1, 0, 0], hipR: [0.1, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] });
let SP, sq;
export const build = caveShot(48, { caveOpts: { lampR: 4.8 }, halo: 0.7, crowdLook: [[C5.POOL[0], 0, C5.POOL[2]], 0.8],
  cast: { kirito: { kind: 'kirito', float: true, yaw: EY,
    at: t => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), d = 2.0 * u + (t > T1 ? (t - T1) * 0.8 : 0); const y = t < T1 ? 0.55 * Math.sin(u * Math.PI) * (1 - u) + (WY + 0.2) * u * u : WY - (t - T1) * 3.5;
      return [SPOT.edge[0] + F[0] * d, t < T0 ? 0 : y, SPOT.edge[2] + F[1] * d]; },
    rot: t => t < T0 ? 0.25 * t / T0 : 0.25 + 1.6 * K.ease(Math.min(1, (t - T0) / (T1 - T0))),
    pose: t => t < T0 ? mix(KSTAND, CROUCH, K.ease(t / T0)) : mix(CROUCH, DIVE, K.ease(Math.min(1, (t - T0) / 0.18))) } },
  setup(E) { SP = E.addParticles(400, { col: '#bfe4ee', soft: 0.5 }); const r = K.rnd(37); sq = []; for (let i = 0; i < 400; i++) { const a = r() * 6.283, s = 0.3 + r() * 1.4; sq.push([Math.cos(a) * s, 1.5 + r() * 3.2, Math.sin(a) * s, r() * 0.12, 0.012 + r() * 0.03]); } },
  post(t, A) { const ex = SPOT.edge[0] + F[0] * 2.0, ez = SPOT.edge[2] + F[1] * 2.0, a0 = t - T1;
    for (let i = 0; i < 400; i++) { const q = sq[i], a = a0 - q[3], y = WY + q[1] * a - 4.9 * a * a; SP.pos[i * 3] = ex + q[0] * a; SP.pos[i * 3 + 1] = Math.max(WY, y); SP.pos[i * 3 + 2] = ez + q[2] * a; SP.size[i] = q[4]; SP.alpha[i] = a > 0 && y > WY ? 0.85 : 0; }
    SP.commit(); if (a0 > 0) A.C.ripple(Math.min(1, a0 / 0.8)); A.kirito.root.visible = t < T1 + 0.35; },
  cam(c) { c.fov = 53; c.position.set(6.9, 1.25, 2.2); c.lookAt(2.8, -0.2, 5.6); } });
