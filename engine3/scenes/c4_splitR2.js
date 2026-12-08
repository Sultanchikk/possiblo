// c4 s57 split, RIGHT half B (global frames 156-212): the teen, still on his knees, turns and looks at the camera; the right half pushes in.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { teenKirito } from '/scenes/lib/c4/hero4.js'; import { frame2, CUT } from '/scenes/lib/c4/split3.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = riseWorld(E, { level: 2, hero: teenKirito, keys: [[0, 'kneel']] }); const O = new THREE.Vector3(0, 0, 0);
  return { frames: CUT.end, update(f) { if (f < CUT.s57) f = CUT.s57; const g = f - CUT.s57, t = 90 + f / 30; W.update(0, t);
    const r = K.ease(Math.min(1, Math.max(0, (g - 12) / 14)));
    W.k.root.rotation.y = Math.PI / 2; const a = 1 - r; W.k.J.neck.rotation.y += 0.6 * a; W.k.J.head.rotation.y += 0.4 * a; W.k.J.chest.rotation.y += 0.2 * a; W.k.root.rotation.z = 0.012 * Math.sin(t * 29);
    W.k.face({ open: 0.05, eyes: 0.85, sad: 0.35 * r, lookX: 0.4 * a });
    frame2(camera, O, 1.3, { push: K.ease(Math.min(1, g / 56)) }); } };
}
