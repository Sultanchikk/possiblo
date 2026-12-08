// c7 s21: insert on the suit's elbow, long lens, static. The elbow folds backwards; sparks; hydraulic fluid sprays. Metal snap, hiss.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const B = sceneB(E), { camera, addParticles } = E, N = 45; camera.fov = 26;
  const r = K.rnd(31), NS = 140, SP = addParticles(NS, { col: '#ffd27a', col2: '#fff4d0', stretch: 1, additive: true }), NF = 160, FL = addParticles(NF, { col: '#3a2a12', stretch: 1 }); const sp = [], fl = [];
  for (let i = 0; i < NS; i++) sp.push([r() * 2 - 1, r() * 2 - 1, r() * 2 - 1, r() * 0.4, 2 + r() * 4]); for (let i = 0; i < NF; i++) fl.push([r() * 2 - 1, r() * 0.8, r() * 2 - 1, r() * 0.5, 1.5 + r() * 2.5]);
  B.suit({ punch: 1 }); const EL = B.wp(B.S, 'elR');
  return { frames: N, update(f) {
    const t = f / FPS + 9, br = K.ease((f - 6) / 6); B.suit({ punch: 1, broken: br }); B.say({ brow: 0.32 }, 0);
    const el = B.wp(B.S, 'elR'), tt = Math.max(0, (f - 8) / FPS);
    for (let i = 0; i < NS; i++) { const q = sp[i], a = tt - q[3]; const on = a > 0 && a < 0.5; const v = new THREE.Vector3(q[0], q[1] + 0.6, q[2]).normalize().multiplyScalar(q[4]);
      SP.pos[i * 3] = el.x + v.x * a; SP.pos[i * 3 + 1] = el.y + v.y * a - 4.9 * a * a; SP.pos[i * 3 + 2] = el.z + v.z * a; SP.size[i] = 0.006; SP.alpha[i] = on ? 1 - a * 2 : 0; SP.vel[i * 3] = v.x; SP.vel[i * 3 + 1] = v.y - 9.8 * a; SP.vel[i * 3 + 2] = v.z; }
    for (let i = 0; i < NF; i++) { const q = fl[i], a = tt - q[3]; const on = a > 0 && a < 0.8; const v = new THREE.Vector3(q[0] * 0.4, 0.6 + q[1], q[2] * 0.4).normalize().multiplyScalar(q[4]);
      FL.pos[i * 3] = el.x + v.x * a; FL.pos[i * 3 + 1] = el.y + v.y * a - 4.9 * a * a; FL.pos[i * 3 + 2] = el.z + v.z * a; FL.size[i] = 0.01; FL.alpha[i] = on ? 0.9 : 0; FL.vel[i * 3] = v.x; FL.vel[i * 3 + 1] = v.y - 9.8 * a; FL.vel[i * 3 + 2] = v.z; }
    SP.commit(); FL.commit();
    camera.position.copy(EL).addScaledVector(B.side, -1.8).addScaledVector(B.fw, 0.6); camera.position.y = EL.y - 0.3; camera.lookAt(EL.x, EL.y - 0.05, EL.z);
    B.D.update(t, camera);
  } };
}
