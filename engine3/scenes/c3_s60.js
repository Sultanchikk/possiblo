// c3 s60 (3.0 s): top-down, night, one lamp, very slow push-in. Both boys asleep on one mat, Toa's arm over Kirito's face.
// Sound: Toa snoring. M6a "For the first time since that night, you sleep until morning."
import * as K from '/core/kit.js'; import { sleepSet, MAT } from '/scenes/lib/c3/sleep.js';
export async function build(E) {
  const S = sleepSet(E, 's60');
  return { frames: 90, update(f) { const z = 2.6 - 0.35 * K.ease(f / 89); S.update(f, S.zz(f)); S.fill(); S.cam([MAT[0] + 0.04, z, MAT[2] + 0.06], [MAT[0] + 0.02, 0, MAT[2]], 34, MAT); } };
}
