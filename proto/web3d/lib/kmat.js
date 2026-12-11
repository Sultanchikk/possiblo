// Kirito's material transformation (absorb_touch), shared by every chunk: //#include lib/kmat.js after the scene's setup.
// kmatChar(ch) once after makeChar('K'); per frame: setMat(name, prev); SPREAD.uOrigin = contact point; SPREAD.uRadius = front (m, 0 = none, 2.1 = whole body);
// SPREAD.uSeam = 1 while spreading; faceMaterial(ch, u, name) turns the eyes. prev = the material he already is (or null = his own colours).
// Back to skin (Lilia's touch): setMat('skin', 'brass') and grow uRadius from her touch: inside the front he is himself again, outside still brass.
// One SPREAD per scene: one transforming character at a time. Materials: steel brass glass diamond tungsten meteor rubber ice wood concrete.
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
  vec2 pt = kpat(P, vWPos, n); float aa = fwidth(lf) * 1.5; vec3 c = mix(mix(S, Mi, smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf)), B, smoothstep(uStep - aa, uStep + aa, lf)); c *= pt.x;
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
      float aa = fwidth(lf) * 1.5, kB = smoothstep(uStep - aa, uStep + aa, lf), kM = smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf);
      vec3 cc = mix(uHasMid > 0.5 ? mix(uShade, uMid, kM) : uShade, uBase, kB);
      cc *= diffuseColor.rgb;
      vec3 nn = normalize(vNormal), vv = normalize(vViewPosition);
      float fr = 1.0 - abs(dot(nn, vv));
      cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      vec3 own = cc;
      if (uPPat >= 0) cc = mix(cc, kshade(uPB, uPM, uPS, uPSpec, uPSpecK, uPPat, lf, nn, vv, fr, uPEnv), uCoat);
      float d = distance(vWPos, uOrigin) + (vn(vWPos * 22.0) - 0.5) * 0.05;
      float mk = (1.0 - smoothstep(uRadius - 0.012, uRadius + 0.012, d)) * uCoat;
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
  ch.faceMats[0].color.copy(ch.faceBase[0]).lerp(hex(A.b), u); ch.faceMats[1].color.copy(ch.faceBase[1]).lerp(hex(A.s), u * 0.8);
}

function handTip(ch) { const f = ch.o.f0bR; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(0.04)); }   // tip of the right index finger

// ---------------------------------------------------------------- KIRITO'S MARKS (shots/BIBLE.md "The marks"): the pieces every material leaves on him for good
// const MK = kmatMarks(KC, ['freckle', 'glassNail', 'knuckle', 'bark']);   once, after kmatChar(KC)
// per frame, after poseChar(KC, t):  MK.update(rig('K', story(t)), { sleevesUp, show })
//   freckle  brass freckle on the back of the left wrist (age 6 on); glassNail  clear left index nail; knuckle  red rubber knuckle (left ring finger);
//   bark  bark patch outside the left elbow (only seen with sleevesUp: forearms bare, a hoodie roll at each elbow); MK.moss: 9 sprouts for the rain time-lapse (scene animates them).
// Marks only show on a bare hand (setBare). MK.meshes lists every mesh (add them to a group if the scene squashes Kirito). Later marks (steel shoulder, diamond chip, tungsten stripe) go here too.
function kmatMarks(ch, list) {
  const o = ch.o, has = n => list.includes(n), MK = { meshes: [] }, add = m => { MK.meshes.push(m); return m; };
  const tm = (b, s, x = {}) => toon(b, s, Object.assign({ rim: '#ffe2c0', rimAmt: 0.6 }, x));
  const SKINM = o.neck.material, FAM = { L: o.faL.material, R: o.faR.material };
  if (has('glassNail')) { o.nl0L.material = toon('#d8f4ff', '#6ab0cc', { rim: '#ffffff', rimAmt: 1.0, mid: '#a8dcef' }); o.nl0L.scale.set(1.15, 1.15, 1.4); }
  if (has('knuckle')) MK.knuckle = add(M(geo(...ellipGeo(0.019, 0.019, 0.016, 16, 10)), tm('#e0503e', '#6e1810', { rim: '#ffd0c4', rimAmt: 0.9, mid: '#ac2e24' }), 0.003));
  if (has('freckle')) MK.freckle = add(M(geo(...ellipGeo(0.014, 0.011, 0.004, 14, 8)), tm('#ffd060', '#8a5a10', { rim: '#fff3c4', rimAmt: 1 }), 0.002));
  if (has('bark')) { const barkT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#7a5232'; c.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(30,16,6,${0.5 + r() * 0.4})`; c.lineWidth = 2 + r() * 3; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.bezierCurveTo(x + (r() - 0.5) * 30, h * 0.3, x + (r() - 0.5) * 30, h * 0.7, x + (r() - 0.5) * 20, h); c.stroke(); } });
    MK.bark = add(M(geo(...ellipGeo(0.055, 0.045, 0.012, 18, 10, (x, y, z) => [x, y, z * (1 + 0.6 * Math.sin(x * 120) * Math.sin(y * 90))])), toon('#ffffff', '#3a2414', { map: barkT, rimAmt: 0.4, mid: '#8a6a4a' }), 0.003));
    MK.moss = []; for (let i = 0; i < 9; i++) MK.moss.push(add(M(geo(...ellipGeo(0.007, 0.007, 0.011, 8, 6)), tm('#7ac04a', '#2a5a14', { rim: '#e8ffc0' }), 0.0015))); }
  MK.roll = add(M(new THREE.TorusGeometry(0.068, 0.03, 10, 24), o.cuffL.material, 0.006)); MK.rollR = add(M(new THREE.TorusGeometry(0.068, 0.03, 10, 24), o.cuffL.material, 0.006));
  MK.update = (J, opt = {}) => { const bareL = o.bareL, show = opt.show !== false, up = !!opt.sleevesUp, bz = V3(0, 0, 1).applyQuaternion(o.glL.quaternion), d = J.wrL.clone().sub(J.elL).normalize();
    if (MK.knuckle) { MK.knuckle.position.copy(o.f2bL.position.clone().addScaledVector(bz, 0.008)); MK.knuckle.quaternion.copy(o.glL.quaternion); MK.knuckle.visible = bareL && show; }
    if (MK.freckle) { MK.freckle.position.copy(J.wrL.clone().addScaledVector(d, 0.004).addScaledVector(bz, 0.034)); MK.freckle.quaternion.copy(o.glL.quaternion); MK.freckle.visible = bareL && show; }
    for (const [s, roll] of [['L', MK.roll], ['R', MK.rollR]]) { o['fa' + s].material = up ? SKINM : FAM[s]; if (up) o['cuff' + s].visible = false;
      roll.visible = up; if (up) { const e = J['el' + s], dd = J['wr' + s].clone().sub(e).normalize(); roll.position.copy(e.clone().addScaledVector(dd, 0.03)); roll.quaternion.setFromUnitVectors(ZUP, dd); } }
    if (MK.bark) { const side = ap(J.Mc, 0, 1, 0), n = side.clone().addScaledVector(d, -side.dot(d)).normalize(); MK.bark.position.copy(J.elL.clone().addScaledVector(d, 0.075).addScaledVector(n, 0.05)); MK.bark.quaternion.setFromUnitVectors(ZUP, n); MK.bark.visible = up && show; }
    return J; };
  MK.hide = () => { for (const m of MK.meshes) m.visible = false; };
  return MK;
}
