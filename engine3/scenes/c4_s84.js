// c4 s84 — WS, long lens 85->105 mm (zoom push-in; 135 mm cannot hold 18 m at this distance). A head the size of a car slides out of the dark. CHALK measuring line "18 M" in post.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { hero: null }); E.G.uFogEnd.value = 80; E.G.uFogMax.value = 0.7;
  return { frames: 123, update(f) { const t = 60 + f / 30; A.update(t); const u = f / 122;
    A.sharkAt([-24 + 19 * u, 2.4, -13], 0.15, t * 0.6, { amp: 0.6, jaw: 0.08 });
    const d = K.ease(u); camera.fov = FOV(85 + 20 * d); camera.position.set(0, 1.4, 15); camera.lookAt(-17 + 19 * u, 2.6, -13); camera.updateMatrixWorld(); } };
}
