// Chunk 3 cave shots: one call builds the cave and the people a shot needs, lip-syncs them from the timeline, and frames the camera.
//   const S = caveSet(E, 's31', { kid: 'wall', nalu: 'sit' }); ... update(f) { S.update(f); S.cam([x,y,z], [x,y,z], fov, focus); }
// Default places: the boy against the west wall where he woke (SPOTS.wake), Nalu sitting cross-legged facing him (SPOTS.nalu).
import * as K from '/core/kit.js'; import { cave, SPOTS, POOL, WATER_Y } from '/scenes/lib/cave.js'; import { tribesman, POSES, crowd } from '/scenes/lib/tribe.js';
import { kiritoKid, KID_POSES } from '/scenes/lib/kirito_kid.js'; import { mouth } from '/scenes/lib/c3/cues.js'; const { THREE } = K;
export { SPOTS, POOL, WATER_Y, POSES, KID_POSES };
export const WALLX = -14.0;
export const EDGE = [1.2, 0, 3.15];                                               // where the boys sit on the pool's lip, facing the water (+z)
/** seat a sitting figure on a ledge: pelvis at height y (legs may hang below) */
export function seatAt(p, y = 0, pelvis = 0.09) { p.root.updateMatrixWorld(true); const v = p.J.hips.getWorldPosition(new THREE.Vector3()); p.root.position.y += y + pelvis - v.y; p.root.updateMatrixWorld(true); }                                                     // the west wall's face behind the wake spot (cave.js cylinder)
export const KIDP = {
  wall: { spine: [-0.15, 0, 0], neck: [0.15, 0, 0], hipL: [-1.25, 0, -0.3], hipR: [-1.25, 0, 0.3], knL: [2.3, 0, 0], knR: [2.3, 0, 0], anL: [0.5, 0, 0], anR: [0.5, 0, 0], shL: [-0.3, 0, -0.15], shR: [-0.3, 0, 0.15], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0] },
  lie: { neck: [-0.1, 0, 0], shL: [0, 0, -0.3], shR: [0, 0, 0.3], hipL: [0, 0, -0.05], hipR: [0, 0, 0.05] },
  sitEdge: { hipL: [-1.5, 0, -0.08], hipR: [-1.5, 0, 0.08], knL: [1.45, 0, 0], knR: [1.45, 0, 0], shL: [-0.2, 0, -0.1], shR: [-0.2, 0, 0.1], elL: [-0.6, 0, 0], elR: [-0.6, 0, 0] },
  sand: { spine: [0.2, 0, 0], neck: [0.2, 0, 0], hipL: [-0.35, 0, -0.12], hipR: [-0.35, 0, 0.12], knL: [2.55, 0, 0], knR: [2.55, 0, 0], anL: [0.7, 0, 0], anR: [0.7, 0, 0], shL: [-0.4, 0, -0.1], shR: [-0.4, 0, 0.1], elL: [-0.6, 0, 0], elR: [-0.6, 0, 0] },
  hug: { spine: [0.45, 0, 0], chest: [0.15, 0, 0], neck: [0.3, 0, 0], hipL: [-2.2, 0, -0.1], hipR: [-2.2, 0, 0.1], knL: [2.5, 0, 0], knR: [2.5, 0, 0], shL: [-1.1, 0, 0.35], shR: [-1.1, 0, -0.35], elL: [-1.4, 0, 0], elR: [-1.4, 0, 0] },
};
/** sit a figure on the floor: lower the root until the pelvis or the feet touch y = gy */
export function sitDown(p, gy = 0, pelvis = 0.09) { p.root.updateMatrixWorld(true); const v = new THREE.Vector3(); let lo = 1e9;
  p.J.hips.getWorldPosition(v); lo = Math.min(lo, v.y - pelvis); for (const n of ['anL', 'anR']) { p.J[n].getWorldPosition(v); lo = Math.min(lo, v.y - 0.05); }
  p.root.position.y += gy - lo; p.root.updateMatrixWorld(true); }
export function caveSet(E, sid, o = {}) {
  const { scene, camera } = E; const C = cave(E, o.cave || {}); const S = { C, sid, E };
  if (o.kid) { const k = kiritoKid(scene); S.k = k; const p = o.kid;
    if (p === 'wall') { k.root.position.set(WALLX + 0.55, 0, SPOTS.wake[2]); k.root.rotation.y = Math.PI / 2; k.set(KIDP.wall); sitDown(k); }
    else if (p === 'lie') { k.root.position.set(WALLX + 0.4, 0.12, SPOTS.wake[2] + 0.6); k.root.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); k.set(KIDP.lie); }
    else if (p === 'edge') { k.root.position.set(EDGE[0], 0, EDGE[2]); k.set(KIDP.sitEdge); seatAt(k, 0.0); }
    k.face({}); }
  if (o.nalu) { const n = tribesman(scene, 'nalu'); S.n = n;
    if (o.nalu === 'sit') { n.root.position.set(WALLX + 1.85, 0, SPOTS.nalu[2]); n.root.rotation.y = -Math.PI / 2; n.set(POSES.sitCross); n.ground(0); }
    else if (o.nalu === 'stand') { n.root.position.set(WALLX + 1.6, 0, SPOTS.nalu[2]); n.root.rotation.y = -Math.PI / 2; n.set(POSES.stand); n.ground(0); } }
  if (o.toa) { const t = tribesman(scene, 'toa'); S.t = t;
    if (o.toa === 'water') { t.root.position.set(EDGE[0] + 0.35, WATER_Y - 0.62, EDGE[2] + 1.25); t.root.rotation.y = Math.PI; t.set(POSES.stand); }
    else if (o.toa === 'edge') { t.root.position.set(EDGE[0] + 0.75, 0, EDGE[2]); t.set(POSES.sitEdge); seatAt(t, 0.0); }
    else { t.set(POSES.stand); } }
  if (o.mother) { S.m = tribesman(scene, 'mother'); S.m.root.position.set(...SPOTS.mother); S.m.set(POSES.stand); S.m.ground(0); }
  if (o.crowd) { const r = K.rnd(26); S.crowd = crowd(scene, o.crowd, i => { const a = -0.9 + 1.8 * (i / Math.max(1, o.crowd - 1)) + (r() - 0.5) * 0.1, rad = 5.5 + r() * 4.5;
      const c = o.crowdAt || SPOTS.wake; const pos = [c[0] + Math.cos(a) * rad, 0, c[2] + Math.sin(a) * rad]; return { pos, yaw: Math.atan2(c[0] - pos[0], c[2] - pos[2]), pose: r() < 0.3 ? POSES.sitCross : POSES.stand }; }); }
  S.focus = o.focus || SPOTS.wake; C.focus(S.focus);
  S.update = (f, extra = {}) => { const t = f / 30 + (o.t0 || 0);
    if (S.k) S.k.face(Object.assign({ mouth: mouth(sid, f, 'K'), blink: (f % 97) < 3 ? 1 : 0 }, extra.k || {}));
    if (S.n) S.n.face(Object.assign({ open: mouth(sid, f, 'L'), blink: (f % 113) < 3 ? 1 : 0 }, extra.n || {}));
    if (S.t) S.t.face(Object.assign({ open: mouth(sid, f, 'T'), blink: (f % 89) < 3 ? 1 : 0 }, extra.t || {}));
    if (S.m) S.m.face(Object.assign({ blink: (f % 101) < 3 ? 1 : 0 }, extra.m || {}));
    S.t_ = t; };
  /** frame the camera; focus = the point whose 7 nearest lamps become real lights */
  S.cam = (p, tgt, fov, focus) => { camera.fov = fov; camera.position.set(...p); camera.lookAt(...tgt); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (focus) C.focus(focus); C.update(S.t_ || 0, camera); };
  S.head = (who, dy = 0) => { const p = (who.head || who.J.head).getWorldPosition(new THREE.Vector3()); p.y += dy; return p; };
  return S;
}
