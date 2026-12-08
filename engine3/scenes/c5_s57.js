// c5 s57 (2.4 s): CU on the old woman, 85 mm, static. She looks up at him. (OLD finishes over it.)
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const L = [3.04, 0.25, -2.0], ky = yawTo(OLDL, KW), ly = yawTo(OLDL, L) + 0.25;
export const build = caveShot(72, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, halo: 0.4, focus: OLDL,
  cast: { old: { lap: true, kind: 'old_woman', at: OLDL, yaw: ly, line: ['old_woman_01', -2.5], pose: () => Object.assign({}, C5.POSES.sitCross, { spine: [0.3, 0, 0] }),
    face: t => { const k = K.ease(Math.min(1, Math.max(0, (t - 0.4) / 0.6))); return { look: [0.3 * k, -0.7 + 0.9 * k], brow: 0.1 + 0.1 * k }; } } },
  update(t, A) { const k = K.ease(Math.min(1, Math.max(0, (t - 0.4) / 0.6))), w = Math.atan2(Math.sin(ky - ly), Math.cos(ky - ly));
    A.old.J.neck.rotation.set(0.3 - 0.4 * k, w * 0.35 * k, 0); A.old.J.head.rotation.set(0.15 - 0.3 * k, w * 0.35 * k, 0); },
  cam(c, t, A) { const h = A.head('old'), d = [Math.sin(ky), Math.cos(ky)]; c.fov = 16; c.position.set(h.x + d[0] * 2.4 + d[1] * 0.4, h.y + 0.15, h.z + d[1] * 2.4 - d[0] * 0.4); c.lookAt(h.x, h.y + 0.04, h.z); } });
