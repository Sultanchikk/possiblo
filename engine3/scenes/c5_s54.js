// c5 s54 (1.2 s): under water, looking down, 50 mm, static. The stone falls into the black; a small silt puff where it lands.
import * as K from '/core/kit.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { stone } from '/scenes/lib/c5/stone.js'; const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY, addParticles } = E; DS.look(E, { fog: 16, key: 0.7 }); Object.assign(SKY, { top: K.hex('#0c2638'), hor: K.hex('#071a26'), deep: K.hex('#010304') });
  DS.seabed(scene, { rocks: 12, seed: 54, span: 20, flat: true }); K.flush(scene); const S = stone(scene); S.scale.setScalar(1.4); const SPk = DS.specks(E, { n: 500, r: 3, col: '#8fc4d4' });
  const NP = 160, P = addParticles(NP, { col: '#5d5a52', soft: 0.9 }), r = K.rnd(54), pq = []; for (let i = 0; i < NP; i++) { const a = r() * 6.283; pq.push([Math.cos(a), Math.sin(a), 0.3 + r() * 0.7, 0.03 + r() * 0.05]); }
  camera.fov = 27; camera.position.set(0.2, 6, 0.3); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 36, update(f) {
    const t = f / FPS; G.uTime.value = t; const y = Math.max(0.08, 5.4 - 6.5 * t); S.position.set(0.05 * t, y, 0.03); S.rotation.set(t * 2, t, 0);
    const a = t - 0.82; for (let i = 0; i < NP; i++) { const q = pq[i], s = a > 0 ? (1 - Math.exp(-a * 5)) * q[2] : 0; P.pos[i * 3] = q[0] * s; P.pos[i * 3 + 1] = 0.08 + s * 0.35 * q[2]; P.pos[i * 3 + 2] = q[1] * s; P.size[i] = q[3] * (1 + s); P.alpha[i] = a > 0 ? 0.7 * Math.exp(-a * 1.2) : 0; }
    P.commit(); SPk.update(t, [0, 3, 0]);
  } };
}
