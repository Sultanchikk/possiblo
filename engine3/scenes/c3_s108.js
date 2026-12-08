// c3 s108 (1.8 s): insert, long lens, static. A rope pulled tight around Kirito's waist; the knot. Sound: rope creak.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's108'); S.fist(0); E.scene.updateMatrixWorld(true);
  // the rope ring sits on the waist, perpendicular to the spine (the hip joint is too low: the ring cut through his thighs)
  const P = n => S.k.J[n].getWorldPosition(new THREE.Vector3()); const hips = P('hips'), ch = P('chest'), up = ch.clone().sub(hips).normalize();
  const hp = hips.clone().lerp(ch, 0.45), fw = new THREE.Vector3(0, 0, 1).applyQuaternion(S.k.root.getWorldQuaternion(new THREE.Quaternion())); fw.addScaledVector(up, -fw.dot(up)).normalize();
  const rope = K.toon('#b49a62', '#4f3f22', { mid: '#7f6a40' }); const R0 = 0.115;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.1, 8, 48), rope); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), up); ring.position.copy(hp); E.scene.add(ring);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), rope); E.scene.add(knot); const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.2, 6), rope); E.scene.add(tail);
  return { frames: 54, update(f) { const t = f / 30;
    const a = K.ease(Math.min(1, t / 0.8)), r = R0 * (1.2 - 0.2 * a); ring.scale.set(r, r, 0.14);
    const kp = hp.clone().addScaledVector(fw, r); knot.position.copy(kp);
    const td = fw.clone().addScaledVector(up, 0.6 + 0.3 * a).normalize(); tail.position.copy(kp).addScaledVector(td, 0.6); tail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), td);
    S.fist(0); S.blood(0.8); S.update(f); const c = hp.clone().addScaledVector(fw, 0.7).addScaledVector(up, 0.35); c.x -= 0.2;
    S.cam([c.x, c.y, c.z], [hp.x, hp.y, hp.z], 20, [hp.x, 0, hp.z]);
  } };
}
