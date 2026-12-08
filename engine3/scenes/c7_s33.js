// c7 s33: close on his face, the held bullet big and sharp in the foreground. He turns it and looks at it. Slow push-in. N6b at f2.
import * as K from '/core/kit.js'; import { under, floatPose, bullet, FPS } from '/scenes/lib/c7/under.js'; import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 60; const U = under(E, { depth: 3.4, boats: false }), k = U.k; camera.fov = 30;
  floatPose(k, 0); k.root.updateMatrixWorld(true); const head = new THREE.Vector3(); k.J.head.getWorldPosition(head);
  const R = new THREE.Vector3(1, 0, 0).applyQuaternion(k.root.quaternion);
  const H = head.clone().addScaledVector(R, -0.45).add(new THREE.Vector3(0, 0.35, 0));    // where the right hand meets the bullet, above-right of the face
  const b = bullet(scene), PICK = -10; const tip = new THREE.Vector3(), tip2 = new THREE.Vector3();
  return { frames: N, update(f) {
    const t = f / FPS; floatPose(k, t * 0.4); k.face({ brow: 0.4, open: 0.95, lookX: 0.75, lookY: -0.3 });
    const reach = 1, u = K.ease(f / (N - 1)); const hm = k.J.head.children.find(o => o.isMesh && o.geometry.type === 'SphereGeometry'); k.root.updateMatrixWorld(true);
    const fc = hm.getWorldPosition(new THREE.Vector3()), hq = k.J.head.getWorldQuaternion(new THREE.Quaternion()), HF = new THREE.Vector3(0, 0, 1).applyQuaternion(hq), HU = new THREE.Vector3(0, 1, 0).applyQuaternion(hq), HR = new THREE.Vector3(1, 0, 0).applyQuaternion(hq);
    const T = fc.clone().addScaledVector(HF, 0.38).addScaledVector(HR, -0.12).addScaledVector(HU, 0.05);
    
    // fingers: open V, then index + middle scissor shut on the bullet
    const c = K.ease((f - PICK) / 5); k.curl('R', 0.25, 0.5);
    k.J.idx0R.rotation.set(0, 0.35 * (1 - c) + 0.05, -0.2); k.J.mid0R.rotation.set(0, -0.3 * (1 - c), -0.2); for (const n of ['idx1R', 'idx2R', 'mid1R', 'mid2R']) k.J[n].rotation.set(0, 0, -0.15);
    k.J.rng0R.rotation.set(0, 0, -1.4); k.J.pnk0R.rotation.set(0, 0, -1.4);
    k.root.updateMatrixWorld(true); k.J.idx2R.getWorldPosition(tip); k.J.mid2R.getWorldPosition(tip2); const mid = tip.clone().add(tip2).multiplyScalar(0.5); const d1 = new THREE.Vector3(); k.J.idx1R.getWorldPosition(d1); const along = mid.clone().sub(d1).normalize();
    // the bullet sinks into the V and is held there
    const fall = Math.max(0, PICK - f) * 0.004; b.position.copy(mid).addScaledVector(along, 0.012).add(new THREE.Vector3(0.0, fall - 0.006, 0)); 
    if (f < PICK && f % 6 === 0) U.emit(b.position, 1, 0.004, 0.004);
    camera.up.copy(HU); camera.position.copy(fc).addScaledVector(HF, 0.95 - 0.15 * u).addScaledVector(HR, -0.05).addScaledVector(HU, -0.08); camera.lookAt(fc.clone().addScaledVector(HR, -0.12));
    camera.updateMatrixWorld(); b.position.copy(new THREE.Vector3(-0.13, -0.045, -0.42).applyMatrix4(camera.matrixWorld)); b.scale.setScalar(1.0);
    const v = b.position.clone().sub(camera.position).normalize(), ax = v.clone().cross(HU).normalize();
    b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), ax); b.rotateZ(0.3 + 0.25 * u); b.rotateY(t * 0.6); 
    U.update(t, camera);
  } };
}
