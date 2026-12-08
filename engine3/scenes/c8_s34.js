// c8 s34 (65.0-66.4 s, 42 f): wide from the sea, at the water line, 35 mm, the sunrise behind the camera lighting him gold.
// Small figure on the rail; he turns his back on the sunrise (turns to face the deck). Static. Sea glints. Wind.
import * as K from '/core/kit.js'; import { railSet, railStand } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E, { amp: 0.25 }); S.kai.root.visible = false; S.kn.visible = false; camera.fov = 11;
  return { frames: 42, update(f) {
    const t = f / 30; G.uTime.value = 246 + t; S.M.update(t + 31, 1.5);
    const tu = K.ease((f - 6) / 26); railStand(S, 1, Math.PI - Math.PI * tu, { hipL: [0, 0.3 * Math.sin(tu * Math.PI), -0.03], hipR: [0, 0.3 * Math.sin(tu * Math.PI), 0.03] });
    S.k.face({ brow: 0.04, open: 0.9 }); S.k.curl('L', 0.4); S.k.curl('R', 0.4);
    camera.position.set(S.X + 9, 1.3 + Math.sin(t * 1.1) * 0.08, S.Z - 26); camera.lookAt(S.X + 3.5, S.Y - 0.6, S.Z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
