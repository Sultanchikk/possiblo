// c4 s05 — THE LANDING FRAME, level 1 (300 m). Camera on the rock at his side, 0.2 m high, wide lens, static.
// Kirito (10) slams face-down on the shelf, arms spread, cheek on the stone; sand puffs out and hangs.
// Light: cold blue key from above-left, teal plankton glow low on the right.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { kidKirito, prone } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const LEVEL = 0, HIT = 8;
export async function build(E, opts = {}) {
  const lv = opts.level ?? LEVEL; const { scene, camera, G, addHalos } = E; const L = D4.look(E, lv);
  const M = D4.mats(lv); D4.shelf(M, { seed: 4 + lv }); K.flush(scene);
  D4.lights(E, [[[2.2, 0.6, 1.2], L.glow, 4.5], [[-3.5, 2.5, -2.5], L.glow, 6]]);
  addHalos([[2.2, 0.6, 1.2], [2.6, 1.1, 0.4], [-3.5, 2.5, -2.5], [3.8, 2.0, -4]], { size: 0.25, minPx: 3, col: L.glow, intensity: 0.6 });
  const k = (opts.hero || kidKirito)(scene); const P = prone(k, { yaw: Math.PI / 2, arm: opts.arm || {} });
  const sn = D4.snow(E, { c: [0, 1.5, 0], size: [10, 4, 8], col: L.snow });
  const contact = [[-0.55, 0.05, 0], [-0.2, 0.05, 0.05], [0.25, 0.05, 0], [0.5, 0.05, 0.25], [0.5, 0.05, -0.25], [-0.45, 0.05, 0.55], [-0.45, 0.05, -0.55]];
  const pf = D4.puff(E, contact, { f0: HIT, spread: 0.9 * (opts.puff ?? 1), col: '#b5b09a', col2: '#6d6a5e' });
  const N = opts.frames ?? 72; const HP = new THREE.Vector3();
  P.place(0, 0, 0); k.J.head.getWorldPosition(HP); const HEAD = HP.clone();   // rest position of the head: the camera frames it
  return { frames: N, update(f) {
    const t = f / D4.FPS; G.uTime.value = t;
    // fall: from 1.6 m to the sand, accelerating, then a tiny bounce
    const u = Math.min(1, f / HIT); const drop = f < HIT ? 1.6 * (1 - u * u) : Math.max(0, 0.025 * Math.sin((f - HIT) * 0.9) * Math.exp(-(f - HIT) * 0.35));
    P.place(drop, f >= HIT ? Math.min(1, (f - HIT) / 20) : 0, t);
    // camera: low at his side, a 3-frame shake on the hit
    const sh = (f >= HIT && f < HIT + 4) ? (HIT + 4 - f) * 0.008 : 0;
    const C = opts.cam || [1.05, -0.06, 0.95], T = opts.look || [-0.7, 0.02, -0.1];
    camera.fov = 42; camera.position.set(HEAD.x + C[0] + Math.sin(f * 7.1) * sh, Math.max(0.09, HEAD.y + C[1]) + Math.cos(f * 5.3) * sh, HEAD.z + C[2]); camera.lookAt(HEAD.x + T[0], HEAD.y + T[1], HEAD.z + T[2]); camera.updateMatrixWorld();
    sn.update(t); pf.update(f);
  } };
}
