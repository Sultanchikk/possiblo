// c5 s49 (1.4 s): CU on Kirito, low, 50 mm, static. The grin starts to fade (eyes drop, brows ease).
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const KWP = t => ({ shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], hipL: [0.15 * Math.sin(t * 2), 0, -0.05], hipR: [-0.15 * Math.sin(t * 2), 0, 0.05], knL: [0.3, 0, 0], knR: [0.3, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
export const build = caveShot(42, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, glow: 0.45, halo: 0.3, focus: [1.5, 0.5, 2.5], key: { at: [KW[0] + 0.4, WATERY + 0.05, KW[2] - 0.7], col: '#7fc6e6', r: 2.2 },
  cast: { kirito: { kind: 'kirito', float: true, yaw: Math.PI, at: KW, pose: KWP, face: t => { const k = K.ease(Math.min(1, t / 1.2)); return { brow: 0.12 * k, lookY: 0.4 - 0.7 * k }; } } },
  cam(c, t, A) { const h = A.head('kirito'); c.fov = 27; c.position.set(h.x + 0.25, h.y - 0.22, h.z - 1.5); c.lookAt(h.x, h.y + 0.05, h.z); } });
