// c4 s54-s56 split, LEFT half A (global frames 0-110): baby Pipi on his belly on the mat, lifting his head twice.
import * as K from '/core/kit.js'; import { cave, SPOTS } from '/scenes/lib/cave.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { frame, liftCurve } from '/scenes/lib/c4/split3.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const C = cave(E); const P0 = new THREE.Vector3(SPOTS.mat[0] + 0.2, 0, SPOTS.mat[2] + 0.5); C.focus([P0.x, 1, P0.z]);
  const S = 0.5, b = tribe4(scene, 'pipi'); const g = new THREE.Group(); scene.add(g); g.add(b.root); b.root.scale.setScalar(S); b.root.rotation.set(Math.PI / 2, 0, 0); g.rotation.y = Math.PI / 2; g.position.copy(P0);
  const H = new THREE.Vector3();
  const pose = u => b.set({ spine: [-0.1 * u, 0, 0], chest: [-0.2 * u, 0, 0], neck: [-0.15 - 0.6 * u, 0, 0], head: [-0.2 - 0.35 * u, 0, 0],
    shL: [-0.3 - 0.4 * u, 0, -0.9], shR: [-0.3 - 0.4 * u, 0, 0.9], elL: [0, 0, -0.9 - 0.3 * u], elR: [0, 0, 0.9 + 0.3 * u], hipL: [0.1, 0, -0.25], hipR: [0.1, 0, 0.25], knL: [0.7, 0, 0], knR: [0.5, 0, 0], anL: [0.4, 0, 0], anR: [0.4, 0, 0] });
  pose(0); g.position.y = 0.16 * S + 0.01; b.root.updateMatrixWorld(true); b.J.head.getWorldPosition(H); const H0 = H.clone();
  return { frames: 111, update(f) { const t = 70 + f / 30; C.update(t, camera); const u = liftCurve(f), sh = u > 0.3 ? 0.03 * Math.sin(t * 33) * u : 0;
    pose(u); b.J.neck.rotation.z += sh; b.face({ open: 0.15 + 0.3 * u, tense: 0.8 * u, look: [0, 0.6 * u], blink: f % 60 > 57 ? 1 : 0 });
    frame(camera, H0, 0.6); } };
}
