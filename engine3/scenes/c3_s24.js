// c3 s24 (1.6 s): inside the cave at the water surface, half-in half-out, wide lens, static. Two heads break the surface into air:
// Nalu and the boy. Lamp light on the ripples. Sound: splash, a gasp of air.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's24', { kid: 'lie', nalu: 'stand', focus: SPOTS.edge }); S.n.set(POSES.swim); S.n.root.rotation.set(0, Math.PI, 0); S.k.set(KIDP.lie); S.k.root.rotation.set(0, Math.PI, 0);
  return { frames: 48, update(f) {
    const a = K.ease(Math.min(1, Math.max(0, (f - 6) / 14))); const y = WATER_Y - 1.75 + 0.35 * a;                 // heads rise to the surface
    S.n.set({ shR: [-0.2, 0, -0.9], elR: [-1.0, 0, 0], shL: [0.3, 0, 0.6] }); S.n.root.position.set(POOL[0] - 0.45, y + 0.3, POOL[2] + 0.2);
    S.k.root.position.set(POOL[0] + 0.35, y + 0.25, POOL[2] + 0.35); S.k.set(Object.assign({}, KIDP.lie, { head: [0.5, 0, 0] }));
    S.C.ripple(a > 0 ? Math.min(1, (f - 10) / 30) : 0); S.update(f, { k: { open: 0.15 }, n: { open: f > 16 && f < 24 ? 0.6 : 0 } });
    S.cam([POOL[0], WATER_Y + 0.12, POOL[2] + 1.6], [POOL[0], WATER_Y + 0.3, POOL[2] + 0.2], 50, SPOTS.edge);
  } };
}
