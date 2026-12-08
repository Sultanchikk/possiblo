// c8 s39 (73.8-76.4 s, 78 f): close insert on the rock shelf, 50 mm. Pipi's small fist punches a rock: nothing happens, a little silt
// puff; she shakes her hand. Static. Tiny low-passed thud (post, f 30). N11: "...and she still can't punch a rock."
import * as K from '/core/kit.js'; import { castUW, hipsAt, P0, shelf } from '/scenes/lib/c8/cast_uw.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const C = castUW(E); const { U, k, p, b } = C; C.fill(new THREE.Vector3(P0.x + 0.5, P0.y + 1.8, P0.z + 2.5), 6); k.root.visible = false; b.root.visible = false;
  const R = shelf(scene); const rk = R.target; const rp = rk.position.clone();
  const PU = addParticles(40, { col: '#b9c9b8', col2: '#7a8f82', soft: 0.8 }); const r = K.rnd(9), pq = []; for (let i = 0; i < 40; i++) pq.push([r() - 0.5, r() * 0.6, r() - 0.5, 0.02 + r() * 0.04]);
  const HIT = 30; const C0 = new THREE.Vector3(rp.x + 0.15, rp.y + 0.12, rp.z + 0.6);   // contact point on the rock's front
  const punch = (f) => { const a = f < HIT - 10 ? K.ease(f / (HIT - 10)) : 1, e = f < HIT - 10 ? 0 : Math.min(1, (f - HIT + 10) / 10);   // wind-up, then the punch
    const back = f > HIT ? K.ease((f - HIT) / 8) : 0, shake = f > HIT + 10 ? Math.sin((f - HIT) * 1.6) * Math.min(1, (f - HIT - 10) / 6) : 0;
    return { spine: [0.15, 0.25 * a - 0.4 * e + 0.2 * back, 0], shL: [-0.6, 0, 0.3], elL: [-1.4, 0, 0],
      shR: [K.lerp(-0.4 * a, -1.45, e) + 0.55 * back, 0, -0.1 - 0.2 * back], elR: [K.lerp(-1.6 * a, -0.05, e) - 1.7 * back, 0, 0], wrR: [shake * 0.9, 0, shake * 0.6],
      hipL: [-0.4, 0, 0.05], hipR: [-0.2, 0, -0.05], knL: [0.6, 0, 0], knR: [0.4, 0, 0] }; };
  // fix the body so the fist lands on C0 at the hit frame
  p.root.rotation.set(0, Math.PI - 0.2, 0); p.set(punch(HIT)); p.curl('R', 1); p.root.position.set(0, 0, 0); p.root.updateMatrixWorld(true);
  const w = new THREE.Vector3(); p.J.wrR.getWorldPosition(w); const base = C0.clone().sub(w).add(new THREE.Vector3(0, 0, 0.05));
  camera.fov = 30;
  return { frames: 78, update(f) {
    const t = f / 30; G.uTime.value = 255.2 + t; p.set(punch(f)); p.curl('R', f > HIT + 12 ? 0.3 : 1); p.curl('L', 0.4);
    p.root.position.copy(base).add(new THREE.Vector3(0, Math.sin(t * 2) * 0.02, 0)); p.face({ brow: f > HIT ? -0.4 : 0.3, tense: f > HIT && f < HIT + 30 ? 0.9 : 0.2, open: f > HIT + 2 && f < HIT + 20 ? 0.4 : 0, look: [0.1, -0.3] });
    for (let i = 0; i < 40; i++) { const a = t - HIT / 30; const on = a > 0 && a < 2; const q = pq[i]; PU.pos[i * 3] = C0.x + q[0] * a * 0.6; PU.pos[i * 3 + 1] = C0.y - 0.05 + q[1] * a * 0.5; PU.pos[i * 3 + 2] = C0.z + 0.1 + q[2] * a * 0.4 + 0.15 * a; PU.size[i] = on ? q[3] * (1 + a) : 0; PU.alpha[i] = on ? 0.6 * (1 - a / 2) : 0; }
    PU.commit();
    camera.position.set(C0.x + 1.7, C0.y + 0.15, C0.z + 0.55); camera.lookAt(C0.x - 0.05, C0.y + 0.1, C0.z + 0.2); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
