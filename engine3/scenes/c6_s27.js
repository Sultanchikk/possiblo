// c6 s27: extreme close on one eye; macro feel; static. One tear runs down and mixes with the seawater on his cheek.
import * as K from '/core/kit.js'; import { swimScene, seaY } from '/scenes/lib/c6/swim.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = swimScene(E); camera.fov = 26; const n = new THREE.Vector3();
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 132 + t;
    const st = S.update(132 + t, { head: [-0.35, 0, 0], yaw: Math.PI - 0.45, tear: Math.min(1, Math.max(0, (f - 10) / 42)) });
    S.k.face({ brow: 0, open: 1.1, lookX: 0, lookY: 1 });
    n.copy(st.eye).sub(st.head).normalize();
    camera.position.copy(st.eye).addScaledVector(n, 0.32).add(new THREE.Vector3(0, -0.03, 0)); camera.lookAt(st.eye.x, st.eye.y - 0.055, st.eye.z); camera.updateMatrixWorld(); S.place(camera); S.W.sea.follow(camera);
  } };
}
