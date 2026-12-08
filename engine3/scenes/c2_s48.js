// c2 s48 (114.8-120.0 s, 156 f): exterior, high and wide: the house in the rain, the car's headlights still on in the drive. Slow crane up. Cut to black at 119.0 (f 126).
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const X = nightExt(E, { car: true });
  return { frames: 156, update(f) { const t = f / 30; G.uTime.value = t; X.update(t);
    camMove(camera, [[-6, 5, 22], [2, 1.0, 3]], [[-7, 12, 25], [2, 0.5, 3]], f / 125, 42); scene.visible = f < 126; } };
}
