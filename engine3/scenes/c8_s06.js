// c8 s06 (9.6-10.8 s, 36 f): insert on the console top, 85 mm. A scratched laptop with a Helix evidence sticker. Slow push-in.
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.hinges.forEach(h => h.visible = false); const r = K.rnd(86);
  const NM = 120, M = addParticles(NM, { col: '#d4d9ea', soft: 0.6 }), mp = []; for (let i = 0; i < NM; i++) mp.push([(r() - 0.5) * 1.0, 1.0 + r() * 0.6, 0.2 + r() * 0.9, 0.0012 + r() * 0.002, r() * 6]);
  G.uFogStart.value = 1.2; G.uFogEnd.value = 5; G.uFogMax.value = 0.6;
  camera.fov = 22; const lp = new THREE.Vector3(); B.lap.getWorldPosition(lp);
  return { frames: 36, update(f) {
    const t = f / 30; G.uTime.value = 110 + t; B.update(t + 9.6); const u = K.ease(f / 35);
    camera.position.set(lp.x + 0.35, lp.y + K.lerp(0.62, 0.55, u), lp.z - K.lerp(0.62, 0.52, u)); camera.lookAt(lp.x - 0.01, lp.y + 0.01, lp.z + 0.02); camera.updateMatrixWorld();
    for (let i = 0; i < NM; i++) { const q = mp[i]; M.pos[i * 3] = lp.x + q[0] + Math.sin(t * 0.4 + q[4]) * 0.02; M.pos[i * 3 + 1] = q[1]; M.pos[i * 3 + 2] = q[2]; M.size[i] = q[3]; M.alpha[i] = 0.45; }
    M.commit();
  } };
}
