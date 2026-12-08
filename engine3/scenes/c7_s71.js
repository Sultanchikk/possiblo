// c7 s71: low on Kirito, close. Two words: "I was ten." D8 kirito_06 at f8. Angry brows. Static. Rain.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { lensRain } from '/scenes/lib/c7/deck.js'; import { LIPS7 } from '/scenes/lib/c7/lips.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 45, env = LIPS7.kirito_06; const D = shipG(E, { guard: false }), k = D.k, rain = lensRain(E, 40, 71); E.GLOW.thresh = 0.97;
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), side = new THREE.Vector3(dir.z, 0, -dir.x);
  return { frames: N, update(f) {
    const t = f / FPS;
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.1], shR: [0.05, 0, -0.1], elL: [-0.1, 0, 0], elR: [-0.1, 0, 0], neck: [0.2, 0, 0], head: [0.3, 0, 0] }));
    k.root.position.copy(K1); k.root.rotation.y = yawTo(K1, G0); k.ground(DY); k.curl('L', 0.6); k.curl('R', 0.6);
    D.say({ brow: 0.9, open: 0.6, lookX: 0, lookY: -0.45 }, Math.min(1, (env[f - 8] || 0) * 1.1)); k.vein(0.4); D.drip(t, 0.1);
    k.root.updateMatrixWorld(true); const hp = k.J.head.getWorldPosition(new THREE.Vector3());
    camera.fov = 26; camera.position.copy(hp).addScaledVector(dir, -1.5).addScaledVector(side, -0.3).add(new THREE.Vector3(0, -0.75, 0)); camera.lookAt(hp.x, hp.y + 0.12, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
