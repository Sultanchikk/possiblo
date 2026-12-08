// PLACEHOLDER (c5 stub) for lib/creatures.js (owner c4, status: planned). Same signature as docs/ASSETS.md:
//   megalodon(scene) -> {root, jaw(open 0..1), swim(t), tail};  squid(scene) -> {root, arms(t, pose)}
// Rough shapes only: a 15 m grey shark (lathe body, fins, hinged jaw, tail group), nose along +Z, back up +Y.
import * as K from '/core/kit.js'; const { THREE } = K;
export function megalodon(scene) {
  const skin = K.toon('#5d6a72', '#1a2127', { mid: '#3a464e' }), belly = K.toon('#a9b3b6', '#4a5458'), dark = K.flat('#05080a');
  const root = new THREE.Group(); scene.add(root); const body = new THREE.Group(); root.add(body);
  const prof = [[0, -7.5], [0.5, -7.0], [1.2, -5.5], [1.9, -3], [2.2, -0.5], [2.1, 2], [1.7, 4.5], [1.0, 6.4], [0.35, 7.3], [0, 7.6]].map(([r, z]) => new THREE.Vector2(r, z));
  const g = new THREE.LatheGeometry(prof, 32); g.rotateX(Math.PI / 2); g.scale(0.85, 1, 1);   // lathe y -> z
  const m = K.tagMesh(new THREE.Mesh(g, skin)); body.add(m);
  const bl = K.tagMesh(new THREE.Mesh(g.clone().scale(0.82, 0.6, 0.95), belly)); bl.position.y = -0.55; body.add(bl);
  const fin = (w, h, p, r, mat = skin) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(w, 0); sh.lineTo(w * 0.15, h); sh.lineTo(0, 0);
    const fg = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }); fg.translate(-w / 2, 0, -0.06); const f = K.tagMesh(new THREE.Mesh(fg, mat)); f.position.set(...p); f.rotation.set(...r); body.add(f); return f; };
  fin(3.0, 2.6, [0, 1.6, 0.8], [0, Math.PI / 2, 0]);                                     // dorsal
  fin(3.0, 2.4, [-1.6, -0.9, 2.0], [0.2, Math.PI / 2, 2.3]); fin(3.0, 2.4, [1.6, -0.9, 2.0], [0.2, Math.PI / 2, -2.3]);   // pectorals
  const tail = new THREE.Group(); tail.position.z = -7.2; body.add(tail);
  { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-1.2, 3.6); sh.lineTo(-2.4, 3.9); sh.lineTo(-0.9, 0); sh.lineTo(-2.0, -2.6); sh.lineTo(-1.0, -2.4); sh.lineTo(0, 0);
    const tg = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }); tg.rotateY(Math.PI / 2); tail.add(K.tagMesh(new THREE.Mesh(tg, skin))); }
  for (const s of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), dark)); e.position.set(s * 1.05, 0.45, 5.6); body.add(e);
    for (let k = 0; k < 5; k++) { const gl = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.1, 0.08), dark)); gl.position.set(s * 1.68, 0.0, 3.2 - k * 0.45); body.add(gl); } }
  const jawG = new THREE.Group(); jawG.position.set(0, -0.9, 5.0); body.add(jawG);
  const jm = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), belly)); jm.scale.set(1.3, 0.5, 2.0); jm.position.z = 0.6; jawG.add(jm);
  return { root, tail, jaw(open = 0) { jawG.rotation.x = open * 0.5; },
    swim(t) { body.rotation.y = 0.06 * Math.sin(t * 1.6); tail.rotation.y = 0.45 * Math.sin(t * 1.6 - 0.8); } };
}
export function squid(scene) {
  const mat = K.toon('#b86a5e', '#4a1f1c', { mid: '#7d3a33' }), root = new THREE.Group(); scene.add(root);
  const mant = K.tagMesh(new THREE.Mesh(new THREE.CapsuleGeometry(1.2, 6, 6, 16), mat)); mant.rotation.x = Math.PI / 2; mant.position.z = 4; root.add(mant);
  const A = []; for (let i = 0; i < 8; i++) { const a = new THREE.Group(); a.rotation.z = i / 8 * Math.PI * 2; root.add(a); const m = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.3, 9, 8), mat)); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.5, -4.5); a.add(m); A.push(a); }
  return { root, arms(t, pose) { A.forEach((a, i) => { a.rotation.x = 0.2 * Math.sin(t * 2 + i); }); } };
}
