// The deep tribe (owner: c3; used by c3, c4, c5, c7). Small, wide-chested people who have lived in the trench caves for centuries.
// Full-body skinned figures built like Kirito (implicit muscles -> surface nets, one skeleton), with the human.js style of head
// (implicit head + painted face decal + hair shell) adapted for dark skin, kinder faces and age.
//   const P = person(scene, 'nalu')   // 'nalu' | 'toa' | 'mother' | 'kai' | 'pipi' | 'oldwoman' | 'crowdM' | 'crowdF' | 'crowdKid'
//   P.set(POSES.sit); P.curl('R', 0.8); P.face({open, smile, brow, look:[x,y], blink, tense, cry}); P.ground();
//   P.J = bones by name (hips spine chest neck head shL/R elL/R wrL/R hipL/R knL/R anL/R toeL/R + finger bones idx0L ... thT R)
// Units: metres. Y up, the figure faces +Z.
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; const { THREE } = K;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s], lerp3 = (a, b, t) => add(a, mul(add(b, mul(a, -1)), t));

// ---------- cast. h = body scale (1 = 1.55 m adult), hs = head scale, w = width (chest), m = muscle, hand = hand scale
export const CAST = {
  nalu: { h: 1.0, hs: 1.02, w: 1.12, m: 1.0, hand: 1.15, age: 2, skin: '#6b4632', skinS: '#33201c', skinM: '#4d3126', hair: '#c9c3bb', hairS: '#77716e', hairStyle: 'tied',
          beard: 'full', beardCol: '#d6d0c8', beardS: '#8b847f', iris: '#3a2618', brow: 0.03, browCol: '#e2ddd6', wrap: 'loin', knife: true, missing: 'rngL', scars: true, ropes: true,
          necklace: 'teeth', cloth: '#5a4636', clothS: '#2b2019' },
  toa: { h: 0.8, hs: 0.9, w: 1.0, m: 0.35, hand: 0.82, age: 0, kid: true, skin: '#3f2a22', skinS: '#1d1212', skinM: '#2d1d18', hair: '#16100e', hairS: '#050303', hairStyle: 'curls',
         iris: '#2a1a10', brow: 0.022, browCol: '#1a100c', wrap: 'loin', gap: true, necklace: 'shell', cloth: '#6b5a44', clothS: '#33291d' },
  mother: { h: 0.96, hs: 0.98, w: 0.98, m: 0.3, hand: 0.95, age: 1, female: true, skin: '#4a3126', skinS: '#221513', skinM: '#36231c', hair: '#1c1412', hairS: '#080505', hairStyle: 'long',
            iris: '#2c1c12', brow: 0.02, browCol: '#1c120e', wrap: 'dress', necklace: 'shell', cloth: '#7a6450', clothS: '#3a2e23' },
  kai: { h: 1.02, hs: 1.0, w: 1.15, m: 0.85, hand: 1.08, age: 1, skin: '#553829', skinS: '#281917', skinM: '#3e281f', hair: '#1a1210', hairS: '#070404', hairStyle: 'crop',
         beard: 'short', beardCol: '#2a1d18', beardS: '#120c0a', iris: '#2e1e14', brow: 0.028, browCol: '#1a100c', wrap: 'loin', necklace: 'teeth', cloth: '#4e3d2f', clothS: '#251c15' },
  pipi: { h: 0.62, hs: 0.86, w: 1.0, m: 0.2, hand: 0.7, age: 0, kid: true, skin: '#4b3226', skinS: '#221514', skinM: '#36241c', hair: '#18110f', hairS: '#060403', hairStyle: 'curls',
          iris: '#2c1c12', brow: 0.02, browCol: '#1a100c', wrap: 'loin', cloth: '#6b5a44', clothS: '#33291d' },
  oldwoman: { h: 0.9, hs: 0.98, w: 0.95, m: 0.2, hand: 0.9, age: 2, female: true, skin: '#5e3f2e', skinS: '#2d1d19', skinM: '#432c22', hair: '#e4e0da', hairS: '#8e8a86', hairStyle: 'bun',
              iris: '#3a2a1e', brow: 0.02, browCol: '#d6d1ca', wrap: 'dress', necklace: 'shell', cloth: '#5c5246', clothS: '#2c261f' },
  crowdM: { h: 0.98, hs: 1.0, w: 1.1, m: 0.6, hand: 1.0, age: 1, skin: '#5a3b2b', skinS: '#2a1a17', skinM: '#402a20', hair: '#17100e', hairS: '#060403', hairStyle: 'crop',
            iris: '#2c1c12', brow: 0.026, browCol: '#17100c', wrap: 'loin', cloth: '#4e3d2f', clothS: '#251c15', lod: true },
  crowdF: { h: 0.94, hs: 0.98, w: 0.98, m: 0.3, hand: 0.95, age: 1, female: true, skin: '#4d3428', skinS: '#241614', skinM: '#38251d', hair: '#1a1210', hairS: '#070404', hairStyle: 'long',
            iris: '#2c1c12', brow: 0.02, browCol: '#17100c', wrap: 'dress', cloth: '#6e5b47', clothS: '#352b20', lod: true },
  crowdKid: { h: 0.72, hs: 0.88, w: 1.0, m: 0.25, hand: 0.78, age: 0, kid: true, skin: '#46302a', skinS: '#201414', skinM: '#332220', hair: '#16100e', hairS: '#050303', hairStyle: 'curls',
              iris: '#2a1a10', brow: 0.02, browCol: '#1a100c', wrap: 'loin', cloth: '#6b5a44', clothS: '#33291d', lod: true },
  // generic adult fighter (c5 thirty, c6 four under the net): heavier build, war paint, spear. Vary with opts: {weapon: 'club'|null, paint: false, lod: true, skin, hairStyle}
  warrior: { h: 1.0, hs: 0.98, w: 1.2, m: 0.95, hand: 1.08, age: 1, skin: '#55382a', skinS: '#281917', skinM: '#3e281f', hair: '#17100e', hairS: '#060403', hairStyle: 'crop',
             iris: '#2c1c12', brow: 0.03, browCol: '#17100c', wrap: 'loin', knife: true, necklace: 'teeth', scars: true, ropes: true, cloth: '#4a3a2c', clothS: '#231a13',
             paint: '#d9d2c4', weapon: 'spear' },
};

// ---------- skeleton (bind = relaxed A-pose). A short, wide-chested build: long torso, short strong legs.
function skeleton(c) {
  const h = c.h, w = c.w, kid = c.kid ? 1 : 0, V = (x, y, z) => [x * h, y * h, z * h];
  const legK = 1.0, LG = kid ? 0.8 : 0.8, dy = 0.86 * (1 - LG);                         // short strong legs (kids a bit shorter still); the body above drops by dy
  const J = { hips: [null, V(0, 0.86 - dy, 0)], spine: ['hips', V(0, 0.99 - dy, 0)], chest: ['spine', V(0, 1.16 - dy, 0)], neck: ['chest', V(0, 1.34 - dy, -0.01)], head: ['neck', V(0, 1.42 - dy, 0.005)] };
  const A = 0.2;
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    const sh = V(s * 0.19 * w, 1.3 - dy, -0.01), el = add(sh, V(s * Math.sin(A) * 0.255, -Math.cos(A) * 0.255, -0.005)), wr = add(el, V(s * Math.sin(A * 0.7) * 0.225, -Math.cos(A * 0.7) * 0.225, 0.012));
    J['sh' + L] = ['chest', sh]; J['el' + L] = ['sh' + L, el]; J['wr' + L] = ['el' + L, wr];
    const hp = V(s * 0.09 * w, 0.82 - dy, 0), kn = V(s * 0.1 * w, 0.075 + (0.45 - 0.075) * LG, 0.008), an = V(s * 0.1 * w, 0.075, -0.012);
    J['hip' + L] = ['hips', hp]; J['kn' + L] = ['hip' + L, kn]; J['an' + L] = ['kn' + L, an]; J['toe' + L] = ['an' + L, add(an, V(s * 0.006, -0.045, 0.12))]; }
  return J;
}
// ---------- body primitives
function bodyPrims(J, c) {
  const h = c.h, w = c.w, m = c.m, f = c.female ? 1 : 0, P = [];
  const E = (ce, r, b, k, rot) => P.push(S.ellipsoid(ce, r.map(x => x * h), b, (k ?? 0.02) * h, rot)), C = (a, b, r0, r1, bone, k) => P.push(S.cone(a, b, r0 * h, r1 * h, bone, (k ?? 0.03) * h));
  const V = (x, y, z) => [x * h, y * h, z * h], p = n => J[n][1], Y = n => J[n][1][1] / h;
  const yh = Y('hips'), ys = Y('spine'), yc = Y('chest');
  E(V(0, yh, -0.005), [0.165 * (1 + 0.08 * f) * Math.max(w, 1), 0.11, 0.11], 'hips', 0.05);                    // pelvis
  E(V(0, ys + 0.01, 0.0), [0.135 * w, 0.11, 0.095 + 0.01 * (c.age > 1 ? 1 : 0)], 'spine', 0.06);                 // waist (old men: a little belly)
  E(V(0, yc + 0.03, -0.01), [0.19 * w, 0.155, 0.125 * (0.95 + 0.1 * w)], 'chest', 0.08);                           // ribcage, barrel-chested
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    if (f) E(V(s * 0.075, yc + 0.035, 0.075), [0.065, 0.06, 0.055], 'chest', 0.04);                              // breasts (covered by the wrap)
    else E(V(s * 0.08, yc + 0.07, 0.065), [0.09 * (0.8 + 0.3 * m), 0.055, 0.035 + 0.012 * m], 'chest', 0.035, [0, s * 0.3, s * 0.1]);   // pec
    E(V(s * 0.12 * w, yc + 0.13, -0.02), [0.11 * (0.8 + 0.3 * m), 0.045, 0.06], 'chest', 0.07, [0, 0, s * -0.32]);    // trapezius
    E(V(s * 0.065, yh - 0.04, -0.06), [0.08, 0.08, 0.07], 'hips', 0.04);                                          // glute
    const sh = p('sh' + L), el = p('el' + L), wr = p('wr' + L);
    E(add(sh, V(s * 0.02, -0.07, 0)), [0.06 * (0.85 + 0.3 * m), 0.09, 0.065 * (0.85 + 0.25 * m)], 'sh' + L, 0.045, [0, 0, s * 0.3]);   // deltoid
    C(add(sh, V(0, -0.02, 0)), el, 0.048 * (0.85 + 0.2 * m), 0.038, 'sh' + L, 0.03);
    E(add(lerp3(sh, el, 0.5), V(0, 0, 0.018)), [0.035 + 0.012 * m, 0.07, 0.033 + 0.01 * m], 'sh' + L, 0.02, [0, 0, s * 0.2]);          // biceps
    C(el, wr, 0.037 * (0.9 + 0.15 * m), 0.025, 'el' + L, 0.02);
    E(add(lerp3(el, wr, 0.28), V(s * 0.006, 0, 0.003)), [0.038 + 0.008 * m, 0.07, 0.034], 'el' + L, 0.02, [0, 0, s * 0.15]);           // forearm
    const hp = p('hip' + L), kn = p('kn' + L), an = p('an' + L);
    C(hp, kn, 0.085 * (1 + 0.1 * f), 0.05, 'hip' + L, 0.04);
    E(add(lerp3(hp, kn, 0.45), V(0, 0, 0.02)), [0.055, 0.12, 0.05], 'hip' + L, 0.03);                            // quads
    E(add(kn, V(0, 0, 0.008)), [0.042, 0.042, 0.042], 'kn' + L, 0.02);
    C(kn, an, 0.048, 0.027, 'kn' + L, 0.025);
    E(add(lerp3(kn, an, 0.28), V(0, 0, -0.022)), [0.045, 0.085, 0.045], 'kn' + L, 0.025);                        // calf
  }
  C(V(0, Y('neck') - 0.06, -0.01), V(0, Y('head') + 0.02, 0.0), 0.055 * (0.9 + 0.15 * m), 0.045, 'neck', 0.04);
  return P;
}
// ---------- hands: same rig as Kirito's (palm + 3 bones per finger + thumb), scaled. Missing finger -> a stub.
const FING = [['idx', 0.032, 1.0], ['mid', 0.011, 1.08], ['rng', -0.011, 1.0], ['pnk', -0.031, 0.82]];
function handBones(J, s, L, sc) {
  const el = J['el' + L][1], wr = J['wr' + L][1]; const d0 = add(wr, mul(el, -1)), dn = mul(d0, 1 / Math.hypot(...d0));
  const fw = [0, 0, 1], out = [dn[1] * fw[2] - dn[2] * fw[1], dn[2] * fw[0] - dn[0] * fw[2], dn[0] * fw[1] - dn[1] * fw[0]].map(x => x * -s);
  const P = (x, y, z) => add(wr, add(add(mul(out, x * sc), mul(dn, -y * sc)), mul(fw, z * sc)));
  const B = {}; B['hand' + L] = ['wr' + L, P(0, -0.04, 0)];
  for (const [n, z, l] of FING) { const seg = [0.044, 0.028, 0.022].map(v => v * l); let y = -0.1, par = 'hand' + L;
    for (let k = 0; k < 3; k++) { const nm = n + k + L; B[nm] = [par, P(0, y, z)]; par = nm; y -= seg[k]; } B[n + 'T' + L] = [par, P(0, y, z)]; }
  let tp = 'hand' + L, tq = [-0.004, -0.045, 0.036]; const td = [0.1, -0.8, 0.55].map(x => x / Math.hypot(0.1, 0.8, 0.55));
  for (let k = 0; k < 3; k++) { const nm = 'th' + k + L; B[nm] = [tp, P(...tq)]; tp = nm; tq = add(tq, mul(td, [0.034, 0.027, 0.022][k])); } B['thT' + L] = [tp, P(...tq)];
  return { B, P, sc };
}
function handPrims(B, P, sc, L, c) {
  const pr = [], w = n => B[n][1], fat = c.kid ? 1.12 : (c.age > 1 ? 1.0 : 1.05);
  pr.push(S.ellipsoid(P(0, -0.06, 0), [0.019 * sc, 0.048 * sc, 0.044 * sc], 'hand' + L, 0.012 * sc));
  pr.push(S.cone(B['wr' + L] ? B['wr' + L][1] : P(0, 0.02, 0), P(0, -0.03, 0), 0.026 * sc, 0.03 * sc, 'hand' + L, 0.015 * sc));
  for (const [n] of FING) { const miss = c.missing === n + L;
    for (let k = 0; k < (miss ? 1 : 3); k++) { const a = w(n + k + L), b0 = w((k < 2 ? n + (k + 1) : n + 'T') + L), b = miss ? lerp3(a, b0, 0.45) : b0, r = [0.0105, 0.0095, 0.0088][k] * sc * fat;
      pr.push(S.cone(a, b, r, r * (miss ? 1.05 : 0.95), n + k + L, 0.004 * sc)); } }
  pr.push(S.ellipsoid(P(-0.004, -0.03, 0.03), [0.016 * sc, 0.03 * sc, 0.02 * sc], 'th0' + L, 0.01 * sc));
  for (let k = 0; k < 3; k++) { const a = w('th' + k + L), b = w((k < 2 ? 'th' + (k + 1) : 'thT') + L), r = [0.014, 0.012, 0.011][k] * sc * fat; pr.push(S.cone(a, b, r, r * 0.95, 'th' + k + L, 0.006 * sc)); }
  return pr;
}
const TOES = [[0.032, 0.0125, 0.032, 0.0], [0.008, 0.0085, 0.028, -0.002], [-0.011, 0.008, 0.025, -0.006], [-0.028, 0.0075, 0.021, -0.011], [-0.043, 0.007, 0.017, -0.017]];
function footPrims(J, s, L, c) {
  const an = J['an' + L][1], toe = J['toe' + L][1], sc = 0.92 * c.h ** 0.6 * (c.kid ? 1.05 : 1), F = (x, y, z) => add(an, [x * sc * s, y * sc, z * sc]), pr = [];
  pr.push(S.cone(F(0, 0.08, -0.01), F(0, -0.03, -0.02), 0.032 * sc, 0.036 * sc, 'an' + L, 0.02 * sc));
  pr.push(S.ellipsoid(F(0, -0.045, -0.03), [0.034 * sc, 0.032 * sc, 0.04 * sc], 'an' + L, 0.02 * sc));
  pr.push(S.ellipsoid(F(0.004, -0.05, 0.055), [0.046 * sc, 0.025 * sc, 0.08 * sc], 'an' + L, 0.025 * sc));       // wide, flat feet (they live barefoot on rock)
  pr.push(S.ellipsoid([an[0] - s * 0.008, toe[1] + 0.006, toe[2] - 0.02], [0.054 * sc, 0.022 * sc, 0.03 * sc], 'an' + L, 0.02 * sc));
  TOES.forEach(([x, r, l, dz], i) => { const a = [toe[0] - s * x * sc, toe[1] + 0.004, toe[2] - 0.006 + dz], b = add(a, [-s * (i - 1.5) * 0.003, -0.006, l * sc]);
    pr.push(S.cone(a, b, r * sc * 1.05, r * sc, 'toe' + L, 0.003)); });
  return pr;
}

// ---------- skin: cel tones + painted lines riding in bind space (muscle splits, ropey forearm cords, scars)
const NSEG = 96;
function skinMat(c) {
  const m = K.toon(c.skin, c.skinS, { mid: c.skinM, edge: 0.42,
    uniforms: { uWarm: { value: K.hex('#ffb070') }, uLineL: { value: K.hex(c.skinM) }, uLineD: { value: K.hex('#140a0a') }, uScar: { value: K.hex('#8a6052') }, uPaint: { value: K.hex(c.paint || '#d9d2c4') },
      uSA: { value: Array.from({ length: NSEG }, () => new THREE.Vector3()) }, uSB: { value: Array.from({ length: NSEG }, () => new THREE.Vector3()) },
      uSW: { value: Array.from({ length: NSEG }, () => new THREE.Vector3()) }, uNSeg: { value: 0 }, uWet: { value: 0 } },
    decl: `uniform vec3 uWarm, uLineL, uLineD, uScar, uPaint; uniform vec3 uSA[${NSEG}]; uniform vec3 uSB[${NSEG}]; uniform vec3 uSW[${NSEG}]; uniform int uNSeg; uniform float uWet;`,
    post: `{ vec3 V = normalize(cameraPosition - vWPos); float ndl = dot(N, uSunL); float fr = 1.0 - max(dot(N, V), 0.0);
      col *= mix(0.86, 1.08, smoothstep(-0.2, 0.95, ndl));
      if (fr > 0.78) col = mix(col, uWarm, 0.22);                                                  // warm rim from the lamps
      vec3 H = normalize(uSunL + V); float sp = pow(max(dot(N, H), 0.0), 40.0); if (sp > 0.93 - 0.06 * uWet) col = mix(col, col * 1.45 + vec3(0.05, 0.04, 0.03), 0.6 + 0.3 * uWet);   // sheen: brighter skin, never a white patch   // skin sheen (wet = stronger)
      float lw = 0.0, kind = 0.0;
      for (int i = 0; i < ${NSEG}; i++) { if (i >= uNSeg) break; vec3 pa = vBind - uSA[i], ba = uSB[i] - uSA[i]; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        float w = mix(uSW[i].x, uSW[i].y, h); float d = length(pa - ba * h); if (w > 0.0 && d < w) { float cc = 1.0 - d / w; if (cc > lw) { lw = cc; kind = uSW[i].z; } } }
      float la = smoothstep(0.0, 0.45, lw);
      if (kind == 4.0) col = mix(col, uPaint, smoothstep(0.0, 0.2, lw) * 0.9); else if (kind == 3.0) col = mix(col, uScar, la * 0.85); else if (kind == 2.0) col = mix(col, uLineD, la * 0.7); else col = mix(col, mix(uLineD, col, 0.45), la * 0.6); }` });
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vBind;').replace('vUv = uv;', 'vUv = uv; vBind = position;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vBind;'); return m;
}
function bodyLines(J, c, F) {
  const segs = [], h = c.h, V = (x, y, z) => [x * h, y * h, z * h], p = n => J[n][1];
  const curve = (pts, wid, kind = 0) => { const P = pts.map(q => S.project(F, q)); const n = P.length - 1;
    for (let i = 0; i < n; i++) { const tw = t => wid * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, Math.max(0, t * 0.9 + 0.05)))); segs.push([P[i], P[i + 1], [tw(i / n), tw((i + 1) / n), kind]]); } };
  const yc = p('chest')[1];
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R', sh = p('sh' + L), el = p('el' + L), wr = p('wr' + L), lp = (a, b, t, o) => add(lerp3(a, b, t), o);
    if (!c.female && c.m > 0.3) { curve([[s * 0.01, yc + 0.03, 0.12 * h], [s * 0.06 * h, yc + 0.02, 0.12 * h], [s * 0.12 * h, yc + 0.03, 0.1 * h], [s * 0.15 * h, yc + 0.06, 0.07 * h]], 0.0035);   // pec edge
      curve([lp(sh, el, -0.1, V(0, 0, 0.06)), lp(sh, el, 0.2, V(-s * 0.015, 0, 0.055)), lp(sh, el, 0.4, V(-s * 0.01, 0, 0.045))], 0.003); }   // deltoid edge
    curve([[s * 0.03 * h, yc + 0.11, 0.06 * h], [s * 0.09 * h, yc + 0.115, 0.06 * h], [s * 0.15 * h, yc + 0.11, 0.04 * h]], 0.0025);   // collarbone
    if (c.ropes) for (const [a, o] of [[0, 0.04], [1, -0.03], [2, 0.0]])                               // "arms like ship ropes": cords along the forearm and upper arm
      curve([lp(el, wr, 0.0, V(s * 0.01 * a, 0, o)), lp(el, wr, 0.35, V(s * 0.03, 0, o + 0.005)), lp(el, wr, 0.7, V(-s * 0.005 * a, 0, o * 0.8)), lp(el, wr, 0.95, V(0, 0, o * 0.6))], 0.0035, a === 2 ? 2 : 0);
    if (c.ropes) curve([lp(sh, el, 0.3, V(s * 0.03, 0, 0.03)), lp(sh, el, 0.6, V(s * 0.035, 0, 0.0)), lp(sh, el, 0.95, V(s * 0.02, 0, -0.02))], 0.003, 2);
    if (c.scars) { curve([lp(sh, el, 0.35, V(s * 0.045, 0, 0.03)), lp(sh, el, 0.55, V(s * 0.04, 0, 0.045))], 0.004, 3);
      curve([lp(el, wr, 0.4, V(0, 0, 0.04)), lp(el, wr, 0.5, V(-s * 0.03, 0, 0.035))], 0.0035, 3); }
    const kn = p('kn' + L); curve([add(kn, V(-0.03, 0.02, 0.04)), add(kn, V(0, -0.015, 0.048)), add(kn, V(0.03, 0.02, 0.04))], 0.0025);
  }
  if (c.scars) { curve([V(-0.12, yc / h + 0.05, 0.1), V(-0.02, yc / h - 0.04, 0.12), V(0.07, yc / h - 0.12, 0.11)], 0.005, 3);     // old shark-tooth scar across the chest
    curve([V(0.1, yc / h - 0.15, 0.1), V(0.14, yc / h - 0.19, 0.08)], 0.004, 3); }
  if (c.paint) { for (const dy of [0.0, -0.05])                                                                  // war paint: clay bars across the chest, stripes down the upper arms
      curve([V(-0.15, yc / h + dy - 0.03, 0.09), V(-0.05, yc / h + dy, 0.13), V(0.05, yc / h + dy, 0.13), V(0.15, yc / h + dy - 0.03, 0.09)], 0.014, 4);
    for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R', sh = p('sh' + L), el = p('el' + L), lp = (a, b, t, o) => add(lerp3(a, b, t), o);
      for (const dx of [-0.012, 0.012]) curve([lp(sh, el, 0.2, V(dx, 0, 0.06)), lp(sh, el, 0.5, V(dx, 0, 0.05)), lp(sh, el, 0.8, V(dx, 0, 0.045))], 0.008, 4); } }
  return segs;
}

// ---------- head: implicit head (human.js proportions), widened nose and fuller lips, scaled by hs; face decal on the front
function headPrims(c) {
  const P = [], k = c.kid ? 1 : 0, E = (ce, r, kk = 0.02, rot) => P.push(S.ellipsoid(ce, r, 'h', kk, rot)), C = (a, b, r0, r1, kk = 0.02) => P.push(S.cone(a, b, r0, r1, 'h', kk));
  E([0, 0.1, -0.012], [0.078 + 0.004 * k, 0.093 + 0.004 * k, 0.098]);                    // cranium (kids: rounder)
  const fe = c.female ? 1 : 0; E([0, 0.04 + 0.006 * k, 0.02], [0.055 - 0.003 * fe, 0.066 - 0.01 * k, 0.074], 0.03);
  E([0, -0.022 + 0.008 * k, 0.04], [0.035 - 0.004 * fe, 0.026, 0.042], 0.045);
  E([0, -0.034 + 0.01 * k, 0.058], [0.024, 0.017, 0.018], 0.03);
  for (const s of [-1, 1]) {
    E([s * 0.04, 0.052, 0.044], [0.026, 0.019, 0.028], 0.05);
    E([s * (0.045 - 0.004 * fe), 0.002 + 0.008 * k, -0.004], [0.016, 0.03, 0.028], 0.045);
    C([s * 0.044, -0.014 + 0.008 * k, 0.004], [s * 0.017, -0.037 + 0.01 * k, 0.055], 0.014, 0.013, 0.04);
    E([s * 0.08, 0.058, -0.006], [0.011, 0.026, 0.017], 0.008, [0, s * 0.45, 0]);
    E([s * 0.014, 0.031, 0.087], [0.012, 0.01, 0.01], 0.008);                              // nostril wings (a little wider than human.js)
    E([s * 0.03, 0.074, 0.075], [0.02, 0.009, 0.012], 0.012); }
  E([0, 0.098, 0.066], [0.05, 0.014 - 0.004 * fe, 0.02], 0.02);
  C([0, 0.082, 0.08], [0, 0.042, 0.096], 0.011, 0.014, 0.014);                             // broad, short nose
  E([0, 0.036, 0.096], [0.017, 0.014, 0.013], 0.012);
  E([0, 0.005 + 0.006 * k, 0.073], [0.029, 0.013, 0.018], 0.012);                           // fuller lips
  C([0, 0.0, -0.02], [0, -0.1, -0.02], 0.043, 0.056, 0.025);
  return P;
}
function faceMat(c, tex) {
  const m = K.toon(c.skin, c.skinS, { mid: c.skinM, edge: 0.42, uniforms: { uFace: { value: tex }, uWarm: { value: K.hex('#ffb070') }, uFS: { value: 0.1 }, uNeckS: { value: K.hex(c.skinS) } },
    decl: 'uniform sampler2D uFace; uniform vec3 uWarm; uniform float uFS; uniform vec3 uNeckS;',
    post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = 1.0 - max(dot(N, V), 0.0); col *= mix(0.86, 1.08, smoothstep(-0.2, 0.95, dot(N, uSunL)));
      if (fr > 0.78) col = mix(col, uWarm, 0.22);
      vec3 H = normalize(uSunL + V); float sp = pow(max(dot(N, H), 0.0), 40.0); if (sp > 0.97) col = mix(col, vec3(1.0, 0.92, 0.82), 0.06);
      vec3 o = vOPos; if (o.y < -0.05 - 0.15 * max(o.z - 0.02, 0.0) && o.y > -0.2) col = mix(col, uNeckS, 0.5);
      if (o.z > 0.0 && vONrm.z > 0.12) { vec4 fc = texture(uFace, vec2(o.x, o.y - 0.055) / uFS * 0.5 + 0.5); col = mix(col, fc.rgb, fc.a * smoothstep(0.12, 0.3, vONrm.z)); } }` });
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vOPos; out vec3 vONrm;').replace('vUv = uv;', 'vUv = uv; vOPos = position; vONrm = normal;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vOPos; in vec3 vONrm;'); return m;
}
/** face decal (coords -1..1 over 0.2 m, centred 5.5 cm above the head origin). E: {open, smile, brow, look:[x,y], blink, tense, cry, squint} */
export function drawFace(cv, c, E = {}) {
  const g = cv.getContext('2d'), Sz = cv.width; g.clearRect(0, 0, Sz, Sz); g.save(); g.scale(Sz / 2, -Sz / 2); g.translate(1, -1);
  const INK = '#1a0c0c', open = E.open || 0, smile = E.smile || 0, br = E.brow || 0, [lx, ly] = E.look || [0, 0], blink = Math.min(1, E.blink || 0), tense = E.tense || 0, cry = E.cry || 0, kid = c.kid ? 1 : 0;
  if (c.paint) { g.strokeStyle = c.paint; g.lineCap = 'round'; g.globalAlpha = 0.9;                                  // war paint: three bars under each eye, a stripe down the brow to the nose
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { g.lineWidth = 0.035; g.beginPath(); g.moveTo(sx * 0.2, -0.1 - i * 0.075); g.lineTo(sx * 0.48, -0.08 - i * 0.07); g.stroke(); }
    g.lineWidth = 0.06; g.beginPath(); g.moveTo(0, 0.42); g.lineTo(0, -0.18); g.stroke(); g.globalAlpha = 1; }
  const line = (pts, w, col = INK) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const taper = (pts, w, col) => { for (let i = 0; i < pts.length - 1; i++) { const t = i / (pts.length - 2 || 1); line([pts[i], pts[i + 1]], w * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1))), col); } };
  const eyeH = (kid ? 0.105 : 0.085) * (1 - blink) * (1 - 0.25 * tense) * (1 - 0.35 * smile) * (1 - 0.3 * (E.squint || 0));
  for (const s of [-1, 1]) {
    const cx = s * 0.3, cy = 0.02, w = kid ? 0.165 : 0.155, h = eyeH, irR = kid ? 0.1 : 0.085;
    if (h > 0.004) { g.save(); g.beginPath(); g.moveTo(cx - w, cy); g.quadraticCurveTo(cx - s * 0.02, cy + h * 2.0, cx + w, cy + 0.01); g.quadraticCurveTo(cx, cy - h * 1.5, cx - w, cy); g.closePath();
      g.fillStyle = cry > 0.3 ? '#efd8d2' : '#eee4dc'; g.fill(); g.clip();
      const ix = cx + lx * 0.06, iy = cy + 0.022 + ly * 0.03; g.fillStyle = c.iris; g.beginPath(); g.arc(ix, iy, irR, 0, 7); g.fill();
      g.fillStyle = '#060303'; g.beginPath(); g.arc(ix, iy, irR * 0.45, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ix + 0.03, iy + 0.03, 0.022, 0, 7); g.fill(); g.beginPath(); g.arc(ix - 0.026, iy - 0.032, 0.009, 0, 7); g.fill();
      if (cry > 0) { g.fillStyle = `rgba(200,230,255,${0.5 * cry})`; g.fillRect(cx - w, cy - h * 1.2, 2 * w, h * 0.5); }               // welling tears along the lower lid
      g.fillStyle = 'rgba(30,10,10,0.35)'; g.fillRect(cx - w, cy + h * 0.65, 2 * w, 0.2); g.restore();
      taper([[cx - w * 1.05, cy - 0.005], [cx - w * 0.4, cy + h * 1.35], [cx + w * 0.4, cy + h * 1.3], [cx + w * 1.05, cy + 0.015]], 0.036);
      line([[cx - w * 0.6, cy - h * 0.75], [cx + w * 0.2, cy - h * 0.85], [cx + w * 0.8, cy - h * 0.4]], 0.012);
    } else taper([[cx - w * 1.05, cy], [cx, cy - 0.025 * (1 - smile) + 0.02 * smile], [cx + w * 1.05, cy + 0.01]], 0.03);        // closed eye
    line([[cx - w * 0.75, cy + Math.max(h, 0.04) * 1.55 + 0.03], [cx + w * 0.6, cy + Math.max(h, 0.04) * 1.55 + 0.035]], 0.01, 'rgba(26,12,12,0.55)');
    if (c.age) { line([[cx + s * w * 1.1, cy - 0.01], [cx + s * w * 1.38, cy - 0.06]], 0.011, 'rgba(26,12,12,0.5)'); line([[cx + s * w * 1.1, cy + 0.02], [cx + s * w * 1.4, cy + 0.02]], 0.01, 'rgba(26,12,12,0.45)'); }
    if (c.age > 1) { line([[cx - w * 0.6, cy - 0.1], [cx, cy - 0.125], [cx + w * 0.7, cy - 0.1]], 0.01, 'rgba(26,12,12,0.45)');           // bags under the eyes
      line([[cx + s * w * 1.05, cy - 0.06], [cx + s * w * 1.35, cy - 0.11]], 0.01, 'rgba(26,12,12,0.45)'); }
    const sad = Math.max(cry, E.sad || 0), bi = cy + 0.2 + br * 0.07 - tense * 0.05 + sad * 0.06, bo = cy + 0.23 + br * 0.03 - sad * 0.04;
    g.fillStyle = c.browCol; g.beginPath(); const x0 = s * 0.12, x1 = s * 0.56, bw = c.brow * (c.age > 1 ? 3.2 : 2.4);
    g.moveTo(x0, bi); g.quadraticCurveTo((x0 + x1) / 2, (bi + bo) / 2 + 0.05, x1, bo - 0.02); g.lineTo(x1, bo - 0.045); g.quadraticCurveTo((x0 + x1) / 2, (bi + bo) / 2, x0, bi - bw); g.closePath(); g.fill();
    if (c.age > 1) for (let i = 0; i < 9; i++) { const t = i / 8, x = x0 + (x1 - x0) * t, y = bi + (bo - bi) * t + 0.035 * Math.sin(Math.PI * t); line([[x, y], [x + s * 0.03, y + 0.035]], 0.009, c.browCol); }   // bushy old brows
    if (tense > 0.2) line([[s * 0.09, cy + 0.17], [s * 0.06, cy + 0.08]], 0.012, 'rgba(26,12,12,0.55)');
    if (cry > 0.5) line([[cx - s * 0.02, cy - 0.09], [cx - s * 0.04, cy - 0.3 * cry]], 0.018, 'rgba(210,235,255,0.55)');                // tear track
  }
  if (c.age > 1) for (let i = 0; i < 3; i++) line([[-0.3, 0.38 + i * 0.07], [0, 0.4 + i * 0.07], [0.3, 0.38 + i * 0.07]], 0.01, 'rgba(26,12,12,0.35)');   // forehead lines
  g.fillStyle = 'rgba(20,6,6,0.22)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.33, 0.13, 0.2, 0.045, 0, 0, 7); g.fill(); }
  line([[-0.1, -0.29], [-0.04, -0.33], [0.04, -0.33], [0.1, -0.29]], 0.015, 'rgba(26,12,12,0.6)');                                   // wide nose base
  for (const s of [-1, 1]) { g.fillStyle = 'rgba(20,6,6,0.5)'; g.beginPath(); g.ellipse(s * 0.06, -0.31, 0.03, 0.014, s * 0.3, 0, 7); g.fill(); }
  for (const s of [-1, 1]) if (c.age || tense > 0.3 || smile > 0.3) line([[s * 0.19, -0.28], [s * 0.24, -0.41], [s * 0.21, -0.51]], 0.011, `rgba(26,12,12,${0.15 + 0.15 * Math.min(2, c.age) + 0.2 * Math.max(tense, smile)})`);
  if (kid) { g.fillStyle = 'rgba(140,50,40,0.18)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.38, -0.18, 0.11, 0.06, 0, 0, 7); g.fill(); } }   // kid cheeks
  // mouth: open (lip-sync) + smile (corners up, teeth) ; Toa: missing front tooth
  const my = -0.53, mw = 0.18 - open * 0.03 + smile * 0.05, up = smile * 0.07 - cry * 0.05 - tense * 0.01;
  const mo = Math.max(open, smile * 0.55);
  if (mo > 0.12) { g.fillStyle = '#2a0e12'; g.beginPath(); g.moveTo(-mw, my + up); g.quadraticCurveTo(0, my + 0.02 + mo * 0.03, mw, my + up); g.quadraticCurveTo(0, my - mo * 0.17 - smile * 0.04, -mw, my + up); g.fill();
    if (mo > 0.25 || smile > 0.4) { g.save(); g.clip(); g.fillStyle = '#f2ebe4'; g.fillRect(-mw * 0.75, my - 0.03, mw * 1.5, 0.045);
      if (c.gap) { g.fillStyle = '#2a0e12'; g.fillRect(0.004, my - 0.035, 0.045, 0.05); }                                       // missing front tooth
      g.strokeStyle = 'rgba(90,60,60,0.6)'; g.lineWidth = 0.006; for (let i = -2; i <= 2; i++) { if (c.gap && i === 0) continue; g.beginPath(); g.moveTo(i * 0.05, my + 0.012); g.lineTo(i * 0.05, my - 0.03); g.stroke(); }
      g.restore(); } }
  taper([[-mw - 0.02, my - 0.01 + up], [-mw * 0.3, my + 0.006], [mw * 0.3, my + 0.006], [mw + 0.02, my - 0.01 + up]], 0.028);
  g.fillStyle = 'rgba(70,20,25,0.35)'; g.beginPath(); g.ellipse(0, my - 0.06 - mo * 0.12, 0.12, 0.03, 0, 0, 7); g.fill();          // full lower lip
  g.restore();
}

// ---------- props
function knife(parent, c) {                                      // stone knife at the belt: flaked grey blade, cord-wrapped bone handle
  const g = new THREE.Group(), blade = K.toon('#8f939a', '#3c3f46', { mid: '#666a72' }), cord = K.toon(c.cloth, c.clothS), bone = K.toon('#d8cbb0', '#8a7a62');
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.022, 0.012); sh.lineTo(0.016, 0.075); sh.lineTo(0.0, 0.14); sh.lineTo(-0.014, 0.07); sh.lineTo(-0.02, 0.012); sh.closePath();
  const bl = K.tagMesh(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1 }), blade)); bl.position.z = -0.004; g.add(bl);
  const hd = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.1, 10), bone)); hd.position.y = -0.05; g.add(hd);
  for (let i = 0; i < 5; i++) { const t = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.0155, 0.003, 5, 12), cord)); t.rotation.x = Math.PI / 2; t.position.y = -0.02 - i * 0.016; g.add(t); }
  parent.add(g); return g;
}
function weapon(parent, c, grip) {                                // spear (stone tip lashed to a long shaft) or club (bone-studded knob), held through the fist along local z
  const g = new THREE.Group(); g.position.set(...grip); const wood = K.toon('#7a5a3a', '#33241a', { mid: '#58402a' }), stone = K.toon('#8f939a', '#3c3f46', { mid: '#666a72' }), cord = K.toon(c.cloth, c.clothS), bone = K.toon('#d8cbb0', '#8a7a62');
  const along = (geo, z, mat) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.rotation.x = Math.PI / 2; m.position.z = z; return m; };
  if (c.weapon === 'club') { const sh = along(new THREE.CylinderGeometry(0.016, 0.02, 0.62, 10), 0.14, wood); g.add(sh);
    const kn = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), wood)); kn.scale.set(1, 1, 1.3); kn.position.z = 0.47; g.add(kn);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, t = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.045, 6), bone)); t.position.set(Math.cos(a) * 0.058, Math.sin(a) * 0.058, 0.48); t.lookAt(Math.cos(a) * 2, Math.sin(a) * 2, 0.48); t.rotateX(Math.PI / 2); g.add(t); }
  } else { const L = 1.9, back = 0.6; const sh = along(new THREE.CylinderGeometry(0.013, 0.015, L, 8), L / 2 - back, wood); g.add(sh);
    const tip = along(new THREE.ConeGeometry(0.028, 0.16, 6), L - back + 0.07, stone); tip.scale.set(1, 1, 0.45); g.add(tip);
    for (let i = 0; i < 4; i++) { const t = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.004, 5, 10), cord)); t.position.z = L - back - 0.02 - i * 0.014; g.add(t); } }
  parent.add(g); return g;
}
function necklace(parent, c, y, r) {
  const g = new THREE.Group(), cordM = K.toon('#3a2a1e', '#1a120c'), toothM = K.toon('#efe6d4', '#9c8f78'), shellM = K.toon('#e7d6c4', '#9a7f70', { mid: '#c8b2a0' });
  const ring = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(r, 0.0025, 5, 40), cordM)); ring.rotation.x = Math.PI / 2 - 0.35; g.add(ring);
  const n = 9; for (let i = 0; i < n; i++) { const a = Math.PI * (0.25 + 0.5 * i / (n - 1)); const p = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r).applyEuler(ring.rotation);
    const piece = c.necklace === 'teeth' ? K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.028, 6), toothM)) : K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), shellM));
    piece.position.copy(p); if (c.necklace === 'teeth') { piece.rotation.x = Math.PI; piece.position.y -= 0.012; } else piece.scale.set(1, 0.7, 0.5); g.add(piece); }
  g.position.y = y; parent.add(g); return g;
}

/** build a tribe member. returns {root, J, set, curl, face, ground, meshes, c, skin, wet(v)} */
export function person(scene, kind = 'crowdM', opts = {}) {
  const c = Object.assign({}, CAST[kind], opts), h = c.h, lod = c.lod;
  const J0 = skeleton(c); const HB = {};
  for (const [s, L] of [[-1, 'L'], [1, 'R']]) { const hb = handBones(J0, s, L, c.hand); Object.assign(J0, hb.B); HB[L] = hb; }
  const names = Object.keys(J0), bones = {}, list = [];
  for (const n of names) { const b = new THREE.Bone(); b.name = n; bones[n] = b; list.push(b); }
  for (const n of names) { const [par, p] = J0[n]; const pp = par ? J0[par][1] : [0, 0, 0]; bones[n].position.set(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]); if (par) bones[par].add(bones[n]); }
  const root = new THREE.Group(); scene.add(root); root.add(bones.hips); root.updateMatrixWorld(true);
  const skel = new THREE.Skeleton(list), meshes = [];
  const skin = skinMat(c), cloth = K.toon(c.cloth, c.clothS, { mid: K.hex(c.cloth).lerp(K.hex(c.clothS), 0.5).getStyle(), edge: 0.45,
    post: `{ float st = fract((vWPos.x + vWPos.y * 0.3) * 60.0); if (st < 0.06) col *= 0.88; }` });            // sealskin wrap with faint hide grain
  const SKIN_ID = 1200 + Math.floor(Math.random() * 400);
  const skinned = (geo, mat, id) => { const m = new THREE.SkinnedMesh(geo, mat); m.frustumCulled = false; root.add(m); m.bind(skel, new THREE.Matrix4());
    if (id) m.onBeforeRender = (r, s, cc, g, mm) => { mm.uniforms.uId.value = id; mm.uniformsNeedUpdate = true; }; else K.tagMesh(m); meshes.push(m); return m; };
  const BP = bodyPrims(J0, c), cell = (lod ? 0.014 : 0.0075) * h ** 0.5;
  if (!lod) { const segs = bodyLines(J0, c, S.field(BP)); skin.uniforms.uNSeg.value = Math.min(NSEG, segs.length);
    segs.slice(0, NSEG).forEach(([a, b, wv], i) => { skin.uniforms.uSA.value[i].set(...a); skin.uniforms.uSB.value[i].set(...b); skin.uniforms.uSW.value[i].set(...wv); }); }
  skinned(S.build(BP, names, { cell }), skin, SKIN_ID);
  for (const [s, L] of [[-1, 'L'], [1, 'R']]) { skinned(S.build(handPrims(J0, HB[L].P, HB[L].sc, L, c), names, { cell: lod ? 0.006 : 0.0024, pad: 0.01 }), skin, SKIN_ID);
    skinned(S.build(footPrims(J0, s, L, c), names, { cell: lod ? 0.006 : 0.0026, pad: 0.01 }), skin, SKIN_ID); }
  // clothing: loincloth (hips shell, short, with a front flap) or a dress wrap (armpits to knees)
  const yh = J0.hips[1][1], yk = J0.knL[1][1], yc = J0.chest[1][1];
  if (c.wrap === 'loin') { const lower = BP.filter(p => ['hips', 'spine', 'hipL', 'hipR'].includes(p.bone));
    const top = yh + 0.06 * h, bot = yh - 0.1 * h;
    skinned(S.build(lower, names, { cell: cell * 0.8, offset: 0.008, clip: (x, y, z) => Math.max(y - top, bot + (z > 0.02 ? -0.09 * h * Math.max(0, 1 - Math.abs(x) / (0.07 * h)) : 0) - y) }), cloth);
    skinned(S.build(lower.filter(p => p.bone !== 'hipL' && p.bone !== 'hipR'), names, { cell: 0.004, offset: 0.014, clip: (x, y, z) => Math.max(y - top - 0.006, top - 0.016 - y) }), K.toon('#3a2a1e', '#1a120c'));   // cord belt
  } else if (c.wrap === 'dress') { const torso = BP.filter(p => ['hips', 'spine', 'chest', 'hipL', 'hipR'].includes(p.bone) && !(p.bone === 'chest' && p.hi[1] > yc + 0.16 * h && Math.abs(p.lo[0] + p.hi[0]) > 0.1));
    const top = yc + 0.07 * h, bot = yk + 0.06 * h;
    const body = torso.filter(p => p.bone !== 'hipL' && p.bone !== 'hipR'), cx = (x, z) => Math.hypot(x / (0.19 * h * c.w), z / (0.14 * h));
    // skirt: a short hip band plus one flaring panel per thigh (skinned to hipL/hipR), so seated knees stay inside the cloth
    body.push(S.cone([0, yh + 0.02 * h, 0], [0, yh - 0.07 * h, 0.005 * h], 0.15 * h * c.w, 0.16 * h * c.w, 'hips', 0.05 * h));
    for (const L of ['L', 'R']) { const hp = J0['hip' + L][1], kp = J0['kn' + L][1];
      body.push(S.cone([hp[0] * 1.1, hp[1] + 0.02 * h, hp[2]], [kp[0] * 1.5, bot - 0.03 * h, kp[2] + 0.012 * h], 0.095 * h * c.w, 0.115 * h * c.w, 'hip' + L, 0.05 * h)); }
    skinned(S.build(body, names, { cell: cell * 0.9, offset: 0.012, clip: (x, y, z) => Math.max(y - top + Math.max(0, Math.abs(x) - 0.12 * h) * 2, bot - y) }), cloth); }
  // head
  const head = new THREE.Group(); head.position.set(0, 0.0, 0.01 * h); bones.head.add(head); const hsc = c.hs * (c.kid ? 1.45 : 1.32);                                   // stylised: big heads head.scale.setScalar(hsc);
  const fc = document.createElement('canvas'); fc.width = fc.height = lod ? 256 : 512; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const fm = faceMat(c, ft), HP = headPrims(c); const hm = K.tagMesh(new THREE.Mesh(S.build(HP, ['h'], { cell: lod ? 0.006 : 0.003, pad: 0.02 }), fm)); head.add(hm); meshes.push(hm);
  hm.onBeforeRender = (r, s, cc, g, mm) => { mm.uniforms.uId.value = SKIN_ID; mm.uniformsNeedUpdate = true; };                 // no ink seam between head and neck
  const hairM = K.toon(c.hair, c.hairS, { edge: 0.5, mid: c.hair,
    post: `{ float a = vHP.x * 46.0 + sin(vHP.z * 30.0 + vHP.y * 20.0) * 0.8; float st = abs(fract(a) - 0.5); float brk = fract(sin(floor(a) * 12.9898) * 43758.5); if (st < 0.05 && brk > 0.5 && vHP.z > -0.08) col *= 0.8;
      vec3 V = normalize(cameraPosition - vWPos); float hl = pow(max(dot(N, normalize(uSunL + V)), 0.0), 24.0); if (hl > 0.7 && st > 0.12 && st < 0.3) col = mix(col, col * 1.5 + 0.06, 0.6); }` });
  hairM.vertexShader = hairM.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vHP;').replace('vUv = uv;', 'vUv = uv; vHP = position;'); hairM.fragmentShader = hairM.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vHP;');
  const cran = [S.ellipsoid([0, 0.1, -0.012], [0.08, 0.094, 0.099], 'h', 0.02), S.ellipsoid([0, 0.045, -0.055], [0.067, 0.05, 0.05], 'h', 0.04)];
  const R = K.rnd(kind.length * 31 + 7);
  if (c.hairStyle === 'curls') for (let i = 0; i < 26; i++) { const th = R() * Math.PI * 2, ph = 0.15 + R() * 1.15; const d = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
    if (d[2] > 0.5 && d[1] < 0.6) continue; cran.push(S.ellipsoid([d[0] * 0.088, 0.1 + d[1] * 0.1, -0.012 + d[2] * 0.1], [0.022, 0.022, 0.022], 'h', 0.01)); }
  if (c.hairStyle === 'tied') { cran.push(S.ellipsoid([0, 0.13, -0.11], [0.03, 0.03, 0.035], 'h', 0.02)); cran.push(S.cone([0, 0.125, -0.13], [0, 0.0, -0.16], 0.022, 0.012, 'h', 0.015)); }   // knot + tail
  if (c.hairStyle === 'bun') cran.push(S.ellipsoid([0, 0.17, -0.07], [0.04, 0.035, 0.04], 'h', 0.02));
  const tress = []; if (c.hairStyle === 'long') { for (const s of [-1, 1]) for (const [x0, z0, x1, z1] of [[0.072, -0.035, 0.088, -0.06], [0.055, -0.07, 0.065, -0.085]]) tress.push(S.cone([s * x0, 0.12, z0], [s * x1, -0.13, z1], 0.024, 0.018, 'h', 0.02));
    tress.push(S.cone([0, 0.12, -0.085], [0, -0.17, -0.1], 0.05, 0.035, 'h', 0.03)); }
  const front = c.hairStyle === 'tied' ? 0.135 : (c.hairStyle === 'curls' ? 0.13 : 0.128);
  // hairline as a continuous function (a constant inside a clip makes shards): front high on the forehead, sides above the ears, low at the nape
  const hl = (x, y, z) => { const ax = Math.abs(x); const fr = front - 0.25 * Math.max(0, ax - 0.03), side = 0.092, back = 0.005; const tf = Math.min(1, Math.max(0, z / 0.06)), tb = Math.min(1, Math.max(0, -z / 0.06));
    const yl = z > 0 ? side + (fr - side) * tf : side + (back - side) * tb; return yl + 0.003 * Math.sin(Math.atan2(x, z) * 13) - y; };
  let hairId = 0; if (c.hairStyle) { const hmesh = K.tagMesh(new THREE.Mesh(S.build(cran, ['h'], { cell: lod ? 0.006 : 0.003, pad: 0.03, offset: c.hairStyle === 'curls' ? 0.004 : 0.006, clip: hl }), hairM)); head.add(hmesh); meshes.push(hmesh); hairId = hmesh.userData.id; }
  if (tress.length) { const tm = new THREE.Mesh(S.build(tress, ['h'], { cell: lod ? 0.006 : 0.004, pad: 0.02 }), hairM); tm.onBeforeRender = (r, sc, cc, g, m) => { m.uniforms.uId.value = hairId; m.uniformsNeedUpdate = true; }; head.add(tm); meshes.push(tm); }   // same ink id as the cap: no seam
  if (c.beard) { const bm = K.toon(c.beardCol, c.beardS, { edge: 0.5, mid: c.beardCol,
      post: `{ float a = vHP.x * 70.0 + sin(vHP.y * 40.0) * 0.6; float st = abs(fract(a) - 0.5); if (st < 0.07) col *= 0.78; }` });
    bm.vertexShader = bm.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vHP;').replace('vUv = uv;', 'vUv = uv; vHP = position;'); bm.fragmentShader = bm.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vHP;');
    const full = c.beard === 'full', bp = [], BE = (ce, r, kk = 0.02) => bp.push(S.ellipsoid(ce, r, 'h', kk)), BC = (a0, b0, r0, r1, kk = 0.015) => bp.push(S.cone(a0, b0, r0, r1, 'h', kk));
    const L = full ? 1 : 0.55;                                                    // full = long grey chief's beard; short = trimmed
    BE([0, -0.04 - 0.02 * L, 0.06], [0.04 + 0.006 * L, 0.035 + 0.035 * L, 0.03 + 0.008 * L], 0.03);   // chin mass
    for (const s2 of [-1, 1]) { BC([s2 * 0.072, 0.05, -0.004], [s2 * 0.05, -0.02, 0.04], 0.012 + 0.006 * L, 0.02 + 0.008 * L, 0.03);   // sideburn -> jaw
      BC([s2 * 0.05, -0.02, 0.04], [s2 * 0.018, -0.04 - 0.02 * L, 0.07], 0.02 + 0.008 * L, 0.024 + 0.006 * L, 0.03);
      BC([s2 * 0.004, 0.019, 0.094], [s2 * 0.045, 0.006, 0.078], 0.009, 0.011, 0.01); }                                              // moustache
    // clip: a smooth elliptical hole for the lips (positive inside removes material) and nothing behind the ears
    const clip = (x, y, z) => Math.max(0.03 - 0.03 * Math.hypot(x / 0.034, (y - 0.002) / 0.013), -0.03 - z);
    const bmesh = K.tagMesh(new THREE.Mesh(S.build(bp, ['h'], { cell: 0.0026, pad: 0.03, clip }), bm)); head.add(bmesh); meshes.push(bmesh); }
  // props
  let kn = null; if (c.knife) { kn = knife(bones.hips, c); kn.position.set(0.13 * h, 0.03 * h, 0.08 * h); kn.rotation.set(0.15, 0.4, Math.PI - 0.25); }
  let wp = null; if (c.weapon) { const wr = J0.wrR[1], el = J0.elR[1], d = [wr[0] - el[0], wr[1] - el[1], wr[2] - el[2]], n = Math.hypot(...d);
    wp = weapon(bones.wrR, c, [d[0] / n * 0.075 * h * c.hand - 0.012 * h, d[1] / n * 0.075 * h * c.hand, d[2] / n * 0.075 * h * c.hand + 0.01 * h]); }
  if (c.necklace && !lod) necklace(bones.chest, c, (J0.neck[1][1] - J0.chest[1][1]) - 0.035 * h, 0.075 * h * c.w);
  // API
  const set = (P = {}) => { for (const [k, v] of Object.entries(P)) if (bones[k]) bones[k].rotation.set(v[0] || 0, v[1] || 0, v[2] || 0); if (P.y !== undefined) bones.hips.position.y = P.y; };
  const curl = (L, a = 1, thumb = a) => { const s = L === 'L' ? -1 : 1; for (const [n] of FING) for (let k = 0; k < 3; k++) bones[n + k + L].rotation.set(0, 0, -s * a * [1.5, 1.45, 0.55][k]);
    bones['th0' + L].rotation.set(thumb * 0.35, 0, -s * thumb * 0.95); bones['th1' + L].rotation.set(thumb * 0.25, 0, -s * thumb * 0.3); bones['th2' + L].rotation.set(thumb * 0.2, 0, -s * thumb * 0.2); };
  let E0 = ''; const face = (E = {}) => { const k = JSON.stringify(E); if (k === E0) return; E0 = k; drawFace(fc, c, E); ft.needsUpdate = true; };
  face({}); if (wp) curl('R', 1, 0.9);
  const ground = (gy = 0) => { root.updateMatrixWorld(true); let lo = 1e9; for (const n of ['anL', 'anR', 'toeL', 'toeR']) { const p = new THREE.Vector3(); bones[n].getWorldPosition(p); lo = Math.min(lo, p.y - (n.startsWith('toe') ? 0.01 : 0.07 * h)); }
    root.position.y += gy - lo; root.updateMatrixWorld(true); };
  const wet = v => { skin.uniforms.uWet.value = v; };
  return { root, J: bones, head, set, curl, face, ground, meshes, c, skin, knife: kn, weapon: wp, wet, H: 1.45 * h };
}

// ---------- poses (radians per bone; combine with set(), override per shot)
/** ASSETS.md signature: tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman'|'mother'|'crowdM'|'crowdF'|'crowdKid'|'warrior', opts) -> the person() object */
export function tribesman(scene, kind, opts = {}) { return person(scene, kind === 'old_woman' ? 'oldwoman' : kind, opts); }

export const POSES = {
  stand: { shL: [0.05, 0, 0.17], shR: [0.05, 0, -0.17], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0] },
  // warrior at rest: right forearm forward so the spear (or club) stands upright beside him
  holdSpear: { shL: [0.05, 0, 0.17], shR: [0.15, 0, -0.12], elL: [-0.15, 0, 0], elR: [-1.45, 0, 0], wrR: [0.1, 0, 0] },
  // sitting on the floor, legs crossed (Nalu sitting down in front of Kirito; the crowd)
  sitCross: { y: 0.16, spine: [0.12, 0, 0], chest: [0.05, 0, 0], neck: [-0.1, 0, 0], shL: [0.35, 0, 0.1], shR: [0.35, 0, -0.1], elL: [-1.1, 0, 0], elR: [-1.1, 0, 0],
              hipL: [-1.45, 0.0, 0.9], hipR: [-1.45, 0.0, -0.9], knL: [2.4, 0, 0], knR: [2.4, 0, 0], anL: [0.2, 0, 0], anR: [0.2, 0, 0] },
  // sitting on an edge, legs hanging (cave mouth)
  sitEdge: { y: 0.0, spine: [0.1, 0, 0], shL: [0.2, 0, 0.15], shR: [0.2, 0, -0.15], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], hipL: [-1.5, 0, 0.05], hipR: [-1.5, 0, -0.05], knL: [1.45, 0, 0], knR: [1.45, 0, 0] },
  kneel: { y: 0.42, spine: [0.15, 0, 0], shL: [0.3, 0, 0.1], shR: [0.3, 0, -0.1], elL: [-0.6, 0, 0], elR: [-0.6, 0, 0], hipL: [-0.3, 0, 0], hipR: [-0.3, 0, 0], knL: [2.5, 0, 0], knR: [2.5, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] },
  // swimming horizontally (set root rotation.x = -PI/2 to lie along +Z)
  swim: { shL: [-2.6, 0, 0.3], shR: [-2.6, 0, -0.3], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], hipL: [0.15, 0, 0.05], hipR: [-0.1, 0, -0.05], knL: [0.3, 0, 0], knR: [0.2, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0], neck: [-0.5, 0, 0] },
};

/** a crowd: n people from a few built variants (cloned skeletons share the meshes' geometry). place(i) -> {pos:[x,y,z], yaw, pose} */
export function crowd(scene, n, place, kinds = ['crowdM', 'crowdF', 'crowdKid', 'crowdM', 'crowdF']) {
  const out = []; for (let i = 0; i < n; i++) { const k = kinds[i % kinds.length], P = person(scene, k, { lod: true }); const q = place(i, k) || {};
    P.root.position.set(...(q.pos || [0, 0, 0])); P.root.rotation.y = q.yaw || 0; if (q.pose) P.set(q.pose); if (!q.noGround) P.ground(q.pos ? q.pos[1] : 0); out.push(P); }
  return out;
}
