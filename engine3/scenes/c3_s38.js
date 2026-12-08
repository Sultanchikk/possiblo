// c3 s38 (1.2 s): insert, floor level, long lens, static. His bare ankle where the chain was: a red ring (pajama leg pushed up).
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's38', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const A = S.k.J.anR.getWorldPosition(new THREE.Vector3());
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.009, 8, 24), K.toon('#b0303a', '#5a1420')); ring.rotation.x = Math.PI / 2; ring.position.copy(A).add(new THREE.Vector3(0, 0.03, 0)); E.scene.add(K.tagMesh(ring));
  return { frames: 36, update(f) {
    S.update(f); S.cam([A.x + 0.9, A.y + 0.08, A.z + 0.35], [A.x, A.y + 0.03, A.z], 14, [A.x + 1, 0.5, A.z]);
  } };
}
