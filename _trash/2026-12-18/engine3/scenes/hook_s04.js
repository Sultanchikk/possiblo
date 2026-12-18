// Hook shot 4 (0:06-0:08.5): the camera tips over the edge and dives, down the side, into the water; the surface closes over the lens.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { waveHeight } from '/scenes/lib/ocean.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, addParticles, addBeams, RAIN, GLOW } = E; const W = world(E); const DY = W.R.deckY, D = W.R.D;
  const r = K.rnd(21); const NB = 1400, B = addParticles(NB, { col: '#a9d3e2', ring: true }); const bub = [];
  for (let i = 0; i < NB; i++) bub.push([(r() - 0.5) * 7, -r() * 9, (r() - 0.5) * 7, 0.6 + r() * 2.2, 0.02 + r() * r() * 0.12]);
  const NF = 500, FO = addParticles(NF, { col: '#dfe9f4', col2: '#9fb4cc' }); const fo = [];
  for (let i = 0; i < NF; i++) { const a = r() * 6.283; fo.push([Math.cos(a), Math.sin(a), 3 + r() * 9, 0.1 + r() * 0.4]); }
  // light shafts from the platform floodlights down into the water + drifting silt
  const beams = addBeams(W.R.lamps.filter((p, i) => i % 3 === 0).map(p => ({ from: [p[0], 0, p[2]], to: [p[0] + 3, -38, p[2] + 2], r0: 1.2, r1: 6 })), { col: '#8fd0e4', intensity: 0.3 });
  beams.grp.visible = false;
  const NS = 900, SI = addParticles(NS, { col: '#6f9fb3', soft: 0.6 }); const si = []; for (let i = 0; i < NS; i++) si.push([(r() - 0.5) * 30, -r() * 25, (r() - 0.5) * 30, 0.02 + r() * 0.05]);
  camera.fov = 55; const X = -6, Z0 = D / 2 + 2.0;
  const ENTRY = 52;                                  // frame where the lens hits the water
  const camY = f => { const fall = Math.max(0, (f - 20) / (ENTRY - 20)); return f <= 20 ? DY + 6 : K.lerp(DY + 6, -0.0, Math.pow(Math.min(fall, 1), 1.7)) - (f > ENTRY ? (f - ENTRY) * 0.22 : 0); };
  const camZ = f => K.lerp(Z0, D / 2 + 7.5, K.ease(f / 20)), camX = f => X + Math.sin(f / FPS * 2) * 0.1;
  for (let f = 0; f < 75; f++) if (camY(f) < waveHeight(camX(f), camZ(f), f / FPS + 16.0, 1.25) - 0.05) { W.entry = f; break; }   // deterministic entry frame
  console.log('ENTRY', W.entry);
  return { frames: 75, update(f) {
    const t = f / FPS; G.uTime.value = t + 16.0;
    // 0-20: lean out over the rail and tip down; 20-52: fall (accelerating) down the side; 52+: under water
    const tip = K.ease(f / 20); camera.position.set(camX(f), camY(f), camZ(f));
    const up = f < W.entry ? 0 : K.ease((f - W.entry - 3) / 18);            // after entry the camera tips back to look up at the surface closing above
    const pitch = K.lerp(-0.45, -1.48, tip) * (1 - up) + 1.05 * up; camera.rotation.set(pitch, 0.15, Math.sin(t * 1.5) * 0.04 * up, 'YXZ');
    const wh = waveHeight(camera.position.x, camera.position.z, G.uTime.value, 1.25); const under = f >= W.entry; if (under) W.water(); else W.air(); GLOW.amount = under ? 0.15 : 1.1; beams.grp.visible = under;
    W.sea.follow(camera);
    // entry: foam ring bursting outward + bubbles streaming past the lens
    const te = (f - W.entry) / FPS;
    for (let i = 0; i < NF; i++) { const q = fo[i]; const on = te > -0.05 && te < 0.5;
      FO.pos[i * 3] = X + q[0] * q[2] * Math.max(te + 0.05, 0) * 1.5; FO.pos[i * 3 + 1] = 0.3 + q[2] * Math.max(te, 0) * 0.8 - 6 * te * te; FO.pos[i * 3 + 2] = D / 2 + 7.5 + q[1] * q[2] * Math.max(te + 0.05, 0) * 1.5;
      FO.size[i] = on ? q[3] : 0; FO.alpha[i] = on ? 1 : 0; }
    FO.commit();
    for (let i = 0; i < NB; i++) { const q = bub[i]; const on = te > 0;
      B.pos[i * 3] = X + q[0] + Math.sin(t * 5 + i) * 0.05; B.pos[i * 3 + 1] = Math.min(-0.2, camera.position.y + q[1] + te * q[3] * 3.0); B.pos[i * 3 + 2] = D / 2 + 7.5 + q[2];
      B.size[i] = on ? q[4] : 0; B.alpha[i] = on ? 0.85 : 0; }
    B.commit();
    for (let i = 0; i < NS; i++) { const q = si[i]; SI.pos[i * 3] = X + q[0] + Math.sin(t * 0.7 + i) * 0.3; SI.pos[i * 3 + 1] = q[1] + Math.sin(t + i * 0.3) * 0.2; SI.pos[i * 3 + 2] = D / 2 + 7.5 + q[2];
      SI.size[i] = under ? q[3] : 0; SI.alpha[i] = under ? 0.6 : 0; }
    SI.commit();
  } };
}
