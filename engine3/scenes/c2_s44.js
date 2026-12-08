// c2 s44 (106.2-107.8 s, 48 f): close on Kirito, low: back pressed to the door, both hands over his mouth. Total stillness, only his chest moves. Static.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K; import { silent, HIDE } from '/scenes/lib/c2/night.js';
export async function build(E) {
  const { camera, G } = E; const S = silent(E); const k = S.kid; matte(E, [k.root]);
  return { frames: 48, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[2.75, 0.92, -2.62], [HIDE[0], 1.16, HIDE[1]]], [[2.75, 0.92, -2.62], [HIDE[0], 1.16, HIDE[1]]], 0, 34);
    zeroPose(k, { neck: [0.12, 0, 0], shL: [-0.45, 0.55, 0.7], shR: [-0.45, -0.55, -0.7], elL: [-2.4, 0.5, 0], elR: [-2.4, -0.5, 0], spine: [-0.06 + Math.sin(t * 7) * 0.015, 0, 0] }); k.ground(0); k.face({ lookX: -0.9, lookY: 0.1, wide: 0.8, blink: 0 }); } };
}
