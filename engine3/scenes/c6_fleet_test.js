// c6 asset turnaround: exosuit, cage, guard, net, speedboat under the hook's deck lighting. view = frame index (0..3)
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import * as F from '/scenes/lib/fleet.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const W = world(E); const M = F.mats(); const DY = W.R.deckY + 0.5;
  const X = -20, Z = W.R.D / 2 - 6;
  F.cage(M, { pos: [X + 4, DY, Z - 1] }); K.flush(scene);
  const ex = F.exosuit(scene, M); ex.root.position.set(X, DY, Z); ex.root.rotation.y = 0.5; ex.set(F.EXO.idle);
  const g = F.guard(scene); g.root.position.set(X - 2.5, DY, Z + 1); g.root.rotation.y = 0.3; g.set({ armL: -0.9, armR: -0.6, elbL: -1.3, elbR: -1.4 });
  const n = F.net(scene, { w: 4, d: 3 }); n.setShape((u, v, x, z) => [X - 1 + x, DY + 0.05 + 0.5 * Math.exp(-((x) ** 2 + z * z) / 0.8), Z + 4 + z]); n.arcs(0.3, 1);
  const b = F.speedboat(scene, M); b.root.position.set(X - 6, 0.3, W.R.D / 2 + 14); b.root.rotation.y = 1.2;
  const V = [[X + 3, DY + 2.2, Z + 9, X, DY + 1.5, Z + 1], [X - 3, DY + 1.8, Z + 3.5, X, DY + 2.6, Z], [X + 1, DY + 1.4, Z + 8, X - 1, DY + 0.3, Z + 4], [X + 6, DY + 12, Z + 26, X - 6, 0, W.R.D / 2 + 14]];
  camera.fov = 45;
  return { frames: 4, update(f) { const v = V[f]; G.uTime.value = 40; camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
