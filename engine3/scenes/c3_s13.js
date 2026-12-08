// c3 s13 (2.0 s): same angle as s12, closer, slow push-in. He clutches his ears. Chalk depth counter (post) ticks to 10 m.
// N3a "Ten meters."
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; import { KP } from '/scenes/lib/c3/props.js'; const { THREE } = K;
export const depthS13 = t => 9.0 + t * 2.0;
export async function build(E) {
  const { camera, G } = E; const S = fallSet(E); S.pose('ears'); camera.fov = 42;
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = 66 + t; const d = depthS13(t); S.update(t + 4, d, { vfall: 2.0 });
    S.k.face({ open: 0.55, sad: 0.6, lookY: 0.3, mouth: 0.15 });
    const z = 1.6 - 0.35 * K.ease(f / 59); camera.position.set(X + 0.3, -d + 2.0 + 0.1 * z, Z + z); camera.lookAt(X, -d + 0.75, Z); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
