// c8 s09 (14.2-14.8 s, 18 f): insert, 85 mm: Kirito's head and eyes reflected in the dark glass over the "34". Static.
import * as K from '/core/kit.js'; import { laptopShot } from '/scenes/lib/c8/laptop_shot.js';
export async function build(E) {
  const { camera, G } = E; const B = laptopShot(E); camera.fov = 20;
  return { frames: 18, update(f) { const t = f / 30; G.uTime.value = 114 + t; B.update(t); B.upload.update({ pct: 34, mode: 'paused', t: t + 1.9, refl: 1 });
    B.aim(camera, 0.45, 0.05, -0.02, 0.0, 0.02); } };
}
