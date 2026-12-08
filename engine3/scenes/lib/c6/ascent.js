// c6 ascent helper: Kirito rising like a torpedo with a cone of bubbles trailing below, plankton streaking past.
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { BULLET } from '/scenes/hook_s21.js'; const { THREE } = K;
export const RISE = Object.assign({}, BULLET, { head: [-0.1, 0, 0], shL: [0, 0, 0.12], shR: [0, 0, -0.12] });
export function riser(E, { seed = 71, nb = 2200, np = 900, streak = 1 } = {}) {
  const { scene, addParticles } = E; const r = K.rnd(seed);
  const k = kirito(scene); k.set(RISE); k.curl('L', 1); k.curl('R', 1); k.vein(0.7); k.face({ brow: 0, open: 0.6, lookY: 1 });
  const B = addParticles(nb, { col: '#d6eef8', ring: true }), bb = Array.from({ length: nb }, () => [r(), r() * 6.283, Math.sqrt(r()), 0.008 + r() * r() * 0.05, r()]);
  const P = addParticles(np, { col: '#9cc6d6', stretch: 1, soft: 0.5 }), pp = Array.from({ length: np }, () => [(r() - 0.5) * 12, r() * 40, (r() - 0.5) * 12, 0.004 + r() * 0.012]);
  const C = new THREE.Vector3();
  /** y: his feet height; v: speed m/s; t: time; coneLen metres */
  function update(t, pos, v = 46, coneLen = 9) {
    k.root.position.copy(pos); k.root.updateMatrixWorld(true); k.J.hips.getWorldPosition(C);
    for (let i = 0; i < nb; i++) { const q = bb[i]; const d = q[0] * coneLen, rad = 0.12 + d * 0.22 * q[2]; const wob = Math.sin(t * 9 + q[4] * 30) * 0.05;
      B.pos[i * 3] = C.x + Math.cos(q[1]) * rad + wob; B.pos[i * 3 + 1] = pos.y - 0.2 - d; B.pos[i * 3 + 2] = C.z + Math.sin(q[1]) * rad; B.size[i] = q[3] * (1 + q[0] * 1.5); B.alpha[i] = 0.85 * (1 - q[0] * 0.8); }
    B.commit();
    for (let i = 0; i < np; i++) { const q = pp[i]; const y = pos.y - 20 + (((q[1] - pos.y) % 40) + 40) % 40; P.pos[i * 3] = C.x + q[0]; P.pos[i * 3 + 1] = y; P.pos[i * 3 + 2] = C.z + q[2];
      P.size[i] = q[3]; P.alpha[i] = 0.55; P.vel[i * 3] = 0; P.vel[i * 3 + 1] = v * 0.012 * streak; P.vel[i * 3 + 2] = 0; }
    P.commit(); return C;
  }
  return { k, update };
}
