// c3 s30 (1.6 s): medium, floor level, wide lens, static. Kirito scrambles back across the stone until his back hits the wall.
// Sound: scrape, thump.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's30', { kid: 'wall', nalu: 'sit' }); const R0 = S.k.root.position.clone();
  return { frames: 48, update(f) {
    const a = K.ease(Math.min(1, f / 26)); S.k.root.position.set(R0.x + 0.55 * (1 - a), R0.y, R0.z); const jolt = f >= 26 && f < 30 ? 0.03 : 0;
    S.k.set(Object.assign({}, KIDP.wall, { shL: [0.2 - 0.6 * Math.sin(f * 0.6) * (1 - a), 0, -0.4], shR: [0.2 + 0.6 * Math.sin(f * 0.6) * (1 - a), 0, 0.4], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], head: [-jolt * 5, 0, 0] }));
    S.update(f, { k: { wide: 1, lookX: 0.5 } }); S.cam([R0.x + 1.1, 0.4, R0.z + 2.6], [R0.x + 0.45, 0.4, R0.z], 48, [R0.x + 1, 0.5, R0.z]);
  } };
}
