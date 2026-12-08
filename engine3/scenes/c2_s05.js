// c2 s05 (7.8-9.6 s, 54 f): the drone feed on the laptop: depth readout 8,000 M, and a shape in the dark beyond the lamp. Slow push-in (drone drifting forward).
import * as K from '/core/kit.js'; import { footage } from '/scenes/lib/c2/footage.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const F = footage(E);
  camera.fov = 42;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = t;
    camera.position.set(2.0, 0.3, -2.0 + t * 0.35); camera.lookAt(-0.5, -0.3, 8); camera.updateMatrixWorld();
    F.swim(t + 3, { z0: 1.4, speed: 0.25 }); F.man.root.position.x = 0.9; F.man.root.position.y = -0.45;   // close enough to read as a person at the edge of the lamp F.update(t, camera);
  } };
}
