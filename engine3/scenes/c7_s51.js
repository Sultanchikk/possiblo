// c7 s51: wide on the flagship bridge from outside, through rain. The captain stands behind the glass, green console light on his face.
// Wipers sweep. Slow push-in. Wind. N12a at f4.
import * as K from '/core/kit.js'; import { sea, FPS } from '/scenes/lib/c7/sea.js'; import { bridgeSet, WIN } from '/scenes/lib/c7/shipF.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 80; const S = sea(E, { amp: 0.8 }); S.ship.bridge.visible = false; const B = bridgeSet(E);
  const cap = adult(scene, 'man1'); cap.set(Object.assign({}, ADULT_POSES.stand, { shR: [-0.5, 0, 0.1], elR: [-0.9, 0, 0], shL: [-0.4, 0, -0.1], elL: [-0.8, 0, 0] })); cap.root.position.copy(B.captainSpot); cap.root.rotation.y = Math.PI / 2; cap.ground(B.captainSpot.y);
  cap.face && cap.face({ brow: 0.5, open: 0.2 });
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); B.wiper.rotation.x = Math.sin(t * 3.2) * 0.9;
    const u = K.ease(f / (N - 1)); camera.fov = 38; camera.position.set(WIN.x + 5.5 - 1.8 * u, WIN.y + 0.5, WIN.z + 2.0 - 0.6 * u); camera.lookAt(WIN.x - 2, WIN.y - 0.25, WIN.z + 0.6); camera.updateProjectionMatrix();
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
