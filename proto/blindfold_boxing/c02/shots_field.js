// c02 field shots (s019..s030): see shots.js for the shared helpers
// The school field at dusk: Dex and two friends by the line-marking cart; Kirito walks past with earbuds in; the groundskeeper lines
// the track (narrator), the hopper of lime, Dex's hand in the powder, the name, the throw, the white cloud (cut to black by the lead);
// then Kirito on his knees in the lane line, Dex explaining to a teacher, everyone nodding.
// Geography (figure plane, default CAM): cart parked with its chute at x 1250 on the fresh line (y 905), sack at 1480;
// Dex stands just behind the hopper (x 1185, y 880), friend2 left of him, friend1 right; Kirito walks left -> right in front (y 985).

// ---------------------------------------------------------------- helpers
const FLDX = {};
const fdep = d => { const f = 12 / d; return { f, y: fldY(f), s: SA * f }; };          // a figure standing d metres from the camera
const fdepY = y => { const f = (y - 450) / 450; return { f, y, s: SA * f }; };         // ... standing on layer row y
const kidO = (who, o) => Object.assign({ kid: /^friend|^passer/.test(who) }, o);
/* the rig mirrors the whole face, plaster included: a mirrored Kirito gets the plaster on the other face side, i.e. the same anatomical cheek */
PLASTERS.cheekStarsM = Object.assign({}, PLASTERS.cheekStars, { at: () => { const a = PLASTERS.cheekStars.at(); return [-a[0], a[1], a[2], a[3], -a[4]]; } });
function kirCheek(F) { if (F.pose && F.pose.plaster === 'cheekStars' && F.mir) F.pose.plaster = 'cheekStarsM'; return F; }
function fFig(who, x, y, q = {}, o = {}) { o = kidO(who, o); const D = fdepY(y); const F = townFig(who, x, D.y, D.s, q, o); F.par = D.f; return kirCheek(F); }
function fWalk(who, x0, y, clip, t, o = {}) { o = kidO(who, o); if (o.kid && !/13/.test(who)) o.speed = (o.speed ?? 1) * 0.82;   /* walkFig scales the stride only for *13 ids */ const D = fdepY(y); const F = walkFig(who, x0, D.y, D.s, clip, t, o); F.par = D.f; return kirCheek(F); }
function fMc(who, x, y, clip, t, o = {}) { o = kidO(who, o); const D = fdepY(y); const F = mcFig(who, x, D.y, D.s, clip, t, o); F.par = D.f; return kirCheek(F); }
const fLocal = (F, w) => figLocal(F, w);
// emotions used here (added to the shared table under fld_ names)
Object.assign(EMO_G, {
  fld_sheepish: { lid: [-0.85, -0.85], open: 1.1, pupil: 1.1, look: [0.45, -0.35], brow: { y: -0.08, inner: -0.03, outer: 0.012, arch: 0.012 }, mouth: 'wobble' },   // worried, sorry-looking: brows up and together, small wobbly mouth
  fld_concern:  { lid: [-0.85, -0.85], open: 1.0, pupil: 1.05, look: [0.75, 0.9], brow: { y: -0.066, inner: -0.03, outer: 0.01, arch: 0.006 }, mouth: 'grim' },   // the teacher: concerned frown, looking down at the kid
  fld_innocent: { lid: [-0.95, -0.95], open: 1.2, pupil: 1.25, look: [0.35, -0.25], brow: { y: -0.08, inner: -0.022, outer: 0.008, arch: 0.014 }, mouth: 'line' },   // big round doe eyes, brows up
  fld_credulous:{ lid: [-0.62, -0.62], open: 1.0, pupil: 1.05, look: [0.75, 0.9], brow: { y: -0.064, inner: -0.018, outer: 0.004, arch: 0.01 }, mouth: 'line' },   // soft, concerned, looking down at the kid
  fld_listen:   { lid: [-0.3, -0.3], open: 1.0, pupil: 1.0, look: [0.75, 0.9], brow: { y: -0.06, inner: -0.012, outer: 0.004, arch: 0.008 }, mouth: 'line' },
  fld_smug:     { lid: [-0.05, -0.15], open: 1, pupil: 0.95, look: [0.5, 0.05], brow: { y: -0.046, inner: 0.008, outer: 0.0, arch: 0.003, raiseR: 0.018 }, mouth: 'smirkBig' },
  fld_cruel:    { lid: [0.1, -0.5], open: 1, pupil: 0.85, look: [0.6, 0.1], brow: { y: -0.04, inner: 0.02, outer: -0.01, arch: -0.002 }, mouth: 'smirkBig' },
  fld_alert:    { lid: [-0.85, -0.85], open: 1.2, pupil: 0.65, look: [0.5, -0.1], brow: { y: -0.068, inner: -0.006, outer: 0.002, arch: 0.012 }, mouth: 'line' },
  fld_laugh:    { happy: true, brow: { y: -0.06, inner: -0.006, outer: -0.002, arch: 0.01 }, mouth: 'grin' },
  fld_blank:    { lid: [-0.7, -0.7], open: 1, pupil: 0.9, look: [0.4, 0], brow: { y: -0.052, inner: 0, outer: 0, arch: 0.004 }, mouth: 'line' },
});
// a face: emotion eyes/brows + optional talk viseme + blinks (face swaps instantly; docs/ANIMATION_STYLE.md §1)
function sfFace(emo, o = {}) {
  return (ctx, R, e, t) => {
    const G = EMO_G[emo], Ge = o.blink ? Object.assign({}, G, { shut: 1 }) : G;
    EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); eyeV2(ctx, ex, EY, s, Ge, RUBBER); });
    if (o.v) mouthTalk(ctx, o.v, RUBBER); else mouthV2(ctx, o.mouth ? Object.assign({}, G, { mouth: o.mouth }) : G, RUBBER);
  };
}
// pain: eyes squeezed shut with creases (from faceHit), mouth either clamped (grim) or a raw open scream
function sfPain(scream = 0) {
  return (ctx, R, e, t) => {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    EX.forEach((ex, i) => { const s = i ? 1 : -1;
      wl(ctx, 0.012, WH); ctx.beginPath(); ctx.moveTo(ex - 0.024, EY - 0.002 + s * 0.005); ctx.quadraticCurveTo(ex, EY + 0.008, ex + 0.024, EY - 0.002 - s * 0.005); ctx.stroke();
      wl(ctx, 0.005, WH); for (let k = 0; k < 2; k++) line2(ctx, ex + s * (0.029 + k * 0.004), EY - 0.012 + k * 0.014, ex + s * (0.041 + k * 0.004), EY - 0.016 + k * 0.02);
      wl(ctx, 0.009, WH); line2(ctx, ex - s * 0.024, EY - 0.032, ex + s * 0.02, EY - 0.046); });
    if (scream > 0.05) { const h = 0.012 + 0.03 * scream; ctx.beginPath(); ctx.moveTo(-0.034, MY + 0.004); ctx.quadraticCurveTo(0.004, MY - 0.012, 0.04, MY + 0.004); ctx.quadraticCurveTo(0.03, MY + h + 0.012, 0.004, MY + h + 0.014); ctx.quadraticCurveTo(-0.026, MY + h + 0.012, -0.034, MY + 0.004); ctx.closePath();
      ctx.fillStyle = '#2a0f14'; ctx.fill(); wl(ctx, 0.007, WH); ctx.stroke(); }
    else { brush(ctx, -0.034, MY + 0.012, 0.004, MY - 0.002, 0.04, MY + 0.012, 0.009, 0.009); wl(ctx, 0.004, WH); line2(ctx, -0.034, MY + 0.004, -0.03, MY + 0.02); line2(ctx, 0.04, MY + 0.004, 0.036, MY + 0.02); }
    ctx.restore();
  };
}
// lip amplitude -> viseme (hard swaps, held >= 2 frames by the frame index)
function sfVisSmall(a) { return a > 0.45 ? 'O' : a > 0.15 ? 'U' : a > 0.05 ? 'M' : null; }   /* small, unsure lip-sync */
function sfViseme(a, f) { if (a > 0.72) return 'A'; if (a > 0.45) return (f >> 1) % 2 ? 'E' : 'O'; if (a > 0.2) return 'U'; if (a > 0.07) return 'M'; return null; }
const blinkOn = (t, list) => list.some(b => t >= b && t < b + 0.1);

// ---- earbuds: two white buds on a thin cable to the hoodie pocket; out = 0 both in, else the near bud hangs (or sits in the hand)
// st = { out: 0|1, hand: world point when held, sw: pendulum angle } ; drawn after the figure in its camera space
function earbuds(F, st = {}) {
  return c => {
    const p = F.pose, hc = rigHead(p), n = rigNeck(p), W = q => figWorld(F, q), s = F.s, ink = C.line;
    const es = F.mir ? -1 : 1, earN = W(P(hc.x - 0.1 * es, hc.y + 0.035)), chin = W(P(hc.x + 0.115 * es, hc.y + 0.04)),   /* mirrored: same anatomical ears */ split = W(P(n.x + 0.035, n.y + 0.1)), pocket = W(P(p.hip.x + 0.05, p.hip.y - 0.06));
    const cable = (a, b, sag = 0.02) => { const m = P((a.x + b.x) / 2, (a.y + b.y) / 2 + sag * s); c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(m.x, m.y, b.x, b.y); wl(c, 0.011 * s, ink); c.stroke(); wl(c, 0.0055 * s, '#eceef2'); c.stroke(); };
    const bud = (q, a = 0) => { c.save(); c.translate(q.x, q.y); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 0.017 * s, 0.014 * s, 0, 0, 7); c.fillStyle = '#f4f5f8'; c.fill(); wl(c, 0.005 * s, ink); c.stroke();
      c.beginPath(); c.roundRect(-0.004 * s, 0.006 * s, 0.008 * s, 0.026 * s, 0.004 * s); c.fillStyle = '#e4e6ec'; c.fill(); wl(c, 0.004 * s, ink); c.stroke();
      c.beginPath(); c.arc(-0.005 * s, -0.005 * s, 0.005 * s, 0, 7); c.fillStyle = 'rgba(255,255,255,.95)'; c.fill(); c.restore(); };
    cable(split, pocket, 0.03); cable(chin, split, 0.03); bud(chin, -0.3);
    if (!st.out) { cable(earN, split, 0.02); bud(earN, 0.2); }
    else if (st.hand) { cable(st.hand, split, 0.05); bud(st.hand, 0.6); }
    else { const L = 0.16 * s, a = st.sw || 0, e = P(split.x + Math.sin(a) * L, split.y + Math.cos(a) * L); cable(split, e, 0.0); bud(e, a); }
  };
}
const chainAfter = (...fs) => c => fs.forEach(f => f && f(c));

// ---- powder: a thrown cloud of lime (screen space). src = release point, dir = angle, age = s since release; o.n, o.sc, o.spread
const PW = (() => { const r = rng(2323); return Array.from({ length: 90 }, () => ({ a: (r() - 0.5) * 2, v: 0.45 + r() * 0.75, r0: 0.4 + r() * 1.0, g: r(), ph: r() * 7, k: r() })); })();
function powderCloud(ctx, src, dir, age, o = {}) {
  if (age <= 0) return; const sc = o.sc ?? 1, sp = o.spread ?? 0.32, V = (o.v ?? 1900) * sc, drag = 3.2, sun = o.sun ?? P(905, 438), warm = o.warm ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pts = PW.slice(0, o.n ?? 90).map(p => { const a = dir + p.a * sp, d = V * p.v / drag * (1 - Math.exp(-drag * age)), lift = -40 * sc * age * p.g;
    return { x: src.x + Math.cos(a) * d, y: src.y + Math.sin(a) * d + lift + 30 * sc * age * age, r: (8 + p.r0 * 18) * sc * (0.5 + age * (2.2 + p.k * 2.5)), p }; });
  for (const q of pts) {   // soft body: white core, cool shade on the far side from the sun
    const al = (o.alpha ?? 0.5) * Math.max(0, 1 - age / (o.life ?? 2.2)) * (0.6 + 0.4 * q.p.k);
    const gg = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r); gg.addColorStop(0, `rgba(252,250,244,${al})`); gg.addColorStop(0.55, `rgba(236,236,240,${al * 0.6})`); gg.addColorStop(1, 'rgba(225,228,236,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill(); }
  ctx.globalCompositeOperation = 'lighter';
  for (const q of pts) {   // sun-lit gold edge toward the low sun (backlight through the dust)
    const ux = sun.x - q.x, uy = sun.y - q.y, L = Math.hypot(ux, uy) || 1, al = 0.16 * warm * Math.max(0, 1 - age / (o.life ?? 2.2));
    const cx = q.x + ux / L * q.r * 0.45, cy = q.y + uy / L * q.r * 0.45, gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, q.r * 0.7);
    gg.addColorStop(0, `rgba(255,214,150,${al})`); gg.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(cx, cy, q.r * 0.7, 0, 7); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over';
  const r = rng(77); for (let i = 0; i < (o.grains ?? 160); i++) {   // fine grains streaking ahead of the cloud
    const a = dir + (r() - 0.5) * 2 * sp * 1.2, v = V * (0.6 + r() * 0.9), d = v / drag * (1 - Math.exp(-drag * age)), x = src.x + Math.cos(a) * d, y = src.y + Math.sin(a) * d + 50 * sc * age * age;
    const sl = Math.min(40, v * Math.exp(-drag * age) * 0.012) * sc; ctx.strokeStyle = `rgba(255,252,244,${0.7 * Math.max(0, 1 - age / 1.6)})`; ctx.lineWidth = (1 + r() * 2.2) * sc; line2(ctx, x, y, x - Math.cos(a) * sl, y - Math.sin(a) * sl); }
  ctx.restore();
}
// powder dusting on a figure (white specks on the head, shoulders and chest), world coords
function powderOn(F, amt = 1, seed = 5) {
  return c => { const p = F.pose, hc = rigHead(p), n = rigNeck(p), r = rng(seed), s = F.s; c.save();
    for (let i = 0; i < 70 * amt; i++) { const onHead = i % 3 !== 0, a = r() * 7, rr = r(); const q = onHead ? P(hc.x + 0.02 + Math.cos(a) * 0.12 * Math.sqrt(rr), hc.y + Math.sin(a) * 0.12 * Math.sqrt(rr)) : P(n.x + (r() - 0.3) * 0.16, n.y + r() * 0.2);
      const w = figWorld(F, q); c.fillStyle = `rgba(245,243,236,${0.35 + r() * 0.5})`; c.beginPath(); c.ellipse(w.x, w.y, (0.004 + r() * 0.012) * s, (0.003 + r() * 0.007) * s, r() * 3, 0, 7); c.fill(); }
    c.restore(); };
}
// ambulance light at the right frame edge: red / blue pulses (screen space), returns the red intensity for the rims
/* the ambulance light off-screen right: only a slow, subtle red/blue tint on the figures' back rim light; the base grade stays put */
function ambRim(t, draw) { const keep = LIT.backR, ph = t * 2.2, red = Math.max(0, Math.sin(ph)) ** 2, blue = Math.max(0, Math.sin(ph + Math.PI)) ** 2;
  LIT.backR = fldMix(fldMix(keep, [255, 60, 60], 0.45 * red), [70, 120, 255], 0.45 * blue); try { draw(); } finally { LIT.backR = keep; } }
function ambulance(ctx, t, k = 1) {
  const red = Math.max(0, Math.sin(t * 9.4)) ** 2, blue = Math.max(0, Math.sin(t * 9.4 + 2.2)) ** 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (const [col, a, y] of [['255,40,40', red, 420], ['60,110,255', blue, 520]]) { const gg = ctx.createRadialGradient(W + 120, y, 0, W + 120, y, 900); gg.addColorStop(0, `rgba(${col},${0.42 * a * k})`); gg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gg; ctx.fillRect(W - 900, 0, 900, H); }
  ctx.restore(); return { red, blue };
}
// field layer setup per shot
function fieldShot(T, o = {}) { fieldLight(o); fieldBG(g, T, o); }

// put a layer point p (parallax f) at screen (960 + dx, 540 + dy) at zoom z
function camOn(p, f, z, dx = 0, dy = 0, rot = 0) { const zz = 1 + (z - 1) * f, cx = p.x - dx / zz, cy = p.y - dy / zz; camTo({ x: 960 + (cx - 960) / f, y: 540 + (cy - 540) / f, z, rot }); }
function letterboxAgain() { letterbox(); }

// ---------------------------------------------------------------- the people (shared by s019 / s023 so the geography holds)
// cart chute at x 1250 on the fresh line (y 905), hopper spans x ~1166..1320. Dex stands just in front of its right end, the two friends
// in front of its left end (all nearer than the cart, so drawn over it correctly); Kirito walks nearer still (y 1010).
const DEXP = { x: 1345, y: 925 }, FR1 = { x: 1085, y: 918 }, FR2 = { x: 880, y: 912 }, KWY = 1010, KX23 = 2210;
const DEX_Q = { hx: 0.0, hy: -0.445, lean: 0.04, fFx: -0.08, fBx: 0.09, hFx: -0.16, hFy: -0.47, hBx: 0.05, hBy: -0.42, tilt: 0.02 };   // the near hand resting back on the hopper rim
function dexIdle(t, o = {}) {   // Dex by the hopper: weight on the back hand, a small bounce of self-satisfaction
  const b = Math.sin(t * 2.4) * 0.006, q = Object.assign({}, DEX_Q, { hy: DEX_Q.hy + b, hBy: DEX_Q.hBy + b * 0.3, tilt: 0.02 + Math.sin(t * 1.3) * 0.02 }, o.q || {});
  return fFig('dex13', DEXP.x, DEXP.y, q, { mir: o.mir ?? true, pose: Object.assign({ faceFn: o.face || sfFace('fld_smug'), yaw: 0.45, armFOver: false, armBOver: false }, o.pose || {}) });
}
function friendLaugh(who, P0, t, mir, ph = 0, w = 0.45, face = null) {   // mocap laugh, softened toward standing
  return fMc(who, P0.x, P0.y, 'laugh', mcLoop('laugh', t + ph, 0.5, 9.5), { mir, w, pose: { faceFn: face || sfFace(Math.sin((t + ph) * 5) > -0.7 ? 'fld_laugh' : 'fld_smug'), yaw: 0.2 } });
}

// ---------------------------------------------------------------- s019: wide, pan. Kirito walks past the group, earbuds in; his name; he pulls one out
// keys: 0 walk in (Dex holds court, the friends laugh) | 1.1 Dex turns his head after him | 1.18 "Kirito!" (mouth open, chin up)
//       1.4 Kirito's hand rises to the ear | 1.72 the bud comes out | 2.1 cut (he slows, still walking)
SHOT.c02_s019 = (tl, sh, T) => {
  const u = eio(clamp(tl / 2.1, 0, 1)); camTo({ x: lerp(1250, 1640, u), y: 455, z: 1.0 });   // a touch high: his head passes below theirs
  const slow = 1 - 0.35 * ss(seg(tl, 1.3, 2.1));
  const K = fWalk('kirito13', 1490, KWY, 'walk', tl * (0.92 + 0.08 * slow), { pose: { faceFn: sfFace(tl < 1.3 ? 'fld_blank' : 'fld_alert', { blink: blinkOn(tl, [0.55]) }), yaw: tl < 1.3 ? 0.3 : 0.05 } });
  // the near hand goes up to the ear and comes down with the bud; the head turns a touch toward the call
  const reach = ss(seg(tl, 1.4, 1.62)), down = 0;   /* he holds the bud by his ear as the call comes */
  const hc = rigHead(K.pose), ear = P(hc.x - 0.1, hc.y + 0.035), sh0 = rigShoulder(K.pose, 'handF'), tgt = lerpP(ear, P(sh0.x + 0.1, sh0.y + 0.13), down);
  if (reach > 0) { K.pose.handF = lerpP(K.pose.handF, tgt, reach); K.pose.armFOver = true; }
  K.pose.headTilt = (K.pose.headTilt || 0) - 0.1 * ss(seg(tl, 1.3, 1.6));
  const handW = figWorld(K, realHand(K.pose, 'handF'));
  K.after = earbuds(K, { out: tl >= 1.72 ? 1 : 0, hand: tl >= 1.72 ? handW : null });
  const call = tl >= 1.18 && tl < 1.52, cv = call ? sfViseme([0.6, 0.9, 0.5, 1, 0.8, 0.4, 0.95, 0.9, 0.7, 0.3][Math.min(9, Math.floor((tl - 1.18) * 30))], Math.round(tl * 30)) : null;
  const look = ss(seg(tl, 1.0, 1.15));   // Dex was talking to his friends (facing left); he turns to call after Kirito (facing right)
  const D = dexIdle(tl, { mir: look < 0.5, face: sfFace(call ? 'fld_cruel' : look > 0.5 ? 'fld_cruel' : 'fld_smug', { v: cv || (tl < 0.9 ? sfViseme(Math.max(0, Math.sin(tl * 17)) * 0.6, Math.round(tl * 30)) : null), blink: blinkOn(tl, [0.3]) }),
    q: look > 0.5 ? { tilt: call ? -0.12 : -0.04, lean: 0.02, hFx: -0.04, hFy: -0.44, hBx: 0.1, hBy: -0.5 } : { hFx: -0.02, hFy: -0.45, hBx: 0.08, hBy: -0.47 } });
  D.snap = Math.abs(tl - 1.07) < 0.04;
  const F1 = friendLaugh('friend1', FR1, tl, false, 1.3), F2 = friendLaugh('friend2', FR2, tl, false, 4.1, 0.55);
  if (reg('s019', [['kirito', K], ['dex', D], ['friend1', F1], ['friend2', F2]], { noClash: true })) return;
  fieldShot(T, { cart: false, lineTo: -400 }); drawFigs(g, [F2, F1, D], T); drawFigs(g, [K], T); fieldFG(g, T, {});
  finish(tl, T);
};

// ---------------------------------------------------------------- s020: track with the line cart (the narrator: the field is being lined)
// 0..1.64 the groundskeeper pushes the cart along the lane, a fresh white line behind it; three kids stretch at the start line;
//          Dex and his friends loiter by the fence, watching | 1.64 (s021) insert: down into the hopper; the torn LIME sack
const GK_OFF = 0.3;   // the grip in front of the walker (figure units)
function gkCart(t) {   // groundskeeper + cart: the cart follows his hands
  const F = fWalk('groundskeeper', 300, 905, 'walk_slow', t, { pose: { yaw: 0.25, faceFn: sfFace('fld_blank', { blink: blinkOn(t, [2.9]) }) } });
  const f = 12 / FLD_LANES[1], grip = P(F.x + GK_OFF * F.s, 905 - 0.98 * 230 * f), cartX = grip.x + 0.92 * 230 * f;
  const gl = fLocal(F, grip); F.pose.handF = P(gl.x - 0.02, gl.y + 0.01); F.pose.handB = P(gl.x + 0.02, gl.y - 0.005); F.pose.armBOver = false; F.pose.armFOver = true;
  F.pose.lean = Math.max(F.pose.lean, 0.16); return { F, cartX };
}
SHOT.c02_s020 = (tl, sh, T) => {
  if (tl >= 1.64) return sfHopper(tl - 1.64, T);
  const { F: G, cartX } = gkCart(tl + 2.2);
  camTo({ x: cartX - 120 + tl * 10, y: 610, z: 1.3 });
  // kids stretching at the start line (lateral X 3.43 m), one per lane: a lunge, an arm pulled across, a bounce on the spot
  const sx = d => fldXl(fieldX(FIELD.START_X), 12 / d), R = [];
  { const d = 13.09, D = fdep(d), b = Math.sin(tl * 2) * 0.01; R.push(fFig('passer:3', sx(d) + 600, D.y, { hx: 0.02, hy: -0.33 + b, lean: 0.12, fFx: -0.3, fBx: 0.2, hFx: 0.12, hFy: -0.36, hBx: 0.2, hBy: -0.38, tilt: 0.05 }, { mir: true })); }
  { const d = 15.53, D = fdep(d), a = Math.sin(tl * 1.6) * 0.02; R.push(fFig('passer:7', sx(d) + 90, D.y, { lean: -0.12 + a, hx: 0.02, fFx: -0.1, fBx: 0.1, hFx: 0.02 + a, hFy: -0.98, hBx: 0.05 + a, hBy: -0.97, tilt: -0.08 }, { pose: { armFOver: true } })); }   /* arms straight up, palms together, a side bend */
  { const d = 14.31, ph = tl * 2 * Math.PI * 1.5, hop = Math.max(0, Math.sin(ph)) * 0.03; R.push(fFig('passer:11', sx(d) + 330, fdep(d).y, { hy: -0.45 - hop, fFy: -hop, fBy: -hop, hFx: -0.12, hFy: -0.42 - hop, hBx: 0.12, hBy: -0.42 - hop }, { mir: true })); }
  R.forEach(F => { F.blur = 0.9; });
  // Dex and friends by the fence gate, far left, watching the cart go by
  const B = fdep(24), bx = X => fldXl(X, B.f);
  const D = fFig('dex13', bx(-4.0), B.y, { tilt: -0.04, hFx: -0.03, hFy: -0.5, hBx: 0.04, hBy: -0.5 }, { pose: { faceFn: sfFace('fld_smug'), yaw: 0.6 } });
  const F1 = fMc('friend1', bx(-4.6), B.y + 2, 'laugh', mcLoop('laugh', tl + 2, 0.5, 9.5), { w: 0.6 }), F2 = fFig('friend2', bx(-5.2), B.y - 2, {});
  [D, F1, F2].forEach(F => F.blur = 1.8);
  if (reg('s020', [['groundskeeper', G]])) return;
  fieldShot(T, { lineTo: cartX, cart: { x: cartX } });
  drawFigs(g, [F2, F1, D, ...R], T); drawFigs(g, [G], T); fieldFG(g, T, {});
  finish(tl, T);
};
// s021 (inside s020): looking down into the hopper; a slow push and drift toward the torn sack with its LIME print
/* hopper insert background. The set stands a tall sack (reads as a log) at the hopper's right edge, in front of it: frame the
   insert so that sack stays out of shot (camera further right), and lay the same flat LIME sack as in the wide on the ground
   in front-right of the cart (it lies nearer than the cart there too). */
function hopperBG(T, sack) {
  fieldBG(g, T, { hopper: true });
  { g.save(); g.setTransform(1, 0, 0, 1, CAM.sx || 0, CAM.sy || 0); const gg = g.createRadialGradient(1180, 640, 10, 1180, 640, 150); gg.addColorStop(0, 'rgba(241,238,229,1)'); gg.addColorStop(0.75, 'rgba(241,238,229,.95)'); gg.addColorStop(1, 'rgba(241,238,229,0)');
    g.translate(1180, 640); g.scale(1, 0.42); g.translate(-1180, -640); g.fillStyle = gg; g.fillRect(1020, 280, 320, 720); g.restore();
    g.save(); g.setTransform(1, 0, 0, 1, CAM.sx || 0, CAM.sy || 0); const r = rng(77); for (let k = 0; k < 160; k++) { const x = 1060 + r() * 240, y = 600 + r() * 80; g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.75)' : 'rgba(120,120,145,.2)'; g.fillRect(x, y, 1 + r() * 1.6, 0.8 + r()); } g.restore(); }
  /* the set's warm sun wash is a rect in hopper space: with the camera pushed right (sx > 0) it leaves a hard-edged strip on the left; fill it */
  { const sx = CAM.sx || 0, sy = CAM.sy || 0; if (sx > 0 || sy < 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'lighter'; const gg = g.createRadialGradient(200 + sx, sy, 50, 200 + sx, sy, 1400);
    gg.addColorStop(0, 'rgba(255,200,130,0.22)'); gg.addColorStop(1, 'rgba(255,200,130,0)'); g.fillStyle = gg; g.beginPath(); if (sx > 0) g.rect(0, 0, sx, H); if (sy < 0) g.rect(sx, H + sy, W, -sy); g.fill(); g.restore(); } }
  if (sack) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); fieldSack(g, sack.x, sack.y, sack.s, { noCam: true }); g.restore(); }
}
function sfHopper(lt, T) {
  const u = eio(clamp(lt / 2.5, 0, 1)); camTo({}); CAM.sx = lerp(340, 300, u) + Math.sin(lt * 0.9) * 4; CAM.sy = lerp(-300, -330, u) + Math.cos(lt * 0.7) * 3;   /* tilted down: the powder, the hopper's near wall and the grass in front of it */
  fieldLight({}); hopperBG(T);
  fieldFG(g, T, { hopper: true }); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); fieldSack(g, 1560 + (CAM.sx - 300) * 0.4, 1000, 2.6, { noCam: true }); g.restore();
  zoomCanvas(1.0 + 0.1 * u, 1300, 600);
  // motes of lime lifting off the surface in the sun
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(31);
  for (let i = 0; i < 30; i++) { const x = 300 + r() * 1100 + Math.sin(lt * 0.6 + i) * 25, y = 900 - ((lt * (14 + r() * 30) + r() * 600) % 650), a = 0.25 + 0.3 * r(), rr = 2 + r() * 3;
    const gg = g.createRadialGradient(x, y, 0, x, y, rr * 3); gg.addColorStop(0, `rgba(255,240,210,${a})`); gg.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gg; g.fillRect(x - rr * 3, y - rr * 3, rr * 6, rr * 6); }
  g.restore(); finish(lt, T);
}
function zoomCanvas(z, ax, ay) { if (z <= 1.0005) return; tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.drawImage(g.canvas, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.imageSmoothingQuality = 'high'; g.translate(ax, ay); g.scale(z, z); g.translate(-ax, -ay); g.drawImage(tmpC, 0, 0); g.restore(); }

// ---------------------------------------------------------------- s022: ECU, Dex's hand sinks into the powder and closes on a fistful
// 0 hand enters from top left | 0.05-0.29 sinks to the knuckles (crunch, puff) | 0.32-0.48 fingers curl | 0.5-0.7 lifts a fistful, powder spilling
/* Dex's scooping hand seen from above: hoodie sleeve + red cuff, the back of a cupped hand, four fingers side by side
   (the thumb is under the palm, out of sight); curl 0..1 shortens the fingers into a closed fist */
function scoopHand(c, wr, ang, s, curl) {
  c.save(); c.translate(wr.x, wr.y); c.rotate(ang); c.lineJoin = 'round'; c.lineCap = 'round'; const ink = '#120f18';
  c.beginPath(); c.roundRect(-3.4 * s, -0.27 * s, 3.3 * s, 0.54 * s, 0.22 * s); const sg = c.createLinearGradient(0, -0.27 * s, 0, 0.27 * s); sg.addColorStop(0, '#4a4558'); sg.addColorStop(0.5, '#2a2733'); sg.addColorStop(1, '#16141c');
  c.fillStyle = sg; c.fill(); c.lineWidth = 0.035 * s; c.strokeStyle = ink; c.stroke();
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 0.012 * s; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(-0.7 * k * s, -0.24 * s); c.quadraticCurveTo(-0.7 * k * s + 0.12 * s, 0, -0.7 * k * s, 0.24 * s); c.stroke(); }
  const fl = (0.4 - 0.22 * curl) * s, fw = 0.125 * s;
  for (let k = 0; k < 4; k++) { const y = (-0.19 + k * 0.125) * s, L = fl * (k === 1 || k === 2 ? 1 : 0.86), x0 = 0.5 * s;
    c.beginPath(); c.moveTo(x0 - 0.05 * s, y); c.lineTo(x0 + L, y + 0.02 * s * curl); c.lineWidth = fw + 0.035 * s; c.strokeStyle = ink; c.stroke();
    c.lineWidth = fw; c.strokeStyle = k % 2 ? '#2a2731' : '#2e2b36'; c.stroke();
    c.beginPath(); c.arc(x0 + L, y + 0.02 * s * curl, fw * 0.32, -1.6, -0.3); c.lineWidth = 0.014 * s; c.strokeStyle = 'rgba(255,214,170,.45)'; c.stroke(); }
  c.beginPath(); c.ellipse(0.26 * s, 0, 0.3 * s, 0.27 * s, 0, 0, 7); c.fillStyle = '#2a2731'; c.fill(); c.lineWidth = 0.035 * s; c.strokeStyle = ink; c.stroke();
  for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(0.5 * s, (-0.19 + k * 0.125) * s, 0.04 * s, -1.2, 1.2); c.lineWidth = 0.012 * s; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke(); }
  c.beginPath(); c.ellipse(0.2 * s, -0.12 * s, 0.14 * s, 0.05 * s, -0.2, 0, 7); c.fillStyle = 'rgba(255,220,180,.12)'; c.fill();
  c.beginPath(); c.roundRect(-0.24 * s, -0.29 * s, 0.26 * s, 0.58 * s, 0.08 * s); c.fillStyle = '#d8283a'; c.fill(); c.lineWidth = 0.03 * s; c.strokeStyle = ink; c.stroke();
  c.strokeStyle = '#8e1420'; c.lineWidth = 0.014 * s; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-0.2 * s + k * 0.06 * s, -0.27 * s); c.lineTo(-0.2 * s + k * 0.06 * s, 0.27 * s); c.stroke(); }
  c.restore();
}
const DEX_SLEEVE = ['#3e3a4a', '#2a2733', '#16141c', '#d8283a', '#8e1420', 'rgba(0,0,0,.3)', 'rgba(255,255,255,.07)', 'rgba(60,0,10,.6)'];
SHOT.c02_s022 = (tl, sh, T) => {
  if (reg('s022', [])) return;
  camTo({}); CAM.sx = 60; CAM.sy = -20;
  fieldLight({}); hopperBG(T);
  /* a heaped mound of powder under the hand (fresh from the sack), drawn into the background so the burial re-uses it */
  const mound = x => 80 * Math.exp(-(((x - 935) / 135) ** 2)), msurf = x => 640 + (x - 900) * 0.03;
  { g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
    const mp = () => { g.beginPath(); g.moveTo(640, msurf(640) + 4); for (let x = 640; x <= 1230; x += 10) g.lineTo(x, msurf(x) - mound(x)); g.lineTo(1230, msurf(1230) + 8); g.quadraticCurveTo(935, msurf(935) + 26, 640, msurf(640) + 4); };
    g.beginPath(); g.ellipse(1040, msurf(1040) + 4, 190, 18, -0.05, 0, 7); g.fillStyle = 'rgba(120,122,160,.22)'; g.fill();
    mp(); const mg = g.createLinearGradient(0, msurf(935) - 80, 0, msurf(935) + 20); mg.addColorStop(0, '#fffdf7'); mg.addColorStop(1, '#dcdce6'); g.fillStyle = mg; g.fill();
    g.save(); mp(); g.clip(); const sh2 = g.createLinearGradient(880, 0, 1150, 0); sh2.addColorStop(0, 'rgba(120,124,160,0)'); sh2.addColorStop(1, 'rgba(120,124,160,.5)'); g.fillStyle = sh2; g.fillRect(880, 400, 420, 400); g.restore();
    g.beginPath(); for (let x = 650; x <= 1000; x += 10) { const y = msurf(x) - mound(x); x === 650 ? g.moveTo(x, y) : g.lineTo(x, y); } wl(g, 3, 'rgba(255,232,190,.9)'); g.stroke(); g.restore(); }
  const bgc = FLDX.bg || (FLDX.bg = fldCan(W, H)); bgc[1].setTransform(1, 0, 0, 1, 0, 0); bgc[1].clearRect(0, 0, W, H); bgc[1].drawImage(g.canvas, 0, 0);
  const sink = EASE.out(clamp((tl - 0.06) / 0.26, 0, 1)), curl = ss(seg(tl, 0.34, 0.48)), lift = ss(seg(tl, 0.5, 0.7));
  const s = 230, ang = 1.05 - 0.12 * curl, ca = Math.cos(ang), sa = Math.sin(ang), kn = P(900 + 40 * sink, 622 - 70 * lift);   // knuckles at the surface at full sink
  const depth = lerp(0.65, -0.1, sink) + 0.5 * lift, wr = P(kn.x - ca * (0.45 + depth) * s, kn.y - sa * (0.45 + depth) * s);
  const surf = x => 640 + (x - 900) * 0.03;   // the powder surface line near the hand
  // the back half of the crater rim (behind the wrist)
  const cx = kn.x + 10, cy = surf(kn.x) - mound(kn.x) - 4, hole = sink;
  /* the pit the fist leaves once it lifts out */
  if (lift > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(140,142,172,${0.35 * lift})`; g.beginPath(); g.ellipse(cx - 6, cy + 6, 50, 13, -0.05, 0, 7); g.fill(); g.restore(); }
  // the hand on its own layer: shaded (backlit, the hand in its own shadow), then buried below the surface
  const [hcv, hx] = FLDX.hand || (FLDX.hand = fldCan(W, H)); hx.setTransform(1, 0, 0, 1, 0, 0); hx.clearRect(0, 0, W, H);
  scoopHand(hx, wr, ang, s, curl);
  hx.save(); hx.globalCompositeOperation = 'source-atop'; const sg = hx.createLinearGradient(wr.x - 300, wr.y - 300, kn.x, kn.y); sg.addColorStop(0, 'rgba(20,24,60,.35)'); sg.addColorStop(1, 'rgba(20,24,60,.05)'); hx.fillStyle = sg; hx.fillRect(0, 0, W, H);
  hx.lineWidth = 6; hx.strokeStyle = 'rgba(255,214,160,.0)'; hx.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(hcv, 0, 0);
  if (sink > 0.02) { g.save(); g.beginPath(); g.moveTo(0, surf(0)); for (let x = 0; x <= W; x += 40) { const bump = -mound(x) - 12 * hole * Math.exp(-(((x - cx) / 140) ** 2)); g.lineTo(x, surf(x) + bump + 6); } g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.clip(); g.drawImage(bgc[0], 0, 0); g.restore();
    // a collar of displaced powder heaped up around the wrist (it slumps back as the fist lifts out); loose grains around
    const lp = hole * (1 - 0.8 * lift); g.save(); const rim = g.createLinearGradient(0, cy - 30, 0, cy + 14); rim.addColorStop(0, '#fffdf6'); rim.addColorStop(1, '#dedee8'); g.fillStyle = rim;
    g.beginPath(); g.moveTo(cx - 95 * lp, cy + 8); g.quadraticCurveTo(cx - 55 * lp, cy - 30 * lp - 8 * curl, cx - 8, cy - 22 * lp); g.quadraticCurveTo(cx + 45 * lp, cy - 32 * lp - 8 * curl, cx + 100 * lp, cy + 10); g.quadraticCurveTo(cx, cy + 16, cx - 95 * lp, cy + 8); g.fill();
    wl(g, 3, 'rgba(255,236,200,.9)'); g.beginPath(); g.moveTo(cx - 90 * lp, cy + 6); g.quadraticCurveTo(cx - 55 * lp, cy - 28 * lp - 8 * curl, cx - 10, cy - 21 * lp); g.stroke();
    g.fillStyle = 'rgba(150,152,180,.25)'; g.beginPath(); g.ellipse(cx + 40 * lp, cy + 6, 60 * lp, 10, 0, -0.3, Math.PI * 0.7); g.fill();
    const r = rng(19); for (let i = 0; i < 90; i++) { const a = r() * Math.PI, d = (60 + r() * 140) * hole; g.fillStyle = r() < 0.6 ? 'rgba(255,255,252,.85)' : 'rgba(150,150,175,.35)'; g.fillRect(cx + Math.cos(a) * d * (r() < 0.5 ? -1 : 1), cy + 8 - Math.sin(a) * d * 0.12, 1.5 + r() * 2.5, 1.2 + r() * 1.8); }
    g.restore(); }
  // the crunch: a puff kicked up at the entry; powder trickling off the fist as it lifts
  const pa = tl - 0.22; if (pa > 0) { g.save(); const r = rng(44);
    for (let i = 0; i < 40; i++) { const a = -Math.PI * (0.1 + r() * 0.8), v = 200 + r() * 420, d = v * pa * (1 - pa * 0.8), x = cx + Math.cos(a) * d, y = cy - 6 + Math.sin(a) * d * 0.6 + 380 * pa * pa, rr = 3 + r() * 5 + pa * 40 * r();
      const al = 0.5 * Math.max(0, 1 - pa / 0.6); const gg = g.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, `rgba(255,252,244,${al})`); gg.addColorStop(1, 'rgba(255,252,244,0)'); g.fillStyle = gg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    g.restore(); }
  if (lift > 0) { g.save(); const r = rng(8); for (let i = 0; i < 30; i++) { const x = kn.x - 20 + r() * 90, y0 = kn.y + 20, y = y0 + ((tl * 500 + r() * 200) % 120); g.fillStyle = 'rgba(250,248,240,.85)'; g.fillRect(x, y, 2 + r() * 2, 3 + r() * 5); } g.restore(); }
  fieldFG(g, T, { hopper: true });
  zoomCanvas(1.38 + tl * 0.1, kn.x, kn.y);
  finish(tl, T);
};

// ---------------------------------------------------------------- s023a: medium, backlit. "Kirito!" He turns, one earbud dangling
// 0 still facing his way (+x), listening | 0.05-0.2 head and shoulders swing round toward the camera | 0.2 (snap) the turn passes the front,
// the figure flips | 0.2-0.42 completes the turn to face Dex (-x) | hold: eyes wide, the bud still swinging on its cable
function kirTurn(tl) { const a = ss(seg(tl, 0.05, 0.2)), b = ss(seg(tl, 0.2, 0.42)); return tl < 0.2 ? { yaw: lerp(0.3, 0.0, a), mir: false } : { yaw: lerp(0.0, 0.4, b), mir: true }; }
SHOT.c02_s023a = (tl, sh, T) => {
  const tr = kirTurn(tl), mid = tl > 0.12 && tl < 0.3;
  const q = { hx: 0, hy: -0.455 + (mid ? 0.006 : 0), lean: 0.03, fFx: -0.09, fBx: 0.07, hFx: -0.13, hFy: -0.44, hBx: 0.06, hBy: -0.43, tilt: tl > 0.3 ? -0.05 : 0.0 };
  const K = fFig('kirito13', KX23, KWY, q, { mir: tr.mir, pose: { yaw: tr.yaw, faceFn: sfFace(tl < 0.1 ? 'fld_blank' : 'fld_alert', { blink: tl > 0.5 && tl < 0.56 }) } });
  K.snap = Math.abs(tl - 0.2) < 0.02;
  const sw = tl < 0.2 ? -0.35 * ss(seg(tl, 0.05, 0.2)) : 0.55 * Math.exp(-(tl - 0.2) * 3) * Math.cos((tl - 0.2) * 11);   // the bud lags the turn, then swings and settles
  K.after = earbuds(K, { out: 1, sw });
  const hc = figWorld(K, rigHead(K.pose)); camOn(hc, K.par, 2.2, -40 + (tr.mir ? 0 : 0), -110); CAM.x += tl * 3;
  if (reg('s023a', [['kirito', K]])) return;
  fieldShot(T, {}); drawFigs(g, [K], T); fieldFG(g, T, {});
  finish(tl, T);
};

// ---------------------------------------------------------------- s023b: Dex throws (slow motion, from slightly above). A friend laughs.
// slow motion of an underarm fling with the near arm: 0 cocked (fist low behind the hip) | 0.16-0.3 the arm sweeps through (x3 slow) |
// 0.3 release: the hand opens, the cloud leaves gold-lit toward Kirito (right) | 0.3-0.6 follow-through hold, the cloud spreads
const DEX_THROW = [
  [0.0, { hx: -0.04, hy: -0.4, lean: -0.05, fFx: -0.13, fBx: 0.11, hFx: -0.24, hFy: -0.4, hBx: 0.2, hBy: -0.58, tilt: -0.05 }],
  [0.14, { hx: -0.05, hy: -0.4, lean: -0.08, fFx: -0.13, fBx: 0.11, hFx: -0.27, hFy: -0.38, hBx: 0.22, hBy: -0.6, tilt: -0.06 }],
  [0.3, { hx: 0.03, hy: -0.4, lean: 0.16, fFx: -0.13, fBx: 0.11, hFx: 0.3, hFy: -0.7, hBx: -0.06, hBy: -0.45, tilt: 0.06 }, 'in'],
  [0.6, { hx: 0.04, hy: -0.4, lean: 0.2, fFx: -0.13, fBx: 0.11, hFx: 0.32, hFy: -0.74, hBx: -0.08, hBy: -0.45, tilt: 0.08 }, 'out'],
];
const dexThrowFig = (tl, face) => { const q = keyed(tl, DEX_THROW); return fFig('dex13', DEXP.x, DEXP.y, q, { pose: { yaw: 0.5, faceFn: face, armFOver: q.hFx > -0.12, armBOver: false } }); };
SHOT.c02_s023b = (tl, sh, T) => {
  const rel = 0.3, open = tl >= rel;
  const D = dexThrowFig(tl, sfFace('fld_cruel', { mouth: tl < rel ? 'zigzag' : 'smirkBig' }));
  const F2 = friendLaugh('friend1', { x: FR1.x + 60, y: FR1.y - 6 }, 3.2 + tl * 0.4, false, 0, 0.6, sfFace('fld_laugh'));
  const F3 = friendLaugh('friend2', { x: 1050, y: 900 }, 5.1 + tl * 0.4, false, 2.1, 0.55, sfFace('fld_laugh'));
  const nk = figWorld(D, rigNeck(D.pose)); camOn(nk, D.par, 1.85, -330, -40); CAM.x += tl * 6;
  if (reg('s023b', [['dex', D], ['friend1', F2], ['friend2', F3]], { noClash: true })) return;
  fieldShot(T, { dof: 6 }); drawFigs(g, [F3, F2, D], T);
  const handAt = u => W2S(figWorld(D, realHand(toPose(keyed(u, DEX_THROW), {}), 'handF')), D.par), hw = handAt(tl);
  if (!open) { g.setTransform(1, 0, 0, 1, 0, 0); const r = rng(3); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(250,248,240,${0.6 + r() * 0.4})`; g.beginPath(); g.arc(hw.x + (r() - 0.5) * 34, hw.y - 14 + (r() - 0.6) * 22, 4 + r() * 6, 0, 7); g.fill(); }
    if (tl > 0.16) swoosh(g, arcPts(handAt, 0.16, tl), 0, '255,250,236', 0.2); }
  else { swoosh(g, arcPts(handAt, 0.16, rel), tl - rel, '255,250,236', 0.28);
    powderCloud(g, handAt(rel), -0.12, (tl - rel) * 1.1 + 0.04, { sc: 2.0, v: 2800, spread: 0.4, alpha: 0.75 });
    powderCloud(g, handAt(Math.min(tl, rel + 0.1)), -0.15, (tl - rel) * 0.8 + 0.02, { sc: 1.0, v: 600, spread: 0.6, alpha: 0.8, n: 40, grains: 20 }); }
  fieldFG(g, T, {}); finish(tl, T);
};

// ---------------------------------------------------------------- s023c: close on Kirito, handheld: the cloud hits; flash; the scream (cut by the hard cut)
// 0 he sees it coming (eyes wide, "o") | 0.1 contact: white flash frame, head snaps back, eyes squeeze | 0.18 hands fly up, mouth opens into the
// scream | 0.3-0.6 the cloud swallows the face, the sun, the frame (the lead's hard cut to black follows)
SHOT.c02_s023c = (tl, sh, T) => {
  const hit = 0.1, k = tl - hit, fl = ss(seg(tl, hit, hit + 0.12));
  const q = keyed(tl, [[0, { hx: 0, hy: -0.45, lean: 0.03, fFx: -0.09, fBx: 0.07, hFx: -0.03, hFy: -0.47, hBx: 0.06, hBy: -0.43, tilt: -0.02 }],
    [hit, { hx: 0, hy: -0.45, lean: 0.0, fFx: -0.09, fBx: 0.07, hFx: -0.03, hFy: -0.47, hBx: 0.06, hBy: -0.43, tilt: -0.05 }],
    [hit + 0.067, { hx: -0.03, hy: -0.415, lean: -0.2, fFx: -0.09, fBx: 0.07, hFx: 0.0, hFy: -0.6, hBx: 0.1, hBy: -0.6, tilt: -0.3 }, 'snap'],
    [0.6, { hx: -0.04, hy: -0.41, lean: -0.08, fFx: -0.09, fBx: 0.07, hFx: 0.1, hFy: -0.8, hBx: 0.15, hBy: -0.79, tilt: 0.12 }, 'out']]);
  const face = tl < hit ? sfFace('fld_alert', { mouth: 'o' }) : sfPain(ss(seg(tl, hit + 0.08, hit + 0.2)));
  const K = fFig('kirito13', KX23, KWY, q, { mir: true, pose: { yaw: 0.35, faceFn: face, armFOver: tl > hit + 0.12, armBOver: tl > hit + 0.12 } });
  K.after = chainAfter(earbuds(K, { out: 1, sw: Math.sin(tl * 14) * 0.6 }), tl > hit ? powderOn(K, ss(seg(tl, hit, hit + 0.2)), 9) : null);
  if (tl > hit) K.hit = true;
  const hc = figWorld(K, rigHead(K.pose)); camOn(figWorld(K, rigHead(toPose(q, {}))), K.par, 2.9, 170, 40); handheld(tl, tl > hit ? 10 : 2.5, 7);
  if (reg('s023c', [['kirito', K]])) return;
  fieldShot(T, { dof: 10 }); drawFigs(g, [K], T);
  // the cloud: rolls in from the left, swallows the face, the sun, then the frame
  const hs = W2S(hc, K.par), src = P(-260, hs.y + 40);
  powderCloud(g, src, 0.02, 0.12 + tl * 0.9, { sc: 2.6, v: 2800, spread: 0.42, alpha: 0.22 + 0.5 * ss(seg(tl, hit, 0.45)), life: 4, grains: 70 });
  /* the clump bursting on his face: a tight puff at the eyes, the face stays readable until ~0.35 */
  if (tl > hit - 0.034) powderCloud(g, P(hs.x - 170, hs.y + 20), -0.1, Math.max(0, k) * 0.7 + 0.03, { sc: 1.1, v: 1400, spread: 1.1, alpha: 0.7, life: 3, grains: 40 });
  if (tl > hit) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); const a = Math.min(0.95, 0.08 + 0.3 * ss(seg(tl, hit, 0.32)) + 0.6 * ss(seg(tl, 0.33, 0.56))), gg = g.createRadialGradient(hs.x - 200, hs.y, 50, hs.x, hs.y, 1500);
    gg.addColorStop(0, `rgba(252,250,244,${a})`); gg.addColorStop(1, `rgba(238,238,242,${a * 0.8})`); g.fillStyle = gg; g.fillRect(0, 0, W, H); g.restore(); }
  grade(g, T); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,196,140,.22)'; g.fillRect(0, 0, W, H); g.restore();
  if (tl >= hit && tl < hit + 0.067) flashWhite(g, 0.9);   // impact frame on the contact (2 frames)
  letterbox();
};

// ---------------------------------------------------------------- s028: Kirito on his knees in the lane line, both hands over both eyes; the friends run off
// "Yours took the whole front of both." The light has gone grey; white dust still hangs; he rocks and shakes; the two friends sprint off far behind.
/* open palm pressed flat over the eyes: palm + four fingers pointing along the forearm */
function palmFx(ctx, fc, fu, o, back) { const a = Math.atan2(fu.y, fu.x); ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(a);
  ctx.fillStyle = back ? '#1f1c25' : '#2a2731'; ctx.strokeStyle = C.skinLine; ctx.lineWidth = 0.004; ctx.lineJoin = 'round';
  for (let k = 0; k < 4; k++) { const yy = -0.017 + k * 0.0115, L = 0.05 - Math.abs(k - 1.3) * 0.006; ctx.beginPath(); ctx.ellipse(0.012 + L / 2, yy, L / 2, 0.0068, 0.04 * (k - 1.5), 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(-0.004, 0, 0.03, 0.027, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0.0, -0.026, 0.017, 0.007, -0.6, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(244,242,234,.55)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(0.01 + k * 0.008, -0.01 + (k % 3) * 0.009, 0.004, 0, 7); ctx.fill(); }
  ctx.restore(); }
/* the CMU 'run' take reads as a stroll on a kid: lean into it, pump bent arms against the legs, a flight phase between steps */
function runFix(p) { const d = clamp((p.footB.x - p.footF.x) / 0.45, -1, 1), fly = 0.035 * (1 - Math.abs(d)); p.lean = (p.lean || 0) + 0.26;
  const nk = P(p.hip.x + p.lean * 0.29, p.hip.y - 0.29); p.handF = P(nk.x + 0.03 + 0.15 * d, nk.y + 0.17 - 0.05 * Math.max(0, d)); p.handB = P(nk.x + 0.03 - 0.15 * d, nk.y + 0.17 - 0.05 * Math.max(0, -d));
  p.hip = P(p.hip.x, p.hip.y - fly); p.footF = P(p.footF.x, p.footF.y - fly); p.footB = P(p.footB.x, p.footB.y - fly); p.headTilt = (p.headTilt || 0) + 0.1; }
SHOT.c02_s028 = (tl, sh, T) => {
  /* folded over on his heels: hips back over the heels, knees forward on the ground, feet flat behind (shoes upside down, soles up),
     torso bent forward, head bowed toward the knees, both palms pressed to the eyes; a slow rock plus sob shudders */
  const dusk = 0.45, rock = Math.sin(tl * 2.4) * 0.05, sob = Math.max(0, Math.sin(tl * 7.5)) ** 4 * (tl > 0.6 ? 1 : 0.6), shk = Math.sin(tl * 41) * 0.004 * sob;
  const q = { hx: -0.01, hy: -0.115 - 0.006 * sob, lean: 0.5 + rock + 0.04 * sob, fFx: -0.025, fBx: 0.02, fFy: 0.152, fBy: 0.152, angF: -3.1, angB: -3.1, hFx: 0, hFy: -0.3, hBx: 0, hBy: -0.3, tilt: 0.9 + rock * 1.5 + 0.08 * sob };
  const K = fFig('kirito13', 1520, 905, q, { mir: true, pose: { yaw: 1.1, faceFn: sfPain(0), armFOver: true, armBOver: true, handFx: palmFx } });
  const hc = rigHead(K.pose), fd = P(Math.cos(q.tilt * 0.8), Math.sin(q.tilt * 0.8));
  K.pose.handF = P(hc.x + fd.x * 0.045 + shk, hc.y + fd.y * 0.045 + 0.01); K.pose.handB = P(hc.x + fd.x * 0.075 + shk, hc.y + fd.y * 0.075 - 0.02);
  K.after = chainAfter(earbuds(K, { out: 1, sw: 0.05 + Math.sin(tl * 2.2) * 0.04 }), powderOn(K, 1, 9));
  K.hit = true; K.noBalance = true;
  // the friends: running, far, out past the bleachers (+x), getting away
  const rd = 16, RD = fdep(rd);
  const R1 = fWalk('friend1', 1640, RD.y, 'run', tl + 0.3, { fix: runFix, pose: { faceFn: sfFace('fld_alert'), yaw: 0.3 } }), R2 = fWalk('friend2', 1500, RD.y + 6, 'run', tl, { fix: runFix, pose: { faceFn: sfFace('fld_alert'), yaw: 0.3 } });
  [R1, R2].forEach(F => F.blur = 2.2);
  camOn(figWorld(K, P(0, -0.45)), K.par, 1.7, -120, 40); CAM.x += tl * 3;
  if (reg('s028', [['kirito', K], ['friend1', R1], ['friend2', R2]], { noClash: true })) return;
  fieldShot(T, { dusk, dust: 0.6, sack: { x: 1730 } });
  // spilled lime splashed over the grass and the line around him
  g.save(); camSet(g, 1); const r = rng(28); g.fillStyle = 'rgba(244,242,234,.5)'; g.beginPath(); g.ellipse(1470, 910, 160, 15, 0, 0, 7); g.fill();
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(246,244,236,${0.3 + r() * 0.6})`; g.beginPath(); g.ellipse(1340 + r() * 300, 898 + r() * 24, 2 + r() * 6, 1 + r() * 2, 0, 0, 7); g.fill(); } g.restore();
  drawFigs(g, [R2, R1], T); drawFigs(g, [K], T);
  // dust still hanging in the air, settling
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const r2 = rng(5); for (let i = 0; i < 40; i++) { const x = r2() * W + Math.sin(tl * 0.4 + i) * 30, y = 200 + r2() * 700 + tl * 6, rr = 20 + r2() * 70;
    const gg = g.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, `rgba(235,235,240,${0.05 + r2() * 0.06})`); gg.addColorStop(1, 'rgba(235,235,240,0)'); g.fillStyle = gg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.restore();
  fieldFG(g, T, { dusk }); finish(tl, T);
};

// ---------------------------------------------------------------- s029: Dex explains to a teacher; his father walks up behind on the phone
// "It was a joke." (0-1.32): an open palm toward the teacher on "joke" | 1.34-1.5 a flick of a smirk while she looks down |
// "I didn't think it would do anything." (1.52-3.52): both palms up in a shrug, head tilted, brows high | 2.9 hands drop. Body sway from mocap.
const DEX_EXPLAIN = [
  [0.0, { hx: 0, hy: -0.462, lean: 0.03, fFx: -0.08, fBx: 0.08, hFx: -0.06, hFy: -0.44, hBx: 0.04, hBy: -0.44, tilt: 0.0 }],
  [0.35, { hx: 0, hy: -0.462, lean: 0.05, fFx: -0.08, fBx: 0.08, hFx: -0.06, hFy: -0.44, hBx: 0.2, hBy: -0.6, tilt: 0.04 }],
  [1.2, { hx: 0, hy: -0.462, lean: 0.05, fFx: -0.08, fBx: 0.08, hFx: -0.06, hFy: -0.44, hBx: 0.22, hBy: -0.62, tilt: 0.05 }],
  [1.55, { hx: 0, hy: -0.462, lean: 0.03, fFx: -0.08, fBx: 0.08, hFx: -0.06, hFy: -0.45, hBx: 0.1, hBy: -0.5, tilt: 0.0 }],
  [1.9, { hx: 0, hy: -0.455, lean: 0.0, fFx: -0.08, fBx: 0.08, hFx: -0.17, hFy: -0.64, hBx: 0.2, hBy: -0.66, tilt: -0.1 }, 'back'],
  [2.75, { hx: 0, hy: -0.455, lean: 0.0, fFx: -0.08, fBx: 0.08, hFx: -0.16, hFy: -0.63, hBx: 0.2, hBy: -0.65, tilt: -0.08 }],
  [3.2, { hx: 0, hy: -0.462, lean: 0.03, fFx: -0.08, fBx: 0.08, hFx: -0.06, hFy: -0.44, hBx: 0.05, hBy: -0.44, tilt: 0.0 }],
];
/* the camel coat's flared hem over dark stick legs read as a skirt: suit trousers in a mid grey-brown */
function fatherTrousers(F) { F.pal = Object.assign({}, F.pal, { jean: '#5a5258', jeanSh: '#3a3438' }); }
SHOT.c02_s029 = (tl, sh, T) => {
  const dusk = 0.72, f = Math.round(tl * 30), lip = (LIPS.c02_s029?.dex || [])[f] || 0, gap = tl > 1.34 && tl < 1.5;
  const D = fMc('dex13', 930, 915, 'explain', 1.2 + tl, { w: 0.8, q: keyed(tl, DEX_EXPLAIN), pose: { yaw: 0.4, armFOver: false, armBOver: tl > 1.7 && tl < 3.0, faceFn: sfFace('fld_sheepish', { v: sfVisSmall(lip), blink: blinkOn(tl, [0.9, 3.25]) }) } });
  const nod = Math.sin((tl - 2.0) * 7) * 0.04 * ss(seg(tl, 2.0, 2.3)) * (1 - ss(seg(tl, 3.0, 3.4)));
  const Te = fFig('teacher', 1235, 918, { hx: 0, hy: -0.448, lean: 0.1, fFx: -0.07, fBx: 0.09, hFx: 0.02, hFy: -0.5, hBx: 0.1, hBy: -0.55, tilt: 0.3 + nod }, { mir: true, pose: { yaw: 0.5, faceFn: sfFace('fld_concern', { blink: blinkOn(tl, [1.4]) }) } });
  // the father: walks in from the left behind, slows, stops behind his son with the phone at his ear
  const arrive = 2.5, wt = Math.min(tl, arrive), Fa = fWalk('dex_father', 500, 858, 'walk_slow', wt, { w: 0.6, speed: 0.4, q: { hy: -0.47, lean: 0.03, fFx: -0.06, fBx: 0.06, hFx: 0, hFy: -0.45, hBx: 0.05, hBy: -0.45 }, phone: 'F', pose: { yaw: 0.25, faceFn: sfFace('fld_blank', { v: sfViseme(Math.max(0, Math.sin(tl * 13)) * 0.6, f) }) } });
  const stopK = ss(seg(tl, arrive - 0.3, arrive + 0.2));
  if (stopK > 0) Fa.pose = Object.assign(Fa.pose, mixPose(Fa.pose, toPose({ hx: 0, hy: -0.462, lean: 0.02, fFx: -0.08, fBx: 0.08, hFx: 0, hFy: 0, hBx: 0.05, hBy: -0.44, tilt: 0.0 }, {}), stopK));
  { const p = Fa.pose, hc = rigHead(p); p.handF = P(hc.x - 0.03, hc.y + 0.06); p.armFOver = true; }
  Fa.blur = 1.6; fatherTrousers(Fa);
  camTo({ x: 1040, y: 650, z: 1.55 + tl * 0.015 });
  if (reg('s029', [['dex', D], ['teacher', Te], ['dex_father', Fa]], { noClash: true })) return;
  fieldShot(T, { dusk, dust: 0.2, floods: 1 });
  ambRim(T, () => { drawFigs(g, [Fa], T); drawFigs(g, [D, Te], T); });
  fieldFG(g, T, { dusk }); finish(tl, T);
};

// ---------------------------------------------------------------- s030: "Everyone believes him." Over Dex's shoulder: the teacher and the two friends nod together
// 0.15-0.57 first nod (all three, the friends a beat apart) | 0.62-1.0 second nod | 1.05 Dex's mouth corner hooks up (only we see it)
SHOT.c02_s030 = (tl, sh, T) => {
  const dusk = 0.78, nodK = 0.17 * (ss(seg(tl, 0.2, 0.42)) - ss(seg(tl, 0.55, 0.85))), nod = () => nodK;
  const smirk = tl > 1.05;
  const D = fFig('dex13', 760, 1000, { hx: 0, hy: -0.462, lean: 0.04, fFx: -0.08, fBx: 0.08, hFx: -0.08, hFy: -0.42, hBx: 0.03, hBy: -0.43, tilt: 0.06 }, { pose: { yaw: 0.55, faceFn: sfFace(smirk ? 'fld_smug' : 'fld_innocent', { blink: blinkOn(tl, [0.5]) }) } });
  D.blur = 2.2;
  const Te = fFig('teacher', 1180, 915, { lean: 0.1, hFx: 0.02, hFy: -0.5, hBx: 0.1, hBy: -0.52, tilt: 0.3 + nod(tl) }, { mir: true, pose: { yaw: 0.5, faceFn: sfFace('fld_concern', { blink: blinkOn(tl, [1.25]) }) } });
  const F1 = fFig('friend1', 1395, 890, { lean: 0.04, hFx: -0.04, hFy: -0.44, hBx: 0.06, hBy: -0.45, tilt: 0.04 + nod(tl) }, { mir: true, pose: { yaw: 0.35, faceFn: sfFace('fld_innocent', { blink: blinkOn(tl, [1.2]) }) } });
  const F2 = fFig('friend2', 1545, 880, { lean: 0.05, hFx: -0.06, hFy: -0.43, hBx: 0.06, hBy: -0.44, tilt: 0.04 + nod(tl) }, { mir: true, pose: { yaw: 0.35, faceFn: sfFace('fld_innocent') } });
  const Fa = fFig('dex_father', 905, 850, { lean: 0.02, hFx: 0, hFy: 0, hBx: 0.05, hBy: -0.44 }, { phone: 'F', pose: { yaw: 0.2, faceFn: sfFace('fld_blank') } }); fatherTrousers(Fa);
  { const p = Fa.pose, hc = rigHead(p); p.handF = P(hc.x - 0.03, hc.y + 0.06); p.armFOver = true; } Fa.blur = 1.8;
  camTo({ x: 1150, y: 660, z: 1.45 + tl * 0.04 });
  if (reg('s030', [['dex', D], ['teacher', Te], ['friend1', F1], ['friend2', F2], ['dex_father', Fa]], { noClash: true })) return;
  fieldShot(T, { dusk, dust: 0.15, floods: 1, sack: { x: 1720, y: 965 } });
  ambRim(T, () => { drawFigs(g, [Fa, F2, F1, Te], T); drawFigs(g, [D], T); });
  fieldFG(g, T, { dusk }); finish(tl, T);
};

const SFX_FIELD = {"c02_s019": [[0, "crickets", -14], [0, "radio_tinny_earbud", -16], [0.08, "step", -10], [0.3, "laugh", -12], [0.5, "step", -10], [0.92, "step", -10], [1.0, "cloth", -10], [1.05, "swish", -14], [1.12, "step_toon", -14], [1.34, "step", -10], [1.4, "cloth", -12], [1.72, "pop_in", -10], [1.76, "step", -10]], "c02_s020": [[0, "crickets", -14], [0, "wind_dust", -16], [0.1, "step", -12], [0.2, "grip_creak", -12], [0.7, "step", -12], [1.1, "cloth", -14], [1.3, "step", -12], [1.64, "dust", -10], [1.9, "grip_creak", -14], [2.4, "cloth", -14], [3.2, "dust", -12]], "c02_s022": [[0, "swish", -12], [0.12, "cloth", -10], [0.2, "pat", -8], [0.22, "dust", -6], [0.36, "leather", -12], [0.5, "swish", -12], [0.55, "dust", -8]], "c02_s023a": [[0, "swish", -10], [0.05, "cloth", -10], [0.2, "step_toon", -12], [0.24, "zip", -14], [0.55, "step", -12]], "c02_s023b": [[0, "cloth", -8], [0.14, "swish_big", -4], [0.3, "whoosh", -2], [0.32, "dust", -4], [0.35, "laugh", -8], [0.45, "step", -10]], "c02_s023c": [[0, "whoosh", -4], [0.1, "pat", -2], [0.1, "wind_dust", 0], [0.12, "cloth", -8], [0.18, "swish", -10], [0.59, "hard_cut", 0]], "c02_s028": [[0, "heartbeat", -8], [0, "crickets", -18], [0.1, "step_run", -14], [0.5, "cloth", -12], [0.9, "step_run", -16], [1.6, "cloth", -12], [1.8, "step_run", -18], [2.4, "cloth", -14]], "c02_s029": [[0, "siren_far", -18], [0, "crickets", -16], [0.3, "step", -12], [0.35, "cloth", -12], [0.9, "step", -12], [1.4, "cloth", -14], [1.5, "step", -12], [1.9, "swish", -16], [2.1, "step", -12], [2.5, "cloth", -12], [2.9, "cloth", -14], [3.2, "cloth", -12]], "c02_s030": [[0, "siren_far", -16], [0, "crickets", -16], [0.15, "cloth", -12], [0.55, "cloth", -14], [1.05, "cloth", -14]]};
