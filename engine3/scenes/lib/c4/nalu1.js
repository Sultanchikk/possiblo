// Chunk 4: Nalu on the level-1 shelf next to the prone kid (dialogue coverage s09–s11).
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
import { POSES } from '/scenes/lib/kirito.js'; import { blendPose } from '/scenes/lib/c4/hero4.js'; import { lip } from '/scenes/lib/c4/lips4.js'; const { THREE } = K;
export const NALU = {
  folded: { spine: [0.02, 0, 0], chest: [-0.05, 0, 0], neck: [0.25, 0, 0], head: [0.25, 0, 0],
    shL: [0.1, 0.8, -0.1], shR: [0.1, -0.8, 0.1], elL: [-1.35, 0, 0], elR: [-1.35, 0, 0], hipL: [0, 0, -0.1], hipR: [0, 0, 0.1], knL: [0.05, 0, 0], knR: [0.05, 0, 0] },
  crouch: Object.assign({}, POSES.crouch, { neck: [0.1, 0, 0], head: [0.3, 0, 0], shL: [-0.9, 0, -0.1], shR: [-0.4, 0, 0.1], elL: [-1.2, 0, 0], elR: [-1.0, 0, 0] }),
};
/** level-1 shelf + prone kid + Nalu standing next to the kid's head, facing him */
export function naluScene(E, { at = [0.55, -0.6] } = {}) {
  const W = shelfWorld(E, { level: 0, puff: 0 }); const n = tribesman(E.scene, 'nalu');
  const pos = new THREE.Vector3(W.HEAD.x + at[0], 0, W.HEAD.z + at[1]); n.root.position.copy(pos);
  n.root.rotation.y = Math.atan2(W.HEAD.x - pos.x, W.HEAD.z - pos.z);
  return { W, n, pos,
    update(f, { pose = 'folded', to, u = 0, say, sayAt = 0, press = 0.9, t } = {}) {
      t = t ?? 3 + f / 30; W.update(60, { press, t });
      n.set(to ? blendPose(NALU[pose], NALU[to], K.ease(u)) : NALU[pose]); n.curl('L', 0.8); n.curl('R', 0.8); n.ground(0);
      const o = say ? lip(say, f - sayAt) : 0; n.face({ open: o * 0.8, brow: 0.1, look: [0, -0.3], blink: (f % 70) > 66 ? 1 : 0 });
    } };
}
