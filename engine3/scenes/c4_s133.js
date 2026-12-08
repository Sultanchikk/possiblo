// c4 s133 — WS, low, 28 mm, static. He sets the trawler down: a silt cloud.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { liftWorld, KP } from '/scenes/lib/c4/lift5.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const L = liftWorld(E); const HIT = 26; const pts = []; for (let i = 0; i < 10; i++) pts.push([-3 + i * 0.66, 0.1, (i % 2 ? 1 : -1) * 1.0]);
  const pf = D4.puff(E, pts, { f0: HIT, spread: 1.4, up: 0.5, n: 2400, col: '#4a4a52', col2: '#18181d', seed: 82, haze: 140 });
  return { frames: 54, update(f) { const t = 76 + f / 30; L.B.update(t); const u = f < HIT ? 1 - K.ease(f / HIT) : 0; L.place(L.pose(Math.max(0.12, u)), { boat: f < HIT ? 'hands' : 'ground', lift: u });
    L.k.curl('L', 0.8); L.k.curl('R', 0.8); L.k.face({ open: 1, lookY: 0.5 }); L.sand.scale.set(1.2, 0.25, 1); pf.update(f);
    const sh = f >= HIT && f < HIT + 6 ? (HIT + 6 - f) * 0.01 : 0; camera.fov = FOV(28); camera.position.set(KP.x + 4.5 + sh, 0.35 + sh, KP.z + 5.5); camera.lookAt(KP.x - 1.2, 1.4, KP.z - 1.5); camera.updateMatrixWorld(); } }; }
