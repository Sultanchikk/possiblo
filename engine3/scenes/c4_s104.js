// c4 s104 — WS, open water, 35 mm, static. YEAR 8. The megalodon charges out of the dark at him. COUNTER in post.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { STANCE, HERO_YAW, SHARK_YAW, nose } from '/scenes/lib/c4/duel4.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k; E.G.uFogEnd.value = 55; E.G.uFogMax.value = 0.85;
  return { frames: 48, update(f) { const t = 200 + f / 30, u = f / 47; A.update(t);
    k.set(blendPose(UP.stand, STANCE, 0.3)); k.root.position.set(0, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.2, 0); k.ground(0); k.curl('L', 0.8); k.curl('R', 0.8); k.face({ open: 1, lookX: 0, lookY: 0 });
    const Y = SHARK_YAW - 0.6, d = 12 * (1 - u * u);   // 3/4 approach so the body reads behind the head
    nose(A, [0.4 - Math.cos(Y) * d, 1.7, -6 + Math.sin(Y) * d], Y, t * 1.4, { amp: 1.3, jaw: 0.15 + 0.2 * u });
    camera.fov = FOV(35); camera.position.set(2.4, 1.0, 4.6); camera.lookAt(-0.3, 1.9, -10); camera.updateMatrixWorld(); } };
}
