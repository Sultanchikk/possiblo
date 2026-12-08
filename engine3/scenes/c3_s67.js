// c3 s67 (1.0 s): close on the hands, static. Kirito grabs Toa's hand. Sound: heartbeat.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 40 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 30, update(f) { const t = f / 30;
    S.tick(t, { yellow: 1 }); const a = K.ease(Math.min(1, f / 12)); const P = abduct(S, [X - 2.7, Y + 2.3, Z], { claw: 0.05, tcurl: 0.3 + 0.5 * a, kpose: { shR: [-3.0 + 0.4 * (1 - a), 0, 0.1] } });
    S.k.root.position.y -= 0.25 * (1 - a); S.k.setHand('R', { curl: [0.3 + 0.9 * a, 0.3 + 0.9 * a, 0.3 + 0.9 * a, 0.3 + 0.9 * a], thumb: 0.8 });
    S.cam([P.grip.x + 0.6, P.grip.y + 0.2, P.grip.z - 0.9], [P.grip.x, P.grip.y + 0.02, P.grip.z], 20);
  } };
}
