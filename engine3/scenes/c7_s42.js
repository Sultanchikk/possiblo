// c7 s42: medium, from above. The flipped boat hangs at the top of its arc; the crew tumble out in mid-air, small against the sea. Men yelling.
import * as K from '/core/kit.js'; import { sea, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { riflemen } from '/scenes/lib/c7/riflemen.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 30; const BX = POOL[0] + 2, BZ = POOL[1] + 5, Y = 13;
  const S = sea(E, { men: 0, boats: [[BX, BZ, 0.6]], amp: 0.8 }), b = S.boats[0]; b.free = true;
  const R = riflemen(E, [[0, 0, 0], [0, 0, 0], [0, 0, 0]], 0); const r = K.rnd(42); const fly = R.men.map((m, i) => { m.rifle.visible = i === 0; return { m, v: new THREE.Vector3((r() - 0.5) * 3, 1 + r() * 2, (r() - 0.5) * 3), w: [r() * 6 - 3, r() * 6 - 3, r() * 6 - 3], o: new THREE.Vector3((i - 1) * 3.2 + (r() - 0.5), -1.5 - i * 1.4, (r() - 0.5) * 3) }; });
  return { frames: N, update(f) {
    const t = f / FPS * 0.5; S.update(t, camera);
    b.root.position.set(BX, Y + 1 - t * 1.5, BZ); b.root.rotation.set(-1.6 - t * 1.5, 1.0, 0.8 + t);
    for (const q of fly) { q.m.w.root.position.set(BX + q.o.x + q.v.x * t, Y + q.o.y + q.v.y * t - 4.9 * t * t, BZ + q.o.z + q.v.z * t); q.m.w.root.rotation.set(q.w[0] * t + 1, q.w[1] * t, q.w[2] * t);
      q.m.w.set({ armL: -2.6 + Math.sin(f * 0.9 + q.w[0]) * 0.6, armR: -2.4 + Math.cos(f * 0.8) * 0.6, legL: 0.5 * Math.sin(f * 0.7), legR: -0.6 * Math.sin(f * 0.7), elbL: -0.3, elbR: -0.3 }); }
    const u = K.ease(f / (N - 1)); camera.fov = 44; camera.position.set(BX + 6, Y + 9, BZ - 9); camera.lookAt(BX, Y - 2 - u, BZ); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
