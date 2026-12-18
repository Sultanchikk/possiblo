// Hook shot 1 (0:00-0:02): extreme wide, drone just above the swells, slow push-in.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const W = world(E);
  const P0 = new THREE.Vector3(250, 6.5, 780), P1 = new THREE.Vector3(232, 7.2, 712), T = new THREE.Vector3(-10, 34, 0); camera.fov = 38;
  return { frames: 60, update(f) { const t = f / FPS; G.uTime.value = t + 3.0; camera.position.lerpVectors(P0, P1, K.ease(f / 59)); camera.position.y += Math.sin(t * 1.3) * 0.35;
    camera.lookAt(T); camera.rotateZ(Math.sin(t * 0.9) * 0.012); W.sea.follow(camera); } };
}
