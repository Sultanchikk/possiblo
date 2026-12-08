// c2 s39 (94.6-96.6 s, 60 f): medium, soft light, low: a pause; Mom gets up, crosses and kisses the top of his head. Rain shadows on the wall. Static.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E); S.lt.setOpen(0); S.lt.sm.uniforms.uOn.value = 0; G.uPLc.value[1].set(0, 0, 0); zeroPose(S.kid, KID_POSES.stand); S.kid.ground(0);
  const A = V3([0.55, 0, -0.9]), B = V3([KID_DOOR[0] + 0.13, 0, KID_DOOR[2] + 0.42]);
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); const u = Math.min(1, f / 34), b = K.ease(Math.min(1, Math.max(0, (f - 34) / 18)));
    camMove(camera, [[-1.4, 0.95, -0.9], [1.0, 1.05, -1.95]], [[-1.4, 0.95, -0.9], [1.0, 1.05, -1.95]], 0, 36);
    const m = S.mom; zeroPose(m, u < 1 ? walk(u * 9, 0.5) : { ...ADULT_POSES.stand, spine: [0.45 * b, 0, 0], neck: [0.35 * b, 0, 0], shL: [-0.6 * b, 0, -0.06], shR: [-0.6 * b, 0, 0.06], elL: [-0.6 * b, 0, 0], elR: [-0.6 * b, 0, 0] });
    m.root.position.lerpVectors(A, B, K.ease(u)); m.root.rotation.y = Math.PI + 0.25; m.ground(0);
    S.kid.face({ lookY: 0.4 * b - 0.3, sad: 0.4, blink: blinkAt(f, [45]), open: 1 - 0.6 * b }); m.face({ look: [0, -0.5], brow: 0.15 }); S.dad.face({ look: [0.6, 0] }); } };
}
