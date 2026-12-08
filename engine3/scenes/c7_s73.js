// c7 s73: wide, silence beat. The guard stares at the bent rifle and sits down on the wet deck. Kirito walks away aft, toward the hatch. Rain only.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo, bentRifle } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { kWalk } from '/scenes/lib/c7/deck.js'; const { THREE } = K;
export const HATCH = new THREE.Vector3(-2, DY, 121.6);   // the deckhouse box in shipG: the door below deck (s74)
export async function build(E) {
  const { camera } = E, N = 75; const D = shipG(E), k = D.k, g = D.guard; E.GLOW.thresh = 0.97;
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), side = new THREE.Vector3(dir.z, 0, -dir.x);
  g.rifle.visible = false; const rm = K.toon('#454a52', '#121418', { mid: '#2a2e34' }); const R = bentRifle(g.w.root, rm); R.set(1); R.root.position.set(0.05, 1.05, 0.5); R.root.rotation.x = 0.5;
  const away = new THREE.Vector3().subVectors(HATCH, K1).setY(0).normalize();
  return { frames: N, update(f) {
    const t = f / FPS, s = K.ease((f - 22) / 22), turn = K.ease((f - 6) / 10), walk = f > 12 ? (t - 12 / FPS) : 0;
    g.w.set({ lean: -0.1 * s, armL: -0.7 + 0.2 * s, armR: -0.6 + 0.2 * s, elbL: -0.9, elbR: -0.9, headX: 0.45, legL: -1.45 * s, legR: -1.35 * s });
    g.w.root.position.set(G0.x, DY - 0.74 * s, G0.z); g.w.root.rotation.y = yawTo(G0, K1);
    const kp = K1.clone().addScaledVector(away, Math.max(0, walk) * 0.95);
    k.set(Object.assign({}, ZERO, walk > 0 ? kWalk(Object.assign({}, POSES.stand), walk * 5.2, 0.75) : POSES.stand)); k.root.position.copy(kp);
    k.root.rotation.y = yawTo(K1, G0) * (1 - turn) + Math.atan2(away.x, away.z) * turn; k.ground(DY); D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0); D.drip(t, 0);
    D.muzzle(null, 0);
    camera.fov = 40; camera.position.copy(G0).addScaledVector(side, 5.6).addScaledVector(dir, -3.2).add(new THREE.Vector3(0, 2.1, 0)); camera.lookAt(G0.x - 2.2, DY + 0.8, G0.z + 0.6); camera.updateProjectionMatrix();
    D.update(t, camera);
  } };
}
