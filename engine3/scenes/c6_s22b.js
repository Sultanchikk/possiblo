// c6 s22b (new): Nalu's point of view. Over the wet rail, 32 m down: a small round head in the black swell, looking up at him.
// Long lens, slow creep in (fov 4.6 -> 3.3), rain streaking between. N11 'Then he sees you.' at f4.
import * as K from '/core/kit.js'; import { swimScene, KX, KZ } from '/scenes/lib/c6/swim.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = swimScene(E); const DY = 32, cam = new THREE.Vector3(-5.85, DY + 1.3, 33.15);
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = 126 + t; const v = K.ease(f / 65);
    const yaw = Math.atan2(cam.x - KX, cam.z - KZ);
    const st = S.update(126 + t, { head: [-0.75, 0, 0], yaw });
    S.k.face({ brow: -0.4, open: 1.2, lookX: 0, lookY: 1 });
    camera.fov = K.lerp(4.6, 3.3, v); camera.updateProjectionMatrix();
    const sw = 0.03 * Math.sin(t * 1.3);                                                     /* a kneeling man, not a tripod */
    camera.position.set(cam.x + sw, cam.y + 0.02 * Math.sin(t * 2.1), cam.z); camera.lookAt(st.head.x + sw * 0.3, st.head.y - 0.05, st.head.z); camera.updateMatrixWorld();
    S.place(camera); S.W.sea.follow(camera);
  } };
}
