// c5 s48 (1.6 s): his point of view, 50 mm, static. An old man meets his eyes and looks away.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const OM = OLDMAN, CAM = [KW[0], 0.32, KW[2] - 0.2];
export const build = caveShot(48, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, focus: OM,
  cast: { old: { kind: 'crowdM', opts: { age: 2, hair: '#d2ccc4', hairS: '#77716e', m: 0.3, beard: 'short', beardCol: '#cfc9c1', beardS: '#86807a', browCol: '#d6d1ca' }, at: OM, yaw: yawTo(OM, CAM) - 0.15,
    pose: () => C5.POSES.sitCross, face: t => ({ brow: 0.25, tense: 0.4, look: t < 0.8 ? [0, 0] : [-0.8, -0.4] }) } },
  update(t, A) { const k = K.ease(Math.min(1, Math.max(0, (t - 0.85) / 0.4))); A.old.J.head.rotation.set(0.25 * k, -0.7 * k, 0); A.old.J.neck.rotation.set(0.1 * k, -0.2 * k, 0); },
  cam(c, t, A) { const h = A.head('old'); c.fov = 27; c.position.set(...CAM); c.lookAt(h.x, h.y - 0.05, h.z); } });
