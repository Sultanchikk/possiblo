// c2 s42 (102.4-104.4 s, 60 f): SILENT SCENE. Hallway, low at Kirito's height, wide: he pads out of the kitchen in his socks; headlights sweep across the wall; he stops. Static.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K; import { silent, HIDE } from '/scenes/lib/c2/night.js';
export async function build(E) {
  const { camera, G } = E; const S = silent(E, { parents: true }); S.H.door.rotation.y = 0.3; const k = S.kid;
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t); const u = Math.min(1, f / 30);
    camMove(camera, [[-1.6, 0.85, -2.6], [2.2, 1.0, -2.9]], [[-1.6, 0.85, -2.6], [2.2, 1.0, -2.9]], 0, 50);
    zeroPose(k, u < 1 ? walk(u * 8, 0.45) : { ...KID_POSES.stand, neck: [0, 0.9 * K.ease(Math.min(1, (f - 30) / 8)), 0] }); k.root.position.set(1.25 + 0.9 * K.ease(u), 0, -2.75); k.root.rotation.y = Math.PI / 2 * (u < 1 ? 1 : 1); k.ground(0);
    S.sweep(Math.max(0, (f - 26) / 34)); k.face({ lookX: f > 32 ? 1 : 0, lookY: 0, wide: f > 32 ? 0.6 : 0, blink: blinkAt(f, [12]) }); } };
}
