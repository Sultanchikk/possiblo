import * as K from '/core/kit.js'; import { burrow } from '/scenes/lib/c4/mantis3.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = burrow(E); const T = E.addParticles(2, { col: '#ff0000' }); const T2 = E.addParticles(1, { col: '#00ff00', ring: true });
  return { frames: 1, update(f) { W.update(1, 0.3); W.M.snap(1);
    camera.fov = 25; camera.position.set(0.05, 0.03, 0.2); camera.lookAt(0.06, 0.025, 0); camera.updateMatrixWorld();
    T.pos.set([0.06, 0.025, 0, 0.034, 0.013, 0.006]); T.size.set([0.01, 0.005]); T.alpha.set([1, 1]); T.commit();
    T2.pos.set([0.08, 0.03, 0.0]); T2.size[0] = 0.02; T2.alpha[0] = 1; T2.commit();
    W.bubble(new THREE.Vector3(0.034, 0.013, 0.006), 0.011, 0, camera); } };
}
