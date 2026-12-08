// c8 s01 (0.0-1.8 s, 54 f): inside the bridge, camera on the floor, wide lens, looking at the steel door.
// 8 frames of stillness -> a palm-shaped dent pushes through -> hinges tear -> the door falls flat toward us like a page and slams.
// Dust ring rolls out over the deck plates; Kirito stands revealed in the red corridor, arm still out.
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); const r = K.rnd(81);
  const k = kirito(scene); k.root.position.set(0.05, 0, BR.doorZ - 0.75); k.root.rotation.y = 0;
  const push = Object.assign({}, POSES.stand, { shR: [-1.35, 0, 0.05], elR: [-0.15, 0, 0], shL: [0.1, 0, 0.1], spine: [0.1, 0, 0], chest: [0.05, 0, 0], hipR: [-0.25, 0, 0], knR: [0.3, 0, 0], hipL: [0.15, 0, 0] });
  // floating dust motes (lit by the windows) + the slam ring
  const NM = 260, M = addParticles(NM, { col: '#c9cfe0', soft: 0.6 }), mp = []; for (let i = 0; i < NM; i++) mp.push([(r() - 0.5) * 6, r() * 2.6, BR.doorZ + 0.3 + r() * 4, 0.004 + r() * 0.006, r() * 6]);
  const ND = 700, D = addParticles(ND, { col: '#a9a2b4', col2: '#6c6678', soft: 0.7 }), dp = [];
  for (let i = 0; i < ND; i++) { const a = r() * Math.PI - Math.PI * 0.0, along = r(); dp.push([(r() - 0.5) * 1.2, along, r(), 0.02 + r() * 0.05, r()]); }
  camera.fov = 74;                                                   // wide 24 mm-ish
  const F_DENT = 8, F_FALL = 16, F_SLAM = 30;
  return { frames: 54, update(f) {
    const t = f / FPS; G.uTime.value = 100 + t; B.update(t);
    // door: dent, hinge pop, fall (accelerating like a page), tiny bounce
    B.dent.value = 0.16 * K.ease((f - F_DENT) / 4) + 0.03 * K.ease((f - F_FALL + 2) / 4);
    B.hinges.forEach((h, i) => { const u = Math.max(0, f - F_FALL + 1 - i); h.position.z = BR.doorZ + 0.06 + u * 0.03; h.rotation.x = u * 0.3; h.position.y = [0.35, 1.0, 1.75][i] - u * u * 0.004; });
    let a = 0; if (f >= F_FALL) { const u = Math.min(1, (f - F_FALL) / (F_SLAM - F_FALL)); a = Math.PI / 2 * u * u; }
    if (f > F_SLAM) a = Math.PI / 2 - 0.05 * Math.max(0, Math.sin((f - F_SLAM) / 6 * Math.PI)) * Math.exp(-(f - F_SLAM) / 6);
    B.pivot.rotation.x = a;
    // Kirito: arm out (pushed), lowers it after the slam
    const ul = K.ease((f - F_SLAM - 4) / 16); const P = {}; for (const n of Object.keys(push)) P[n] = push[n].map((v, i) => K.lerp(v, (POSES.stand[n] || [0, 0, 0])[i], ul));
    k.set(P); k.curl('L', 0.6); k.curl('R', 0.15 + 0.5 * ul); k.ground(0); k.face({ brow: 0.06, open: 0.8 });
    // camera: on the floor, static, shake on the slam
    const sh = f >= F_SLAM && f < F_SLAM + 8 ? (1 - (f - F_SLAM) / 8) : 0;
    camera.position.set(0.7 + Math.sin(f * 2.1) * 0.03 * sh, 0.2 + Math.sin(f * 3.7) * 0.04 * sh, -0.95);
    camera.lookAt(-0.1, 1.2 + Math.sin(f * 2.9) * 0.03 * sh, BR.doorZ); camera.updateMatrixWorld();
    for (let i = 0; i < NM; i++) { const q = mp[i]; M.pos[i * 3] = q[0] + Math.sin(t * 0.4 + q[4]) * 0.05; M.pos[i * 3 + 1] = q[1] + Math.sin(t * 0.3 + q[4] * 2) * 0.03 + (f > F_SLAM ? 0.0 : 0); M.pos[i * 3 + 2] = q[2]; M.size[i] = q[3]; M.alpha[i] = 0.35; }
    M.commit();
    // dust ring: born along the slammed door edge, rolls out low over the deck
    for (let i = 0; i < ND; i++) { const q = dp[i]; const u = f - F_SLAM; if (u < 0) { D.alpha[i] = 0; continue; }
      const side = q[0] < 0 ? -1 : 1, z0 = BR.doorZ + 0.05 + q[1] * BR.doorH; const sp = (1 - Math.exp(-u / 7)) * (0.6 + q[2] * 1.4);
      const edge = q[1] > 0.92 || Math.abs(q[0]) > 0.45;                         // front edge pushes forward, sides push out
      const x = side * (BR.doorW / 2 + sp * (edge ? 0.3 : 1)) * (Math.abs(q[0]) / 0.6), z = z0 + (q[1] > 0.92 ? sp * 0.8 : 0);
      D.pos[i * 3] = x; D.pos[i * 3 + 1] = 0.03 + q[3] * 2 + sp * 0.12 * q[4]; D.pos[i * 3 + 2] = z; D.size[i] = q[3] * (1 + u * 0.06); D.alpha[i] = 0.55 * Math.exp(-u / 22); }
    D.commit();
  } };
}
