// c4 s92 — WS, against a cliff, low, 24 mm, static. YEAR 7 (COUNTER in post). No crack to hide in; the shark turns toward him.
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { cliff: true }); const k = A.k;
  return { frames: 48, update(f) { const t = 120 + f / 30; A.update(t); const u = K.ease(Math.min(1, f / 40));
    k.set(Object.assign({}, UP.stand, { shL: [0.2, 0, -0.5], shR: [0.2, 0, 0.5], spine: [-0.1, 0, 0], neck: [-0.1, 0.25, 0] })); k.root.position.set(4.0, 0, CLIFF_Z + 0.35); k.root.rotation.set(0, 0, 0); k.ground(0); k.face({ open: 1, lookX: 0.4 });
    A.sharkAt([-6 + 3 * u, 2.6, 7 - 1 * u], -0.3 - 0.95 * u, t, { amp: 1.1 });
    camera.fov = FOV(24); camera.position.set(7.6, 0.45, CLIFF_Z + 4.6); camera.lookAt(2.6, 1.5, CLIFF_Z + 1.6); camera.updateMatrixWorld(); } };
}
