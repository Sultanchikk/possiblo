// c7 s38: wide, looking down past him. The whistle's pressure ring ripples down into the black, ring after ring. Deep ring fading.
import * as K from '/core/kit.js'; import { under, floatPose, FPS } from '/scenes/lib/c7/under.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 45; const U = under(E, { depth: 3.0, boats: false }), k = U.k; k.root.rotation.set(-0.35, Math.PI + 0.2, 0); camera.fov = 55;
  const NR = 4, PR = 260, P = addParticles(NR * PR, { col: '#bfe6f2', additive: true, soft: 0.4 });
  return { frames: N, update(f) {
    const t = f / FPS; floatPose(k, 1 + t * 0.5, { hipL: [-0.5, 0, 0.1], knL: [0.9, 0, 0] });
    for (let j = 0; j < NR; j++) { const a = ((f + j * 16) % 64) / 64, rr = 0.6 + a * 9, y = U.C.y - 1 - a * 22; for (let i = 0; i < PR; i++) { const q = i / PR * Math.PI * 2, n = j * PR + i;
      P.pos.set([U.C.x + Math.cos(q) * rr, y + Math.sin(q * 7 + j) * 0.1, U.C.z + Math.sin(q) * rr], n * 3); P.size[n] = 0.09 + a * 0.25; P.alpha[n] = 0.9 * (1 - a) ** 1.3; } }
    P.commit();
    const u = K.ease(f / (N - 1)); camera.position.set(U.C.x + 1.4, U.C.y + 2.2 - 0.4 * u, U.C.z - 2.6); camera.lookAt(U.C.x - 0.2, U.C.y - 4.0, U.C.z + 1.2);
    U.update(t, camera);
  } };
}
