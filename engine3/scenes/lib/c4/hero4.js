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
  k.face({}); k.age = 'kid'; return k; }
export function adultKirito(scene) { const k = kirito(scene); k.face({ brow: 0.0 }); k.age = 'adult'; return k; }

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
