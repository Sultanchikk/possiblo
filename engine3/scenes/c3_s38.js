// c3 s38 (1.2 s): insert, floor level, long lens, static. His bare ankle where the chain was: a red ring (pajama leg pushed up).
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's38', { kid: 'wall', nalu: 'sit' });
  S.k.set(Object.assign({}, KIDP.wall, { hipL: [-1.45, 0, -0.12], hipR: [-1.45, 0, 0.12], knL: [0.35, 0, 0], knR: [0.25, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0] })); sitDown(S.k, 0.04);   // legs out: the ankle clear of the floor
  E.scene.updateMatrixWorld(true); const A = S.k.J.anR.getWorldPosition(new THREE.Vector3());
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.01, 8, 28), K.toon('#b0303a', '#5a1420')); const Kn = S.k.J.knR.getWorldPosition(new THREE.Vector3()), dir = A.clone().sub(Kn).normalize(); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); ring.position.copy(A).addScaledVector(dir, -0.035); E.scene.add(K.tagMesh(ring));   // around the shin, just above the ankle
  return { frames: 36, update(f) {
    S.update(f); S.cam([A.x + 0.35, A.y + 0.3, A.z + 0.75], [A.x, A.y + 0.03, A.z], 22, [A.x, A.y, A.z]);
  } };
}
