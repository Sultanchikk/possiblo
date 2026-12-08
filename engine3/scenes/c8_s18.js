// c8 s18 (28.6-30.4 s, 54 f): extreme wide, dawn sea, eye level from the flagship's rail, long lens (~135 mm). Police boats on the horizon,
// blue lights blinking, coming toward the flagship. Slow push-in. N6 starts. Sea glints.
import * as K from '/core/kit.js'; import { dawn, SUN } from '/scenes/lib/c8/dawn.js'; import { policeBoat } from '/scenes/lib/c8/police.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addHalos } = E; const W = dawn(E, { amp: 0.15 }); const DY = W.R.deckY;
  const boats = [[-62, -300, 0.4], [-30, -340, 0.2], [-8, -380, -0.1], [-75, -400, 0.6]].map(([x, z, a]) => { const b = policeBoat(scene); b.root.position.set(x, 0, z); b.root.rotation.y = -Math.PI / 2 + a; return b; });
  const H = addHalos(boats.map(b => [b.root.position.x, 3.4, b.root.position.z]), { size: 6, minPx: 6, col: '#6aa0ff', intensity: 1.0 });
  camera.fov = 9;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 40 + t; boats.forEach((b, i) => { b.root.position.z += 0.25; b.root.position.y = Math.sin(t * 2 + i) * 0.15; b.root.rotation.z = Math.sin(t * 1.6 + i) * 0.03; b.blink(t + i * 0.3); });
    const u = K.ease(f / 53); camera.fov = K.lerp(9, 8, u); camera.updateProjectionMatrix();
    camera.position.set(20, DY - 20, -38); camera.lookAt(-40, 2, -330); camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
