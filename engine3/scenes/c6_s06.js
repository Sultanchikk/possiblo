// c6 s06: looking straight down at him rising toward the lens; wide lens; the camera tracks up with him (keeps him big).
// A cone of bubbles trails below; a school of fish scatters around him. (Chalk "90 KN" in post.) N3 "You do ninety."
import * as K from '/core/kit.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { riser } from '/scenes/lib/c6/ascent.js'; import { fish } from '/scenes/lib/c6/props.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; A.setup(E); A.tone(E, 0.25); G.uSunL.value.set(0.1, 1, 0.2).normalize();
  const R = riser(E); const F = fish(scene, 60, 9, 2.5, 2.2); const FY = 58;      // the school sits at y = 40
  camera.fov = 62; const p = new THREE.Vector3();
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = 20 + t; const y = 20 + t * 46; p.set(0, y, 0);
    R.k.root.rotation.set(0, 0.4 + t * 0.6, 0);
    const C = R.update(t, p, 46, 10); const sc = K.ease((y + 2 - FY) / 3);
    F.update(t, [0, FY, 0], sc);
    camera.position.set(0.6, y + 3.4 - 0.6 * K.ease(f / 53), 0.9); camera.lookAt(C.x, C.y - 0.6, C.z); camera.up.set(0, 0, -1); camera.updateMatrixWorld();
  } };
}
