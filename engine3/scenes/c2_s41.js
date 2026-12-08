// c2 s41 (100.2-102.4 s, 66 f): insert: the laptop reopened; the bar still at 34%. Static. N-K "The upload reaches thirty-four percent."
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E, { kid: false }); S.lt.grp.updateMatrixWorld(true); const c = new THREE.Vector3(); S.lt.screenMesh.getWorldPosition(c);
  return { frames: 66, update(f) { const t = f / 30 + 5; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[c.x - 0.22, c.y + 0.05, c.z + 0.3], [c.x, c.y - 0.03, c.z]], [[c.x - 0.2, c.y + 0.04, c.z + 0.26], [c.x, c.y - 0.03, c.z]], f / 65, 32); } };
}
