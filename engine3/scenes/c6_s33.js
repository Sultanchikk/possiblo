// c6 s33 (replay D): low on the deck past an exosuit's leg, looking up: the helicopter flips over Kirito's hand and drops (hook s24).
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s24.js'; import * as F from '/scenes/lib/fleet.js'; import { replay, exos } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const R = await replay(E, HS); const [ex] = exos(scene, [[3.9, 27.3, -2.0]]);
  return { frames: 45, update(f) {
    R.H.update(f);
    ex.set(Object.assign({}, F.EXO.idle, { head: [-0.5, 0, 0] }));
    camera.fov = 32; camera.updateProjectionMatrix();
    camera.position.set(4.0, 32.35, 30.0); camera.lookAt(-38, 32 + 29 - 3 * K.ease(f / 44), 10);   /* the helicopter: hook s24 pivot at (-42, deck + 35, 9); seen past the quarters' corner */ camera.updateMatrixWorld(); R.follow(camera);
  } };
}
