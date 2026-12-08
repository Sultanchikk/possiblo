// c6 s01: extreme close at his feet on the cave-mouth ledge, camera on the rock looking along it, long lens, slow push-in.
// Toes grip, knees bend into frame, a crack runs from under his heel toward the lens. Silt lifts. N1 "The surface is eight kilometers above you."
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import * as A from '/scenes/lib/c6/abyss.js'; const { THREE } = K;
const FPS = 30;
export const BEND = Object.assign({}, POSES.crouch, { spine: [0.3, 0, 0], hipL: [-1.1, 0, -0.18], hipR: [-1.0, 0, 0.18], knL: [1.5, 0, 0], knR: [1.4, 0, 0], anL: [-0.4, 0, 0], anR: [-0.4, 0, 0], toeL: [0.2, 0, 0], toeR: [0.2, 0, 0], shL: [0.3, 0, -0.1], shR: [0.3, 0, 0.1] });
export function blend(a, b, u) { const P = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[n] || [0, 0, 0], y = b[n] || [0, 0, 0]; P[n] = x.map((v, i) => K.lerp(v, y[i], u)); } return P; }
export async function build(E) {
  const { scene, camera, G } = E; A.setup(E); const M = A.mats(); const L = A.ledge(scene, M); K.flush(scene);
  const k = kirito(scene); k.root.position.set(0, 0, 0.9); k.face({ brow: 0, open: 0.2 }); k.vein(0.3);
  const mo = A.motes(E, 500, 2.5, 11); L.glow.visible = false;
  const r = K.rnd(101), NG = 60, GR = E.addParticles(NG, { col: '#56626c', soft: 0.2 }), gr = Array.from({ length: NG }, () => [r() * 1.4, (r() - 0.5) * 0.08, r(), 0.0015 + r() * 0.003]);
  camera.fov = 24;
  return { frames: 78, update(f) {
    const t = f / FPS; G.uTime.value = t; const u = K.ease((f - 12) / 40);
    k.set(blend(POSES.stand, BEND, u)); k.ground(0); k.curl('L', 0.5 + 0.3 * u); k.curl('R', 0.5 + 0.3 * u);
    const heel = new THREE.Vector3(); k.J.anR.getWorldPosition(heel);
    const cp = K.ease((f - 34) / 36); L.crack([heel.x, heel.z], [0.45, 1], 1.6, cp);
    camera.position.set(0.85 - 0.12 * K.ease(f / 77), 0.07, 2.75 - 0.25 * K.ease(f / 77)); camera.lookAt(0.05, 0.28 - 0.06 * u, 0.85); camera.updateMatrixWorld();
    mo.update(t, [0.2, 0.6, 1.4], [0, 0, 0], 1);
    for (let i = 0; i < NG; i++) { const q = gr[i], s = q[0], on = cp * 1.6 > s; const a = on ? Math.min(1, (cp * 1.6 - s) * 3) : 0; const nd = new THREE.Vector2(0.45, 1).normalize();
      GR.pos[i * 3] = heel.x + nd.x * s + q[1]; GR.pos[i * 3 + 1] = 0.01 + a * (0.04 + q[2] * 0.12) * (1 - a * 0.6); GR.pos[i * 3 + 2] = heel.z + nd.y * s; GR.size[i] = q[3]; GR.alpha[i] = on ? 0.9 : 0; }
    GR.commit();
  } };
}
