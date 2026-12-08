// c3 s14 (3.1 s): extreme close on his ear and hands, side, long lens, static. Chalk arrows press in from every side (post).
// His face screws up. N3b "The pressure has doubled. Your ears scream."
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; import { KP } from '/scenes/lib/c3/props.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = fallSet(E, { bubbles: 300 }); S.pose(Object.assign({}, KP.ears, { head: [0.25, 0, 0] })); camera.fov = 16;
  return { frames: 93, update(f) { const t = f / 30; G.uTime.value = 68 + t; const d = 14 + t * 1.8; S.update(t + 6, d, { vfall: 1.8 });
    const sq = K.ease(Math.min(1, f / 40)); S.k.face({ open: 1 - 0.75 * sq, sad: 0.9 * sq, lookY: -0.2, mouth: 0.1 + 0.2 * sq });
    const H = S.k.J.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.1, 0));
    camera.position.set(H.x + 2.6, H.y + 0.05, H.z + 1.1); camera.lookAt(H.x, H.y - 0.02, H.z + 0.04); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
