// c3 s108 (1.8 s): insert, long lens, static. A rope pulled tight around Kirito's waist; the knot. Sound: rope creak.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's108'); E.scene.updateMatrixWorld(true); const hp = S.k.J.hips.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.06, 0));
  const rope = K.toon('#b49a62', '#4f3f22', { mid: '#7f6a40' }); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.016, 8, 40), rope); ring.rotation.x = Math.PI / 2; ring.position.copy(hp); E.scene.add(ring);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), rope); E.scene.add(knot); const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.2, 6), rope); E.scene.add(tail);
  return { frames: 54, update(f) { const t = f / 30;
    const a = K.ease(Math.min(1, t / 0.8)); ring.scale.set(1.25 - 0.25 * a, 1.25 - 0.25 * a, 1); knot.position.set(hp.x, hp.y, hp.z + 0.13 * (1.25 - 0.25 * a)); tail.position.set(hp.x + 0.3, hp.y + 0.05 + 0.3 * a, hp.z + 0.55); tail.rotation.set(1.1, 0, -0.5);
    S.fist(0); S.blood(0.8); S.update(f); S.cam([hp.x - 0.25, hp.y + 0.05, hp.z + 0.75], [hp.x, hp.y, hp.z + 0.1], 20, [hp.x, 0, hp.z]);
  } };
}
