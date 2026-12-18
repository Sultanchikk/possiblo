// Hook shot 28: knee height, looking up, rain past the lens. Kirito stands up in the crater, dripping, barefoot, fire behind him.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { crater, CRATER, FLAMES_BACK } from '/scenes/lib/crater.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles, GLOW } = E; const { x: CX, z: CZ, hr } = CRATER; const W = world(E, { hole: [CX, CZ, hr] }); const DY = W.R.deckY; const r = K.rnd(28);
  const C = crater(E, W.M, DY, { flames: FLAMES_BACK }); G.uPL.value[6].set(CX, DY + 1.5, CZ); G.uPLc.value[6].set(K.hex("#ff8a3a")); G.uPLr.value[6] = 14; G.uNPL.value = 7; GLOW.amount = 0.8;
  const KX = CX + 0.6, KZ = CZ + 2.3, FY = DY - 0.55;
  const k = kirito(scene); k.root.position.set(KX, FY, KZ); k.root.rotation.y = 0.35; const crouch = POSES.crouch, stand = Object.assign({}, POSES.stand, { shL: [0, 0, 0.1], shR: [0, 0, -0.1] });
  // near-lens rain streaks + drips running off his body
  const NN = 70, RN = addParticles(NN, { col: '#c9d6ea', stretch: 1 }), rn = []; for (let i = 0; i < NN; i++) rn.push([(r() < 0.5 ? -1 : 1) * (0.5 + r() * 1.2), r() * 3, r() * 1.0, r(), 0.003 + r() * 0.004]);
  const NDp = 120, DR = addParticles(NDp, { col: '#d8e6f6', stretch: 1 }), dr = []; for (let i = 0; i < NDp; i++) dr.push([(r() - 0.5) * 0.7, 0.2 + r() * 1.5, (r() - 0.5) * 0.35, r(), 0.003 + r() * 0.003]);
  camera.fov = 52; const S0 = 14, S1 = 60;
  return { frames: 90, update(f) {
    const t = f / FPS; G.uTime.value = 42 + t; const u = K.ease((f - S0) / (S1 - S0));
    const P = {}; for (const n of new Set([...Object.keys(crouch), ...Object.keys(stand)])) { const a = crouch[n] || [0, 0, 0], b = stand[n] || [0, 0, 0]; P[n] = a.map((v, i) => K.lerp(v, b[i], u)); }
    k.set(P); k.curl('L', 0.7 + 0.3 * u); k.curl('R', 0.7 + 0.3 * u); k.ground(FY); k.face({ brow: 0.3, open: 0.75, lookY: -0.3 + 0.3 * u }); k.vein(0.6);
    const hp = new THREE.Vector3(); k.J.chest.getWorldPosition(hp);
    // camera: knee height in front of him, tilting up as he rises; slow push
    camera.position.set(KX + 0.55 - 0.1 * u, DY + 0.5, CZ + 4.35 - 0.15 * K.ease(f / 89)); camera.lookAt(KX, K.lerp(FY + 0.7, hp.y + 0.2, u), KZ);
    camera.updateMatrixWorld(); W.sea.follow(camera); C.update(t + 5, 1, 6, camera);
    for (const p of C.plates.children) p.visible = p.position.distanceTo(camera.position) > 3.8;
    const cp = camera.position, fw = new THREE.Vector3(); camera.getWorldDirection(fw);
    for (let i = 0; i < NN; i++) { const q = rn[i], a = (t * 2.5 + q[3]) % 1; RN.pos[i * 3] = cp.x + fw.x * (0.6 + q[2]) + q[0]; RN.pos[i * 3 + 1] = cp.y + 1.5 - a * 3 + q[1] * 0; RN.pos[i * 3 + 2] = cp.z + fw.z * (0.6 + q[2]) + q[0] * 0.3;
      RN.size[i] = q[4]; RN.alpha[i] = 0.35; RN.vel[i * 3] = -2; RN.vel[i * 3 + 1] = -14; RN.vel[i * 3 + 2] = 0; }
    RN.commit();
    for (let i = 0; i < NDp; i++) { const q = dr[i], a = (t * 1.3 + q[3]) % 1; const y0 = FY + q[1] * (0.6 + 0.6 * u); DR.pos[i * 3] = KX + q[0]; DR.pos[i * 3 + 1] = y0 - a * a * 1.6; DR.pos[i * 3 + 2] = KZ + q[2];
      DR.size[i] = q[4]; DR.alpha[i] = 0.45 * (1 - a); DR.vel[i * 3] = 0; DR.vel[i * 3 + 1] = -4 * a - 0.5; DR.vel[i * 3 + 2] = 0; }
    DR.commit();
  } };
}
