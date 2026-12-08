// c4 s54-s56 split, RIGHT half A (global frames 0-155): the teen on his belly on the 3,000 m floor lifting his head (same rhythm as Pipi),
// then in s56 trying to push up on his arms and failing.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { teenKirito, pushOver } from '/scenes/lib/c4/hero4.js'; import { frame, liftCurve, CUT } from '/scenes/lib/c4/split3.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = shelfWorld(E, { level: 2, hero: teenKirito, puff: 0, hit: -1 });
  return { frames: 156, update(f) { const t = 80 + f / 30; const u = f < CUT.s56 ? liftCurve(f) : 0;
    const p = f < CUT.s56 ? 0 : Math.max(0, Math.sin(Math.PI * Math.min(1, (f - CUT.s56 - 4) / 36))) * 0.55;   // one push-up attempt that gives out
    W.update(200, { press: 0.4 + 0.4 * u + 0.5 * p, lift: p * 0.12, t, over: Object.assign(pushOver(p, { chin: u, shake: 0.4 * u + p, t }), { tiltZ: 0.02 + 0.1 * Math.max(u, p), neck: [-0.05 - 0.55 * u - 0.2 * p, 0, 0], head: [-0.15 * u, -1.4 + 1.05 * Math.max(u, p), 0] }) });
    W.k.face({ open: 0.2 + 0.3 * Math.max(u, p), wide: 0.2 });
    frame(camera, W.HEAD, 1.6); } };
}
