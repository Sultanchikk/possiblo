// Hook shot 5 (0:08.5-0:11): vertical fall through dark water, wide lens, looking up. The surface window and the light shafts shrink above,
// silt streaks past upward (speed), the water darkens to black. Depth counter is drawn on in post (post/chalk.py).
import * as K from '/core/kit.js'; import { world, FPS, LOOK } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, SKY, GLOW, addParticles, addBeams } = E; const W = world(E); const D = W.R.D;
  W.water(); GLOW.amount = 0.25;
  const X = -6, Z = D / 2 + 7.5, r = K.rnd(5);
  const beams = addBeams(W.R.lamps.filter((p, i) => i % 2 === 0 && Math.hypot(p[0] - X, p[2] - Z) > 14).map(p => ({ from: [p[0], 0, p[2]], to: [p[0] + 4, -200, p[2] + 3], r0: 1.5, r1: 14 })), { col: '#8fd0e4', intensity: 0.35 });
  // silt / plankton: streaks moving up past the lens (they are still, the camera falls)
  const NS = 900, S = addParticles(NS, { col: '#7fa9bb', col2: '#4f7c90', stretch: 0.012, soft: 0.5 }), sp = [];
  for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 40, -r() * 260, (r() - 0.5) * 40, 0.012 + r() * r() * 0.035]);
  const NB = 160, B = addParticles(NB, { col: '#a9d3e2', ring: true }), bp = [];    // leftover bubbles from the dive, rising away
  for (let i = 0; i < NB; i++) bp.push([(r() - 0.5) * 5, -r() * 4, (r() - 0.5) * 5, 0.02 + r() * r() * 0.1, 1 + r() * 2]);
  camera.fov = 78;                                                 // wide lens
  const top = K.hex(LOOK.under.top), deep = K.hex(LOOK.under.deep), black = K.hex('#03070d'), fogc = K.hex(LOOK.under.col);
  const depth = f => { const u = f / 74; return 6 + 160 * u * u + 30 * u; };   // m, accelerating
  return { frames: 75, update(f) {
    const t = f / FPS; G.uTime.value = t + 18.5; const u = f / 74, y = -depth(f);
    camera.position.set(X + Math.sin(t * 0.8) * 0.3, y, Z + Math.cos(t * 0.6) * 0.3);
    camera.rotation.set(1.42 - u * 0.06, 0.15 + t * 0.12, Math.sin(t * 1.3) * 0.03, 'YXZ');   // looking up, slow spin
    W.sea.follow(camera);
    // the deeper, the darker: fog goes black, the surface window fades
    const dk = Math.min(1, u * 1.15);
    G.uFogCol.value.copy(fogc).lerp(black, dk); G.uFogEnd.value = K.lerp(90, 30, K.ease(u * 1.6)); G.uFogMax.value = K.lerp(0.9, 1.0, u);
    SKY.top = top.clone().lerp(black, dk * 0.9); SKY.deep = deep.clone().lerp(black, dk); beams.mat.uniforms.uI.value = 0.35 * (1 - dk * 0.7);
    for (let i = 0; i < NS; i++) { const q = sp[i]; let yy = q[1] + y * 0 ; // world-fixed silt, wrapped around the camera
      const rel = ((q[1] - y + 130) % 260 + 260) % 260 - 130;
      S.pos[i * 3] = X + q[0]; S.pos[i * 3 + 1] = y + rel; S.pos[i * 3 + 2] = Z + q[2];
      const v = (depth(f + 1) - depth(f)) * FPS; S.vel[i * 3 + 1] = v; S.size[i] = q[3]; S.alpha[i] = Math.abs(rel) < 60 ? 0.45 : 0; }
    S.commit();
    for (let i = 0; i < NB; i++) { const q = bp[i]; B.pos[i * 3] = X + q[0]; B.pos[i * 3 + 1] = -6 + q[1] + t * q[4]; B.pos[i * 3 + 2] = Z + q[2]; B.size[i] = q[3]; B.alpha[i] = 0.8; }
    B.commit();
  } };
}
