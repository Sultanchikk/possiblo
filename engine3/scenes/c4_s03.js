// c4 s03 — MWS, low, side, 35 mm, tiny drift. Nalu steps off and drops. Kirito hesitates one beat, then steps after him.
import * as K from '/core/kit.js'; import { ledge, KID, NAL, NP } from '/scenes/lib/c4/ledge1.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const WY = -0.38;
export async function build(E) {
  const { camera, addParticles } = E; const W = ledge(E);
  const N = 260, SP = addParticles(N, { col: '#d8f0f6', col2: '#5fa9c4', soft: 0.4 }), sp = []; const r = K.rnd(31);
  for (let i = 0; i < N; i++) sp.push([r() * Math.PI * 2, 0.6 + r() * 1.6, 1.2 + r() * 1.6, 0.01 + r() * 0.02, i < N / 2 ? 0 : 1]);
  const kSt = new THREE.Vector3();
  // Nalu: steps forward (f 0-8), drops (8-20). Kid: still (hesitates) until 26, steps 26-34, drops 34-47
  const drop = (f, f0) => { const u = f - f0; return u <= 0 ? 0 : -0.45 * Math.min(1, (u / 6) ** 2) - Math.max(0, u - 6) / 30 * 3.2; };
  const SPL = [[8 + 5, NAL.x - 0.05, NAL.z + 0.95], [34 + 5, KID.x, KID.z + 0.8]];
  return { frames: 48, update(f) { const t = 3 + f / 30;
    const ns = K.ease(f / 8), ny = f > 8 ? drop(f, 8) : 0;
    const nal = { pose: blendPose(NP.stand, NP.step, ns), x: NAL.x - 0.05, z: NAL.z + 0.15 + 0.8 * ns, yaw: 0, y: ny };
    const ks = K.ease((f - 26) / 8), ky = f > 34 ? drop(f, 34) : 0;
    const kid = { pose: UP.stand, z: KID.z + 0.8 * ks, y: ky };
    kSt.set(KID.x + 0.05, 0.08, KID.z + 0.2 + 0.8 * ks);
    W.update(t, camera, { kid, nal, st: f > 34 ? null : kSt });
    W.k.face({ open: f > 30 ? 0.6 : 0.05, eyes: 0.95, wide: f > 12 && f < 30 ? 1 : 0, lookY: f > 10 && f < 26 ? -0.8 : 0 });
    for (let i = 0; i < N; i++) { const q = sp[i], [f0, x, z] = SPL[q[4]], a = (f - f0) / 30;
      if (a < 0 || a > 0.9) { SP.alpha[i] = 0; continue; }
      SP.pos[i * 3] = x + Math.cos(q[0]) * q[1] * 0.75 * a; SP.pos[i * 3 + 1] = WY + q[2] * a - 4.9 * a * a; SP.pos[i * 3 + 2] = z + Math.sin(q[0]) * q[1] * 0.75 * a;
      SP.size[i] = q[3]; SP.alpha[i] = SP.pos[i * 3 + 1] > WY ? 0.9 * (1 - a) : 0; }
    SP.commit(); SPL.forEach(([f0, x, z], j) => W.rings[j].set(x, z, f >= f0 ? (f - f0) / 30 : -1));
    camera.fov = 2 * Math.atan(12 / 35) * 180 / Math.PI; camera.position.set(KID.x - 3.0 - 0.06 * f / 48, 0.55, KID.z + 0.7); camera.lookAt(KID.x + 0.2, 0.3, KID.z + 0.6); camera.updateMatrixWorld(); W.cam(t, camera); } };
}
