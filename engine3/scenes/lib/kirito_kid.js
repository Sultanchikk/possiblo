// Kirito at age 10 (chunks 2-4; owner c2). Same design language as the adult (lib/kirito.js): glossy black ball head with the white
// bolt (upper left) and white almond J3 eyes, dark-violet skin. Kid proportions: big head, slim limbs, no muscle lines.
// Brows are LEVEL from chunk 2 on (no angry cut). Clothes: pajamas (chunk 2 night) or a t-shirt and shorts (day), socks.
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; import { rig, regionMat, hand, add, lerp3 } from '/scenes/lib/c2/body.js'; const { THREE } = K;

/** kid face decal. E (keys as kirito()'s face, plus extras): {open 0..1 (eye openness, default 1), mouth 0..1 (speaking), lookX, lookY, blink 0..1, wide 0..1 (fear: rounder eyes), sad 0..1 (outer corners drop), brow 0 = level} */
export function drawKidFace(c, E = {}) {
  const g = c.getContext('2d'), Sz = c.width; g.clearRect(0, 0, Sz, Sz); g.save(); g.scale(Sz / 2, -Sz / 2); g.translate(1, -1);
  const W = '#f6f1f8', open = E.mouth ?? 0, eye = E.open ?? 1, lx = E.lookX ?? 0, ly = E.lookY ?? 0, blink = E.blink ?? 0, wide = E.wide ?? 0, sad = E.sad ?? 0, smile = E.smile ?? 0;
  // bolt (upper left), same shape as the adult
  g.fillStyle = W; g.beginPath(); [[-.3, .78], [-.58, .5], [-.43, .5], [-.66, .26], [-.32, .58], [-.47, .58], [-.18, .8]].forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
  for (const s of [-1, 1]) {
    const cx = s * 0.29, cy = -0.03, w = 0.21 - wide * 0.02, h = (0.155 + wide * 0.05) * (1 - blink) * eye; const inner = -s;
    g.save(); g.beginPath(); g.ellipse(cx, cy, w, Math.max(h, 0.008), 0, 0, 7); g.closePath(); g.clip();
    g.fillStyle = W; g.fillRect(cx - w, cy - 0.3, 2 * w, 0.6);
    const pr = 0.072 - wide * 0.018; g.fillStyle = '#0b0710'; g.beginPath(); g.arc(cx + lx * 0.12 + inner * 0.02, cy + 0.005 + ly * 0.08, pr, 0, 7); g.fill();
    g.fillStyle = W; g.beginPath(); g.arc(cx + lx * 0.12 + inner * 0.02 + 0.025, cy + 0.005 + ly * 0.08 + 0.025, 0.017, 0, 7); g.fill();   // catchlight
    // level lid line: a flat cut, the outer corner drops a little when sad (kinder, not angry)
    const yIn = cy + h * 0.92 - sad * 0.03, yOut = cy + h * 0.92 - sad * 0.1;
    g.beginPath(); g.moveTo(cx + inner * w * 1.3, yIn); g.lineTo(cx - inner * w * 1.3, yOut); g.lineTo(cx - inner * w * 1.3, cy + 0.6); g.lineTo(cx + inner * w * 1.3, cy + 0.6); g.closePath();
    g.globalCompositeOperation = 'destination-out'; g.fill();
    // smile: the lower lid bends up into a happy arc (an oval cut from below whose top rises into the eye)
    if (smile > 0.01) { const ry = h * 0.95, top = cy - h + smile * h * 1.15; g.beginPath(); g.ellipse(cx, top - ry, w * 1.25, ry, 0, 0, 7); g.fill(); }
    g.restore();
    // level brow: a short soft white dash above the eye (raised when wide)
    g.strokeStyle = W; g.lineWidth = 0.04; g.lineCap = 'round'; g.beginPath();
    const by = cy + 0.23 + wide * 0.06; g.moveTo(cx + inner * w * 0.85, by + sad * 0.03); g.lineTo(cx - inner * w * 0.85, by - sad * 0.035); g.stroke();
  }
  // mouth: a small rounded dash; opens to a dark oval when speaking
  if (open > 0.12) { g.fillStyle = W; g.beginPath(); g.ellipse(0, -0.4, 0.085, 0.02 + open * 0.075, 0, 0, 7); g.fill(); g.fillStyle = '#1a0f22'; g.beginPath(); g.ellipse(0, -0.4, 0.06, 0.008 + open * 0.06, 0, 0, 7); g.fill(); }
  else if (smile > 0.05) { const m = smile; g.strokeStyle = W; g.lineWidth = 0.042; g.lineCap = 'round'; g.beginPath(); g.moveTo(-0.095 - 0.02 * m, -0.4 + 0.035 * m); g.quadraticCurveTo(0, -0.4 - 0.075 * m, 0.095 + 0.02 * m, -0.4 + 0.035 * m); g.stroke(); }   // dash curves up
  else { g.fillStyle = W; g.beginPath(); g.roundRect ? g.roundRect(-0.085, -0.42, 0.17, 0.04, 0.02) : g.rect(-0.085, -0.42, 0.17, 0.04); g.fill(); }
  g.restore();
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

// bind skeleton (metres). Height ~1.37 m to the top of the head.
function skeleton() {
  const J = { hips: [null, [0, 0.66, 0]], spine: ['hips', [0, 0.77, 0]], chest: ['spine', [0, 0.9, 0]], neck: ['chest', [0, 1.02, -0.005]], head: ['neck', [0, 1.07, 0]] };
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    J['sh' + L] = ['chest', [s * 0.125, 0.97, -0.005]]; J['el' + L] = ['sh' + L, [s * 0.175, 0.775, -0.01]]; J['wr' + L] = ['el' + L, [s * 0.205, 0.6, 0.005]];   // arms angled out in the bind pose so the SDF does not fuse them to the belly/hips
    J['hip' + L] = ['hips', [s * 0.07, 0.63, 0]]; J['kn' + L] = ['hip' + L, [s * 0.075, 0.35, 0.01]]; J['an' + L] = ['kn' + L, [s * 0.078, 0.065, -0.005]];
    J['toe' + L] = ['an' + L, [s * 0.08, 0.02, 0.11]]; }
  return J;
}
function prims(J) {
  const P = [], E = (c, r, b, k = 0.03, rot) => P.push(S.ellipsoid(c, r, b, k, rot)), C = (a, b, r0, r1, bone, k = 0.03) => P.push(S.cone(a, b, r0, r1, bone, k)), w = n => J[n][1];
  E([0, 0.665, 0], [0.105, 0.075, 0.075], 'hips', 0.04);                    // pelvis
  E([0, 0.775, 0.005], [0.095, 0.075, 0.07], 'spine', 0.05);               // belly (kid: soft, round)
  E([0, 0.9, -0.005], [0.115, 0.095, 0.075], 'chest', 0.05);                // chest (narrow)
  C([0, 0.96, -0.01], [0, 1.06, -0.005], 0.035, 0.03, 'neck', 0.03);        // neck
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    E(add(w('sh' + L), [s * 0.01, -0.02, 0]), [0.034, 0.032, 0.034], 'sh' + L, 0.02);
    C(w('sh' + L), w('el' + L), 0.036, 0.031, 'sh' + L, 0.02); C(w('el' + L), w('wr' + L), 0.03, 0.025, 'el' + L, 0.02);
    C(w('hip' + L), w('kn' + L), 0.055, 0.043, 'hip' + L, 0.03); E(add(w('kn' + L), [0, 0, 0.005]), [0.04, 0.042, 0.04], 'kn' + L, 0.02);
    C(w('kn' + L), w('an' + L), 0.04, 0.03, 'kn' + L, 0.02);
    // foot (sock): heel + sole to the toes
    E(add(w('an' + L), [0, -0.025, -0.01]), [0.033, 0.035, 0.04], 'an' + L, 0.02); C(add(w('an' + L), [0, -0.035, 0.01]), add(w('toe' + L), [0, 0.0, -0.015]), 0.03, 0.026, 'an' + L, 0.025);
    E(add(w('toe' + L), [0, 0.0, -0.01]), [0.033, 0.022, 0.035], 'toe' + L, 0.02); }
  return P;
}
export const KID_PJ = { top: ['#7fa6d6', '#3c5a8a'], trim: ['#e9eef5', '#8e9ab4'], pants: ['#7fa6d6', '#3c5a8a'], skin: ['#3a2f47', '#16111c'], sock: ['#d9dde4', '#7a8396'] };
export const KID_DAY = { top: ['#e0a63a', '#8c5a1e'], trim: ['#f3e3c0', '#a48c6a'], pants: ['#4b5a70', '#222a3a'], skin: ['#3a2f47', '#16111c'], sock: ['#e6e6e6', '#8b8f9a'] };

/** Kirito (10). Contract (docs/ASSETS.md): kiritoKid(scene) -> {root, J, set, curl, face, ground, vein}, like kirito(); ~1.37 m, level brows.
 *  Extra optional opts: {outfit: 'pj'|'day'}; extra fields: head, handL, handR, setHand(L, opts). Bone names as kirito() (no finger bones: hands are rigid, curl() rebuilds them).
 *  NOTE (same as kirito.js): bones named 'R' sit on +x = the character's anatomical LEFT. */
export function kiritoKid(scene, { outfit = 'pj', hands = {} } = {}) {
  const O = outfit === 'day' ? KID_DAY : KID_PJ, J0 = skeleton(), R = rig(J0); scene.add(R.root);
  // regions: 0 top, 1 trim (collar, cuffs, piping), 2 pants, 3 skin (neck), 4 sock. pajama stars printed on the top and pants
  const reg = `
    if (b.y > 1.0) return 3;
    if (b.y < 0.1) return 4;
    float ax = abs(b.x);
    if (${outfit === 'day' ? 1 : 0} == 1 && ax > 0.118 && b.y < 0.86 && b.y > 0.5) return 3;   // t-shirt: bare arms
    if (b.y > 0.62) { if (ax > 0.14 && b.y < 0.635) return 1;                          // sleeve cuff (arms hang to 0.6)
      if (b.y > 0.975 && ax < 0.06) return 1;                                           // collar band
      if (${outfit === 'pj' ? 1 : 0} == 1 && b.z > 0.04 && ax < 0.008 && b.y < 0.98 && b.y > 0.72) return 1;   // button placket
      return 0; }
    if (b.y > 0.56 && ax > 0.13) return 3;                                              // wrist skin below the cuff
    if (b.y > 0.585 && ax < 0.13) return 1;                                             // pajama-top hem band
    if (b.y < 0.13 && b.y > 0.1) return 1;                                              // pant cuff
    return 2;`;
  const extra = outfit === 'pj' ? `if (r == 0 || r == 2) { vec2 q = vec2(atan(b.x, b.z) * 0.09, b.y) * 26.0; vec2 cc = fract(q + vec2(floor(q.y) * 0.5, 0.0)) - 0.5;
      float d = abs(cc.x) + abs(cc.y); if (d < 0.11 || length(cc) < 0.06) { lit = mix(lit, vec3(0.93, 0.86, 0.55), 0.85); shd = mix(shd, vec3(0.5, 0.45, 0.3), 0.7); mid = mix(lit, shd, 0.5); } }` : '';
  const pal = [O.top, O.trim, O.pants, O.skin, O.sock];
  const mat = regionMat(pal, reg, extra, { rim: '#ffe0c0' }); const ID = 800 + Math.floor(Math.random() * 50);
  R.skinned(S.build(prims(J0), R.names, { cell: 0.0065, pad: 0.02 }), mat, ID);
  // head: ball, slightly bigger relative to the body than the adult's (kid)
  const fc = document.createElement('canvas'); fc.width = fc.height = 1024; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; drawKidFace(fc); ft.needsUpdate = true;
  const hm = new THREE.Mesh(new THREE.SphereGeometry(0.15, 64, 40), headMat(ft)); hm.position.set(0, 0.1, 0.012); R.bones.head.add(hm); K.tagMesh(hm);
  { const tag = hm.onBeforeRender, v = new THREE.Vector3(); hm.onBeforeRender = (r, sc, cam, g, mm) => { tag(r, sc, cam, g, mm); v.copy(cam.position); hm.worldToLocal(v); v.normalize(); if (v.z < 0) v.z = 0; mm.uniforms.uCamL.value.copy(v.lengthSq() > 0 ? v.normalize() : v.set(0, 0, 1)); }; }
  // hands (rigid, close-up quality); palms face the thighs
  const skinM = K.toon(O.skin[0], O.skin[1], { mid: '#241c2d', edge: 0.4, post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = 1.0 - max(dot(N, V), 0.0); if (fr > 0.8 && dot(N, uSunL) > -0.1) col = mix(col, vec3(0.42, 0.35, 0.55), 0.45); }` });
  const mk = (L, o) => { const s = L === 'R' ? 1 : -1; const h = hand(skinM, Object.assign({ s, sc: 0.72 }, o)); const g = new THREE.Group(); g.add(h); g.rotation.y = -s * Math.PI / 2; R.bones['wr' + L].add(g); return g; };
  let handL = mk('L', hands.L || {}), handR = mk('R', hands.R || {});
  const setHand = (L, o) => { const old = L === 'L' ? handL : handR; old.parent.remove(old); const n = mk(L, o); if (L === 'L') handL = n; else handR = n; return n; };
  let F0 = ''; const face = E => { const k = JSON.stringify(E); if (k === F0) return; F0 = k; drawKidFace(fc, E); ft.needsUpdate = true; };
  const ground = (gy = 0) => { R.root.updateMatrixWorld(true); let lo = 1e9; for (const n of ['anL', 'anR', 'toeL', 'toeR']) { const p = new THREE.Vector3(); R.bones[n].getWorldPosition(p); lo = Math.min(lo, p.y - (n.startsWith('toe') ? 0.02 : 0.06)); }
    R.root.position.y += gy - lo; R.root.updateMatrixWorld(true); };
  const curl = (L, a = 1, thumb = a) => setHand(L, { curl: [a * 1.3, a * 1.35, a * 1.4, a * 1.4], thumb: thumb * 0.9 });
  return { root: R.root, J: R.bones, set: R.set, curl, vein: () => {}, face, head: hm, setHand, get handL() { return handL; }, get handR() { return handR; }, ground, mat, skinM };
}

export const KID_POSES = {
  stand: { shL: [0, 0, 0.02], shR: [0, 0, -0.02], elL: [0.15, 0, 0], elR: [0.15, 0, 0] },
  // both hands over the mouth, back to the door
  sit: { hipL: [-1.45, 0, -0.05], hipR: [-1.45, 0, 0.05], knL: [1.45, 0, 0], knR: [1.45, 0, 0], shL: [-0.3, 0, -0.05], shR: [-0.3, 0, 0.05], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0] },
  eat: { spine: [0.12, 0, 0], neck: [0.05, 0, 0], hipL: [-1.45, 0, -0.05], hipR: [-1.45, 0, 0.05], knL: [1.45, 0, 0], knR: [1.45, 0, 0], shL: [-0.75, 0, 0.12], shR: [-0.85, 0, -0.12], elL: [-0.75, 0, 0], elR: [-1.05, 0, 0] },
  hush: { neck: [0.12, 0, 0], head: [0.08, 0, 0], shL: [-0.75, 0.0, 0.42], shR: [-0.75, 0, -0.42], elL: [-2.25, 0.5, 0], elR: [-2.25, -0.5, 0] },
};
