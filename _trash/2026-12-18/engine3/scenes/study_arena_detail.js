// DETAIL STUDY (lead): the arena's surfaces up close, to check the "Maximum detail, everywhere" rule (docs/STYLE.md).
// One frame per view: 0 steps + handrails, 1 lighting truss + lamps from below, 2 canvas + ropes at Kirito's feet,
// 3 Kirito's corner (post, turnbuckle pads, stool, bucket, towel), 4 apron skirt + timekeeper's table + bell, 5 Dex's red post and rope ties.
import * as K from '/core/kit.js'; import { arenaRing } from '/scenes/lib/set_arena.js'; import { focusOn } from '/scenes/lib/set_kit.js'; import { actor } from '/scenes/lib/shotkit.js';
const V = [
  { p: [-1.55, -0.35, 5.0], l: [-2.35, -0.45, 3.55], f: 40, fo: [-2.35, -0.3, 3.55] },
  { p: [0.6, 1.0, 1.6], l: [-1.6, 6.1, -2.6], f: 50, fo: [-2.0, 6.2, -3.7] },
  { p: [0.25, 0.32, 1.25], l: [-0.3, 0.05, -0.3], f: 40, fo: [-0.35, 0.1, 0] },
  { p: [-1.45, 0.75, 1.75], l: [-2.55, 0.35, 2.85], f: 42, fo: [-2.6, 0.4, 2.8] },
  { p: [-4.0, -0.25, 1.4], l: [-4.4, -0.35, -0.3], f: 42, fo: [-4.4, -0.3, -0.2] },
  { p: [1.9, 1.0, 1.7], l: [2.8, 0.75, 2.75], f: 40, fo: [2.8, 0.8, 2.8] },
];
export async function build(E) {
  const { camera } = E, A = arenaRing(E, { flashRate: 2, coins: 2 });
  const kir = actor(E, A, { who: 'kirito', age: 18, pos: [-0.35, 0], opts: { pose: 'guard', turn: 1, glove: '#7748cc', face: 'closed, level, grim' } });
  return { frames: V.length, update(f) { const v = V[f]; camera.up.set(0, 1, 0); camera.fov = v.f; camera.position.set(...v.p); camera.lookAt(...v.l); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    kir.turnTo(0); A.update(1 + f * 0.37); focusOn(E, ...v.fo); } };
}
