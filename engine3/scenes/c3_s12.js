// c3 s12 (2.0 s): vertical, looking steeply down on him (front, 50 degrees), wide lens; the camera falls with him. Feet first, arms up,
// bubbles streaming from his nose and pajama top; the anchor drags him down into the dark.
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; const { THREE } = K;
export const depthS12 = t => 5 + t * 2.4;
export async function build(E) {
  const { camera, G } = E; const S = fallSet(E); camera.fov = 50; 
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = 64 + t; const d = depthS12(t); S.update(t + 2, d, { vfall: 2.4 });
    S.k.face({ open: 1, wide: 0.7, lookY: 0.9, mouth: 0 });
    camera.position.set(X + 0.4, -d + 2.6 + Math.sin(t * 2) * 0.05, Z + 1.9); camera.lookAt(X, -d + 0.1, Z); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
