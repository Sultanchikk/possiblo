// c2 s38 (92.4-94.6 s, 66 f): close on Kirito, low, looking up. He looks down; slow push-in. K3 "You always say that."
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E); zeroPose(S.kid, KID_FRAME); S.kid.ground(0); matte(E, [S.kid.root]);
  return { frames: 66, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[1.2, 0.88, -1.3], [1.45, 1.22, -2.3]], [[1.22, 0.9, -1.55], [1.45, 1.22, -2.3]], f / 65, 30);
    S.kid.face({ mouth: lip('kirito_kid_03', 92.4, 92.6, f), lookX: -0.2, lookY: f < 30 ? 0.2 : -0.6, sad: 0.4, blink: blinkAt(f, [20]) }); } };
}
