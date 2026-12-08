// c5 s45 (1.8 s): low angle from the water surface, 24 mm, static. Next night. Kirito surfaces into the cave, a black stone in his fist,
// grinning (his face set has no smile: eyes up, brows level). Chalk "NEXT NIGHT" in post.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const KWP = t => ({ shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], hipL: [0.15 * Math.sin(t * 2), 0, -0.05], hipR: [-0.15 * Math.sin(t * 2), 0, 0.05], knL: [0.3, 0, 0], knR: [0.3, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
let S, put, SP, sq;
export const build = caveShot(54, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, focus: [1.5, 0.5, 2],
  cast: { kirito: { kind: 'kirito', float: true, yaw: Math.PI, at: t => [KW[0], KW[1] - 1.1 * (1 - K.ease(Math.min(1, t / 0.45))) + 0.04 * Math.sin(t * 3), KW[2]], face: () => ({ brow: 0, lookY: 0.4 }),
    pose: t => { const k = K.ease(Math.min(1, Math.max(0, (t - 0.3) / 0.5))); return Object.assign(KWP(t), { shR: [-0.9 - 1.5 * k, 0, 0.4 - 0.1 * k], elR: [-0.9 + 0.5 * k, 0, 0], neck: [-0.2, 0, 0], head: [-0.15, 0, 0] }); } } },
  setup(E, A) { S = stone(E.scene); put = inHand(A.kirito, S); A.kirito.curl('R', 0.85); SP = E.addParticles(300, { col: '#bfe4ee', soft: 0.5 }); const r = K.rnd(45); sq = []; for (let i = 0; i < 300; i++) { const a = r() * 6.283, s = 0.3 + r() * 1.2; sq.push([Math.cos(a) * s, 1.0 + r() * 2.4, Math.sin(a) * s, r() * 0.15, 0.012 + r() * 0.025]); } },
  post(t, A) { put(); A.C.ripple(Math.min(1, t / 1.2));
    for (let i = 0; i < 300; i++) { const q = sq[i], a = t - 0.15 - q[3], y = WATERY + q[1] * a - 4.9 * a * a; SP.pos[i * 3] = KW[0] + q[0] * a; SP.pos[i * 3 + 1] = Math.max(WATERY, y); SP.pos[i * 3 + 2] = KW[2] + q[2] * a; SP.size[i] = q[4]; SP.alpha[i] = a > 0 && y > WATERY ? 0.8 : 0; }
    SP.commit(); },
  cam(c) { c.fov = 53; c.position.set(KW[0] + 0.45, WATERY + 0.13, KW[2] - 1.25); c.lookAt(KW[0] - 0.05, 0.35, KW[2] + 0.5); } });
