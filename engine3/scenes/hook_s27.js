// Hook shot 27: wide, high. The crater, the wreck burning, smoke rolling sideways in the wind. N: "You have not seen the sun for ten years."
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { crater, CRATER } from '/scenes/lib/crater.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, GLOW } = E; const { x: CX, z: CZ, hr } = CRATER; const W = world(E, { hole: [CX, CZ, hr] }); const DY = W.R.deckY;
  const C = crater(E, W.M, DY); G.uPL.value[6].set(CX, DY + 1.5, CZ); G.uPLc.value[6].set(K.hex('#ff8a3a')); G.uPLr.value[6] = 14; G.uNPL.value = 7;
  camera.fov = 42; const P0 = new THREE.Vector3(CX + 26, DY + 30, CZ + 34), P1 = new THREE.Vector3(CX + 24, DY + 28, CZ + 31);
  return { frames: 60, update(f) { const t = f / FPS; G.uTime.value = 40 + t; G.uPLr.value[6] = 14 + Math.sin(t * 17) * 1.2 + Math.sin(t * 7) * 1.2;
    camera.position.lerpVectors(P0, P1, K.ease(f / 59)); camera.lookAt(CX - 1, DY + 1, CZ); camera.updateMatrixWorld(); W.sea.follow(camera); C.update(t + 3, 1, 6, camera); } };
}
