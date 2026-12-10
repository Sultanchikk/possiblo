// =================== c04..c09 shared people on the lead's cast (townFig): Kirito by age with the wrap, old boxers with headgear ===================
// ---- people ----
const AGEH = a => (AGE_S[a] || 0.84) / 0.82;   // townFig makes kirito13 0.82 of an adult; h scales him to his age
const KFACE = (emo = 'bandGrim', v = 0, f = 0) => ({ headFx: wrapFx(), faceFn: faceBand(emo, v, f, true), plaster: 'cheekStars' });
function kirAt(age, x, z, q = {}, o = {}, ring = false) { const p = gymInPlace(x, z, ring); const F = townFig('kirito13', p.x, p.y, SA * p.k, q, Object.assign({ h: AGEH(age), armFOver: true, armBOver: true }, o, { pose: Object.assign(KFACE(o.emo6), o.pose || {}) })); F.par = p.par; return F; }
function kirMc(age, x, z, clip, t, o = {}, ring = false) { const p = gymInPlace(x, z, ring); const F = mcFig('kirito13', p.x, p.y, SA * p.k, clip, t, Object.assign({ h: AGEH(age), armFOver: true, armBOver: true }, o, { pose: Object.assign(KFACE(o.emo6), o.pose || {}) })); F.par = p.par; return F; }
// headgear on the old men: padded red leather over the crown, cheek guards, a chin strap (over whatever TOWN_HEAD draws)
function headgear(base) { return (ctx, R, t, o) => { if (base) base(ctx, R, t, o);
  const cap = c => { c.moveTo(-R * 1.08, R * 0.1); c.quadraticCurveTo(-R * 1.15, -R * 1.2, R * 0.1, -R * 1.12); c.quadraticCurveTo(R * 0.95, -R * 1.02, R * 1.06, -R * 0.35); c.lineTo(R * 0.86, -R * 0.4); c.quadraticCurveTo(R * 0.3, -R * 0.78, -R * 0.4, -R * 0.62); c.quadraticCurveTo(-R * 0.75, -R * 0.3, -R * 0.62, R * 0.3); c.closePath(); };
  part(ctx, cap, 0.009, '#b8302a', '#6a1414', '#ff9a80', 0.03, 0.01);
  const cheek = c => { c.moveTo(-R * 0.62, R * 0.05); c.quadraticCurveTo(-R * 0.75, R * 0.62, -R * 0.2, R * 0.72); c.lineTo(-R * 0.3, R * 0.3); c.closePath(); }; part(ctx, cheek, 0.008, '#a82a24', '#5a1010', '#ff9a80', 0.02, 0.006);
  wl(ctx, 0.003, 'rgba(40,6,6,.7)'); ctx.beginPath(); ctx.moveTo(-R * 0.4, -R * 0.95); ctx.quadraticCurveTo(R * 0.2, -R * 0.75, R * 0.8, -R * 0.62); ctx.stroke();   // stitch seam
  wl(ctx, 0.006, '#2a0a0a'); ctx.beginPath(); ctx.moveTo(-R * 0.3, R * 0.72); ctx.quadraticCurveTo(R * 0.2, R * 1.02, R * 0.5, R * 0.86); ctx.stroke(); }; }
GLOVES.old = { base: '#8a5a32', sh: '#4a2a14', rim: '#ffc89a', cuff: '#2a1a10', lace: '#e8dcc0' };
function oldAt(i, x, z, q = {}, o = {}, ring = false) { const who = ['old1', 'old2', 'old3', 'old4'][i]; const p = gymInPlace(x, z, ring); const F = townFig(who, p.x, p.y, SA * p.k, q, Object.assign({ armFOver: true, armBOver: true }, o)); F.par = p.par;
  if (o.gear) { F.pose.headFx = headgear(i === 0 ? null : TOWN_HEAD[who]); F.pose.gloves = 'old'; } return F; }
function oldMc(i, x, z, clip, t, o = {}, ring = false) { const who = ['old1', 'old2', 'old3', 'old4'][i]; const p = gymInPlace(x, z, ring); const F = mcFig(who, p.x, p.y, SA * p.k, clip, t, Object.assign({ armFOver: true, armBOver: true }, o)); F.par = p.par;
  if (o.gear) { F.pose.headFx = headgear(i === 0 ? null : TOWN_HEAD[who]); F.pose.gloves = 'old'; } return F; }
const W2D = (x, y, z = 0) => gymInScr(x, y, z);   // world -> screen (with the camera)
function clickRings(ctx, at, age, col = '200,175,255', n = 2, r1 = 520) { pulseRing(ctx, at.x, at.y, age, 12, r1, col, n, 0.8); }
function shadesHat(ctx, R) {   // a flat cap + round dark glasses (the blind man on the street)
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip(); ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.moveTo(-R * 1.1, -R * 0.2); ctx.quadraticCurveTo(-R, -R * 1.2, R * 0.3, -R * 1.05); ctx.quadraticCurveTo(R * 0.9, -R * 0.8, R * 0.95, -R * 0.45); ctx.lineTo(-R, -R * 0.35); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#4a3a2c'; ctx.beginPath(); ctx.ellipse(R * 0.85, -R * 0.42, R * 0.45, R * 0.1, -0.1, 0, 7); ctx.fill(); wl(ctx, R * 0.04, C.line); ctx.stroke();
  for (const ex of EX) { ctx.beginPath(); ctx.arc(ex + 0.004, EY, 0.034, 0, 7); ctx.fillStyle = '#0a0a10'; ctx.fill(); wl(ctx, 0.006, '#8a8a92'); ctx.stroke(); ctx.beginPath(); ctx.arc(ex - 0.008, EY - 0.012, 0.008, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); }
  wl(ctx, 0.005, '#8a8a92'); line2(ctx, EX[0] + 0.038, EY, EX[1] - 0.03, EY); }
function kirSkip(age, x, z, t, rate = 2.2, o = {}) {
  const th = t * rate * Math.PI * 2, up = Math.max(0, -Math.cos(th)), hop = Math.max(0, Math.sin(th - Math.PI / 2)) ** 2 * 0.028;   // hop as the rope passes under (th = pi)
  const q = { hy: -0.44 - hop, lean: 0.04, fFx: -0.035, fBx: 0.045, fFy: -hop * 1.3, fBy: -hop * 1.3, hFx: -0.1 + Math.cos(th) * 0.015, hFy: -0.47 + Math.sin(th) * 0.015, hBx: 0.12 + Math.cos(th) * 0.015, hBy: -0.47 + Math.sin(th) * 0.015, tilt: 0.04 };
  const F = kirAt(age, x, z, q, Object.assign({ yaw: 0.1, emo6: 'bandFlat' }, o));
  const rope = (c, front) => { const a = figWorld(F, realHand(F.pose, 'handF')), b = figWorld(F, realHand(F.pose, 'handB')), m = lerpP(a, b, 0.5), top = F.y - 0.98 * F.s * AGEH(age) * 0.82, bot = F.y + 0.01 * F.s;
    const yy = lerp(top, bot, (1 - Math.cos(th)) / 2), isFront = Math.sin(th) > 0; if (isFront !== front) return;
    c.beginPath(); c.moveTo(a.x, a.y); c.bezierCurveTo(a.x - 0.06 * F.s, yy, b.x + 0.06 * F.s, yy, b.x, b.y); wl(c, 0.016 * F.s, C.line); c.stroke(); wl(c, 0.009 * F.s, front ? '#e8dcc0' : '#9a8e78'); c.stroke(); };
  F.before = c => rope(c, false); F.after = c => rope(c, true); F.ropeDown = Math.abs(((th / (Math.PI * 2)) % 1) - 0.5) < 0.04; return F; }
const lowCam = () => { GYM_IN.Ey = 1000; };
