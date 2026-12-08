// c3 s29 (2.2 s): Kirito's point of view, floor level looking up, normal lens; tilt down as he sits. An old man sits down in front
// of him: grey beard, arms like ship ropes, a missing finger, the stone knife at his belt. Sound: stone scrape.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's29', { kid: 'wall', nalu: 'stand' }); S.k.root.visible = false; const E0 = S.head(S.k, 0.03);
  const st = POSES.stand, sc = POSES.sitCross, R0 = S.n.root.position.clone();
  return { frames: 66, update(f) {
    const a = K.ease(Math.min(1, Math.max(0, (f - 6) / 40))); const p = {}; for (const k of new Set([...Object.keys(st), ...Object.keys(sc)])) { if (k === 'y') continue; const A = st[k] || [0, 0, 0], B = sc[k] || [0, 0, 0]; p[k] = A.map((v, i) => v + (B[i] - v) * a); }
    S.n.set(p); S.n.root.position.copy(R0); S.n.root.position.x += 0.25 * a; S.n.ground(0); if (a > 0.5) sitDown(S.n, 0, 0.12 * a);
    S.update(f, { n: { look: [0, -0.3], brow: 0 } }); const ty = 1.55 - 0.85 * a;
    S.cam([E0.x, E0.y, E0.z], [S.n.root.position.x, ty, S.n.root.position.z], 52, [E0.x + 1, 0.5, E0.z]);
  } };
}
