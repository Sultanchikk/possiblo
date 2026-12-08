// c4 s102 — MS two-shot, low, 35 mm, slow push-in. Pipi (4) comes over and gives him a fish bone carved like a shark.
// D07 (Pipi): "Dad says if a shark comes, you hit it on the nose. Hard." — lip-sync from LIPS4.D07 starting at +0.2 s.
import * as K from '/core/kit.js'; import { home, SEAT, SIT, carvedShark } from '/scenes/lib/c4/home4.js'; import { lip } from '/scenes/lib/c4/lips4.js'; import { blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const W = home(E); const { k, p } = W; const CS = carvedShark(); scene.add(CS); const WR = new THREE.Vector3();
  const walk = ph => ({ hipL: [-0.35 * Math.sin(ph), 0, 0], hipR: [0.35 * Math.sin(ph), 0, 0], knL: [0.4 * Math.max(0, Math.cos(ph)), 0, 0], knR: [0.4 * Math.max(0, -Math.cos(ph)), 0, 0], shL: [0.3 * Math.sin(ph), 0, 0.1], shR: [-0.6, 0, -0.1], elR: [-1.2, 0, 0] });
  const offer = { shR: [-1.25, 0, -0.1], elR: [-0.35, 0, 0], shL: [0, 0, 0.1], neck: [-0.15, 0, 0], head: [-0.1, 0, 0] };
  return { frames: 141, update(f) { const t = 175 + f / 30; W.update(t, camera);
    const sh = 0.012 * Math.sin(t * 29); const take = K.ease(Math.min(1, Math.max(0, (f - 100) / 14)));
    k.set(Object.assign({}, SIT, { spine: [0.4 + sh, 0, 0], neck: [0.1, -0.3, 0], shL: [-0.7, 1.5, 0.1], elL: [-1.6, 0, 0], shR: [-0.7 - 0.4 * take, -1.5 + 0.2 * take, -0.1], elR: [-1.6 + 0.7 * take, 0, 0] })); W.place(); k.face({ open: 0.9, lookX: -0.4, lookY: -0.3 });
    const a = Math.min(1, f / 40), x = SEAT.x - 1.5 + 1.05 * K.ease(a), z = SEAT.z + 0.95 - 0.3 * a;
    p.set(a < 1 ? walk(f * 0.45) : blendPose(walk(18), offer, K.ease(Math.min(1, (f - 40) / 10)))); p.root.position.set(x, 0, z); p.root.rotation.set(0, 1.9, 0); p.ground(0);
    p.face({ open: lip('D07', f - 6) * 0.9, smile: f > 96 ? 0.7 : 0.2, brow: f < 96 ? 0.4 : 0, look: [0.2, 0.3] }); p.curl('R', 0.6);
    p.root.updateMatrixWorld(true); k.root.updateMatrixWorld(true); (take > 0.5 ? k.J.wrR : p.J.wrR).getWorldPosition(WR); CS.position.copy(WR).add(new THREE.Vector3(0.03, 0.03, 0.02)); CS.rotation.set(0, 0.6, 0.2);
    const u = K.ease(f / 140); camera.fov = FOV(35); camera.position.set(SEAT.x - 0.1, 0.55, SEAT.z + 2.9 - 0.7 * u); camera.lookAt(SEAT.x - 0.4, 0.7, SEAT.z + 0.4); camera.updateMatrixWorld(); } };
}
