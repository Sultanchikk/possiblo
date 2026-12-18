// Hook shot 18: under the surface, looking up at the sky window. A dark shape races up from below toward the light. Sound drops out.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles, addBeams, GLOW } = E; const W = world(E); const D = W.R.D; W.water(); GLOW.amount = 0.2; const r = K.rnd(18);
  const k = kirito(scene); k.set(Object.assign({}, POSES.stand, { shL: [0, 0, 0.18], shR: [0, 0, -0.18], elL: [0, 0, 0], elR: [0, 0, 0], head: [0.25, 0, 0] })); k.curl('L', 1); k.curl('R', 1);
  k.root.rotation.x = 0.0; k.face({ brow: 0.45, open: 1, lookY: 1 });
  const beams = addBeams(W.R.lamps.filter((p, i) => i % 3 === 0).map(p => ({ from: [p[0], 0, p[2]], to: [p[0] + 3, -38, p[2] + 2], r0: 1.2, r1: 6 })), { col: '#8fd0e4', intensity: 0.3 });
  const NB = 1500, B = addParticles(NB, { col: '#a9d3e2', ring: true }), bb = []; for (let i = 0; i < NB; i++) { const a = r() * 6.283, rr = Math.pow(r(), 0.5) * 0.9; bb.push([Math.cos(a) * rr, Math.sin(a) * rr, r() * 26, 0.03 + r() * r() * 0.15, r()]); }
  const NS = 900, SI = addParticles(NS, { col: '#6f9fb3', soft: 0.6 }), si = []; for (let i = 0; i < NS; i++) si.push([(r() - 0.5) * 30, -r() * 25, (r() - 0.5) * 30, 0.02 + r() * 0.05]);
  const X = -6, Z = D / 2 + 45, CP = new THREE.Vector3(X, -8, Z); camera.fov = 62;
  const A = new THREE.Vector3(X + 2, -20, Z + 17), Bp = new THREE.Vector3(X + 0.4, -7.6, Z + 3.0), DIR = Bp.clone().sub(A).normalize(); const P = f => Math.pow(f / 29, 1.1);
  const yOf = f => A.y + (Bp.y - A.y) * P(f), zOf = f => A.z + (Bp.z - A.z) * P(f), xOf = f => A.x + (Bp.x - A.x) * P(f);
  return { frames: 30, update(f) {
    const t = f / FPS; G.uTime.value = t + 16.0;
    const y = yOf(f), yp = yOf(Math.max(0, f - 1)); const kz = zOf(f); const kx = xOf(f); k.root.position.set(kx, y, kz); k.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), DIR);
    for (let i = 0; i < NB; i++) { const q = bb[i], by = y - q[2] * 0.6 - 0.5; const age = Math.max(0, (y - by) / 6);
      const back = (y - by) / DIR.y; B.pos[i * 3] = kx - DIR.x * back + q[0] * (1 + age * 0.5); B.pos[i * 3 + 1] = by + age * 0.5; B.pos[i * 3 + 2] = kz - DIR.z * back + q[1] * (1 + age * 0.5); B.size[i] = q[3]; B.alpha[i] = 0.7 * Math.exp(-age * 0.3); }
    B.commit();
    for (let i = 0; i < NS; i++) { const q = si[i]; SI.pos[i * 3] = X + q[0]; SI.pos[i * 3 + 1] = q[1]; SI.pos[i * 3 + 2] = Z + q[2]; SI.size[i] = q[3]; SI.alpha[i] = 0.5; }
    SI.commit();
    camera.position.copy(CP); camera.lookAt(X, -6.5, Z + 10); camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
