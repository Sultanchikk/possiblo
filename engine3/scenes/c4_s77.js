// c4 s77 — CU, Pipi (2) on the ledge, 50 mm, static. He stares, punches the water as hard as he can, and falls off backwards. Giggle in bubbles.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, punchU, blendP, pipiLedge, LEDGE } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); W.k.root.visible = false; const L = pipiLedge(E, tribe4); const H = new THREE.Vector3();
  const NB = 40, BU = E.addParticles(NB, { col: '#e6f6ff', ring: true, soft: 0.1 }), r = K.rnd(77), q = []; for (let i = 0; i < NB; i++) q.push([(r() - 0.5) * 0.12, r() * 0.3, (r() - 0.5) * 0.1, 0.006 + r() * 0.012, 34 + r() * 16]);
  return { frames: 54, update(f) { const t = 140 + f / 30; W.update(t);
    const wind = f < 16 ? K.ease(f / 16) : 0, u = f < 16 ? 0 : punchU(f, 16, 16, 1.0), fall = f < 26 ? 0 : K.ease(Math.min(1, (f - 26) / 14));
    const P = blendP(blendP(STANCE, Object.assign({}, STANCE, { shR: [0.3, 0, 0.3], elR: [-2.0, 0, 0], spine: [0.1, 0.5, 0] }), wind), PUNCH, Math.max(u, f >= 24 ? 1 : 0));
    L.pose(blendP(P, Object.assign({}, P, { shL: [-2.2, 0, -0.6], shR: [-2.2, 0, 0.6], hipL: [-1.0, 0, 0], hipR: [-0.6, 0, 0], knL: [0.6, 0, 0] }), fall), { fall });
    L.p.face({ tense: f < 30 ? 1 : 0, brow: f < 30 ? -0.9 : 0.3, open: f < 16 ? 0.05 : f < 30 ? 0.5 : 0.7, smile: f > 32 ? 1 : 0, look: [0, 0] });
    L.p.head.getWorldPosition(H); if (f === 0) H0.copy(H);
    for (let i = 0; i < NB; i++) { const [x, y, z, s, b] = q[i], a = (f - b) / 30; if (a < 0) { BU.alpha[i] = 0; continue; } BU.pos[i * 3] = LEDGE.x + 0.05 + x + 0.02 * Math.sin(a * 9 + i); BU.pos[i * 3 + 1] = 0.35 + y + a * 0.5; BU.pos[i * 3 + 2] = LEDGE.z + 0.4 + z; BU.size[i] = s; BU.alpha[i] = 0.9; }
    BU.commit();
    camera.fov = FOV(50); camera.position.set(H0.x + 0.35, H0.y - 0.08, H0.z - 1.05); camera.lookAt(H0.x, H0.y - 0.12, H0.z + 0.05); camera.updateMatrixWorld(); } };
}
const H0 = new THREE.Vector3(-1.35, 0.95, 0.35);
