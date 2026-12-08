// c3 s15 (2.6 s) and s16 (2.6 s, opts.deep): wide from the side, normal lens, slow drift down. s15 at 30 m: everything turns
// blue, the platform's lamps a cluster of dots far above. s16 at 60 m: black, only a faint rim of him and his bubbles.
// N4 "Thirty meters. The light turns blue." / N5 "Sixty meters. It turns black."
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; const { THREE } = K;
export function sinkWide(E, D0, frames) {
  const { camera, G, addHalos } = E; const S = fallSet(E, { bubbles: 500 }); S.pose('limp'); camera.fov = 38;
  const dots = []; const r = K.rnd(15); for (let i = 0; i < 14; i++) dots.push([X - 30 + r() * 60, -0.3, Z - 40 + r() * 40]);   // the lamps seen through the surface
  const H = addHalos(dots, { size: 1.6, minPx: 3, col: '#9fe0ef', intensity: D0 < 40 ? 0.5 : 0.08 });
  return { frames, update(f) { const t = f / 30; G.uTime.value = 70 + D0 + t; const d = D0 + t * 1.6; S.update(t + 8 + D0, d, { vfall: 1.6 });
    S.k.face({ open: 0.7, sad: 0.5, lookY: 0.8 }); if (D0 > 40) { S.emit(0.5); G.uPLc.value[6].set(K.hex('#3a6aa0').multiplyScalar(0.5)); G.uPLr.value[6] = 5; }
    camera.position.set(X + 6.0, -d + 2.4 - t * 0.2, Z + 3.2); camera.lookAt(X, -d + 0.8, Z); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
export async function build(E) { return sinkWide(E, 30, 78); }
