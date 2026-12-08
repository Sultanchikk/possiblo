// c3 s71 (2.2 s): wide, from the side, normal lens, slow pull-out. The pressure folds him in half; he sinks back. The yellow light shrinks to a dot. Sound: silence.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 60 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 66, update(f) { const t = f / 30;
    const a = K.ease(t / 2.2); S.tick(t, { yellow: 1 - 0.7 * a }); abduct(S, [X - 2.7, Y + 9 + 14 * a, Z], { claw: 0.05, kid: false });
    const fold = K.ease(Math.min(1, t / 0.9)); S.k.root.quaternion.setFromEuler(new THREE.Euler(0.2 + 0.4 * fold, 0.6, 0, 'YXZ')); S.k.root.position.set(X - 2.75, Y + 2.4 - 1.0 * a, Z);
    S.k.set(Object.assign({}, KIDHANG, { spine: [0.9 * fold, 0, 0], chest: [0.3 * fold, 0, 0], shR: [-3.0 + 1.6 * fold, 0, 0.3], shL: [-1.2 + 0.5 * fold, 0, -0.5], hipL: [-1.2 * fold, 0, 0], hipR: [-1.2 * fold, 0, 0], knL: [1.3 * fold, 0, 0], knR: [1.3 * fold, 0, 0] }));
    S.k.face && S.k.face({ open: 0.4, sad: 0.8 }); S.D.dHaloFix = 1;
    S.cam([X + 1.5 + 2.0 * a, Y + 3.0 + 0.5 * a, Z + 4.5 + 2.5 * a], [X - 2.7, Y + 5.0, Z], 56);
  } };
}
