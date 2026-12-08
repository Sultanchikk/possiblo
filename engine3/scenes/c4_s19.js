// c4 s19 — WS fact cutaway, below the whale, 50 mm, slow tilt down. A beaked whale dives into the dark (whale icon "222 MIN" in post).
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { whale } from '/scenes/lib/c4/fauna.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, G, SKY, addBeams } = E; D4.look(E, 0); G.uFogEnd.value = 45; SKY.top = K.hex('#4aa3bb'); G.uSunI.value = 1.0;
  const Wh = whale(scene); const sn = D4.snow(E, { c: [0, -6, 0], size: [20, 20, 20], col: '#9fd7d6', n: 1200 });
  addBeams([{ from: [-3, 14, -2], to: [2, -12, 0], r0: 1.5, r1: 5 }, { from: [4, 14, 1], to: [6, -12, -2], r0: 1.0, r1: 4 }], { col: '#8fd0e4', intensity: 0.18 });
  return { frames: 177, update(f) { const t = f / 30, u = f / 176; G.uTime.value = t;
    Wh.g.position.set(-2 + 3.5 * u, 1.5 - 9 * u, -4); Wh.g.rotation.set(0.1, 0.3, -0.75); Wh.update(t); sn.update(t);
    G.uFogCol.value.copy(K.hex('#0b3140').lerp(K.hex('#041a22'), u));
    camera.fov = 40; camera.position.set(1.5, -5.5, 9); camera.lookAt(-1 + 3 * u, 1 - 7.5 * K.ease(u), -4); camera.updateMatrixWorld(); } };
}
