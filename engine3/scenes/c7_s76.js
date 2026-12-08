// c7 s76: insert, slow track along the tray of used syringes, each labelled with a date. Tube-light flicker. N17 at f6.
import * as K from '/core/kit.js'; import { lab, TRAY } from '/scenes/lib/c7/lab.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 125; const L = lab(E); L.doorPivot.rotation.y = 1.6;
  return { frames: N, update(f) {
    const t = f / 30, u = K.ease(f / (N - 1)); E.G.uTime.value = t; L.update(t);
    const c = new THREE.Vector3(TRAY.x, TRAY.y + 0.02, TRAY.z);
    camera.fov = 30; camera.position.set(c.x - 0.25 + 0.4 * u, c.y + 0.34, c.z + 0.55); camera.lookAt(c.x - 0.12 + 0.3 * u, c.y, c.z - 0.02); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
