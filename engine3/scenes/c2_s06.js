// c2 s06 (9.6-12.8 s, 96 f): the feed fills the frame. A man swims through the lamp light: no tank, no suit. He slows, rises upright,
// turns and looks straight into the drone. (Footage look in post: post/c2_footage.py.)
import * as K from '/core/kit.js'; import { footage } from '/scenes/lib/c2/footage.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const F = footage(E);
  const piv = new THREE.Group(); scene.add(piv); piv.add(F.man.root);
  camera.fov = 40;
  return { frames: 96, update(f) {
    const t = f / 30; G.uTime.value = t; const look = K.ease((f - 46) / 30);
    F.swim(Math.min(t, 1.9 + (t - 1.9) * 0.3), { z0: 0.4, speed: 0.6, look: 0 });
    piv.position.set(-0.1, -0.35 + look * 0.1, F.man.root.position.z); F.man.root.position.set(0, -0.62 * look, 0);
    piv.rotation.y = look * Math.PI / 2; F.man.root.rotation.x = Math.PI / 2 * (1 - 0.85 * look);
    if (look > 0) F.man.set({ spine: [0, 0, 0], neck: [-0.1 * (1 - look), 0, 0], shL: [-0.35, 0, -0.12], shR: [-0.45, 0, 0.12], elL: [-0.6, 0, 0], elR: [-0.5, 0, 0], hipL: [-0.3, 0, -0.05], hipR: [0.15, 0, 0.05], knL: [0.6, 0, 0], knR: [0.3, 0, 0] });
    F.man.face({ look: [0, 0.1 * look], brow: 0.15 * look, open: 0, blink: f > 86 && f < 89 ? 1 : 0 });
    const cz = K.lerp(1.6, piv.position.z + 0.1, look * 0.9), cx = K.lerp(2.7, 1.75, look);
    camera.position.set(cx, K.lerp(0.35, 0.45, look), cz); camera.lookAt(piv.position.x, K.lerp(-0.3, 0.38, look), K.lerp(1.9, piv.position.z, look)); camera.updateMatrixWorld();
    F.update(t, camera);
  } };
}
