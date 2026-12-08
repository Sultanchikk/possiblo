// c2 s10 (19.2-21.8 s, 78 f): underwater, side track, normal lens: a free diver glides along the reef on one breath.
// Small motion: caustics, light rays, a fish school, a thin bubble trail. Track with him.
import * as K from '/core/kit.js'; import { reef } from '/scenes/lib/c2/tropic.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const Rf = reef(E); const d = Rf.diver; const m = new THREE.Vector3();
  camera.fov = 40;
  return { frames: 78, update(f) { const t = f / 30; G.uTime.value = t;
    const x = -3 + t * 1.1; d.root.position.set(x, -2.0, -3.6); d.root.rotation.set(Math.PI / 2, 0, -Math.PI / 2); d.root.updateMatrixWorld(true); Rf.swim(t, 0.6);
    camera.position.set(x + 1.9, -1.55, 0.1); camera.lookAt(x + 1.0, -1.95, -3.6); camera.updateMatrixWorld();
    d.head.getWorldPosition(m); Rf.update(t, m); } };
}
