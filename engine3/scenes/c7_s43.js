// c7 s43: wide. Biscuit's back and fin slide under the second boat; it is nudged up on one tube and rolls over. Hull bang, yells.
import * as K from '/core/kit.js'; import { sea, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { megalodon } from '/scenes/lib/c7/beasts.js';   // c4 lib/creatures.js via the c7 axis adapter
import { riflemen } from '/scenes/lib/c7/riflemen.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, addFluid } = E, N = 45; const BX = POOL[0] - 6, BZ = POOL[1] + 3; const r = K.rnd(43);
  const S = sea(E, { men: 3, boats: [[BX, BZ, 1.2]], amp: 0.8 }), b = S.boats[0];
  const R = riflemen(E, [[0.5, 0.4, 0], [-0.5, -1.6, 0]], 0); R.men.forEach(m => { b.root.add(m.w.root); m.w.root.position.y = 0.35; m.rifle.visible = false; m.w.set({ armL: -2.2, armR: -2.0 }); });
  const m = megalodon(scene); m.root.rotation.y = -0.35; const NS = 900, FL = addFluid(NS), sp = []; for (let i = 0; i < NS; i++) sp.push([r() * 6.28, 1 + r() * 3, 2 + r() * 5, 0.06 + r() * 0.1, r() * 0.3]);
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); const u = K.ease((f - 8) / 20);
    m.root.position.set(BX - 14 + f * 0.45, -3.2, BZ + 2.5 - f * 0.08); m.swim(t * 3);
    b.free = f > 8; if (b.free) { const y = 0.2 + Math.sin(Math.min(1, u) * Math.PI) * 1.6; b.root.position.set(BX + u * 1.5, y, BZ - u * 0.5); b.root.rotation.set(0, 1.2, u * 3.1); }
    const st = (f - 10) / FPS; for (let i = 0; i < NS; i++) { const [a, vr, vy, s, d] = sp[i], w = st - d; if (w <= 0) { FL.size[i] = 0; continue; } const y = vy * w - 4.9 * w * w;
      FL.pos.set([BX + Math.cos(a) * (1.5 + vr * w), y, BZ + Math.sin(a) * (1.2 + vr * w)], i * 3); FL.size[i] = y > -0.1 ? s : 0; } FL.commit();
    camera.fov = 42; camera.position.set(BX + 14, 4.5, BZ - 14); camera.lookAt(BX - 1, 0.8, BZ + 1); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
