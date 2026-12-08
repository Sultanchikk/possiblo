// c6 s17: low angle on Nalu (ground level, between him and the rail), wide lens, static, slight shake on effort. He rises and lifts the
// edge of the net with both arms, arcs flickering on his forearms. D1 'Go. Go now.' (film/lines/nalu_18.mp3) at f12.   (T 2-4)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export const LIP = [0.00,0.22,0.89,1.00,0.97,0.91,0.91,0.65,0.51,0.33,0.14,0.04,0.02,0.01,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.53,1.00,1.00,0.61,0.60,0.31,0.33,0.75,0.76,0.79,0.79,0.83,0.78,0.62,0.41,0.29,0.14,0.06,0.02,0.01]; export const LIP_AT = 12;
export async function build(E) {
  const { camera, G } = E; const NS = netScene(E); const DY = NS.DY; camera.fov = 50; const hp = new THREE.Vector3();
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = 93 + t; const st = NS.state(2.0 + t, f); const o = LIP[f - LIP_AT] || 0;
    NS.nalu.face({ open: o * 0.7, brow: -0.5, look: [0, 0.1], blink: 0, tense: 1 }); NS.nalu.J.head.getWorldPosition(hp);
    const j = K.rnd(300 + f), sh = st.up > 0 && st.up < 1 ? 0.012 : 0.004;
    camera.position.set(NX + 0.9 + (j() - 0.5) * sh, DY + 0.25 + (j() - 0.5) * sh, 32.4); camera.lookAt(NX + 0.1, DY + 1.55, 30.4); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
