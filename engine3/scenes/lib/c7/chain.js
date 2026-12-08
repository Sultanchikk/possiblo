// c7: a heavy stud-link chain along a sagging curve A -> B. chain(scene, A, B, {link, sag, mat}) -> {root, links[], at(s) -> Vector3, dir(s)}
import * as K from '/core/kit.js'; const { THREE } = K;
export function chain(scene, A, B, opts = {}) {
  const L = opts.link ?? 0.42, sag = opts.sag ?? 2.0, mat = opts.mat || K.toon('#6d6a64', '#22201d', { mid: '#4a4743' }), root = new THREE.Group(); scene.add(root);
  const at = s => new THREE.Vector3().lerpVectors(A, B, s).add(new THREE.Vector3(0, -sag * 4 * s * (1 - s), 0));
  const len = A.distanceTo(B) * 1.02, n = Math.ceil(len / (L * 0.78)), g = new THREE.TorusGeometry(L * 0.32, L * 0.085, 6, 14), stud = new THREE.CylinderGeometry(L * 0.05, L * 0.05, L * 0.5, 6);
  const links = []; for (let i = 0; i < n; i++) { const s = i / (n - 1), p = at(s), d = at(Math.min(1, s + 0.01)).sub(at(Math.max(0, s - 0.01))).normalize();
    const lk = new THREE.Group(); const t = K.tagMesh(new THREE.Mesh(g, mat)); t.scale.set(1, 1.55, 1); lk.add(t); const st = K.tagMesh(new THREE.Mesh(stud, mat)); st.rotation.z = Math.PI / 2; lk.add(st);
    lk.position.copy(p); lk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); lk.rotateY(i % 2 ? Math.PI / 2 : 0); root.add(lk); links.push(lk); }
  const dir = s => at(Math.min(1, s + 0.01)).sub(at(Math.max(0, s - 0.01))).normalize();
  return { root, links, at, dir, n };
}
