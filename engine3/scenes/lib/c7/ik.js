// c7: CCD inverse kinematics on any bone chain (works for kirito.js, tribe stubs, exosuit groups).
//   ccd([shoulder, elbow], tip, target:Vector3, iters = 8, w = 1)   bones are Object3D, base first; tip = the end effector (wrist or fingertip)
import * as K from '/core/kit.js'; const { THREE } = K;
const a = new THREE.Vector3(), b = new THREE.Vector3(), p = new THREE.Vector3(), q = new THREE.Quaternion(), qw = new THREE.Quaternion(), qp = new THREE.Quaternion();
export function ccd(chain, tip, target, iters = 8, w = 1) {
  for (let it = 0; it < iters; it++) for (let i = chain.length - 1; i >= 0; i--) {
    const bone = chain[i]; bone.updateMatrixWorld(true); bone.getWorldPosition(p); tip.updateMatrixWorld(true); tip.getWorldPosition(a);
    a.sub(p).normalize(); b.copy(target).sub(p).normalize(); if (a.dot(b) > 0.99999) continue;
    q.setFromUnitVectors(a, b); if (w < 1) q.slerp(new THREE.Quaternion(), 1 - w);
    bone.getWorldQuaternion(qw); qw.premultiply(q); bone.parent.getWorldQuaternion(qp); bone.quaternion.copy(qp.invert().multiply(qw)); bone.updateMatrixWorld(true);
  }
}
