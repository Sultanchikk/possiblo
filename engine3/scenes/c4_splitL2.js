// c4 s56-s57 split, LEFT half B (global frames 111-212): Pipi on his knees wobbles up and stands, arms out; his mother claps and cheers.
import * as K from '/core/kit.js'; import { cave, SPOTS } from '/scenes/lib/cave.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { frame2, CUT } from '/scenes/lib/c4/split3.js'; import { blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const KN = { spine: [0.15, 0, 0], neck: [-0.1, 0, 0], shL: [-0.6, 0, -0.35], shR: [-0.6, 0, 0.35], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], hipL: [-0.2, 0, -0.05], hipR: [-0.2, 0, 0.05], knL: [2.4, 0, 0], knR: [2.4, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] };
const SQ = { spine: [0.45, 0, 0], neck: [-0.35, 0, 0], shL: [-0.5, 0, -0.9], shR: [-0.5, 0, 0.9], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], hipL: [-1.4, 0, -0.15], hipR: [-1.4, 0, 0.15], knL: [2.0, 0, 0], knR: [2.0, 0, 0], anL: [-0.5, 0, 0], anR: [-0.5, 0, 0] };
const ST = { spine: [0.05, 0, 0], neck: [0, 0, 0], shL: [-0.2, 0, -1.15], shR: [-0.2, 0, 1.15], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0], hipL: [-0.05, 0, -0.18], hipR: [-0.05, 0, 0.18], knL: [0.15, 0, 0], knR: [0.15, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0] };
export async function build(E) {
  const { camera, scene } = E; const C = cave(E); const P0 = new THREE.Vector3(SPOTS.mat[0] + 0.2, 0.03, SPOTS.mat[2] + 0.5); C.focus([P0.x, 1, P0.z]);
  const b = tribe4(scene, 'pipi'); b.root.scale.setScalar(0.5); const mom = tribe4(scene, 'mother');
  return { frames: CUT.end, update(f) { if (f < CUT.s56) f = CUT.s56; const g = f - CUT.s56, t = 70 + f / 30;   // g: frames since the cut
    C.update(t, camera);
    const P = g < 16 ? blendPose(KN, SQ, K.ease(g / 16)) : blendPose(SQ, ST, K.ease(Math.min(1, (g - 16) / 14)));
    b.set(P); b.root.position.copy(P0); b.root.rotation.set(0, Math.PI / 2, g > 20 ? 0.09 * Math.sin(t * 6.5) * Math.exp(-(g - 20) / 50) : 0); b.ground(P0.y);
    b.face({ open: g > 30 ? 0.35 : 0.1, smile: g > 34 ? 0.8 : 0, tense: g < 30 ? 0.7 : 0, look: [0.3, 0.1] });
    const c = g > 28 ? Math.abs(Math.sin((g - 28) * 0.42)) : 0;
    mom.set({ y: 0.42, spine: [0.1, 0, 0], neck: [0.15, 0, 0], shL: [-0.75, 0, 0.5 * c - 0.3], shR: [-0.75, 0, 0.3 - 0.5 * c], elL: [-1.0, 0, 0], elR: [-1.0, 0, 0], hipL: [-0.3, 0, 0], hipR: [-0.3, 0, 0], knL: [2.5, 0, 0], knR: [2.5, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] });
    mom.root.position.set(P0.x - 0.65, 0, P0.z + 0.22); mom.root.rotation.y = 1.84; mom.ground(); mom.face({ smile: g > 28 ? 1 : 0.4, open: g > 28 ? 0.6 : 0.1, look: [0.2, -0.3] });
    frame2(camera, P0, 0.62, { push: f >= CUT.s57 ? 0 : 0 }); } };
}
