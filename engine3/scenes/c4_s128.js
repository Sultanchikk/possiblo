// c4 s128 — Extreme low, 20 mm, static. He grips the hull of a sunken trawler.
import * as K from '/core/kit.js'; import { liftWorld, GRIP, KP } from '/scenes/lib/c4/lift5.js'; import { blendPose, UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const L = liftWorld(E);
  return { frames: 48, update(f) { const t = 60 + f / 30; L.B.update(t); const u = K.ease(Math.min(1, f / 24)); L.place(blendPose(UP.stand, GRIP, u)); L.k.curl('L', 0.4 + 0.5 * u); L.k.curl('R', 0.4 + 0.5 * u); L.k.face({ open: 1, lookY: -0.2 });
    camera.fov = FOV(20); camera.position.set(KP.x + 2.2, 0.12, KP.z + 1.6); camera.lookAt(KP.x - 0.6, 0.9, KP.z - 0.8); camera.updateMatrixWorld(); } }; }
