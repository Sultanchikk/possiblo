// Acting tools for the 2D rig, built from the reference's timing (docs/ANIMATION_STYLE.md):
// body = eased tweens between key poses (with overshoot and settle), face = instant swaps, blinks, lip-sync from tools/lips.py.
// All times are in seconds.

export const EASE = {
  lin: t => t,
  io: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,          // ease in-out (pose to pose)
  out: t => 1 - Math.pow(1 - t, 3),                                             // fast start, soft landing
  in: t => t * t * t,
  back: t => { const c1 = 2.0, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },   // overshoot ~10% then settle
};
const clamp01 = t => Math.max(0, Math.min(1, t));

/** numeric track: keys [[t, value, ease='io'], ...]; the ease shapes the segment that ARRIVES at that key */
export function num(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [t1, v1, e = 'io'] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return v0 + (v1 - v0) * EASE[e](clamp01((t - t0) / Math.max(1e-6, t1 - t0))); }
  return keys[keys.length - 1][1];
}

/** step track (instant swaps, like the reference's faces): keys [[t, value], ...] -> latest value at t */
export function step(keys, t) { let v = keys[0][1]; for (const [k, x] of keys) if (t >= k) v = x; return v; }

/** pose track: keys [[t, pose, dur=0.4, ease='io'], ...]: from t the rig moves INTO `pose` over `dur`.
 *  Returns rig opts {pose, pose2, mix}. 'back' ease overshoots (mix > 1 is clamped in the rig, so overshoot goes through `over`). */
export function poseAt(keys, t) {
  let cur = keys[0][1], out = { pose: cur, pose2: null, mix: 0, over: 0 };
  for (let i = 1; i < keys.length; i++) { const [t0, p, dur = 0.4, e = 'io'] = keys[i];
    if (t < t0) break;
    const u = clamp01((t - t0) / dur), m = EASE[e](u);
    if (u < 1) { out = { pose: cur, pose2: p, mix: Math.min(1, m), over: Math.max(0, m - 1) }; return out; }
    cur = p; out = { pose: cur, pose2: null, mix: 0, over: 0 }; }
  return out;
}

/** blinks: closed for 3 frames every 2.4-4.2 s (seeded), plus forced blinks at `extra` times (e.g. on a head turn) */
export function blinkAt(t, seed = 1, extra = []) {
  const r = s => { const x = Math.sin(s * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
  let k = 0.6 + r(0) * 1.5;
  for (let i = 1; k < t + 1; i++) { if (t >= k && t < k + 0.1) return true; k += 2.4 + r(i) * 1.8; }
  return extra.some(x => t >= x && t < x + 0.1);
}

/** lip-sync: data from tools/lips.py ({fps, mouth[]}), clip starts at t0. Returns face overrides or null when silent.
 *  'mm' keeps the approved closed mouth (wide line); open shapes use the open-mouth style. */
export function lipsAt(data, t0, t) {
  const f = Math.floor((t - t0) * data.fps); if (f < 0 || f >= data.mouth.length) return null;
  const m = data.mouth[f]; return m === 'mm' ? { mouth: 'grim', mouthStyle: 'wide' } : { mouth: m, mouthStyle: 'open' };
}
export async function loadLips(name) { return (await fetch(`/scenes/data/lips_${name}.json`)).json(); }

/** walk -> stop: distance travelled when decelerating to rest over `dur` from speed v (linear ramp-down) */
export function decelDist(v, dur, t) { const u = clamp01(t / dur); return v * dur * (u - u * u / 2); }
