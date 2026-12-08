// c8 s31 (59.0-61.2 s, 66 f): wide-medium from the deck, camera very low (0.3 m) looking up, 24 mm. Kirito rises from a crouch and
// stands up on the rail against the dawn sky. Slow crane up. Wind in his shorts. N8: "You haven't seen the sun since you were ten."
import * as K from '/core/kit.js'; import { railSet, railStand } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E); S.kai.root.visible = false; S.kn.visible = false; camera.fov = 70;
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = 240 + t; S.M.update(t + 25, 1.5);
    const u = K.ease(Math.min(1, Math.max(0, (f - 6) / 44))); railStand(S, u, Math.PI, { neck: [-0.15 * u, 0, 0], head: [-0.1 * u, 0, 0] });
    S.k.face({ brow: 0.05, open: 0.9, lookY: 0.2 * u }); S.k.curl('L', 0.4); S.k.curl('R', 0.4);
    const c = K.ease(f / 65); camera.position.set(S.X + 4.9, S.Y - 1.1 + 0.3 + 0.5 * c, S.Z + 3.2); camera.lookAt(S.X + 3.3, S.Y + 1.0 + 0.2 * c, S.Z - 1.5); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
