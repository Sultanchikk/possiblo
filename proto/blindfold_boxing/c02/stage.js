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
// sweeping: the CMU take 13_23 (1.5..13.5 s), a gentle push-push rhythm; broom between the hands
function sweepFig(who, x, y, s, t, o = {}) {   // the take's head hangs low: keep the face up and readable (head tilt x0.35)
  return mcFig(who, x, y, s, 'sweep', mcLoop('sweep', t + (o.ph ?? 0), 0.3, 11.5), Object.assign({ fix: p => { p.headTilt = (p.headTilt || 0) * 0.35; } }, o)); }
function withBroom(F, len = 1.05) {
  F.after = c => { const a = figWorld(F, realHand(F.pose, 'handB')), b = figWorld(F, realHand(F.pose, 'handF')); const top = a.y < b.y ? a : b, low = a.y < b.y ? b : a;
    const foot = P(low.x + (F.mir ? -1 : 1) * 0.12 * F.s, F.y - 0.02 * F.s), d = dist(top, foot);
    broomAt(c, top, lerpP(top, foot, 0.25), (d / F.s) * 0.97, F.s); };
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
