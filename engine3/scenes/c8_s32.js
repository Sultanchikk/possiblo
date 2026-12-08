// c8 s32 (61.2-63.2 s, 60 f): close, three-quarter from the sea side, low (sky behind), 85 mm. Standing on the rail, the sun touches his face; he squints. Warm rim light.
// Slow push-in, breeze. N9: "It's brighter than you remembered."
import * as K from '/core/kit.js'; import { railSet, railStand } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, GLOW } = E; const S = railSet(E); S.kai.root.visible = false; S.kn.visible = false; camera.fov = 16; GLOW.amount = 0.55;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 242.2 + t; S.M.update(t + 27, 1.5); railStand(S, 1, Math.PI, { neck: [-0.1, 0.25, 0], head: [-0.08, 0.2, 0] });
    const sq = K.ease((f - 10) / 16); S.k.face({ brow: 0.06 - 0.06 * sq, open: 1 - 0.5 * sq, lookY: 0.15 }); S.k.curl('L', 0.4); S.k.curl('R', 0.4);
    const h = new THREE.Vector3(); S.k.J.head.getWorldPosition(h); const u = K.ease(f / 59);
    camera.position.set(h.x - K.lerp(1.5, 1.25, u), h.y - K.lerp(1.4, 1.2, u), h.z - K.lerp(2.6, 2.2, u)); camera.lookAt(h.x, h.y + 0.12, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
