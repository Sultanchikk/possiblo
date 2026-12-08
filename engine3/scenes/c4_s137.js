// c4 s137 — MCU, Nalu, 50 mm, static. D08 "Where have you been?"
import * as K from '/core/kit.js'; import { talk, camNalu } from '/scenes/lib/c4/talk5.js'; import { lip } from '/scenes/lib/c4/lips4.js';
export async function build(E) { const { camera } = E; const T = talk(E);
  return { frames: 42, update(f) { const t = 402 + f / 30; T.update(t, camera, { nopen: lip('D08', f - 3), nbrow: 0.3, nlook: [0.05, 0.35] }); camNalu(T, camera); } }; }
