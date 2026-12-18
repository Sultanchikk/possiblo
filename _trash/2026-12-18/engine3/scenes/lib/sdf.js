// Implicit modelling for characters: primitives (ellipsoid, round cone) blended with smooth-min -> surface nets mesh -> skin weights.
// Each primitive belongs to a bone; a vertex is skinned to the bones of the primitives closest to it, so joints bend smoothly.
import * as THREE from 'three';
export const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
/** ellipsoid: c centre, r radii, rot euler (optional), bone, k blend radius */
export function ellipsoid(c, r, bone, k = 0.04, rot) {
  const m = new THREE.Matrix4(); if (rot) m.makeRotationFromEuler(new THREE.Euler(...rot)); const inv = m.clone().invert().elements;
  const R = Math.max(...r);
  return { bone, k, lo: [c[0] - R, c[1] - R, c[2] - R], hi: [c[0] + R, c[1] + R, c[2] + R],
    d(x, y, z) { x -= c[0]; y -= c[1]; z -= c[2]; const lx = inv[0] * x + inv[4] * y + inv[8] * z, ly = inv[1] * x + inv[5] * y + inv[9] * z, lz = inv[2] * x + inv[6] * y + inv[10] * z;
      const k0 = Math.hypot(lx / r[0], ly / r[1], lz / r[2]), k1 = Math.hypot(lx / (r[0] * r[0]), ly / (r[1] * r[1]), lz / (r[2] * r[2])); return k1 > 0 ? k0 * (k0 - 1) / k1 : -Math.min(...r); } };
}
/** round cone (capsule with radius r0 at a, r1 at b) */
export function cone(a, b, r0, r1, bone, k = 0.04) {
  const ba = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L2 = ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2, R = Math.max(r0, r1);
  return { bone, k, lo: [Math.min(a[0], b[0]) - R, Math.min(a[1], b[1]) - R, Math.min(a[2], b[2]) - R], hi: [Math.max(a[0], b[0]) + R, Math.max(a[1], b[1]) + R, Math.max(a[2], b[2]) + R],
    d(x, y, z) { const px = x - a[0], py = y - a[1], pz = z - a[2]; const t = Math.max(0, Math.min(1, (px * ba[0] + py * ba[1] + pz * ba[2]) / L2));
      return Math.hypot(px - ba[0] * t, py - ba[1] * t, pz - ba[2] * t) - (r0 + (r1 - r0) * t); } };
}
/** field of a primitive set + projection of a point onto its surface (for drawing anatomy lines on the body) */
export function field(prims) { return (x, y, z) => { let d = 1e9; for (const p of prims) d = smin(d, p.d(x, y, z), p.k); return d; }; }
export function project(F, p, it = 6) { let [x, y, z] = p; const h = 0.002;
  for (let i = 0; i < it; i++) { const d = F(x, y, z), gx = F(x + h, y, z) - F(x - h, y, z), gy = F(x, y + h, z) - F(x, y - h, z), gz = F(x, y, z + h) - F(x, y, z - h), l = Math.hypot(gx, gy, gz) || 1;
    x -= gx / l * d; y -= gy / l * d; z -= gz / l * d; } return [x, y, z]; }
/** build a skinned geometry from primitives. bones: array of names (index = skin index). clip(x,y,z) optional extra sdf intersect (max). */
export function build(prims, bones, { cell = 0.01, pad = 0.03, offset = 0, clip = null } = {}) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of prims) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p.lo[i] - pad - p.k); hi[i] = Math.max(hi[i], p.hi[i] + pad + p.k); }
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / cell) + 1), [nx, ny, nz] = n;
  const F = new Float32Array(nx * ny * nz); const idx = (i, j, k) => i + nx * (j + ny * k);
  const field = (x, y, z) => { let d = 1e9; for (const p of prims) { if (x < p.lo[0] - p.k - 0.02 || x > p.hi[0] + p.k + 0.02 || y < p.lo[1] - p.k - 0.02 || y > p.hi[1] + p.k + 0.02 || z < p.lo[2] - p.k - 0.02 || z > p.hi[2] + p.k + 0.02) continue; d = smin(d, p.d(x, y, z), p.k); }
    d -= offset; if (clip) d = Math.max(d, clip(x, y, z)); return d; };
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[idx(i, j, k)] = field(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  // surface nets
  const V = [], vid = new Int32Array(nx * ny * nz).fill(-1);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const co = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = co.map(([a, b, c]) => F[idx(i + a, j + b, k + c)]); let pos = 0, neg = 0; for (const x of v) x < 0 ? neg++ : pos++; if (!pos || !neg) continue;
    let sx = 0, sy = 0, sz = 0, m = 0;
    for (const [a, b] of E) { if ((v[a] < 0) === (v[b] < 0)) continue; const t = v[a] / (v[a] - v[b]); sx += co[a][0] + (co[b][0] - co[a][0]) * t; sy += co[a][1] + (co[b][1] - co[a][1]) * t; sz += co[a][2] + (co[b][2] - co[a][2]) * t; m++; }
    vid[idx(i, j, k)] = V.length / 3; V.push(lo[0] + (i + sx / m) * cell, lo[1] + (j + sy / m) * cell, lo[2] + (k + sz / m) * cell);
  }
  const I = [];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = F[idx(i, j, k)] < 0;
    for (let ax = 0; ax < 3; ax++) { const b = F[idx(i + (ax === 0), j + (ax === 1), k + (ax === 2))] < 0; if (a === b) continue;
      // the 4 cells around this edge
      let q; if (ax === 0) q = [idx(i, j - 1, k - 1), idx(i, j, k - 1), idx(i, j, k), idx(i, j - 1, k)];
      else if (ax === 1) q = [idx(i - 1, j, k - 1), idx(i - 1, j, k), idx(i, j, k), idx(i, j, k - 1)];
      else q = [idx(i - 1, j - 1, k), idx(i, j - 1, k), idx(i, j, k), idx(i - 1, j, k)];
      const w = q.map(c => vid[c]); if (w.some(x => x < 0)) continue;
      if (a) I.push(w[0], w[1], w[2], w[0], w[2], w[3]); else I.push(w[0], w[2], w[1], w[0], w[3], w[2]); }
  }
  // relax onto the surface + smooth normals from the field gradient
  const nv = V.length / 3, N = new Float32Array(nv * 3), h = cell * 0.5;
  for (let v = 0; v < nv; v++) { let x = V[v * 3], y = V[v * 3 + 1], z = V[v * 3 + 2];
    for (let it = 0; it < 2; it++) { const d = field(x, y, z), gx = field(x + h, y, z) - field(x - h, y, z), gy = field(x, y + h, z) - field(x, y - h, z), gz = field(x, y, z + h) - field(x, y, z - h), gl = Math.hypot(gx, gy, gz) / (2 * h) || 1;
      x -= gx / (2 * h) / gl * d / gl; y -= gy / (2 * h) / gl * d / gl; z -= gz / (2 * h) / gl * d / gl;
      if (it === 1) { N[v * 3] = gx; N[v * 3 + 1] = gy; N[v * 3 + 2] = gz; } }
    V[v * 3] = x; V[v * 3 + 1] = y; V[v * 3 + 2] = z; const l = Math.hypot(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]) || 1; N[v * 3] /= l; N[v * 3 + 1] /= l; N[v * 3 + 2] /= l; }
  // skin weights: closeness of each primitive's surface, summed per bone, top 4
  const SI = new Uint16Array(nv * 4), SW = new Float32Array(nv * 4), bi = Object.fromEntries(bones.map((b, i) => [b, i]));
  for (let v = 0; v < nv; v++) { const x = V[v * 3], y = V[v * 3 + 1], z = V[v * 3 + 2]; const acc = new Map(); let dm = 1e9; const ds = [];
    for (const p of prims) { const d = p.d(x, y, z); ds.push(d); dm = Math.min(dm, d); }
    prims.forEach((p, i) => { const w = Math.exp(-(ds[i] - dm) / 0.012); if (w > 1e-3) acc.set(p.bone, (acc.get(p.bone) || 0) + w); });
    const top = [...acc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4); const s = top.reduce((a, b) => a + b[1], 0);
    top.forEach(([b, w], k) => { SI[v * 4 + k] = bi[b]; SW[v * 4 + k] = w / s; }); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nv * 2), 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.setIndex(I);
  return g;
}
