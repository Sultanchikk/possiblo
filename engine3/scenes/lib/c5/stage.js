// c5 only: one staging helper for the cave shots of sections D-G (who is where, poses, lip-sync, dimmed lamps).
// caveShot(frames, cfg) returns a scene build(). cfg:
//   cast: { name: { kind ('kirito' | tribe kind), at: [x,y,z], yaw, pose(t, A) -> pose, face(t, A) -> face params, line: [clip, startSec], scale } }
//   crowd: true | false | 'half' (section G: old people, mothers, kids only), focus: point for c3's lamp choice, crowdLook: [x,y,z] (everyone looks there) or fn(t, i) -> [point, amount]
//   dim: 0..1 (G: half the lamps out), halo: multiplier for the lamp halos (close-ups), key: { at, col, r } extra point light (slot 6)
//   caveOpts (c3 cave opts, e.g. lampR), post(t, A) after the cave update (ripples), glow (bloom multiplier)
//   cam(camera, t, A) with A = actors (+ A.head(name) world head pos), update(t, A) for extras, setup(E, A) once.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { lip } from '/scenes/lib/c5/lips.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K;
export const SPOT = { kirito: [5.2, 0, 0.8], nalu: [7.3, 0, 0.3], edge: [4.35, 0, 4.9], crowdC: [0, 0.7, -4.5] };
export const KYAW = -1.75;   // Kirito sits facing between Kai (at the sand) and the crowd
export const KSIT = { hipL: [-1.5, 0, -0.12], hipR: [-1.5, 0, 0.12], knL: [2.75, 0, 0], knR: [2.75, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0], spine: [0.2, 0, 0], shL: [-0.35, 0, -0.1], shR: [-0.35, 0, 0.1], elL: [-1.1, 0, 0], elR: [-1.1, 0, 0], neck: [0, 0, 0], head: [0, 0, 0] };
export const KSTAND = { hipL: [0, 0, -0.05], hipR: [0, 0, 0.05], knL: [0, 0, 0], knR: [0, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], shL: [0, 0, -0.08], shR: [0, 0, 0.08], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], neck: [0, 0, 0], head: [0, 0, 0] };
export const TSTAND = { hipL: [0, 0, 0], hipR: [0, 0, 0], knL: [0, 0, 0], knR: [0, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], shL: [0, 0, 0.1], shR: [0, 0, -0.1], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], neck: [0, 0, 0], head: [0, 0, 0] };
export const mix = (a, b, k) => { const o = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[n] ?? b[n], y = b[n] ?? a[n]; o[n] = typeof x === 'number' ? x + (y - x) * k : (x || [0, 0, 0]).map((v, j) => v + ((y || [0, 0, 0])[j] - v) * k); } return o; };
export const yawTo = (from, to) => Math.atan2(to[0] - from[0], to[2] - from[2]);
export const breathe = (t, a = 1) => ({ spine: [0.03 * a * Math.sin(t * 2.4), 0, 0] });
export function caveShot(frames, cfg) {
  return async function build(E) {
    const { scene, camera, G } = E; const C = C5.cave(E, cfg.caveOpts); const r = K.rnd(frames + 7);
    const crowd = cfg.crowd === false ? [] : C5.people(scene, { skip: cfg.crowd === 'half' ? [0, 5, 6, 9, 12, 15, ...(cfg.skip || [])] : (cfg.skip || []) });
    const A = { crowd, C, E };
    for (const [name, c] of Object.entries(cfg.cast || {})) {
      const P = c.kind === 'kirito' ? kirito(scene) : C5.tribesman(scene, c.kind, c.opts); if (c.scale) P.root.scale.setScalar(c.scale);
      P.cfg = c; P.kind = c.kind; A[name] = P; if (c.rot) P.root.rotation.order = 'YXZ'; if (c.lap) C5.lap(P); if (c.kind === 'kirito') { P.curl('L', c.curl ?? 0.35); P.curl('R', c.curl ?? 0.35); P.face(c.face0 || { brow: 0 }); }
    }
    A.head = n => { const v = new THREE.Vector3(); A[n].root.updateMatrixWorld(true); A[n].J.head.getWorldPosition(v); return v; };
    // section G: half the lamps out (c3's cave: lamp.on = false hides the flame and drops its light; halos parked here), the rest a little lower
    const dim = cfg.dim || 0;
    if (dim) { const off = new Set(cfg.lampsOff || C.lamps.map((l, i) => i).filter(i => i % 2 === 1)); C.lamps.forEach((l, i) => { if (off.has(i)) { l.on = false; if (C.halos) C.halos.geometry.attributes.position.setXYZ(i, 0, -999, 0); } });
      if (C.halos) C.halos.geometry.attributes.position.needsUpdate = true; }
    if (cfg.key) C.setKey(cfg.key); else if (cfg.focus) C.focus(cfg.focus);
    if (cfg.glow !== undefined) E.GLOW.amount *= cfg.glow;
    if (cfg.setup) cfg.setup(E, A);
    return { frames, update(f) {
      const t = f / 30; G.uTime.value = t; const hm = (cfg.halo ?? 1) * (1 - 0.3 * dim); if (C.halos) C.halos.material.uniforms.uI.value = 0.75 * hm;
      for (const [name, c] of Object.entries(cfg.cast || {})) { const P = A[name];
        const at = typeof c.at === 'function' ? c.at(t, A) : c.at; P.root.position.set(at[0], 0, at[2]); P.root.rotation.y = typeof c.yaw === 'function' ? c.yaw(t, A) : (c.yaw || 0);
        if (c.rot) P.root.rotation.x = c.rot(t, A);
        if (c.pose) P.set(c.pose(t, A)); if (c.float) P.root.position.y = at[1]; else { P.ground(at[1] || 0); if (c.sink) P.root.position.y -= c.sink; }
        const lo = c.line ? lip(c.line[0], t - c.line[1]) : 0, fe = c.face ? c.face(t, A, lo) : null;
        if (P.kind === 'kirito') { if (fe) P.face(fe); } else P.face(Object.assign({ open: lo * 0.9, blink: ((t + name.length * 0.7) % 2.9) > 2.8 }, fe || {})); }
      const look = cfg.crowdLook; if (look) crowd.forEach((P, i) => { const v = typeof look === 'function' ? look(t, i, A) : Array.isArray(look[0]) ? look : [look, 1]; /* a point, or [point, amount] */ if (v) C5.lookAt(P, v[0], v[1]); });
      if (cfg.update) cfg.update(t, A);
      cfg.cam(camera, t, A); camera.updateMatrixWorld(); C.update(t, camera); if (cfg.post) cfg.post(t, A);
    } };
  };
}

// camera helpers: a close-up on a head from a direction (unit xz), distance d, height offset dy, sideways offset sd
export const NK = { k: SPOT.kirito, n: SPOT.nalu };
export const dirTo = (a, b) => { const x = b[0] - a[0], z = b[2] - a[2], l = Math.hypot(x, z); return [x / l, z / l]; };
export function cu(c, h, dir, d, dy = 0, sd = 0, fov = 27, ly = 0.04) { c.fov = fov; c.position.set(h.x + dir[0] * d - dir[1] * sd, h.y + dy, h.z + dir[1] * d + dir[0] * sd); c.lookAt(h.x, h.y + ly, h.z); }
export const KN = yawTo(SPOT.kirito, SPOT.nalu), NKY = yawTo(SPOT.nalu, SPOT.kirito);
/** CCD IK: turn the bones of a chain (e.g. ['shR', 'elR']) so the tip bone ('wrR') reaches a world target. Call after set(), before ground(). */
export function reach(P, chain, tip, target, iters = 10) {
  const T = new THREE.Vector3(...(target.isVector3 ? target.toArray() : target)), w = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), pq = new THREE.Quaternion();
  for (let it = 0; it < iters; it++) for (const n of [...chain].reverse()) { const B = P.J[n]; P.root.updateMatrixWorld(true);
    B.getWorldPosition(b); P.J[tip].getWorldPosition(w); const v1 = w.sub(b).normalize(), v2 = T.clone().sub(b).normalize(); if (v1.dot(v2) > 0.99999) continue;
    q.setFromUnitVectors(v1, v2); B.parent.getWorldQuaternion(pq); const local = pq.clone().invert().multiply(q).multiply(pq); B.quaternion.premultiply(local); }
  P.root.updateMatrixWorld(true);
}

// section G: Kirito back in the pool, chest-deep at the rim, facing the cave (-Z); the black stone (c5 asset, lib/c5/stone.js)
export const KW = [1.5, -1.52, 4.9], PIPI_W = [2.3, -0.98, 4.75], OLDL = [3.55, 0, -1.55], OLDMAN = [-1.6, 0, -2.6];
export const GOFF = [1, 3, 5, 7, 9, 12, 13, 15];   // lamps out in G (keeps the pool-edge lamp 4 and the old woman's lamp 11)
export const WATERY = -0.38;
