// c7 s77: close on Kirito, low, cold light from above; level brows. He looks at the syringe tray and understands. A blink. N18 at f6.
import * as K from '/core/kit.js'; import { lab, TRAY } from '/scenes/lib/c7/lab.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { ZERO } from '/scenes/lib/c7/under.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 45; const L = lab(E), k = kirito(scene), say = ((E, mo = 0) => k.face(Object.assign({}, E, { mouth: mo }))); E.GLOW.thresh = 0.97; L.doorPivot.rotation.y = 1.2;
  const KP = new THREE.Vector3(TRAY.x + 0.15, 0, TRAY.z + 0.75);
  return { frames: N, update(f) {
    const t = f / 30 + 3, bl = f >= 24 && f < 28 ? 1 : 0; E.G.uTime.value = t; L.update(t);
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.12], shR: [0.05, 0, -0.12], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], neck: [0.2, 0, 0], head: [0.25, 0, 0] }));
    k.root.position.copy(KP); k.root.rotation.y = Math.PI + 0.1; k.ground(0); k.curl('L', 0.4); k.curl('R', 0.4);
    say({ brow: 0.02, open: bl ? 0.05 : 0.8, lookX: 0, lookY: -0.55 }, 0);
    k.root.updateMatrixWorld(true); const hp = k.J.head.getWorldPosition(new THREE.Vector3());
    camera.fov = 30; camera.position.set(hp.x - 0.35, hp.y - 0.62, hp.z - 1.35); camera.lookAt(hp.x, hp.y + 0.02, hp.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
