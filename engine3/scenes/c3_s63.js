// c3 s63 (1.6 s): medium, normal lens, track. Kirito can barely kick; Toa does flips around him.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { bubbles: 160 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 48, update(f) { const t = f / 30;
    S.tick(t); const kx = X - 3 + 0.4 * t; S.swim(S.k, [kx, Y + 0.1, Z], -Math.PI / 2, Object.assign({}, KSWIM, { knL: [0.4 + 0.15 * Math.sin(t * 5), 0, 0], knR: [0.4 - 0.15 * Math.sin(t * 5), 0, 0], shL: [-1.6, 0, -0.6], shR: [-1.6, 0, 0.6] }), 0.2);
    S.k.face && S.k.face({ open: 0.9, wide: 0.6, mouth: 0.2 });
    const a = t * 3.6; S.swim(S.t, [kx + 0.05 + 1.8 * Math.cos(a), Y + 0.2 + 1.45 * Math.sin(a), Z - 1.1], -Math.PI / 2, Object.assign({}, POSES.swim, { knL: [0.9, 0, 0], knR: [0.9, 0, 0], hipL: [-0.8, 0, 0], hipR: [-0.8, 0, 0], spine: [0.5, 0, 0] }), a + Math.PI / 2);
    S.t.face({ smile: 1, open: 0.5 });
    S.cam([kx + 0.3, Y + 0.4, Z + 3.8], [kx + 0.2, Y + 0.15, Z - 0.4], 46);
  } };
}
