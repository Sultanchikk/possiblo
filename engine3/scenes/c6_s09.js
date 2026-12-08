// c6 s09: same framing as s06 (looking straight down at him rising), slow push-in. The water goes black -> deep blue -> grey-green.
// (Depth counter 10,935 -> 50 m in post.) N4 "Eight kilometers." N5 "Three minutes."
import * as K from '/core/kit.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { riser } from '/scenes/lib/c6/ascent.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; A.setup(E); G.uSunL.value.set(0.1, 1, 0.2).normalize();
  const R = riser(E, { seed: 74 }); camera.fov = 62; const p = new THREE.Vector3();
  return { frames: 90, update(f) {
    const t = f / FPS; G.uTime.value = 50 + t; const u = K.ease(f / 89); A.tone(E, 0.2 + 1.8 * u); G.uSunI.value = 0.8 + 0.4 * u;
    const y = 100 + t * 46; p.set(0, y, 0); R.k.root.rotation.set(0, 0.4 + t * 0.4, 0); const C = R.update(t, p, 46, 10);
    camera.position.set(0.6, y + 3.6 - 0.9 * u, 0.9); camera.lookAt(C.x, C.y - 0.6, C.z); camera.up.set(0, 0, -1); camera.updateMatrixWorld();
  } };
}
