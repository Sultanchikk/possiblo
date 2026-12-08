// net sequence storyboard: one frame per story beat from a fixed wide camera
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const NS = netScene(E); const DY = NS.DY; camera.fov = 45; const TS = [1, 3.5, 5.0, 6.5, 8, 11, 13, 16, 19.5];
  return { frames: TS.length, update(f) { G.uTime.value = 90 + f; NS.state(TS[f], f); camera.position.set(NX + 7, DY + 3.5, 37.5); camera.lookAt(NX, DY + 0.8, 29.5); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera); } };
}
