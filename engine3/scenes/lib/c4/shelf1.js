// Chunk 4: the landing-shelf set with the hero lying on it (levels 0..4 share it; THE LANDING FRAME and its coverage).
// shelfWorld(E, opts) builds set + hero + snow + sand puff; the shot drives the camera and the pose.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { kidKirito, prone } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const HIT = 8;
export function shelfWorld(E, opts = {}) {
  const lv = opts.level ?? 0; const { scene, G, addHalos } = E; const L = D4.look(E, lv);
  const M = D4.mats(lv); D4.shelf(M, { seed: 4 + lv }); if (opts.extra) opts.extra(M); K.flush(scene);
  const PL = [[[2.2, 0.6, 1.2], L.glow, 4.5], [[-3.5, 2.5, -2.5], L.glow, 6]].concat(opts.lights || []); D4.lights(E, PL);
  addHalos([[2.2, 0.6, 1.2], [2.6, 1.1, 0.4], [-3.5, 2.5, -2.5], [3.8, 2.0, -4]], { size: 0.25, minPx: 3, col: L.glow, intensity: 0.6 });
  const k = (opts.hero || kidKirito)(scene); const P = prone(k, { yaw: Math.PI / 2, arm: opts.arm || {} });
  const sn = D4.snow(E, { c: [0, 1.5, 0], size: [10, 4, 8], col: L.snow });
  const contact = [[-0.55, 0.05, 0], [-0.2, 0.05, 0.05], [0.25, 0.05, 0], [0.5, 0.05, 0.25], [0.5, 0.05, -0.25], [-0.45, 0.05, 0.55], [-0.45, 0.05, -0.55]];
  const hit = opts.hit ?? HIT;
  const pf = opts.puff === 0 ? null : D4.puff(E, contact, { f0: hit, spread: 0.9 * (opts.puff ?? 1), col: '#b5b09a', col2: '#6d6a5e' });
  P.place(0, 0, 0); const HEAD = new THREE.Vector3(); k.J.head.getWorldPosition(HEAD);
  return { L, M, k, P, HEAD, hit,
    /** f: frame of the landing timeline (hit at `hit`); over: bone overrides; press 0..1 */
    update(f, { over = {}, press, lift = 0, t } = {}) {
      t = t ?? f / D4.FPS; G.uTime.value = t;
      const u = Math.min(1, f / hit); const drop = f < hit ? 1.6 * (1 - u * u) : Math.max(0, 0.025 * Math.sin((f - hit) * 0.9) * Math.exp(-(f - hit) * 0.35));
      P.place(drop + lift, press ?? (f >= hit ? Math.min(1, (f - hit) / 20) : 0), t, over);
      sn.update(t); if (pf) pf.update(f);
    },
    shake(f) { return (f >= hit && f < hit + 4) ? (hit + 4 - f) * 0.008 : 0; },
  };
}
