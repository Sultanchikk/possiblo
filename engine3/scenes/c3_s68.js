// c3 s68 (1.8 s): wide, vertical, from below, static. The drone pulls; Kirito kicks with everything he has. Sound: motor strain.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 220 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 54, update(f) { const t = f / 30;
    S.tick(t, { yellow: 1 }); const kick = Math.sin(t * 16); const P = abduct(S, [X - 2.7 + 0.05 * Math.sin(t * 20), Y + 2.5 + 0.35 * t, Z], { claw: 0.05, tcurl: 0.9, kpose: { knL: [0.2 + 0.7 * Math.max(0, kick), 0, 0], knR: [0.2 + 0.7 * Math.max(0, -kick), 0, 0], hipL: [-0.4 + 0.5 * kick, 0, 0], hipR: [-0.4 - 0.5 * kick, 0, 0] } });
    S.k.face && S.k.face({ open: 1, wide: 0.3, mouth: 0.4 }); S.t.face({ open: 0.7, brow: 0.7, tense: 0.8 });
    S.cam([X - 2.0, Y - 3.4, Z + 2.6], [X - 2.7, Y + 1.6, Z], 52);
  } };
}
