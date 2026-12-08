// Chunk 4 hero helpers: Kirito per age, and the poses this chunk repeats (prone landing, push-up, stand).
// Owner: c4.
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
import { kiritoKid } from '/scenes/lib/kirito_kid.js';

// Kirito age 10-15: the kirito_kid asset (outfit 'day'). Adapter for chunk-4 code written against the adult API:
// face({open}) means the MOUTH here (adult convention) -> kid {mouth}; eyes via {eyes}; meshes[0] is the ball head.
export function kidKirito(scene) {
  const k = kiritoKid(scene, { outfit: 'day' }); const f0 = k.face;
  k.face = (E = {}) => f0({ mouth: E.open ?? 0, open: E.eyes ?? 1, blink: E.blink ?? 0, wide: E.wide ?? 0, sad: E.sad ?? 0, lookX: E.lookX ?? 0, lookY: E.lookY ?? 0 });
  const ms = []; k.root.traverse(o => { if (o.isMesh && o !== k.head) ms.push(o); }); k.meshes = [k.head, ...ms];
  fixArmWeights(k); k.face({}); k.age = 'kid'; return k; }
/** the kid asset binds with the arms hanging against the thighs, so forearm/wrist vertices also follow the hip/knee bones; with a raised,
 *  bent arm that skin stretches into a long "rod" down to the thigh. Arm vertices (|x| > 0.13, 0.5 < y < 0.97 in bind space) keep only
 *  the arm chain of their own side (sh/el/wr, plus chest near the shoulder). */
function fixArmWeights(k) {
  // bind joints of the kid skeleton (lib/kirito_kid.js), right side (+x); mirrored for the left
  const sh = [0.125, 0.97, -0.005], el = [0.15, 0.775, -0.01], wr = [0.162, 0.6, 0.005], hd = [0.165, 0.5, 0.01], hp = [0.07, 0.63, 0], kn = [0.075, 0.35, 0.01];
  const seg = (p, a, b) => { const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ap = [p[0] - a[0], p[1] - a[1], p[2] - a[2]]; const t = Math.max(0, Math.min(1, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2)));
    return Math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t); };
  k.root.traverse(m => { if (!m.isSkinnedMesh) return; const B = m.skeleton.bones.map(b => b.name), P = m.geometry.attributes.position, SI = m.geometry.attributes.skinIndex, SW = m.geometry.attributes.skinWeight;
    const cls = new Int8Array(P.count);
    const idx = n => B.indexOf(n); const arm = { L: new Set(['shL', 'elL', 'wrL'].map(idx)), R: new Set(['shR', 'elR', 'wrR'].map(idx)) };
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (y > 1.0 || y < 0.3) continue;
      const L = x < 0 ? 'L' : 'R', q = [Math.abs(x), y, z];
      const dA = y < 0.55 ? 9 : Math.min(seg(q, sh, el), seg(q, el, wr)) - 0.035, dL = seg(q, hp, kn) - 0.07, dT = (y > 0.6 ? Math.max(0, Math.hypot(q[0], z) - 0.1) : 9);
      const isArm = dA < dL && dA < dT && y < 0.97; if (isArm && y < 0.74) cls[i] = 1; else if (!isArm) cls[i] = 2; let sum = 0; const w = [];
      for (let j = 0; j < 4; j++) { const bi = SI.getComponent(i, j), v = SW.getComponent(i, j), inArm = arm.L.has(bi) || arm.R.has(bi);
        const keep = isArm ? arm[L].has(bi) || (bi === idx('chest') && y > 0.85) : (!inArm || (y > 0.85 && (bi === idx('shL') || bi === idx('shR')))); w.push(keep ? v : 0); sum += keep ? v : 0; }
      if (sum < 1e-4) { if (isArm) { SI.setXYZW(i, idx(y > 0.69 ? 'el' + L : 'wr' + L), 0, 0, 0); SW.setXYZW(i, 1, 0, 0, 0); } continue; }
      SW.setXYZW(i, w[0] / sum, w[1] / sum, w[2] / sum, w[3] / sum); }
    SI.needsUpdate = true; SW.needsUpdate = true;
    // the SDF skin welds the hanging arm to the flank/thigh: triangles that bridge arm and body vertices stretch into a rod when the arm lifts
    const I = m.geometry.index; let cut = 0;
    if (I) { for (let t = 0; t < I.count; t += 3) { const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2), ca = cls[a], cb = cls[b], cc = cls[c];
      const has1 = ca === 1 || cb === 1 || cc === 1, has2 = ca === 2 || cb === 2 || cc === 2;
      if (has1 && has2) { I.setX(t + 1, a); I.setX(t + 2, a); cut++; } } I.needsUpdate = true; if (cut) for (const mm of [].concat(m.material)) mm.side = THREE.DoubleSide; }
  });
}
/** Kirito at 13-15 (levels 3): the kid asset scaled up 12% */
export function teenKirito(scene) { const k = kidKirito(scene); k.root.scale.setScalar(1.12); k.age = 'teen'; return k; }
export function adultKirito(scene) {
  const k = kirito(scene); const hm = k.J.head.children.find(m => m.isMesh); let tex = null;
  for (const u of Object.values((hm && hm.material.uniforms) || {})) if (u.value && u.value.isTexture && u.value.image && u.value.image.getContext) tex = u.value;
  const f0 = k.face; k.face = (E = {}) => { f0(Object.assign({ brow: 0.0 }, E)); if (tex && (E.singe || E.mouth || E.lid)) { faceOverlay(tex.image, E); tex.needsUpdate = true; } };
  k.head = hm; k.face({ brow: 0.0 }); k.age = 'adult'; return k;
}
/** chunk-4 extras drawn over the adult face decal (same coordinates as lib/kirito_face.js):
 *  mouth 0..1 = open mouth (dark oval, white rim); singe 0..1 = frizzy half eyebrows + soot; lid [L, R] 0..1 = extra eyelid closing per eye (a twitch) */
function faceOverlay(c, E) {
  const g = c.getContext('2d'), S = c.width; g.save(); g.scale(S / 2, -S / 2); g.translate(1, -1); const W = '#f6f1f8';
  if (E.lid) for (const [i, s] of [[0, -1], [1, 1]]) { const a = E.lid[i] || 0; if (a <= 0) continue; const cx = s * 0.3, cy = -0.04, h = 0.17 * (E.open ?? 1);
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(cx - 0.3, cy + h - 2 * h * a, 0.6, 2 * h * a + 0.02); g.restore();
    g.strokeStyle = W; g.lineWidth = 0.03; g.beginPath(); g.moveTo(cx - 0.21, cy + h - 2 * h * a); g.lineTo(cx + 0.21, cy + h - 2 * h * a); g.stroke(); }
  if (E.singe) { const a = E.singe; g.fillStyle = 'rgba(10,8,12,0.6)';
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.32, 0.26, 0.2 * a, 0.08 * a, 0, 0, 7); g.fill(); }
    g.strokeStyle = W; g.lineWidth = 0.028; g.lineCap = 'round';
    for (const s of [-1, 1]) { g.beginPath(); const x0 = s * 0.42, x1 = s * 0.27; g.moveTo(x0, 0.24); for (let i = 1; i <= 6; i++) { const t = i / 6; g.lineTo(x0 + (x1 - x0) * t, 0.24 + (i % 2 ? 0.035 : -0.01)); } g.stroke(); } }
  if (E.mouth) { const m = E.mouth; g.fillStyle = W; g.beginPath(); g.ellipse(0, -0.39, 0.075 + 0.02 * m, 0.03 + 0.09 * m, 0, 0, 7); g.fill(); g.fillStyle = '#0b0710'; g.beginPath(); g.ellipse(0, -0.39, 0.055 + 0.015 * m, 0.012 + 0.075 * m, 0, 0, 7); g.fill(); }
  g.restore();
}

const box3 = new THREE.Box3(), tmp = new THREE.Box3();
/** lowest world y of the hero's skin right now */
export function lowY(k) {
  k.root.updateMatrixWorld(true); box3.makeEmpty();
  for (const m of k.meshes) { if (m.isSkinnedMesh) { m.computeBoundingBox(); tmp.copy(m.boundingBox).applyMatrix4(m.matrixWorld); } else tmp.setFromObject(m); box3.union(tmp); }
  return box3.min.y;
}

/** face-down pose on the ground. The body lies along the group's local +x after yaw.
 *  place(drop, press, t): drop = metres above the rest height; press 0..1 = cheek squashed + fingers dig in; t = seconds (strain tremor) */
export function prone(k, { yaw = 0, x = 0, z = 0, gy = 0, arm = {} } = {}) {
  const A = Object.assign({ ab: 0.95, fx: 0.0, el: 0.35, wr: 0.0, curl: 0.15, nk: 0.0, hx: 0.0, hy: -1.4, hz: 0.0 }, arm);
  const g = new THREE.Group(); k.root.parent.add(g); g.add(k.root);
  k.root.rotation.set(Math.PI / 2, 0, 0);              // front (+z) faces down, head (+y) goes to +z
  const pose = (tr = 0, over = {}) => k.set(Object.assign({
    hips: [0, 0, 0], spine: [-0.05, 0, 0], chest: [-0.05, 0, 0], neck: [A.nk, 0, 0], head: [A.hx, A.hy, A.hz],     // cheek on the stone, face toward camera
    shL: [A.fx, 0, -A.ab - tr], shR: [A.fx, 0, A.ab + tr], elL: [0, 0, -A.el], elR: [0, 0, A.el], wrL: [A.wr, 0, 0], wrR: [A.wr, 0, 0],   // arms spread out flat
    hipL: [0, 0, -0.12], hipR: [0, 0, 0.12], knL: [0.05, 0, 0], knR: [0.0, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0], toeL: [0.2, 0, 0], toeR: [0.2, 0, 0] }, over));
  pose(0); k.curl('L', A.curl); k.curl('R', A.curl);
  g.rotation.y = yaw; g.position.set(x, 0, z);
  const rest = gy - lowY(k) - 0.01;                    // computed once in the final pose: the skin just touches the sand
  return { g, rest,
    /** over: bone overrides {bone: [x,y,z]} (chin lift, elbow under...), also {tiltZ} = chest lift about the hips */
    place(drop = 0, press = 0, t = 0, over = {}) {
      const tr = press * 0.015 * Math.sin(t * 37);       // shaking strain
      pose(tr, over); g.rotation.z = over.tiltZ || 0; k.curl('L', A.curl + press * 0.5); k.curl('R', A.curl + press * 0.5); k.vein(press * 0.8);
      g.position.y = rest + drop; g.updateMatrixWorld(true);
    } };
}

/** prone-pose overrides for the push-up attempts. lift 0..1 = chest up on both hands; elbow 0..1 = only the right forearm under him */
export function pushOver(lift = 0, { elbow = 0, chin = 0, shake = 0, t = 0 } = {}) {
  const tr = shake * 0.03 * Math.sin(t * 43), hy = -1.4 + 0.6 * Math.max(lift, elbow);
  const o = { neck: [-0.05 - 0.3 * chin - 0.2 * lift, 0, 0], head: [0, hy, 0], tiltZ: 0.02 + 0.1 * lift + 0.05 * elbow + tr * 0.3 };
  if (lift > 0) Object.assign(o, { shL: [-1.2 * lift, 0, -0.95 + 0.6 * lift + tr], shR: [-1.2 * lift, 0, 0.95 - 0.6 * lift - tr], elL: [0, 0, -0.35 - 0.85 * lift], elR: [0, 0, 0.35 + 0.85 * lift] });
  if (elbow > 0) Object.assign(o, { shL: [-1.3 * elbow, 0, -0.95 + 0.75 * elbow + tr], elL: [0, 0, -0.35 - 1.6 * elbow] });   // the near arm (camera side)
  return o;
}

// ---- upright key poses for getting up (WIN shots). Blend with blendPose(a, b, u); then k.set(p) and k.ground(y).
export const UP = {
  all4: { spine: [1.0, 0, 0], chest: [0.45, 0, 0], neck: [-0.7, 0, 0], head: [-0.45, 0, 0],
    shL: [-1.35, 0, -0.15], shR: [-1.35, 0, 0.15], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], wrL: [0.9, 0, 0], wrR: [0.9, 0, 0],
    hipL: [-0.1, 0, -0.08], hipR: [-0.1, 0, 0.08], knL: [1.6, 0, 0], knR: [1.6, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0], toeL: [-0.3, 0, 0], toeR: [-0.3, 0, 0] },
  knee: { spine: [0.35, 0, 0], chest: [0.1, 0, 0], neck: [-0.2, 0, 0], head: [-0.1, 0, 0],
    shL: [-0.5, 0, -0.25], shR: [-0.2, 0, 0.2], elL: [-0.6, 0, 0], elR: [-0.4, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
    hipL: [-0.05, 0, -0.08], hipR: [-1.55, 0, 0.12], knL: [1.6, 0, 0], knR: [1.55, 0, 0], anL: [0.6, 0, 0], anR: [0.0, 0, 0], toeL: [-0.4, 0, 0], toeR: [0, 0, 0] },
  kneel: { spine: [0.15, 0, 0], chest: [0.05, 0, 0], neck: [-0.1, 0, 0], head: [-0.05, 0, 0],
    shL: [-0.2, 0, -0.2], shR: [-0.2, 0, 0.2], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
    hipL: [-0.05, 0, -0.08], hipR: [-0.05, 0, 0.08], knL: [1.6, 0, 0], knR: [1.6, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0], toeL: [-0.4, 0, 0], toeR: [-0.4, 0, 0] },
  squat: { spine: [0.5, 0, 0], chest: [0.15, 0, 0], neck: [-0.35, 0, 0], head: [-0.2, 0, 0],
    shL: [-0.6, 0, -0.2], shR: [-0.6, 0, 0.2], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
    hipL: [-1.3, 0, -0.12], hipR: [-1.3, 0, 0.12], knL: [1.9, 0, 0], knR: [1.9, 0, 0], anL: [-0.5, 0, 0], anR: [-0.5, 0, 0], toeL: [0.2, 0, 0], toeR: [0.2, 0, 0] },
  stand: { spine: [0.08, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], head: [-0.05, 0, 0],
    shL: [0, 0, -0.12], shR: [0, 0, 0.12], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
    hipL: [-0.05, 0, -0.1], hipR: [-0.05, 0, 0.1], knL: [0.12, 0, 0], knR: [0.12, 0, 0], anL: [-0.05, 0, 0], anR: [-0.05, 0, 0], toeL: [0, 0, 0], toeR: [0, 0, 0] },
  fist: { spine: [-0.05, 0, 0], chest: [-0.08, 0, 0], neck: [0.05, 0, 0], head: [-0.25, 0, 0],
    shL: [0, 0, -0.15], shR: [-2.75, 0, 0.45], elL: [-0.2, 0, 0], elR: [-0.25, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
    hipL: [-0.02, 0, -0.12], hipR: [-0.02, 0, 0.12], knL: [0.05, 0, 0], knR: [0.05, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0], toeL: [0, 0, 0], toeR: [0, 0, 0] },
};
/** piecewise blend through keys [[frame, poseName], ...] with smoothstep easing between keys */
export function track(keys, f) {
  if (f <= keys[0][0]) return UP[keys[0][1]]; for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) { const [a, pa] = keys[i - 1], [b, pb] = keys[i]; return blendPose(UP[pa], UP[pb], K.ease((f - a) / (b - a))); }
  return UP[keys[keys.length - 1][1]];
}
export function blendPose(a, b, u) {
  const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { const p = a[key] || [0, 0, 0], q = b[key] || [0, 0, 0]; o[key] = [0, 1, 2].map(i => p[i] + (q[i] - p[i]) * u); } return o;
}
