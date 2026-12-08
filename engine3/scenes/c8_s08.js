// c8 s08 (12.6-14.2 s, 48 f): extreme close on the screen, 85 mm. Frozen for ten years: UPLOAD PAUSED — 34%. Dead pixels, a crack. Push-in on the 34%.
import * as K from '/core/kit.js'; import { laptopShot } from '/scenes/lib/c8/laptop_shot.js';
export async function build(E) {
  const { camera, G } = E; const B = laptopShot(E); camera.fov = 24;
  return { frames: 48, update(f) { const t = f / 30; G.uTime.value = 113 + t; B.update(t); B.upload.update({ pct: 34, mode: 'paused', t: t + 0.3 });
    const u = K.ease(f / 47); B.aim(camera, K.lerp(0.42, 0.3, u), K.lerp(0.03, 0.09, u), K.lerp(-0.01, -0.05, u), 0.02, 0.01); } };
}
