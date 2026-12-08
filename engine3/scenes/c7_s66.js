// c7 s66: high angle on the guard (from Chunk 3). He aims and fires point-blank at Kirito walking toward him. Muzzle flash, shell casings. Gunfire.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { kWalk } from '/scenes/lib/c7/deck.js'; import { AIM } from '/scenes/lib/c7/riflemen.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 45; const D = shipG(E), k = D.k, g = D.guard; E.GLOW.thresh = 0.97;
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), KS = G0.clone().addScaledVector(dir, 7.5);
  return { frames: N, update(f) {
    const t = f / FPS, fire = f >= 6, kp = KS.clone().addScaledVector(dir, -0.9 * t);
    k.set(Object.assign({}, ZERO, kWalk(Object.assign({}, POSES.stand), t * 5.2, 0.8), { head: [-0.05, 0, 0] })); k.root.position.copy(kp); k.root.rotation.y = yawTo(kp, G0); k.ground(DY);
    D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0); D.drip(t, 0);
    const kick = fire ? Math.max(0, Math.sin(f * 2.3)) * 0.06 : 0; g.w.set(Object.assign({}, AIM, { lean: AIM.lean - kick, headX: AIM.headX + kick }));
    g.w.root.rotation.y = yawTo(G0, kp); g.w.root.updateMatrixWorld(true);
    const T = g.R.flash(t, fire ? 1 : 0); D.muzzle(T[0], fire && K.rnd(f * 7)() < 0.6 ? 1 : 0); g.R.tracers(t, kp.clone().setY(DY + 1.4), fire ? 1 : 0, 0.5); D.casings(t, fire);
    camera.fov = 42; camera.position.set(G0.x + 3.0, DY + 4.6, G0.z + 3.0); camera.lookAt(G0.x - 3.6, DY + 0.7, G0.z - 1.2); camera.updateProjectionMatrix();
    D.update(t, camera);
  } };
}
