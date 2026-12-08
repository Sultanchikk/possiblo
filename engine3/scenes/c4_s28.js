// c4 s28 — CU, Kirito, low, 50 mm, static. Still wobbling: "How deep?" (D05 @ +0.15 s) — bubbles on the syllables.
import * as K from '/core/kit.js'; import { edgeScene, KID, NAL } from '/scenes/lib/c4/edge1.js'; import { lip } from '/scenes/lib/c4/lips4.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const S = edgeScene(E); const k = S.W.k; const hm = k.meshes.find(m => m.geometry && m.geometry.type === 'SphereGeometry');
  const C = new THREE.Vector3(), NB = 30, B = addParticles(NB, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }); const r = K.rnd(9);
  const born = []; for (let f = 0; f < 42; f++) if (lip('D05', f - 5) > 0.35 && r() < 0.8) born.push([f, 0.004 + r() * 0.008, r()]);
  return { frames: 42, update(f) { S.update(f, {}); k.face({ open: 1 }); hm.getWorldPosition(C); const R = hm.geometry.parameters.radius * hm.getWorldScale(new THREE.Vector3()).x;
    const dir = new THREE.Vector3(NAL.x - KID.x, 0, NAL.z - KID.z).normalize(); const mouth = C.clone().addScaledVector(dir, R * 0.95).add(new THREE.Vector3(0, -0.4 * R, 0));
    born.slice(0, NB).forEach(([f0, s, ph], i) => { const a = (f - f0) / 30; if (a < 0) { B.alpha[i] = 0; return; } B.pos[i * 3] = mouth.x + Math.sin(a * 8 + ph * 6) * 0.01; B.pos[i * 3 + 1] = mouth.y + a * 0.15; B.pos[i * 3 + 2] = mouth.z; B.size[i] = s; B.alpha[i] = 0.9; });
    B.commit();
    const cp = C.clone().addScaledVector(dir, 0.9).add(new THREE.Vector3(0.2, -0.45, 0)); camera.fov = 38; camera.position.copy(cp); camera.lookAt(C.x, C.y - 0.12, C.z); camera.updateMatrixWorld(); } };
}
