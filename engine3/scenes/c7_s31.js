// c7 s31: underwater, close, blue, total calm. Bullets punch in above him, stop within a metre and sink around his face like coins.
// Very slow push-in. Chalk "~1 m" bracket on the trails is done in post (chalk.py). Muffled pings.
import * as K from '/core/kit.js'; import { under, volley, floatPose, FPS } from '/scenes/lib/c7/under.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 75; const U = under(E, { depth: 3.2, boats: false }), k = U.k; camera.fov = 44;
  const head = new THREE.Vector3(); floatPose(k, 0); k.root.updateMatrixWorld(true); k.J.head.getWorldPosition(head);
  const V = volley(E.scene, head.clone().add(new THREE.Vector3(0, 0, 0.1)), 22, 7, { w: 0.9, spread: 0.9, stop: -head.y - 0.75, avoid: { c: head, r: 0.32 } });
  return { frames: N, update(f) {
    const t = f / FPS, st = 0.15 + t * 0.35 + K.ease(t / 2.5) * t * 0.4;                                      // story time runs at 35 %: everything floats
    floatPose(k, t * 0.6); k.face({ brow: 0.35, open: 0.9, lookX: 0.1, lookY: 0.7 });
    V.step(st, U.emit); if (f % 9 === 0) U.emit(head.clone().add(new THREE.Vector3(0.02, 0.12, 0.1)), 2, 0.008, 0.02);
    const u = K.ease(f / (N - 1)), R = new THREE.Vector3(1, 0, 0).applyQuaternion(k.root.quaternion), d = 1.1 - 0.25 * u;
    const F = new THREE.Vector3(0, 0, 1).applyQuaternion(k.root.quaternion); camera.position.copy(head).addScaledVector(R, d * 0.8).addScaledVector(F, d * 0.25).add(new THREE.Vector3(0, -0.1, 0)); camera.lookAt(head.clone().addScaledVector(F, 0.2).add(new THREE.Vector3(0, 0.28, 0)));
    U.update(t, camera);
  } };
}
