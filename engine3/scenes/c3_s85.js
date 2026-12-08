// c3 s85 (1.6 s): close on his shoulder, long lens, static. A big scarred hand lands on it.
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KHUG, X, Y, Z, WX } from '/scenes/lib/c3/outside.js'; import { tribesman, POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 40 }); const n = tribesman(E.scene, 'nalu'); n.wet && n.wet(1);
  return { frames: 48, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.8 - 0.3 * t / 1.6 }); const P = onShelf(S, KHUG); S.k.face({ open: 0.1, blink: 1, sad: 1 }); E.scene.updateMatrixWorld(true);
    const sh = S.k.J.shL.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0.02, 0.07, 0)); const a = K.ease(Math.min(1, t / 0.9));
    n.root.quaternion.setFromEuler(new THREE.Euler(-0.5, -Math.PI / 2 - 0.3, 0, 'YXZ')); n.root.position.set(0, 0, 0); n.set(Object.assign({}, POSES.swim, { shR: [-1.6, 0, -0.2], elR: [-0.3, 0, 0], shL: [-0.4, 0, 0.3] })); n.curl('R', 0.35);
    n.root.updateMatrixWorld(true); const w = n.J.wrR.getWorldPosition(new THREE.Vector3()); n.root.position.copy(sh.clone().sub(w).add(new THREE.Vector3(0.6 * (1 - a), 0.5 * (1 - a), -0.2 * (1 - a))));
    S.cam([sh.x - 0.25, sh.y + 0.15, sh.z + 0.95], [sh.x, sh.y, sh.z], 22);
  } };
}
