import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; import { heli } from '/scenes/lib/heli.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const W = world(E); const [hx, hy, hz] = W.R.helipad;
  const h = heli(scene); h.root.position.set(hx, hy + 0.85, hz); h.root.rotation.y = 0.8; h.spin(0.3);
  camera.fov = 40; camera.position.set(hx + 14, hy + 5, hz + 16); camera.lookAt(hx, hy + 2, hz); W.sea.follow(camera);
  return { frames: 2, update(f) { G.uTime.value = 10; if (f == 1) { h.bend(0, 1.0, 1); camera.position.set(hx + 14, hy + 2.5, hz - 6); camera.lookAt(hx, hy + 1.5, hz); } } };
}
