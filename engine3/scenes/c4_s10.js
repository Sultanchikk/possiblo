// c4 s10 — CU, rock level, 50 mm, static. Kirito, mouth against the stone: "I can't." (D02 @ +0.2 s) — bubbles on each syllable.
import * as K from '/core/kit.js'; import { naluScene } from '/scenes/lib/c4/nalu1.js'; import { lip } from '/scenes/lib/c4/lips4.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const S = naluScene(E); const k = S.W.k;
  const hm = k.meshes.find(m => m.geometry && m.geometry.type === 'SphereGeometry'); const C = new THREE.Vector3(); hm.getWorldPosition(C); const R = hm.geometry.parameters.radius;
  const mouth = C.clone().add(new THREE.Vector3(-0.3 * R, -0.45 * R, 0.85 * R)); const NB = 40, B = addParticles(NB, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }); const r = K.rnd(5);
  const born = []; for (let f = 0; f < 36; f++) if (lip('D02', f - 6) > 0.35 && r() < 0.8) born.push([f, 0.004 + r() * 0.01, r()]);
  return { frames: 36, update(f) { S.update(f, {});
    k.face({ open: 0.6 });
    born.slice(0, NB).forEach(([f0, s, ph], i) => { const a = (f - f0) / 30; if (a < 0) { B.alpha[i] = 0; return; } B.pos[i * 3] = mouth.x + Math.sin(a * 8 + ph * 6) * 0.008; B.pos[i * 3 + 1] = mouth.y + a * 0.12; B.pos[i * 3 + 2] = mouth.z + 0.01; B.size[i] = s; B.alpha[i] = 0.9; });
    B.commit();
    camera.fov = 30; camera.position.set(C.x + 0.3, C.y - 0.02, C.z + 0.75); camera.lookAt(C.x - 0.06, C.y - 0.03, C.z); camera.updateMatrixWorld(); } };
}
