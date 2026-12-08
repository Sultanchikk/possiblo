// c4 s115 — MS, low, 35 mm, slow push-in. Kirito holds out a tuna. The shark takes it, very gently.
import * as K from '/core/kit.js'; import { mouthWorld, tuna, MOUTH } from '/scenes/lib/c4/pets4.js'; import { nose, onShark } from '/scenes/lib/c4/duel4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const A = mouthWorld(E); const k = A.k; const T = tuna(1.1); scene.add(T); const WR = new THREE.Vector3(), EL = new THREE.Vector3();
  const TAKE = 46; const HP = new THREE.Vector3(MOUTH.x + 0.3, 0, MOUTH.z + 1.2);
  return { frames: 72, update(f) { const t = 250 + f / 30, u = f / 71; A.update(t);
    const reach = K.ease(Math.min(1, f / 14)); k.set(Object.assign({}, UP.stand, { shR: [-1.45 * reach, 0, 0.1], elR: [-0.15, 0, 0], spine: [0.1 * reach, 0, 0], neck: [-0.1, 0, 0] }));
    k.root.position.copy(HP); k.root.rotation.set(0, 0, 0); k.ground(0); k.curl('R', f < TAKE ? 0.7 : 0.3); k.face({ open: 1, lookX: 0, lookY: 0 });
    k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(WR); k.J.elR.getWorldPosition(EL); const d = WR.clone().sub(EL).normalize();
    const app = Math.min(1, f / TAKE), back = f > TAKE ? (f - TAKE) * 0.05 : 0;   // nose slides in, stops a hand from the fish, then eases back
    const TP = WR.clone().addScaledVector(d, 0.2); nose(A, [TP.x + 0.05, TP.y + 0.5, TP.z - 0.25 + 4.5 * (1 - K.ease(app)) + back], -Math.PI / 2 + Math.PI, t * 0.5, { amp: 0.1, jaw: f < TAKE - 14 ? 0.05 : f < TAKE ? 0.05 + (f - TAKE + 14) / 14 * 0.4 : Math.max(0, 0.45 - (f - TAKE) * 0.08) });
    if (f < TAKE) { T.position.copy(WR).addScaledVector(d, 0.2); T.rotation.set(0, Math.PI / 2, 0.2); } else { const m = onShark(A, 0.46, -0.025, 0); T.position.copy(m); T.scale.setScalar(Math.max(0.01, 1.1 - (f - TAKE) * 0.15)); }
    const pu = K.ease(u); camera.fov = FOV(35); camera.position.set(HP.x - 3.4 + 0.6 * pu, 0.8, HP.z + 1.6); camera.lookAt(HP.x, 1.45, HP.z + 1.6); camera.updateMatrixWorld(); } };
}
