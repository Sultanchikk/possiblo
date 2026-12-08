// c6 s30 (replay A): wide from the flagship's bridge wing, over the CEO's shoulder (soft, foreground), looking down at the sea beside the
// deck: the sea swells into a dome (hook s19 frames 0-44, same timing, 10 % slow-mo, rain hangs). Static.
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s19.js'; import { replay, bridge, WING, DOME } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const R = await replay(E, HS); const B = bridge(E);
  return { frames: 60, update(f) {
    R.H.update(f * (HS.BURST - 1) / 59);
    B.c.face({ open: 0, brow: 0.1, look: [0.1, -0.2], blink: f > 40 && f < 44 ? 1 : 0, tense: 0.2 });
    camera.fov = 32; camera.updateProjectionMatrix();
    camera.position.set(WING.x - 1.05, WING.y + 2.0, WING.z - 0.45); camera.lookAt(DOME[0] + 1, 15, DOME[1]);   /* long lens on the dome; his shoulder soft at the left edge */ camera.updateMatrixWorld(); R.follow(camera);
  } };
}
