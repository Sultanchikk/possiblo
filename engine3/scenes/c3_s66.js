// c3 s66 (0.8 s): close, long lens, static. The claws close on Toa's ankle. Sound: clamp.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 40 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 24, update(f) { const t = f / 30;
    S.tick(t, { yellow: 1 }); const c = Math.min(1, f / 8); const P = abduct(S, [X - 2.7, Y + 2.0, Z], { claw: 1 - 0.95 * c, reach: 0.3, kid: false });
    S.k.visible = false; S.k.root.position.set(0, -999, 0); S.t.face({ open: 0.8, brow: 0.6 });
    S.cam([P.claw.x + 0.55, P.claw.y - 0.1, P.claw.z + 1.6], [P.claw.x, P.claw.y - 0.05, P.claw.z], 18);
  } };
}
