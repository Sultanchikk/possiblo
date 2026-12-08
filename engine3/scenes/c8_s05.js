// c8 s05 (7.8-9.6 s, 54 f): close, low angle (camera at knee height) on Kirito, 50 mm. He says one number: "Thirty-four." (frame 15).
// Level brows, calm. Dust in the window light, sea water dripping off his chin. Static with a tiny drift.
import * as K from '/core/kit.js'; import { kMouth } from '/scenes/lib/c8/kmouth.js'; import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.hinges.forEach(h => h.visible = false); const r = K.rnd(85);
  const k = kirito(scene); k.root.position.set(0, 0, -1.9);
  const NM = 220, M = addParticles(NM, { col: '#d4d9ea', soft: 0.6 }), mp = []; for (let i = 0; i < NM; i++) mp.push([(r() - 0.5) * 2.5, 0.8 + r() * 2.2, -2.6 + r() * 1.6, 0.0025 + r() * 0.004, r() * 6]);
  const ND = 24, D = addParticles(ND, { col: '#e6f0ff', col2: '#9fb6d8', stretch: 0.02 }), dd = []; for (let i = 0; i < ND; i++) dd.push([(r() - 0.5) * 0.12, r(), r() * 0.8 + 0.6, 0.004 + r() * 0.003]);
  camera.fov = 34;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 108 + t; B.update(t + 7.8);
    k.set(Object.assign({}, POSES.stand, { neck: [0.12, 0, 0], head: [0.14, 0.05, 0], chest: [-0.03, 0, 0] })); k.curl('L', 0.6); k.curl('R', 0.6); k.ground(0);
    const b = f >= 38 && f <= 40 ? 0.15 : 1; k.face({ brow: 0.08, open: b, lookY: -0.35, lookX: 0.05 }); { const Lm = LIPS8.kirito_07, im = f - 15; kMouth(k, im >= 0 && im < Lm.length ? Lm[im] : 0); }
    const hp = new THREE.Vector3(); k.J.head.getWorldPosition(hp);
    const d = Math.sin(t * 0.8) * 0.02; camera.position.set(0.25 + d, 0.5, hp.z + 1.05); camera.lookAt(hp.x, hp.y + 0.12, hp.z); camera.updateMatrixWorld();
    for (let i = 0; i < NM; i++) { const q = mp[i]; M.pos[i * 3] = q[0] + Math.sin(t * 0.4 + q[4]) * 0.04; M.pos[i * 3 + 1] = q[1] + Math.sin(t * 0.3 + q[4]) * 0.02; M.pos[i * 3 + 2] = q[2]; M.size[i] = q[3]; M.alpha[i] = 0.4; }
    M.commit();
    // drips from the chin
    const chin = new THREE.Vector3(0, 0.27, 0.15); k.J.head.localToWorld(chin);
    for (let i = 0; i < ND; i++) { const q = dd[i], a = (t * q[2] + q[1]) % 1; D.pos[i * 3] = chin.x + q[0]; D.pos[i * 3 + 1] = chin.y - a * a * 1.4; D.pos[i * 3 + 2] = chin.z + q[0] * 0.3;
      D.vel[i * 3 + 1] = -2.8 * a - 0.2; D.size[i] = q[3]; D.alpha[i] = a < 0.05 ? 0 : 0.7; }
    D.commit();
  } };
}
