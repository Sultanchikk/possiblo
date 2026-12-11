// Kirito's material look (lead, film absorb_touch): he pulls the right glove off, touches a steel bar, steel floods out from the
// fingertips over skin and clothes with a glowing seam; then quick cuts through the film's materials, each a fast re-flood from the hand.
// The material system (KMAT) is meant to move into core/engine.js once the user approves the look.
scene.background = hex('#0d0a12'); scene.fog = new THREE.FogExp2(hex('#1a1424'), 0.06);
K_BLIND = false; K_BAND = false; CALM = 1;
HOME.K = [V3(0, 0, 0), 0.0];
const STAND = P({ cL: 0.45, cR: 0.45, hz: 0.85, lean: 0.04, twist: 0.0, hp: 0.04, hyw: 0, LF: [0.06, 0.13], RF: [-0.05, -0.13], LH: [0.05, 0.27, 0.8], RH: [0.05, -0.27, 0.8],
  poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1], idle: 1 });
const PULL0 = add(STAND, { cL: 0.85, cR: 0.2, prR: 0.9, LH: [0.3, -0.02, 1.08], RH: [0.32, -0.14, 1.02], twist: -0.1, hp: 0.22, lean: 0.08, poleL: [-0.4, 0.3, -1], poleR: [-0.4, -0.5, -1] });
const PULL1 = add(PULL0, { LH: [0.22, 0.3, 1.0], RH: [0.33, -0.16, 1.0] });
const REACH = add(STAND, { cR: 0.8, ixR: 1, prR: 1.45, wfR: 0.75, RH: [0.43, -0.31, 1.05], LH: [0.06, 0.27, 0.82], twist: -0.22, lean: 0.14, hyw: -0.25, hp: 0.2, LF: [0.1, 0.13], RF: [-0.02, -0.16], poleR: [-0.3, -1, -0.5] });
const HOLD = add(REACH, { hp: 0.02, hyw: -0.05, lean: 0.1 });
KEYS = { K: [[0, STAND], [0.35, STAND], [0.6, PULL0, 'out'], [0.95, PULL1, 'out'], [1.25, STAND], [1.7, REACH, 'io'], [2.0, REACH], [3.4, HOLD, 'io'], [10, HOLD]] };
K_FACE = [[[0, 'calm'], [2.05, 'shock', 0.12], [3.6, 'calm', 0.4], [5.0, 'smug', 0.3]], [1.1, 3.9, 6.4, 8.6], [[0.3, 0.2, -0.3], [1.3, 0.7, -0.6], [3.7, 0.3, 0], [6.0, 0.5, 0.1]]];

// ---------------------------------------------------------------- KMAT: material palettes (cel base / mid / shade, spec, spec size, pattern)
const KMAT = {
  skin:     null,
  steel:    { b: '#aeb8c6', m: '#6e7888', s: '#2e3440', sp: '#ffffff', k: 0.10, pat: 1, e: 0.6 },
  brass:    { b: '#e0a63c', m: '#a56e1e', s: '#55320c', sp: '#fff3c4', k: 0.12, pat: 0, e: 0.55 },
  glass:    { b: '#a8e2ee', m: '#6cb2c6', s: '#2c6278', sp: '#ffffff', k: 0.16, pat: 2, e: 0.3 },
  diamond:  { b: '#e4f4ff', m: '#9cbcdc', s: '#50709c', sp: '#ffffff', k: 0.22, pat: 3, e: 0.25 },
  tungsten: { b: '#7c7e86', m: '#55575f', s: '#26272d', sp: '#d8dbe4', k: 0.05, pat: 4, e: 0.35 },
  meteor:   { b: '#98a0aa', m: '#5e656e', s: '#24282e', sp: '#f4f8ff', k: 0.09, pat: 5, e: 0.5 },
  rubber:   { b: '#e0503e', m: '#ac2e24', s: '#5e1410', sp: '#ffd0c4', k: 0.28, pat: 6, e: 0.0 },
  ice:      { b: '#d2eefc', m: '#94c6e6', s: '#4a84b8', sp: '#ffffff', k: 0.18, pat: 7, e: 0.2 },
  wood:     { b: '#c48a52', m: '#93603a', s: '#55331a', sp: '#f4d0a0', k: 0.0, pat: 8, e: 0 },
  concrete: { b: '#a6a29a', m: '#7a766e', s: '#46433e', sp: '#d8d4cc', k: 0.0, pat: 9, e: 0 },
};
// shared uniforms of one transformation (every part of the character reads the same objects)
const SPREAD = { uOrigin: { value: V3(0, 0, -9) }, uRadius: { value: 0 }, uPat: { value: 1 }, uMB: { value: hex('#ffffff') }, uMM: { value: hex('#ffffff') }, uMS: { value: hex('#ffffff') },
  uSpec: { value: hex('#ffffff') }, uSpecK: { value: 0.1 }, uEnv: { value: 0.5 }, uPEnv: { value: 0 }, uSeam: { value: 1 }, uCloth: { value: 0.88 }, uPrev: { value: 0 } ,
  uPB: { value: hex('#ffffff') }, uPM: { value: hex('#ffffff') }, uPS: { value: hex('#ffffff') }, uPSpec: { value: hex('#ffffff') }, uPSpecK: { value: 0 }, uPPat: { value: -1 } };
const NOISE_GLSL = `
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
  if (P == 3) { vec3 v = vor(w * 26.0); float e = smoothstep(0.0, 0.06, v.y - v.x);                             // diamond: facets + sparkle
    return vec2(0.74 + 0.5 * v.z, step(0.93, v.z) + (1.0 - e) * 0.35); }
  if (P == 4) return vec2(0.86 + 0.18 * vn(w * 70.0), 0.0);                                                      // tungsten: dull, grainy
  if (P == 5) { float a = step(0.88, sin(dot(w, vec3(0.8, 0.5, 0.33)) * 160.0)), b = step(0.88, sin(dot(w, vec3(-0.4, 0.8, 0.45)) * 160.0)),
    c = step(0.9, sin(dot(w, vec3(0.2, -0.6, 0.78)) * 150.0)); return vec2(0.86 + 0.3 * max(a, max(b, c)), 0.0); } // meteorite iron: crosshatch
  if (P == 6) return vec2(1.0, 0.0);                                                                              // rubber
  if (P == 7) { vec3 v = vor(w * 9.0); float k = 1.0 - smoothstep(0.0, 0.025, v.y - v.x); return vec2(1.0 - 0.32 * k, k * 0.0 + step(0.97, v.z) * 0.4); } // ice: cracks
  if (P == 8) { float r = sin(length(w.xy * vec2(3.0, 1.0)) * 90.0 + w.z * 14.0 + vn(w * 6.0) * 8.0); return vec2(0.84 + 0.16 * smoothstep(-0.2, 0.6, r), 0.0); } // wood
  if (P == 9) return vec2(1.0 - 0.38 * step(0.9, vn(w * 110.0)) - 0.08 * vn(w * 13.0), 0.0);                    // concrete: pores
  return vec2(1.0, 0.0); }
`;
// a toon material that can turn into the spread material. U0 = the original palette (toon's userData.U), coat = how much the material takes (skin 1, cloth uCloth)
function kmatMaterial(U0, isCloth) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const U = {}; for (const k in U0) U[k] = { value: U0[k].value.clone ? U0[k].value.clone() : U0[k].value };
  Object.assign(U, SPREAD); U.uCoat = isCloth ? SPREAD.uCloth : { value: 1 };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vWPos;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = `uniform vec3 uBase, uShade, uMid, uRim, uMB, uMM, uMS, uSpec, uOrigin, uPB, uPM, uPS, uPSpec; uniform float uEnv, uPEnv, uHasMid, uRimAmt, uStep, uRadius, uSpecK, uSeam, uCoat, uPSpecK; uniform int uPat, uPPat;
varying vec3 vWPos;\n${NOISE_GLSL}
vec3 kshade(vec3 B, vec3 Mi, vec3 S, vec3 SP, float SK, int P, float lf, vec3 n, vec3 v, float fr, float EV){
  vec2 pt = kpat(P, vWPos, n); vec3 c = lf > uStep ? B : (lf > uStep * 0.4 ? Mi : S); c *= pt.x;
  vec3 rv = reflect(-v, n); float hz = vn(vWPos * 3.0) * 0.12;
  c = mix(c, S * 0.8, EV * step(-0.08 + hz, rv.y) * step(rv.y, 0.22 + hz));            // dark horizon band: reads as polished metal
  c = mix(c, mix(B, SP, 0.5), EV * 0.6 * step(0.55 + hz, rv.y) * step(uStep * 0.5, lf));   // bright sky band
  vec3 L = normalize(vec3(-0.45, 0.6, 0.66)); float sp = dot(reflect(-v, n), L);
  c = mix(c, SP, step(1.0 - SK, sp) * step(0.001, SK) * step(uStep * 0.5, lf));
  c = mix(c, SP, clamp(pt.y, 0.0, 1.0) * step(uStep * 0.4, lf));
  c = mix(c, SP * 0.92, step(0.66, fr) * 0.55 * step(0.001, SK));
  return c; }
` + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float lum0 = max(dot(diffuseColor.rgb, vec3(0.3333)), 0.04);
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159 / lum0;
      vec3 cc = lf > uStep ? uBase : ((uHasMid > 0.5 && lf > uStep * 0.4) ? uMid : uShade);
      cc *= diffuseColor.rgb;
      vec3 nn = normalize(vNormal), vv = normalize(vViewPosition);
      float fr = 1.0 - abs(dot(nn, vv));
      cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      if (uPPat >= 0) cc = mix(cc, kshade(uPB, uPM, uPS, uPSpec, uPSpecK, uPPat, lf, nn, vv, fr, uPEnv), uCoat);
      float d = distance(vWPos, uOrigin) + (vn(vWPos * 22.0) - 0.5) * 0.05;
      float mk = (1.0 - smoothstep(uRadius - 0.012, uRadius + 0.012, d)) * uCoat;
      if (mk > 0.001) cc = mix(cc, kshade(uMB, uMM, uMS, uSpec, uSpecK, uPat, lf, nn, vv, fr, uEnv), mk);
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
  const A = KMAT[name]; SPREAD.uPat.value = A.pat; SPREAD.uMB.value.set(A.b); SPREAD.uMM.value.set(A.m); SPREAD.uMS.value.set(A.s); SPREAD.uSpec.value.set(A.sp); SPREAD.uSpecK.value = A.k; SPREAD.uEnv.value = A.e;
  if (prev && KMAT[prev]) { const B = KMAT[prev]; SPREAD.uPPat.value = B.pat; SPREAD.uPB.value.set(B.b); SPREAD.uPM.value.set(B.m); SPREAD.uPS.value.set(B.s); SPREAD.uPSpec.value.set(B.sp); SPREAD.uPSpecK.value = B.k; SPREAD.uPEnv.value = B.e; }
  else SPREAD.uPPat.value = -1;
}
// eyes take the material once the flood passes the head
function faceMaterial(ch, u, name) {
  const A = name && KMAT[name]; ch.faceMats.forEach((m, i) => m.color.copy(ch.faceBase[i]));
  if (!A || u <= 0) return;
  ch.faceMats[0].color.copy(ch.faceBase[0]).lerp(hex(A.b), u); ch.faceMats[1].color.copy(ch.faceBase[1]).lerp(hex(A.s), u * 0.8);
}

// ---------------------------------------------------------------- set: a dark stone workshop corner (a stage for the look test)
const SET = {};
function buildSet() {
  const r = rng(11);
  const stone = texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const ox = (y % 2) * 64; c.fillStyle = `rgba(30,20,40,${0.05 + r() * 0.12})`; c.fillRect(x * 128 + ox + 4, y * 128 + 4, 120, 120); }
    c.strokeStyle = 'rgba(10,6,16,.6)'; c.lineWidth = 6; for (let y = 0; y <= 8; y++) { c.beginPath(); c.moveTo(0, y * 128); c.lineTo(w, y * 128); c.stroke(); for (let x = 0; x <= 8; x++) { const ox = (y % 2) * 64; c.beginPath(); c.moveTo(x * 128 + ox, y * 128); c.lineTo(x * 128 + ox, y * 128 + 128); c.stroke(); } }
    for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.1})`; c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); } });
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(5, 5);
  const refl = new Reflector(new THREE.PlaneGeometry(14, 14), { textureWidth: W / 2, textureHeight: H / 2, color: 0x8a7a90, clipBias: 0.003 }); refl.position.z = -0.001; scene.add(refl);
  const fm = toon('#4a3a4c', '#1c1420', { rimAmt: 0, map: stone, mid: '#33263a' }); fm.transparent = true; fm.opacity = 0.86;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), fm); fl.receiveShadow = true; scene.add(fl);
  // back walls: brick with an arch, a shelf of jars and tools
  const brick = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 17; x++) { const ox = (y % 2) * 32; c.fillStyle = `rgba(${60 + r() * 40},${30 + r() * 20},${40 + r() * 20},${0.15 + r() * 0.25})`; c.fillRect(x * 64 - ox + 3, y * 32 + 3, 58, 26); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(20,10,20,${0.06 + r() * 0.1})`; c.beginPath(); c.ellipse(r() * w, r() * h, 10 + r() * 40, 6 + r() * 20, 0, 0, 7); c.fill(); } });
  brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(3, 2);
  const wm = toon('#8a5a5a', '#2a1820', { rimAmt: 0, map: brick, mid: '#5a3a42' });
  plane(12, 6, wm, V3(-1.5, 1, 3), V3(1, 0, 0)); plane(12, 6, wm, V3(1, -1.6, 3), V3(0, 1, 0));
  // shelf with jars and a hanging chain
  const wood = toon('#6a4630', '#2a1810', { rim: '#ffb070', rimAmt: 0.6 });
  box(0.3, 2.2, 0.05, wood, [-1.35, 0.5, 1.7]);
  const jarCols = ['#3a6a5a', '#7a5a2a', '#4a4a7a', '#6a3a3a', '#5a6a3a'];
  for (let i = 0; i < 9; i++) { const y = -0.5 + i * 0.22 + r() * 0.05, h2 = 0.12 + r() * 0.12; cyl(0.05 + r() * 0.03, h2, toon(jarCols[i % 5], '#141018', { rim: '#ffd0a0', rimAmt: 0.8 }), [-1.38, y + 0.9, 1.725 + h2 / 2]); }
  for (let i = 0; i < 4; i++) { const y = 0.1 + i * 0.35; box(0.02, 0.03, 0.45, toon('#8a8a94', '#2a2a30', { rim: '#ffd0a0' }), [-1.46, y - 0.4, 1.25], 0.003); box(0.03, 0.12, 0.05, toon('#8a8a94', '#2a2a30'), [-1.46, y - 0.4, 1.02], 0.003); }
  // pedestal (an old anvil stump) with the steel bar
  cyl(0.24, 0.88, toon('#6a4a34', '#24160e', { rim: '#ffb070', rimAmt: 0.6, mid: '#4a3222' }), [0.62, -0.36, 0.44], 0.01, 20);
  const ringM = toon('#3a3640', '#121016', { rim: '#ffd0a0' }); cyl(0.245, 0.04, ringM, [0.62, -0.36, 0.2]); cyl(0.245, 0.04, ringM, [0.62, -0.36, 0.72]);
  SET.bar = cyl(0.028, 0.5, toon('#c2ccd8', '#4c5664', { rim: '#ffffff', rimAmt: 1, mid: '#8d98a8' }), [0.6, -0.33, 0.915], 0.005, 20); SET.bar.rotation.set(0, 0, 0); SET.bar.rotation.x = 0;
  SET.bar.geometry.rotateX(-Math.PI / 2); SET.bar.geometry.rotateZ(Math.PI / 2 - 0.5);
  // the glove that drops
  { const gm = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 }), G0 = new THREE.Group(); scene.add(G0); SET.glove = G0;   // an empty glove: flat palm, limp fingers, open cuff
    const pm = M(geo(...ellipGeo(0.065, 0.066, 0.022, 24, 12)), gm, 0.009); G0.add(pm);
    [[0.038, 0.09, 0.15], [0.013, 0.1, 0.05], [-0.012, 0.093, -0.06], [-0.036, 0.075, -0.18]].forEach(([y, L, a2]) => { const f = M(geo(...capsuleGeo(L, 0.017, 0.015)), gm, 0.007); G0.add(f);
      f.position.set(0.055, y, 0); f.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(a2 * 0.5), Math.sin(a2 * 0.5), -0.12).normalize()); });
    const th = M(geo(...capsuleGeo(0.06, 0.018, 0.016)), gm, 0.007); G0.add(th); th.position.set(0.0, 0.055, 0); th.quaternion.setFromUnitVectors(ZUP, V3(0.5, 0.86, -0.1).normalize());
    const cf = M(geo(...capsuleGeo(0.035, 0.06, 0.066)), gm, 0.008); G0.add(cf); cf.position.set(-0.05, 0, 0); cf.quaternion.setFromUnitVectors(ZUP, V3(-1, 0, 0.05).normalize()); cf.scale.set(1, 0.55, 1); }
  // hanging bulb + dust
  const cord = M(geo(...tubeGeo([V3(1.2, 0.9, 3.5), V3(1.2, 0.9, 2.35)], 0.008, 6)), toon('#141018', '#060408'), 0);
  SET.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), flatM('#fff0c8', 2.6)); SET.bulb.position.set(1.2, 0.9, 2.3); scene.add(SET.bulb);
  cyl(0.11, 0.08, toon('#2a2430', '#0c0a10', { rim: '#ffd0a0' }), [1.2, 0.9, 2.4], 0.004);
  const n = 900, pos = new Float32Array(n * 3); for (let k = 0; k < n; k++) pos.set([r() * 3.4 - 1.4, r() * 3.4 - 1.5, r() * 2.6], k * 3);
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  SET.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: hex('#ffd8a8'), size: 0.012, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(SET.dust);
}
function lighting() {
  const key = new THREE.SpotLight(hex('#ffc890'), 9, 12, 0.55, 0.6, 1.2); key.position.set(1.4, 1.1, 2.6); key.target.position.set(0.2, -0.1, 0.9); scene.add(key); scene.add(key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004;
  const rim = new THREE.SpotLight(hex('#8a9aff'), 10, 12, 0.5, 0.6, 1.2); rim.position.set(-1.6, 1.6, 2.4); rim.target.position.set(0.1, 0, 1.1); scene.add(rim); scene.add(rim.target);
  const low = new THREE.PointLight(hex('#ff7a3a'), 1.6, 4, 1.8); low.position.set(1.0, -1.2, 0.4); scene.add(low);
  const fill = new THREE.DirectionalLight(hex('#5a4a8a'), 0.12); fill.position.set(-2, -3, 2); scene.add(fill);
}

// ---------------------------------------------------------------- timeline
// [t0, material, previous material, camera]
const CUTS = [[4.4, 'brass', 'steel', 0], [5.2, 'glass', 'brass', 1], [6.0, 'diamond', 'glass', 2], [6.8, 'tungsten', 'diamond', 3], [7.6, 'meteor', 'tungsten', 4], [8.4, 'rubber', 'meteor', 5], [9.2, 'ice', 'rubber', 6]];
const ORBIT = [[0.15, 1.5, 2.7], [1.25, 1.8, 2.5], [0.45, 0.7, 1.8], [0.95, 1.3, 2.4], [-0.05, 1.0, 2.9], [1.45, 0.9, 2.4], [0.7, 1.6, 3.0]];   // [angle, cam height, distance]

let CH, SHOTF = 'none';
function handTip(ch) { const f = ch.o.f0bR; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(0.04)); }
function renderFrame(t) {
  cache.clear(); const ch = CH[0], J = rig('K', t);
  // glove: comes off at 0.78, falls to the floor
  setBare(ch, 'R', t >= 0.78);
  if (t < 0.78) SET.glove.visible = false;
  else { SET.glove.visible = true; const J0 = rig('K', 0.78), p0 = J0.wrR.clone().add(V3(0.02, 0.06, 0)), k = Math.min(t - 0.78, 0.5), z = Math.max(0.025, p0.z - 4.9 * k * k);
    SET.glove.position.set(p0.x + 0.25 * k, p0.y + 0.35 * k, z); SET.glove.rotation.set(1.2 * k * 4, 0.6 * k * 4, 0); if (z <= 0.025) SET.glove.rotation.set(0, 0, 0.9); }
  poseChar(ch, t);
  // the flood
  let name = 'steel', prev = null, u = 0, tc = 2.0, span = 1.6;
  for (const c of CUTS) if (t >= c[0]) { name = c[1]; prev = c[2]; tc = c[0]; span = 0.32; }
  u = clamp((t - tc) / span, 0, 1); setMat(name, prev);
  const org = handTip(ch); SPREAD.uOrigin.value.copy(org);
  SPREAD.uRadius.value = t < 2.0 ? 0 : (span > 1 ? 2.1 * EASE.io(u) ** 1.15 : 2.1 * EASE.out(u));
  SPREAD.uSeam.value = u < 1 ? 1 : 0;
  const headD = J.hc.distanceTo(org); faceMaterial(ch, t < 2 ? 0 : clamp((SPREAD.uRadius.value - headD + 0.1) / 0.25, 0, 1), name);
  // dust drifts
  SET.dust.position.z = (t * 0.03) % 0.2; SET.dust.rotation.z = t * 0.01;
  // cameras
  let lens = 35, roll = 0;
  if (t < 2.0) { const k = EASE.io(t / 2); look(V3(2.4 - 0.3 * k, 1.5 - 0.15 * k, 0.85), V3(0.25, -0.1, 0.95), 30 + 5 * k); }
  else if (t < 2.75) { const k = (t - 2) / 0.75; look(org.clone().add(V3(0.62 - 0.08 * k, 0.78 - 0.1 * k, 0.22)), org.clone().add(V3(-0.18, 0.08, 0.02)), 30 + 4 * k); }
  else if (t < 4.4) { const k = EASE.io((t - 2.75) / 1.65); look(V3(2.3 - 0.45 * k, 1.35 - 0.2 * k, 0.6 + 0.1 * k), V3(0.15, -0.05, 1.05 + 0.1 * k), 28 + 8 * k, 0.02); }
  else { const i = CUTS.findIndex(c => c[1] === name), o = ORBIT[i], k = (t - tc) / 0.8, a = o[0] + 0.06 * k, rr = o[2] - 0.1 * k;
    look(V3(0.1 + Math.cos(a) * rr, -0.05 + Math.sin(a) * rr, o[1]), V3(0.15, -0.05, i === 2 ? 1.3 : 1.12), i === 2 ? 40 : 30); }
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(Math.floor(t * 30));
}
function grade(seed) {
  bg2.filter = 'brightness(0.75) contrast(2.4) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.65; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,190,130,.32)'); gr.addColorStop(1, 'rgba(120,130,255,.30)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(6,4,12,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed + 1); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
buildSet(); lighting(); CH = [makeChar('K')]; kmatChar(CH[0]);
// fit the reach so the bare index fingertip rests on the top of the steel bar (a few rounds of "measure the tip, move the wrist target")
{ const ax = V3(-Math.sin(Math.PI / 2 - 0.5), Math.cos(Math.PI / 2 - 0.5), 0), c0 = V3(0.6, -0.33, 0.915 + 0.028 + 0.016);
  for (const [K, tk] of [[REACH, 2.0], [HOLD, 5.0]]) for (let it = 0; it < 6; it++) { cache.clear(); setBare(CH[0], 'R', true); poseChar(CH[0], tk); const tip = handTip(CH[0]);
    const q = c0.clone().addScaledVector(ax, clamp(tip.clone().sub(c0).dot(ax), -0.15, 0.15)), dd = q.sub(tip);
    K.RH = [K.RH[0] + dd.x, K.RH[1] + dd.y, K.RH[2] + dd.z];
    if (it === 5) console.log('tip fit error', tk, dd.length().toFixed(4)); } }
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
