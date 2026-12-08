// c8 s12 (17.4-19.4 s, 60 f): extreme close on the screen. The bar crawls, then jumps: 35 -> 60 -> 99 ... hangs (12 f) ... 100, UPLOAD COMPLETE (ding at f 48).
import * as K from '/core/kit.js'; import { laptopShot } from '/scenes/lib/c8/laptop_shot.js';
export async function build(E) {
  const { camera, G } = E; const B = laptopShot(E); camera.fov = 26;
  const pct = f => f < 10 ? 34 + f * 0.1 : f < 18 ? 35 + (f - 10) * 3.1 : f < 30 ? 60 + (f - 18) * 3.25 : f < 48 ? 99 : 100;
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = 117 + t; B.update(t); const p = pct(f);
    B.upload.update({ pct: p, mode: f < 48 ? 'run' : 'done', t }); G.uPLc.value[3].set(K.hex(f < 48 ? '#9fc4ff' : '#fff0d0'));
    const u = K.ease(f / 47); B.aim(camera, K.lerp(0.5, 0.38, u), 0.03, -0.035, 0.03, 0.0); } };
}
