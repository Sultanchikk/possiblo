// c7 s32: extreme close on his fingers. A sinking bullet drifts down; index and middle finger close on it like chopsticks. Rifling marks sharp.
// Static. N6a at f4.
import * as K from '/core/kit.js'; import { under, floatPose, bullet, FPS } from '/scenes/lib/c7/under.js'; import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 85; const U = under(E, { depth: 3.4, boats: false }), k = U.k; camera.fov = 30;
  floatPose(k, 0); k.root.updateMatrixWorld(true); const head = new THREE.Vector3(); k.J.head.getWorldPosition(head);
  const R = new THREE.Vector3(1, 0, 0).applyQuaternion(k.root.quaternion);
  const H = head.clone().addScaledVector(R, -0.45).add(new THREE.Vector3(0, 0.35, 0));    // where the right hand meets the bullet, above-right of the face
  const b = bullet(scene), PICK = 46; const tip = new THREE.Vector3(), tip2 = new THREE.Vector3();
  return { frames: N, update(f) {
    const t = f / FPS; floatPose(k, t * 0.4); k.face({ brow: 0.35, open: 0.9, lookX: -0.4, lookY: 0.6 });
    const reach = K.ease((f - 2) / 30); const T = H.clone().add(new THREE.Vector3(0, -0.06 * (1 - reach), 0));
    ccd([k.J.shR, k.J.elR], k.J.wrR, T.clone().add(new THREE.Vector3(0, -0.09, 0)), 10, reach);
    k.J.wrR.rotation.set(0.0, 0, -0.35);
    // fingers: open V, then index + middle scissor shut on the bullet
    const c = K.ease((f - PICK) / 5); k.curl('R', 0.25, 0.5);
    k.J.idx0R.rotation.set(0, 0.35 * (1 - c) + 0.05, -0.2); k.J.mid0R.rotation.set(0, -0.3 * (1 - c), -0.2); for (const n of ['idx1R', 'idx2R', 'mid1R', 'mid2R']) k.J[n].rotation.set(0, 0, -0.15);
    k.J.rng0R.rotation.set(0, 0, -1.4); k.J.pnk0R.rotation.set(0, 0, -1.4);
    k.root.updateMatrixWorld(true); k.J.idx2R.getWorldPosition(tip); k.J.mid2R.getWorldPosition(tip2); const mid = tip.clone().add(tip2).multiplyScalar(0.5); const d1 = new THREE.Vector3(); k.J.idx1R.getWorldPosition(d1); const along = mid.clone().sub(d1).normalize();
    // the bullet sinks into the V and is held there
    const fall = Math.max(0, PICK - f) * 0.004; b.position.copy(mid).addScaledVector(along, 0.012).add(new THREE.Vector3(0.0, fall - 0.006, 0)); 
    if (f < PICK && f % 6 === 0) U.emit(b.position, 1, 0.004, 0.004);
    camera.position.copy(mid).addScaledVector(R, -0.42).add(new THREE.Vector3(0.0, -0.22, 0.1)); camera.lookAt(mid.x, mid.y + 0.03, mid.z);
    const v = mid.clone().sub(camera.position).normalize(), ax = v.clone().cross(new THREE.Vector3(0, 1, 0)).normalize(); const w = Math.max(0, PICK - f);
    b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), ax); b.rotateX(Math.sin(w * 0.15) * 0.4); b.rotateZ(0.3 + w * 0.012);
    U.update(t, camera);
  } };
}
