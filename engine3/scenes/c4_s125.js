// c4 s125 — EWS, low, 24 mm, slow pull-out. The bottom: a black plain; his silhouette alone against the far glow.
import * as K from '/core/kit.js'; import { bottom } from '/scenes/lib/c4/bottom5.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const B = bottom(E, { rim: [-22, 2.5, -18] }); const k = B.k; E.G.uFogEnd.value = 30;
  return { frames: 69, update(f) { const t = 46 + f / 30, u = K.ease(f / 68); B.update(t); k.set(UP.stand); k.root.position.set(0, 0, 0); k.root.rotation.set(0, Math.PI + 0.3, 0); k.ground(0);
    camera.fov = FOV(24); camera.position.set(1.2 + 1.5 * u, 0.25, 4 + 6 * u); camera.lookAt(-0.4, 1.0, -6); camera.updateMatrixWorld(); } }; }
