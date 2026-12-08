// c4 s141 — MCU, Nalu, 50 mm, static. D11 "Nobody's ever gone that far. Not even me."
import * as K from '/core/kit.js'; import { talk, camNalu } from '/scenes/lib/c4/talk5.js'; import { lip } from '/scenes/lib/c4/lips4.js';
export async function build(E) { const { camera } = E; const T = talk(E);
  return { frames: 105, update(f) { const t = 410 + f / 30; T.update(t, camera, { nopen: lip('D11', f - 3), nbrow: f > 60 ? 0.1 : -0.2, nlook: [f > 70 ? -0.2 : 0.05, f > 70 ? 0.0 : 0.35] }); camNalu(T, camera, { push: 0.1 }); } }; }
