// c6 s32 (replay C): water level, low, wide lens. The dome bursts: Kirito inside the water column (hook s19 frames 38-74;
// burst at hook f45 = this shot's f11: impact frames in post).
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s19.js'; import { replay, DOME } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
export const IMPACT = 11;
export async function build(E) {
  const { camera } = E; const R = await replay(E, HS);
  return { frames: 54, update(f) {
    const fh = 38 + f * 36 / 53; R.H.update(fh);
    const sh = fh >= HS.BURST && fh < HS.BURST + 12 ? 0.6 * Math.exp(-(fh - HS.BURST) / 4) : 0;
    camera.fov = 66; camera.updateProjectionMatrix();
    camera.position.set(DOME[0] + 34 + Math.sin(f * 5.3) * sh, 2.2 + Math.cos(f * 7.1) * sh, DOME[1] - 30); camera.lookAt(DOME[0], 14, DOME[1]); camera.updateMatrixWorld(); R.follow(camera);
  } };
}
