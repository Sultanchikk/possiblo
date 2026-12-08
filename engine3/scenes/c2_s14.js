// c2 s14 (30.9-33.6 s, 81 f): wide under the sea ice, long lens: a Greenland shark drifts past the lens like a log. Static camera, it passes.
// Small motion: floating particles, light shafts from the ice, the slow tail. Light: cold grey-green from the ice above.
import * as K from '/core/kit.js'; import { shark, underIce } from '/scenes/lib/c2/shark.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const U = underIce(E); const S = shark(E.scene, { L: 4.4 }); S.root.rotation.y = -Math.PI / 2 + 0.12;
  camera.fov = 30;
  return { frames: 81, update(f) { const t = f / 30; G.uTime.value = t; U.update(t);
    S.root.position.set(3.6 - t * 1.15, -0.2 + Math.sin(t * 0.6) * 0.05, -1.0 - t * 0.12);
    camera.position.set(-0.4, -0.7, 6.2); camera.lookAt(0.2, -0.1, -1.0); camera.updateMatrixWorld(); } };
}
