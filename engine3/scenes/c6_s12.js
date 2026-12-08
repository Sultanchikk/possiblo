// c6 s12: wide, looking straight up from below, wide lens, slow push-in. Silhouettes of ship hulls on the grey surface;
// white searchlight beams cut down through the water and sweep. Muffled engines. N6 "The fight is already nineteen hours old."
import * as K from '/core/kit.js'; import { underFleet } from '/scenes/lib/c6/under.js'; import * as A from '/scenes/lib/c6/abyss.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addBeams } = E; const U = underFleet(E); const D = U.W.R.D; const X = -6, Y = -16, Z = D / 2 + 40;
  const BS = [[-20, 75], [12, 95], [-45, 110], [-8, D / 2 + 2], [20, D / 2 + 2]];
  const beams = BS.map(([x, z], i) => { const b = addBeams([{ from: [0, 0, 0], to: [0, -42, 0], r0: 0.5, r1: 5 }], { col: '#e8f4ff', intensity: 0.5 }); b.grp.position.set(x, 0, z); return b; });
  const mo = A.motes(E, 900, 8, 23); camera.fov = 70; G.uFogEnd.value = 120; G.uFogMax.value = 0.85;
  return { frames: 84, update(f) {
    const t = f / FPS; G.uTime.value = 66 + t;
    beams.forEach((b, i) => { const a = Math.sin(t * 0.7 + i * 1.7) * 0.5, c = Math.cos(t * 0.5 + i) * 0.35;       b.grp.position.set(BS[i][0], 0, BS[i][1]); b.grp.rotation.set(c, 0, a); });
    camera.position.set(X + 1, Y + 2.5 * K.ease(f / 83), Z + 8); camera.lookAt(X - 3, 0, Z - 14); camera.updateMatrixWorld(); U.W.sea.follow(camera); mo.update(t, [X, Y + 3, Z], [0, 0, 0], 1);
  } };
}
