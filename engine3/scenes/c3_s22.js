// c3 s22 (1.6 s): looking straight down past his feet, wide lens, static. The anchor falls away into nothing, the cut chain
// trailing after it. Sound: fading clank.
import * as K from '/core/kit.js'; import { rescueSet, DEPTH } from '/scenes/lib/c3/rescue.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = rescueSet(E); camera.fov = 60; camera.up.set(0, 0, -1); let C0 = null, A0 = null;
  S.n.root.visible = false;
  return { frames: 48, update(f) { const t = f / 30; G.uTime.value = 94 + t; S.update(32, DEPTH, { vfall: 0.1, yaw: 0.6 });
    const ank = S.k.J.anR.getWorldPosition(new THREE.Vector3());
    S.cyan([ank.x - 1.0, ank.y + 0.5, ank.z + 1.0], 3.5, 0.8);
    if (!A0) A0 = S.an.position.clone(); const drop = 1.4 * t * t + 0.4 * t;                  // sinks, accelerating a little
    S.an.position.copy(A0).add(new THREE.Vector3(0.05 * t, -drop, 0.03 * t)); S.an.rotation.set(0.05 + t * 0.4, t * 0.6, 0.04 + t * 0.2);
    const top = ank.clone().add(new THREE.Vector3(0, -0.3, 0)).add(new THREE.Vector3(0, -drop, 0));  // cut end trails above the anchor
    S.ch.set([top.x, top.y, top.z], [S.an.position.x, S.an.position.y, S.an.position.z], 0.05 + 0.1 * t);
    if (!C0) C0 = ank.clone().add(new THREE.Vector3(0.75, 1.1, 0.55)); camera.position.copy(C0); camera.lookAt(ank.x - 0.1, ank.y - 4, ank.z - 0.1); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
