// c3 s64 (1.4 s): looking straight up, wide lens, static. A yellow light grows above. Sound: drone whine rising.
import * as K from '/core/kit.js'; import { outSet, abduct, X, Y, Z, WX, KSWIM, KIDHANG, TOAHANG } from '/scenes/lib/c3/outside.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const S = outSet(E, { drone: true, bubbles: 80 }); const v3 = (...a) => new THREE.Vector3(...a);
  return { frames: 42, update(f) { const t = f / 30;
    S.tick(t, { yellow: 0.3 + 0.7 * t / 1.4 }); S.swim(S.k, [X - 3, Y - 30, Z], 0, KSWIM); S.swim(S.t, [X - 3, Y - 30, Z + 2], 0, POSES.swim);
    const dy = 14 - 5 * K.ease(t / 1.4); S.D.root.position.set(X - 2.6, Y + dy, Z + 0.4); S.D.root.rotation.set(Math.PI / 2 - 0.2, 0.4, 0); S.D.claw(1); S.D.reach(0.8);
    S.cam([X - 2.9, Y, Z + 0.1], [X - 2.7, Y + 10, Z + 0.25], 64); E.camera.up.set(0, 0, -1); E.camera.lookAt(X - 2.7, Y + 10, Z + 0.25); E.camera.updateMatrixWorld();
  } };
}
