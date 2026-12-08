// c4 s85 — ECU, shark eye gliding past, 85 mm, track. Kirito tiny in the eye's reflection.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const A = abyss(E, { hero: null }); const S = A.S; const P = new THREE.Vector3();
  // the reflection: a tiny dark figure (ball head, body) and a pale floor arc on the near eye's iris
  const ir = S.eye[1]; ir.translateZ(0.0028); const rm = K.flat("#060404"), fm = K.flat('#ffe2a8'); const fig = new THREE.Group(); fig.position.set(-0.0036, -0.0012, 0.0003); fig.scale.setScalar(1.8); ir.add(fig);
  const hd = new THREE.Mesh(new THREE.CircleGeometry(0.00028, 12), rm); hd.position.y = 0.0009; fig.add(hd); const bd = new THREE.Mesh(new THREE.PlaneGeometry(0.00034, 0.0011), rm); bd.position.y = 0.0001; fig.add(bd);
  const hl = new THREE.Mesh(new THREE.CircleGeometry(0.0011, 16), fm); hl.position.set(-0.0026, 0.0026, 0.0002); hl.scale.set(1, 0.55, 1); ir.add(hl);
  return { frames: 105, update(f) { const t = 70 + f / 30; A.update(t); const x = -4 + f * 0.06;
    A.sharkAt([x, 2.4, -3], 0, t * 0.5, { amp: 0.35 }); S.root.updateMatrixWorld(true); ir.getWorldPosition(P); const n = new THREE.Vector3(0, 0, 1).applyQuaternion(ir.getWorldQuaternion(new THREE.Quaternion()));
    camera.fov = FOV(85); camera.position.copy(P).addScaledVector(n, 1.5).add(new THREE.Vector3(-0.08 + 0.0016 * f, 0.03, 0)); camera.lookAt(P); camera.updateMatrixWorld(); } };
}
