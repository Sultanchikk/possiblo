// kirito_slim_test: 10 s motion test of the new Kirito model (characters/kiritoSlim417.js, branch codex/kirito-417-model-only)
// driven by the Tartarus engine stack: ink2 look, tartarus417_kit keys, ProceduralAnimeMotionPipeline, tkFight overlays, vfxFinish.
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
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
// ---------------------------------------------------------------- build
const CB = tartarusCorridor(), grade = compose417(w, h);
const K = kiritoSlim417('K');
HOME.K = [V3(), 0];
K.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
// note: kiritoSlim417 is not a tkActor, so SceneCollision does not see it; registering it by hand makes the solver re-pose it into NaN (2026-12-17)
const MOTION = new ProceduralAnimeMotionPipeline();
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
// idle
key(0, at(0, 0, 0)); key(.7, at(0, 0, 0, { hz: .905 }));
// walk +X: one key per contact, the swing foot lands half a step ahead of the hips
{ const n = 6, step = .6, dt = .4; let fl = .085, fr = -.085;
  for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, hx = (i + 1) * step, last = i === n - 1;
    if (s > 0) fl = last ? hx + .085 : hx + step * .5; else fr = last ? hx - .085 : hx + step * .5;
    key(.7 + (i + 1) * dt, P({ ...tkNeutral, hx, LF: [fl, .1], RF: [fr, -.1], hz: last ? .91 : .892, roll: last ? 0 : s * .028, lean: last ? 0 : .06, twist: last ? 0 : -s * .15,
      LH: last ? tkNeutral.LH : [.06 - s * .19, .22, .75], RH: last ? tkNeutral.RH : [.06 + s * .19, -.22, .75], stepH: .085 }), last ? 'out' : 'lin'); } }
const XW = 3.6;   // 3.1: stopped at x 3.6
// glance back over the left shoulder, then a two-step 180 turn (left foot pivots, right foot steps round)
key(3.35, at(XW, 0, 0, { hyw: 1.1, twist: .18 }), 'out');
key(3.6, at(XW, 0, 0, { hyw: 1.2, twist: .25 }));
key(3.78, at(XW, 0, Math.PI / 2, { hz: .88, lean: .08, twist: .2 }, [.0, .12], [.1, -.14]), 'io');
key(3.98, at(XW - .1, 0, Math.PI, { hz: .86, lean: .2, twist: .05, cL: .6, cR: .6 }), 'out');
// run -X: one key per contact, hips low and forward, arms pump with elbows bent
{ const n = 12, stride = 1.3, dt = .2, t0 = 3.98, x0 = XW - .1; let fl = x0, fr = x0;
  for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, d = (i + 1) * stride * .5, hxw = x0 - d;
    if (s > 0) fl = hxw - stride * .3; else fr = hxw - stride * .3;
    const p = at(hxw, 0, Math.PI, { hz: .8, lean: .38, hp: -.12, twist: -s * .3, roll: s * .05, stepH: .2,
      LH: [.14 - s * .34, .24, 1.02 - s * .14], RH: [.14 + s * .34, -.24, 1.02 + s * .14], cL: .75, cR: .75, poleL: [-1, .3, -.3], poleR: [-1, -.3, -.3], idle: 0 });
    p.LF = [fl, -.09]; p.RF = [fr, .09];   // facing -X: his left foot is on world -Y
    key(t0 + (i + 1) * dt, p, 'lin'); } }
const XR = XW - .1 - 12 * 1.3 * .5;   // 6.38: x -4.3
// skid stop: hips drop and lean back, front foot slides ahead, arms fling for balance
key(6.62, at(XR - .35, 0, Math.PI, { hz: .74, lean: -.32, hp: .1, twist: .1, LH: [.2, .42, 1.0], RH: [-.05, -.4, .95], cL: .3, cR: .3 }, [.55, .14], [-.25, -.16]), 'out');
key(6.95, at(XR - .4, 0, Math.PI, { hz: .8, lean: -.08, twist: 0 }, [.4, .15], [-.2, -.15]), 'io');
// pivot back to face +X, drop into guard (left foot forward, fists up by the chin)
const GX = XR - .3;
const guard = (e = {}) => at(GX, 0, 0, { hz: .84, lean: .1, twist: -.15, hp: -.05, LH: [.3, .12, 1.36], RH: [.18, -.1, 1.33], cL: .95, cR: .95, poleL: [-.3, 1, -.6], poleR: [-.3, -1, -.6], idle: 0, ...e }, [.24, .13], [-.22, -.13]);
key(7.25, at(GX, 0, Math.PI / 2, { hz: .82, lean: .05, twist: .1 }, [.1, .14], [-.1, -.14]), 'io');
key(7.55, guard(), 'out');
key(7.7, guard({ hz: .835 }));
// jab (left): 2-frame strike, hold, recoil
key(7.83, guard({ twist: -.05, LH: [.26, .13, 1.34] }), 'in');
key(7.9, guard({ twist: -.42, lean: .2, LH: [.78, .02, 1.42] }), 'snap');
key(8.0, guard({ twist: -.4, lean: .2, LH: [.77, .02, 1.42] }));
key(8.13, guard(), 'out');
// cross (right): hips and shoulders turn through
key(8.2, guard({ twist: -.25, RH: [.12, -.12, 1.32] }), 'in');
key(8.27, guard({ twist: .55, lean: .26, hz: .82, RH: [.8, -.0, 1.44], LH: [.16, .16, 1.38] }), 'snap');
key(8.38, guard({ twist: .52, lean: .26, hz: .82, RH: [.79, -.0, 1.44], LH: [.16, .16, 1.38] }));
// hook (left): elbow up, the fist sweeps across
key(8.52, guard({ twist: .35, LH: [.3, .32, 1.38], poleL: [-.2, 1, 1] }), 'out');
key(8.59, guard({ twist: -.6, lean: .15, LH: [.5, -.12, 1.42], poleL: [-.2, 1, 1] }), 'snap');
key(8.7, guard({ twist: -.58, lean: .15, LH: [.48, -.14, 1.42], poleL: [-.2, 1, 1] }));
// uppercut (right): dip, then drive up
key(8.84, guard({ hz: .78, twist: -.3, lean: .2, RH: [.22, -.12, 1.05] }), 'out');
key(8.91, guard({ hz: .88, twist: .45, lean: .02, RH: [.48, -.02, 1.62] }), 'snap');
key(9.04, guard({ hz: .88, twist: .42, lean: .02, RH: [.47, -.02, 1.6] }));
key(9.3, guard(), 'out');
// settle: hands drop, a breath out
key(9.75, at(GX, 0, 0, { hz: .9, lean: .02, twist: -.05, LH: [.08, .23, .72], RH: [.06, -.23, .72], cL: .4, cR: .4 }, [.2, .12], [-.12, -.12]), 'io');
key(10, at(GX, 0, 0, { hz: .905, LH: [.08, .23, .72], RH: [.06, -.23, .72], cL: .4, cR: .4 }, [.2, .12], [-.12, -.12]));
KEYS.K = dense(KK, 10);
// hits for the overlays (fist contact times and which hand)
const HITS = [[7.9, 'wrL'], [8.27, 'wrR'], [8.59, 'wrL'], [8.91, 'wrR']];
// expression: idle -> serious on the walk, surprised on the glance, determined from the run on
const face = t => t < 3.3 ? (t < .7 ? 'calm' : 'serious') : t < 3.7 ? 'surprised' : t < 9.4 ? 'determined' : 'calm';
K.poseVisual = (pv => (J, t) => { const r = pv(J, t); K.model.face(({ calm: 2, serious: 4, surprised: 17, determined: 14 })[face(t)], 0, 0); return r; })(K.poseVisual);
// ---------------------------------------------------------------- frame
const proj = v => { const p = v.clone().project(cam); return [(p.x * .5 + .5) * w, (1 - (p.y * .5 + .5)) * h]; };
window.renderFrame = T => {
  cache.clear();
  CB.alarm(T, 0); CB.counter(14000, 1); CB.blast(0); CB.doorBreak(-1);
  MOTION.begin(); MOTION.pose(K, T);
  // camera inside the corridor (walls at y +-3): 3/4 front from the -Y side, leading the direction of travel; it follows a smoothed
  // hip path (the stepped pose would make it judder) and swings round over 0.6 s when he turns; tighter for the punches
  let hx = 0; for (let k = -4; k <= 4; k++) hx += rig('K', clamp(T + k * .06, 0, 10)).hip.x / 9;
  const toRun = ss((T - 3.6) / .7), toFight = ss((T - 6.7) / .8);
  const lead = 1.9 * (1 - toRun) - 1.9 * toRun * (1 - toFight) + 1.5 * toFight;
  const cp = V3(hx + lead + .4 * toFight, -2.45 - .05 * toFight, 1.2 + .08 * Math.sin(T * .7)), tgt = V3(hx + .35 * toFight, 0, .95);
  const lens = 30;
  const hitAge = HITS.map(([t]) => T - t - .1).filter(a => a >= 0 && a < .2)[0];
  if (hitAge !== undefined) cp.add(shake(T, .03 * (1 - hitAge / .2)));
  lookF(cp, tgt, lens);
  tkInk2Tick(T);
  grade(T, 0);
  for (const [t, j] of HITS) { const tp = t + .1, a = T - tp; if (a >= 0 && a < .2) { const [x, y] = proj(K.W[j]); hitSpark(x, y, a, .7, Math.round(t * 100)); } }
  finishFx(g, T);
  paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = 10; window.READY = true;
}
