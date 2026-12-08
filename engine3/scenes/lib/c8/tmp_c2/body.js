// PLACEHOLDER until lib/ceo.js lands: verbatim copy of c2's lib/c2/body.js (branch c2, 64840b4), only import paths changed.
// Chunk 2 figure toolkit: skinned full bodies from implicit primitives (sdf.js), clothes painted by region in bind space,
// rigid close-up hands with finger curls. Used by kirito_kid.js (Kirito at 10) and c2/people.js (Mom, Dad, CEO, the two men).
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; const { THREE } = K;
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** bones from a joint table {name: [parent, [x,y,z] world bind position]} */
export function rig(J0) {
  const names = Object.keys(J0), bones = {}, list = [];
  for (const n of names) { const b = new THREE.Bone(); b.name = n; bones[n] = b; list.push(b); }
  for (const n of names) { const [par, p] = J0[n]; const pp = par ? J0[par][1] : [0, 0, 0]; bones[n].position.set(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]); if (par) bones[par].add(bones[n]); }
  const root = new THREE.Group(); const top = names.find(n => !J0[n][0]); root.add(bones[top]); root.updateMatrixWorld(true);
  const skel = new THREE.Skeleton(list);
  const skinned = (geo, mat, id) => { const m = new THREE.SkinnedMesh(geo, mat); m.frustumCulled = false; root.add(m); m.bind(skel, new THREE.Matrix4());
    if (id) m.onBeforeRender = (r, s, c, g, mm) => { mm.uniforms.uId.value = id; mm.uniformsNeedUpdate = true; }; else K.tagMesh(m); return m; };
  const set = (P = {}) => { for (const [k, v] of Object.entries(P)) if (bones[k]) bones[k].rotation.set(v[0] || 0, v[1] || 0, v[2] || 0); };
  return { root, bones, names, skel, skinned, set, J0 };
}

/** cel material whose colours come from a region function of the bind position (vB). pal: [[lit, shadow], ...] up to 8.
 *  region: GLSL body of `int region(vec3 b)` ; extra: GLSL run after (can modify lit/mid/shd using b and r) */
export function regionMat(pal, region, extra = '', opts = {}) {
  const L = pal.map(p => K.hex(p[0])), D = pal.map(p => K.hex(p[1]));
  while (L.length < 8) { L.push(K.hex('#ff00ff')); D.push(K.hex('#ff00ff')); }
  const m = K.toon(pal[0][0], pal[0][1], Object.assign({ edge: 0.42 }, opts, {
    uniforms: Object.assign({ uRL: { value: L }, uRD: { value: D }, uRim: { value: K.hex(opts.rim || '#ffd9b0') } }, opts.uniforms || {}),
    decl: `uniform vec3 uRL[8]; uniform vec3 uRD[8]; uniform vec3 uRim; int region(vec3 b){ ${region} } ` + (opts.decl || ''),
    surface: `{ vec3 b = vB; int r = region(b); lit = uRL[r]; shd = uRD[r]; mid = mix(lit, shd, 0.5); ${extra} }`,
    post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = 1.0 - max(dot(N, V), 0.0); if (fr > 0.8 && dot(N, uSunL) > 0.0) col = mix(col, uRim, 0.25); } ` + (opts.post || '') }));
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vB;').replace('vUv = uv;', 'vUv = uv; vB = position;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vB;');
  return m;
}

/** rigid hand for close-ups, built in a local frame: wrist at origin, fingers along -y, palm facing +z (towards the body front when the arm hangs),
 *  thumb on side `s` (+1 right hand: thumb to -x ... we mirror with s). opts: {sc, curl:[i,m,r,p], thumb, spread, nails} */
export function hand(mat, { s = 1, sc = 1, curl = [0.15, 0.15, 0.2, 0.25], thumb = 0.2, spread = 0.08, fat = 1 } = {}) {
  const P = [], C = (a, b, r0, r1, k = 0.004) => P.push(S.cone(a, b, r0 * sc * fat, r1 * sc * fat, 'x', k * sc)), E = (c, r, k = 0.01, rot) => P.push(S.ellipsoid(c, r.map(v => v * sc), 'x', k * sc, rot));
  const V = (x, y, z) => [x * sc, y * sc, z * sc];
  C(V(0, 0.02, 0), V(0, -0.03, 0), 0.026, 0.03, 0.012);                                     // wrist
  E(V(0, -0.055, 0.0), [0.042, 0.048, 0.017], 0.014);                                       // palm
  const F = [[0.028, 1.0], [0.009, 1.08], [-0.01, 1.02], [-0.027, 0.84]], seg = [0.042, 0.026, 0.021];
  F.forEach(([x, l], i) => { const a0 = -(spread * (i - 1.3)) * 0.6; let p = V(-s * x, -0.098, 0), ang = 0; const dirX = Math.sin(a0) * -s;
    for (let k = 0; k < 3; k++) { ang += curl[i] * [1.0, 1.25, 0.8][k]; const L = seg[k] * l * sc; const d = [dirX * L, -Math.cos(ang) * L, Math.sin(ang) * L];
      const q = add(p, d); C(p, q, [0.0095, 0.0088, 0.0078][k], [0.0088, 0.0078, 0.0068][k]); p = q; } });
  // thumb from the heel of the palm, towards +z and side
  let p = V(-s * 0.032, -0.03, 0.01), ang = 0; for (let k = 0; k < 3; k++) { ang += thumb * 0.6; const L = [0.032, 0.026, 0.022][k] * sc;
    const d = [-s * Math.cos(0.9 + ang) * L * 0.75, -L * 0.62, Math.sin(0.5 + ang) * L * 0.7]; const q = add(p, d); C(p, q, [0.0135, 0.0115, 0.01][k], [0.0115, 0.01, 0.0085][k], 0.006); p = q; }
  E(V(-s * 0.022, -0.045, 0.012), [0.017, 0.028, 0.014], 0.012);                          // thenar
  const g = S.build(P, ['x'], { cell: 0.0024 * sc, pad: 0.01 }); for (const k of ['skinIndex', 'skinWeight']) g.deleteAttribute(k);
  const m = K.tagMesh(new THREE.Mesh(g, mat)); return m;
}

/** mouth-open envelope lookup: env at 30 fps, t in frames from the line start */
export const lipAt = (env, f) => (f < 0 || !env || f >= env.length) ? 0 : env[Math.floor(f)];
