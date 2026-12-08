// c4 s142 — CU, Nalu, 85 mm, slow push-in. He smiles. M20.
import * as K from '/core/kit.js'; import { talk, camNalu } from '/scenes/lib/c4/talk5.js';
export async function build(E) { const { camera } = E; const T = talk(E);
  return { frames: 129, update(f) { const t = 414 + f / 30; const s = K.ease(Math.max(0, Math.min(1, (f - 25) / 40))); T.update(t, camera, { nsmile: s, nbrow: -0.1 * s, nlook: [0.05, 0.35] }); camNalu(T, camera, { mm: 85, d: 1.9, push: 0.35 * K.ease(f / 128) }); } }; }
