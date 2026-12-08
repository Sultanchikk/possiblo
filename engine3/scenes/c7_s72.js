// c7 s72: slow-mo insert. The guard's rifle barrel points at Kirito's chest; one flick of Kirito's finger and the barrel folds into a U. Rain hangs. Metal bend.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, yawTo, bentRifle } from '/scenes/lib/c7/shipG.js'; import { POSES } from '/scenes/lib/kirito.js'; import { ZERO } from '/scenes/lib/c7/under.js';
import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 50; const D = shipG(E, { guard: false }), k = D.k; E.GLOW.thresh = 0.97; Object.assign(E.RAIN, { speed: 0.12, len: 0.08 });
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), side = new THREE.Vector3(dir.z, 0, -dir.x);
  const rm = K.toon('#454a52', '#121418', { mid: '#2a2e34' }), holder = new THREE.Group(); scene.add(holder);
  holder.position.copy(G0).addScaledVector(dir, 0.55).add(new THREE.Vector3(0, 1.25, 0)); holder.lookAt(holder.position.clone().add(dir).add(new THREE.Vector3(0, 0.12, 0)));
  const R = bentRifle(holder, rm);
  // guard's gloved hands on the rifle body
  const gm = K.toon('#2a2d33', '#0e0f12'); for (const [z, y] of [[-0.42, -0.1], [-0.12, -0.08]]) { const h = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), gm)); h.position.set(0, y, z); h.scale.set(1.1, 0.9, 1.3); holder.add(h); }
  const chainR = ['shR', 'elR', 'wrR'].map(n => k.J[n]).filter(Boolean);
  return { frames: N, update(f) {
    const t = f / FPS, flick = K.ease((f - 14) / 4), bend = K.ease((f - 17) / 16) * 1.0;
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.1], elL: [-0.1, 0, 0], neck: [0.2, 0, 0], head: [0.32, 0, 0] }));
    k.root.position.copy(K1); k.root.rotation.y = yawTo(K1, G0); k.ground(DY); k.curl('L', 0.6); k.curl('R', 0.85 - 0.45 * flick * (1 - K.ease((f - 22) / 8)));
    D.say({ brow: 0.62, open: 0.65, lookX: 0, lookY: -0.15 }, 0);
    R.set(bend); holder.updateMatrixWorld(true); const tip = R.root.localToWorld(R.at(0.5, 0).clone());
    const tgt = tip.clone().addScaledVector(side, 0.09 - 0.12 * flick).add(new THREE.Vector3(0, 0.02, 0)).addScaledVector(dir, 0.05);
    k.root.updateMatrixWorld(true); if (chainR.length === 3) ccd(chainR.slice(0, 2), chainR[2], tgt, 10, 1);
    const mid = R.root.localToWorld(new THREE.Vector3(0, 0.05, 0.2));
    camera.fov = 30; camera.position.copy(mid).addScaledVector(side, -1.05).add(new THREE.Vector3(0, 0.22, 0)).addScaledVector(dir, -0.1); camera.lookAt(mid.x, mid.y + 0.05, mid.z); camera.updateProjectionMatrix();
    D.update(t, camera);
  } };
}
