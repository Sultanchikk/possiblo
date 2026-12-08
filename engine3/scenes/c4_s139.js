// c4 s139 — MCU, Nalu, 50 mm, push-in. D10 "...All the way down?"
import * as K from '/core/kit.js'; import { talk, camNalu } from '/scenes/lib/c4/talk5.js'; import { lip } from '/scenes/lib/c4/lips4.js';
export async function build(E) { const { camera } = E; const T = talk(E);
  return { frames: 48, update(f) { const t = 406 + f / 30; T.update(t, camera, { nopen: lip('D10', f - 6), nbrow: -0.3, nlook: [0.05, 0.35] }); camNalu(T, camera, { push: 0.25 * K.ease(f / 47) }); } }; }
