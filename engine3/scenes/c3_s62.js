// c3 s62 (2.4 s): underwater wide, normal lens, slow drift. Toa pulls Kirito outside by the hand, out of the crack's glow
// into open blue water. Sound: laughter in bubbles.
import * as K from '/core/kit.js'; import { outSet, X, Y, Z, WX, KSWIM } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { bubbles: 160 });
  return { frames: 72, update(f) { const t = f / 30, a = t / 2.4;
    S.tick(t); const tx = WX + 1.2 + 2.6 * a; const kick = Math.sin(t * 9);
    S.swim(S.t, [tx, Y + 0.2, Z + 0.1], -Math.PI / 2, Object.assign({}, POSES.swim, { shR: [1.15, 0, -0.9], elR: [-0.1, 0, 0], knL: [0.3 + 0.4 * kick, 0, 0], knR: [0.3 - 0.4 * kick, 0, 0] }), 0.1);
    E.scene.updateMatrixWorld(true); const h = S.t.J.wrR.getWorldPosition(new THREE.Vector3());
    S.swim(S.k, [h.x - 0.72, h.y - 0.05, h.z - 0.05], -Math.PI / 2, Object.assign({}, KSWIM, { shR: [-2.6, 0, 0.1], shL: [-0.4, 0, -0.4], knL: [0.5 + 0.2 * Math.sin(t * 4), 0, 0], knR: [0.4, 0, 0] }), -0.15);
    E.scene.updateMatrixWorld(true); const kw = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); S.k.root.position.add(h.clone().sub(kw).add(new THREE.Vector3(-0.04, 0, 0))); S.k.face && S.k.face({ open: 0.9, wide: 0.5 }); S.t.face({ smile: 0.9, open: 0.4 });
    S.cam([tx - 0.3 - 0.5 * a, Y + 0.7, Z + 4.2], [tx - 0.5, Y + 0.05, Z], 36); } };
}
