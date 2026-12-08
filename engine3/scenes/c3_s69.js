// c3 s69 (2.4 s): extreme close, slow-mo 25%, static. The grip slides: wrist, fingers, fingertips. The handshake ending. Sound: heartbeat louder.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 40 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 72, update(f) { const t = f / 30;
    S.tick(t * 0.25, { yellow: 1 }); const s = K.ease(Math.min(1, f / 66)); const P = abduct(S, [X - 2.7, Y + 2.5, Z], { claw: 0.05, slip: s * 1.2, tcurl: 0.9 - 0.6 * s });
    S.k.root.position.y -= 0.06 * s; S.k.setHand('R', { curl: [1.1 - 0.5 * s, 1.1 - 0.5 * s, 1.1 - 0.4 * s, 1.1 - 0.3 * s], thumb: 0.8 - 0.4 * s });
    if (!S.c0) S.c0 = P.grip.clone(); const c = S.c0; S.cam([c.x + 0.45, c.y + 0.2, c.z - 0.7], [c.x, c.y + 0.03, c.z], 15);
  } };
}
