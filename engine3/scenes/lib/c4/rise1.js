// Chunk 4: getting-up set (WIN shots). The hero stands at the mark (0,0,0) facing +z on the level shelf.
// Sand curtain: grains are born on his back over a frame window and fall off in sheets (deterministic: the
// birth position is taken from the pose at the birth frame, so single-frame renders match sequences).
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { kidKirito, track } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export function riseWorld(E, { level = 0, hero, keys, curtain = null, lights = [], jelly = null, clear = [] } = {}) {
  const { scene, G, addHalos, addParticles } = E; const L = D4.look(E, level);
  const M = D4.mats(level); D4.shelf(M, { seed: 4 + level, clear }); K.flush(scene);
  D4.lights(E, [[[2.2, 0.6, 1.2], L.glow, 4.5], [[-3.5, 2.5, -2.5], L.glow, 6]].concat(lights));
  addHalos([[2.2, 0.6, 1.2], [2.6, 1.1, 0.4], [-3.5, 2.5, -2.5], [3.8, 2.0, -4]], { size: 0.25, minPx: 3, col: L.glow, intensity: 0.6 });
  const k = (hero || kidKirito)(scene); k.curl('L', 0.35); k.curl('R', 0.35);
  const sn = D4.snow(E, { c: [0, 1.5, 0], size: [10, 4, 8], col: L.snow });
  const pose = f => { k.set(track(keys, f)); k.ground(0); };
  // ---- sand curtain
  let CU = null;
  if (curtain) { const { n = 2400, f0 = 0, f1 = 40, seed = 21 } = curtain; const r = K.rnd(seed), P = addParticles(n, { col: '#bdb7a0', col2: '#77725f', soft: 0.4 }), q = [];
    for (let i = 0; i < n; i++) q.push({ fb: f0 + Math.floor(Math.pow(r(), 1.6) * (f1 - f0)), bone: ['spine', 'chest', 'chest', 'hips'][Math.floor(r() * 4)], ox: (r() - 0.5) * 0.3, oz: -0.1 - r() * 0.05, oy: (r() - 0.5) * 0.15, s: 0.006 + r() * r() * 0.016, v: 0.5 + r() * 0.8, dx: (r() - 0.5) * 0.2 });
    const birth = new Map(), tmp = new THREE.Vector3();
    const backAt = fb => { if (!birth.has(fb)) { pose(fb); k.root.updateMatrixWorld(true); const o = {}; for (const b of ['spine', 'chest', 'hips']) { const m = k.J[b].matrixWorld; o[b] = m.clone(); } birth.set(fb, o); } return birth.get(fb); };
    CU = { update(f) { for (let i = 0; i < n; i++) { const a = q[i]; if (f < a.fb) { P.alpha[i] = 0; continue; }
        const B = backAt(a.fb)[a.bone]; tmp.set(a.ox, a.oy, a.oz).applyMatrix4(B); const t = (f - a.fb) / 30;
        const fall = Math.min(t, 0.5) * 0.4 * a.v + Math.max(0, t - 0.5) * 0.2 * a.v;   // quick slide off, then slow sinking (water drag)
        P.pos[i * 3] = tmp.x + a.dx * t; P.pos[i * 3 + 1] = Math.max(0.005, tmp.y - fall); P.pos[i * 3 + 2] = tmp.z - 0.05 * t; P.size[i] = a.s; P.alpha[i] = 0.9 * Math.exp(-t * 0.6); }
      P.commit(); } };
  }
  let J = null; if (jelly) { J = jelly; }
  return { L, k, pose,
    update(f, t) { t = t ?? f / 30; G.uTime.value = t; if (CU) CU.update(f); pose(f); sn.update(t); if (J) J.update(t); } };
}
