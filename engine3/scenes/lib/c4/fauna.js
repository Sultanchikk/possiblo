// Chunk 4 small glowing life: jellyfish (the halo in WIN 1), plankton glow points. Owner: c4.
import * as K from '/core/kit.js'; const { THREE } = K;
/** glowing jellyfish: translucent emissive bell + trailing tentacles; returns {g, glowPts(), update(t)} */
export function jelly(scene, { r = 0.25, col = '#8ff5e6', core = '#e9fffb', seed = 3 } = {}) {
  const g = new THREE.Group(); scene.add(g); const rr = K.rnd(seed);
  const bellM = K.toon(col, '#2c8f8a', { emit: 0.65, emitCol: col, mid: '#5fd1c4', fog: false });
  const bell = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), bellM)); bell.scale.y = 0.8; g.add(bell);
  const rim = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(r * 0.93, r * 0.05, 8, 40), K.flat(core, { fog: false }))); rim.rotation.x = Math.PI / 2; rim.position.y = r * 0.1; g.add(rim);
  const inner = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r * 0.45, 16, 10), K.flat(core, { fog: false }))); inner.position.y = r * 0.35; inner.scale.y = 0.6; g.add(inner);
  const tM = K.flat('#b8fff4', { fog: false }); const tents = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, L = r * (2.5 + rr() * 2.5), n = 10; const pts = [];
    for (let j = 0; j <= n; j++) pts.push(new THREE.Vector3(Math.cos(a) * r * 0.85, -j / n * L, Math.sin(a) * r * 0.85));
    const curve = new THREE.CatmullRomCurve3(pts); const m = K.tagMesh(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, r * 0.018, 4), tM)); g.add(m); tents.push([m, a, rr() * 6]); }
  return { g, update(t) {
    const p = 0.5 + 0.5 * Math.sin(t * 2.6); bell.scale.set(1 + 0.08 * p, 0.8 - 0.1 * p, 1 + 0.08 * p);
    tents.forEach(([m, a, ph]) => { m.rotation.set(Math.sin(t * 1.3 + ph) * 0.12, 0, Math.cos(t * 1.1 + ph) * 0.12); });
  } };
}
