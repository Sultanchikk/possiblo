// c5 s14 (1.8 s): low at the pool water line, 24 mm, static. Kai bursts up through the surface, gasping, shaking, eyes wide.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const C = C5.cave(E); const r = K.rnd(14);
  C5.people(scene);
  const kai = C5.tribesman(scene, 'kai'); kai.root.rotation.y = 0.15;
  const X = C5.POOL[0] - 0.2, Z = C5.POOL[2] - 1.1, WY = -0.38;
  const N = 500, SP = addParticles(N, { col: '#bfe4ee', soft: 0.6 }), q = [];
  for (let i = 0; i < N; i++) { const a = r() * 6.283, s = 0.4 + r() * 1.6; q.push([Math.cos(a) * s * 0.9, 1.2 + r() * 2.6, Math.sin(a) * s * 0.9, r() * 0.25, 0.015 + r() * 0.03]); }
  camera.fov = 53; camera.position.set(X + 0.5, WY + 0.16, Z + 2.9); camera.lookAt(X - 0.1, WY + 0.75, Z - 2.0); camera.updateMatrixWorld();
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = t; C.update(t);
    const up = 1 - Math.pow(1 - Math.min(1, t / 0.35), 3), sh = 0.03 * Math.sin(t * 40) * Math.min(1, t / 0.4);
    kai.set({ spine: [0.15 + 0.1 * Math.sin(t * 7), sh * 3, 0], chest: [0.1, 0, sh * 2], neck: [-0.25, 0, 0], head: [-0.15 - 0.15 * up, 0, sh * 4],
      shL: [-0.5, 0, 1.0 - 0.5 * up], shR: [-0.5, 0, -1.0 + 0.5 * up], elL: [-0.8, 0, 0], elR: [-0.8, 0, 0], hipL: [-0.3, 0, 0], hipR: [0.2, 0, 0], knL: [0.6, 0, 0], knR: [0.4, 0, 0] });
    kai.root.position.set(X + sh, WY - 1.6 + 0.95 * up + 0.04 * Math.sin(t * 5), Z);
    kai.face({ open: 0.55 + 0.45 * Math.abs(Math.sin(t * 6)), blink: 0 });
    for (let i = 0; i < N; i++) { const s = q[i], a = t - s[3]; const ok = a > 0 && t > 0.05;
      const y = WY + s[1] * a - 4.9 * a * a; SP.pos[i * 3] = X + s[0] * a * 1.4; SP.pos[i * 3 + 1] = Math.max(WY, y); SP.pos[i * 3 + 2] = Z + s[2] * a * 1.4;
      SP.size[i] = s[4]; SP.alpha[i] = ok && y > WY ? 0.85 : 0; }
    SP.commit();
  } };
}
