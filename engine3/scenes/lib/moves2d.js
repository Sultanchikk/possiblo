// Verbs for the 2D rig: every `do:` name in a shot table becomes key poses + eased tracks with anticipation, overshoot and settle
// (docs/ANIMATION_STYLE.md: body = tween, face = swap, the face leads the body by ~0.15 s). Works for any character drawn with
// drawKiritoHoodie (Kirito, and the cast that reuses the rig with other clothes and faces).
//
//   const A = act([[0, 'guard'], [0.6, 'jab'], [1.4, 'right_hand', {stay: true}]], {pose: 'relaxed'});
//   person.opts = {...base, ...A.at(t)};              // pose, pose2, mix, lean, dy, tilt, crouch, turn, gest, bodyRot, faceOver
//
// Time control for freeze / slow motion lives outside the verbs: evaluate A.at(clock(t)) with clock = warp([[t, actionTime], ...]).
import { num, poseAt, step } from '/scenes/lib/anim2d.js';

const CH = ['lean', 'dy', 'tilt', 'crouch', 'turn', 'gest', 'bodyRot', 'lookX', 'stance'];
const osc = (t0, t1, f, a, base = 0) => { const k = []; for (let t = t0; t <= t1 + 1e-6; t += 1 / (4 * f)) k.push([t, base + a * Math.round(Math.sin(2 * Math.PI * f * (t - t0))), 'io']); return k; };

/** verb table: (params) => {pose: [[t, pose, dur, ease]], <channel>: [[t, v, ease]], face: [[t, overrides]], dur}
 *  times are local (0 = the verb starts). params: {stay} keeps the end pose instead of returning to guard; {hold} seconds held at the extreme;
 *  {dur} for looping verbs; {side} -1/1 where it matters. */
export const VERBS = {
  // ---- stance
  stand:   () => ({ pose: [[0, 'relaxed', 0.35]], crouch: [[0.35, 0]] }),
  still:   () => ({}),                                             // holding still on purpose: the shot keeps it alive (breath, blinks)
  guard:   () => ({ pose: [[0, 'guard', 0.3, 'back']], crouch: [[0.3, 0.1]] }),
  bounce:  (p = {}) => ({ pose: [[0, 'guard', 0.25]], dy: osc(0, p.dur ?? 2, 2.2, 0.05), crouch: osc(0, p.dur ?? 2, 2.2, 0.08, 0.12) }),
  // ---- punches (anticipation dip -> fast out -> overshoot/settle -> return)
  jab:     (p = {}) => ({ pose: [[0, 'guard', 0.06], [0.06, 'jab', 0.09, 'out'], ...(p.stay ? [] : [[0.24 + (p.hold || 0), 'guard', 0.16]])], lean: [[0.06, 0], [0.15, 0.05, 'out'], [0.4 + (p.hold || 0), 0]] }),
  right_hand: (p = {}) => ({ pose: [[0, 'guard', 0.12], [0.16, 'cross', 0.12, 'out'], ...(p.stay ? [] : [[0.4 + (p.hold || 0), 'guard', 0.22]])],
    dy: [[0.12, 0.05, 'out'], [0.24, -0.02, 'out'], [0.5 + (p.hold || 0), 0]], lean: [[0.12, -0.03], [0.28, 0.08, 'out'], [0.6 + (p.hold || 0), 0]], crouch: [[0.12, 0.25, 'out'], [0.3, 0.12]],
    face: [[0, { cut: 0.42, squint: 0.25 }]] }),
  hook:    (p = {}) => ({ pose: [[0, 'guard', 0.08], [0.1, 'hook', 0.13, 'out'], ...(p.stay ? [] : [[0.36 + (p.hold || 0), 'guard', 0.18]])], turn: [[0.1, 0], [0.22, -0.12, 'out'], [0.5, 0]], lean: [[0.1, 0], [0.22, 0.06, 'out'], [0.5, 0]] }),
  counter: (p = {}) => ({ pose: [[0, 'guard', 0.05], [0.05, 'cross', 0.13, 'out'], ...(p.stay ? [] : [[0.4 + (p.hold || 0), 'guard', 0.2]])], crouch: [[0, 0.45], [0.2, 0.1, 'out']], tilt: [[0.18, 0, 'out']], dy: [[0.2, -0.03, 'out'], [0.45, 0]] }),
  // ---- defence
  slip:    (p = {}) => ({ pose: [[0, 'guard', 0.12]], crouch: [[0.16, 0.42, 'out'], ...(p.stay ? [] : [[0.45 + (p.hold || 0), 0.1]])], tilt: [[0.16, 0.3 * (p.side ?? 1), 'out'], ...(p.stay ? [] : [[0.5 + (p.hold || 0), 0]])],
    lean: [[0.16, 0.14, 'out'], ...(p.stay ? [] : [[0.5 + (p.hold || 0), 0]])] }),
  duck:    (p = {}) => ({ pose: [[0, 'guard', 0.1]], crouch: [[0.15, 0.95, 'out'], ...(p.stay ? [] : [[0.5 + (p.hold || 0), 0.1]])], lean: [[0.15, 0.3, 'out'], ...(p.stay ? [] : [[0.5 + (p.hold || 0), 0]])] }),
  roll_under: () => ({ pose: [[0, 'guard', 0.1]], crouch: [[0.2, 0.95, 'io'], [0.5, 0.1, 'io']], lean: [[0.2, 0.3], [0.5, 0]], tilt: [[0.15, 0.25], [0.35, -0.25], [0.55, 0]] }),
  cover:   () => ({ pose: [[0, 'cover', 0.15, 'out']], crouch: [[0.15, 0.3]] }),
  flinch:  () => ({ lean: [[0.06, -0.1, 'out'], [0.4, 0]], tilt: [[0.06, -0.15, 'out'], [0.45, 0]], dy: [[0.06, 0.05, 'out'], [0.4, 0]], face: [[0, { blink: true, mouth: 'grim' }], [0.3, {}]] }),
  // ---- head and senses
  tilt_head: (p = {}) => ({ tilt: [[0.35, 0.18 * (p.side ?? 1)]] }),
  listen:  (p = {}) => ({ tilt: [[0.4, 0.12 * (p.side ?? 1)]], lookX: [[0.4, 0]], face: [[0, { blink: true }]] }),
  breathe_in: () => ({ dy: [[0.35, -0.035, 'out'], [1.0, 0]], lean: [[0.35, -0.025, 'out'], [1.0, 0]] }),
  shut_eyes: () => ({ face: [[0, { blink: true }]] }),
  open_eyes: () => ({ face: [[0, { blink: false, big: 1.15, cut: -0.04 }]], dy: [[0.08, -0.02, 'out'], [0.4, 0]] }),
  squint:  () => ({ face: [[0, { cut: 0.4, squint: 0.35 }]] }),
  stare:   () => ({ face: [[0, { cut: 0.28, squint: 0.15, mouth: 'grim' }]] }),
  // ---- everyday
  talk:    (p = {}) => ({ pose: [[0, 'talk', 0.3]], gest: osc(0, p.dur ?? 1.5, 1.4, 0.4, 0.5) }),
  film_phone: () => ({ pose: [[0, 'film', 0.4, 'back']] }),
  fist:    () => ({ pose: [[0, 'fist', 0.25, 'back']], dy: [[0.1, 0.05, 'out'], [0.3, -0.03, 'out'], [0.5, 0]] }),
  shine_penlight: () => ({ pose: [[0, 'penlight', 0.3]] }),
  point_at_sound: () => ({ pose: [[0, 'point', 0.22, 'back']], face: [[0, { cut: 0.3 }]] }),
  // ---- falls
  knockdown: () => ({ pose: [[0, 'relaxed', 0.25]], bodyRot: [[0.55, -1.48, 'in'], [0.7, -1.38, 'out'], [0.85, -1.5, 'io']], tilt: [[0.3, -0.3]] }),
  fall_flat: () => ({ pose: [[0, 'relaxed', 0.2]], bodyRot: [[0.6, -1.5, 'in'], [0.72, -1.42, 'out'], [0.85, -1.52, 'io']] }),
  get_up:  () => ({ bodyRot: [[0.6, -0.9, 'io'], [1.2, 0, 'io']], pose: [[0.9, 'guard', 0.4]] }),
};
export const verbNames = () => Object.keys(VERBS);

/** compile a performance: script = [[t0, verb, params?], ...] (absolute seconds), base = rig opts before the first verb */
export function act(script, base = {}) {
  const P = [[0, base.pose || 'relaxed']], C = {}, F = [[0, {}]];
  for (const c of CH) C[c] = [[0, base[c] ?? (c === 'stance' ? 1 : 0)]];
  const cut = (keys, t0) => { while (keys.length > 1 && keys[keys.length - 1][0] > t0) keys.pop(); };
  for (const [t0, verb, prm] of [...script].sort((a, b) => a[0] - b[0])) {
    const V = VERBS[verb]; if (!V) { console.log('[moves] unknown verb ' + verb); continue; }
    const D = V(prm || {});
    if (D.pose) { cut(P, t0 - 1e-6); for (const [t, p, d, e] of D.pose) P.push([t0 + t, p, d, e]); }
    for (const c of CH) if (D[c]) { const v0 = num(C[c], t0); cut(C[c], t0); C[c].push([t0, v0]); for (const [t, v, e] of D[c]) C[c].push([t0 + Math.max(t, 1e-3), v, e]); }
    if (D.face) { cut(F, t0); for (const [t, o] of D.face) F.push([t0 + t, o]); }
  }
  return { at(t) { const o = Object.assign({}, poseAt(P, t)); for (const c of CH) o[c] = num(C[c], t); o.faceOver = step(F, t); return o; },
           poses: P, tracks: C, faces: F };
}

/** time control: keys [[shotTime, actionTime, ease]] -> clock(t). Freeze = flat segment; slow motion = shallow slope; snap = steep */
export const warp = keys => t => num(keys, t);
/** near-freeze from the reference: the action drifts at `rate` (0.005 = 0.5 % speed) between a and b, then runs at full speed */
export const freezeAt = (a, b, rate = 0.005) => t => t < a ? t : t < b ? a + (t - a) * rate : a + (b - a) * rate + (t - b);
