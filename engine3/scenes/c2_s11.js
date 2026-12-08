// c2 s11 (21.8-25.8 s, 120 f): underwater medium, the diver drifts in front of the reef, almost still. Chalk on 3D (post/c2_chalk_s11.py):
// a normal spleen beside one 50% bigger, label "+50%", arrows "MORE O2" / "MORE TIME". Static with a tiny drift.
import * as K from '/core/kit.js'; import { reef } from '/scenes/lib/c2/tropic.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const Rf = reef(E); const d = Rf.diver; const m = new THREE.Vector3();
  camera.fov = 36;
  return { frames: 120, update(f) { const t = f / 30; G.uTime.value = t + 3;
    const x = 0.3 + t * 0.035; d.root.position.set(x - 0.9, -1.7 + Math.sin(t * 0.8) * 0.03, -2.6); d.root.rotation.set(Math.PI / 2 - 0.12, 0, -Math.PI / 2); d.root.updateMatrixWorld(true); Rf.swim(t * 0.4, 0.2);
    camera.position.set(0.55 + t * 0.03, -1.35, 0.15); camera.lookAt(0.2 + t * 0.03, -1.65, -2.6); camera.updateMatrixWorld();
    d.head.getWorldPosition(m); Rf.update(t, m); } };
}
