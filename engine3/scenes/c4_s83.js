// c4 s83 — Low, past his shoulder, looking up, 24 mm, static. A shadow passes over him; then a fin.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k;
  return { frames: 75, update(f) { const t = 50 + f / 30; A.update(t); const x = -26 + f * 0.55;
    A.sharkAt([x, 7.5, -1.5], -0.1, t, { amp: 1.2 }); const g = K.ease(Math.min(1, Math.max(0, (f - 20) / 20)));
    k.set(Object.assign({}, UP.stand, { neck: [-0.55 * g, 0.1, 0], head: [-0.35 * g, 0, 0] })); k.root.rotation.y = Math.PI; k.ground(0); k.face({ open: 1, lookY: 0.6 * g });
    camera.fov = FOV(24); camera.position.set(0.35, 1.3, 0.55); camera.lookAt(-0.6, 4.5, -2.2); camera.updateMatrixWorld(); } };
}
