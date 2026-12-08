// c3 s20 (1.6 s): extreme close in the cyan glow, normal lens, static. A dark, scarred hand comes out of the black and grabs
// the chain just below his ankle. Sound: chain clink.
import * as K from '/core/kit.js'; import { rescueSet, DEPTH } from '/scenes/lib/c3/rescue.js'; import { X, Z } from '/scenes/lib/c3/fall.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = rescueSet(E); camera.fov = 26; let C0 = null;
  return { frames: 48, update(f) { const t = f / 30; G.uTime.value = 90 + t; S.update(t + 30, DEPTH, { vfall: 0.2, yaw: 0.6 });
    const ank = S.k.J.anR.getWorldPosition(new THREE.Vector3()), tgt = ank.clone().add(new THREE.Vector3(0.03, -0.32, 0.03));
    S.cyan([tgt.x - 1.2, tgt.y + 0.3, tgt.z + 1.0], 3.5, 0.9);
    const a = K.ease(Math.min(1, f / 22));                                                    // the hand arrives from the dark (left)
    S.n.root.rotation.set(-Math.PI / 2 + 0.3, 2.2, 0); S.n.set(Object.assign({}, { shR: [-2.0, 0, -0.5], elR: [-0.4, 0, 0], shL: [0.4, 0, 0.3], elL: [-0.8, 0, 0] }));
    S.n.curl('R', f > 22 ? 1 : 0.2); S.n.root.position.set(0, 0, 0); S.place('wrR', tgt.clone().add(new THREE.Vector3(-0.1, 0, -0.03)).add(new THREE.Vector3(-1.4 * (1 - a), 0.25 * (1 - a), 0.6 * (1 - a))));
    if (!C0) C0 = tgt.clone().add(new THREE.Vector3(0.55, 0.1, 1.25)); camera.position.copy(C0); camera.lookAt(tgt.x + 0.05, tgt.y + 0.1, tgt.z); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
