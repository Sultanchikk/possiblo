// c5 s50 (2.4 s): MS, low at Pipi's height, 35 mm, static. Pipi swims up and tugs his arm. PIPI @+0.5.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const KWP = t => ({ shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], hipL: [0.15 * Math.sin(t * 2), 0, -0.05], hipR: [-0.15 * Math.sin(t * 2), 0, 0.05], knL: [0.3, 0, 0], knR: [0.3, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
export const build = caveShot(72, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, focus: [2, 0.5, 3],
  cast: { kirito: { kind: 'kirito', float: true, yaw: Math.PI, at: KW, pose: KWP, face: () => ({ brow: 0, lookX: 0.5, lookY: -0.3 }) },
    pipi: { kind: 'pipi', float: true, yaw: t => -1.9, line: ['pipi_02', 0.5], face: () => ({ brow: -0.1 }),
      at: t => { const k = K.ease(Math.min(1, t / 0.9)); return [PIPI_W[0] + 1.4 * (1 - k), PIPI_W[1] + 0.03 * Math.sin(t * 3), PIPI_W[2] + 0.6 * (1 - k)]; },
      pose: t => ({ hipL: [0.3 * Math.sin(t * 6), 0, 0], hipR: [-0.3 * Math.sin(t * 6), 0, 0], shR: [-0.6, 0, -0.5] }) } },
  update(t, A) { const k = K.ease(Math.min(1, Math.max(0, (t - 0.7) / 0.4))); if (k <= 0) return; const e = new THREE.Vector3(); A.kirito.root.updateMatrixWorld(true); A.kirito.J.elL.getWorldPosition(e); A.kirito.J.wrL.getWorldPosition(new THREE.Vector3());
    const tug = 0.03 * Math.max(0, Math.sin((t - 1.1) * 9)) * (t > 1.1 && t < 1.8 ? 1 : 0); const w = new THREE.Vector3(); A.pipi.J.wrL.getWorldPosition(w); reach(A.pipi, ['shL', 'elL'], 'wrL', w.lerp(e.add(new THREE.Vector3(tug, -0.04, 0)), k)); A.pipi.curl('L', 0.7 * k); },
  cam(c) { c.fov = 38; c.position.set(KW[0] + 1.3, WATERY + 0.2, KW[2] - 1.35); c.lookAt(KW[0] + 0.4, -0.05, KW[2] + 0.1); } });
