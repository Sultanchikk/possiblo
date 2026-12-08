// c2 s18 (41.4-43.6 s, 66 f): insert: the pill organizer, seven days full; rack focus to the photo of his father on the wall (died at 60). Long lens.
// Rack focus: the matte twin (c2_s18m) keeps the pills white until f 26, then the photo from f 38 (cross-fade between).
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K; import { matte } from '/scenes/lib/c2/matte.js';
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: false });
  const isM = matte(E, [S.R.pills]); let W, B, photo = []; if (isM) { W = S.R.pills.children[0].material; S.R.grp.traverse(o => { if (o.isMesh && o.position.z > 3.8) photo.push(o); }); B = photo[0].material; }
  return { frames: 66, update(f) { const t = f / 30; G.uTime.value = t;
    camMove(camera, [[2.68, 0.88, 0.18], [2.9, 0.8, 0.5]], [[2.68, 0.92, 0.18], [3.75, 1.5, 3.9]], (f - 22) / 26, 30);
    S.ceo.set(ceoSit(0.2)); S.R.update(t + 41.4); S.ceo.face({ look: [0, -0.5] });
    if (isM) { const k = f < 30 ? 0 : 1; S.R.pills.traverse(o => { if (o.isMesh) o.material = k ? B : W; }); photo.forEach(o => o.material = k ? W : B); } } };
}
