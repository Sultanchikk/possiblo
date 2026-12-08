// c6 s31 (replay B): high angle over the deck, static. Three exosuits turn their heads and bodies toward the swell (hook s19 frames 28-44).
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s19.js'; import * as F from '/scenes/lib/fleet.js'; import { replay, exos, guards, yawTo, DOME } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
const L = [[-14, 24, -2.4], [-4, 20, 2.2], [6, 25, -2.8]];
export async function build(E) {
  const { camera, scene } = E; const R = await replay(E, HS); const X = exos(scene, L); guards(scene, [[-9, 27, 0.3], [1, 28, -0.4]]);
  return { frames: 45, update(f) {
    R.H.update(28 + f * 16 / 44);
    X.forEach((e, i) => { const u = K.ease((f - 6 - i * 5) / 16), y1 = yawTo(L[i][0], L[i][1], DOME[0], DOME[1]); e.root.rotation.y = K.lerp(L[i][2], y1, u);
      e.set(Object.assign({}, F.EXO.idle, { head: [-0.15 * u, 0, 0], shL: [0.1 - 0.4 * u, 0, -0.12], shR: [0.1 - 0.3 * u, 0, 0.12] })); e.lamp && (e.lamp.visible = true); });
    camera.fov = 44; camera.updateProjectionMatrix();
    camera.position.set(-22, 32 + 22, 6); camera.lookAt(-3, 32, 34); camera.updateMatrixWorld(); R.follow(camera);
  } };
}
