// c4 s138 — MCU, Kirito, low, 50 mm, static. D09 "At the bottom."
import * as K from '/core/kit.js'; import { talk, camKir } from '/scenes/lib/c4/talk5.js'; import { lip } from '/scenes/lib/c4/lips4.js';
export async function build(E) { const { camera } = E; const T = talk(E);
  return { frames: 33, update(f) { const t = 404 + f / 30; T.update(t, camera, { kmouth: lip('D09', f - 3) }); camKir(T, camera); } }; }
