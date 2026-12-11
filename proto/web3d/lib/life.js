// life.js: the "alive" layer for every character (user 2026-12-11: "пусть не афк, пусть поживее").
// Logic-driven, never a bounce (MOTION_RULES §2c, §3): the head and eyes lead in small pose-to-pose steps, the weight shifts
// from foot to foot in steps (hold, shift, hold), speakers lean in and gesture on their lines, listeners nod,
// idle hands fidget now and then (hands together, a hand to the pocket). A pose sets `life: 0` to switch it off (precise holds).
// Included by lib/lmkit.js (and by scenes that do not use lmkit). Needs: lerp, clamp, ss.
// Use: LIFE.segs = LM_TL[chunk].segs; LIFE.K = 'kirito'; POSE_LIFE = lifeK; ch.life = (p, t) => lifeApply(name, p, t, seed).
const LIFE = { segs: [], on: true, K: 'kirito' };
const lifeH = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
// stepped noise: holds a value for most of each period T, then moves to the next in `mv` seconds (eased): reads as decisions, not drift
const lifeV = (i, s) => ((i + Math.floor(s * 7)) % 2 ? 1 : -1) * (0.45 + 0.55 * Math.abs(lifeH(i, s)));   // alternating sides, never a near-zero step
function lifeStep(t, T, s, mv = 0.35) { const u = t / T, i = Math.floor(u), f = (u - i) * T; const a = lifeV(i, s), b = lifeV(i + 1, s); return lerp(a, b, ss(clamp((f - (T - mv)) / mv, 0, 1))); }
// the speech segment `who` is in at time t (with a short lead-in and tail), or null
function lifeSeg(who, t, lead = 0.15, tail = 0.12) { for (let i = 0; i < LIFE.segs.length; i++) { const s = LIFE.segs[i]; if (s[5] !== who) continue; const a = s[0], b = s[0] + s[3] - s[2]; if (t >= a - lead && t <= b + tail) return [a, b, i]; } return null; }
// someone else (not the narrator) is speaking: [start, end, index] or null
function lifeOther(who, t) { for (let i = 0; i < LIFE.segs.length; i++) { const s = LIFE.segs[i]; if (s[5] === who || s[5] === 'narrator') continue; const a = s[0], b = s[0] + s[3] - s[2]; if (t >= a && t <= b + 0.6) return [a, b, i]; } return null; }
const lifeMix = (A, B, w) => A.map((x, j) => lerp(x, B[j], w));
function lifeApply(who, p, t, seed = 0) {
  if (!LIFE.on || p.life === 0 || p.idle === 0) return p;
  const q = Object.assign({}, p), s = seed * 1.37 + who.length * 0.71;
  const seated = (q.hz ?? 0.8) < 0.66, walking = q._stepL && (q._stepL[0] && q._stepL[1]) && (q._stepL[0][0] !== q._stepL[1][0] || q._stepL[0][1] !== q._stepL[1][1]);
  // 1. the head leads: small yaw/pitch decisions every ~2-3 s
  q.hyw = (q.hyw || 0) + 0.08 * lifeStep(t, 1.1 + (s % 0.4), s + 1, 0.26);
  q.hp = (q.hp || 0) + 0.045 * lifeStep(t + 0.8, 1.75 + (s % 0.6), s + 2, 0.32);
  q.hr = (q.hr || 0) + 0.035 * lifeStep(t, 3.7, s + 3, 0.5);
  q.hyw += 0.05 * Math.sin(t * 2 * Math.PI * 0.29 + s * 3.1 + 1.3); q.hyw += 0.035 * Math.sin(t * 2 * Math.PI * 0.61 + s * 1.7); q.hp += 0.025 * Math.sin(t * 2 * Math.PI * 0.53 + s * 2);   // a slow, continuous settle between the decisions
  // 2. weight: hold on one foot, shift to the other (standing, not walking); the shoulders answer with a little twist
  if (!seated && !walking) { const w = lifeStep(t, 3.1 + (s % 1.1), s + 4, 0.6); q.hy = (q.hy || 0) + 0.03 * w; q.twist = (q.twist || 0) + 0.045 * w; q.lean = (q.lean || 0) + 0.015 * lifeStep(t, 5.1, s + 5, 0.8); }
  else if (seated) { q.lean = (q.lean || 0) + 0.03 * lifeStep(t, 4.6, s + 5, 0.7); q.twist = (q.twist || 0) + 0.04 * lifeStep(t, 5.3, s + 6, 0.7); }
  const restH = H => H && (seated ? H[2] < 1.0 && H[0] < 0.42 : H[2] < 0.86);
  // 3. speaking: lean in, beat nods, the hands come up into the line
  const sg = lifeSeg(who, t);
  if (sg) { const [a, b, i] = sg, w = ss((t - a + 0.15) / 0.3) * ss((b + 0.12 - t) / 0.35), beat = Math.max(0, Math.sin((t - a) * 2 * Math.PI * 1.7 + s)) ** 3;
    q.lean = (q.lean || 0) + 0.05 * w; q.hp = q.hp + 0.05 * beat * w; q.hyw += 0.07 * lifeStep(t, 1.1, s + 7 + i, 0.2) * w;
    const both = lifeH(i, s + 8) > 0.2, bob = 0.045 * Math.sin((t - a) * 2 * Math.PI * 2.1 + s), open = 0.04 * lifeStep(t, 0.9, s + 9 + i, 0.2);
    if (restH(q.RH)) q.RH = lifeMix(q.RH, [0.3, -0.16 - open, (seated ? 1.06 : 1.0) + bob], w * 0.85);
    if (both && restH(q.LH)) q.LH = lifeMix(q.LH, [0.28, 0.15 + open, (seated ? 1.04 : 0.98) - bob * 0.7], w * 0.7); }
  else {
    // 4. listening: nods on the other's words, a small tilt toward them
    const ot = lifeOther(who, t);
    if (ot) { const [a, , i] = ot, k = (t - a), n = Math.max(0, Math.sin(k * 2 * Math.PI * 0.55 + i)) ** 6; q.hp += 0.07 * n; q.hr += 0.05 * ss(k / 0.4); }
    // 5. idle hands: now and then the hands meet in front, or one goes to the pocket, then back
    if (!walking) { const T = 6.5 + (s % 2.1), u = t / T, j = Math.floor(u), f = (u - j) * T, kind = lifeH(j, s + 11), w = ss((f - T * 0.45) / 0.45) * ss((T * 0.8 - f) / 0.45);
      if (w > 0 && kind > 0.25 && restH(q.LH) && restH(q.RH)) { q.LH = lifeMix(q.LH, seated ? [0.32, 0.04, 0.96] : [0.2, 0.04, 0.9], w); q.RH = lifeMix(q.RH, seated ? [0.33, -0.03, 0.97] : [0.21, -0.02, 0.92], w); }
      else if (w > 0 && kind < -0.25 && !seated && restH(q.RH)) q.RH = lifeMix(q.RH, [-0.02, -0.19, 0.86], w); }
  }
  return q;
}
// Kirito goes through the engine's rig(): POSE_LIFE(who, p, t)
const lifeK = (who, p, t) => who === 'K' ? lifeApply(LIFE.K, p, t, 3) : p;
