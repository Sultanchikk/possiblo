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
const hops = (t0, t1, f, h) => { const k = []; for (let t = t0; t <= t1 + 1e-6; t += 1 / f) k.push([t, 0, 'in'], [t + 0.5 / f, -h, 'out']); return k; };   // jumps: dy up (negative) and down
const saw = (t0, t1, f) => [[t0, 0], [t1, f * (t1 - t0), 'lin']];   // ever-growing gest (circular motions use its fraction)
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
  // ---- gym work and everyday (chunks 2-5)
  sweep:   (p = {}) => ({ pose: [[0, 'sweep', 0.35]], gest: osc(0, p.dur ?? 3, 0.9, 0.5, 0.5), lean: [[0.35, 0.12]] }),
  skip_rope: (p = {}) => ({ pose: [[0, 'skip', 0.3]], dy: hops(0, p.dur ?? 3, p.rate ?? 1.6, 0.12) }),   // the rope prop reads opts.phase = A.skipPhase(t)
  hold_pads: () => ({ pose: [[0, 'pads', 0.3, 'back']], crouch: [[0.3, 0.1]] }),
  hit_bag: (p = {}) => ({ pose: [[0, 'guard', 0.15], [0.25, 'jab', 0.09, 'out'], [0.45, 'guard', 0.14], [0.7, 'cross', 0.11, 'out'], [0.95, 'guard', 0.16], [1.3, 'jab', 0.09, 'out'], [1.5, 'guard', 0.15]], lean: [[0.7, 0], [0.8, 0.07, 'out'], [1.1, 0]] }),
  wind_wrap_hand: (p = {}) => ({ pose: [[0, 'wrap', 0.3]], gest: saw(0, p.dur ?? 3, 1.2) }),
  tie_wrap: (p = {}) => ({ pose: [[0, 'tie', 0.35]], gest: saw(0, p.dur ?? 2, 0.9) }),
  untie_wrap: (p = {}) => ({ pose: [[0, 'tie', 0.35], [Math.max(0.6, (p.dur ?? 1.5) - 0.4), 'relaxed', 0.4]], gest: saw(0, p.dur ?? 1.5, -0.9) }),
  drop_coin: (p = {}) => ({ pose: [[0, 'offer', 0.35]], face: [[0, {}]], hand: [[0, 'pinch'], [p.release ?? 0.8, 'open']] }),
  tap_palm: (p = {}) => ({ pose: [[0, 'offer', 0.3]], gest: [[0.4, 1, 'out'], [0.5, 0, 'in'], [0.65, 1, 'out'], [0.75, 0, 'in']], hand: [[0, 'open']] }),
  hold_envelope: () => ({ pose: [[0, 'offer', 0.4]], hand: [[0, 'relax']] }),
  pocket_coin: () => ({ crouch: [[0.4, 0.5], [1.3, 0]], lean: [[0.4, 0.4], [1.3, 0]], pose: [[0, 'offer', 0.3], [0.9, 'pocket', 0.4]], hand: [[0, 'pinch']] }),
  throw_powder: () => ({ pose: [[0, 'windup', 0.25], [0.3, 'throw', 0.14, 'out'], [0.9, 'relaxed', 0.4]], lean: [[0.25, -0.08], [0.4, 0.15, 'out'], [1.0, 0]] }),
  cry:     (p = {}) => ({ pose: [[0, p.kneel === false ? 'eyes' : 'kneelCry', 0.5]], dy: osc(0.5, p.dur ?? 2.5, 3.2, 0.02), face: [[0, { blink: true, mouth: 'frown' }]] }),
  kneel:   () => ({ pose: [[0, 'kneel', 0.5]] }),
  laugh:   (p = {}) => ({ lean: [[0.2, -0.12, 'out']], dy: osc(0.2, p.dur ?? 1.5, 6, 0.025), face: [[0, { eyes: 'happy', mouth: 'ah', mouthStyle: 'open' }]] }),
  smile:   () => ({ face: [[0, { cut: 0.1, squint: 0.2, mouth: 'smirk' }]] }),
  nod:     (p = {}) => ({ tilt: [[0.12, 0.12, 'out'], [0.3, 0], [0.45, 0.1, 'out'], [0.62, 0]], dy: [[0.12, 0.02], [0.3, 0], [0.45, 0.02], [0.62, 0]] }),
  run_away: () => ({ pose: [[0, 'walk', 0.15]], gait: 'run' }),
  walk:    (p = {}) => ({ pose: [[0, 'walk', 0.2]], gait: p.gait || 'normal' }),
  walk_cane: () => ({ pose: [[0, 'walk', 0.3]], gait: 'stroll' }),
  sit_stool: () => ({ pose: [[0, 'sit', 0.5]] }),
  lie_in_bed: () => ({ pose: [[0, 'relaxed', 0.01]], bodyRot: [[0.01, -1.5]] }),
  pull_blanket: () => ({ pose: [[0, 'relaxed', 0.01], [0.2, 'reach', 0.4]], bodyRot: [[0.01, -1.5]] }),
  stop_coin_foot: () => ({ crouch: [[0.15, 0.5, 'out'], [0.8, 0.2]], lean: [[0.15, 0.2, 'out'], [0.8, 0.05]], pose: [[0, 'guard', 0.2]] }),
  drag_chair: () => ({ pose: [[0, 'reach', 0.3]], lean: [[0.3, 0.2]] }),
  // ---- falls
  knockdown: () => ({ pose: [[0, 'relaxed', 0.25]], bodyRot: [[0.55, -1.48, 'in'], [0.7, -1.38, 'out'], [0.85, -1.5, 'io']], tilt: [[0.3, -0.3]] }),
  fall_flat: () => ({ pose: [[0, 'relaxed', 0.2]], bodyRot: [[0.6, -1.5, 'in'], [0.72, -1.42, 'out'], [0.85, -1.52, 'io']] }),
  get_up:  () => ({ bodyRot: [[0.6, -0.9, 'io'], [1.2, 0, 'io']], pose: [[0.9, 'guard', 0.4]] }),
};
export const verbNames = () => Object.keys(VERBS);

/** compile a performance: script = [[t0, verb, params?], ...] (absolute seconds), base = rig opts before the first verb */
export function act(script, base = {}) {
  const P = [[0, base.pose || 'relaxed']], C = {}, F = [[0, {}]], HD = [[0, base.hand || null]], GT = [[0, base.gait || 'normal']];
  for (const c of CH) C[c] = [[0, base[c] ?? (c === 'stance' ? 1 : 0)]];
  const cut = (keys, t0) => { while (keys.length > 1 && keys[keys.length - 1][0] > t0) keys.pop(); };
  for (const [t0, verb, prm] of [...script].sort((a, b) => a[0] - b[0])) {
    const V = VERBS[verb]; if (!V) { console.log('[moves] unknown verb ' + verb); continue; }
    const D = V(prm || {});
    if (D.pose) { cut(P, t0 - 1e-6); for (const [t, p, d, e] of D.pose) P.push([t0 + t, p, d, e]); }
    for (const c of CH) if (D[c]) { const v0 = num(C[c], t0); cut(C[c], t0); C[c].push([t0, v0]); for (const [t, v, e] of D[c]) C[c].push([t0 + Math.max(t, 1e-3), v, e]); }
    if (D.face) { cut(F, t0); for (const [t, o] of D.face) F.push([t0 + t, o]); }
    cut(HD, t0); HD.push([t0, null]); if (D.hand) for (const [t, h] of D.hand) HD.push([t0 + t, h]);
    cut(GT, t0); GT.push([t0, D.gait || 'normal']);
  }
  return { at(t) { const o = Object.assign({}, poseAt(P, t)); for (const c of CH) o[c] = num(C[c], t); o.faceOver = step(F, t);
      const h = step(HD, t); if (h) o.hand = h; o.gait = step(GT, t); if (o.gest > 1 || o.gest < 0) o.gest = ((o.gest % 1) + 1) % 1 || (o.gest > 0 ? 1 : 0); return o; },
           poses: P, tracks: C, faces: F };
}

/** time control: keys [[shotTime, actionTime, ease]] -> clock(t). Freeze = flat segment; slow motion = shallow slope; snap = steep */
export const warp = keys => t => num(keys, t);
/** near-freeze from the reference: the action drifts at `rate` (0.005 = 0.5 % speed) between a and b, then runs at full speed */
export const freezeAt = (a, b, rate = 0.005) => t => t < a ? t : t < b ? a + (t - a) * rate : a + (b - a) * rate + (t - b);
