// c4 s51 — CU Kirito, 50 mm, static. Terrified face; the baby's hand grabs his finger. Tiny coo.
import * as K from '/core/kit.js'; import { nursery, hold, MP, MOM } from '/scenes/lib/c4/nursery3.js'; import { KIR2, KAI2 } from '/scenes/c4_s50.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = nursery(E); const { mom, kai, k, B } = W; const H = new THREE.Vector3(); E.GLOW.thresh = 0.86; E.GLOW.amount = 0.6;
  mom.root.visible = false; kai.root.visible = false;
  return { frames: 42, update(f) { const t = 48 + f / 30; W.update(t, camera);
    kai.set(MP.standOffer); kai.root.position.copy(KAI2); kai.root.rotation.y = -Math.PI / 2; kai.ground(); kai.set(Object.assign({}, MP.standOffer, { shL: [0, 0, 0.1], shR: [0, 0, -0.1], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0] }));
    const sh = 0.012 * Math.sin(t * 41), g = K.ease(Math.min(1, Math.max(0, (f - 12) / 10)));
    k.set(Object.assign({}, MP.bomb, { shL: [-1.2 + sh, 0, -0.12], shR: [-1.2 - sh, 0, 0.12], neck: [0.25, 0, 0], head: [0.15 * g, 0, 0] })); k.root.position.copy(KIR2); k.root.rotation.y = Math.PI / 2; k.ground(0);
    k.face({ open: 0.55 - 0.25 * g, wide: 1, lookX: 0, lookY: -0.6 - 0.2 * g, sad: 0.2 * g });
    hold(B, k, { head: 'R', faceUp: 0.9, out: 0.02, up: 0.0 });
    B.b.set(Object.assign({}, B.curl, { shR: [-1.3 * g - 0.5 * (1 - g), 0, 0.25], elR: [-2.3 + 1.6 * g, 0, 0] })); B.b.curl('R', 0.3 + 0.6 * g); B.b.face({ open: g > 0.5 ? 0.25 : 0.1, smile: 0.6 * g, look: [0, 0.6] });
    k.head.getWorldPosition(H); camera.fov = FOV(40); camera.position.set(H.x + 1.0, H.y - 0.02, H.z + 0.22); camera.lookAt(H.x + 0.12, H.y - 0.2, H.z + 0.02); camera.updateMatrixWorld(); } };
}
