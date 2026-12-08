// c2 s32 (79.8-80.8 s, 30 f): insert, the upload bar: 34%. Static.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E, { kid: false }); S.lt.grp.updateMatrixWorld(true); const c = new THREE.Vector3(); S.lt.screenMesh.getWorldPosition(c);
  return { frames: 30, update(f) { const t = f / 30 + 2; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[c.x + 0.05, c.y + 0.02, c.z + 0.34], [c.x + 0.02, c.y - 0.04, c.z]], [[c.x + 0.05, c.y + 0.02, c.z + 0.33], [c.x + 0.02, c.y - 0.04, c.z]], f / 29, 30); } };
}
