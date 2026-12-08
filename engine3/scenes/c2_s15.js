// c2 s15 (33.6-37.4 s, 114 f): close on the shark's eye and scarred skin, long lens, slow push-in. Chalk "400 YEARS" with a tally ruler (post).
import * as K from '/core/kit.js'; import { shark, underIce } from '/scenes/lib/c2/shark.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const U = underIce(E); const S = shark(E.scene, { L: 4.4 }); S.root.rotation.y = -Math.PI / 2;
  camera.fov = 28;
  return { frames: 114, update(f) { const t = f / 30; G.uTime.value = t * 0.5; U.update(t);
    S.root.position.set(1.2 - t * 0.12, -0.3, -0.3);
    const e = new THREE.Vector3(); S.eyes[1].getWorldPosition(e);
    const k = K.ease(f / 113); camera.position.set(e.x - 0.25 + 0.05 * k, e.y + 0.18, e.z + 2.2 - 0.5 * k); camera.lookAt(e.x - 0.4, e.y - 0.05, e.z); camera.updateMatrixWorld(); } };
}
