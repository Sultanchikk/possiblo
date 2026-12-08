// c2 s33 (80.8-83.1 s, 69 f): medium from behind the parents at seat height: Kirito appears in the doorway in pajamas. D1 "Hey. Why aren't you asleep?"
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E);
  return { frames: 69, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t); const a = K.ease(Math.min(1, f / 18));
    camMove(camera, [[-0.05, 1.2, 1.45], [1.2, 1.0, -2.2]], [[-0.05, 1.2, 1.45], [1.2, 1.0, -2.2]], 0, 34);
    zeroPose(S.kid, KID_FRAME); S.kid.root.position.set(KID_DOOR[0] - 0.5 * (1 - a), 0, KID_DOOR[2]); S.kid.ground(0); S.kid.face({ lookY: 0.2, lookX: -0.3, sad: 0.3, blink: blinkAt(f, [40]) });
    S.dad.set({ neck: [0, 0.35 * K.ease(Math.min(1, Math.max(0, (f - 6) / 12))), 0] }); S.dad.face({ open: lip('dad_01', 80.8, 81.0, f), look: [0.5, 0] }); S.mom.face({ look: [0.6, 0], brow: -0.2 }); } };
}
