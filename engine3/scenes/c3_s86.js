// c3 s86 (2.6 s): wide underwater, from below, track up. Nalu lifts him without a word and swims him up toward the cave glow. Sound: water rush.
import * as K from '/core/kit.js'; import { outSet, onShelf, SHELF, KHUG, X, Y, Z, WX } from '/scenes/lib/c3/outside.js'; import { tribesman, POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { toa: false, bubbles: 200 }); const n = tribesman(E.scene, 'nalu'); n.wet && n.wet(1);
  return { frames: 78, update(f) { const t = f / 30;
    S.tick(t, { grey: 0.4 }); const a = K.ease(t / 2.6), y = SHELF[1] + 0.6 + 4.0 * a, x = SHELF[0] - 1.2 * a, kick = Math.sin(t * 7);
    n.root.quaternion.setFromEuler(new THREE.Euler(-0.35, Math.PI / 2, 0, 'YXZ')); n.root.position.set(x, y, SHELF[2]); n.set(Object.assign({}, POSES.swim, { shL: [-2.8, 0, 0.3], shR: [-0.6, 0, -0.4], elR: [-1.2, 0, 0], knL: [0.3 + 0.4 * kick, 0, 0], knR: [0.3 - 0.4 * kick, 0, 0] }));
    n.root.updateMatrixWorld(true); const c = n.J.chest.getWorldPosition(new THREE.Vector3());
    S.k.root.quaternion.setFromEuler(new THREE.Euler(0.2, Math.PI / 2, 0.3, 'YXZ')); S.k.root.position.set(c.x - 0.05, c.y - 0.75, c.z + 0.25); S.k.set(Object.assign({}, KHUG, { spine: [0.6, 0, 0], hipL: [-1.0, 0, 0], hipR: [-1.0, 0, 0], knL: [1.0, 0, 0], knR: [1.0, 0, 0] })); S.k.face({ open: 0.1, sad: 1, blink: 1 });
    S.cam([x + 1.0, y - 1.6, SHELF[2] + 2.2], [x, y + 0.2, SHELF[2]], 50);
  } };
}
