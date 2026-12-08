// c4 s89 — WS, static, shake. MONTAGE: the shark bites the wall at the crack; rock chips fly.
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z, CRACK_X } from '/scenes/lib/c4/abyss4.js'; import { SQUEEZE } from '/scenes/c4_s88.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E; const A = abyss(E, { cliff: true }); const k = A.k; const N = 160, C = addParticles(N, { col: '#55667e', col2: '#1d2636', soft: 0.1 }), r = K.rnd(89), q = [];
  for (let i = 0; i < N; i++) q.push([(r() - 0.5) * 1.6, 0.5 + r() * 2.4, r() * 0.5, (r() - 0.5) * 3, r() * 2.5, 0.5 + r() * 2.5, 0.015 + r() * r() * 0.07]);
  return { frames: 24, update(f) { const t = 103 + f / 30; A.update(t);
    k.set(SQUEEZE); k.root.position.set(CRACK_X, 0, CLIFF_Z - 0.45); k.root.rotation.set(0, Math.PI / 2, 0); k.ground(0); k.face({ open: 1, mouth: 0.8 });
    const jaw = f < 6 ? 1 : Math.max(0, 1 - (f - 6) / 3), push = f < 6 ? f / 6 : 1;
    A.sharkAt([CRACK_X + 0.2, 1.6, CLIFF_Z + 8.6 + 1.2 * (1 - push)], -Math.PI / 2, t, { jaw, amp: 0.4 });
    for (let i = 0; i < N; i++) { const [x, y, z, vx, vy, vz, s] = q[i], a = Math.max(0, f - 8) / 30; C.pos[i * 3] = CRACK_X + x + vx * a; C.pos[i * 3 + 1] = Math.max(0.02, y + vy * a - 2.5 * a * a); C.pos[i * 3 + 2] = CLIFF_Z + 0.3 + z + vz * a; C.size[i] = s; C.alpha[i] = f >= 8 ? 1 : 0; }
    C.commit(); const sh = f >= 8 && f < 16 ? (16 - f) * 0.012 : 0;
    camera.fov = 52; camera.fov = 44; camera.position.set(CRACK_X + 10 + Math.sin(f * 7.1) * sh, 2.4 + Math.cos(f * 5.3) * sh, CLIFF_Z + 5.5); camera.lookAt(CRACK_X + 1.5, 1.5, CLIFF_Z + 4.2); camera.updateMatrixWorld(); } };
}
