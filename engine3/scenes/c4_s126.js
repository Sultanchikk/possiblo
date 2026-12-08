// c4 s126 — MWS, low, 28 mm, static. CHALK pressure arrows "1,000 x" (post); he stands unbothered. M16.
import * as K from '/core/kit.js'; import { bottom } from '/scenes/lib/c4/bottom5.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const B = bottom(E, { rim: [-5, 2.0, -7] }); const k = B.k;
  return { frames: 105, update(f) { const t = 50 + f / 30; B.update(t); k.set(Object.assign({}, UP.stand, { head: [-0.05, 0.25 * Math.sin(t * 0.6), 0] })); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0.5, 0); k.ground(0); k.face({ open: 1, lookX: 0.2 * Math.sin(t * 0.6) }); k.curl('L', 0.3); k.curl('R', 0.3);
    camera.fov = FOV(28); camera.position.set(1.4, 0.45, 3.1); camera.lookAt(0, 1.05, 0); camera.updateMatrixWorld(); } }; }
