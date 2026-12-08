// c2 s35 (84.4-87.0 s, 78 f): medium on Mom: she closes the laptop; the screen light dies on her face. M2 "Go to bed, sweetie. It's late."
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E); matte(E, [S.mom.root]); const I1 = G.uPLc.value[1].clone();
  return { frames: 78, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t); const c = K.ease(Math.min(1, Math.max(0, (f - 4) / 18)));
    camMove(camera, [[0.55, 1.25, -1.35], [0.05, 1.18, 0.45]], [[0.5, 1.25, -1.2], [0.05, 1.18, 0.45]], f / 77, 30);
    S.lt.setOpen(1.9 * (1 - c) + 0.0); S.lt.sm.uniforms.uOn.value = 1 - c; G.uPLc.value[1].copy(I1).multiplyScalar(1 - c);
    S.mom.set({ shL: [-0.75 - 0.3 * Math.sin(c * Math.PI), 0, -0.25], elL: [-0.85, 0, 0], neck: [0.05, -0.3 * K.ease(Math.min(1, Math.max(0, (f - 20) / 15))), 0] });
    S.mom.face({ open: lip('mom_02', 84.4, 84.6, f), look: [-0.4 + 0.9 * Math.min(1, f / 25), -0.1], brow: 0.1, blink: blinkAt(f, [55]) }); S.dad.face({ look: [0.5, 0] }); } };
}
