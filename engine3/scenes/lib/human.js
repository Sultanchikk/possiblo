// opts.fem: softer female face (lashes, lip colour, blush, softer jaw; from c2). opts.softCheeks: no shadow spot on the cheek (c3 guard).
// Close-up humans for the film (operator, commander, guards): implicit-modelled head + shirt torso + posable arm, cel skin with a
// violet-shifted shadow and a warm edge, face drawn as a decal (eyes, brows, nose lines, mouth with lip-sync), hair as a clipped shell.
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; const { THREE } = K;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const CAST = {
  operator: { skin: '#c99272', skinS: '#a06e6a', skinM: '#a8766c', hair: '#2a1d1a', hairS: '#120b0c', shirt: '#3d4f63', shirtS: '#1f2838', iris: '#4a3222',
              hairStyle: 'short', beard: 0, age: 0, brow: 0.024, headset: true },
  commander: { skin: '#b98468', skinS: '#8f6463', skinM: '#99685f', hair: '#8f8a86', hairS: '#4b4650', shirt: '#2b3442', shirtS: '#141a24', iris: '#56636e',
               hairStyle: 'crop', beard: 1, beardCol: '#7d7774', age: 1, brow: 0.028, boards: true },
  guard: { skin: '#a8765c', skinS: '#7a5452', skinM: '#8a5d55', hair: '#1a1414', hairS: '#0a0708', shirt: '#2e3329', shirtS: '#15180f', iris: '#2a1d14', hairStyle: 'crop', beard: 0, age: 0, brow: 0.026 },
};

function skinMat(c, faceTex) {
  const m = K.toon(c.skin, c.skinS, { mid: c.skin, edge: 0.42,
    uniforms: { uFace: { value: faceTex }, uWarm: { value: K.hex('#ffcf9a') }, uFS: { value: 0.1 }, uNeckS: { value: K.hex(c.skinS) } },
    decl: 'uniform sampler2D uFace; uniform vec3 uWarm; uniform float uFS; uniform vec3 uNeckS;',
    post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = 1.0 - max(dot(N, V), 0.0);
      if (fr > 0.78 && dot(N, uSunL) > -0.2) col = mix(col, uWarm, 0.35);
      vec3 o = vOPos; if (uFS > 0.0 && o.y < -0.05 - 0.15 * max(o.z - 0.02, 0.0) && o.y > -0.2) col = mix(col, uNeckS, 0.55);                       // shadow under the jaw
      if (o.z > 0.0 && vONrm.z > 0.12) { vec4 fc = texture(uFace, vec2(o.x, o.y - 0.055) / uFS * 0.5 + 0.5); col = mix(col, fc.rgb, fc.a * smoothstep(0.12, 0.3, vONrm.z)); } }` });
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vOPos; out vec3 vONrm;').replace('vUv = uv;', 'vUv = uv; vOPos = position; vONrm = normal;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vOPos; in vec3 vONrm;'); return m;
}

/** face decal. coords -1..1 over a 0.2 m square centred 5.5 cm above the head origin. E: {open (mouth 0..1), brow (-1 frown .. 1 raised), look [x,y], blink, tense} */
function drawFace(cv, c, E = {}) {
  const g = cv.getContext('2d'), Sz = cv.width; g.clearRect(0, 0, Sz, Sz); g.save(); g.scale(Sz / 2, -Sz / 2); g.translate(1, -1);
  const INK = '#2b1830', open = E.open || 0, br = E.brow || 0, [lx, ly] = E.look || [0, 0], blink = E.blink || 0, tense = E.tense || 0;
  const line = (pts, w, col = INK) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const taper = (pts, w) => { for (let i = 0; i < pts.length - 1; i++) { const t = i / (pts.length - 2 || 1); line([pts[i], pts[i + 1]], w * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)))); } };
  for (const s of [-1, 1]) {
    const cx = s * 0.3, cy = 0.02, w = 0.16, h = 0.085 * (c.fem ? 1.18 : 1) * (1 - blink) * (1 - 0.25 * tense);
    // eye white (almond), iris, pupil, highlight
    g.save(); g.beginPath(); g.moveTo(cx - w, cy); g.quadraticCurveTo(cx - s * 0.02, cy + h * 2.0, cx + w, cy + 0.01); g.quadraticCurveTo(cx, cy - h * 1.5, cx - w, cy); g.closePath();
    g.fillStyle = '#efe4df'; g.fill(); g.clip();
    const ix = cx + lx * 0.06, iy = cy + 0.025 + ly * 0.03; g.fillStyle = c.iris; g.beginPath(); g.arc(ix, iy, 0.088, 0, 7); g.fill();
    g.fillStyle = '#0b0608'; g.beginPath(); g.arc(ix, iy, 0.038, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ix + 0.028, iy + 0.028, 0.02, 0, 7); g.fill(); g.beginPath(); g.arc(ix - 0.025, iy - 0.03, 0.008, 0, 7); g.fill();
    g.fillStyle = 'rgba(80,40,60,0.35)'; g.fillRect(cx - w, cy + h * 0.65, 2 * w, 0.2); g.restore();                                     // lid shadow on the eyeball
    taper([[cx - w * 1.05, cy - 0.005], [cx - w * 0.4, cy + h * 1.35], [cx + w * 0.4, cy + h * 1.3], [cx + w * 1.05, cy + 0.015]], 0.035);   // upper lid (thick)
    if (c.fem && blink < 0.9) { for (let q = 0; q < 4; q++) { const t = 0.45 + q * 0.18; const lx0 = cx + s * w * t, ly0 = cy + h * (1.38 - (t - 0.4) * 1.0); line([[lx0, ly0], [lx0 + s * 0.05, ly0 + 0.045 - q * 0.008]], 0.018); } }
    line([[cx - w * 0.6, cy - h * 0.75], [cx + w * 0.2, cy - h * 0.85], [cx + w * 0.8, cy - h * 0.4]], 0.012);                       // lower lid
    line([[cx - w * 0.75, cy + h * 1.55 + 0.03], [cx + w * 0.6, cy + h * 1.55 + 0.035]], 0.01, 'rgba(43,24,48,0.6)');                  // lid crease
    if (c.age) line([[cx + s * w * 1.1, cy - 0.01], [cx + s * w * 1.35, cy - 0.05]], 0.01, 'rgba(43,24,48,0.5)');                    // crow's foot
    // brow: inner end drops with frown, rises with surprise
    const bi = cy + 0.2 + br * 0.07 - tense * 0.05, bo = cy + 0.23 + br * 0.03;
    if (c.fem) { taper([[s * 0.13, bi + 0.005], [s * 0.3, bi + 0.065], [s * 0.45, bo + 0.02], [s * 0.55, bo - 0.03]], 0.04); if (tense > 0.2) line([[s * 0.09, cy + 0.17], [s * 0.07, cy + 0.11]], 0.01, 'rgba(43,24,48,0.4)'); continue; }
    g.fillStyle = c.hair === '#8f8a86' ? '#5e5856' : '#22160f'; g.beginPath(); const x0 = s * 0.12, x1 = s * 0.56;
    g.moveTo(x0, bi); g.quadraticCurveTo((x0 + x1) / 2, (bi + bo) / 2 + 0.05, x1, bo - 0.02); g.lineTo(x1, bo - 0.045); g.quadraticCurveTo((x0 + x1) / 2, (bi + bo) / 2 + 0.0, x0, bi - c.brow * 2.4); g.closePath(); g.fill();
    if (tense > 0.2) line([[s * 0.09, cy + 0.17], [s * 0.06, cy + 0.08]], 0.012, 'rgba(43,24,48,0.55)');                             // frown crease
  }
  // painted shadow shapes, violet-shifted, like the cel shading in the design
  g.fillStyle = 'rgba(90,40,80,0.22)';
  if (c.fem) { g.fillStyle = 'rgba(210,95,95,0.2)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.4, -0.2, 0.14, 0.08, 0, 0, 7); g.fill(); } g.fillStyle = 'rgba(90,40,80,0.22)'; }
  else for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.33, 0.13, 0.2, 0.045, 0, 0, 7); g.fill(); }
    g.beginPath(); g.ellipse(0, -0.66, 0.12, 0.035, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(160,80,80,0.35)'; g.beginPath(); g.ellipse(0, -0.585, 0.12, 0.03, 0, 0, 7); g.fill();
  // nose: side line + nostril
  line([[-0.06, -0.29], [-0.02, -0.32], [0.02, -0.32], [0.06, -0.29]], 0.014, 'rgba(43,24,48,0.55)');
  // nasolabial folds
  for (const s of [-1, 1]) if (c.age || tense > 0.3) line([[s * 0.17, -0.3], [s * 0.21, -0.42], [s * 0.19, -0.5]], 0.01, `rgba(43,24,48,${0.15 + 0.15 * c.age + 0.15 * tense})`);
  // stubble / beard
  if (c.beard) { const R = K.rnd(9);                                                     // stubble: fine dots, dense on the chin, thinning up the cheeks
    for (let i = 0; i < 2600; i++) { const x = (R() - 0.5) * 0.9, y = -0.2 - R() * 0.75; const r2 = (x / 0.42) ** 2 + ((y + 0.55) / 0.42) ** 2;
      if (r2 > 1 || (Math.abs(x) < 0.2 && y > -0.62 && y < -0.47) || (Math.abs(x) < 0.17 && y > -0.42)) continue;
      const d = Math.min(1, (1 - r2) * 3) * (y < -0.3 ? 1 : (y + 0.2) / -0.1); g.fillStyle = `rgba(70,60,66,${0.5 * d})`; g.fillRect(x, y, 0.008, 0.008); } }
  // mouth
  const my = -0.53, mw = 0.17 - open * 0.03;
  if (open > 0.15) { g.fillStyle = '#3a1520'; g.beginPath(); g.moveTo(-mw, my); g.quadraticCurveTo(0, my + 0.02 + open * 0.03, mw, my); g.quadraticCurveTo(0, my - open * 0.16, -mw, my); g.fill();
    if (open > 0.3) { g.fillStyle = '#efe6e0'; g.fillRect(-mw * 0.55, my - 0.012, mw * 1.1, 0.02); } }
  if (c.fem) { g.fillStyle = 'rgba(150,50,60,0.55)'; g.beginPath(); g.ellipse(0, my - 0.03 - open * 0.05, mw * 0.95, 0.05 + open * 0.05, 0, 0, 7); g.fill(); }
  taper([[-mw - 0.02, my - 0.01 - tense * 0.01], [-mw * 0.3, my + 0.006], [mw * 0.3, my + 0.006], [mw + 0.02, my - 0.01 - tense * 0.01]], 0.026);
  line([[-0.06, my - 0.09 - open * 0.14], [0.06, my - 0.09 - open * 0.14]], 0.012, 'rgba(43,24,48,0.5)');                           // lower lip shadow
  g.restore();
}

function headPrims(c) {
  const P = [], E = (ce, r, k = 0.02, rot) => P.push(S.ellipsoid(ce, r, 'h', k, rot)), C = (a, b, r0, r1, k = 0.02) => P.push(S.cone(a, b, r0, r1, 'h', k));
  E([0, 0.1, -0.012], [0.077, 0.093, 0.098]);                                   // cranium
  E([0, 0.04, 0.02], c.fem ? [0.052, 0.066, 0.072] : [0.055, 0.068, 0.074], 0.03);   // face mass (narrower)
  E([0, -0.025, 0.04], [0.035, 0.026, 0.042], 0.045);                           // mouth / jaw front
  if (c.fem) E([0, -0.03, 0.055], [0.02, 0.014, 0.016], 0.03); else
  E([0, -0.037, 0.06], [0.024, 0.017, 0.018], 0.03);                           // chin
  for (const s of [-1, 1]) {
    E([s * 0.04, c.fem ? 0.048 : 0.052, 0.044], c.fem ? [0.024, 0.02, 0.026] : [0.026, 0.019, 0.028], 0.05);   // cheekbone
    if (c.softCheeks) E([s * 0.043, 0.022, 0.03], [0.03, 0.034, 0.034], 0.05);   // opts.softCheeks: fills the hollow under the cheekbone (no toon-shadow spot)
    E([s * (c.fem ? 0.04 : 0.045), c.fem ? 0.008 : 0.0, -0.004], [0.016, 0.03, 0.028], 0.045);                    // jaw angle
    C([s * 0.043, -0.016, 0.004], [s * 0.017, -0.04, 0.055], 0.014, 0.013, 0.04);  // jawline to the chin
    E([s * 0.078, 0.058, -0.006], [0.01, 0.025, 0.017], 0.008, [0, s * 0.45, 0]);  // ears
    E([s * 0.012, 0.031, 0.088], [0.01, 0.009, 0.009], 0.008);                  // nostril wings
    if (!c.fem) E([s * 0.03, 0.074, 0.075], [0.02, 0.009, 0.012], 0.012); }   // brow arch (not on the softer face)
  E([0, 0.099, 0.067], c.fem ? [0.045, 0.01, 0.014] : [0.05, 0.014, 0.02], 0.02);  // brow ridge
  C([0, 0.084, 0.082], [0, 0.04, 0.1], 0.009, 0.012, 0.012);                    // nose bridge -> tip
  E([0, 0.036, 0.097], c.fem ? [0.011, 0.01, 0.01] : [0.013, 0.012, 0.012], 0.01);  // nose ball
  E([0, 0.003, 0.074], [0.026, 0.011, 0.016], 0.012);                           // lips
  C([0, 0.0, -0.02], [0, -0.1, -0.02], 0.041, 0.054, 0.025);                    // neck (thinner: shadow under the jaw)
  return P;
}
function torsoPrims(c) {
  const P = [], E = (ce, r, k = 0.05, rot) => P.push(S.ellipsoid(ce, r, 't', k, rot)), C = (a, b, r0, r1, k = 0.05) => P.push(S.cone(a, b, r0, r1, 't', k));
  E([0, -0.27, 0], [0.2, 0.2, 0.115], 0.1); E([0, -0.47, 0.0], [0.17, 0.17, 0.105], 0.12);
  for (const s of [-1, 1]) C([s * 0.05, -0.1, -0.01], [s * 0.19, -0.17, -0.005], 0.05, 0.065, 0.1);                          // trapezius slope into the shoulder
  return P;
}

/** build a person. returns {root, head, torso, armR:{sh, el}, face(E), mug(bool)} ; root at the base of the neck */
export function person(scene, kind = 'operator', opts = {}) {
  const c = Object.assign({}, CAST[kind], opts), root = new THREE.Group(); scene.add(root);
  const fc = document.createElement('canvas'); fc.width = fc.height = 512; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const skin = skinMat(c, ft), shirt = K.toon(c.shirt, c.shirtS, { edge: 0.45 }), hairM = K.toon(c.hair, c.hairS, { edge: 0.5, mid: c.hair,
    post: `{ float a = vHP.x * 38.0 + sin(vHP.z * 25.0 + vHP.x * 9.0) * 0.6; float st = abs(fract(a) - 0.5); float brk = fract(sin(floor(a) * 12.9898) * 43758.5); if (st < 0.045 && brk > 0.45 && vHP.z > -0.06) col *= 0.7;
      vec3 V = normalize(cameraPosition - vWPos); float hl = pow(max(dot(N, normalize(uSunL + V)), 0.0), 30.0); if (hl > 0.75 && st > 0.12 && st < 0.3) col = mix(col, col * 1.5 + 0.05, 0.6); }` });
  hairM.vertexShader = hairM.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vHP;').replace('vUv = uv;', 'vUv = uv; vHP = position;'); hairM.fragmentShader = hairM.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vHP;');
  const mesh = (geo, mat, parent) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); parent.add(m); return m; };
  const torso = new THREE.Group(); root.add(torso);
  const head = new THREE.Group(); head.position.set(0, 0.075, 0.01); torso.add(head);
  const HP = headPrims(c); mesh(S.build(HP, ['h'], { cell: 0.0035, pad: 0.02 }), skin, head);
  // hair: shell of the cranium above the hairline
  const cran = [S.ellipsoid([0, 0.1, -0.012], [0.079, 0.093, 0.098], 'h', 0.02), S.ellipsoid([0, 0.045, -0.055], [0.066, 0.05, 0.05], 'h', 0.04)];   // + nape
  if (c.hairStyle === 'short') { const R = K.rnd(5); cran.push(S.ellipsoid([0.02, 0.172, 0.055], [0.045, 0.014, 0.04], 'h', 0.02, [0.35, 0, -0.3]));
    for (let i = 0; i < 6; i++) { const x = -0.05 + i * 0.02, z = 0.05 - Math.abs(x) * 0.6;                       // swept-back locks
      cran.push(S.ellipsoid([x, 0.163 - x * x * 6, z - 0.03], [0.014, 0.01, 0.055], 'h', 0.012, [0.25, x * 2, -x * 4])); }
    cran.push(S.ellipsoid([0.02, 0.15, 0.085], [0.03, 0.01, 0.02], 'h', 0.012, [0.8, 0, -0.4])); }
  // hairline: front edge high on the forehead, down the temples to the top of the ears, low at the nape
  const hl = (x, y, z) => { const ax = Math.abs(x); if (ax > 0.06 && y < 0.098 && Math.abs(z + 0.006) < 0.032) return 1; const front = 0.128 + (c.age ? 0.01 : 0) - 0.25 * Math.max(0, ax - 0.03); const side = 0.085, back = 0.005;
    const tf = Math.min(1, Math.max(0, (z - 0.0) / 0.06)), tb = Math.min(1, Math.max(0, (-z - 0.0) / 0.06)); const yl = z > 0 ? side + (front - side) * tf : side + (back - side) * tb; return yl + (c.hairStyle === 'short' ? 0.004 : 0.002) * Math.sin(Math.atan2(x, z) * 11) - y; };
  mesh(S.build(cran, ['h'], { cell: 0.0035, pad: 0.03, offset: c.hairStyle === 'short' ? 0.006 : 0.004, clip: hl }), hairM, head);
  // shirt torso + collar + optional shoulder boards / headset
  mesh(S.build(torsoPrims(c), ['t'], { cell: 0.009, pad: 0.04, clip: (x, y, z) => y + 0.05 - 0.0 }), shirt, torso).position.y = 0.0;
  const col = K.toon(c.shirt, c.shirtS, { edge: 0.45 }); for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(0.07, 0.008, 0.06); const m = mesh(g, col, torso); m.position.set(s * 0.045, -0.035, 0.03); m.rotation.set(0.5, 0, s * 0.45); }
  if (c.boards) { const bm = K.toon('#1b2130', '#0d1018'), gm = K.toon('#d7b46a', '#8c6e35'); for (const s of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(0.1, 0.012, 0.05), bm, torso); b.position.set(s * 0.15, -0.105, 0); b.rotation.z = -s * 0.25;
      for (let i = 0; i < 3; i++) { const st = mesh(new THREE.BoxGeometry(0.012, 0.004, 0.04), gm, b); st.position.set(-0.03 + i * 0.022, 0.008, 0); } } }
  if (c.headset) { const hm = K.toon('#2a2c32', '#111216'); const band = mesh(new THREE.TorusGeometry(0.088, 0.006, 6, 24, Math.PI), hm, head); band.position.set(0, 0.095, -0.005);
    const cup = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 16), hm, head); cup.rotation.z = Math.PI / 2; cup.position.set(-0.09, 0.07, -0.005);
    const boom = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.09, 6), hm, head); boom.position.set(-0.075, 0.03, 0.04); boom.rotation.set(1.2, 0, 0.35); }
  // right arm: shoulder -> elbow -> hand (mitten with thumb), sleeve to the elbow
  const sh = new THREE.Group(); sh.position.set(0.2, -0.19, 0); torso.add(sh);
  mesh(S.build([S.ellipsoid([0, -0.02, 0], [0.065, 0.06, 0.065], 'a', 0.03), S.cone([0, 0, 0], [0, -0.27, 0], 0.055, 0.044, 'a', 0.04)], ['a'], { cell: 0.006 }), shirt, sh);
  const el = new THREE.Group(); el.position.y = -0.27; sh.add(el);
  mesh(S.build([S.cone([0, 0, 0], [0, -0.24, 0], 0.036, 0.027, 'a', 0.02), S.ellipsoid([0, -0.29, 0.01], [0.022, 0.045, 0.036], 'a', 0.02), S.cone([0, -0.27, 0.03], [-0.01, -0.31, 0.06], 0.011, 0.009, 'a', 0.01)], ['a'], { cell: 0.0035 }), skin, el);
  const cuff = mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.05, 14), shirt, el); cuff.position.y = -0.01;
  let mugG = null; if (opts.mug) { mugG = new THREE.Group(); el.add(mugG); mugG.position.set(0, -0.3, 0.06);
    const mm = K.toon('#d8d2c8', '#8d8794'), cof = K.toon('#3a2216', '#1c100a'); mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 20), mm, mugG);
    const top = mesh(new THREE.CircleGeometry(0.035, 20), cof, mugG); top.rotation.x = -Math.PI / 2; top.position.y = 0.04;
    const hd = mesh(new THREE.TorusGeometry(0.025, 0.007, 6, 12), mm, mugG); hd.position.set(0.045, 0, 0); }
  let E0 = {};
  return { root, head, torso, arm: { sh, el }, mug: mugG, c,
    face(E) { const k = JSON.stringify(E); if (k === E0) return; E0 = k; drawFace(fc, c, E); ft.needsUpdate = true; } };
}

/** control-room screens: canvas textures drawn per frame */
export function screen(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return { cv, tex: t, g: cv.getContext('2d'), update(...a) { draw(cv.getContext('2d'), w, h, ...a); t.needsUpdate = true; } }; }
export function screenMat(tex, gain = 1) {
  return K.toon('#000000', '#000000', { emit: 0, uniforms: { uScr: { value: tex }, uGain: { value: gain } }, decl: 'uniform sampler2D uScr; uniform float uGain;',
    post: 'col = texture(uScr, vUv).rgb * uGain;', fog: false });
}
