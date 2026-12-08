// Chunk 4, level 2 (1,000 m): the 1944 wreck (a small steel freighter, broken, half buried, rolled onto its side a little)
// and the ship's anchor Kirito trains with. Owner: c4. All original; no real ship.
//   const W = wreck(E, { at: [x, y, z], yaw, roll });  W.root ; W.glow (points for halos)
//   const A = anchor(scene);  A.root (shank along +y, crown at the origin, flukes in the x-y plane), A.size = 1.15 m
import * as K from '/core/kit.js'; const { THREE } = K;
const NOISE = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;

/** rusted steel: riveted plates, vertical rust streaks, pits; glowing green fungus where `fungus` > 0 */
export function rust({ lit = '#6b5a4c', shd = '#1a1412', mid = '#43372f', fungus = 1, scale = 1 } = {}) {
  return K.toon(lit, shd, { mid, decl: NOISE + 'uniform float uFun; uniform float uSc;', uniforms: { uFun: { value: fungus }, uSc: { value: scale } },
    surface: `vec3 q = vWPos / uSc; float pl = step(0.94, fract(q.y * 0.9 + 0.02 * fb(q.xz))) + step(0.97, fract((q.x + q.z) * 0.33));
      float rv = step(0.85, fract((q.x + q.z) * 6.0)) * step(0.88, fract(q.y * 0.9 + 0.08));
      float st = fb(vec2((q.x + q.z) * 2.5, q.y * 0.25)); float pt = fb((q.xz + q.y) * 4.0);
      vec3 rc = vec3(0.62, 0.3, 0.16);
      float rs = smoothstep(0.55, 0.72, st) * 0.8; lit = mix(lit, lit * rc * 1.7, rs); mid = mix(mid, mid * rc * 1.7, rs);
      lit *= 1.0 - 0.35 * pl - 0.2 * rv; mid *= 1.0 - 0.35 * pl - 0.2 * rv; if (pt > 0.7) { lit *= 0.7; mid *= 0.7; }`,
    post: `{ vec3 q = vWPos / uSc; float fu = fb(q.xz * 1.7 + q.y * 1.3) + 0.3 * fb(q.xy * 5.0); float g = smoothstep(0.86, 0.9, fu) * uFun;
      float dot2 = step(0.82, fb(q.xz * 9.0 + q.y * 7.0)) * smoothstep(0.74, 0.82, fu) * uFun;
      col = mix(col, vec3(0.35, 1.0, 0.6), g * 0.8); col += vec3(0.15, 0.8, 0.45) * dot2 * 0.9; }` });
}

/** hull surface: stations along x (length), U cross-section. Returns BufferGeometry (outside faces) */
function hullGeo(L = 34, B = 6.5, D = 4.2, nx = 60, nr = 24) {
  const P = [], I = [];
  for (let i = 0; i <= nx; i++) { const u = i / nx, x = (u - 0.5) * L;
    const bow = u > 0.78 ? Math.pow((u - 0.78) / 0.22, 1.6) : 0, stern = u < 0.12 ? Math.pow((0.12 - u) / 0.12, 2.0) : 0;
    const hw = B / 2 * (1 - 0.95 * bow) * (1 - 0.35 * stern), sh = D * (1 - 0.25 * stern) + 0.6 * bow;
    for (let j = 0; j <= nr; j++) { const v = j / nr, a = -Math.PI / 2 + v * Math.PI;     // -90° (port deck edge) .. +90° (starboard)
      const s = Math.sin(a), c = Math.cos(a); const z = hw * Math.sign(s) * Math.pow(Math.abs(s), 0.35), y = -sh * Math.pow(c, 0.6) * (1 - 0.15 * bow * (1 - c)) + 0.4 * bow;
      P.push(x, y, z); } }
  for (let i = 0; i < nx; i++) for (let j = 0; j < nr; j++) { const a = i * (nr + 1) + j, b = a + nr + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

export function wreck(E, { at = [0, 0, -12], yaw = 0.35, roll = 0.32, pitch = -0.06, seed = 7 } = {}) {
  const { scene } = E; const r = K.rnd(seed); const root = new THREE.Group(); root.name = 'wreck'; scene.add(root);
  root.position.set(...at); root.rotation.set(roll, yaw, pitch, 'YXZ');
  const M = rust(), Md = rust({ lit: '#584a40', mid: '#372c26', shd: '#120e0c' }), dark = K.toon('#0d0a09', '#000000');
  const T = (g, m, p = [0, 0, 0], rot = [0, 0, 0]) => { const o = K.tagMesh(new THREE.Mesh(g, m)); o.position.set(...p); o.rotation.set(...rot); root.add(o); return o; };
  const hg = hullGeo(); T(hg, M);
  // deck (slightly sagging), broken in the middle: two plates with a gap
  T(new THREE.BoxGeometry(14.5, 0.25, 6.1), Md, [-9.2, -0.05, 0], [0, 0, 0.02]); T(new THREE.BoxGeometry(12, 0.25, 5.2), Md, [9.8, 0.05, 0], [0.03, 0, -0.04]);
  // superstructure aft: bridge house with dark windows, funnel, a mast snapped off
  T(new THREE.BoxGeometry(5.5, 3.2, 4.4), M, [-10.5, 1.6, 0]); T(new THREE.BoxGeometry(4.2, 1.6, 4.0), M, [-10.9, 3.9, 0]);
  for (let i = 0; i < 5; i++) T(new THREE.PlaneGeometry(0.55, 0.45), dark, [-8.79, 4.0, -1.5 + i * 0.75], [0, Math.PI / 2, 0]);
  for (let i = 0; i < 4; i++) T(new THREE.CircleGeometry(0.22, 14), dark, [-12.5 + i * 1.6, 1.8, 2.21]);
  T(new THREE.CylinderGeometry(0.75, 0.85, 3.2, 20), M, [-13.6, 4.6, 0], [0, 0, 0.12]);
  T(new THREE.CylinderGeometry(0.16, 0.2, 7.5, 10), Md, [3.5, 3.6, 0.3], [0.1, 0, -0.35]);
  T(new THREE.CylinderGeometry(0.12, 0.16, 4.5, 10), Md, [8.6, 0.25, 2.2], [1.45, 0.4, 0]);          // fallen top of the mast
  // portholes along the hull side
  for (let i = 0; i < 12; i++) { const x = -14 + i * 2.2; if (Math.abs(x) < 2) continue; T(new THREE.CircleGeometry(0.2, 14), dark, [x, -1.0, 3.2], [0, 0, 0]); }
  // hatch covers and a cargo hold opening (dark), railing stubs
  T(new THREE.BoxGeometry(3.2, 0.45, 3.0), Md, [3.0, 0.25, 0]); T(new THREE.BoxGeometry(2.8, 0.02, 2.6), dark, [10.5, 0.19, 0]);
  for (let i = 0; i < 20; i++) { const x = -15 + i * 1.6; if (r() < 0.35) continue; T(new THREE.CylinderGeometry(0.04, 0.04, 0.9 * (0.4 + r() * 0.6), 6), Md, [x, 0.45, 3.05 * (i % 2 ? 1 : -1)]); }
  // the break: torn plates sticking out at mid-ships
  for (let i = 0; i < 7; i++) T(new THREE.BoxGeometry(0.08, 1.2 + r() * 1.6, 0.9 + r() * 0.8), M, [1.6 + r() * 0.8, -0.6 - r() * 2.5, (r() - 0.5) * 6], [r() - 0.5, r() * 0.8, r() - 0.5]);
  // anchor chain hanging off the bow down into the sand
  const cl = rust({ fungus: 0.3, scale: 0.3 }); for (let i = 0; i < 18; i++) T(new THREE.TorusGeometry(0.16, 0.05, 6, 12), cl, [15.6 + i * 0.05, -0.2 - i * 0.28, 2.4 + i * 0.12], [0, i % 2 ? Math.PI / 2 : 0, 0.2]);
  // glow spots (world positions) for halos: fungus colonies
  const glow = []; for (let i = 0; i < 14; i++) { const p = new THREE.Vector3(-15 + r() * 30, -0.5 - r() * 3, 3.3 * (r() < 0.8 ? 1 : -1)); root.updateMatrixWorld(true); glow.push(p.applyMatrix4(root.matrixWorld).toArray()); }
  return { root, glow, M };
}

/** the training anchor: an old admiralty anchor (instantly readable): shank, ring, cross stock, curved arms with spade flukes.
 *  Shank along +y, crown at the origin, arms in the x-y plane, stock along z. size = shank length (m) */
export function anchor(scene, { size = 1.15 } = {}) {
  const root = new THREE.Group(); root.name = 'anchor'; scene.add(root); const S = new THREE.Group(); S.scale.setScalar(size / 1.15); root.add(S);
  const m = rust({ lit: '#6e5848', mid: '#46362b', shd: '#160f0c', fungus: 0.35, scale: 0.12 });
  const T = (g, p = [0, 0, 0], rot = [0, 0, 0]) => { const o = K.tagMesh(new THREE.Mesh(g, m)); o.position.set(...p); o.rotation.set(...rot); S.add(o); return o; };
  T(new THREE.CylinderGeometry(0.045, 0.06, 1.12, 12), [0, 0.58, 0]);                                  // shank
  T(new THREE.TorusGeometry(0.1, 0.026, 8, 18), [0, 1.22, 0]);                                         // ring
  const st = T(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 10), [0, 1.04, 0], [Math.PI / 2, 0, 0]);  // stock
  for (const z of [-1, 1]) T(new THREE.SphereGeometry(0.05, 10, 8), [0, 1.04, z * 0.48]);
  // arms: a curve from the crown up to each fluke
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.5, 0.36, 0), new THREE.Vector3(0, -0.12, 0), new THREE.Vector3(0.5, 0.36, 0));
  T(new THREE.TubeGeometry(curve, 24, 0.045, 10, false));
  T(new THREE.SphereGeometry(0.075, 12, 10), [0, 0.06, 0]);                                              // crown
  for (const s of [-1, 1]) { const sh = new THREE.Shape([[0, 0.17], [0.11, 0.02], [0.06, -0.08], [-0.06, -0.08], [-0.11, 0.02]].map(p => new THREE.Vector2(p[0], p[1])));
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 }); g.translate(0, 0, -0.0175);
    T(g, [s * 0.47, 0.36, 0], [0, 0, -s * 0.55]); }
  return { root, size };
}
