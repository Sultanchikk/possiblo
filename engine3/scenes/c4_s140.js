// c4 s140 — MCU, Kirito, 50 mm, static. He nods.
import * as K from '/core/kit.js'; import { talk, camKir } from '/scenes/lib/c4/talk5.js';
export async function build(E) { const { camera } = E; const T = talk(E);
  return { frames: 30, update(f) { const t = 408 + f / 30; const nod = f > 6 && f < 24 ? Math.sin((f - 6) / 18 * Math.PI) : 0; T.update(t, camera, { nod }); camKir(T, camera); } }; }
