// c4 s75 — CU, fist, side, 50 mm, slow-mo -> impact. WIN 3: one punch; the water behind the knuckles tears open into a white
// bubble (cavitation). Inverted frames, flash and ring are added in post.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, addParticles, addHalos } = E; const W = canyonWorld(E); const k = W.k;
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  const N = 500, B = addParticles(N, { col: '#ffffff', col2: '#cfc4ff', soft: 0.3 }), r = K.rnd(75), q = []; for (let i = 0; i < N; i++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1); q.push([Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a), 0.003 + r() * 0.01]); }
  const RG = ripples(E, { n: 3, f0: 30, every: 2, col: '#ffffff', size0: 0.05, grow: 1.6 }); const hl = addHalos([[0, -50, 0]], { size: 1.0, minPx: 20, col: '#efe8ff', intensity: 1.0 });
  return { frames: 48, update(f) { const t = 11 + f / 90; W.update(t);
    // slow wind-up 0-24, strike 24-30 (fast), hold
    const u = f < 24 ? -0.25 * K.ease(f / 24) : Math.min(1, K.ease((f - 24) / 6)); W.pose(u < 0 ? blendP(STANCE, Object.assign({}, STANCE, { shR: [-0.3, 0, 0.45], spine: [0.1, 0.5, 0] }), -u * 4) : blendP(STANCE, PUNCH, u)); k.face({ open: 0.6, wide: 0.5 });
    const p = fist(); const a = (f - 29) / 30; const R0 = a < 0 ? 0 : 0.28 * Math.sin(Math.min(1, a / 0.35) * Math.PI / 2) * (1 - K.ease((a - 0.35) / 0.4) * 0.9);
    for (let i = 0; i < N; i++) { const [x, y, z, s] = q[i]; if (a < 0) { B.alpha[i] = 0; continue; } B.pos[i * 3] = p.x + x * R0; B.pos[i * 3 + 1] = p.y + y * R0; B.pos[i * 3 + 2] = p.z - 0.05 + z * R0 - R0 * 0.6; B.size[i] = s; B.alpha[i] = 0.95; }
    B.commit(); hl.position.set(p.x, f >= 29 && f < 33 ? p.y : -50, p.z - 0.15); RG.update(f, p.clone().add(new THREE.Vector3(0, 0, -0.2)));
    camera.fov = FOV(50); camera.position.set(-1.3, 1.0, -0.5); camera.lookAt(-0.1, 0.95, -0.5); camera.updateMatrixWorld(); } };
}
