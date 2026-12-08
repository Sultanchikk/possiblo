// c4 s02 — Insert, waist height, 85 mm, static. Nalu's hands pull the rope knot tight around the stone. Focus: knot.
import * as K from '/core/kit.js'; import { ledge, KID, NP } from '/scenes/lib/c4/ledge1.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = ledge(E); const P = new THREE.Vector3(), H = new THREE.Vector3(), H2 = new THREE.Vector3();
  return { frames: 30, update(f) { const t = 2.8 + f / 30, pull = K.ease((f - 6) / 10) - 0.3 * K.ease((f - 20) / 8);
    const nal = { pose: Object.assign({}, NP.kneelTie, { shL: [-1.25 + 0.15 * pull, 0, 0.3], shR: [-1.25 + 0.15 * pull, 0, -0.3], elL: [-0.8 + 0.3 * pull, 0, 0], elR: [-0.8 + 0.3 * pull, 0, 0], spine: [0.3 - 0.1 * pull, 0, 0] }), curl: 0.9 };
    W.update(t, camera, { kid: { pose: UP.stand }, nal }); W.knot.getWorldPosition(P); W.n.J.wrL.getWorldPosition(H); W.n.J.wrR.getWorldPosition(H2); P.lerp(H.add(H2).multiplyScalar(0.5), 0.4); W.knot.scale.setScalar(1 - 0.25 * pull);
    camera.fov = 2 * Math.atan(12 / 85) * 180 / Math.PI; camera.position.set(P.x + 0.75, P.y + 0.05, P.z + 0.95); camera.lookAt(P.x + 0.05, P.y - 0.03, P.z); camera.updateMatrixWorld(); W.C.update(t, camera); } };
}
