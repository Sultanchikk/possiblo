// c2 s30 (75.8-77.6 s, 54 f): wide exterior, night, low: the same house in rain, one window lit. Slow push-in.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const X = nightExt(E);
  return { frames: 54, update(f) { const t = f / 30; G.uTime.value = t; X.update(t);
    camMove(camera, [[3.5, 0.7, 17], [1.2, 2.0, 0]], [[3.2, 0.72, 15.6], [1.3, 2.0, 0]], f / 53, 40); } };
}
