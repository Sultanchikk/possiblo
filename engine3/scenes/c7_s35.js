// c7 s35: wide on the sea, high angle through rain. Speedboats roar out from the flagship toward the wounded warriors in the water,
// hooks and nets on poles. Slow pan with the boats. Engines. N8 at f6.
import * as K from '/core/kit.js'; import { sea, wakes, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { riflemen } from '/scenes/lib/c7/riflemen.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 105;
  const starts = [[-22, 68], [-8, 70], [6, 69], [18, 67]], S = sea(E, { men: 8, boats: starts.map(([x, z]) => [x, z, 0]) }); const wk = wakes(E, 900);
  const crew = []; S.boats.forEach((b, i) => { const dx = POOL[0] + (i - 1.5) * 5 - b.base[0], dz = POOL[1] + 6 - b.base[1]; b.dir = new THREE.Vector2(dx, dz).normalize(); b.root.rotation.y = Math.atan2(dx, dz);
    const R = riflemen(E, [[0, 0, 0], [0.7, -2.2, 0]], 0); R.men.forEach(m => { b.root.add(m.w.root); m.w.root.position.y = 0.35; m.w.set({ armL: -0.4, armR: -1.6, elbL: -0.6, elbR: -0.2 }); m.rifle.visible = false; });
    const pole = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4.5, 6), K.toon('#c9c3b5', '#55514a'))); pole.position.set(0.5, 2.3, 1.6); pole.rotation.x = 0.9; b.root.add(pole); crew.push(R); });
  camera.fov = 42;
  return { frames: N, update(f) {
    const t = f / FPS; S.boats.forEach((b, i) => { const d = Math.min(14 + i * 1.5, (t + 0.6) * 7.5); b.root.position.x = b.base[0] + b.dir.x * d; b.root.position.z = b.base[1] + b.dir.y * d; });
    S.update(t, camera); S.boats.forEach(b => { b.root.rotation.x -= 0.08; }); wk(S.boats, t);
    const c = S.boats[1].root.position, u = K.ease(f / (N - 1)); camera.position.set(-27.3 + 2 * u, 11, 38); camera.lookAt(K.lerp(-10, -4, u), 1, K.lerp(62, 58, u));
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
