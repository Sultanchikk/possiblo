// c4 s103 — Insert, his hand, 85 mm, static. The carved bone shark in his big palm.
import * as K from '/core/kit.js'; import { home, SEAT, SIT, carvedShark } from '/scenes/lib/c4/home4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = home(E, { pipi: false }); const { k } = W; const CS = carvedShark(1.2); scene.add(CS); const WR = new THREE.Vector3(), EL = new THREE.Vector3();
  return { frames: 42, update(f) { const t = 181 + f / 30; W.update(t, camera);
    k.set(Object.assign({}, SIT, { shR: [-1.1, +(-1.3), 0.35], elR: [-0.9, 0, 0], wrR: [0, 3.14, 0] })); W.place(); k.curl('R', 0.1 + 0.25 * K.ease(Math.max(0, (f - 22) / 20)), 0.1);
    k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(WR); k.J.elR.getWorldPosition(EL); const d = WR.clone().sub(EL).normalize();
    CS.position.copy(WR).addScaledVector(d, 0.12).add(new THREE.Vector3(0, 0.03, 0)); CS.rotation.set(0, Math.atan2(-d.z, d.x) + 0.3, 0);
    camera.fov = FOV(85); camera.position.copy(CS.position).add(new THREE.Vector3(-0.5 + f * 0.002, 0.7 - f * 0.002, 0.6)); camera.lookAt(CS.position); camera.updateMatrixWorld(); } };
}
