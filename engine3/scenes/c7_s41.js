// c7 s41: wide, slow-mo, lightning behind. Biscuit breaches under the first boat and lifts it 10 m into the air; it flips over,
// silhouetted against a lightning flash. Impact frames on the hit (post, f10-11). Tilt up. Shark wash, engine chokes, thunder.
import * as K from '/core/kit.js'; import { sea, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { megalodon } from '/scenes/lib/c7/beasts.js';   // c4 lib/creatures.js via the c7 axis adapter
import { riflemen } from '/scenes/lib/c7/riflemen.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, addFluid } = E, N = 75; const BX = POOL[0] + 2, BZ = POOL[1] + 5; const r = K.rnd(41);
  const S = sea(E, { men: 0, boats: [[BX, BZ, 0.6]], amp: 0.8, boltAt: [-160, 260] }), b = S.boats[0];
  const R = riflemen(E, [[0.6, 0.5, 0], [-0.5, -1.5, 0]], 0); R.men.forEach(m => { b.root.add(m.w.root); m.w.root.position.y = 0.35; m.rifle.visible = false; });
  const m = megalodon(scene); m.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0.05, 1, 0.12).normalize());
  const HIT = 10, NS = 2600, FL = addFluid(NS), sp = []; for (let i = 0; i < NS; i++) { const a = r() * 6.283, rr = 2.2 + r() * 1.2; sp.push({ a, rr, vr: 1.5 + r() * 4, vy: 3 + r() * 10, s: 0.08 + r() * 0.12, d: r() * 0.35 }); }
  return { frames: N, update(f) {
    const st = (f - HIT) / FPS * 0.35, t = f / FPS * 0.35;                                // 35 % slow-mo
    const rise = f < HIT ? -16 + f * 1.2 : -4 + 12 * (1 - Math.exp(-st * 4.5)) * 1.25;        // body centre height
    m.root.position.set(BX, rise, BZ); m.swim(t * 4); m.jaw(K.ease(st * 3) * 0.7);
    S.update(t, camera);
    if (f >= HIT) { b.free = true; const u = st; const lift = Math.min(1, u / 0.25); b.root.position.set(BX + 0.2 + u * 1.5, rise + 8.5 * (u < 0.3 ? 1 : 1) + (u > 0.3 ? (u - 0.3) * 9 - 4.9 * (u - 0.3) ** 2 * 2 : 0), BZ + u * 1.2);
      b.root.rotation.set(-0.4 - u * 3.2, 0.6 + u * 0.8, u * 1.4); }
    for (let i = 0; i < NS; i++) { const q = sp[i], u = st - q.d; if (u <= 0) { FL.size[i] = 0; continue; } const y = q.vy * u - 4.9 * u * u * 1.6, rr = q.rr + q.vr * u;
      FL.pos.set([BX + Math.cos(q.a) * rr, y, BZ + Math.sin(q.a) * rr], i * 3); FL.size[i] = y > -0.2 ? q.s : 0; } FL.commit();
    S.bolt(f >= 44 && f <= 52 ? [1, 0.3, 0.9, 1, 0.6, 0.2, 0.5, 0.1, 0][f - 44] : 0);
    const u = K.ease(f / (N - 1)); camera.fov = 46; camera.position.set(BX + 26, 1.6, BZ - 12); camera.lookAt(BX, 3 + 9 * u, BZ); camera.updateProjectionMatrix();
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
