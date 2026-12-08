// c7 s70: high on the guard, small under Kirito's shoulder. He talks fast, hands trembling.
// D7 guard_03 at f6 ("Kid... come on. I was just following orders."). Static. Rain.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo, guardCU, guardBody } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { lensRain } from '/scenes/lib/c7/deck.js'; import { LIPS7 } from '/scenes/lib/c7/lips.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 125, env = LIPS7.guard_03; const D = shipG(E, { guard: false }), k = D.k, rain = lensRain(E, 40, 70); E.GLOW.thresh = 0.97;
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), side = new THREE.Vector3(dir.z, 0, -dir.x);
  const g = guardCU(scene); g.root.position.copy(G0).add(new THREE.Vector3(0, 1.58, 0)); g.root.rotation.y = Math.atan2(dir.x, dir.z); const body = guardBody(E, G0, g.root.rotation.y); body.set({ armL: 0.05, elbL: -0.3 });
  return { frames: N, update(f) {
    const t = f / FPS, tr = (K.rnd(f * 5)() - 0.5), m = Math.min(1, (env[f - 6] || 0) * 1.15);
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.1], shR: [0.05, 0, -0.1], elL: [-0.1, 0, 0], elR: [-0.1, 0, 0], neck: [0.2, 0, 0], head: [0.32, 0, 0] }));
    k.root.position.copy(K1); k.root.rotation.y = yawTo(K1, G0); k.ground(DY); k.curl('L', 0.6); k.curl('R', 0.6); D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0); D.drip(t, 0.08);
    g.arm.sh.rotation.set(-1.1 + tr * 0.03, 0, 0.35); g.arm.el.rotation.set(-1.2 + tr * 0.04, 0, 0); g.torso.rotation.set(-0.05 + tr * 0.01, 0, tr * 0.01);
    g.head.rotation.set(-0.35 + m * 0.04, Math.sin(t * 7) * 0.04 * (m > 0.1 ? 1 : 0), 0);
    g.face({ open: 0.05 + m * 0.6, brow: 0.95, tense: 0.5, look: [0, 0.6], blink: (f % 47) < 2 ? 1 : 0 });
    const hp = g.head.getWorldPosition(new THREE.Vector3());
    camera.fov = 36; camera.position.copy(K1).add(new THREE.Vector3(0, 2.5, 0)).addScaledVector(side, 1.0).addScaledVector(dir, 0.1); camera.lookAt(hp.x, hp.y - 0.25, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
