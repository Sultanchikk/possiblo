// c7 s69: low on Kirito, one step from the guard. He looks down at him. Deck lamps behind his head (warm rim). Static. Rain.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { lensRain } from '/scenes/lib/c7/deck.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 40; const D = shipG(E, { guard: false }), k = D.k, rain = lensRain(E, 40, 69); E.GLOW.thresh = 0.97;
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), side = new THREE.Vector3(dir.z, 0, -dir.x);
  return { frames: N, update(f) {
    const t = f / FPS, b = Math.sin(t * 1.6) * 0.008;
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.1], shR: [0.05, 0, -0.1], elL: [-0.1, 0, 0], elR: [-0.1, 0, 0], neck: [0.2, 0, 0], head: [0.32, 0, 0], chest: [b, 0, 0] }));
    k.root.position.copy(K1); k.root.rotation.y = yawTo(K1, G0); k.ground(DY); k.curl('L', 0.5); k.curl('R', 0.5);
    D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0); k.vein(0.35); D.drip(t, 0.12);
    k.root.updateMatrixWorld(true); const hp = k.J.head.getWorldPosition(new THREE.Vector3());
    camera.fov = 40; camera.position.copy(G0).add(new THREE.Vector3(0, 1.25, 0)).addScaledVector(side, -0.45).addScaledVector(dir, -0.9); camera.lookAt(hp.x, hp.y - 0.25, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
