// Hook shot 30: low angle, slow push-in on Kirito. He lifts his eyes. (Freeze, colour drain, card TEN YEARS EARLIER and the dissolve are done in post.)
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { crater, CRATER, FLAMES_BACK } from '/scenes/lib/crater.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, GLOW, addParticles } = E; const { x: CX, z: CZ, hr } = CRATER; const W = world(E, { hole: [CX, CZ, hr] }); const DY = W.R.deckY; const r = K.rnd(30);
  const C = crater(E, W.M, DY, { flames: FLAMES_BACK }); G.uPL.value[6].set(CX, DY + 1.5, CZ); G.uPLc.value[6].set(K.hex('#ff8a3a')); G.uPLr.value[6] = 12; G.uNPL.value = 7; GLOW.amount = 0.7;
  const KX = CX + 0.6, KZ = CZ + 2.3, FY = DY - 0.55;
  const k = kirito(scene); k.root.position.set(KX, FY, KZ); k.root.rotation.y = 0.15; k.set(Object.assign({}, POSES.stand, { shL: [0, 0, 0.12], shR: [0, 0, -0.12] })); k.curl('L', 1); k.curl('R', 1); k.ground(FY); k.vein(0.8);
  const NDp = 90, DR = addParticles(NDp, { col: '#d8e6f6', stretch: 1 }), dr = []; for (let i = 0; i < NDp; i++) dr.push([(r() - 0.5) * 0.6, 0.6 + r() * 1.2, (r() - 0.5) * 0.3, r(), 0.003 + r() * 0.003]);
  const LIFT = 30;
  return { frames: 75, update(f) {
    const t = f / FPS; G.uTime.value = 48 + t; const u = K.ease((f - LIFT) / 16);
    k.set({ head: [-0.4 + 0.42 * u, 0, 0], neck: [-0.15 + 0.12 * u, 0, 0] }); k.face({ brow: 0.48, open: 0.55 + 0.45 * u, lookY: -0.7 + 0.75 * u, lookX: 0 });
    const hp = new THREE.Vector3(); k.J.head.getWorldPosition(hp); const e = K.ease(f / 74);
    camera.fov = K.lerp(40, 30, e); camera.updateProjectionMatrix();
    camera.position.set(KX + 0.35, DY + 0.45, CZ + 4.45 - 0.5 * e); camera.lookAt(KX, K.lerp(hp.y - 0.45, hp.y - 0.1, e), KZ);
    camera.updateMatrixWorld(); W.sea.follow(camera); C.update(t + 11, 1, 6, camera);
    for (let i = 0; i < NDp; i++) { const q = dr[i], a = (t * 1.3 + q[3]) % 1; DR.pos[i * 3] = KX + q[0]; DR.pos[i * 3 + 1] = FY + q[1] - a * a * 1.6; DR.pos[i * 3 + 2] = KZ + q[2];
      DR.size[i] = q[4]; DR.alpha[i] = 0.45 * (1 - a); DR.vel[i * 3] = 0; DR.vel[i * 3 + 1] = -4 * a - 0.5; DR.vel[i * 3 + 2] = 0; }
    DR.commit();
  } };
}
