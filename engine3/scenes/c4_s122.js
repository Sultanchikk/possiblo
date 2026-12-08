// c4 s122 — THE LANDING FRAME, level 5, frozen: 12 frames of stillness before he lands (only snow drifts).
import * as K from '/core/kit.js'; import { landing4, landingCam } from '/scenes/lib/c4/landing4.js'; import { UP } from '/scenes/lib/c4/hero4.js';
export async function build(E) { const W = landing4(E, { level: 4, at: [-0.7, 0, -0.35], yaw: 1.35 });
  return { frames: 12, update(f) { W.update(40 + f / 90); W.place(UP.stand, 30); landingCam(E.camera, 0, f); } }; }
