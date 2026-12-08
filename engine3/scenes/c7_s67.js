// c7 s67: low on Kirito. He keeps walking at the same pace into the guard's fire; orange flashes on his face, sparks off his chest.
// Slow push-in: he walks into the lens. Deck lamps behind him (warm rim). Gunfire. N16a at f6, N16b at f46.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { kWalk, lensRain } from '/scenes/lib/c7/deck.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles } = E, N = 75; const D = shipG(E, { guard: false }), k = D.k, rain = lensRain(E, 40, 67); E.GLOW.thresh = 0.97;
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), KS = G0.clone().addScaledVector(dir, 8.6), MZ = G0.clone().add(new THREE.Vector3(0, 1.4, 0)).addScaledVector(dir, 0.7);
  const NS = 160, SP = addParticles(NS, { col: '#ffd27a', col2: '#fff4d0', additive: true }), sq = []; { const r = K.rnd(67); for (let i = 0; i < NS; i++) sq.push([r(), r(), r(), r(), r()]); }
  return { frames: N, update(f) {
    const t = f / FPS, kp = KS.clone().addScaledVector(dir, -0.85 * t);
    k.set(Object.assign({}, ZERO, kWalk(Object.assign({}, POSES.stand), t * 5.2, 0.75), { head: [-0.08, 0, 0], neck: [-0.04, 0, 0] })); k.root.position.copy(kp); k.root.rotation.y = yawTo(kp, G0); k.ground(DY);
    D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0); k.vein(0.35); D.drip(t, 0.25);
    const on = K.rnd(f * 13)() < 0.55; D.muzzle(MZ, on ? 1.9 : 0);
    k.root.updateMatrixWorld(true); const ch = k.J.chest.getWorldPosition(new THREE.Vector3());
    const side0 = new THREE.Vector3(dir.z, 0, -dir.x);
    for (let i = 0; i < NS; i++) { const [a, b, c, d, e] = sq[i], burst = Math.floor(i / 8), ph = (t * 4 + burst * 0.137) % 1, id = Math.floor(t * 4 + burst * 0.137), r = K.rnd(id * 131 + burst);
      const hx = (r() - 0.5) * 0.45, hy = (r() - 0.3) * 0.5, live = r() < 0.6 && ph < 0.35, q = ph / 0.35;
      const v = new THREE.Vector3().addScaledVector(side0, (b - 0.5) * 2).add(new THREE.Vector3(0, (c - 0.3) * 1.6, 0)).addScaledVector(dir, -0.8 - d);
      const p = ch.clone().addScaledVector(side0, hx).add(new THREE.Vector3(0, hy, 0)).addScaledVector(dir, -0.22).addScaledVector(v, q * 0.45);
      SP.pos.set([p.x, p.y - q * q * 0.1, p.z], i * 3); SP.vel.set([0, 0, 0], i * 3); SP.size[i] = live ? 0.022 * (1 - q * 0.6) : 0; SP.alpha[i] = 1 - q; } SP.commit();
    const hp = k.J.head.getWorldPosition(new THREE.Vector3()), u = K.ease(f / (N - 1));
    const cam = G0.clone().addScaledVector(dir, 0.9 + 1.2 * u).add(new THREE.Vector3(0, 0.55, 0)), side = new THREE.Vector3(dir.z, 0, -dir.x); cam.addScaledVector(side, 0.35);
    camera.fov = 36 - 4 * u; camera.position.copy(cam); camera.lookAt(hp.x, hp.y - 0.35 + 0.15 * u, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
