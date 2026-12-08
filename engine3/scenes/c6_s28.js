// c6 s28: extreme close on his face, crash zoom in over 6 frames, then still. Brows drop, eyes narrow: the hook's angry face
// (frowning brows return here on purpose).
import * as K from '/core/kit.js'; import { swimScene, seaY } from '/scenes/lib/c6/swim.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = swimScene(E); const n = new THREE.Vector3();
  return { frames: 45, update(f) {
    const t = f / 30; G.uTime.value = 134 + t; const z = K.ease(f / 6), a = K.ease((f - 4) / 8);
    const st = S.update(134 + t, { head: [-0.25, 0, 0], yaw: Math.PI - 0.3, tear: 1 });
    S.k.face({ brow: K.lerp(0, 0.6, a), open: K.lerp(1.1, 0.7, a), lookX: 0, lookY: K.lerp(1, 0.6, a) });
    camera.fov = K.lerp(42, 15, z); camera.updateProjectionMatrix();
    n.copy(st.head).sub(new THREE.Vector3(st.head.x, st.head.y, st.head.z + 1)).normalize();
    const cx = st.head.x + 0.55, cz = st.head.z - 1.45; camera.position.set(cx, Math.max(st.head.y - 0.12, seaY(cx, cz, 134 + t) + 0.3), cz);   /* never under a wave */ camera.lookAt(st.head.x, st.head.y - 0.01, st.head.z); camera.updateMatrixWorld(); S.place(camera); S.W.sea.follow(camera);
  } };
}
