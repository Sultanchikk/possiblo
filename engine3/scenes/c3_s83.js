// c3 s83 (1.9 s): insert on his empty hand lying on the rock, long lens, static. It does not move. M13b "And now you couldn't save Toa."
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KSIT, KHUG, X, Y, Z } from '/scenes/lib/c3/outside.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 10 }); S.tick(0, { grey: 1 });
  // the right arm has fallen limp beside him: search a pose that lays the wrist on the rock just outside the hip, elbow low
  onShelf(S, KHUG); const k = S.k, v = new THREE.Vector3(), w = new THREE.Vector3(), e = new THREE.Vector3();
  const hip = k.J.hips.getWorldPosition(new THREE.Vector3()), out = k.J.shR.getWorldPosition(new THREE.Vector3()).sub(k.J.shL.getWorldPosition(v)).setY(0).normalize();
  const tgt = hip.clone().addScaledVector(out, 0.22);
  // the real rock height under the hand (the shelf is uneven): ray straight down, ignoring the boy
  const kidSet = new Set(); k.root.traverse(o => kidSet.add(o)); const rc = new THREE.Raycaster(new THREE.Vector3(tgt.x, SHELF[1] + 1, tgt.z), new THREE.Vector3(0, -1, 0), 0, 3);
  const hit = rc.intersectObjects(E.scene.children, true).find(i => !kidSet.has(i.object) && i.object.visible && i.object.isMesh); const GY = hit ? hit.point.y : SHELF[1]; tgt.y = GY + 0.05;
  let best = null, bc = 1e9;
  for (let x = -1.6; x <= 1.2; x += 0.1) for (let z = -0.4; z <= 1.6; z += 0.1) for (let el = -1.2; el <= 0.01; el += 0.2) {
    const P = Object.assign({}, KHUG, { spine: [0.3, 0, -0.7], shR: [x, 0, z], elR: [el, 0, 0], wrR: [0, 0, 0] }); k.set(P); k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(w); k.J.elR.getWorldPosition(e);
    const c = w.distanceTo(tgt) + 0.5 * Math.max(0, e.y - w.y - 0.25); if (c < bc) { bc = c; best = P; } }
  // bend the wrist so the rigid hand lies flat on the rock (hand centre just above the stone, level with the wrist)
  k.setHand('R', { curl: [0.35, 0.4, 0.45, 0.5], thumb: 0.25 }); let bw = [0, 0, 0], bh = 1e9;
  for (let a = -2.4; a <= 2.41; a += 0.15) for (let c2 = -1.2; c2 <= 1.21; c2 += 0.4) for (let b = -2.4; b <= 2.41; b += 0.15) { k.set(Object.assign({}, best, { wrR: [a, c2, b] })); k.root.updateMatrixWorld(true);
    const hb3 = new THREE.Box3().setFromObject(k.handR), hc = hb3.getCenter(v), lo = hb3.min.y; k.J.wrR.getWorldPosition(w);
    const c = Math.abs(lo - GY - 0.005) * 3 + 2 * (hb3.max.y - hb3.min.y) + Math.abs(hc.y - w.y) + 0.3 * Math.max(0, -(hc.clone().sub(w).dot(out))); if (c < bh) { bh = c; bw = [a, c2, b]; } }
  best.wrR = bw;
  return { frames: 57, update(f) { const t = f / 30;
    S.tick(t, { grey: 1 }); const P = onShelf(S, best); S.k.setHand('R', { curl: [0.35, 0.4, 0.45, 0.5], thumb: 0.25 });
    const h = P.hand; S.cam([h.x + out.x * 0.55 - out.z * 0.35, h.y + 0.35, h.z + out.z * 0.55 + out.x * 0.35], [h.x, h.y - 0.02, h.z], 22);
  } };
}
