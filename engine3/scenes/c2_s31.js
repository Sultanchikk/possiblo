// c2 s31 (77.6-79.8 s, 66 f): wide kitchen, one lamp: Dad typing, Mom beside him; rain on the window. Slow push-in.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E, { kid: false }); S.lt.grp.position.x = PLAN.table[0] - 0.35;   // laptop squarely in front of Dad so both hands reach the keys
  return { frames: 66, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[-2.1, 1.75, 1.9], [0.0, 0.9, -0.6]], [[-1.8, 1.65, 1.6], [0.0, 0.9, -0.6]], f / 65, 42);
    const ty = Math.sin(t * 13) * 0.07, tz = Math.sin(t * 9 + 1) * 0.06;   // typing: the hands hop over the keys, out of phase
    S.dad.set({ shL: [-0.9, 0, 0.45 + tz * 0.5], shR: [-0.9, 0, -0.45 + tz * 0.5], elL: [-0.8 + Math.max(0, ty), 0, 0], elR: [-0.8 + Math.max(0, -ty), 0, 0] });
    S.dad.face({ look: [0, -0.5], blink: blinkAt(f, [30]) }); S.mom.face({ look: [-0.5, -0.4], brow: -0.2, blink: blinkAt(f, [50]) }); } };
}
