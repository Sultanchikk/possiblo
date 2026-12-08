// c6 s29: hold on his face, still, 2.5 s. Nothing moves but the rain and the water at his chin. N12 at f22.
import * as K from '/core/kit.js'; import { swimScene, seaY } from '/scenes/lib/c6/swim.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = swimScene(E); camera.fov = 22; let H = null;
  return { frames: 75, update(f) {
    const t = f / 30; G.uTime.value = 136 + t;
    const st = S.update(136 + t, { head: [-0.25, 0, 0], yaw: Math.PI - 0.3, tear: 1 });
    S.k.face({ brow: 0.6, open: 0.7, lookX: 0, lookY: 0.6 });
    if (!H) H = st.head.clone(); H.y = st.head.y;                                        // camera rides the swell with him
    const cx = H.x + 0.6, cz = H.z - 1.9; camera.position.set(cx, Math.max(H.y - 0.15, seaY(cx, cz, 136 + t) + 0.3), cz);   /* a passing crest must not cover his face */ camera.lookAt(H.x, H.y - 0.06, H.z); camera.updateMatrixWorld(); S.place(camera); S.W.sea.follow(camera);
  } };
}
