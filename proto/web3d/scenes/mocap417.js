// mocap417: library motion on Kirito's main model (actor417, the Rush 417 hero with the approved face), user 2026-12-17:
// "готовые движения из библиотеки перенести на нашу модель". Three shots, real people from the CMU Graphics Lab Motion Capture
// Database (free for any use; BVH conversion by B. Hahne), converted by tools/bvh2clip.mjs:
//   shot 1 0.00-2.87 walk (02_01) | shot 2 2.87-5.07 run (09_01, one 0.73 s cycle looped three times) | shot 3 5.07-9.80 boxing (14_01, 4.5-9.2 s: footwork, jab, cross).
// Retarget (scene-local, the rig and the core are untouched): limb DIRECTIONS come from the performer, limb LENGTHS from our rig;
// pelvis, chest and head frames from the hip, shoulder and spine lines; shoulders and hip joints keep our rig's offsets; the root
// is scaled by leg length; each frame the hips are lifted so the lower foot stands on the floor as high as the performer's did.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include characters/tartarus417_kit.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include scenes/data/mocap_walk.js
//#include scenes/data/mocap_run.js
//#include scenes/data/mocap_box.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
const air = hall417(w, h), grade = compose417(w, h);
const { hitSpark, strikeArc, shake } = tkOverlay(w, h);
K_BLIND = K_BAND = false; CALM = 1;
const neutral = P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 0 });
HOME.K = [V3(), 0]; KEYS.K = [[0, neutral], [20, neutral]];
const hero = actor417('K', false, (t, p) => SHOT(t).face);
// ---------------------------------------------------------------- shots: clip, start time, world offset, facing (rad), loops
const SHOTS = globalThis.MOCAP_SHOTS || [   // a scene may set MOCAP_SHOTS before including this file (scenes/mocap_bn417.js)
  { clip: 'walk', t0: 0, t1: 2.87, at: V3(-4.2, 0, 0), yaw: 0, face: 'serious', cam: 'walk' },
  { clip: 'run', t0: 2.87, t1: 5.07, at: V3(-4.5, 0, 0), yaw: 0, face: 'determined', loop: true, cam: 'run' },
  { clip: 'box', t0: 5.07, t1: 9.8, at: V3(1.6, 0, 0), yaw: 0, face: 'angry', cam: 'fight', fist: .95 },
];
const SHOT = t => SHOTS.find(s => t < s.t1 - 1e-6) || SHOTS[SHOTS.length - 1];
// clip sample at local time u (linear between 30 fps frames; a looped clip repeats with its root advance)
const V = a => V3(a[0], a[1], a[2]);
// a shot may chain clips (seq: ['start', 'loop', 'exit']): each one continues from where the previous one left the hips
function sampleSeq(seq, u) { let off = V3();
  for (let i = 0; i < seq.length; i++) { const C = MOCAP417[seq[i]], d = (C.frames.length - 1) / C.fps;
    if (u <= d || i === seq.length - 1) { const r = sample(seq[i], u); for (const j in r.J) r.J[j].add(off); return r; }
    const e = C.frames[C.frames.length - 1].J.Hips; off.add(V3(e[0], e[1], 0)); u -= d; } }
function sample(name, u, loop) {
  const C = MOCAP417[name], n = C.frames.length, x = u * C.fps;
  let k = Math.floor(x), f = x - k, cyc = 0;
  if (loop) { cyc = Math.floor(k / n); k -= cyc * n; } else if (k >= n - 1) { k = n - 2; f = 1; }
  const A = C.frames[k], B = loop ? C.frames[(k + 1) % n] : C.frames[k + 1], wrap = loop && k + 1 >= n ? 1 : 0, J = {};
  for (const j in A.J) { const a = V(A.J[j]), b = V(B.J[j]); if (wrap) b.x += C.adv[0], b.y += C.adv[1]; J[j] = a.lerp(b, f);
    if (cyc) J[j].x += cyc * C.adv[0], J[j].y += cyc * C.adv[1]; }
  return { J, h: { L: lerp(A.h.L, B.h.L, f), R: lerp(A.h.R, B.h.R, f) } };
}
const basis = (x, y, z) => new THREE.Matrix4().makeBasis(x, y, z);
const frameFrom = (left, up) => { const y = left.clone().normalize(), z = up.clone().addScaledVector(y, -up.dot(y)).normalize(), x = y.clone().cross(z); return basis(x, y, z); };
// ---------------------------------------------------------------- anime timing layer (user 2026-12-17: "как в референсе")
// Measured on the reference: the character moves on ones (a new pose every frame), and the punch comes from the timing:
// a slow wind-up, the strike in 1-2 frames, a 3-frame hit-stop on contact, a softer follow-through; a jump hangs at its apex.
// A shot with anime: true gets that time warp (clip time c as a function of shot time), plus pose accents, sparks, arcs, shake.
const clipAt = (S, c) => S.seq ? sampleSeq(S.seq, c) : sample(S.clip, c, S.loop);
const clipLen = S => S.seq ? S.seq.reduce((a, n) => a + (MOCAP417[n].frames.length - 1) / 30, 0) : (MOCAP417[S.clip].frames.length - 1) / 30;
function beats(S) {   // hits = peaks of wrist reach from the neck; apex = the highest hips of an airborne take
  if (S._beats) return S._beats; const L = clipLen(S), hits = [], reach = [], hz = [];
  for (let c = 0; c <= L + 1e-6; c += 1 / 30) { const { J } = clipAt(S, c); reach.push(['Left', 'Right'].map(s => Math.hypot(J[s + 'Hand'].x - J.Neck1.x, J[s + 'Hand'].y - J.Neck1.y))); hz.push(J.Hips.z); }
  for (const k of [0, 1]) for (let i = 2; i < reach.length - 2; i++) { const v = reach[i][k];
    if (v > .5 && v >= reach[i - 1][k] && v >= reach[i + 1][k] && v > reach[i - 2][k] && v > reach[i + 2][k]) hits.push({ c: i / 30, hand: k ? 'R' : 'L' }); }
  const top = Math.max(...hz), apex = S.apex && top > Math.min(...hz) + .12 ? hz.indexOf(top) / 30 : null;
  return S._beats = { hits: S.hits === false ? [] : hits.sort((a, b) => a.c - b.c), apex }; }
const HOLD = 3 / 30;   // hit-stop
function warpTable(S) {   // integrate the clip clock: speed(c) per beat, holds at contacts
  if (S._warp) return S._warp; const { hits, apex } = beats(S), T = [], ds = 1 / 240; let c = 0, held = 0, next = 0;
  const speed = c => { let v = 1;
    for (const { c: h } of hits) { if (c > h - .3 && c < h - .08) v = Math.min(v, .55); else if (c >= h - .08 && c < h) v = 2.2; else if (c >= h && c < h + .25) v = .7; }
    if (apex != null && Math.abs(c - apex) < .3) v = Math.min(v, .4); return v; };
  for (let sT = 0; sT <= S.t1 - S.t0 + 1e-6; sT += ds) { T.push(c);
    if (next < hits.length && c >= hits[next].c) { held += ds; if (held >= HOLD) { next++; held = 0; } continue; }
    c += speed(c) * ds; }
  return S._warp = T; }
const clipTime = (S, u) => S.anime ? warpTable(S)[Math.min(warpTable(S).length - 1, Math.round(u * 240))] : u;
const hitNow = (S, u) => { if (!S.anime) return null; const c = clipTime(S, u);   // the last contact and the shot time since it
  for (const b of beats(S).hits.slice().reverse()) if (c >= b.c - 1e-6) { let s0 = 0; while (clipTime(S, s0) < b.c - 1e-6) s0 += 1 / 240; return { ...b, age: u - s0 }; } return null; };
function retarget(t) {
  const S = SHOT(t), u = clipTime(S, t - S.t0), { J: m, h: fh } = S.seq ? sampleSeq(S.seq, u) : sample(S.clip, u, S.loop), R = Rz(S.yaw);
  const W = v => v.clone().applyMatrix4(R).add(S.at);
  const base = rig('K', t), J = { ...base, p: { ...base.p } };
  const iMc0 = base.Mc.clone().invert(), iMp0 = base.Mp.clone().invert();
  const off = k => base[k].clone().sub(k.startsWith('sh') ? base.neck : base.hip).applyMatrix4(k.startsWith('sh') ? iMc0 : iMp0);   // our rig's joint offsets
  const dir = (a, b) => m[b].clone().sub(m[a]).applyMatrix4(R).normalize();
  J.Mp = frameFrom(W(m.LeftUpLeg).sub(W(m.RightUpLeg)), W(m.Spine).sub(W(m.Hips)));
  J.Mc = frameFrom(W(m.LeftArm).sub(W(m.RightArm)), W(m.Neck ?? m.Neck1).sub(W(m.Spine1)));
  J.Mh = frameFrom(W(m.LeftArm).sub(W(m.RightArm)), W(m.Head).sub(W(m.Neck1)));
  J.hip = W(m.Hips);
  J.neck = J.hip.clone().add(ap(J.Mc, 0, 0, DIM.torso));
  J.hc = J.neck.clone().add(ap(J.Mc, .015, 0, DIM.neck)).add(ap(J.Mh, 0, 0, R_HEAD * .93));
  for (const [s, L] of [['L', 'Left'], ['R', 'Right']]) {
    J['sh' + s] = J.neck.clone().add(off('sh' + s).applyMatrix4(J.Mc));
    J['el' + s] = J['sh' + s].clone().addScaledVector(dir(L + 'Arm', L + 'ForeArm'), DIM.ua);
    J['wr' + s] = J['el' + s].clone().addScaledVector(dir(L + 'ForeArm', L + 'Hand'), DIM.fa);
    J['hj' + s] = J.hip.clone().add(off('hj' + s).applyMatrix4(J.Mp));
    J['kn' + s] = J['hj' + s].clone().addScaledVector(dir(L + 'UpLeg', L + 'Leg'), DIM.th);
    J['an' + s] = J['kn' + s].clone().addScaledVector(dir(L + 'Leg', L + 'Foot'), DIM.sh);
  }
  // ground: the lower ankle stands as high above the floor as the performer's lower foot did (flight phases keep their air)
  const low = Math.min(fh.L, fh.R), dz = DIM.ank + low - Math.min(J.anL.z, J.anR.z);
  for (const k in J) if (J[k] && J[k].isVector3 && k !== 'fdir') J[k].z += dz;
  // feet point along the pelvis heading; fists for the boxing, loose hands elsewhere
  const fx = ap(J.Mp, 1, 0, 0); fx.z = 0; fx.normalize(); J.Y = basis(fx, V3(0, 0, 1).cross(fx), V3(0, 0, 1));
  const fist = S.fist ?? (S.cam === 'run' ? .7 : .35); J.p.cL = J.p.cR = fist;
  // pose accent at a contact: the chest throws further into the blow, then eases back (exaggeration, not a new pose)
  const hb = hitNow(S, t - S.t0), e = hb ? Math.max(0, 1 - Math.max(0, hb.age - HOLD) / .3) * (hb.age >= 0 ? 1 : 0) : 0;
  if (e > 0) { const fwd = ap(J.Mc, 1, 0, 0), tilt = new THREE.Matrix4().makeRotationAxis(ap(J.Mc, 0, 1, 0), .12 * e);
    J.Mc = J.Mc.clone().premultiply(tilt); const nk = J.hip.clone().add(ap(J.Mc, 0, 0, DIM.torso)), d = nk.sub(J.neck);
    for (const k of ['neck', 'hc', 'shL', 'elL', 'wrL', 'shR', 'elR', 'wrR']) J[k].add(d); }
  return J;
}
// ---------------------------------------------------------------- camera per shot (from the reference: low, moving with him)
function camera(t, J) {
  const S = SHOT(t), u = t - S.t0;
  if (S.cam === 'walk') return [V3(J.hip.x + 2.2, -2.6, .7), V3(J.hip.x + .2, 0, 1.0), 32];
  if (S.cam === 'run') return [V3(J.hip.x + 3.2 - .6 * u, -1.2, .5), V3(J.hip.x, 0, 1.0), 30];   // he runs at the lens and gains on it
  if (S.cam === 'track') return [V3(J.hip.x + 2.4, -2.7, .8), V3(J.hip.x, 0, .8), 30];   // follows a body that travels (a knockback)
  return [V3(S.at.x + 2.8, -2.6, .78), V3(S.at.x + .25, 0, 1.0), 30];
}
window.renderFrame = t => {
  cache.clear(); air(t);
  const J = retarget(t); hero.poseVisual(J, t);
  const S = SHOT(t), hb = hitNow(S, t - S.t0), age = hb ? hb.age : 9;
  let [p, q, lens] = camera(t, J);
  if (age < .3) { p.add(shake(t, .06 * (1 - age / .3))); lens += 5 * Math.max(0, 1 - age / .18); }   // punch-in and shake on contact
  look(p, q, lens);
  grade(t, S.cam === 'run' ? .4 : age < .12 ? .5 : 0);
  if (S.anime) {
    const scr = v => { const a = v.clone().project(cam); return [(a.x + 1) / 2 * w, (1 - a.y) / 2 * h]; };
    if (hb && age < .2) { const [x, y] = scr(J['wr' + hb.hand]); hitSpark(x, y, age, .9, Math.round(hb.c * 97)); }
    // strike arc: the fist's path over the last frames while it moves fast (a 2D smear like the reference)
    for (const s of ['L', 'R']) { const pts = []; for (let k = 6; k >= 0; k--) pts.push(scr(retarget(Math.max(S.t0, t - k / 60))['wr' + s]));
      const len = Math.hypot(pts[6][0] - pts[0][0], pts[6][1] - pts[0][1]); if (len > .12 * w && (!hb || age > HOLD)) strikeArc(pts, Math.min(1, len / (.25 * w))); }
  }
};
window.renderFrame(0); window.DUR = SHOTS[SHOTS.length - 1].t1; window.READY = true;
}
