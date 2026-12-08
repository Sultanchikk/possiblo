// c3 s70 (1.6 s): from below, wide lens, static. Toa is pulled up into the light. Kirito swims after him: two metres, three. Sound: muffled shout.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 220 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 48, update(f) { const t = f / 30;
    S.tick(t, { yellow: 1 }); const up = 3.0 + 5.0 * K.ease(t / 1.6) ; abduct(S, [X - 2.7, Y + up, Z], { claw: 0.05, tcurl: 0.3, kid: false });
    const ky = Y + 0.2 + 2.2 * K.ease(Math.min(1, t / 1.4)); S.k.root.quaternion.setFromEuler(new THREE.Euler(0.1, 0.6, 0, 'YXZ')); S.k.root.position.set(X - 2.75, ky, Z); const kick = Math.sin(t * 14);
    S.k.set(Object.assign({}, KIDHANG, { shL: [-2.9, 0, -0.1], knL: [0.2 + 0.7 * Math.max(0, kick), 0, 0], knR: [0.2 + 0.7 * Math.max(0, -kick), 0, 0] })); S.k.face && S.k.face({ open: 1, mouth: 0.8 });
    S.cam([X - 1.6, Y - 2.6, Z + 3.0], [X - 2.7, Y + 3.0, Z], 62);
  } };
}
