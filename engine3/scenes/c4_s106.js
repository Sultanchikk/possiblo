// c4 s106 — Insert, his feet, 50 mm, static (0.5 s). The silt swirling round his feet goes still.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { STANCE, HERO_YAW } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { shark: false }); const k = A.k; const F = new THREE.Vector3(); const r = K.rnd(7);
  const N = 260, P = E.addParticles(N, { col: '#b9c6d6', col2: '#6f7f96', soft: 0.6 }), q = []; for (let i = 0; i < N; i++) q.push([(r() - 0.5) * 0.9, r() * 0.18, (r() - 0.5) * 0.7, r() * 6, 0.004 + r() * 0.01]);
  return { frames: 15, update(f) { const t = 205 + f / 30; A.update(t);
    k.set(STANCE); k.root.position.set(0, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.2, 0); k.ground(0); k.root.updateMatrixWorld(true); k.J.anL.getWorldPosition(F);
    const calm = Math.max(0, 1 - f / 9); for (let i = 0; i < N; i++) { const [x, y, z, ph, s] = q[i]; const a = t * 3 + ph; P.pos[i * 3] = F.x + x + 0.08 * calm * Math.sin(a); P.pos[i * 3 + 1] = 0.01 + y * (0.3 + 0.7 * calm) + 0.03 * calm * Math.sin(a * 1.3); P.pos[i * 3 + 2] = F.z + z + 0.08 * calm * Math.cos(a); P.size[i] = s; P.alpha[i] = 0.35 + 0.4 * calm; } P.commit();
    camera.fov = FOV(50); camera.position.set(F.x + 0.3, 0.28, F.z - 1.6); camera.lookAt(F.x + 0.1, 0.12, F.z); camera.updateMatrixWorld(); } };
}
