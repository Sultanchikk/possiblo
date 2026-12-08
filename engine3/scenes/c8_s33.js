// c8 s33 (63.2-65.0 s, 54 f): extreme close on his eyes, 100 mm. The sunrise in his eyes: a small warm reflection on each eye
// (a reflection, no glow). Static with a tiny drift; one slow blink. N9 ends: "You promised to show it to Toa."
import * as K from '/core/kit.js'; import { railSet, railStand } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, GLOW } = E; const S = railSet(E); S.kai.root.visible = false; S.kn.visible = false; camera.fov = 11; GLOW.amount = 0.15;
  // reflections: little warm discs just in front of the face sphere at the eyes (face canvas: eyes at x = ±0.3, y = -0.04 of the radius)
  const hm = S.k.J.head.children.find(o => o.isMesh && o.geometry.type === 'SphereGeometry'); const R = hm.geometry.parameters.radius;
  const gm = K.flat('#ff9a3c'), refl = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(); hm.add(g); const x = s * 0.3 + 0.06, y = -0.2, z = Math.sqrt(1 - x * x - y * y);
    g.position.set(x * R * 1.004, y * R * 1.004, z * R * 1.004); g.lookAt(new THREE.Vector3(x, y, z).multiplyScalar(R * 3)); const d = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(R * 0.042, 20), gm)); d.scale.set(1.3, 0.7, 1); g.add(d);
    const d2 = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(R * 0.012, 12), K.flat('#fff6e6'))); d2.position.set(R * 0.05, R * 0.03, 0.001); g.add(d2); refl.push(g); }
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 244.2 + t; S.M.update(t + 29, 1.5); railStand(S, 1, Math.PI, { neck: [-0.18, 0, 0], head: [-0.12, 0, 0] });
    const bl = f >= 30 && f < 36 ? Math.sin((f - 30) / 6 * Math.PI) : 0; S.k.face({ brow: 0.0, open: 0.55 - 0.5 * bl, lookY: 0.15 }); refl.forEach(g => g.visible = bl < 0.4);
    const h = new THREE.Vector3(); hm.getWorldPosition(h); const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(hm.getWorldQuaternion(new THREE.Quaternion()));
    camera.position.copy(h).addScaledVector(fw, 2.6).add(new THREE.Vector3(Math.sin(t * 0.8) * 0.01, -1.1, 0)); camera.lookAt(h.x, h.y - 0.02, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
