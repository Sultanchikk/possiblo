// c2 test: hush pose variants
import * as K from '/core/kit.js'; import { silent, HIDE } from '/scenes/lib/c2/night.js'; import { zeroPose } from '/scenes/lib/c2/night.js'; import { camMove } from '/scenes/lib/c2/brshots.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js';
const V = [[-0.35, 0.6, -2.3, 0], [-0.25, 0.75, -2.45, 0.3], [-0.45, 0.7, -2.4, 0.4], [-0.3, 0.55, -2.55, 0.5]];
export async function build(E) { const { camera, G } = E; const S = silent(E); const k = S.kid;
  return { frames: 4, update(f) { const [a, b, c, d] = V[f]; zeroPose(k, { neck: [0.12, 0, 0], shL: [a, d, b], shR: [a, -d, -b], elL: [c, 0.5, 0], elR: [c, -0.5, 0] }); k.ground(0);
    camMove(camera, [[2.75, 0.92, -2.62], [HIDE[0], 1.16, HIDE[1]]], [[2.75, 0.92, -2.62], [HIDE[0], 1.16, HIDE[1]]], 0, 34); k.face({ lookX: -0.9, wide: 0.8 }); } };
}
