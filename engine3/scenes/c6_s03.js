// c6 s03: fact cutaway. Medium tracking shot beside a navy torpedo in blue water, long lens, pan with it; propeller churning
// a bubble trail, plankton streaking past. (Chalk counter "55 KN" in post.) N2 "A navy torpedo does about fifty-five knots."
import * as K from '/core/kit.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { torpedo } from '/scenes/lib/c6/props.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; A.setup(E); A.tone(E, 1.15); G.uSunL.value.set(0.2, 1, 0.3).normalize(); G.uSunI.value = 1.0;
  const T = torpedo(scene); const V = 28;                                  // m/s (~55 kn)
  const r = K.rnd(33), NB = 2400, B = addParticles(NB, { col: '#cfeaf5', ring: true }), bb = Array.from({ length: NB }, () => [r(), (r() - 0.5), (r() - 0.5), 0.006 + r() * 0.03, r()]);
  const NP = 500, PL = addParticles(NP, { col: '#a9d2e2', stretch: 1, soft: 0.4 }), pl = Array.from({ length: NP }, () => [r() * 60, (r() - 0.5) * 8, (r() - 0.5) * 8 - 2, 0.006 + r() * 0.012]);
  camera.fov = 28;
  return { frames: 84, update(f) {
    const t = f / FPS; G.uTime.value = 7 + t; const x = V * t; T.root.position.set(x, 0, 0); T.prop.rotation.x = t * 60; T.root.rotation.x = Math.sin(t * 2) * 0.02;
    const lag = K.lerp(4.5, 0.8, K.ease(f / 83));                          // torpedo drifts from frame right to centre-left
    camera.position.set(x + lag + 4.5, -1.3, 11.5); camera.lookAt(x + lag, 0, 0); camera.updateMatrixWorld();
    for (let i = 0; i < NB; i++) { const q = bb[i], age = q[0] * 1.6; const bx = x - T.L / 2 - 1.0 - age * V * 0.9; const sp = 0.1 + age * 1.4;
      B.pos[i * 3] = bx; B.pos[i * 3 + 1] = q[1] * sp + age * 0.15; B.pos[i * 3 + 2] = q[2] * sp; B.size[i] = q[3] * (1.5 + age * 2); B.alpha[i] = 0.9 * Math.exp(-age * 0.9); }
    B.commit();
    for (let i = 0; i < NP; i++) { const q = pl[i]; const px = camera.position.x - 30 + ((q[0] - camera.position.x * 0.0) % 60 + 60) % 60; PL.pos[i * 3] = px; PL.pos[i * 3 + 1] = q[1]; PL.pos[i * 3 + 2] = q[2];
      PL.size[i] = q[3]; PL.alpha[i] = 0.5; PL.vel[i * 3] = -0.5; PL.vel[i * 3 + 1] = 0; PL.vel[i * 3 + 2] = 0; }
    PL.commit();
  } };
}
