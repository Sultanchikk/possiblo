// c5 s12 (1.6 s): WS, low from the quay edge at the water, 28 mm, slow crane up. The finished hull slides down the ways
// into the black sea; the bow ploughs in and throws a wall of spray. Rain, floods, the stern fins and duct huge in the foreground.
import * as K from '/core/kit.js'; import * as Y from '/scenes/lib/c5/shipyard.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles, addBeams } = E; const r = K.rnd(12);
  const M = Y.mats(); const S = Y.yard(M, { hull: false, scaffold: false }); K.flush(scene); Y.look(E, S);
  const H = Y.hullGroup(M, scene);
  addBeams(S.floods.map(p => ({ from: p, to: [p[0] * 0.3, 0, p[2] * 0.6], r0: 0.8, r1: 14 })), { col: '#ffcf8a', intensity: 0.1 });
  const BOW = Y.HL / 2 + Y.HR * 0.8;
  const zOf = t => 30 + 6 * t + 7 * t * t;                       // accelerating slide
  // spray: jets fanning out from both sides of the bow where it meets the water, plus a mist
  const NJ = 60, PJ = 45, N = NJ * PJ, SP = addParticles(N, { col: '#e8eef6', col2: '#8fa2b8', stretch: 0.04 }), J = [];
  for (let j = 0; j < NJ; j++) { const side = j % 2 ? 1 : -1, a = 0.6 + r() * 0.75, sp = 14 + r() * 14, d = r() * 0.4; for (let k = 0; k < PJ; k++) J.push([side, a, sp * (0.7 + 0.3 * k / PJ), d + k * 0.012, 0.35 + r() * 0.6, r()]); }
  camera.fov = 40;
  return { frames: 48, update(f) {
    const t = f / FPS; G.uTime.value = 5 + t; const z = zOf(t), bowZ = z + BOW; const over = Math.max(0, bowZ - Y.SEA_Z);
    H.position.set(0, -Math.min(over, 40) * 0.22, z); H.rotation.set(Math.min(over, 40) * 0.006, 0, 0); H.updateMatrixWorld(true);
    // camera: low beside the stern, cranes up and slightly back
    const p = K.ease(t / 1.6); camera.position.set(-30 + 3 * p, 2.0 + 5 * p, Y.SEA_Z + 75); camera.lookAt(-2, 7 + 1 * p, Y.SEA_Z - 10); camera.updateMatrixWorld();
    const tHit = (() => { for (let q = 0; q < 3; q += 0.01) if (zOf(q) + BOW > Y.SEA_Z) return q; return 9; })();
    for (let i = 0; i < N; i++) { const q = J[i], age = t - tHit - q[3];
      if (age <= 0) { SP.alpha[i] = 0; continue; }
      const x0 = q[0] * Y.HR * (0.3 + 0.5 * q[5]), vx = q[0] * Math.cos(q[1]) * q[2], vy = Math.sin(q[1]) * q[2] * 1.3;
      SP.pos[i * 3] = x0 + vx * age; SP.pos[i * 3 + 1] = Math.max(-1, -0.5 + vy * age - 4.9 * age * age); SP.pos[i * 3 + 2] = Y.SEA_Z + 2 + q[5] * 8 + 9 * age;
      SP.size[i] = q[4] * (1 + age); SP.alpha[i] = Math.max(0, 0.9 - age * 0.5); SP.vel[i * 3] = vx; SP.vel[i * 3 + 1] = vy - 9.8 * age; SP.vel[i * 3 + 2] = 9; }
    SP.commit();
  } };
}
