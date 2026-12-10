// =================== c02 stage: people and motion for "five years earlier" ===================
// Cast from proto/lib/cast_town.js (townFig). Motion: real people from CMU mocap (mocap/*.json, mcPose) blended with hand keys
// for the cartoon beats (docs/MOTION_RULES.md §2b). Kids are 13 (townFig scales them to 0.82 of an adult).
window.NO_EMO_DECOR = true;
const FL = 900, SA = 400;   // floor at the figure plane; adult figure scale (px per unit) at par 1
// ---- mocap helpers ----
const mcLoop = (c, t, a = 0, b = null) => { const L = (b ?? mcLen(c)) - a; return a + ((t % L) + L) % L; };
function mcRootX(c, t) { const F = MC[c].F, x = Math.max(0, Math.min(F.length - 1.001, t * 30)), i = Math.floor(x), u = x - i; return (F[i].rootX + (F[i + 1].rootX - F[i].rootX) * u) * MC[c].k.leg; }
// a person driven by a clip: q = hand keys to blend in (w 0..1), o = townFig options; returns a figure
function mcFig(who, x, y, s, clip, t, o = {}) {
  const F = townFig(who, x, y, s, o.q || {}, o); const m = mcPose(clip, t, o.mc);
  const p = o.w ? Object.assign({}, m, mixPose(m, F.pose, o.w)) : m;
  F.pose = Object.assign(F.pose, p); if (o.fix) o.fix(F.pose); return F;
}
// walking: the clip loops; the figure advances along x by the take's own root motion (feet stay planted)
const WALK_CYC = { walk: [0.1, 2.2], walk_slow: [0.1, 3.6], run: [0.2, 1.9] };
function walkFig(who, x0, y, s, clip, t, o = {}) {
  const [a, b] = WALK_CYC[clip], L = b - a, n = Math.floor(t / L), u = a + (t - n * L), per = mcRootX(clip, b) - mcRootX(clip, a);
  const dx = (n * per + mcRootX(clip, u) - mcRootX(clip, a)) * (s * (/13/.test(who) ? 0.82 : 1)) * (o.speed ?? 1);
  return mcFig(who, x0 + (o.mir ? -dx : dx), y, s, clip, u, o);
}
// sweeping, hand-keyed (the CMU take bent the body 90 deg with the hips thrust back: the user called it ugly and illogical).
// A real sweeper stands almost upright, knees soft, top hand at the chest, low hand reaching forward on the shaft;
// the stroke is a short push-pull from the arms and a small weight shift, the feet stay planted.
function sweepFig(who, x, y, s, t, o = {}) {
  const T = 1.25, u = ((t + (o.ph ?? 0)) / T) % 1, sw = 0.5 - 0.5 * Math.cos(u * Math.PI * 2), pull = Math.sin(u * Math.PI * 2);
  const q = { hx: 0.015 * sw, hy: -0.43, lean: 0.12 + 0.05 * sw, fFx: 0.09, fBx: -0.08, tilt: 0.12 + 0.03 * sw,
    hBx: 0.05 + 0.03 * sw, hBy: -0.635 + 0.01 * pull, hFx: 0.14 + 0.06 * sw, hFy: -0.475 + 0.012 * sw };
  const F = townFig(who, x, y, s, q, Object.assign({ armBOver: true, armFOver: true }, o)); if (o.fix) o.fix(F.pose); return F;
}
function withBroom(F) {   // the shaft runs from the top hand through the low hand down to the floor ahead
  F.after = c => { const a = figWorld(F, realHand(F.pose, 'handB')), b = figWorld(F, realHand(F.pose, 'handF')); const top = a.y < b.y ? a : b, low = a.y < b.y ? b : a;
    const dy = Math.max(1, low.y - top.y), k = (F.y - 0.035 * F.s - top.y) / dy, foot = P(top.x + (low.x - top.x) * k, F.y - 0.035 * F.s);
    broomAt(c, top, low, dist(top, foot) / F.s, F.s); };
  return F;
}
// skipping rope, the old men's way: a small slow hop, wrists turning small circles at the hips, the rope sweeping round
function skipFig(who, x, y, s, t, o = {}) {
  const rate = o.rate ?? 1.4, ph = t * rate * Math.PI * 2 + (o.ph ?? 0), hop = Math.max(0, Math.sin(ph)) * 0.025 * (o.amp ?? 1);
  const q = { hy: -0.445 - hop, lean: 0.08, fFx: -0.04, fBx: 0.05, fFy: -hop * 1.4, fBy: -hop * 1.4, hFx: -0.08 + Math.cos(ph) * 0.02, hFy: -0.47 + Math.sin(ph) * 0.02, hBx: 0.1 + Math.cos(ph) * 0.02, hBy: -0.47 + Math.sin(ph) * 0.02, tilt: 0.05 };
  const F = townFig(who, x, y, s, q, o);
  F.after = c => { const a = figWorld(F, realHand(F.pose, 'handF')), b = figWorld(F, realHand(F.pose, 'handB')), m = lerpP(a, b, 0.5), R = (F.y - m.y) + 0.02 * F.s;
    const sy = Math.sin(ph), cy = sy > 0 ? m.y + sy * R * 1.02 : m.y + sy * 0.66 * F.s, depth = Math.cos(ph);
    c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(m.x + depth * 0.05 * F.s, cy + (sy > 0 ? 0.02 * F.s : -0.06 * F.s), b.x, b.y);
    wl(c, 0.016 * F.s, C.line); c.stroke(); wl(c, 0.009 * F.s, depth > 0 ? '#e8dcc0' : '#a89c84'); c.stroke(); };
  F.ropeDown = Math.sin(ph) > 0.95; return F;
}
// ---- the people of this chapter (adult scale at par 1; kids are scaled by townFig) ----
const OLD = ['old1', 'old2', 'old3', 'old4'];
