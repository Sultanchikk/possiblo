// c3 s45 (1.6 s): insert, top-down on his lap, static. A second fish slaps down on the first. Sound: wet slap.
// M2 "He brings you a fish every morning, because you can't catch your own."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's45', { kid: 'edge', toa: 'water', focus: EDGE }); const f1 = fishMesh(), f2 = fishMesh(); E.scene.add(f1, f2); E.scene.updateMatrixWorld(true);
  const lap = S.k.J.hips.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.13, 0.2));
  return { frames: 48, update(f) {
    f1.position.copy(lap); f1.rotation.set(0, 0.5, 0); const d = Math.min(1, f / 9); f2.position.copy(lap).add(new THREE.Vector3(0.02, 0.03 + 0.5 * (1 - d), 0.02)); f2.rotation.set(0, -0.3, f < 9 ? 0.3 : 0.05 * Math.sin(f));
    S.update(f); S.cam([lap.x + 0.05, lap.y + 0.55, lap.z + 0.5], [lap.x, lap.y, lap.z], 40, EDGE);
  } };
}
