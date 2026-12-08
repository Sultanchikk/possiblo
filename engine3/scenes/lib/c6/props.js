// c6 props: torpedo (fact cutaway), Helix helmet, broken stone knife, torn rope net, jellyfish, fish school.
import * as K from '/core/kit.js'; const { THREE } = K;
const mesh = (geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0]) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...pos); m.rotation.set(...rot); parent.add(m); return m; };
export function torpedo(scene) {
  const root = new THREE.Group(); scene.add(root);
  const body = K.toon('#8d969f', '#343b44', { mid: '#5e6770', edge: 0.5, post: `if (abs(fract(vWPos.x * 0.0) - 0.0) > 2.0) col *= 1.0;` }), dark = K.toon('#30353c', '#101317'), band = K.toon('#c9a23a', '#6a5216');
  const L = 5.8, R = 0.27; const g = new THREE.CylinderGeometry(R, R, L, 32); g.rotateZ(Math.PI / 2); mesh(g, body, root);
  const nose = new THREE.SphereGeometry(R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2); nose.rotateZ(-Math.PI / 2); nose.scale(1.6, 1, 1); mesh(nose, body, root, [L / 2, 0, 0]);
  const tail = new THREE.CylinderGeometry(R, 0.1, 0.9, 32); tail.rotateZ(Math.PI / 2); mesh(tail, body, root, [-L / 2 - 0.45, 0, 0]);
  for (const x of [1.6, -1.2]) { const b = new THREE.CylinderGeometry(R + 0.004, R + 0.004, 0.12, 32); b.rotateZ(Math.PI / 2); mesh(b, band, root, [x, 0, 0]); }
  for (let i = 0; i < 4; i++) { const f = mesh(new THREE.BoxGeometry(0.5, 0.02, 0.32), dark, root, [-L / 2 - 0.5, 0, 0], [i * Math.PI / 2, 0, 0]); f.geometry.translate(0, 0, 0.26); }
  const prop = new THREE.Group(); prop.position.set(-L / 2 - 0.98, 0, 0); root.add(prop);
  for (let i = 0; i < 5; i++) { const b = mesh(new THREE.BoxGeometry(0.04, 0.03, 0.26), dark, prop, [0, 0, 0], [i * Math.PI * 2 / 5, 0, 0.5]); b.geometry.translate(0, 0, 0.13); }
  for (let k = 0; k < 6; k++) mesh(new THREE.BoxGeometry(0.03, 0.003, 0.003), dark, root, [0.4 + k * 0.05, R + 0.001, 0]);         // seam rivets
  return { root, prop, L };
}
/** Helix helmet: yellow shell, dark visor (cracked), stencil plate. */
export function helmet(scene) {
  const root = new THREE.Group(); scene.add(root);
  const y = K.toon('#e2b234', '#7d5a1c', { mid: '#b7892a' }), v = K.toon('#2a3a48', '#0b1218', { mid: '#16232e', edge: 0.6, post: `{ vec2 q = vUv * vec2(6.0, 3.0); float c = abs(fract(q.x + sin(q.y * 3.0) * 0.4) - 0.5); if (c < 0.02 && vUv.y > 0.45) col = vec3(0.8, 0.9, 0.95); }` });
  const sh = new THREE.SphereGeometry(0.16, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.62); mesh(sh, y, root);
  const vi = new THREE.SphereGeometry(0.163, 32, 16, -1.1, 2.2, 0.75, 0.75); mesh(vi, v, root);
  mesh(new THREE.BoxGeometry(0.09, 0.035, 0.01), K.toon('#e8e2cf', '#8f8a7a'), root, [0.1, 0.09, -0.1], [-0.6, 2.4, 0]);
  mesh(new THREE.TorusGeometry(0.15, 0.012, 8, 32), K.toon('#30353c', '#101317'), root, [0, -0.02, 0], [Math.PI / 2, 0, 0]);
  return { root };
}
export function knife(scene) {
  const root = new THREE.Group(); scene.add(root);
  const st = K.toon('#6f6a62', '#26231f', { mid: '#4a4640' }), wr = K.toon('#8a6a3e', '#3d2d18');
  const blade = new THREE.Shape(); blade.moveTo(0, -0.03); blade.lineTo(0.17, -0.02); blade.lineTo(0.2, 0.0); blade.lineTo(0.16, 0.025); blade.lineTo(0.13, 0.01); blade.lineTo(0.11, 0.03); blade.lineTo(0, 0.03);
  const g = new THREE.ExtrudeGeometry(blade, { depth: 0.012, bevelEnabled: false }); mesh(g, st, root, [0, 0, -0.006]);
  for (let i = 0; i < 5; i++) mesh(new THREE.TorusGeometry(0.032, 0.006, 6, 12), wr, root, [-0.02 - i * 0.012, 0, 0], [0, Math.PI / 2, 0]);
  return { root };
}
/** torn rope net patch: grid of bars with some removed; set(t) sways it */
export function tornNet(scene, seed = 4) {
  const root = new THREE.Group(); scene.add(root); const m = K.toon('#a08f6a', '#4a3f2a'); const r = K.rnd(seed); const N = 7, s = 0.12;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if (r() < 0.25) continue; const x = (i - N / 2) * s, y = (j - N / 2) * s;
    if (i < N - 1 && r() > 0.15) mesh(new THREE.CylinderGeometry(0.004, 0.004, s, 4), m, root, [x + s / 2, y + Math.sin(i) * 0.01, 0], [0, 0, Math.PI / 2]);
    if (j < N - 1 && r() > 0.15) mesh(new THREE.CylinderGeometry(0.004, 0.004, s, 4), m, root, [x, y + s / 2, Math.sin(j) * 0.01]); }
  return { root };
}
/** jellyfish: translucent bell + trailing tentacles (bars); spin(t) */
export function jelly(scene) {
  const root = new THREE.Group(); scene.add(root);
  const bm = K.toon('#9ad6ee', '#2f6f8c', { mid: '#5aa3c2', edge: 0.5, emit: 0.25, emitCol: '#b8f0ff' });
  const bell = new THREE.SphereGeometry(0.25, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5); bell.scale(1, 0.7, 1); mesh(bell, bm, root);
  const tm = K.toon('#c6ecf7', '#5aa3c2', { emit: 0.4, emitCol: '#d8f6ff' }); const tents = [];
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const g = new THREE.Group(); g.position.set(Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18); root.add(g);
    mesh(new THREE.CylinderGeometry(0.006, 0.002, 0.7, 4), tm, g, [0, -0.35, 0]); tents.push(g); }
  return { root, tents };
}
/** fish school: n small fish (flat lozenges), returns {update(t, centre, scatter 0..1)} */
export function fish(scene, n = 40, seed = 9, size = 1, spread = 1) {
  const root = new THREE.Group(); scene.add(root); const m = K.toon('#9fb3bd', '#3b4f5a', { mid: '#6d838e' }); const r = K.rnd(seed); const F = [];
  const g = new THREE.SphereGeometry(0.06, 10, 6); g.scale(2.2, 0.7, 0.35);
  const tg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.12, 0, 0), new THREE.Vector3(-0.2, 0.05, 0), new THREE.Vector3(-0.2, -0.05, 0)]); tg.computeVertexNormals();
  for (let i = 0; i < n; i++) { const f = new THREE.Group(); mesh(g, m, f); mesh(tg, m, f); f.scale.setScalar(size); root.add(f); F.push({ f, o: [(r() - 0.5) * 2 * spread, (r() - 0.5) * 1 * spread, (r() - 0.5) * 2 * spread], ph: r() * 6 }); }
  return { root, update(t, c, sc = 0) { for (const q of F) { const d = new THREE.Vector3(...q.o).normalize(); const k = 1 + sc * 3;
      q.f.position.set(c[0] + q.o[0] * k + Math.sin(t * 2 + q.ph) * 0.1, c[1] + q.o[1] * k, c[2] + q.o[2] * k); q.f.rotation.y = sc > 0.05 ? Math.atan2(-d.z, d.x) : 0.3 + Math.sin(t + q.ph) * 0.2; q.f.rotation.z = Math.sin(t * 12 + q.ph) * 0.1; } } };
}
