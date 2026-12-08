// c7 s30: side, at water level. He hits the water on his back in slow-mo; a crown of water rises; bullet streaks follow him in. Splash, then muffled.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
const { THREE } = K;
export async function build(E) {
  const { scene, camera, addFluid, addParticles, RAIN } = E, N = 36; const W = world(E, { sea: { amp: 0.55 } }); const r = K.rnd(30);
  const P = new THREE.Vector3(-6.05, 0, 36.5), k = kirito(scene); const pose = Object.assign({}, ZERO, POSES.stand, { shL: [-1.2, 0, 0.9], shR: [-1.2, 0, -0.9], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], hipL: [-0.6, 0, 0], hipR: [-0.5, 0, 0], knL: [0.7, 0, 0], knR: [0.6, 0, 0], head: [0.3, 0, 0] });
  k.set(pose); k.root.rotation.set(-Math.PI / 2 + 0.25, 0.4, 0); RAIN.speed = 0.6; RAIN.len = 0.15;
  const HIT = 8, NC = 3600, FL = addFluid(NC), cr = []; for (let i = 0; i < NC; i++) { const a = r() * Math.PI * 2, rr = 0.75 + r() * 0.2, sp = 2.0 + r() * 3.0, up = 4 + r() * 6;
    cr.push({ x: P.x + Math.cos(a) * rr * 1.4, z: P.z + Math.sin(a) * rr, vx: Math.cos(a) * sp * 0.6, vz: Math.sin(a) * sp * 0.4, vy: up, s: 0.03 + r() * 0.05, d: r() * 0.08 }); }
  for (let i = 0; i < NC; i += 4) { const q = cr[i]; q.x = P.x + (r() - 0.5) * 1.2; q.z = P.z + (r() - 0.5) * 0.6; q.vx = (r() - 0.5) * 1.2; q.vz = (r() - 0.5) * 0.8; q.vy = 1.5 + r() * 2.5; q.s = 0.05 + r() * 0.07; q.d = 0.02 + r() * 0.1; }
  const NT = 30, TR = addParticles(NT, { col: '#ffd890', stretch: 1, additive: true }), tr = []; for (let i = 0; i < NT; i++) tr.push([(r() - 0.5) * 3, 4 + r() * 6, (r() - 0.5) * 2, r()]);
  const v = new THREE.Vector3();
  return { frames: N, update(f) {
    const st = f / FPS * 0.3, t = st + 21.4, hs = (f - HIT) / FPS * 0.3;           // 30 % slow-mo
    const y = 1.6 - (f / FPS * 0.3) * 6.5 * 1.6; k.root.position.set(P.x, Math.max(y, -1.6), P.z); k.root.visible = y > -0.25; k.face({ brow: 0.35, open: 0.6, lookY: 0.6 });
    for (let i = 0; i < NC; i++) { const q = cr[i], u = hs - q.d; if (u <= 0) { FL.size[i] = 0; continue; }
      const yy = q.vy * u - 4.9 * u * u; FL.pos[i * 3] = q.x + q.vx * u; FL.pos[i * 3 + 1] = yy; FL.pos[i * 3 + 2] = q.z + q.vz * u; FL.size[i] = yy > -0.1 ? q.s : 0; }
    FL.commit();
    for (let i = 0; i < NT; i++) { const q = tr[i], ph = (st * 4 + q[3]) % 1; const p = new THREE.Vector3(P.x + q[0] * (1 - ph), q[1] * (1 - ph) - 0.3, P.z + q[2] * (1 - ph)); TR.pos.set([p.x, p.y, p.z], i * 3);
      v.set(-q[0], -q[1], -q[2]).normalize().multiplyScalar(40); TR.vel.set([v.x, v.y, v.z], i * 3); TR.size[i] = 0.012; TR.alpha[i] = 0.8; }
    TR.commit();
    camera.fov = 36; camera.position.set(P.x + 4.6, 0.45, P.z + 1.6); camera.lookAt(P.x, 0.8, P.z); camera.updateProjectionMatrix();
    E.G.uTime.value = 50 + t; camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
