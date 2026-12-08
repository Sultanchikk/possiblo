// c7 s44: high angle. Biscuit circles the warriors in the water, a slow living wall, fin out. Slow crane down. N10a at f8, N10b at f62.
import * as K from '/core/kit.js'; import { sea, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { megalodon } from '/scenes/lib/c7/beasts.js';   // c4 lib/creatures.js via the c7 axis adapter
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 115; const S = sea(E, { men: 8, amp: 0.7 }); const m = megalodon(scene); const RR = 11.5;
  const NW = 500, WK = addParticles(NW, { col: '#e6eef5', soft: 0.5 }), r = K.rnd(44), wq = []; for (let i = 0; i < NW; i++) wq.push([r(), (r() - 0.5) * 2, r()]);
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); const a = 0.6 + t * 0.32;                                  // ~ 4.4 m/s around the ring
    m.root.position.set(POOL[0] + Math.cos(a) * RR * 1.2, -2.7, POOL[1] + Math.sin(a) * RR); m.root.rotation.set(0, -a, 0.12); m.swim(t * 1.6);
    for (let i = 0; i < NW; i++) { const [p, l, c] = wq[i], aa = a - 0.02 - p * 0.9; WK.pos.set([POOL[0] + Math.cos(aa) * (RR + l * (0.3 + p * 2.5)) * 1.2, 0.2 + c * 0.2, POOL[1] + Math.sin(aa) * (RR + l * (0.3 + p * 2.5))], i * 3); WK.size[i] = 0.16 + c * 0.2; WK.alpha[i] = 0.8 * (1 - p); }
    WK.commit();
    const u = K.ease(f / (N - 1)); camera.fov = 48; camera.position.set(POOL[0] + 4, 22 - 7 * u, POOL[1] - 17 + 3 * u); camera.lookAt(POOL[0], 0, POOL[1] + 1);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
