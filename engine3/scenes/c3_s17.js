// c3 s17 (3.3 s): extreme close on his face, side, long lens, very slow push-in. The last bubbles leave his mouth.
// Chalk timer beside him (post): 1:48... 1:49. N6a "A normal person blacks out after about two minutes without air."
// s18 (opts.eyes): extreme close on his eyes, static; the timer reaches 1:50, his eyes roll and close.
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; const { THREE } = K;
export function faceClose(E, { frames, eyes = false }) {
  const { camera, G, addParticles } = E; const S = fallSet(E, { bubbles: 0 }); S.pose('limp'); const r = K.rnd(17);
  const NB = 14, B = addParticles(NB, { col: '#cfe6f2', ring: true }), bb = []; for (let i = 0; i < NB; i++) bb.push([r() * 2.5, 0.008 + r() * 0.02, (r() - 0.5) * 0.02]);
  camera.fov = eyes ? 7 : 12;
  return { frames, update(f) { const t = f / 30; G.uTime.value = 80 + t; const d = 75 + t * 0.5; S.update(t + 20, d, { vfall: 0.5, yaw: 0.85 + t * 0.03 });
    G.uPL.value[6].set(X + 1.2, -d + 2.2, Z - 1.0); G.uPLc.value[6].set(K.hex('#3f78b8').multiplyScalar(0.9)); G.uPLr.value[6] = 3;   // a faint cold rim
    const H = S.k.J.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.1, 0));
    const close = eyes ? K.ease(Math.max(0, Math.min(1, (f - 30) / 35))) : 0;
    S.k.face(eyes ? { open: 1 - close, lookY: 0.9 * close, sad: 0.4 } : { open: 0.75, sad: 0.6, mouth: 0.35, lookY: 0.1 });
    for (let i = 0; i < NB; i++) { const q = bb[i], a = t - q[0]; const on = !eyes && a > 0;
      B.pos[i * 3] = H.x + q[2]; B.pos[i * 3 + 1] = H.y - 0.07 + a * 0.35; B.pos[i * 3 + 2] = H.z + 0.15 + a * 0.02; B.size[i] = q[1]; B.alpha[i] = on ? 0.8 : 0; }
    B.commit();
    const dist = eyes ? 2.2 : 2.8 - 0.25 * (f / frames);
    camera.position.set(H.x + dist * 0.75, H.y + 0.03, H.z + dist * 0.66); camera.lookAt(H.x, H.y + (eyes ? -0.05 : -0.03), H.z + 0.05); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
export async function build(E) { return faceClose(E, { frames: 99 }); }
