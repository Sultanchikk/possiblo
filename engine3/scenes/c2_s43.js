// c2 s43 (104.4-106.2 s, 54 f): the hallway wall, wide: two long shadows slide across it from the front door. Static.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K; import { silent, HIDE } from '/scenes/lib/c2/night.js';
export async function build(E) {
  const { camera, G } = E; const S = silent(E); S.H.front.rotation.y = 1.2;
  return { frames: 54, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[1.0, 1.05, -2.25], [-1.2, 1.2, -3.5]], [[1.0, 1.05, -2.25], [-1.2, 1.2, -3.5]], 0, 62);
    S.shadows.forEach((d, i) => { d.position.x = -3.6 + Math.max(0, f - i * 9) * 0.07; d.scale.set(1.3, 1.2, 1); }); S.patch.visible = false; } };
}
