// c4 s20 — CU, rock level, 85 mm, static. His face, eyes squeezed; the breath counter reads 2:00 (post). A small bubble leaks.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const W = shelfWorld(E, { level: 0, puff: 0 }); const k = W.k; const hm = k.meshes.find(m => m.geometry && m.geometry.type === 'SphereGeometry'); const C = new THREE.Vector3();
  const B = addParticles(3, { col: '#d9f3f5', col2: '#6fb2bf', ring: true });
  return { frames: 48, update(f) { const t = 6 + f / 30; W.update(60, { press: 0.8, t }); k.face({ open: 0.22 }); k.root.updateMatrixWorld(true); hm.getWorldPosition(C); const R = 0.15;
    const mouth = C.clone().add(new THREE.Vector3(-0.3 * R, -0.45 * R, 0.85 * R));
    [[20, 0.008], [24, 0.004], [26, 0.003]].forEach(([f0, s], i) => { const a = (f - f0) / 30; if (a < 0) { B.alpha[i] = 0; return; } B.pos[i * 3] = mouth.x + Math.sin(a * 9 + i) * 0.006; B.pos[i * 3 + 1] = mouth.y + a * 0.1; B.pos[i * 3 + 2] = mouth.z + 0.01; B.size[i] = s; B.alpha[i] = 0.9; }); B.commit();
    camera.fov = 26; camera.position.set(C.x + 0.55, C.y + 0.05, C.z + 0.75); camera.lookAt(C.x - 0.02, C.y - 0.02, C.z); camera.updateMatrixWorld(); } };
}
