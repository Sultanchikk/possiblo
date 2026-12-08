// c2 s37 (89.2-92.4 s, 96 f): medium on Dad, a tired smile. Static. D2 "We're not fighting. It's just work."
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E); matte(E, [S.dad.root]); S.lt.setOpen(0); S.lt.sm.uniforms.uOn.value = 0; G.uPLc.value[1].set(0, 0, 0);
  return { frames: 96, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t);
    camMove(camera, [[-0.35, 1.25, -1.35], [-0.55, 1.18, 0.45]], [[-0.35, 1.25, -1.35], [-0.55, 1.18, 0.45]], 0, 30);
    S.dad.set({ neck: [0, 0.3, 0], shL: [-0.5, 0, 0.05], shR: [-0.5, 0, -0.05] }); S.dad.face({ open: lip('dad_02', 89.2, 89.5, f), look: [0.3, 0.1], brow: 0.2, tense: 0, blink: blinkAt(f, [20, 70]) }); } };
}
