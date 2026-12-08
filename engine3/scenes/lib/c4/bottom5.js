// Chunk 4 level 5 (10,935 m, s120-s135): the bottom. A black plain, one warm glow far off, Biscuit's eye, a sunken trawler.
//   const B = bottom(E, { hero }); B.k ; B.update(t)       trawler(E) -> { root, fish(n) }   prints(E, pts) footprints
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js'; import { rust } from '/scenes/lib/c4/wreck.js'; const { THREE } = K;
export function bottom(E, { hero = adultKirito, rim = [-6, 2.5, -9], seed = 5, rocks = true, snow = [0, 1.5, 0] } = {}) {
  const { scene, G, addHalos } = E; const L = D4.look(E, 4); const M = D4.mats(4); const r = K.rnd(seed);
  G.uFogEnd.value = 22; G.uFogMax.value = 0.97;
  const g = new THREE.PlaneGeometry(160, 160, 260, 260); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z); p.setY(i, (0.04 * Math.sin(x * 0.7 + z * 0.3) + 0.03 * Math.sin(x * 1.9 - z * 1.3) + 0.25 * Math.sin(x * 0.11) * Math.sin(z * 0.09)) * Math.min(1, d / 3)); }
  g.computeVertexNormals(); K.add(g, M.sand, K.M4([0, 0, 0]));
  if (rocks) for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = 5 + r() * 40, s = 0.1 + r() * r() * 1.2; K.add(new THREE.IcosahedronGeometry(s, 2), M.rock, K.M4([Math.cos(a) * d, s * 0.25, Math.sin(a) * d], [r() * 3, r() * 3, r() * 3], [1, 0.5 + r() * 0.4, 1.2])); }
  K.flush(scene);
  // one warm glow far off (vent shimmer) as the rim light, a cold faint fill from above
  D4.lights(E, [[rim, L.glow, 14], [[2, 5, 4], '#4a5a72', 7]]); addHalos([rim], { size: 3.5, minPx: 8, col: L.glow, intensity: 0.35 });
  const k = hero ? hero(scene) : null; const sn = D4.snow(E, { c: snow, size: [12, 5, 12], col: L.snow, alpha: 0.4 });
  return { L, M, k, update(t) { G.uTime.value = t; sn.update(t); } };
}
/** a small sunken fishing trawler, ~6.5 m, bow +x, keel at y=0 (origin under the middle of the keel) */
export function trawler(E, { seed = 3 } = {}) { const { scene } = E; const root = new THREE.Group(); scene.add(root);
  const hm = rust({ lit: '#5b5450', shd: '#141110', mid: '#38322f', fungus: 0.6 }), dk = rust({ lit: '#4a4642', shd: '#100e0d', mid: '#2c2826', fungus: 0.3 });
  // hull: lofted cross-sections
  const S = 24, R = 12, pos = [], idx = [];
  for (let i = 0; i <= S; i++) { const u = i / S, x = -3.1 + 6.4 * u, bow = Math.max(0, (u - 0.62) / 0.38), w = 1.1 * Math.sqrt(Math.max(0.02, 1 - bow * bow)) * (u < 0.06 ? 0.85 + u * 2.5 : 1), h = 1.5 + 0.35 * bow * bow;
    for (let j = 0; j <= R; j++) { const a = -Math.PI / 2 + Math.PI * j / R, z = Math.sin(a) * w, y = h - Math.cos(a) * h * (0.85 - 0.25 * bow); pos.push(x, Math.max(0, y - 0.0), z); } }
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setIndex(idx); hg.computeVertexNormals();
  const hull = K.tagMesh(new THREE.Mesh(hg, hm)); hull.material.side = THREE.DoubleSide; root.add(hull);
  const deck = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 1.9), dk)); deck.position.set(-0.2, 1.42, 0); root.add(deck);
  const wh = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.3), hm)); wh.position.set(0.9, 2.0, 0); root.add(wh);
  const roof = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 1.45), dk)); roof.position.set(0.9, 2.58, 0); root.add(roof);
  for (const z of [-0.66, 0.66]) for (const x of [0.5, 1.2]) { const w = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.3), K.flat('#05080a'))); w.position.set(x, 2.15, z * 1.003); w.rotation.y = z > 0 ? 0 : Math.PI; root.add(w); }
  const mast = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.6, 8), dk)); mast.position.set(1.9, 2.7, 0); mast.rotation.z = -0.15; root.add(mast);
  for (const z of [-0.8, 0.8]) { const af = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 6), dk)); af.position.set(-2.7, 2.3, z); af.rotation.z = 0.35; root.add(af); }
  const bar = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.7, 6), dk)); bar.rotation.x = Math.PI / 2; bar.position.set(-3.05, 3.2, 0); root.add(bar);
  const net = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 1.4, 12, 1, true), K.toon('#4a4636', '#14130e', { side: THREE.DoubleSide, post: `{ vec2 q = vUv * vec2(30.0, 10.0); vec2 f = abs(fract(q) - 0.5); if (min(f.x, f.y) > 0.12) discard; }` })));
  net.position.set(-2.0, 1.9, 0.2); net.rotation.z = 1.3; root.add(net);
  const R2 = K.rnd(seed); for (let i = 0; i < 12; i++) { const b = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.06 + R2() * 0.08, 8, 6), K.toon('#6b6a5a', '#1e1d18'))); b.position.set(-2.8 + R2() * 5.5, 0.3 + R2() * 1.0, (R2() < 0.5 ? -1 : 1) * (0.9 + R2() * 0.1)); root.add(b); }
  return { root, size: 6.5 };
}
/** footprints: dark oval dents along a list of [x, z, yaw] */
export function prints(E, pts) { const m = K.flat('#060607'); const g = new THREE.Group(); E.scene.add(g);
  for (const [x, z, y] of pts) { const d = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), m)); d.scale.set(1, 2, 1); d.rotation.set(-Math.PI / 2, 0, y); d.position.set(x, 0.02, z); g.add(d); } return g; }
