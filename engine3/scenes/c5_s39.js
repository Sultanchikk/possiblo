// c5 s39 (1.8 s): low angle on Nalu, 28 mm, slow push-in. The water goes still. He stands up. [SILENT] (bone drum, one beat)
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, mix, yawTo } from '/scenes/lib/c5/stage.js';
const N = [4.3, 0, 2.6], NY = yawTo(N, C5.POOL); let y0 = null;
export const build = caveShot(54, { caveOpts: { lampR: 4.8 }, halo: 0.7, key: { at: [N[0] + 0.8, 0.5, N[2] - 0.6], r: 2.6 },
  cast: { nalu: { kind: 'nalu', at: N, yaw: NY, face: () => ({ brow: 0.15 }),
    pose: (t, A) => { if (y0 === null) y0 = A.nalu.J.hips.position.y; const k = K.ease(Math.min(1, Math.max(0, (t - 0.5) / 1.0)));
      const ST = Object.assign({}, C5.POSES.stand, { y: y0, spine: [0, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], hipL: [0, 0, 0], hipR: [0, 0, 0], knL: [0, 0, 0], knR: [0, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0] });
      const MID = Object.assign({}, ST, { y: y0 * 0.75, spine: [0.6, 0, 0], hipL: [-1.1, 0, 0.1], hipR: [-1.1, 0, -0.1], knL: [1.5, 0, 0], knR: [1.5, 0, 0], anL: [-0.3, 0, 0], anR: [-0.3, 0, 0] });
      return k < 0.5 ? mix(C5.POSES.sitCross, MID, k * 2) : mix(MID, ST, k * 2 - 1); } } },
  cam(c, t, A) { const p = K.ease(t / 1.8), d = [Math.sin(NY), Math.cos(NY)], D = 3.2 - 0.5 * p; c.fov = 46;
    c.position.set(N[0] + d[0] * D + d[1] * 0.8, 0.35, N[2] + d[1] * D - d[0] * 0.8); c.lookAt(N[0], 0.9, N[2]); } });
