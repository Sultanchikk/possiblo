// =================== mocap drive: real boxers' motion under the hand keys ===================
// Dex 0 - 1.55 s: CMU 14_02 (0.4 - 2.4 s of the take): guard bounce, a step in, a double jab; then blends into the hand-keyed wind-up.
// Kirito 0 - 3.4 s: CMU 14_01 (1.0 - 5.0 s): a live guard (weight shifts, breathing), damped to 45 % so he stays stoic.
// Root motion is kept for Dex (his whole body steps), so planted feet stay planted.
const MC = (() => { const o = {}; for (const [k, M] of Object.entries(window.MOCAP)) { o[k] = { F: M.frames, sides: mocapSides(M.frames), k: mocapScale(M.frames) }; } return o; })();
function mcFrame(c, t) { const F = MC[c].F, x = Math.max(0, Math.min(F.length - 1.001, t * 30)), i = Math.floor(x), u = x - i;
  const a = F[i], b = F[i + 1], o = {}; for (const key in a) o[key] = Array.isArray(a[key]) ? [a[key][0] + (b[key][0] - a[key][0]) * u, a[key][1] + (b[key][1] - a[key][1]) * u] : a[key] + (b[key] - a[key]) * u; return o; }
function mcPose(c, t) { return retarget(mcFrame(c, t), MC[c].sides, MC[c].k); }
const DEX_MC_END = 1.55, DEX_MC_BLEND = 0.25;
function poseD(t) {
  const p = poseDkeys(t); if (t >= DEX_MC_END + DEX_MC_BLEND) return p;
  const m = mcPose('dex_jabs', t); m.hip = P(m.hip.x, m.hip.y - 0.0); const u = ss(seg(t, DEX_MC_END, DEX_MC_END + DEX_MC_BLEND));
  return Object.assign({}, p, mixPose(m, p, u));
}
function poseK(t) {
  const p = poseKkeys(t); if (t >= T_HOOK - F1) return p;
  const m = mcPose('kirito_guard', t), w = 0.45 * (1 - ss(seg(t, 3.0, T_HOOK - F1)));
  // keep Kirito's own guard hands (gloves up at the face); take body, legs and head motion from the take
  const q = mixPose(p, m, w); q.handF = P(p.handF.x + (m.hip.x - p.hip.x) * w, p.handF.y + (m.hip.y - p.hip.y) * w); q.handB = P(p.handB.x + (m.hip.x - p.hip.x) * w, p.handB.y + (m.hip.y - p.hip.y) * w);
  return blockContact(Object.assign({}, p, q), t);
}
// gloves cannot pass through gloves: a punch that reaches Kirito's guard pushes the glove it touches back,
// and the head gives a small nod; the stoic body does not move
function blockContact(p, t) {
  if (t >= T_HOOK - 0.1) return p;
  const R2 = 0.105 * SK; let nod = 0;
  for (const kh of ['handF', 'handB']) {
    const q = realHand(p, kh), wk = P(KX + q.x * SK, FL + q.y * SK);
    for (const dh of ['handF', 'handB']) { const wd = dHand(t, dh), d = dist(wk, wd);
      if (d < R2) { const push = (R2 - d) / SK, ux = (wk.x - wd.x) / (d || 1), uy = (wk.y - wd.y) / (d || 1);
        p[kh] = P(p[kh].x + ux * push * 1.2, p[kh].y + uy * push * 1.2); nod = Math.max(nod, push); } }
  }
  if (nod) { p.headTilt = (p.headTilt || 0) + nod * 1.5; p.lean = p.lean - nod * 0.6; }
  return p;
}
function dexXform(t) {
  const o = dexXformKeys(t); if (t >= DEX_MC_END + DEX_MC_BLEND) return o;
  const F = MC.dex_jabs.F, r0 = F[0].rootX, rEnd = mcFrame('dex_jabs', DEX_MC_END).rootX, r = mcFrame('dex_jabs', Math.min(t, DEX_MC_END)).rootX;
  // Dex faces -x: his forward root motion moves him left; end where the keys expect him (DX0)
  o.x = DX0 - (r - rEnd) * SD * MC.dex_jabs.k.leg * 1.0; return o;
}
