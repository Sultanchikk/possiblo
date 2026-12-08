// c2 s40 (96.6-100.2 s, 108 f): close, Mom over Kirito, soft light: she holds his head a moment. Slow push-in. M3 "We'll tell you everything tomorrow. Promise."
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E); S.lt.setOpen(0); S.lt.sm.uniforms.uOn.value = 0; G.uPLc.value[1].set(0, 0, 0); zeroPose(S.kid, KID_POSES.stand); S.kid.ground(0);
  const m = S.mom; zeroPose(m, { ...ADULT_POSES.stand, spine: [0.28, 0, 0], neck: [0.3, 0, 0], shL: [-0.45, 0, -0.3], shR: [-0.45, 0, 0.3], elL: [-1.3, 0, 0], elR: [-1.3, 0, 0] });
  m.root.position.set(KID_DOOR[0] + 0.13, 0, -1.6); S.kid.root.position.z = -2.03; m.root.rotation.y = Math.PI; m.ground(0); matte(E, [m.root, S.kid.root]);
  return { frames: 108, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t);
    camMove(camera, [[0.3, 1.36, -1.8], [1.45, 1.28, -1.84]], [[0.5, 1.36, -1.81], [1.45, 1.28, -1.84]], f / 107, 32);
    m.face({ open: lip('mom_03', 96.6, 96.7, f), look: [0, -0.7], brow: 0.15, blink: blinkAt(f, [80]) }); S.kid.face({ lookY: 0.7, lookX: 0, sad: 0.25, blink: blinkAt(f, [30, 95]) }); } };
}
