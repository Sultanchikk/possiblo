// c6 s19: close on his hands in the mesh, long lens; static, then shake when the current hits again (T 7). Arcs flare, knuckles
// white, hands shake but hold. Chalk bull shark + lightning arrow in post. N8.   (T 6.6-9.8)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 26; let H = null;
  return { frames: 96, update(f) {
    const t = f / FPS; const T = 6.6 + t; G.uTime.value = 100 + t; const st = NS.state(T, f); NS.nalu.face({ open: 0.15, brow: -0.7, look: [0, 0.2], blink: 0, tense: 1 });
    if (!H) H = st.hands.clone(); const j = K.rnd(400 + f), sh = T > 7 && T < 7.6 ? 0.03 : T > 7 ? 0.008 : 0;
    camera.position.set(H.x + 0.7 + (j() - 0.5) * sh, H.y - 0.45 + (j() - 0.5) * sh, H.z + 1.25); camera.lookAt(H.x, H.y + 0.02, H.z); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
