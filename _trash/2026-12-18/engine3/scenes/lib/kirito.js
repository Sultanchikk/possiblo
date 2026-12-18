// Kirito v2: one continuous skinned body (implicit muscles -> surface nets), separate fine hands/feet with finger bones,
// glossy ball head with the face decal. Design: possiblo_engine/kit/kirito_drawn.html + work/t2/heroes.jpg; rendering matched to the reference
// (matte two-tone skin, one soft highlight, thick outer line).  Units: metres, u = head diameter.
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; import { drawFace } from '/scenes/lib/kirito_face.js'; const { THREE } = K;
export { drawFace };
const COL = { skin: '#352b40', skinS: '#15111a', skinM: '#231c2b', gloss: '#7d6b98', rim: '#4d3f63', shorts: '#3d3329', shortsS: '#1f1a15', belt: '#6a2fb0', beltS: '#3e1a6a', buckle: '#d9c38a' };
const NSEG = 160;
function skinMat() {
  const m = K.toon(COL.skin, COL.skinS, { edge: 0.4,
    uniforms: { uGloss: { value: K.hex(COL.gloss) }, uRim: { value: K.hex(COL.rim) }, uLine: { value: K.hex('#7a6a96') }, uLineD: { value: K.hex('#070509') },
      uSA: { value: Array.from({ length: NSEG }, () => new THREE.Vector3()) }, uSB: { value: Array.from({ length: NSEG }, () => new THREE.Vector3()) },
      uSW: { value: Array.from({ length: NSEG }, () => new THREE.Vector3()) }, uNSeg: { value: 0 }, uVein: { value: 0 }, uLineA: { value: 1 } },
    decl: `uniform vec3 uGloss, uRim, uLine, uLineD; uniform vec3 uSA[${NSEG}]; uniform vec3 uSB[${NSEG}]; uniform vec3 uSW[${NSEG}]; uniform int uNSeg; uniform float uVein, uLineA;`,
    post: `{ vec3 V = normalize(cameraPosition - vWPos); float ndl = dot(N, uSunL);
      col *= mix(0.8, 1.12, smoothstep(-0.2, 0.95, ndl));                                    // soft form shading inside the cel tones
      vec3 H = normalize(uSunL + V); float sp = pow(max(dot(N, H), 0.0), 60.0); float fr = 1.0 - max(dot(N, V), 0.0);
      if (sp > 0.85) col = mix(col, uGloss, 0.35); if (fr > 0.8 && ndl > -0.1) col = mix(col, uRim, 0.45);
      // anatomy lines (bind space, so they ride with the skin). x,y = width at a,b ; z = kind (0 muscle, 1 vein, 2 dark crease)
      float lw = 0.0, kind = 0.0;
      for (int i = 0; i < ${NSEG}; i++) { if (i >= uNSeg) break; vec3 pa = vBind - uSA[i], ba = uSB[i] - uSA[i]; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        float w = mix(uSW[i].x, uSW[i].y, h) * (uSW[i].z == 1.0 ? uVein : 1.0); float d = length(pa - ba * h);
        if (w > 0.0 && d < w) { float c = 1.0 - d / w; if (c > lw) { lw = c; kind = uSW[i].z; } } }
      float la = smoothstep(0.0, 0.45, lw) * uLineA;
      vec3 lc = kind == 2.0 ? uLineD : (ndl > 0.0 ? uLine : mix(uLine, col, 0.45));
      col = mix(col, lc, la * (kind == 2.0 ? 0.9 : 0.75)); }` });
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vBind;').replace('vUv = uv;', 'vUv = uv; vBind = position;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vBind;'); return m;
}
function headMat(faceTex) {
  const m = K.toon('#2a2232', '#0b090e', { mid: '#17131c', edge: 0.35, uniforms: { uGloss: { value: K.hex('#ffffff') }, uRim: { value: K.hex('#ffd6a0') }, uFace: { value: faceTex }, uCamL: { value: new THREE.Vector3(0, 0, 1) } },
    decl: 'uniform vec3 uGloss, uRim, uCamL; uniform sampler2D uFace;',
    post: `{ vec3 V = normalize(cameraPosition - vWPos); vec3 H = normalize(uSunL + V); float sp = pow(max(dot(N, H), 0.0), 60.0); float fr = 1.0 - max(dot(N, V), 0.0);
      if (sp > 0.6) col = mix(col, uGloss, 0.75); if (fr > 0.8 && dot(N, uSunL) > 0.0) col = mix(col, uRim, 0.5);
      vec3 o = normalize(vOPos); vec3 fw = normalize(mix(vec3(0.0, 0.0, 1.0), uCamL, 0.38)); vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw)); vec3 up2 = cross(fw, rt);
      if (dot(o, fw) > 0.05) { vec4 fc = texture(uFace, vec2(dot(o, rt), dot(o, up2)) * 0.5 + 0.5); col = mix(col, fc.rgb, fc.a); } }` });
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vOPos;').replace('vUv = uv;', 'vUv = uv; vOPos = position;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vOPos;'); return m;
}
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s], lerp3 = (a, b, t) => add(a, mul(add(b, mul(a, -1)), t));
// ---------- skeleton (bind = relaxed A-pose, world positions)
function skeleton(u) {
  const J = { hips: [null, [0, 2.12 * u, 0]], spine: ['hips', [0, 2.4 * u, 0]], chest: ['spine', [0, 2.9 * u, 0]], neck: ['chest', [0, 3.42 * u, -0.02 * u]], head: ['neck', [0, 3.62 * u, 0]] };
  const A = 0.22;                                                    // arm spread
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    const sh = [s * 0.7 * u, 3.28 * u, -0.03 * u], el = add(sh, [s * Math.sin(A) * 0.78 * u, -Math.cos(A) * 0.78 * u, -0.02 * u]), wr = add(el, [s * Math.sin(A * 0.7) * 0.7 * u, -Math.cos(A * 0.7) * 0.7 * u, 0.04 * u]);
    J['sh' + L] = ['chest', sh]; J['el' + L] = ['sh' + L, el]; J['wr' + L] = ['el' + L, wr];
    const hp = [s * 0.27 * u, 2.0 * u, 0], kn = [s * 0.3 * u, 1.05 * u, 0.02 * u], an = [s * 0.31 * u, 0.2 * u, -0.03 * u];
    J['hip' + L] = ['hips', hp]; J['kn' + L] = ['hip' + L, kn]; J['an' + L] = ['kn' + L, an]; J['toe' + L] = ['an' + L, add(an, [s * 0.02 * u, -0.13 * u, 0.36 * u])]; }
  return J;
}
// ---------- body primitives (bone per primitive)
function bodyPrims(J, u) {
  const P = [], E = (c, r, b, k, rot) => P.push(S.ellipsoid(c, r.map(x => x * u), b, (k ?? 0.05) * u, rot)), C = (a, b, r0, r1, bone, k) => P.push(S.cone(a, b, r0 * u, r1 * u, bone, (k ?? 0.08) * u));
  const w = n => J[n][1], U = (x, y, z) => [x * u, y * u, z * u];
  E(U(0, 2.12, -0.01), [0.47, 0.3, 0.31], 'hips', 0.12);                 // pelvis
  E(U(0, 2.42, 0), [0.37, 0.3, 0.25], 'spine', 0.15);                    // waist (narrow -> V shape)
  E(U(0, 2.94, -0.03), [0.58, 0.44, 0.32], 'chest', 0.2);               // ribcage
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    E(U(s * 0.23, 3.04, 0.15), [0.28, 0.17, 0.11], 'chest', 0.09, [0, s * 0.3, s * 0.12]);      // pec (small blend = visible lower edge)
    E(U(s * 0.36, 2.82, -0.07), [0.16, 0.32, 0.19], 'chest', 0.2);                               // lat
    E(U(s * 0.36, 3.22, -0.05), [0.36, 0.13, 0.19], 'chest', 0.2, [0, 0, s * -0.32]);           // trap
    for (let k = 0; k < 3; k++) E(U(s * 0.105, 2.72 - k * 0.165, 0.2), [0.095, 0.07, 0.045], 'spine', 0.04);   // abs
    E(U(s * 0.2, 1.98, -0.16), [0.23, 0.22, 0.19], 'hips', 0.1);                              // glute
    // arm
    const sh = w('sh' + L), el = w('el' + L), wr = w('wr' + L);
    E(add(sh, U(s * 0.07, -0.24, 0)), [0.2, 0.32, 0.22], 'sh' + L, 0.16, [0, 0, s * 0.3]);                      // deltoid
    C(add(sh, U(0, -0.06, 0)), el, 0.18, 0.15, 'sh' + L, 0.12);
    E(add(lerp3(sh, el, 0.5), U(0, 0, 0.06)), [0.13, 0.22, 0.12], 'sh' + L, 0.06, [0, 0, s * 0.2]);    // biceps
    E(add(lerp3(sh, el, 0.45), U(0, 0, -0.07)), [0.13, 0.26, 0.12], 'sh' + L, 0.07, [0, 0, s * 0.2]);  // triceps
    C(el, wr, 0.155, 0.11, 'el' + L);
    E(add(lerp3(el, wr, 0.28), U(s * 0.02, 0, 0.01)), [0.15, 0.24, 0.13], 'el' + L, 0.07, [0, 0, s * 0.15]);   // forearm muscle
    // leg
    const hp = w('hip' + L), kn = w('kn' + L), an = w('an' + L);
    C(hp, kn, 0.27, 0.17, 'hip' + L, 0.1);
    E(add(lerp3(hp, kn, 0.45), U(0, 0, 0.07)), [0.17, 0.36, 0.15], 'hip' + L, 0.06);            // quads
    E(add(kn, U(0, 0, 0.02)), [0.13, 0.13, 0.13], 'kn' + L, 0.05);                              // knee
    C(kn, an, 0.155, 0.085, 'kn' + L);
    E(add(lerp3(kn, an, 0.3), U(0, 0, -0.06)), [0.145, 0.27, 0.14], 'kn' + L, 0.07);             // calf
  }
  C(U(0, 3.25, -0.02), U(0, 3.8, 0), 0.22, 0.19, 'neck', 0.14);
  return P;
}
// ---------- hand (fine): palm + 4 fingers x 3 bones + thumb x 3. Built in a local frame then placed at the wrist.
const FING = [['idx', 0.032, 1.0], ['mid', 0.011, 1.08], ['rng', -0.011, 1.0], ['pnk', -0.031, 0.82]];
function handBones(J, s, L, u) {
  // local frame: fingers along the forearm direction (down), z = towards the thumb (front), x = back of hand (outward)
  const el = J['el' + L][1], wr = J['wr' + L][1]; const dn = mul(add(wr, mul(el, -1)), 1 / Math.hypot(...add(wr, mul(el, -1))));
  const fw = [0, 0, 1], out = [dn[1] * fw[2] - dn[2] * fw[1], dn[2] * fw[0] - dn[0] * fw[2], dn[0] * fw[1] - dn[1] * fw[0]].map(x => x * -s);
  const sc = 1.6, P = (x, y, z) => add(wr, add(add(mul(out, x * sc), mul(dn, -y * sc)), mul(fw, z * sc)));  // y negative = along fingers
  const B = {}; B['hand' + L] = ['wr' + L, P(0, -0.04, 0)];
  for (const [n, z, l] of FING) { const seg = [0.044, 0.028, 0.022].map(v => v * l); let y = -0.1, par = 'hand' + L;
    for (let k = 0; k < 3; k++) { const nm = n + k + L; B[nm] = [par, P(0, y, z)]; par = nm; y -= seg[k]; } B[n + 'T' + L] = [par, P(0, y, z)]; }
  let tp = 'hand' + L, tq = [-0.004, -0.045, 0.036]; const td = [0.1, -0.8, 0.55].map(x => x / Math.hypot(0.1, 0.8, 0.55));
  for (let k = 0; k < 3; k++) { const nm = 'th' + k + L; B[nm] = [tp, P(...tq)]; tp = nm; tq = add(tq, mul(td, [0.034, 0.027, 0.022][k])); } B['thT' + L] = [tp, P(...tq)];
  return { B, P, sc };
}
function handPrims(B, P, sc, L) {
  const pr = [], w = n => B[n][1];
  pr.push(S.ellipsoid(P(0, -0.06, 0), [0.019 * sc, 0.048 * sc, 0.044 * sc], 'hand' + L, 0.012));
  pr.push(S.cone(B['wr' + L] ? B['wr' + L][1] : P(0, 0.02, 0), P(0, -0.03, 0), 0.03 * sc, 0.032 * sc, 'hand' + L, 0.015));
  for (const [n] of FING) for (let k = 0; k < 3; k++) { const a = w(n + k + L), b = w((k < 2 ? n + (k + 1) : n + 'T') + L), r = [0.0105, 0.0095, 0.0088][k] * sc;
    pr.push(S.cone(a, b, r, r * 0.95, n + k + L, 0.004)); }
  pr.push(S.ellipsoid(P(-0.004, -0.03, 0.03), [0.016 * sc, 0.03 * sc, 0.02 * sc], 'th0' + L, 0.01));       // thenar
  for (let k = 0; k < 3; k++) { const a = w('th' + k + L), b = w((k < 2 ? 'th' + (k + 1) : 'thT') + L), r = [0.014, 0.012, 0.011][k] * sc; pr.push(S.cone(a, b, r, r * 0.95, 'th' + k + L, 0.006)); }
  return pr;
}
function footPrims(J, s, L, u) {
  const an = J['an' + L][1], toe = J['toe' + L][1], sc = 1.15, F = (x, y, z) => add(an, [x * sc * s, y * sc, z * sc]); const pr = [];
  pr.push(S.cone(F(0, 0.08, -0.01), F(0, -0.03, -0.02), 0.034 * sc, 0.038 * sc, 'an' + L, 0.02));
  pr.push(S.ellipsoid(F(0, -0.045, -0.03), [0.034 * sc, 0.032 * sc, 0.04 * sc], 'an' + L, 0.02));            // heel
  pr.push(S.ellipsoid(F(0.004, -0.05, 0.055), [0.044 * sc, 0.025 * sc, 0.08 * sc], 'an' + L, 0.025));        // arch
  pr.push(S.ellipsoid([an[0] - s * 0.008, toe[1] + 0.006, toe[2] - 0.02], [0.05 * sc, 0.022 * sc, 0.03 * sc], 'an' + L, 0.02));   // ball of the foot (wide)
  // toes: separate digits that splay a little and drop to the ground; big toe on the inside
  FOOT_TOES.forEach(([x, r, l, dz], i) => { const a = [toe[0] - s * x * sc, toe[1] + 0.004, toe[2] - 0.006 + dz], b = add(a, [-s * (i - 1.5) * 0.002, -0.006, l * sc]);
    pr.push(S.cone(a, b, r * sc, r * sc * 0.92, 'toe' + L, 0.003)); });
  return pr;
}
const FOOT_TOES = [[0.032, 0.0125, 0.032, 0.0], [0.008, 0.0085, 0.028, -0.002], [-0.011, 0.008, 0.025, -0.006], [-0.028, 0.0075, 0.021, -0.011], [-0.043, 0.007, 0.017, -0.017]];
function footLines(J, s, L, F) {
  const toe = J['toe' + L][1], an = J['an' + L][1], segs = [], sc = 1.15;
  const curve = (pts, wid, kind = 0) => { const P = pts.map(p => S.project(F, p)); for (let i = 0; i < P.length - 1; i++) segs.push([P[i], P[i + 1], [wid, wid, kind]]); };
  FOOT_TOES.forEach(([x, r, l, dz], i) => { const tip = [toe[0] - s * x * sc - s * (i - 1.5) * 0.002, toe[1] + 0.004 + r * sc, toe[2] - 0.006 + dz + l * sc * 0.8];   // toenail arc
    curve([[tip[0] - r * 0.55, tip[1], tip[2] - r * 0.9], [tip[0], tip[1] + 0.0005, tip[2] - r * 1.0], [tip[0] + r * 0.55, tip[1], tip[2] - r * 0.9]], 0.0011, 2);
    if (i < 4) { const k0 = [toe[0] - s * x * sc, toe[1] + 0.012, toe[2] - 0.004 + dz]; curve([[k0[0] - 0.006, k0[1], k0[2]], [k0[0], k0[1] + 0.002, k0[2] + 0.002], [k0[0] + 0.006, k0[1], k0[2]]], 0.0013, 2); } });   // knuckle crease
  for (const dx of [0.012, -0.008, -0.025]) curve([[an[0] - s * dx * 0.5, an[1] - 0.005, an[2] + 0.04], [an[0] - s * dx, an[1] - 0.025, an[2] + 0.1], [toe[0] - s * dx * 1.3, toe[1] + 0.02, toe[2] - 0.03]], 0.0018);   // tendons
  curve([[an[0] + s * 0.035, an[1] + 0.005, an[2] - 0.012], [an[0] + s * 0.043, an[1] - 0.01, an[2]], [an[0] + s * 0.035, an[1] - 0.022, an[2] + 0.012]], 0.0022);   // ankle bone
  return segs;
}
function anatomyLines(J, u, F, FH) {
  const segs = [], U = (x, y, z) => [x * u, y * u, z * u], w = n => J[n][1];
  // curve: points (bind metres, near the surface) -> projected, tapered segments. wid in metres, kind 0/1/2
  const curve = (pts, wid, kind = 0, f = F) => { const P = pts.map(p => S.project(f, p)); const n = P.length - 1;
    for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, tw = t => wid * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, Math.max(0, t * 0.9 + 0.05))));
      segs.push([P[i], P[i + 1], [tw(t0), tw(t1), kind]]); } };
  curve([U(0, 3.0, 0.4), U(0, 2.85, 0.35), U(0, 2.65, 0.32), U(0, 2.42, 0.3), U(0, 2.3, 0.3)], 0.005);                 // linea alba
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    curve([U(s * 0.04, 2.93, 0.35), U(s * 0.17, 2.87, 0.33), U(s * 0.32, 2.88, 0.3), U(s * 0.45, 2.98, 0.25), U(s * 0.52, 3.1, 0.2)], 0.006);   // pec lower edge
    curve([U(s * 0.07, 3.3, 0.25), U(s * 0.25, 3.31, 0.25), U(s * 0.46, 3.3, 0.2)], 0.0045);                          // collarbone
    for (const y of [2.8, 2.64]) curve([U(s * 0.03, y, 0.3), U(s * 0.11, y - 0.012, 0.3), U(s * 0.18, y + 0.01, 0.28)], 0.004);   // abs rows
    curve([U(s * 0.2, 2.95, 0.28), U(s * 0.2, 2.6, 0.27), U(s * 0.22, 2.35, 0.24)], 0.004);                             // abs outer edge
    for (let k = 0; k < 3; k++) curve([U(s * 0.45, 2.88 - k * 0.11, 0.18), U(s * 0.52, 2.84 - k * 0.11, 0.08)], 0.004); // serratus
    const sh = w('sh' + L), el = w('el' + L), wr = w('wr' + L), lp = (a, b, t, o) => add(lerp3(a, b, t), o);
    curve([lp(sh, el, -0.15, U(0, 0, 0.22)), lp(sh, el, 0.15, U(-s * 0.05, 0, 0.2)), lp(sh, el, 0.38, U(-s * 0.03, 0, 0.17))], 0.005);   // deltoid front edge
    curve([lp(sh, el, 0.45, U(s * 0.06, 0, 0.16)), lp(sh, el, 0.75, U(s * 0.05, 0, 0.14)), lp(sh, el, 0.95, U(0, 0, 0.12))], 0.004);       // biceps/triceps split
    // forearm veins (shown when the arm is tense: uVein)
    curve([lp(el, wr, 0.05, U(0, 0, 0.12)), lp(el, wr, 0.3, U(-s * 0.04, 0, 0.13)), lp(el, wr, 0.55, U(-s * 0.01, 0, 0.12)), lp(el, wr, 0.8, U(-s * 0.05, 0, 0.1)), lp(el, wr, 0.98, U(-s * 0.03, 0, 0.09))], 0.0075, 1);
    curve([lp(el, wr, 0.35, U(-s * 0.04, 0, 0.13)), lp(el, wr, 0.5, U(s * 0.04, 0, 0.12)), lp(el, wr, 0.75, U(s * 0.06, 0, 0.1))], 0.006, 1);
    curve([lp(el, wr, 0.2, U(s * 0.07, 0, 0.11)), lp(el, wr, 0.45, U(s * 0.09, 0, 0.08)), lp(el, wr, 0.7, U(s * 0.04, 0, 0.1))], 0.005, 1);
    curve([lp(el, wr, 0.15, U(s * 0.12, 0, 0.0)), lp(el, wr, 0.5, U(s * 0.1, 0, 0.0))], 0.0045);                        // forearm muscle split (outer)
    const hp = w('hip' + L), kn = w('kn' + L), an = w('an' + L);
    curve([add(kn, U(-0.1, 0.06, 0.12)), add(kn, U(0, -0.05, 0.15)), add(kn, U(0.1, 0.06, 0.12))], 0.005);             // knee cap
    curve([lp(kn, an, 0.15, U(s * 0.1, 0, -0.08)), lp(kn, an, 0.45, U(s * 0.05, 0, -0.12))], 0.0045);                   // calf split
    curve([lp(kn, an, 0.1, U(-s * 0.03, 0, 0.12)), lp(kn, an, 0.7, U(-s * 0.02, 0, 0.09))], 0.004);                     // shin edge
  }
  return segs;
}
/** build Kirito. returns {root, J (bones by name), set(pose), face(E), ground(), curl(L, amount)} */
export function kirito(scene, { D = 0.42 } = {}) {
  const u = D; const J0 = skeleton(u); const HB = {};
  for (const [s, L] of [[-1, 'L'], [1, 'R']]) { const h = handBones(J0, s, L, u); Object.assign(J0, h.B); HB[L] = h; }
  const names = Object.keys(J0); const bones = {}, list = [];
  for (const n of names) { const b = new THREE.Bone(); b.name = n; bones[n] = b; list.push(b); }
  for (const n of names) { const [par, p] = J0[n]; const pp = par ? J0[par][1] : [0, 0, 0]; bones[n].position.set(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]); if (par) bones[par].add(bones[n]); }
  const root = new THREE.Group(); scene.add(root); root.add(bones.hips); root.updateMatrixWorld(true);
  const skel = new THREE.Skeleton(list);
  const skin = skinMat(), shortsM = K.toon(COL.shorts, COL.shortsS, { mid: '#2b241e', edge: 0.4 }), beltM = K.toon(COL.belt, COL.beltS), buckleM = K.toon(COL.buckle, '#7d6a3a');
  const _x = 0; const SKIN_ID = 900 + Math.floor(Math.random() * 50), meshes = [];
  const skinned = (geo, mat, id) => { const m = new THREE.SkinnedMesh(geo, mat); m.frustumCulled = false; root.add(m); m.bind(skel, new THREE.Matrix4());
    if (id) m.onBeforeRender = (r, s, c, g, mm) => { mm.uniforms.uId.value = id; mm.uniformsNeedUpdate = true; }; else K.tagMesh(m); meshes.push(m); return m; };
  const BP = bodyPrims(J0, u);
  const segs = anatomyLines(J0, u, S.field(BP)); for (const [s, L] of [[-1, 'L'], [1, 'R']]) segs.push(...footLines(J0, s, L, S.field(footPrims(J0, s, L, u)))); skin.uniforms.uNSeg.value = Math.min(NSEG, segs.length);
  segs.slice(0, NSEG).forEach(([a, b, wv], i) => { skin.uniforms.uSA.value[i].set(...a); skin.uniforms.uSB.value[i].set(...b); skin.uniforms.uSW.value[i].set(...wv); });
  skinned(S.build(BP, names, { cell: 0.011 }), skin, SKIN_ID);
  for (const [s, L] of [[-1, 'L'], [1, 'R']]) { skinned(S.build(handPrims(J0, HB[L].P, HB[L].sc, L), names, { cell: 0.0028, pad: 0.01 }), skin, SKIN_ID);
    skinned(S.build(footPrims(J0, s, L, u), names, { cell: 0.0028, pad: 0.01 }), skin, SKIN_ID); }
  // shorts = offset shell of pelvis + thighs, clipped between the belt and the hem; belt = thinner band of the same shell
  const lower = BP.filter(p => ['hips', 'hipL', 'hipR', 'spine'].includes(p.bone));
  const yBelt = 2.36 * u, yHem = 1.36 * u;
  skinned(S.build(lower, names, { cell: 0.01, offset: 0.022, clip: (x, y, z) => Math.max(y - yBelt, yHem - y) }), shortsM);
  skinned(S.build(lower.filter(p => p.bone !== 'hipL' && p.bone !== 'hipR'), names, { cell: 0.005, offset: 0.032, clip: (x, y, z) => Math.max(y - yBelt - 0.012, yBelt - 0.055 - y) }), beltM);
  const bk = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 8, 20), buckleM); bk.position.set(0, yBelt - 0.022 - J0.hips[1][1], 0.282 * u + 0.03); bones.hips.add(bk); K.tagMesh(bk); meshes.push(bk);
  // head
  const fc = document.createElement('canvas'); fc.width = fc.height = 1024; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; drawFace(fc); ft.needsUpdate = true;
  const hm = new THREE.Mesh(new THREE.SphereGeometry(0.5 * u, 64, 40), headMat(ft)); hm.position.set(0, 0.47 * u, 0.04 * u); bones.head.add(hm); K.tagMesh(hm); meshes.push(hm);
  { const tag = hm.onBeforeRender, v = new THREE.Vector3(); hm.onBeforeRender = (r, sc, cam, g, mm) => { tag(r, sc, cam, g, mm); v.copy(cam.position); hm.worldToLocal(v); v.normalize(); if (v.z < 0) v.z = 0; mm.uniforms.uCamL.value.copy(v.lengthSq() > 0 ? v.normalize() : v.set(0, 0, 1)); }; }
  const set = (P = {}) => { for (const [k, v] of Object.entries(P)) if (bones[k]) bones[k].rotation.set(v[0] || 0, v[1] || 0, v[2] || 0); if (P.y !== undefined) bones.hips.position.y = P.y; };
  // fingers hang along the forearm with the palm facing the body: curling = rotation about z towards the palm
  const curl = (L, a = 1, thumb = a) => { const s = L === 'L' ? -1 : 1; for (const [n] of FING) for (let k = 0; k < 3; k++) bones[n + k + L].rotation.set(0, 0, -s * a * [1.5, 1.45, 0.55][k]);
    bones['th0' + L].rotation.set(thumb * 0.35, 0, -s * thumb * 0.95); bones['th1' + L].rotation.set(thumb * 0.25, 0, -s * thumb * 0.3); bones['th2' + L].rotation.set(thumb * 0.2, 0, -s * thumb * 0.2); };
  const face = E => { drawFace(fc, E); ft.needsUpdate = true; };
  const ground = (gy = 0) => { root.updateMatrixWorld(true); let lo = 1e9; for (const n of ['anL', 'anR', 'toeL', 'toeR']) { const p = new THREE.Vector3(); bones[n].getWorldPosition(p); lo = Math.min(lo, p.y - (n.startsWith('toe') ? 0.012 : 0.085)); }
    root.position.y += gy - lo; root.updateMatrixWorld(true); };
  return { root, J: bones, set, curl, face, ground, meshes, D, skin, vein: v => skin.uniforms.uVein.value = v };
}
export const POSES = {
  stand: { shL: [0, 0, 0], shR: [0, 0, 0], elL: [0.12, 0, 0], elR: [0.12, 0, 0] },
  crouch: { spine: [0.45, 0, 0], chest: [0.15, 0, 0], neck: [-0.35, 0, 0], head: [-0.25, 0, 0],
    shL: [-0.5, 0, -0.1], shR: [-0.5, 0, 0.1], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0],
    hipL: [-1.7, 0, -0.18], hipR: [-1.5, 0, 0.18], knL: [2.25, 0, 0], knR: [2.05, 0, 0], anL: [-0.55, 0, 0], anR: [-0.55, 0, 0], toeL: [0.5, 0, 0], toeR: [0.5, 0, 0] },
};
