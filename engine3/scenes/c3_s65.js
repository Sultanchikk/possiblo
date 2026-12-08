// c3 s65 (1.8 s): wide, low (from below the boys), wide lens, static. The Helix drone, claws open, drops straight at them. Toa turns.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 80 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 54, update(f) { const t = f / 30;
    S.tick(t, { yellow: 1 }); const dy = 7.5 - 5.2 * K.ease(Math.min(1, t / 1.7));
    S.D.root.position.set(X - 2.7, Y + dy, Z + 0.1); S.D.root.rotation.set(Math.PI / 2 - 0.25, 0.4, 0); S.D.claw(1); S.D.reach(0.9);
    S.swim(S.k, [X - 3.4, Y + 0.2, Z + 0.2], -Math.PI / 2, KSWIM, 0.3); const turn = K.ease(Math.min(1, Math.max(0, (t - 0.8) / 0.6)));
    S.swim(S.t, [X - 2.6, Y + 0.3, Z - 0.1], -Math.PI / 2, Object.assign({}, POSES.swim, { neck: [-0.5 - 0.8 * turn, 0, 0] }), 0.2 + 0.9 * turn, 1.2 * turn);
    S.t.face({ smile: 0.6 * (1 - turn), open: 0.6 * turn, brow: 0.5 * turn });
    S.cam([X - 2.2, Y - 2.6, Z + 3.2], [X - 2.9, Y + 1.8, Z], 58);
  } };
}
