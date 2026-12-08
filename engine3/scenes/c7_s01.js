// c7 s01: extreme wide, high angle over the deck through rain, slow push-in. Smoke rolls off the hook crater; Kirito walks out of it
// toward the rail where Nalu lies under the dead net. Exosuits and guards small and still at the edges. Sound: rain, fire, distant alarm.
import * as K from '/core/kit.js'; import { deck, kWalk, NZ, FPS } from '/scenes/lib/c7/deck.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera } = E;
  const D = deck(E, { nalu: 'face', net: 'on', suits: [[-2.5, 14.5, -2.4], [0.5, 17.5, -2.2], [-3.5, 6.5, -2.0]] }); const DY = D.DY;
  const k = kirito(scene); const A = new THREE.Vector3(-9.2, 0, 22.4), B = new THREE.Vector3(-7.3, 0, 26.0), dir = B.clone().sub(A);
  k.root.rotation.y = Math.atan2(dir.x, dir.z);
  const N = 66; camera.fov = 34;
  const P0 = new THREE.Vector3(5.5, DY + 8.5, 38.5), P1 = new THREE.Vector3(4.6, DY + 7.6, 36.8), L = new THREE.Vector3(-7.5, DY + 0.8, 21);
  return { frames: N, update(f) {
    const t = f / FPS, u = f / (N - 1);
    k.root.position.lerpVectors(A, B, u); k.set(kWalk(POSES.stand, t * 5.2)); k.curl('L', 0.4); k.curl('R', 0.4); k.ground(DY); k.face({ brow: 0.05, open: 0.8 }); k.vein(0.3);
    camera.position.lerpVectors(P0, P1, K.ease(u)); camera.lookAt(L); D.update(t, camera);
    if (D.net) D.net.arcs(t, 0.08, 2);
  } };
}
