// c8: shared setup for the laptop-screen shots (s08, s09, s12): bridge with the lid open and a camera in front of the screen.
import * as K from '/core/kit.js'; import { bridge } from '/scenes/lib/c8/bridge.js'; const { THREE } = K;
export function laptopShot(E) {
  const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.hinges.forEach(h => h.visible = false); B.setLid(1.85); E.G.uPLr.value[3] = 1.7;
  E.G.uFogStart.value = 0.8; E.G.uFogEnd.value = 4; E.G.uFogMax.value = 0.7;
  B.scene = E.scene; B.lap.updateMatrixWorld(true);
  const c = new THREE.Vector3(), n = new THREE.Vector3(); B.glass.getWorldPosition(c); B.glass.getWorldDirection(n);
  /** place the camera at distance d in front of the screen point (u, v in metres from the centre, screen plane) */
  B.aim = (camera, d, u = 0, v = 0, side = 0, up = 0) => { const q = new THREE.Quaternion(); B.glass.getWorldQuaternion(q); const X = new THREE.Vector3(1, 0, 0).applyQuaternion(q), Y = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const T = c.clone().addScaledVector(X, u).addScaledVector(Y, v); camera.position.copy(T).addScaledVector(n, d).addScaledVector(X, side).addScaledVector(Y, up); camera.up.copy(Y); camera.lookAt(T); camera.up.set(0, 1, 0); camera.updateMatrixWorld(); };
  return B;
}
