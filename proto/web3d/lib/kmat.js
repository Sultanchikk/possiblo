// Kirito's material transformation (absorb_touch), shared by every chunk: //#include lib/kmat.js after the scene's setup.
// kmatChar(ch) once after makeChar('K'); per frame: setMat(name, prev); SPREAD.uOrigin = contact point; SPREAD.uRadius = front (m, 0 = none, 2.1 = whole body);
// SPREAD.uSeam = 1 while spreading; faceMaterial(ch, u, name) keeps the face readable on the material (ink stays black; whites go dark on light materials). prev = the material he already is (or null = his own colours).
// Back to skin (Lilia's touch): setMat('skin', 'brass') and grow uRadius from her touch: inside the front he is himself again, outside still brass.
// One SPREAD per scene: one transforming character at a time. Materials: steel brass glass diamond tungsten meteor rubber ice wood concrete.
// Clothes keep their own colour under a flood (user 2026-12-11: "the hoodie stays purple, the body takes the colour of what he turns into"): uCloth 0. Only skin (head, neck, bare hands, bare forearms) turns.
// ---------------------------------------------------------------- KMAT: material palettes (cel base / mid / shade, spec, spec size, pattern)
const KMAT = {
  skin:     null,
  steel: { b: '#b2bcca', m: '#929cac', s: '#6e7888', sp: '#ffffff', k: 0.06, pat: 1, e: 0.3 },
  brass:    { b: '#e0a63c', m: '#a56e1e', s: '#55320c', sp: '#fff3c4', k: 0.12, pat: 0, e: 0.55 },
  glass:    { b: '#a8e2ee', m: '#6cb2c6', s: '#2c6278', sp: '#ffffff', k: 0.16, pat: 2, e: 0.3 },
  diamond:  { b: '#b8e2ff', m: '#78acdc', s: '#3e6496', sp: '#ffffff', k: 0.12, pat: 3, e: 0.25 },
  tungsten: { b: '#8a8c94', m: '#7c7e86', s: '#6c6e76', sp: '#d8dbe4', k: 0.03, pat: 4, e: 0.08 },
  meteor:   { b: '#33363c', m: '#1e2024', s: '#0b0c0e', sp: '#8e98a8', k: 0.025, pat: 5, e: 0.25 },   // black iron, the silver comes from the crosshatch (bible); small dim spec: a big white disc on the black head read as a third eye (ch-E c11)
  rubber:   { b: '#e0503e', m: '#ac2e24', s: '#5e1410', sp: '#ffd0c4', k: 0.28, pat: 6, e: 0.0 },
  ice:      { b: '#d2eefc', m: '#94c6e6', s: '#4a84b8', sp: '#ffffff', k: 0.18, pat: 7, e: 0.2 },
  wood:     { b: '#c48a52', m: '#93603a', s: '#55331a', sp: '#f4d0a0', k: 0.0, pat: 8, e: 0 },
  concrete: { b: '#a6a29a', m: '#7a766e', s: '#46433e', sp: '#d8d4cc', k: 0.0, pat: 9, e: 0 },
};
// shared uniforms of one transformation (every part of the character reads the same objects)
const SPREAD = { uOrigin: { value: V3(0, 0, -9) }, uRadius: { value: 0 }, uPat: { value: 1 }, uMB: { value: hex('#ffffff') }, uMM: { value: hex('#ffffff') }, uMS: { value: hex('#ffffff') },
  uSpec: { value: hex('#ffffff') }, uSpecK: { value: 0.1 }, uEnv: { value: 0.5 }, uPEnv: { value: 0 }, uSeam: { value: 1 }, uCloth: { value: 0 }, uPrev: { value: 0 } ,
  uPB: { value: hex('#ffffff') }, uPM: { value: hex('#ffffff') }, uPS: { value: hex('#ffffff') }, uPSpec: { value: hex('#ffffff') }, uPSpecK: { value: 0 }, uPPat: { value: -1 },
  uArmA: { value: V3() }, uArmB: { value: V3() }, uArmC: { value: V3() }, uArmR: { value: 0 } };   // uArmR > 0: the front only takes inside the capsule shoulder A - elbow B - fingertip C (an arm turning, not the hip beside it)
const NOISE_GLSL = `
float segD(vec3 p, vec3 a, vec3 b){ vec3 ab = b - a; float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0); return length(p - a - ab * h); }
float h31(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 vor(vec3 x){ vec3 i = floor(x), f = fract(x); float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) for (int c = -1; c <= 1; c++) { vec3 g = vec3(a, b, c), o = vec3(h31(i + g), h31(i + g + 7.1), h31(i + g + 13.7));
    float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; id = h31(i + g + 3.3); } else if (d < d2) d2 = d; }
  return vec3(d1, d2, id); }
// returns brightness multiplier in x, extra highlight (0..1) in y
vec2 kpat(int P, vec3 w, vec3 n){
  if (P == 0) return vec2(0.94 + 0.1 * sin(w.z * 210.0 + vn(w * 9.0) * 5.0), 0.0);                               // brass: soft brushed bands
  if (P == 1) return vec2(0.9 + 0.16 * h31(vec3(floor(w.z * 520.0 + vn(w * 3.0) * 4.0), 1.0, 2.0)), 0.0);      // steel: brushed lines
  if (P == 2) { float s = step(0.955, fract((w.x * 0.7 + w.z + w.y * 0.3) * 7.0)); return vec2(1.0, s * 0.8); } // glass: refraction streaks
  if (P == 3) { vec3 v = vor(w * 16.0); float e = smoothstep(0.0, 0.06, v.y - v.x);                             // diamond: calm large facets + rare sparkle (dense contrasty facets read as a disco ball)
    return vec2(0.86 + 0.26 * v.z, step(0.96, v.z) + (1.0 - e) * 0.26); }
  if (P == 4) return vec2(0.86 + 0.18 * vn(w * 70.0), 0.0);                                                      // tungsten: dull, grainy
  if (P == 5) { float a = step(0.88, sin(dot(w, vec3(0.8, 0.5, 0.33)) * 160.0)), b = step(0.88, sin(dot(w, vec3(-0.4, 0.8, 0.45)) * 160.0)),
    c = step(0.9, sin(dot(w, vec3(0.2, -0.6, 0.78)) * 150.0)); return vec2(0.86 + 0.3 * max(a, max(b, c)), 0.0); } // meteorite iron: crosshatch
  if (P == 6) return vec2(1.0, 0.0);                                                                              // rubber
  if (P == 7) { vec3 v = vor(w * 9.0); float k = 1.0 - smoothstep(0.0, 0.025, v.y - v.x); return vec2(1.0 - 0.32 * k, k * 0.0 + step(0.97, v.z) * 0.4); } // ice: cracks
  if (P == 8) { float r = sin(length(w.xy * vec2(3.0, 1.0)) * 90.0 + w.z * 14.0 + vn(w * 6.0) * 8.0); return vec2(0.84 + 0.16 * smoothstep(-0.2, 0.6, r), 0.0); } // wood
  if (P == 10) { float r = smoothstep(0.55, 0.8, sin(dot(w.xy, vec2(0.7, 0.7)) * 110.0)); return vec2(0.78 + 0.1 * vn(w * 60.0) + 0.24 * r, 0.0); } // cast iron: radiator fins + sand-cast grain
  if (P == 9) return vec2(1.0 - 0.38 * step(0.9, vn(w * 110.0)) - 0.08 * vn(w * 13.0), 0.0);                    // concrete: pores
  return vec2(1.0, 0.0); }
`;
// a toon material that can turn into the spread material. U0 = the original palette (toon's userData.U), coat = how much the material takes (skin 1, cloth uCloth)
function kmatMaterial(U0, isCloth) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const U = {}; for (const k in U0) U[k] = { value: U0[k].value && U0[k].value.clone ? U0[k].value.clone() : U0[k].value };
  Object.assign(U, SPREAD); U.uCoat = isCloth ? SPREAD.uCloth : { value: 1 };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vWPos;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = `uniform vec3 uBase, uShade, uMid, uRim, uMB, uMM, uMS, uSpec, uOrigin, uPB, uPM, uPS, uPSpec; uniform vec3 uArmA, uArmB, uArmC; uniform float uArmR; uniform float uEnv, uPEnv, uHasMid, uRimAmt, uStep, uRadius, uSpecK, uSeam, uCoat, uPSpecK; uniform int uPat, uPPat;
varying vec3 vWPos;\n${NOISE_GLSL}
vec3 kshade(vec3 B, vec3 Mi, vec3 S, vec3 SP, float SK, int P, float lf, vec3 n, vec3 v, float fr, float EV){
  vec2 pt = kpat(P, vWPos, n); float aa = fwidth(lf) * 1.5; vec3 c = mix(mix(S, Mi, smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf)), B, smoothstep(uStep - aa, uStep + aa, lf)); c *= pt.x;
  vec3 rv = reflect(-v, n); float hz = vn(vWPos * 3.0) * 0.12;
  c = mix(c, S * 0.8, EV * 0.8 * step(0.02 + hz, rv.y) * step(rv.y, 0.12 + hz));       // thin dark horizon band: polished metal (a wide band read as a dark visor across the head: ch-C c05)
  c = mix(c, mix(B, SP, 0.5), EV * 0.6 * step(0.55 + hz, rv.y) * step(uStep * 0.5, lf));   // bright sky band
  vec3 L = normalize(vec3(-0.45, 0.6, 0.66)); float sp = dot(reflect(-v, n), L);
  c = mix(c, SP, step(1.0 - SK, sp) * step(0.001, SK) * step(uStep * 0.5, lf));
  c = mix(c, SP, clamp(pt.y, 0.0, 1.0) * step(uStep * 0.4, lf));
  c = mix(c, SP * 0.92, step(0.78, fr) * 0.55 * step(0.001, SK));   // thin rim: a wide bright ring around the shaded middle framed it as a dark visor (ch-C c05)
  return c; }
` + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float lum0 = max(dot(diffuseColor.rgb, vec3(0.3333)), 0.04);
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159 / lum0;
      float aa = fwidth(lf) * 1.5, kB = smoothstep(uStep - aa, uStep + aa, lf), kM = smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf);
      vec3 cc = mix(uHasMid > 0.5 ? mix(uShade, uMid, kM) : uShade, uBase, kB);
      cc *= diffuseColor.rgb;
      #ifdef FLAT_SHADED
      vec3 nn = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      #else
      vec3 nn = normalize(vNormal);
      #endif
      vec3 vv = normalize(vViewPosition);
      float fr = 1.0 - abs(dot(nn, vv));
      cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      vec3 own = cc;
      float outArm = uArmR > 0.0 ? step(uArmR, min(segD(vWPos, uArmA, uArmB), segD(vWPos, uArmB, uArmC))) : 0.0;   // 1 outside the arm capsule
      if (uPPat >= 0) cc = mix(cc, kshade(uPB, uPM, uPS, uPSpec, uPSpecK, uPPat, lf, nn, vv, fr, uPEnv), uCoat * (1.0 - outArm));   // with the capsule on, prev is the arm's material too
      float d = distance(vWPos, uOrigin) + (vn(vWPos * 22.0) - 0.5) * 0.05;
      if (outArm > 0.5) d = 1e3;
      float mk = (1.0 - smoothstep(uRadius - 0.012, uRadius + 0.012, d)) * (uPat < 0 ? 1.0 : uCoat);   // back to skin restores cloth fully (no steel streaks left on jeans)
      if (mk > 0.001) cc = mix(cc, uPat < 0 ? own : kshade(uMB, uMM, uMS, uSpec, uSpecK, uPat, lf, nn, vv, fr, uEnv), mk);
      float seam = (1.0 - smoothstep(0.0, 0.022, abs(d - uRadius))) * step(0.02, uRadius) * uSeam * uCoat;
      cc = mix(cc, uSpec * 1.5 + vec3(0.25, 0.2, 0.1), seam);
      outgoingLight = cc;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'kmat';
  return m;
}
const SKIN_PARTS = ['head', 'neck'];
function kmatChar(ch) {
  const conv = new Map(), kc = (m, cloth) => { if (!conv.has(m)) conv.set(m, kmatMaterial(m.userData.U, cloth)); return conv.get(m); };
  for (const k in ch.o) { const ob = ch.o[k]; if (!ob || !ob.isMesh || !ob.material || !ob.material.userData || !ob.material.userData.U) continue;
    if (ob.userData.mats) { ob.userData.mats = { glove: kc(ob.userData.mats.glove, true), bare: kc(ob.userData.mats.bare, false) }; ob.material = ob.userData.mats.glove; }
    else ob.material = kc(ob.material, !SKIN_PARTS.includes(k) && !/^nl/.test(k)); }
  ch.faceMats = FACE_MATS.map(m => m.clone()); ch.o.face.material = ch.faceMats; ch.faceBase = ch.faceMats.map(m => m.color.clone());
}
function setMat(name, prev) {
  if (name === 'skin') { SPREAD.uPat.value = -1; SPREAD.uSpec.value.set('#fff2d8'); }
  const A = KMAT[name] || KMAT.steel; if (name !== 'skin') { SPREAD.uPat.value = A.pat; SPREAD.uMB.value.set(A.b); SPREAD.uMM.value.set(A.m); SPREAD.uMS.value.set(A.s); SPREAD.uSpec.value.set(A.sp); SPREAD.uSpecK.value = A.k; SPREAD.uEnv.value = A.e; }
  if (prev && KMAT[prev]) { const B = KMAT[prev]; SPREAD.uPPat.value = B.pat; SPREAD.uPB.value.set(B.b); SPREAD.uPM.value.set(B.m); SPREAD.uPS.value.set(B.s); SPREAD.uPSpec.value.set(B.sp); SPREAD.uPSpecK.value = B.k; SPREAD.uPEnv.value = B.e; }
  else SPREAD.uPPat.value = -1;
}
// eyes take the material once the flood passes the head
function faceMaterial(ch, u, name) {
  const A = name && KMAT[name]; ch.faceMats.forEach((m, i) => m.color.copy(ch.faceBase[i]));
  if (!A || u <= 0) return;
  // the features keep full contrast on every material (critics: tinted eyes made the head an empty helmet / a disco ball):
  // pupils, brows and ink stay black; eye whites stay white on dark and mid materials and turn dark ink on light ones (diamond, glass, ice, steel), where white would vanish
  const B = hex(A.b), lum = 0.3 * B.r + 0.59 * B.g + 0.11 * B.b;
  if (lum > 0.55) ch.faceMats[0].color.copy(ch.faceBase[0]).lerp(hex('#1c2238'), u);
}

function handTip(ch) { const f = ch.o.f0bR; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(0.04)); }   // tip of the right index finger

