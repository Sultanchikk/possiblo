// kirito_slim_test: 10 s motion test of the new Kirito model (characters/kiritoSlim417.js, branch codex/kirito-417-model-only)
// driven by the Tartarus engine stack: ink2 look, tartarus417_kit keys, ProceduralAnimeMotionPipeline, tkFight overlays, vfxFinish.
// v2 (user 2026-12-17: "нормальные движения ... не роботизированные, человечные"): walk and run come from the studio gait
// locomotion417 (planted stance foot until toe-off, arm swing with shoulder lag, hip bounce and drive, counter-twist), laid over
// the keys in a per-segment frame; eyes lead the head on the glance; blinks; the punches play unsprung (crisp) with weight shift.
// Set: the Tartarus cell-block corridor (runs along X, floor z 0, walls y +-3). Timeline (absolute seconds):
//   0.0-0.7 idle | 0.7-3.1 walk +X (6 steps) | 3.1-4.0 stop, glance back, 180 turn | 4.0-6.4 run -X | 6.4-7.0 skid stop
//   7.0-7.5 pivot into guard facing +X | 7.6-9.4 jab, cross, hook, uppercut | 9.4-10 settle out of guard.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/warden.js
//#include characters/kiritoSlim417.js
//#include sets/tartarus_corridor.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/AnimeMotionConfig.js
//#include src/animation/Locomotion.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
globalThis.ease = (x, a, b) => ss((x - a) / (b - a));   // Locomotion.js expects a global ease()
// ---------------------------------------------------------------- build
const CB = tartarusCorridor(), grade = compose417(w, h);
const K = kiritoSlim417('K');
HOME.K = [V3(), 0];
K.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
// note: kiritoSlim417 is not a tkActor, so SceneCollision does not see it; registering it by hand makes the solver re-pose it into NaN (2026-12-17)
const MOTION = new ProceduralAnimeMotionPipeline({ zeta: .9 });   // v3: critically damped follow-through (no wobble)
K.cadence = 1;   // v3: on ones, like the reference (smooth, every frame a clean pose)
tkInk2(scene);
const paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const { hitSpark, shake } = tkOverlay(w, h);
// ---------------------------------------------------------------- keys (Kirito units; X, Y in the home frame, yaw = facing)
// a pose standing at world (X, Y) facing yaw: hips in the yaw frame (the core rotates hx/hy by the pose yaw), feet in the home frame
const at = (X, Y, yaw, e = {}, fl = [.085, .114], fr = [-.085, -.114]) => {
  const c = Math.cos(yaw), s = Math.sin(yaw), f = ([a, b]) => [X + a * c - b * s, Y + a * s + b * c];
  return P({ ...tkNeutral, yaw, hx: X, hy: Y, LF: f(fl), RF: f(fr), ...e });   // hx/hy hold WORLD X/Y here; dense() converts them
};
// The core reads hx/hy in the pose-yaw frame, so interpolating them across a turn swings the hips on a wide arc (the hips lagged 0.6 m
// behind the feet mid-turn). Interpolate in world space instead and bake one key per frame in the core's convention.
const dense = (keys, dur, fps = 30) => { const out = [];
  for (let i = 0; i <= Math.round(dur * fps); i++) { const t = i / fps, p = keyed(keys, t), c = Math.cos(p.yaw), s = Math.sin(p.yaw), X = p.hx, Y = p.hy;
    p.hx = X * c + Y * s; p.hy = Y * c - X * s; out.push([t, p, 'lin']); }
  return out; };
const KK = [];
const key = (t, p, e) => KK.push([t, p, e]);
// gait segments (locomotion417 runs along +X of its own frame: origin O, heading h)
const WALK = { kind: 'walk', start: .6, end: 3.15, x: 0, speed: 1.32, fadeIn: .32, fadeOut: .34 };
const XW = WALK.speed * (WALK.end - WALK.start);   // 3.37
const RUN = { kind: 'run', start: 3.9, end: 6.35, x: 0, speed: 3.1, fadeIn: .26, fadeOut: .22 };
const XR = XW - .12 - RUN.speed * (RUN.end - RUN.start);   // -4.35
const SEGS = [{ r: WALK, O: V3(0, 0, 0), h: 0 }, { r: RUN, O: V3(XW - .12, 0, 0), h: Math.PI }];
// idle, then the base under the walk glides with the gait (the gait owns hips, legs and free arms while its weight is up)
key(0, at(0, 0, 0)); key(.6, at(0, 0, 0, { hz: .905 }));
key(WALK.end, at(XW, 0, 0, { hz: .91 }), 'lin');
// the glance back: eyes first (face gaze), the head follows 0.1 s later, shoulders a little; then a weight shift and a
// two-step 180 turn: dip, the left foot pivots, the right foot swings round, and he drops into the run lean
key(3.3, at(XW, 0, 0, { hz: .91 }));
key(3.48, at(XW, 0, 0, { hyw: 1.05, twist: .16, hz: .905 }), 'out');
key(3.62, at(XW, 0, 0, { hyw: 1.15, twist: .2, hz: .89, lean: -.03 }));
key(3.74, at(XW - .04, 0, -Math.PI * .55, { hz: .86, lean: .1, twist: .12, hyw: .3 }, [.02, .12], [.12, -.15]), 'io');
key(3.9, at(XW - .12, 0, -Math.PI, { hz: .84, lean: .28, twist: 0, cL: .5, cR: .5 }), 'out');
// base under the run (gait on top); the run fades into the skid
key(RUN.end, at(XR, 0, -Math.PI, { hz: .82, lean: .3, cL: .5, cR: .5 }), 'lin');
// skid stop: hips drop and sit back, the front foot slides ahead, arms fling out for balance, then the weight comes back up
key(6.55, at(XR - .4, 0, -Math.PI, { hz: .74, lean: -.3, hp: .1, twist: .1, LH: [.25, .45, 1.02], RH: [-.08, -.42, .95], cL: .25, cR: .25 }, [.58, .14], [-.22, -.16]), 'out');
key(6.9, at(XR - .45, 0, -Math.PI, { hz: .82, lean: -.05, twist: 0, LH: [.1, .26, .8], RH: [.05, -.26, .78] }, [.4, .15], [-.2, -.15]), 'io');
// both turns swing through -Y (toward the camera side), so we see his face, not his back
// pivot to face +X and drop into guard (left foot forward, fists by the chin), a small live bounce in the knees
const GX = XR - .5;   // v3: no pivot, he fights facing -X, the way he ran (toward the camera)
// v3 (user reference 2026-12-17: "более чистые"): big readable poses, deep knees, full extension, the whole body behind each blow;
// the lead foot steps in and the rear foot stays planted (no two-foot slide); played on ones, no wobble.
// guard(e, hip dx, lead foot dx, rear foot dx): fists by the chin, left foot forward, knees bent
const guard = (e = {}, dh = 0, dl = 0, dr = 0) => at(GX - dh, 0, -Math.PI, { hz: .8, lean: .14, twist: -.18, hp: -.06, LH: [.3, .12, 1.34], RH: [.18, -.1, 1.31], cL: .95, cR: .95, poleL: [-.3, 1, -.6], poleR: [-.3, -1, -.6], idle: 0, ...e }, [.3 + dl, .14], [-.3 + dr, -.14]);
key(7.15, guard({ hz: .76, lean: .2 }), 'out');
key(7.4, guard({ hz: .79 }));
key(7.6, guard({ hz: .8 }));
// jab (left): a quick step-in with the lead foot, the arm shoots straight from the shoulder, back to the chin
key(7.78, guard({ hz: .79, twist: -.08 }), 'in');
key(7.86, guard({ hz: .76, twist: -.48, lean: .24, LH: [.86, .02, 1.42] }, .14, .22), 'snap');
key(7.95, guard({ hz: .76, twist: -.46, lean: .24, LH: [.85, .02, 1.42] }, .14, .22));
key(8.08, guard({ hz: .79 }, .12, .22, .1), 'out');
// cross (right): a lunge, the rear leg drives straight, lead knee deep, hips square, the body leans into it, the head slips left
key(8.16, guard({ hz: .78, twist: -.3, RH: [.1, -.14, 1.3] }, .12, .22, .1), 'in');
key(8.24, guard({ hz: .7, twist: .66, lean: .4, hy: .06, RH: [.98, .0, 1.38], LH: [.2, .17, 1.32] }, .42, .5, .1), 'snap');
key(8.34, guard({ hz: .7, twist: .64, lean: .4, hy: .06, RH: [.97, .0, 1.38], LH: [.2, .17, 1.32] }, .42, .5, .1));
// hook (left): the weight rocks back onto the rear leg, the hips whip round, elbow up at shoulder height
key(8.46, guard({ hz: .74, twist: .4, lean: .2, LH: [.32, .36, 1.36], poleL: [-.2, 1, 1] }, .34, .5, .16), 'out');
key(8.53, guard({ hz: .74, twist: -.72, lean: .22, hy: -.05, LH: [.58, -.14, 1.4], poleL: [-.2, 1, 1] }, .34, .5, .16), 'snap');
key(8.63, guard({ hz: .74, twist: -.7, lean: .22, hy: -.05, LH: [.56, -.16, 1.4], poleL: [-.2, 1, 1] }, .34, .5, .16));
// uppercut (right): sink low, then drive up through the legs onto the toes
key(8.78, guard({ hz: .66, twist: -.35, lean: .3, RH: [.22, -.12, .98] }, .34, .5, .16), 'out');
key(8.85, guard({ hz: .88, twist: .5, lean: .0, RH: [.55, -.02, 1.7] }, .4, .5, .16), 'snap');
key(8.97, guard({ hz: .88, twist: .48, lean: .0, RH: [.53, -.02, 1.68] }, .4, .5, .16));
key(9.25, guard({ hz: .8 }, .36, .5, .2), 'out');
// settle: hands drop, a breath out, the weight settles on both feet
key(9.7, at(GX - .4, 0, -Math.PI, { hz: .9, lean: .02, twist: -.05, LH: [.08, .23, .72], RH: [.06, -.23, .72], cL: .4, cR: .4 }, [.12, .13], [-.12, -.13]), 'io');
key(10, at(GX - .4, 0, -Math.PI, { hz: .905, LH: [.08, .23, .72], RH: [.06, -.23, .72], cL: .4, cR: .4 }, [.12, .13], [-.12, -.13]));
KEYS.K = dense(KK, 10);
// gait on top of the keys: rig() is wrapped (scene-local, core untouched): inside a segment's weight the joints go into the
// segment frame, locomotion417 lays the gait over them, and they come back. Cached in the core's per-frame cache.
const xfJ = (J, R, O, inv) => { const out = { ...J, p: { ...J.p } }, Ri = R.clone().invert();
  for (const k in J) { const v = J[k];
    if (v && v.isVector3) { const q = v.clone(); if (k === 'fdir') q.applyMatrix4(inv ? Ri : R); else if (inv) q.sub(O).applyMatrix4(Ri); else q.applyMatrix4(R).add(O); out[k] = q; }
    else if (v && v.isMatrix4) out[k] = v.clone().premultiply(inv ? Ri : R); }
  return out; };
const rig0 = rig;
rig = (who, t) => { const J = rig0(who, t); if (who !== 'K') return J;
  const ck = 'G' + t.toFixed(5); if (cache.has(ck)) return cache.get(ck);
  let out = J;
  for (const S of SEGS) { if (gaitWeight417(t, S.r) <= 0) continue; const R = Rz(S.h);
    out = xfJ(locomotion417(xfJ(out, R, S.O, true), t, S.r), R, S.O, false); }
  cache.set(ck, out); return out; };
// hits for the overlays (fist contact times and which hand)
const HITS = [[7.86, 'wrL'], [8.24, 'wrR'], [8.53, 'wrL'], [8.85, 'wrR']];
// expression: idle -> serious on the walk, surprised on the glance, determined from the run on
const face = t => t < 3.25 ? (t < .7 ? 'calm' : 'serious') : t < 3.7 ? 'surprised' : t < 9.4 ? 'determined' : 'calm';
const gaze = t => t > 3.22 && t < 3.66 ? 9 * ss((t - 3.22) / .08) : t > 6.95 && t < 7.2 ? -4 : 0;   // eyes go first, the head follows
const blink = t => [1.9, 3.7, 5.2, 7.0, 9.45].some(b => t >= b && t < b + .1) ? 1 : 0;
K.poseVisual = (pv => (J, t) => { const r = pv(J, t); K.model.face(({ calm: 2, serious: 4, surprised: 17, determined: 14 })[face(t)], gaze(t), blink(t)); return r; })(K.poseVisual);
// ---------------------------------------------------------------- frame
const proj = v => { const p = v.clone().project(cam); return [(p.x * .5 + .5) * w, (1 - (p.y * .5 + .5)) * h]; };
window.renderFrame = T => {
  cache.clear();
  CB.alarm(T, 0); CB.counter(14000, 1); CB.blast(0); CB.doorBreak(-1);
  K.smear = T > 7.7; K.motion = !(T > 7.76 && T < 9.2);   // no foot smears on the run; crisp unsprung punches
  MOTION.begin(); MOTION.pose(K, T);
  // v3 camera (from the reference): low and moving. Walk: low side-front tracking. Run: he runs straight at a low lens that backs away
  // slower than he runs, so he grows in frame. Fight: low 3/4 front, slight dutch angle, a punch-in shake on every hit.
  let hx = 0; for (let k = -4; k <= 4; k++) hx += rig('K', clamp(T + k * .06, 0, 10)).hip.x / 9;
  const toRun = ss((T - 3.55) / .6), toFight = ss((T - 6.85) / .6);
  const walkCam = [V3(hx + 2.1, -2.2, .62), V3(hx, 0, 1.0), 31];
  const runCam = [V3(Math.max(-6.5, XW - 3.2 - 2.6 * (T - 3.9) - .9 * ss((T - 5.6) / .8)), -.55 - 1.7 * ss((T - 5.7) / .9), .55), V3(hx - .3, 0, 1.1), 30];   // camera x clamped: the bulkhead is at x -7
  const fightCam = [V3(GX - 1.55, -2.55, .72), V3(GX - .35, 0, 1.02), 29.5];   // 3 m off, 3/4 front, low
  const mix = (A, B, u) => [A[0].clone().lerp(B[0], u), A[1].clone().lerp(B[1], u), lerp(A[2], B[2], u)];
  let [cp, tgt, lens] = mix(mix(walkCam, runCam, toRun), fightCam, toFight);
  cp.y = Math.max(cp.y, -2.75);
  const hitAge = HITS.map(([t]) => T - t).filter(a => a >= 0 && a < .2)[0];
  if (hitAge !== undefined) cp.add(shake(T, .045 * (1 - hitAge / .2)));
  lookF(cp, tgt, lens, .05 * toFight);
  tkInk2Tick(T);
  grade(T, .35 * toRun * (1 - toFight) * ss((6.3 - T) / .3));   // speed lines on the run
  for (const [t, j] of HITS) { const a = T - t; if (a >= 0 && a < .2) { const [x, y] = proj(K.W[j]); hitSpark(x, y, a, .7, Math.round(t * 100)); } }
  finishFx(g, T);
  paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = 10; window.READY = true;
}
