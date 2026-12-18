// web3d core: renderer, cel materials, ink outlines, geometry, characters (makeChar), IK, rig, faces, posing, camera, post canvases.
// Built into every scene page by render3d.mjs (core + scenes/<name>.js). Scenes ASSIGN the defaults below, they never redeclare them.

const W = 1920, H = 1080, FPS = 30;
let DUR = 10.0;   // a scene sets its own length: DUR = 42.5;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, u) => a + (b - a) * u;
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hex = h => new THREE.Color(h);

// ---------------------------------------------------------------- renderer + 2D output
const gl = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
gl.setSize(W, H, false); gl.setPixelRatio(1);
gl.outputColorSpace = THREE.SRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const scene = new THREE.Scene(); scene.background = hex('#101018'); scene.fog = new THREE.FogExp2(hex('#202030'), 0.02);   // scenes set their own
const cam = new THREE.PerspectiveCamera(40, W / H, 0.08, 200); cam.up.set(0, 0, 1);

// ---------------------------------------------------------------- materials: cel (base/mid/shade by light) + lit-side rim, ink hull
function toon(base, shade, o = {}) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, map: o.map || null });
  const U = { uBase: { value: hex(base) }, uShade: { value: hex(shade) }, uMid: { value: hex(o.mid || shade) }, uHasMid: { value: o.mid ? 1 : 0 },
    uRim: { value: hex(o.rim || '#ffd9a8') }, uRimAmt: { value: o.rimAmt ?? 0.8 }, uStep: { value: o.step ?? 0.3 } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = 'uniform vec3 uBase, uShade, uMid, uRim; uniform float uHasMid, uRimAmt, uStep;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float lum0 = max(dot(diffuseColor.rgb, vec3(0.3333)), 0.04);
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159 / lum0;
      float aa = fwidth(lf) * 1.5, kB = smoothstep(uStep - aa, uStep + aa, lf), kM = smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf);   // 1-2 px anti-aliased cel steps (bx-fx request 5)
      vec3 cc = mix(uHasMid > 0.5 ? mix(uShade, uMid, kM) : uShade, uBase, kB);
      cc *= diffuseColor.rgb;
      #ifdef FLAT_SHADED
      vec3 nrmF = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));   // geometry without normals: three.js compiles it flat-shaded, no vNormal
      #else
      vec3 nrmF = normalize(vNormal);
      #endif
      float fr = 1.0 - abs(dot(nrmF, normalize(vViewPosition)));
      cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      outgoingLight = cc;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'toon';
  m.userData.U = U;   // palette, readable by scenes (e.g. material swaps)
  return m;
}
const flatM = (c, k = 1) => new THREE.MeshBasicMaterial({ color: hex(c).multiplyScalar(k) });
const INKC = hex('#0c0712');
function inkMat(w) {
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { w: { value: w }, ink: { value: INKC } }]), fog: true, side: THREE.BackSide,
    vertexShader: `uniform float w;\n#include <fog_pars_vertex>\nvoid main(){ vec4 p = vec4(position + normal * w, 1.0);\n#ifdef USE_INSTANCING\n p = instanceMatrix * p;\n#endif\n vec4 mvPosition = modelViewMatrix * p; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader: `uniform vec3 ink;\n#include <fog_pars_fragment>\nvoid main(){ gl_FragColor = vec4(ink, 1.0);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}`,
  });
}
// a mesh with an ink hull sharing its geometry
function M(geo, mat, ol = 0.011, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = true; m.matrixAutoUpdate = true;
  if (ol > 0) { const h = new THREE.Mesh(geo, inkMat(ol)); m.add(h); }
  scene.add(m); return m;
}

// ---------------------------------------------------------------- geometry builders (Z axis = length)
function geo(vs, fs) {
  const g2 = new THREE.BufferGeometry(); const p = new Float32Array(vs.length * 3); vs.forEach((v, i) => { p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z; });
  const idx = []; for (const f of fs) { idx.push(f[0], f[1], f[2]); if (f.length === 4) idx.push(f[0], f[2], f[3]); }
  g2.setAttribute('position', new THREE.BufferAttribute(p, 3)); g2.setIndex(idx); g2.computeVertexNormals(); return g2;
}
function setGeo(mesh, vs, fs, mi) {
  const G = mesh.geometry; const p = new Float32Array(vs.length * 3); vs.forEach((v, i) => { p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z; });
  let order = fs.map((f, i) => i); if (mi) order.sort((a, b) => mi[a] - mi[b]);
  const idx = []; G.clearGroups(); let start = 0, cur = null;
  for (const i of order) {
    const f = fs[i], m = mi ? mi[i] : 0;
    if (mi && m !== cur) { if (cur !== null) G.addGroup(start, idx.length - start, cur); cur = m; start = idx.length; }
    idx.push(f[0], f[1], f[2]); if (f.length === 4) idx.push(f[0], f[2], f[3]);
  }
  if (mi && cur !== null) G.addGroup(start, idx.length - start, cur);
  G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setIndex(idx); G.computeVertexNormals(); G.computeBoundingSphere();
  mesh.visible = fs.length > 0;
}
function capsuleGeo(L, r0, r1, seg = 18, cap = 6) {
  const vs = [V3(0, 0, -r0)], fs = [], rings = [];
  for (let i = 1; i <= cap; i++) { const a = -Math.PI / 2 + Math.PI / 2 * i / cap; rings.push([r0 * Math.cos(a), r0 * Math.sin(a)]); }
  for (let i = 1; i <= cap; i++) { const a = Math.PI / 2 * i / cap; rings.push([r1 * Math.cos(a), L + r1 * Math.sin(a)]); }
  const nr = rings.length - 1;
  for (let k = 0; k < nr; k++) for (let j = 0; j < seg; j++) { const b = 2 * Math.PI * j / seg; vs.push(V3(rings[k][0] * Math.cos(b), rings[k][0] * Math.sin(b), rings[k][1])); }
  const top = vs.length; vs.push(V3(0, 0, L + r1));
  for (let j = 0; j < seg; j++) fs.push([0, 1 + (j + 1) % seg, 1 + j]);
  for (let k = 0; k < nr - 1; k++) for (let j = 0; j < seg; j++) { const a = 1 + k * seg + j, b = 1 + k * seg + (j + 1) % seg; fs.push([a, b, b + seg, a + seg]); }
  for (let j = 0; j < seg; j++) fs.push([1 + (nr - 1) * seg + j, 1 + (nr - 1) * seg + (j + 1) % seg, top]);
  return [vs, fs];
}
function ellipGeo(a, b, c, seg = 28, rings = 16, squash = null, off = [0, 0, 0]) {
  const vs = [V3(off[0], off[1], off[2] - c)], fs = [];
  for (let i = 1; i < rings; i++) { const th = -Math.PI / 2 + Math.PI * i / rings;
    for (let j = 0; j < seg; j++) { const ph = 2 * Math.PI * j / seg; let x = a * Math.cos(th) * Math.cos(ph), y = b * Math.cos(th) * Math.sin(ph), z = c * Math.sin(th); if (squash) [x, y, z] = squash(x, y, z); vs.push(V3(x + off[0], y + off[1], z + off[2])); } }
  const top = vs.length; vs.push(V3(off[0], off[1], off[2] + c));
  for (let j = 0; j < seg; j++) fs.push([0, 1 + (j + 1) % seg, 1 + j]);
  for (let i = 0; i < rings - 2; i++) for (let j = 0; j < seg; j++) { const p = 1 + i * seg + j, q = 1 + i * seg + (j + 1) % seg; fs.push([p, q, q + seg, p + seg]); }
  for (let j = 0; j < seg; j++) fs.push([1 + (rings - 2) * seg + j, 1 + (rings - 2) * seg + (j + 1) % seg, top]);
  return [vs, fs];
}
function tubeGeo(pts, r, seg = 10, rf = null) {
  const vs = [], fs = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const d = pts[Math.min(i + 1, n - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
    const a = Math.abs(d.z) < 0.9 ? V3(0, 0, 1).cross(d).normalize() : V3(1, 0, 0).cross(d).normalize(), b = d.clone().cross(a);
    const rr = r * (rf ? rf(i / (n - 1)) : 1);
    for (let j = 0; j < seg; j++) { const an = 2 * Math.PI * j / seg; vs.push(pts[i].clone().addScaledVector(a, Math.cos(an) * rr).addScaledVector(b, Math.sin(an) * rr)); }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const p0 = i * seg + j, p1 = i * seg + (j + 1) % seg; fs.push([p0, p1, p1 + seg, p0 + seg]); }
  const c0 = vs.length; vs.push(pts[0].clone()); const c1 = vs.length; vs.push(pts[n - 1].clone());
  for (let j = 0; j < seg; j++) { fs.push([c0, (j + 1) % seg, j]); fs.push([(n - 1) * seg + j, (n - 1) * seg + (j + 1) % seg, c1]); }
  return [vs, fs];
}
const ZUP = V3(0, 0, 1);
function segPlace(ob, a, b) { const d = b.clone().sub(a).normalize(); ob.position.copy(a); ob.quaternion.setFromUnitVectors(ZUP, d); }
function place(ob, pos, R) { ob.position.copy(pos); ob.quaternion.setFromRotationMatrix(R); }
// rotation helpers (Matrix4 used as 3x3)
const Rz = a => new THREE.Matrix4().makeRotationZ(a), Ry = a => new THREE.Matrix4().makeRotationY(a), Rx = a => new THREE.Matrix4().makeRotationX(a);
const mul = (...ms) => ms.reduce((A, B) => A.clone().multiply(B));
const ap = (R, x, y, z) => V3(x, y, z).applyMatrix4(R);

// ---------------------------------------------------------------- characters
const R_HEAD = 0.215;
const DIM = { torso: 0.5, neck: 0.07, shW: 0.15, hipW: 0.085, ua: 0.29, fa: 0.28, th: 0.4, sh: 0.4, ank: 0.075 };
const FACE_MATS = [flatM('#f6f1ea'), flatM('#07040a'), flatM('#3d0f1d'), flatM('#ff7896'), flatM('#8fd4ff'), flatM('#f39ab8'), flatM('#ffd23f'), flatM('#ff3a4a'), flatM('#6a5a86'), flatM('#cfc6bc')];
// Kirito's hands (absorb_touch, user 2026-12-11): a real hand under his white glove. Palm, 4 fingers of 2 bones, a thumb of 2, nails (bare only), a glove cuff (gloved only).
// Every part lives in ch.o (gl = palm, th/th2 = thumb, f<i>a/f<i>b = fingers, nl<i> = nails, gcf = cuff) so material swaps reach it. setBare(ch, 'L'|'R', bool).
const FING = [[0.037, 0.05, 0.036, 0.0165], [0.0125, 0.055, 0.04, 0.0175], [-0.0125, 0.051, 0.037, 0.0168], [-0.036, 0.04, 0.03, 0.015]];   // [across, bone 1, bone 2, radius]
function buildHand(o, s, GL, SKIN, C, E) {
  const keep = (k, m) => { o[k] = m; m.userData.mats = { glove: m.material, bare: SKIN }; };
  keep('gl' + s, E(0.06, 0.064, 0.03, GL, 0.009, (x, y, z) => [x, y, z * (x < 0 ? 1 : 0.85)], [0, 0, 0]));
  FING.forEach(([, a, b, r], i) => { keep('f' + i + 'a' + s, C(a, r, r * 0.95, GL, 0.007)); keep('f' + i + 'b' + s, C(b, r * 0.95, r * 0.88, GL, 0.007)); });
  keep('th' + s, C(0.036, 0.019, 0.018, GL, 0.007)); keep('th2' + s, C(0.032, 0.018, 0.016, GL, 0.007));
  const NAIL = toon('#6a5a86', '#2a2238', { rim: '#e8dcff', rimAmt: 0.8 });
  FING.forEach(([, , , r], i) => { o['nl' + i + s] = E(r * 0.72, r * 0.62, r * 0.25, NAIL, 0.002, null, [0, 0, 0], 14, 8); o['nl' + i + s].visible = false; });
  o['gcf' + s] = C(0.03, 0.068, 0.062, GL, 0.008);
}
function setBare(ch, s, bare) {
  const o = ch.o; o['gl' + s].userData.bare = bare;
  for (const k in o) { const m = o[k]; if (m && m.userData && m.userData.mats && k.endsWith(s) && /^(gl|th|th2|f\da|f\db)[LR]$/.test(k)) m.material = m.userData.mats[bare ? 'bare' : 'glove']; }
  for (let i = 0; i < 4; i++) if (o['nl' + i + s]) o['nl' + i + s].visible = bare;
  if (o['gcf' + s]) o['gcf' + s].visible = !bare;
}
// Show or hide a whole character without undoing the hand state: bare hands keep nails and no cuff, the smear stays per-frame, K_BAND holds (ch-f request 2)
function kirVisible(ch, v) {
  for (const k in ch.o) { const m = ch.o[k]; if (m && m.isObject3D) m.visible = v; }
  if (!v) return; if (ch.o.smear) ch.o.smear.visible = false;
  for (const s of ['L', 'R']) if (ch.o['gl' + s] && ch.o['gl' + s].userData.bare !== undefined) setBare(ch, s, !!ch.o['gl' + s].userData.bare);
  if (ch.who === 'K' && !K_BAND) for (const n of ['band', 'tail1', 'tail2']) if (ch.o[n]) ch.o[n].visible = false;
}
function poseHand(o, s, sd, J, d) {
  const p = J.p, curl = p['c' + s], ix = p['ix' + s], pr = p['pr' + s] || 0, wr = J['wr' + s];
  // basis: X along the forearm, Z = back of the hand (out from the body), Y = thumb side; pronation turns the palm about X
  const X = d.clone(); let Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(X, -Z.dot(X)); if (Z.lengthSq() < 1e-4) Z = ap(J.Mc, 0, 0, 1).addScaledVector(X, -ap(J.Mc, 0, 0, 1).dot(X)); Z.normalize();
  Z.applyAxisAngle(X, -pr * sd);
  const pu = p['pu' + s] || 0; if (pu > 0) { const Zd = V3(0, 0, -1).addScaledVector(X, X.z); if (Zd.lengthSq() > 1e-4) Z.lerp(Zd.normalize(), pu).normalize(); }   // palm up (0..1): back of the hand to the floor (ch-c request 2)
  let Y = Z.clone().cross(X).multiplyScalar(-sd).normalize();
  const wf = p['wf' + s] || 0; if (wf) { const X2 = X.clone().multiplyScalar(Math.cos(wf)).addScaledVector(Z, -Math.sin(wf)); Z.copy(Z.clone().multiplyScalar(Math.cos(wf)).addScaledVector(X, Math.sin(wf))); X.copy(X2); }
  const pc = wr.clone().addScaledVector(X, 0.045);
  o['gl' + s].position.copy(pc); o['gl' + s].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  const bare = !!o['gl' + s].userData.bare, g = bare ? 1 : 1.06;
  FING.forEach(([y0, a, b, r], i) => {
    const c = i === 0 ? curl * (1 - ix) : curl, k1 = c * 1.15, k2 = c * 2.0;
    const p0 = pc.clone().addScaledVector(X, 0.046).addScaledVector(Y, y0 * g * (1 + 0.15 * (1 - curl))).addScaledVector(Z, 0.004);
    const d1 = X.clone().multiplyScalar(Math.cos(k1)).addScaledVector(Z, -Math.sin(k1)).addScaledVector(Y, y0 * (1 - curl) * 1.2).normalize();
    const p1 = p0.clone().addScaledVector(d1, a * g); segPlace(o['f' + i + 'a' + s], p0, p1);
    const d2 = X.clone().multiplyScalar(Math.cos(k1 + k2)).addScaledVector(Z, -Math.sin(k1 + k2)).addScaledVector(Y, y0 * (1 - curl) * 1.2).normalize();
    const p2 = p1.clone().addScaledVector(d2, b * g); segPlace(o['f' + i + 'b' + s], p1, p2);
    const nl = o['nl' + i + s]; if (nl) { const nz = Z.clone().multiplyScalar(Math.cos(k1 + k2)).addScaledVector(X, Math.sin(k1 + k2)).normalize();
      nl.position.copy(p2.clone().addScaledVector(d2, -r * 0.55).addScaledVector(nz, r * 0.78)); nl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d2, nz.clone().cross(d2).normalize(), nz)); }
  });
  const tb = pc.clone().addScaledVector(Y, 0.042).addScaledVector(X, -0.012).addScaledVector(Z, -0.012);
  const tk0 = clamp((curl - 0.65) / 0.27, 0, 1), tk = tk0 * tk0 * (3 - 2 * tk0); // a tight fist tucks the thumb across the curled fingers (else a pointing hand reads as a V)
  const t1d = X.clone().multiplyScalar(0.55 + 0.2 * tk).addScaledVector(Y, 0.75 - 0.35 * curl - 0.45 * tk).addScaledVector(Z, -0.2 - 0.55 * curl - 0.35 * tk).normalize(), t1 = tb.clone().addScaledVector(t1d, 0.036);
  segPlace(o['th' + s], tb, t1);
  const t2d = X.clone().multiplyScalar(0.85).addScaledVector(Y, 0.3 - 0.45 * curl - 0.7 * tk).addScaledVector(Z, -0.25 - 0.5 * curl - 0.2 * tk).normalize(); segPlace(o['th2' + s], t1, t1.clone().addScaledVector(t2d, 0.032));
  segPlace(o['gcf' + s], wr.clone().addScaledVector(X, -0.035), wr.clone().addScaledVector(X, -0.005));
}
function makeChar(who) {
  const o = {};
  const HEAD = toon('#1d1628', '#0b0810', { rim: '#d8c8ff', rimAmt: 0.9 }), SKIN = toon('#1d1628', '#0b0810', { rim: '#c9b8ff', rimAmt: 0.9 });
  let TOP, TOPD, PANT, GL, SHOE, CUFF, rA, rL;
  if (who === 'K') {
    TOP = toon('#7b52dc', '#47289a', { rim: '#ffd2a0', rimAmt: 0.9, mid: '#5e3bb6' }); TOPD = toon('#5b36b0', '#331a72', { rim: '#ffd2a0', rimAmt: 0.7 });
    PANT = toon('#3d4766', '#1f2638', { rim: '#ffd2a0', rimAmt: 0.7 }); GL = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 });
    SHOE = toon('#f4f1f8', '#a29bb8', { rimAmt: 0.3 }); CUFF = toon('#5b36b0', '#331a72', { rimAmt: 0.4 }); rA = 0.056; rL = 0.064;
  } else if (who === 'C') {
    TOP = toon('#2f6a58', '#16362e', { rim: '#ffd8a8', rimAmt: 0.8, mid: '#245246' }); TOPD = toon('#25564a', '#102a24', { rim: '#ffd8a8', rimAmt: 0.6 });
    PANT = toon('#4a4a58', '#1e1e28', { rim: '#ffd8a8', rimAmt: 0.6 }); GL = SKIN; SHOE = toon('#e8e2d8', '#8a8478', { rimAmt: 0.3 }); CUFF = toon('#f2ede6', '#a8a094', { rimAmt: 0.3 }); rA = 0.05; rL = 0.06;
  } else if (who === 'R') {
    TOP = toon('#d9deea', '#8a92ac', { rim: '#ffe8d0', rimAmt: 0.6, mid: '#b4bbcf' }); TOPD = toon('#b8c0d4', '#6a7290', { rimAmt: 0.4 });
    PANT = toon('#22242e', '#0c0d12', { rim: '#c8c0ff', rimAmt: 0.7 }); GL = SKIN; SHOE = toon('#141218', '#050406', { rim: '#c8c0ff', rimAmt: 0.6 }); CUFF = TOP; rA = 0.048; rL = 0.058;
  } else {
    TOP = toon('#26202e', '#0d0a12', { rim: '#ff7a6a', rimAmt: 1.0 }); TOPD = toon('#18131d', '#08060a', { rim: '#ff7a6a', rimAmt: 0.8 });
    PANT = toon('#b01c2c', '#5e0a14', { rim: '#ffc0a8', rimAmt: 0.8 }); GL = toon('#d8222e', '#70101a', { rim: '#ffd8c8', rimAmt: 0.8 });
    SHOE = toon('#1a1620', '#0a080d', { rim: '#ff8a7a', rimAmt: 0.8 }); CUFF = toon('#f2ede6', '#b8b0a4', { rimAmt: 0.3 }); rA = 0.05; rL = 0.06;
  }
  const E = (a, b, c, mat, ol, sq, off, seg, rings) => M(geo(...ellipGeo(a, b, c, seg || 28, rings || 16, sq, off)), mat, ol);
  const C = (L, r0, r1, mat, ol = 0.011) => M(geo(...capsuleGeo(L, r0, r1)), mat, ol);
  o.head = E(R_HEAD, R_HEAD, R_HEAD, HEAD, 0.013, null, [0, 0, 0], 40, 24);
  o.neck = C(DIM.neck + 0.06, 0.03, 0.03, SKIN, 0.008);
  o.chest = E(0.125, 0.175, 0.27, TOP, 0.012, (x, y, z) => [x, y * (0.86 + 0.14 * (z + 0.27) / 0.54), z], [0, 0, 0.25]);
  o.pelvis = E(0.115, 0.15, 0.11, who === 'D' ? PANT : TOPD, 0.011);
  o.hood = E(0.09, 0.15, 0.08, TOPD, 0.009);
  for (const s of ['L', 'R']) {
    o['ua' + s] = C(DIM.ua, rA * 1.05, rA, TOP); o['fa' + s] = C(DIM.fa - 0.05, rA * 0.95, rA * 0.88, TOP);
    o['cuff' + s] = C(0.03, rA * 0.98, rA * 0.98, CUFF, 0.006);
    if (who === 'R' || who === 'C') { o['gl' + s] = E(0.045, 0.04, 0.05, GL, 0.008, null, [0, 0, 0.03]); o['th' + s] = E(0.015, 0.015, 0.02, GL, 0.004); }
    else if (who === 'K') buildHand(o, s, GL, SKIN, C, E);
    else { o['gl' + s] = E(0.082, 0.075, 0.09, GL, 0.011, null, [0, 0, 0.075]); o['th' + s] = E(0.03, 0.03, 0.045, GL, 0.007); }
    o['sole' + s] = E(0.135, 0.062, 0.017, who === 'D' ? toon('#e8283a', '#7a0a14', { rimAmt: 0.3 }) : toon('#f6f4fa', '#a9a2bb', { rimAmt: 0.2 }), 0.006, null, [0.05, 0, -0.078]);
    o['tg' + s] = C(DIM.th, rL * 1.08, rL, PANT); o['sh' + s] = C(DIM.sh, rL, rL * 0.85, PANT);
    o['ft' + s] = E(0.13, 0.058, 0.05, SHOE, 0.01, (x, y, z) => [x, y, z < 0 ? z : z * (0.8 - 0.4 * x / 0.13)], [0.05, 0, -0.035]);
  }
  let tailM = null;
  if (who === 'C') {
    const CAP = toon('#c8283a', '#5a0a14', { rim: '#ffd8a8', rimAmt: 0.8 });
    o.cap = E(R_HEAD * 1.05, R_HEAD * 1.05, R_HEAD * 0.8, CAP, 0.01, (x, y, z) => [x, y, Math.max(z, -0.02)]);
    o.brim = E(0.13, 0.15, 0.014, CAP, 0.006);
    o.whistle = C(0.05, 0.016, 0.016, toon('#d8d4dc', '#6a6470', { rim: '#ffffff' }), 0.004);
    for (const s of ['L', 'R']) o['strp' + s] = C(DIM.ua + DIM.fa - 0.05, 0.009, 0.009, flatM('#f2ede6'), 0);
  } else if (who === 'R') {
    o.bow = E(0.03, 0.05, 0.022, toon('#141218', '#050406', { rim: '#c8c0ff' }), 0.004);
    for (const s of ['L', 'R']) o['strp' + s] = C(0.4, 0.01, 0.01, flatM('#2a2c38'), 0);
  } else if (who === 'K') {
    o.hem = E(0.119, 0.156, 0.042, TOPD, 0.008);
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 0.016 : 0.038; i ? star.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : star.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); }
    o.emblem = new THREE.Mesh(new THREE.ShapeGeometry(star), flatM('#ffd23f')); Object.assign(o.emblem.material, { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); scene.add(o.emblem);   // drawn over the hoodie surface (it sank into it when the torso leaned or twisted: ch-B c01/c04)
    const WH = toon('#f4f1f8', '#b8b0c8', { rimAmt: 0.2 });
    for (const s of ['L', 'R']) o['str' + s] = C(0.13, 0.009, 0.009, WH, 0.004);
    o.pocket = E(0.02, 0.1, 0.048, TOPD, 0.005);
    tailM = toon('#2a2533', '#121018', { rim: '#ff9e63', rimAmt: 0.8 });
    o.band = M(geo(...tubeGeo([V3(0, 0, 0), V3(0, 0, 0.085)], R_HEAD * 1.035, 40)), tailM, 0.008);
  } else {
    tailM = toon('#e8283a', '#9c1424', { rim: '#ffb0a0', rimAmt: 0.8 });
    o.band = M(geo(...tubeGeo([V3(0, 0, 0), V3(0, 0, 0.07)], R_HEAD * 1.035, 40)), tailM, 0.008);
    for (const s of ['L', 'R']) { o['stripe' + s] = C(DIM.th * 0.9, 0.012, 0.012, flatM('#f2ede6'), 0); o['sl' + s] = C(DIM.ua * 0.8, 0.01, 0.01, flatM('#e8283a'), 0); }
    o.waist = E(0.118, 0.155, 0.028, toon('#f2ede6', '#b8b0a4', { rimAmt: 0.3 }), 0.006);
  }
  if (tailM) for (const n of ['tail1', 'tail2']) o[n] = M(new THREE.BufferGeometry(), tailM, 0.006);
  o.face = new THREE.Mesh(new THREE.BufferGeometry(), FACE_MATS); scene.add(o.face);
  if (who === 'K') o.smear = M(new THREE.BufferGeometry(), flatM(who === 'K' ? '#f4f1f8' : '#e8283a', 1.1), 0.006, false);
  return { who, o };
}
// ---------------------------------------------------------------- IK
function ik(a, t, l1, l2, pole) {
  const d = t.clone().sub(a); let L = clamp(d.length(), Math.abs(l1 - l2) + 1e-3, l1 + l2 - 1e-4);
  const dn = d.length() > 1e-6 ? d.clone().normalize() : V3(0, 0, -1);
  const c = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), h = l1 * Math.sqrt(1 - c * c);
  let pp = pole.clone().addScaledVector(dn, -pole.dot(dn)); pp = pp.length() > 1e-6 ? pp.normalize() : V3(1, 0, 0);
  return [a.clone().addScaledVector(dn, l1 * c).addScaledVector(pp, h), a.clone().addScaledVector(dn, L)];
}

// ---------------------------------------------------------------- scene-overridable defaults
let story = t => t, bagSurface = (t, h) => h.clone();      // time warp (slow-mo, hit-stops) and the punch target
let T_BIG = 99, T_CATCH = 99, T_PUSH = 99;                  // story times some faces react to
let KEYS = {};                                              // per character: [[t, pose, ease], ...]
let K_BLIND = true;                                         // Kirito's blindfold; false = real eyes and brows
let CALM = 0;                                               // default stance: 0 = fighter's knee bounce (old films), 1 = calm (absorb_touch and later: docs/MOTION_RULES.md §2c)
let K_BAND = true;
let SMEAR_MIN = 4.5; // hand speed (m/s) above which the fast-hand smear shows; set ~9 in scenes without real strikes (runs read as knives)                                          // Kirito's head band with tails; false = no band (absorb_touch, user 2026-12-11)
let K_LIPS = null;                                          // optional lip-sync: t => engine mouth name or null (lib/lmkit.js)
let POSE_LIFE = null;                                       // optional life layer: (who, pose, t) => pose (lib/life.js)
let K_FACE = [[[0, 'calm']], [], []];                       // [emotion keys, blink times, eye darts]


const HOME = { K: [V3(-0.62, 0, 0), 0], C: [V3(0.82, 0, 0), Math.PI] };
const BASE = { wL: [0, 0, 0, 0], wR: [0, 0, 0, 0], puL: 0, puR: 0, hx: 0, hy: 0, hz: 0.8, yaw: 0, pitch: 0, lean: 0.12, twist: -0.32, roll: 0, hp: 0.04, hyw: 0, hr: 0, shrug: 0, slump: 0,
  LH: [0.30, 0.085, 1.37], RH: [0.19, -0.075, 1.33], LF: [0.17, 0.12], RF: [-0.21, -0.12],
  air: 0, LFa: [0.06, 0.1, -0.84], RFa: [-0.04, -0.1, -0.84], idle: 1, aL: 0, aR: 0, poleL: [-0.25, 0.4, -1.0], poleR: [-0.25, -0.4, -1.0],
  LFz: 0, RFz: 0, stepH: 0.09, cL: 0.35, cR: 0.35, ixL: 0, ixR: 0, prL: 0, prR: 0, wfL: 0, wfR: 0 };   // Kirito's hands: finger curl 0 open .. 1 fist, index straight 0..1 (point/touch), pronation (rad, palm turns down), wrist flex (rad, toward the palm)
const P = kw => Object.assign({}, BASE, kw), add = (p, kw) => Object.assign({}, p, kw);
const back = u => 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2;
const EASE = { io: ss, out: u => 1 - (1 - u) ** 3, in: u => u ** 2.4, lin: u => u, back, snap: u => 1 - (1 - u) ** 5 };
function keyed(keys, t) {
  if (t <= keys[0][0]) return Object.assign({}, keys[0][1]);
  for (let i = 1; i < keys.length; i++) {
    const t1 = keys[i][0];
    if (t <= t1) {
      const [t0, p0] = keys[i - 1], p1 = keys[i][1], e = keys[i][2] || 'io', r = clamp((t - t0) / Math.max(t1 - t0, 1e-6), 0, 1), u = EASE[e](r), out = {};
      for (const k in p0) if (k[0] !== '_' && p1[k] !== undefined) out[k] = Array.isArray(p0[k]) ? p0[k].map((x, j) => lerp(x, p1[k][j], u)) : lerp(p0[k], p1[k], u);
      out._stepL = [p0.LF, p1.LF, r]; out._stepR = [p0.RF, p1.RF, r]; return out;
    }
  }
  return Object.assign({}, keys[keys.length - 1][1]);
}


// ---------------------------------------------------------------- pose evaluation
// ---------------------------------------------------------------- pose evaluation
const cache = new Map();
function rig(who, t) {
  const key = who + t.toFixed(5); if (cache.has(key)) return cache.get(key);
  let p = keyed(KEYS[who], t); if (POSE_LIFE) p = POSE_LIFE(who, p, t);
  const [home, yaw0] = HOME[who], yaw = yaw0 + p.yaw, Y = Rz(yaw), idle = p.idle;
  const calm = p.calm ?? CALM;   // 0 = fighter's bounce on the knees, 1 = calm standing: slow breath and a weight shift (user 2026-12-11: no bouncing outside fights)
  const bob = (1 - calm) * (who === 'C' ? 0.008 : 0.022) * Math.sin(t * 2 * Math.PI * (who === 'C' ? 0.8 : 1.7) + (who === 'K' ? 0 : 1.3)) * idle
    + calm * 0.0035 * Math.sin(t * 2 * Math.PI * 0.24) * idle, sway = calm * 0.012 * Math.sin(t * 2 * Math.PI * 0.11 + 0.7) * idle;
  const hip = home.clone().add(ap(Y, p.hx, p.hy + sway, 0)).add(V3(0, 0, p.hz + bob));
  const Mp = mul(Y, Ry(p.pitch + p.lean * 0.25), Rx(p.roll * 0.5));
  const Mc = mul(Y, Ry(p.pitch), Rz(p.twist), Ry(p.lean), Rx(p.roll));
  const breath = 0.006 * Math.sin(t * 2 * Math.PI * 0.6);
  const neck = hip.clone().add(ap(Mc, 0, 0, DIM.torso + breath));
  const J = { hip, neck, Mp, Mc, Y, p };
  const hp = p.hp + 0.02 * Math.sin(t * 1.7) + 0.01 * (1 - calm) * Math.sin(t * 3.1 + 1) * idle;
  const Mh = mul(Mc, Rz(p.hyw - p.twist * 0.6), Ry(hp - p.lean * 0.45), Rx(p.hr));
  J.Mh = Mh; J.hc = neck.clone().add(ap(Mc, 0.015, 0, DIM.neck)).add(ap(Mh, 0, 0, R_HEAD * 0.93));
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const sh = neck.clone().add(ap(Mc, (p.slump || 0) * 0.05, sd * DIM.shW * (1 - (p.slump || 0) * 0.15), -0.06 + (p.shrug || 0) * 0.06));   // shrug / slump (acting)
    const hl = p[s + 'H'], ground = V3(hip.x, hip.y, home.z);
    let hand = ground.clone().add(ap(Y, hl[0], hl[1], hl[2] + (p.hz - 0.8) + bob));
    const aim = p['a' + s];
    if (aim > 0) { const tgt = bagSurface(t, hand); hand.lerp(tgt.clone().addScaledVector(tgt.clone().sub(sh).normalize(), who === 'K' ? -0.075 : -0.04), aim); }
    const wt = p['w' + s]; if (wt && wt[3] > 0) hand.lerp(V3(wt[0], wt[1], wt[2]), Math.min(wt[3], 1));   // world hand target [x, y, z, weight] (ch-f request 1)
    const [el, wr] = ik(sh, hand, DIM.ua, DIM.fa, ap(Mc, ...p['pole' + s]));
    J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = wr;
    const hj = hip.clone().add(ap(Mp, 0, sd * DIM.hipW, -0.05));
    const fw = home.clone().add(ap(Rz(yaw0), p[s + 'F'][0], p[s + 'F'][1], DIM.ank));
    const st = p['_step' + s];
    if (st && (st[0][0] !== st[1][0] || st[0][1] !== st[1][1])) fw.z += Math.sin(Math.PI * st[2]) * (p.stepH ?? 0.09);
    fw.z += p[s + 'Fz'] || 0;   // one foot up: kick, step over, stair (m) (bx-cast request 5)
    const fa = hip.clone().add(ap(Mp, ...p[s + 'Fa']));
    const foot = fw.clone().lerp(fa, p.air);
    const [kn, an] = ik(hj, foot, DIM.th, DIM.sh, ap(Mp, 1, sd * 0.15, 0.1));
    J['hj' + s] = hj; J['kn' + s] = kn; J['an' + s] = an;
  }
  J.fdir = ap(Rz(yaw0), 1, 0, 0).lerp(ap(Mp, 0, 0, -1), p.air);
  cache.set(key, J); return J;
}
// ---------------------------------------------------------------- faces: 2D shapes projected onto the head sphere
function proj(u, v, lift) { const w = Math.sqrt(Math.max(R_HEAD * R_HEAD - u * u - v * v, 0)), k = (R_HEAD + lift) / R_HEAD; return V3(w * k, u * k, v * k); }
class Face {
  constructor() { this.vs = []; this.fs = []; this.mi = []; }
  fan(pts, m, lift) { let cu = 0, cv = 0; for (const p of pts) { cu += p[0]; cv += p[1]; } cu /= pts.length; cv /= pts.length;
    const b = this.vs.length; this.vs.push(proj(cu, cv, lift)); for (const [u, v] of pts) this.vs.push(proj(u, v, lift));
    for (let i = 0; i < pts.length; i++) { this.fs.push([b, b + 1 + i, b + 1 + (i + 1) % pts.length]); this.mi.push(m); } }
  stroke(pts, w0, w1, m, lift) { const n = pts.length, b = this.vs.length;
    pts.forEach(([u, v], i) => { const a = pts[Math.max(i - 1, 0)], c = pts[Math.min(i + 1, n - 1)], du = c[0] - a[0], dv = c[1] - a[1], L = Math.hypot(du, dv) || 1;
      const w = lerp(w0, w1, i / (n - 1)) * 0.5 * Math.sin(Math.PI * (0.1 + 0.9 * i / (n - 1))) ** 0.3;
      this.vs.push(proj(u - dv / L * w, v + du / L * w, lift)); this.vs.push(proj(u + dv / L * w, v - du / L * w, lift)); });
    for (let i = 0; i < n - 1; i++) { this.fs.push([b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2]); this.mi.push(m); } }
}
const quad = (a, c, b, n = 12) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]; });
const ell = (cx, cy, rx, ry, n = 22) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);
const EMO = {
  calm: { lid: 0.25, tilt: 0, lidB: 0, open: 1, pup: 1, lx: 0, ly: 0, by: 0.1, bin: 0, bout: 0, arch: 0.008, mouth: 'line' },
  smug: { lid: 0.42, tilt: -0.1, lidB: 0.18, open: 1, pup: 0.95, lx: 0.5, ly: -0.1, by: 0.105, bin: -0.004, bout: 0, arch: 0.006, mouth: 'smirk' },
  joy: { lid: 0, tilt: 0, lidB: 0, open: 1, pup: 1, lx: 0.2, ly: 0, by: 0.115, bin: 0.006, bout: 0.002, arch: 0.012, mouth: 'grin', happy: 1 },
  irrit: { lid: 0.38, tilt: 0.35, lidB: 0.1, open: 1, pup: 0.9, lx: 0.3, ly: 0, by: 0.098, bin: -0.018, bout: 0.008, arch: 0, mouth: 'line' },
  angry: { lid: 0.42, tilt: 0.8, lidB: 0.05, open: 1, pup: 0.8, lx: 0.2, ly: 0, by: 0.092, bin: -0.034, bout: 0.016, arch: -0.004, mouth: 'zigzag' },
  grit: { lid: 0.5, tilt: 1.0, lidB: 0.12, open: 1, pup: 0.7, lx: 0.5, ly: -0.1, by: 0.088, bin: -0.04, bout: 0.02, arch: -0.006, mouth: 'teeth' },
  shock: { lid: 0, tilt: 0, lidB: 0, open: 1.2, pup: 0.5, lx: 0, ly: 0, by: 0.13, bin: 0.012, bout: 0.004, arch: 0.016, mouth: 'o' },
  pain: { lid: 0.92, tilt: -0.6, lidB: 0.3, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.1, bin: 0.02, bout: -0.02, arch: 0, mouth: 'ouch' },
  dizzy: { lid: 0, tilt: 0, lidB: 0, open: 1, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.01, bout: -0.01, arch: 0.004, mouth: 'wobble', spiral: 1 },
};
function emoTrack([keys, blinks, darts], t) {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const G2 = Object.assign({}, EMO.calm, EMO[keys[i][1]]);
  if (i > 0) { const t0 = keys[i][0], d = keys[i][2] ?? 0.25, u = ss((t - t0) / d);
    if (u < 1) { const A = Object.assign({}, EMO.calm, EMO[keys[i - 1][1]]);
      for (const k in G2) if (typeof G2[k] === 'number' && typeof A[k] === 'number' && !['happy', 'spiral'].includes(k)) G2[k] = lerp(A[k], G2[k], u);
      if (u < 0.5) for (const k of ['mouth', 'happy', 'spiral']) G2[k] = A[k]; } }
  for (const [td, lx, ly] of darts) if (t >= td) { const u = clamp((t - td) / 0.07, 0, 1); G2.lx = lerp(G2.lx, lx, u); G2.ly = lerp(G2.ly, ly, u); }
  for (const tb of blinks) { const k = (t - tb) * 30; if (k >= 0 && k <= 5) { const b = k < 2 ? k / 2 : 1 - (k - 2) / 3; G2.lid = lerp(G2.lid, 1, clamp(b, 0, 1)); } }
  return G2;
}
const EX = 0.074, EY = 0.018, ERX = 0.03, ERY = 0.052;
function eye(F, s, G2, t) {
  const cx = s * EX, cy = EY, rx = ERX, ry = ERY * G2.open;
  if (G2.happy) { F.stroke(quad([cx - rx * 1.1, cy - ry * 0.1], [cx, cy + ry * 1.2], [cx + rx * 1.1, cy - ry * 0.1]), 0.016, 0.016, 0, 0.004); return; }
  if (G2.spiral) { const pts = []; for (let i = 1; i < 36; i++) { const a = i * 0.35 + t * 9 * s; pts.push([cx + Math.cos(a) * a / 12 * rx * 1.1 * 0 + Math.cos(i * 0.35 + t * 9 * s) * (i / 36) * rx * 1.1, cy + Math.sin(i * 0.35 + t * 9 * s) * (i / 36) * ry * 0.75]); } F.stroke(pts, 0.006, 0.009, 0, 0.004); return; }
  const lid = G2.lid;
  if (lid > 0.93) { F.stroke(quad([cx - rx * 1.05, cy], [cx, cy - ry * 0.35 * (G2.tilt >= 0 ? 1 : -1)], [cx + rx * 1.05, cy]), 0.013, 0.013, 0, 0.004); return; }
  const top = u => cy + ry * (1 - 2 * lid) - G2.tilt * ry * 0.7 * (1 - (u - cx) * s / rx) * 0.5, bot = u => cy - ry + 2 * ry * G2.lidB;
  F.fan(ell(cx, cy, rx, ry, 26).map(([u, v]) => [u, clamp(v, bot(u), top(u))]), 0, 0.003);
  const pr = 0.021 * G2.pup, px = cx + G2.lx * rx * 0.5, py = cy + G2.ly * ry * 0.4 - ry * 0.05;
  const inside = ([u, v]) => { const du = (u - cx) / rx, dv = (v - cy) / ry, r = Math.hypot(du, dv); if (r > 0.92) { u = cx + du / r * 0.92 * rx; v = cy + dv / r * 0.92 * ry; } return [u, clamp(v, bot(u) + 0.002, top(u) - 0.002)]; };
  F.fan(ell(px, py, pr * 0.78, pr * 1.2, 16).map(inside), 1, 0.0045);
  const hx = px - pr * 0.2, hy = py + pr * 0.3;
  if (hy < top(hx) - 0.004) F.fan([[hx, hy], [hx + pr * 0.15, hy + pr * 0.9], [hx + pr * 0.75, hy + pr * 0.55]].map(inside), 0, 0.006);
  if (lid > 0.08) F.stroke(quad([cx - rx * 1.15, top(cx - rx * 1.15)], [cx, top(cx) + 0.004], [cx + rx * 1.15, top(cx + rx * 1.15)]), 0.008, 0.011, 0, 0.005);
}
function brow(F, s, G2) { const cx = s * EX, y = G2.by, xi = cx - s * 0.04, xo = cx + s * 0.042; F.stroke(quad([xi, y + G2.bin], [cx, y + G2.arch + 0.008], [xo, y + G2.bout]), 0.017, 0.006, 0, 0.004); }
function mouth(F, G2, t, side = 1) {
  const m = G2.mouth, my = -0.098, W2 = 0.075;
  if (m === 'flat') F.stroke(quad([-W2 * 0.55, my], [0, my + 0.002], [W2 * 0.55, my]), 0.011, 0.009, 0, 0.004);   // neutral: level, ends not raised (no smile read)
  else if (m === 'down') F.stroke(quad([-W2 * 0.55, my - 0.006], [0, my + 0.004], [W2 * 0.55, my - 0.006]), 0.011, 0.009, 0, 0.004);   // slight frown: sad, worried
  else if (m === 'line') F.stroke(quad([-W2 * 0.55, my], [0, my - 0.004], [W2 * 0.55, my + 0.002]), 0.011, 0.009, 0, 0.004);
  else if (m === 'smirk') { F.stroke(quad([-W2 * 0.6 * side, my + 0.004], [0.01 * side, my - 0.012], [W2 * 0.75 * side, my + 0.022]), 0.008, 0.013, 0, 0.004);
    F.fan([[W2 * 0.28 * side, my - 0.006], [W2 * 0.42 * side, my - 0.03], [W2 * 0.52 * side, my]], 0, 0.005); }
  else if (m === 'teeth') {
    F.fan(quad([-W2, my - 0.012], [0, my + 0.028], [W2, my - 0.012], 14).concat(quad([W2 * 0.85, my - 0.03], [0, my - 0.008], [-W2 * 0.85, my - 0.03], 14)), 0, 0.003);
    for (let k = -3; k <= 3; k++) { const u = k * W2 * 0.25; F.stroke([[u, my + 0.02 - Math.abs(k) * 0.004], [u, my - 0.03 + Math.abs(k) * 0.002]], 0.004, 0.004, 1, 0.005); }
    F.stroke(quad([-W2 * 0.95, my - 0.018], [0, my], [W2 * 0.95, my - 0.018]), 0.004, 0.004, 1, 0.005);
  } else if (m === 'grin' || m === 'o' || m === 'ouch' || m === 'half' || m === 'wide') {   // half/wide: lip-sync opens (src/animation/AnimeLipSyncController.js)
    let sh;
    if (m === 'grin') sh = quad([-W2, my + 0.01], [0, my], [W2, my + 0.01], 12).concat(quad([W2 * 0.75, my - 0.03], [0, my - 0.07], [-W2 * 0.75, my - 0.03], 12));
    else if (m === 'o') sh = ell(0, my - 0.012, W2 * 0.42, 0.04, 22);
    else if (m === 'half') sh = ell(0, my - 0.006, W2 * 0.5, 0.017, 22);
    else if (m === 'wide') sh = ell(0, my - 0.016, W2 * 0.56, 0.046, 22);
    else sh = ell(0, my - 0.018, W2 * 0.55, 0.05, 22).map(([u, v], i) => [u + 0.006 * Math.sin(i * 2.1 + t * 30), v]);
    F.fan(sh.map(([u, v]) => [u * 1.12, my + (v - my) * 1.12]), 0, 0.0025); F.fan(sh, 2, 0.004);
    F.fan(ell(0, Math.min(...sh.map(p => p[1])) + 0.016, W2 * 0.35, 0.015, 14), 3, 0.0048);
    if (m === 'grin') F.fan([[-W2 * 0.8, my + 0.006], [W2 * 0.8, my + 0.006], [W2 * 0.7, my - 0.012], [-W2 * 0.7, my - 0.012]], 0, 0.0055);
  } else if (m === 'zigzag') {   // anger (user rule: anger = zigzag mouth, no teeth): a jagged dark slit with a white rim
    const n = 7, zz = Array.from({ length: n }, (_, i) => [-W2 * 0.62 + i * W2 * 1.24 / (n - 1), my - 0.006 + (i % 2 ? 0.011 : -0.011)]);
    F.stroke(zz, 0.015, 0.013, 0, 0.0035); F.stroke(zz, 0.008, 0.007, 2, 0.0045);
  } else if (m === 'wobble') F.stroke(Array.from({ length: 15 }, (_, i) => [-W2 * 0.6 + i * W2 * 1.2 / 14, my + 0.008 * Math.sin(i * 1.4 + t * 6)]), 0.009, 0.009, 0, 0.004);
}
function sweat(F, t, t0, u0 = 0.165, v0 = 0.12) { const k = t - t0; if (k < 0 || k > 1.6) return; const s = Math.min(1, k / 0.1) * (1.15 - 0.15 * Math.min(1, k / 0.2)), dv = -Math.max(0, k - 0.25) * 0.05;
  F.fan([[0, 0.034], [0.016, 0.006], [0.014, -0.008], [0, -0.016], [-0.014, -0.008], [-0.016, 0.006]].map(([x, y]) => [u0 + x * s, v0 + dv + y * s]), 4, 0.004); }
function vein(F, t, t0, t1, u0 = -0.12, v0 = 0.15) { if (t < t0 || t > t1) return; const s = 1 + 0.2 * Math.max(0, Math.sin((t - t0) * 18));
  for (let r = 0; r < 4; r++) { const a = r * Math.PI / 2, c = Math.cos(a), sn = Math.sin(a); F.stroke([[0.006, 0.022], [0.007, 0.008], [0.022, 0.007]].map(([x, y]) => [u0 + (x * c - y * sn) * s, v0 + (x * sn + y * c) * s]), 0.007, 0.007, 7, 0.005); } }
function plaster(F) { const u0 = -0.115, v0 = -0.045, a = 0.5, c = Math.cos(a), s = Math.sin(a), T = ([x, y]) => [u0 + x * c - y * s, v0 + x * s + y * c];
  F.fan([[-0.035, -0.012], [0.035, -0.012], [0.035, 0.012], [-0.035, 0.012]].map(T), 5, 0.004);
  for (const k of [-0.016, 0.016]) F.fan(Array.from({ length: 10 }, (_, i) => { const r = i % 2 === 0 ? 0.009 : 0.004; return [k + r * Math.cos(i * Math.PI / 5 + 0.3), r * Math.sin(i * Math.PI / 5 + 0.3)]; }).map(T), 6, 0.005); }
const C_FACE = [[[0, 'calm'], [0.85, 'grit', 0.1], [1.3, 'calm', 0.3], [3.0, 'smug', 0.3], [T_BIG + 0.03, 'shock', 0.06], [5.6, 'irrit', 0.3], [T_CATCH + 0.06, 'shock', 0.06], [7.85, 'joy', 0.25]], [0.5, 2.6, 4.1, 5.9, 8.4], [[0.3, 0.3, 0], [1.5, -0.5, 0], [2.4, 0.5, 0], [T_BIG, 0.6, 0.3], [6.0, 0.5, -0.1], [7.2, 0.3, -0.6], [7.8, 0.5, 0]]];
function buildFace(who, t) {
  const F = new Face();
  F.stroke(Array.from({ length: 16 }, (_, i) => { const a = 0.15 + i * 0.07; return [0.05 + 0.13 * Math.cos(a), 0.06 + 0.13 * Math.sin(a)]; }), 0.012, 0.004, 8, 0.003);
  F.fan(ell(0.118, 0.14, 0.018, 0.01, 10), 8, 0.003);
  if (who === 'C') { const G2 = emoTrack(C_FACE, t); for (const s of [-1, 1]) { brow(F, s, G2); eye(F, s, G2, t); } mouth(F, G2, t);
    // grey walrus moustache
    for (const s of [-1, 1]) F.fan([[0.004 * s, -0.062], [0.03 * s, -0.056], [0.062 * s, -0.07], [0.078 * s, -0.096], [0.06 * s, -0.088], [0.034 * s, -0.082], [0.004 * s, -0.078]], 9, 0.0058);
    sweat(F, t, T_CATCH + 0.1, 0.16, 0.1); }
  else { const G2 = emoTrack(K_FACE, t); if (K_LIPS) { const lm = K_LIPS(t); if (lm) G2.mouth = lm; } if (!K_BLIND) for (const s of [-1, 1]) { brow(F, s, G2); eye(F, s, G2, t); } mouth(F, G2, t, -1); plaster(F); if (G2.blush > 0.05) for (const sd of [-1, 1]) F.fan(ell(sd * 0.112, -0.066, 0.03 * G2.blush, 0.013 * G2.blush, 14), 5, 0.0035); if (G2.sweat > 0.05) F.fan(ell(0.152, 0.07, 0.011, 0.017, 10), 4, 0.005); sweat(F, t, T_BIG + 0.05, -0.17, 0.02); }
  return F;
}

// ---------------------------------------------------------------- set helpers
const texCanvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; };
function box(sx, sy, sz, mat, pos, ol = 0.008) { const m = M(new THREE.BoxGeometry(sx, sy, sz), mat, ol); m.position.set(...pos); return m; }
function cyl(r, h, mat, pos, ol = 0.006, seg = 16) { const g2 = new THREE.CylinderGeometry(r, r, h, seg); g2.rotateX(Math.PI / 2); const m = M(g2, mat, ol); m.position.set(...pos); return m; }
function plane(w, h, mat, c, n, up = V3(0, 0, 1)) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.copy(c); m.up.copy(up); m.lookAt(c.clone().add(n)); m.receiveShadow = true; scene.add(m); return m; }
const tmat = (tex, shade = '#56646a', o = {}) => toon('#ffffff', shade, Object.assign({ map: tex, rimAmt: 0, mid: o.mid || null }, o));

// ---------------------------------------------------------------- per-frame posing
function smear(ch, t) {
  let best = null;
  for (const s of ['L', 'R']) { const pts = Array.from({ length: 7 }, (_, i) => rig(ch.who, story(t) - i / 60)['wr' + s]); const v = pts[0].distanceTo(pts[4]) * 15; if (v > SMEAR_MIN && (!best || v > best[0])) best = [v, pts]; }
  if (!best) { ch.o.smear.visible = false; return; }
  const [v, pts] = best; const [vs, fs] = tubeGeo(pts.slice(1), 0.07, 10, u => (1 - u) ** 0.8 * Math.min(1, (v - SMEAR_MIN) / 4)); setGeo(ch.o.smear, vs, fs);
}
function poseChar(ch, t) {
  const st = story(t), J = rig(ch.who, st), o = ch.o, who = ch.who;
  if (ch.poseVisual) return ch.poseVisual(J, st);
  place(o.pelvis, J.hip, J.Mp); place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, 0.02)), J.Mc);
  place(o.hood, J.neck.clone().add(ap(J.Mc, -0.075, 0, -0.03)), mul(J.Mc, Ry(-0.4)));
  const hb = J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * 0.93)); segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, 0.04)), hb);
  place(o.head, J.hc, J.Mh); place(o.face, J.hc, J.Mh);
  const F = buildFace(who, st); setGeo(o.face, F.vs, F.fs, F.mi);
  const bz = who === 'K' ? 0 : 0.105;
  if (o.band) place(o.band, J.hc.clone().add(ap(J.Mh, 0, 0, -0.025 + bz)), mul(J.Mh, Ry(who === 'K' ? -0.12 : -0.2)));
  if (o.hem) place(o.hem, J.hip.clone().add(ap(J.Mc, 0, 0, 0.035)), J.Mc);
  if (o.emblem) { o.emblem.position.copy(J.hip.clone().add(ap(J.Mc, 0.121, 0.07, 0.36))); o.emblem.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ap(J.Mc, 0, 1, 0), ap(J.Mc, 0, 0, 1), ap(J.Mc, 1, 0, 0))); }   // right-handed basis: with -y the matrix was a mirror and the quaternion turned the star edge-on
  if (o.waist) place(o.waist, J.hip.clone().add(ap(J.Mp, 0, 0, 0.085)), J.Mp);
  if (o.bow) place(o.bow, J.neck.clone().add(ap(J.Mc, 0.07, 0, -0.035)), J.Mc);
  if (o.cap) { place(o.cap, J.hc.clone().add(ap(J.Mh, -0.01, 0, 0.035)), J.Mh); place(o.brim, J.hc.clone().add(ap(J.Mh, R_HEAD * 0.95, 0, 0.07)), mul(J.Mh, Ry(0.18))); }
  if (o.whistle) segPlace(o.whistle, J.neck.clone().add(ap(J.Mc, 0.13, 0.03, -0.17)), J.neck.clone().add(ap(J.Mc, 0.17, 0.03, -0.15)));
  if (who === 'C') for (const [s, sd] of [['L', 1], ['R', -1]]) { const off = ap(J.Mc, 0, sd * 0.048, 0.012); segPlace(o['strp' + s], J['sh' + s].clone().add(off), J['wr' + s].clone().add(off)); }
  if (o.strpL && who === 'R') for (const [s, sd] of [['L', 1], ['R', -1]]) segPlace(o['strp' + s], J.hip.clone().add(ap(J.Mc, 0.124, sd * 0.06, 0.06)), J.hip.clone().add(ap(J.Mc, 0.1, sd * 0.06, 0.44)));
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    segPlace(o['ua' + s], J['sh' + s], J['el' + s]); segPlace(o['fa' + s], J['el' + s], J['wr' + s]);
    const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); segPlace(o['cuff' + s], J['wr' + s].clone().addScaledVector(d, -0.05), J['wr' + s]);
    if (o['f0a' + s]) poseHand(o, s, sd, J, d);
    else { o['gl' + s].position.copy(J['wr' + s].clone().addScaledVector(d, -0.02)); o['gl' + s].quaternion.setFromUnitVectors(ZUP, d);
    o['th' + s].position.copy(J['wr' + s].clone().addScaledVector(d, 0.06).add(ap(J.Mc, 0, sd * 0.06, 0.02))); o['th' + s].quaternion.setFromUnitVectors(ZUP, d); }
    segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
    const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize();
    let up = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const side = up.clone().cross(fd).normalize(); up = fd.clone().cross(side).normalize();
    o['ft' + s].position.copy(J['an' + s]); o['ft' + s].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fd, side, up));
    o['sole' + s].position.copy(o['ft' + s].position); o['sole' + s].quaternion.copy(o['ft' + s].quaternion);
    if (who === 'D') { const off = ap(J.Mc, 0, sd * 0.052, 0.01); segPlace(o['sl' + s], J['sh' + s].clone().add(off), J['sh' + s].clone().lerp(J['el' + s], 0.8).add(off)); }
    if (who === 'D') segPlace(o['stripe' + s], J['hj' + s].clone().add(ap(J.Mp, 0, sd * 0.06, 0)), J['kn' + s].clone().add(ap(J.Mp, 0, sd * 0.055, 0)));
  }
  if (who === 'K') {
    for (const [s, sd] of [['L', 1], ['R', -1]]) { const a = J.neck.clone().add(ap(J.Mc, 0.11, sd * 0.045, -0.03)); segPlace(o['str' + s], a.clone().sub(ap(J.Mc, 0, 0, 0.13)).add(ap(J.Mc, 0.012, 0, 0)), a); }
    place(o.pocket, J.hip.clone().add(ap(J.Mc, 0.094, 0, 0.095)), J.Mc);
  }
  if (o.tail1) [['tail1', 0], ['tail2', 1]].forEach(([n, ti]) => {
    const pts = [];
    for (let i = 0; i < 9; i++) { const Jp = rig(who, Math.max(0, st - i * 0.028)); const knot = Jp.hc.clone().add(ap(Jp.Mh, -R_HEAD * 0.98, 0, bz + (ti ? 0.01 : -0.025)));
      let bk = ap(Jp.Mh, -1, 0, 0); bk.z *= (1 - Jp.p.air) * 0; bk.z = 0; if (Jp.p.air > 0.5) bk.multiplyScalar(0.6); bk = bk.length() > 1e-3 ? bk.normalize() : V3(-1, 0, 0);
      const wave = Math.sin(st * 9 - i * 0.9 + ti * 1.7) * 0.025 * i / 8;
      pts.push(knot.addScaledVector(bk, i * 0.055).add(V3(0, 0, -(0.012 + 0.03 * Jp.p.air) * i - 0.01 * i * ti)).add(ap(Jp.Mh, 0, 1, 0).multiplyScalar(wave + (ti - 0.5) * 0.02 * i / 8))); }
    const [vs, fs] = tubeGeo(pts, 0.022, 8, u => 1 - 0.35 * u); setGeo(o[n], vs, fs);
  });
  if (o.smear) smear(ch, t);
  if (who === 'K' && !K_BAND) for (const n of ['band', 'tail1', 'tail2']) if (o[n]) o[n].visible = false;
}
// ---------------------------------------------------------------- camera + post canvases
function look(pos, tgt, lens, roll = 0) { cam.position.copy(pos); cam.up.set(0, 0, 1); cam.lookAt(tgt); cam.rotateZ(roll); cam.fov = 2 * Math.atan(18 / lens / (W / H)) * 180 / Math.PI; cam.updateProjectionMatrix(); }
const bloomC = document.createElement('canvas'); bloomC.width = W / 4; bloomC.height = H / 4; const bg2 = bloomC.getContext('2d');
const grainC = document.createElement('canvas'); grainC.width = 512; grainC.height = 512; { const gc = grainC.getContext('2d'), id = gc.createImageData(512, 512), r = rng(3); for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (r() - 0.5) * 90; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); }
const satC = document.createElement('canvas'); satC.width = W; satC.height = H;
