// c7 s45: medium, comic beat. The giant squid's arms wrap a third speedboat, lift it dripping, turn it over and set it down on its roof,
// politely. Squid "plop" at f22. N11 at f36.
import * as K from '/core/kit.js'; import { sea, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { squid } from '/scenes/lib/c7/beasts.js';   // c4 lib/creatures.js via the c7 axis adapter
import { riflemen } from '/scenes/lib/c7/riflemen.js'; import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 85; const BX = POOL[0] + 9, BZ = POOL[1] - 2;
  const S = sea(E, { men: 0, boats: [[BX, BZ, -0.4]], amp: 0.5 }), b = S.boats[0]; b.free = true;
  const R = riflemen(E, [[0.5, 0.4, 0], [-0.5, -1.6, 0]], 0); R.men.forEach(m => { b.root.add(m.w.root); m.w.root.position.y = 0.35; m.rifle.visible = false; m.w.set({ armL: -2.8, armR: -2.8, elbL: -0.1, elbR: -0.1 }); });
  const q = squid(scene, { len: 6.5 }); q.root.position.set(BX, -8.5, BZ); q.root.rotation.set(0, 0.4, Math.PI);   // upside down: arms up out of the water
  const r = K.rnd(45), ND = 300, DR = addParticles(ND, { col: '#cfe2ee', stretch: 0.5 }), dq = []; for (let i = 0; i < ND; i++) dq.push([(r() - 0.5) * 5, r(), (r() - 0.5) * 2, r()]);
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera);
    const up = K.ease(f / 12) - 0, lift = K.ease((f - 4) / 10) * (1 - K.ease((f - 16) / 7)), turn = K.ease((f - 6) / 14);
    q.arms(t, { curl: 0.5 + 0.9 * K.ease(f / 8), spread: 0.55 - 0.3 * K.ease(f / 8), wave: 0.25 });
    q.root.position.y = -5.0 + 1.5 * up + 2.4 * lift - 2.5 * K.ease((f - 28) / 30); q.root.updateMatrixWorld(true);
    b.root.position.set(BX, 0.2 + lift * 3.2 + (f > 22 ? Math.max(0, 0.25 * Math.sin((f - 22) * 0.6) * Math.exp(-(f - 22) * 0.15)) : 0), BZ); b.root.rotation.set(0, -0.4, turn * Math.PI);
    b.root.updateMatrixWorld(true); const wrap = K.ease((f - 1) / 8) * (1 - K.ease((f - 26) / 12));
    for (let i = 0; i < ND; i++) { const d = dq[i], ph = (t * 1.5 + d[3]) % 1; DR.pos.set([BX + d[0], b.root.position.y - 0.2 - ph * 3, BZ + d[2]], i * 3); DR.vel.set([0, -2.5, 0], i * 3); DR.size[i] = 0; DR.alpha[i] = 0.7; }
    DR.commit();
    camera.fov = 34; camera.position.set(BX + 10, 3.2, BZ + 4); camera.lookAt(BX, 1.6, BZ); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
