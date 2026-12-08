// c5 s51 (2.4 s): CU on Pipi, from Kirito's height looking down, 50 mm, static. Pipi looks up at him, hopeful. (PIPI continues.)
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const KWP = t => ({ shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], hipL: [0.15 * Math.sin(t * 2), 0, -0.05], hipR: [-0.15 * Math.sin(t * 2), 0, 0.05], knL: [0.3, 0, 0], knR: [0.3, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
export const build = caveShot(72, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, halo: 0.4, focus: [2, 0.5, 3.5], key: { at: [PIPI_W[0] - 0.3, 0.1, PIPI_W[2] - 0.6], r: 2 },
  cast: { kirito: { kind: 'kirito', float: true, yaw: Math.PI, at: KW, pose: KWP },
    pipi: { kind: 'pipi', float: true, yaw: -2.1, at: t => [PIPI_W[0], PIPI_W[1] + 0.03 * Math.sin(t * 3), PIPI_W[2]], line: ['pipi_02', -1.9], face: () => ({ brow: -0.15, look: [-0.3, 0.6] }),
      pose: t => ({ neck: [-0.3, 0, 0], head: [-0.3, 0.3, 0], hipL: [0.3 * Math.sin(t * 4), 0, 0], hipR: [-0.3 * Math.sin(t * 4), 0, 0] }) } },
  cam(c, t, A) { const h = A.head('pipi'), k = A.head('kirito'); c.fov = 27; c.position.set(k.x + 0.25, k.y + 0.05, k.z - 0.15); c.lookAt(h.x, h.y + 0.04, h.z); } });
