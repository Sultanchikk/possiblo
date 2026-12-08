// c4 s112 — CU, the shark's snout drifting, 85 mm, slow push-in. CHALK dots + "HUNDREDS" in post (dots placed from snout points exported as screen coords).
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { nose, onShark } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { hero: null }); E.G.uFogEnd.value = 40;
  return { frames: 108, update(f) { const t = 220 + f / 30, u = f / 107; A.update(t);
    nose(A, [0.4 * u, 3.0 + 0.1 * u, -6], -Math.PI / 2 + 0.6, t * 0.1, { amp: 0.03, jaw: 0.3, roll: Math.PI, pitch: 0.05 });
    const N = onShark(A, 0.455, 0, 0); camera.fov = FOV(85); camera.position.set(N.x + 5.5 - 1.2 * K.ease(u), N.y - 0.6, N.z + 4.5 - 0.8 * K.ease(u)); camera.lookAt(N.x - 0.2, N.y, N.z); camera.updateMatrixWorld(); } };
}
