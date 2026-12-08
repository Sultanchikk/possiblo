// c7 s02: ground level on the deck plates, long lens, static. His bare feet stop beside Nalu's reaching hand. Rain splashes on the plates.
import * as K from '/core/kit.js'; import { deck, kWalk, FPS } from '/scenes/lib/c7/deck.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, addParticles } = E;
  const D = deck(E, { nalu: 'face', net: 'on' }); const DY = D.DY;
  D.nalu.root.updateMatrixWorld(true); const H = new THREE.Vector3(); D.nalu.J.wrR.getWorldPosition(H);
  const k = kirito(scene); const B = new THREE.Vector3(H.x - 0.75, 0, H.z + 0.25), A = B.clone().add(new THREE.Vector3(-2.6, 0, -0.4)), dir = B.clone().sub(A);
  k.root.rotation.y = Math.atan2(dir.x, dir.z);
  // splashes on the plates: short-lived rings of droplets
  const r = K.rnd(12), NS = 160, SP = addParticles(NS, { col: '#c9d6ea', stretch: 1 }), sp = []; for (let i = 0; i < NS; i++) sp.push([H.x + (r() - 0.5) * 3, H.z + (r() - 0.3) * 2.5, r(), r() * 6.28]);
  const N = 36, STOP = 22; camera.fov = 18;
  return { frames: N, update(f) {
    const t = f / FPS, u = K.ease(Math.min(1, f / STOP));
    k.root.position.lerpVectors(A, B, u); const amp = 1 - K.ease(Math.min(1, Math.max(0, (f - 12) / 10)));
    k.set(kWalk(POSES.stand, u * 14.0, amp)); k.curl('L', 0.4); k.curl('R', 0.4); k.ground(DY); k.vein(0.3);
    camera.position.set(H.x + 1.2, DY + 0.13, H.z + 1.5); camera.lookAt(H.x - 0.35, DY + 0.22, H.z - 0.1); D.update(t, camera);
    for (let i = 0; i < NS; i++) { const q = sp[i], a = (t * 3 + q[2]) % 1, rr = 0.02 + a * 0.06; SP.pos[i * 3] = q[0] + Math.cos(q[3]) * rr; SP.pos[i * 3 + 1] = DY + 0.01 + a * (1 - a) * 0.25; SP.pos[i * 3 + 2] = q[1] + Math.sin(q[3]) * rr;
      SP.size[i] = 0.0025; SP.alpha[i] = 0.4 * (1 - a); SP.vel[i * 3] = 0.25 * Math.cos(q[3]); SP.vel[i * 3 + 1] = 0.5 - a; SP.vel[i * 3 + 2] = 0.25 * Math.sin(q[3]); }
    SP.commit();
  } };
}
