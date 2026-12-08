// c4 s58 — WS, low, 28 mm, static. Nalu points at a boulder two metres away and mimes: break it, without touching.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const NL = naluLamp(E, tribe4); const n = NL.n;
  const MIME = [Object.assign({}, UP.stand, { shL: [-0.6, 0, -0.2], elL: [-1.4, 0, 0] }), null];
  return { frames: 72, update(f) { const t = 3 + f / 30; W.update(t); W.pose(Object.assign({}, UP.stand, { neck: [0.1, 0.2 * K.ease((f - 8) / 10), 0] }), { yaw: Math.PI - 0.5 });
    // 0-20 points at the boulder, 24-44 open palm pushes toward it, 46-60 both hands spring apart (break), then looks at the boy
    const pt = K.ease(f / 10) * (1 - K.ease((f - 20) / 6)), push = K.ease((f - 24) / 10) * (1 - K.ease((f - 44) / 4)), br = K.ease((f - 46) / 8);
    const P = Object.assign({}, UP.stand, { shL: [-0.6, 0, -0.2], elL: [-1.4, 0, 0], shR: [-1.5 * Math.max(pt, push), 0, 0.2 + 1.0 * br], elR: [-0.1 - 0.5 * push, 0, 0] });
    if (br > 0) Object.assign(P, { shL: [-0.6 - 0.6 * br, 0, -0.2 - 1.0 * br], elL: [-1.4 + 1.2 * br, 0, 0] });
    n.set(P); n.root.position.set(1.15, 0, -0.9); n.root.rotation.y = -2.4; n.ground(0); n.face({ open: 0, brow: 0.2, look: [0, 0] }); NL.update(t);
    camera.fov = FOV(28); camera.position.set(2.6, 0.45, 2.4); camera.lookAt(0.2, 0.85, -1.2); camera.updateMatrixWorld(); } };
}
