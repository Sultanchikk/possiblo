// Chunk 4 level-1 failure montage (s12–s15): one shelf world, a pose curve and a camera per shot. Counters are added in post.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { pushOver } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export function montage(E, { frames, pose, cam, puffAt, level = 0, hero }) {
  const { camera } = E; const W = shelfWorld(E, { level, hero, hit: puffAt ?? -999, puff: puffAt === undefined ? 0 : 0.6 });
  const H = W.HEAD;
  return { frames, update(f) {
    const t = f / 30; const p = pose(f, t); W.update(puffAt !== undefined && f >= puffAt ? f : 999, { press: p.press ?? 1, t, over: pushOver(p.lift || 0, { elbow: p.elbow || 0, chin: p.chin || 0, shake: p.shake ?? 1, t }) });
    W.k.face({ brow: 0, open: p.open ?? 0.45 });
    const [c, l, fov] = cam(f / (frames - 1)); camera.fov = fov; camera.position.set(H.x + c[0], Math.max(0.08, H.y + c[1]), H.z + c[2]); camera.lookAt(H.x + l[0], H.y + l[1], H.z + l[2]); camera.updateMatrixWorld();
  } };
}
