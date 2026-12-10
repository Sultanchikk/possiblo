// c02 gym shots (s004..s018): see shots.js for the shared helpers (drawFigs, finish, reg, camTo/camLerp/handheld, W2S).
// Story: a sleepy old gym (Nana rolling wraps, four old men warming up very slowly, Kirito and his broom = members 1..5);
// Dex (13, red gloves, quiff) arrives with his father filming; pads, 11-0; one Saturday the partner doesn't come; the coach
// points the pads at Kirito; the ring looks huge; three lazy jabs he flinches under by accident; the big right; his flinch
// forward pops Dex's nose (impact frame); the father laughs; Dex stares at him (the seed of the rivalry).
// Every person is a lit rig (drawFigs); idle/sweep/walk/guard/laugh come from CMU mocap (stage.js), the beats are hand keys.
const SFX_GYM = {"c02_s004": [[0, "radio_commentator_low", -4], [0, "broom_sweep", -10], [0.15, "cloth", -10], [0.8, "cloth", -12], [1.4, "cloth", -12], [1.8, "shuffle_feet", -6], [2.1, "pop_in", -2], [2.4, "step", -6], [2.86, "pop_in", -2], [3.2, "swish", -10], [3.62, "pop_in", -2], [3.9, "step", -6], [4.38, "pop_in", -2], [4.6, "swish", -12], [5.0, "broom_sweep", -4], [5.3, "swish", -12], [5.78, "pop_in", 0], [5.82, "boing", -10], [6.4, "cloth", -10], [6.6, "broom_sweep", -6]], "c02_s007": [[0, "radio_commentator", -2], [0, "rope_taps_slow", 0], [0.2, "broom_sweep", -6], [0.35, "step_toon", -10], [0.8, "step_toon", -10], [1.2, "step_toon", -10]], "c02_s008": [[0, "rope_taps_slow", -2], [0.02, "door_open", 2], [0.3, "step", -4], [0.62, "step", -4], [0.64, "slip", -14], [0.66, "gym_falls_silent"], [0.78, "pop_in", 0], [0.94, "step", -4], [1.0, "phone_camera_beep", -6], [1.26, "step", -4]], "c02_s009": [[0, "phone_camera_beep", -4], [0.15, "bag_thud", -2], [0.16, "swish", -12], [0.45, "bag_thud", -2], [0.46, "swish", -12], [0.75, "bag_thud", 0], [0.76, "swish", -10], [1.05, "bag_thud", 2], [1.06, "swish_big", -6], [1.1, "chain_rattle", -6]], "c02_s011": [[0, "radio_commentator_low", -6], [0.25, "pad_smack", -2], [0.55, "pad_smack", -2], [0.8, "pad_smack", 0], [1.3, "pad_smack", -2], [1.55, "pad_smack", 0], [2.0, "pad_smack", -2], [2.25, "pad_smack", -2], [2.5, "pad_smack", 0], [2.55, "phone_camera_beep", -6], [2.8, "pop_in", 2], [2.84, "punch_toon", -8], [3.26, "hard_cut_silence"], [3.3, "wall_clock_tick", 0], [3.4, "step_toon", -12], [3.9, "step_toon", -12], [4.4, "step_toon", -12], [4.9, "step_toon", -12], [5.4, "step_toon", -12]], "c02_s013": [[0, "wall_clock_tick", -4], [0.1, "leather", -6], [0.55, "pad_smack", -10], [0.56, "swish", -8], [0.75, "whoosh", -10], [1.1, "broom_stop", -6], [1.12, "zip", -8], [1.8, "floor_creak", -4], [2.3, "rope_creak", -6], [3.56, "step", -6], [3.8, "step", -6], [4.06, "step", -6], [4.3, "floor_creak", -6], [4.62, "bonk", -2], [4.64, "rope_creak", -2], [4.66, "boing", -12], [4.9, "rope_tap", -6], [5.0, "cloth", -8]], "c02_s016a": [[0, "velcro_rip", 0], [0.08, "swish", -10], [0.3, "leather", -6], [0.36, "cloth", -10]], "c02_s016b": [[0.18, "swish", -4], [0.2, "cloth", -10], [0.52, "swish", -4], [0.54, "cloth", -10], [0.86, "swish", -4], [0.88, "cloth", -10], [1.02, "leather", -8]], "c02_s016c": [[0, "slowmo_whoosh", -2], [0.12, "swish_big", -6], [0.3, "glove_pop", 4], [0.3, "nose_pop", 0], [0.32, "punch_toon", -6], [0.34, "hard_cut_silence"]], "c02_s016d": [[0, "silence"], [0.1, "laugh_loud", 6], [0.12, "cloth", -10]], "c02_s016e": [[0, "silence"], [0.1, "laugh_loud", -8]], "c02_s017": [[0, "rope_taps_slow", -6], [0, "broom_sweep", -8], [0.1, "laugh_echo", -4], [1.76, "laugh_echo", -2], [2.6, "laugh_echo", -10]]};

// ---------------------------------------------------------------- helpers
Object.assign(EMO_G, {   // faces for this chapter (rig.js EMO_G format)
  sgScared: { lid: [-0.6, -0.6], open: 1.2, pupil: 0.48, look: [0.25, 0], brow: { y: -0.074, inner: -0.018, outer: 0.006, arch: 0.012 }, mouth: 'wobble' },
  sgStung:  { lid: [-0.3, -0.55], open: 1.05, pupil: 0.6, look: [0.6, 0.2], brow: { y: -0.05, inner: 0.016, outer: -0.004, arch: 0 }, mouth: 'wobble' },
  sgRage:   { lid: [0.05, -0.85], open: 1, pupil: 0.62, look: [0.6, 0.15], brow: { y: -0.036, inner: 0.022, outer: -0.012, arch: -0.002 }, mouth: 'grim' },
  sgGrim:   { lid: [-0.1, -0.6], open: 1, pupil: 0.85, look: [0.4, 0.05], brow: { y: -0.042, inner: 0.016, outer: -0.008, arch: 0 }, mouth: 'grim' },
  sgEasy:   { lid: [-0.75, -0.75], open: 0.85, pupil: 1, look: [0.3, 0.1], brow: { y: -0.054, inner: -0.004, outer: 0.002, arch: 0.006 }, mouth: 'line' },
  sgPhone:  { lid: [-0.8, -0.8], open: 0.8, pupil: 1, look: [0.3, 0.75], brow: { y: -0.052, inner: 0.0, outer: 0.0, arch: 0.004 }, mouth: 'line' },
  sgLook:   { lid: [-0.3, -0.3], open: 1.08, pupil: 0.8, look: [-0.2, 0], brow: { y: -0.062, inner: -0.006, outer: 0.0, arch: 0.008 }, mouth: 'o' },
});
GLOVES.old = { base: '#9a5a34', sh: '#5a2e18', rim: '#ffcfa0', cuff: '#6a4024', lace: '#e8dcc0' };   // huge, cracked old club gloves
const KID_S = SA * 0.82;
const sgDesign = (x, z, ring) => gymInPlace(x, z, ring);
function sgFig(who, x, z, q = {}, o = {}, ring = false) { const p = gymInPlace(x, z, ring); const F = townFig(who, p.x, p.y, SA * p.k, q, o); F.par = p.par; F.wz = z; return F; }
function sgMc(who, x, z, clip, t, o = {}, ring = false) { const p = gymInPlace(x, z, ring); const F = mcFig(who, p.x, p.y, SA * p.k, clip, t, o); F.par = p.par; F.wz = z; return F; }
function sgSweep(who, x, z, t, o = {}) { const p = gymInPlace(x, z, false); const F = withBroom(sweepFig(who, p.x, p.y, SA * p.k, t, Object.assign({ fix: q => { q.lean = Math.min(q.lean, 0.32); for (const w of ['handF', 'handB']) if (q[w]) q[w] = sgReach(q, w, q[w]); } }, o))); F.par = p.par; F.wz = z; return F; }
function sgSkip(who, x, z, t, o = {}) { const p = gymInPlace(x, z, false), k = o.k ?? OLD.indexOf(who);
  const rate = o.rate ?? 1.4, ph = t * rate * Math.PI * 2 + (o.ph ?? 0), hop = Math.max(0, Math.sin(ph)) * 0.025 * (o.amp ?? 1), st = [[-0.06, 0.06], [-0.05, 0.07], [-0.07, 0.05], [-0.06, 0.07]][Math.max(0, k) % 4];
  const q = { hx: [0, 0.01, -0.01, 0.0][Math.max(0, k) % 4], hy: -0.445 - hop, lean: [0.06, 0.09, 0.05, 0.08][Math.max(0, k) % 4], fFx: st[0], fBx: st[1], fFy: -hop * 1.4, fBy: -hop * 1.4,
    hFx: -0.1 + Math.cos(ph) * 0.02, hFy: -0.48 + Math.sin(ph) * 0.02, hBx: 0.13 + Math.cos(ph) * 0.02, hBy: -0.48 + Math.sin(ph) * 0.02, tilt: 0.04 };
  const F = townFig(who, p.x, p.y, SA * p.k, q, o);
  F.after = c => { const a = figWorld(F, realHand(F.pose, 'handF')), b = figWorld(F, realHand(F.pose, 'handB')), m = lerpP(a, b, 0.5), R = (F.y - m.y) + 0.02 * F.s;
    const sy = Math.sin(ph), cy = sy > 0 ? m.y + sy * R * 1.02 : m.y + sy * 0.66 * F.s, depth = Math.cos(ph);
    c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(m.x + depth * 0.05 * F.s, cy + (sy > 0 ? 0.02 * F.s : -0.06 * F.s), b.x, b.y);
    wl(c, 0.016 * F.s, C.line); c.stroke(); wl(c, 0.009 * F.s, depth > 0 ? '#e8dcc0' : '#a89c84'); c.stroke(); };
  F.par = p.par; F.wz = z; return F; }
function sgWalk(who, x, z, clip, t, o = {}) { const p = gymInPlace(x, z, false); const F = walkFig(who, p.x, p.y, SA * p.k, clip, t, o); F.par = p.par; F.wz = z; return F; }
const sgHeadS = (F, dy = 0) => W2S(figWorld(F, add(rigHead(F.pose), P(0, dy))), F.par ?? 1);   // a head (+ offset) on screen
const sgLocal = (F, w) => figLocal(F, w);
// aim a hand so the glove centre (realHand adds 0.03 along the arm) lands on local point h
function sgReach(pose, which, h, m = 1.2) { const sh = rigShoulder(pose, which), d = dist(sh, h), L = m * (UA + FA); return d <= L ? h : P(sh.x + (h.x - sh.x) * L / d, sh.y + (h.y - sh.y) * L / d); }
function sgAim(pose, which, h) { const sh = rigShoulder(pose, which), d = dist(sh, h), u = d > 0 ? P((h.x - sh.x) / d, (h.y - sh.y) / d) : P(1, 0); return P(h.x - u.x * 0.03, h.y - u.y * 0.03); }
// pop number: a chunky bouncy figure with a dark outline, a squash on landing and a few spark ticks
function sgPop(ctx, txt, x, y, age, size = 96, col = ['#fff6d8', '#ffc65a']) {
  if (age < 0) return; const u = clamp(age / 0.3, 0, 1), sc = backOut(u), sq = 1 + 0.12 * Math.sin(u * Math.PI) * (1 - u);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y - 26 * sc); ctx.rotate(-0.06 + Math.sin(age * 9) * 0.07 * Math.exp(-age * 4)); ctx.scale(sc / sq, sc * sq);
  ctx.font = `900 ${size}px "Helvetica Neue", Helvetica, Inter, "DejaVu Sans", Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(10,5,10,.35)'; ctx.fillText(txt, size * 0.05, size * 0.07);
  ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#140c12'; ctx.strokeText(txt, 0, 0);
  const gr = ctx.createLinearGradient(0, -size * 0.45, 0, size * 0.45); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); ctx.fillStyle = gr; ctx.fillText(txt, 0, 0);
  ctx.lineWidth = size * 0.035; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.strokeText(txt, -size * 0.02, -size * 0.03);
  ctx.restore();
  if (age < 0.32) { const a = 1 - age / 0.32; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * 0.55, r0 = size * (0.55 + age * 1.6), r1 = r0 + size * 0.28 * a;
      ctx.strokeStyle = `rgba(255,236,190,${0.9 * a})`; ctx.lineWidth = size * 0.05 * a + 1; line2(ctx, x + Math.cos(an) * r0, y - 26 + Math.sin(an) * r0 * 0.8, x + Math.cos(an) * r1, y - 26 + Math.sin(an) * r1 * 0.8); }
    ctx.restore(); }
}
// focus mitt in the hand (handFx): black leather oval facing the puncher, a red target ring
function sgPadFx(ctx, fc, fu, o, back) {
  ctx.save(); ctx.translate(fc.x + 0.012, fc.y - 0.01); ctx.rotate(-0.08);   // palm out: the mitt always stands upright facing forward (toward the puncher), never flat like a tray
  const pad = c => c.ellipse(0.022, 0, 0.022, 0.075, 0, 0, 7);   // a flat focus mitt, palm out: red leather with a white target
  part(ctx, pad, o, back ? '#a8282a' : '#c8382e', '#5a0e10', '#ffb0a0', 0.016, 0.006);
  ctx.beginPath(); ctx.ellipse(0.042, 0, 0.007, 0.03, 0, 0, 7); ctx.fillStyle = '#f2ece0'; ctx.fill(); wl(ctx, 0.003, '#140c10'); ctx.stroke();
  ctx.restore();
}
// a phone held up to film (screen faces out) or looked at (screen towards the face)
const sgPhone = (which, film) => phoneFx(which, film);
// screen glow of a phone on a face (after the figure, world coords)
function sgPhoneGlow(c, F, which, a = 1) { const h = figWorld(F, realHand(F.pose, which)), hd = figWorld(F, rigHead(F.pose));
  c.save(); c.globalCompositeOperation = 'lighter'; const r = 0.22 * F.s, gr = c.createRadialGradient(h.x, h.y, 2, lerp(h.x, hd.x, 0.5), lerp(h.y, hd.y, 0.5), r);
  gr.addColorStop(0, `rgba(170,200,255,${0.35 * a})`); gr.addColorStop(1, 'rgba(170,200,255,0)'); c.fillStyle = gr; c.fillRect(h.x - r * 1.5, h.y - r * 1.5, r * 3, r * 3); c.restore(); }
// Dex's face with a nosebleed: a thin red line from under the nose to the lip and a bead on the lip (amt 0..1)
function sgBloodFace(amt) { return (c, R, emo, t) => { faceRubber(c, R, emo, t); if (amt <= 0) return;   // a short wavy trickle from the nostril to the lip, tapering, no bead
  const k = clamp(amt, 0, 1), x = 0.004, y0 = 0.03, y1 = lerp(y0 + 0.004, MY - 0.006, k), n = 10;
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  const pt = u => P(x + Math.sin(u * 7.5) * 0.0035 * u, lerp(y0, y1, u));
  for (const [dw, col] of [[0.003, 'rgba(70,6,14,.8)'], [0, '#c8142a']]) for (let i2 = 0; i2 < n; i2++) { const a = pt(i2 / n), b = pt((i2 + 1) / n);
    c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); wl(c, lerp(0.0055, 0.0025, i2 / n) + dw, col); c.stroke(); }
  c.restore(); }; }
// a kit bag in the near hand (new: shiny black with a red stripe)
function sgKitBag(F) { return c => { const h = figWorld(F, realHand(F.pose, 'handF')), s = F.s, sw = Math.sin(((F.x + F.y) * 0.013)) * 0.02;
  c.save(); c.translate(h.x, h.y + 0.02 * s); c.rotate(sw);
  c.beginPath(); c.moveTo(-0.03 * s, 0); c.quadraticCurveTo(0, -0.04 * s, 0.03 * s, 0); wl(c, 0.012 * s, '#0c0a0e'); c.stroke();
  const bag = cc => cc.roundRect(-0.13 * s, 0.0, 0.26 * s, 0.13 * s, 0.05 * s);
  c.beginPath(); bag(c); c.fillStyle = grad(c, 0, 0, 0, 0.13 * s, [[0, '#3a3644'], [0.5, '#1a1820'], [1, '#0a090c']]); c.fill(); wl(c, 0.009 * s, '#050407'); c.stroke();
  c.fillStyle = '#d8283a'; c.fillRect(-0.13 * s, 0.05 * s, 0.26 * s, 0.022 * s);
  c.beginPath(); c.ellipse(-0.04 * s, 0.025 * s, 0.06 * s, 0.012 * s, 0, 0, 7); c.fillStyle = 'rgba(255,255,255,.3)'; c.fill();
  wl(c, 0.004 * s, '#c8c0b0'); line2(c, -0.09 * s, 0.012 * s, 0.09 * s, 0.012 * s); c.restore(); }; }
// Nana's wrap: she tapes her own near hand: off-white bands around the palm and wrist, a short strip up to the roll in her other hand (no loose coil)
function sgWrapRoll(F, t, stand = false) { return c => { const a = figWorld(F, realHand(F.pose, 'handF')), b = figWorld(F, realHand(F.pose, 'handB')), s = F.s, r = (0.026 + 0.003 * Math.sin(t)) * s;
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  // bands already wound round the hand and wrist (slightly slanted), drawn over the hand
  const d = dist(a, b) || 1, u = P((b.x - a.x) / d, (b.y - a.y) / d), n = P(-u.y, u.x);
  for (let k = 0; k < 4; k++) { const cx = a.x - u.x * (k - 1) * 0.011 * s, cy = a.y - u.y * (k - 1) * 0.011 * s;
    c.beginPath(); c.ellipse(cx, cy, 0.03 * s, 0.009 * s, Math.atan2(n.y, n.x) + 0.25, 0, 7); wl(c, 0.011 * s, '#5e5442'); c.stroke(); wl(c, 0.006 * s, k % 2 ? '#e2d9c2' : '#efe8d6'); c.stroke(); }
  // the strip being pulled from the roll onto the hand: a flat ribbon, taut
  const p0 = P(a.x + n.x * 0.02 * s, a.y + n.y * 0.02 * s), p1 = P(b.x + n.x * r * 0.8, b.y + n.y * r * 0.8);
  c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); wl(c, 0.016 * s, '#5e5442'); c.stroke(); wl(c, 0.01 * s, '#ece4d0'); c.stroke();
  // a short loose end flicking off the wrist
  const le = P(a.x - u.x * 0.03 * s + n.x * 0.01 * s, a.y - u.y * 0.03 * s + 0.035 * s + Math.sin(t * 6) * 0.004 * s);
  c.beginPath(); c.moveTo(a.x - u.x * 0.02 * s, a.y - u.y * 0.02 * s); c.quadraticCurveTo(a.x - u.x * 0.04 * s, a.y + 0.01 * s, le.x, le.y); wl(c, 0.014 * s, '#5e5442'); c.stroke(); wl(c, 0.008 * s, '#e8e0cc'); c.stroke();
  // the roll in the far hand, turning as she pulls
  c.translate(b.x, b.y); c.rotate(t * 5); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = '#e4dcc6'; c.fill(); wl(c, 0.007 * s, '#5e5442'); c.stroke();
  c.beginPath(); c.arc(0, 0, r * 0.35, 0, 7); c.fillStyle = '#8a7e66'; c.fill();
  wl(c, 0.003 * s, 'rgba(110,96,70,.6)'); for (let k = 1; k < 3; k++) { c.beginPath(); c.arc(0, 0, r * (0.35 + k * 0.2), k, k + 4); c.stroke(); }
  c.restore(); }; }
// old man warm-ups, VERY slow: guard sway (mocap), arm swings, knee bends, slow-motion jabs (mocap)
function sgOldWarm(i, x, z, t, o = {}) {   // hand-keyed, upright, slow: every pose stands on its feet (no deep squats, no zombie arms)
  const who = OLD[i], base = { hy: -0.448, lean: 0.06, fFx: -0.1, fBx: 0.09, tilt: 0.04 }, O = Object.assign({ emo: 'sgEasy', yaw: 0.35, armFOver: true, armBOver: true }, o);
  if (i === 0) { const w = Math.sin(t * 1.1);   // slow guard sway: weight from foot to foot, gloves at the chin
    return sgFig(who, x, z, Object.assign({}, base, { hx: 0.02 * w, tilt: 0.04 + 0.03 * w, hFx: 0.1, hFy: -0.7 + 0.01 * w, hBx: 0.17, hBy: -0.72 - 0.01 * w }), O); }
  if (i === 1) { const a = -t * 1.5, cF = P(0.14 + Math.cos(a) * 0.08, -0.6 + Math.sin(a) * 0.08), cB = P(0.2 + Math.cos(a + 0.5) * 0.08, -0.6 + Math.sin(a + 0.5) * 0.08);   // slow shoulder rolls at chest height
    return sgFig(who, x, z, Object.assign({}, base, { hFx: cF.x, hFy: cF.y, hBx: cB.x, hBy: cB.y, tilt: 0.05 + Math.sin(a) * 0.02 }), Object.assign(O, { emo: 'joy' })); }
  if (i === 2) { const d = (1 - Math.cos(t * 1.25)) * 0.5;   // shallow creaky knee bends, torso upright, guard at the chin
    return sgFig(who, x, z, Object.assign({}, base, { hy: -0.448 + d * 0.035, lean: 0.04, hFx: 0.1, hFy: -0.69 + d * 0.035, hBx: 0.16, hBy: -0.71 + d * 0.035, tilt: 0.03 }), Object.assign(O, { emo: d > 0.7 ? 'closedGrim' : 'sgEasy' })); }
  const ph = (t * 0.45) % 1, k = ph < 0.25 ? ss(ph / 0.25) : ph < 0.45 ? 1 : 1 - ss((ph - 0.45) / 0.3);   // a slow-motion jab out at chin height and back
  return sgFig(who, x, z, Object.assign({}, base, { lean: 0.06 + 0.05 * k, hx: 0.02 * k, hFx: 0.1, hFy: -0.7, hBx: lerp(0.17, 0.4, k), hBy: lerp(-0.72, -0.73, k) }), O);
}
const OLD_POS = [[-190, 280], [70, 150], [300, 310], [540, 170]];   // the warm-up / skipping spots (x, z), on and by the mat
const KIR_SWEEP = [830, 440];                                        // where Kirito sweeps in the evening shots
// Nana on the stool, from behind, rolling a wrap (feet on the stool's rung)
function sgNana(t, o = {}) { const p = o.at ? gymInPlace(o.at[0], o.at[1], false) : gymInPlace(GYM_IN.stool.x - 8, GYM_IN.stool.z, false), w = t * 4.2;   // o.at: standing at (x, z) instead of sitting   // o.front: seen from the front in the wides (facing the room)
  const q = { hy: -0.455, lean: 0.07, fFx: 0.07, fFy: -0.12, fBx: 0.11, fBy: -0.12, hFx: 0.15 + Math.cos(w) * 0.018, hFy: -0.52 + Math.sin(w) * 0.012, hBx: 0.19 - Math.cos(w) * 0.018, hBy: -0.5 - Math.sin(w) * 0.012, tilt: 0.3 };   // sits upright, forearms low over the lap, head bowed to the hands she wraps
  if (o.at) Object.assign(q, { hy: -0.445, lean: 0.07, fFx: -0.06, fFy: 0, fBx: 0.07, fBy: 0, tilt: 0.1 });
  const N = nanaFig(p.x, p.y, SA * p.k, { back: false, mir: !!o.front, q }); if (o.front) { N.pose.emo = 'sgEasy'; N.pose.gaze = [0.3, 0.6]; } else { N.pose.emo = 'calm'; N.pose.gaze = [0.55, 0.9]; N.pose.yaw = 0.3; /* in profile, face on the wrap: from behind, her hair hid the face */ } N.par = p.par; N.pose.armFOver = true; N.pose.armBOver = true; N.after = sgWrapRoll(N, t, !!o.at); N.noBalance = true; return N; }

// ---------------------------------------------------------------- s004 (merged s004..s006): Nana from behind | pan the four old men 1..4 | land on Kirito, 5
SHOT.c02_s004 = (tl, sh, T) => {
  const mood = 'evening'; gymInLight({ mood });
  const cuts = [0, 1.76, 5.0, 7.2], i = tl < 1.76 ? 0 : tl < 5.0 ? 1 : 2, lt = tl - cuts[i];
  if (i === 0) camTo({ x: lerp(1010, 990, lt / 1.76), y: 655, z: 2.05 + lt * 0.05 });                     // behind Nana's shoulder, slow push
  if (i === 1) camTo({ x: lerp(-360, 610, lt / 3.24), y: 640, z: 1.8 });                                  // slow pan along the old men
  if (i === 2) camTo({ x: lerp(610, KIR_SWEEP[0] + 20, EASE.out(clamp(lt / 1.0, 0, 1))), y: 640, z: lerp(1.8, 1.95, EASE.out(clamp(lt / 1.4, 0, 1))) });   // lands on Kirito
  // Kirito sweeps; when the 5 pops above him he stops and looks up at it, then goes back to the broom
  const stopA = 5.78, stopB = 6.55, ts = tl < stopA ? tl : tl < stopB ? stopA : tl - (stopB - stopA);
  const look = tl > stopA + 0.08 && tl < stopB;
  const K = sgSweep('kirito13', KIR_SWEEP[0], KIR_SWEEP[1], ts, { ph: 1.3, emo: look ? 'sgLook' : 'calm', gaze: look ? [0.1, -0.95] : undefined, yaw: 0.3 });
  if (look) K.pose.headTilt = (K.pose.headTilt || 0) - 0.12 * ss(seg(tl, stopA, stopA + 0.2));
  const O = OLD_POS.map(([x, z], k) => sgOldWarm(k, x, z, tl + k * 1.7));
  const N = sgNana(tl);
  if (reg('s004', [['nana', N], ['kirito13', K], ...O.map((F, k) => [OLD[k], F])], { noClash: true })) return;
  if (i === 0) { for (const F of O) F.blur = 5; K.blur = 3.2; } else { N.blur = 0; }
  gymInBG(g, T, { mood });
  drawFigs(g, i === 0 ? [O[0], O[1], O[2], O[3], K, N] : [O[0], O[2], O[1], O[3], K, N], T);
  gymInFG(g, T, { mood, fgProps: false });
  // pop numbers: each man gets his number as the pan reaches him, Kirito gets the 5
  if (i === 1) O.forEach((F, k) => { const tp = 0.34 + k * 0.76, hs = sgHeadS(F, -0.27); sgPop(g, String(k + 1), hs.x, hs.y, lt - tp, 96); });
  if (i === 2) { const hs = sgHeadS(K, -0.3); sgPop(g, '5', hs.x, hs.y, tl - stopA, 118, ['#f2e6ff', '#b48cff']);
    O.forEach((F, k) => { const hs2 = sgHeadS(F, -0.27); if (hs2.x > -100) sgPop(g, String(k + 1), hs2.x, hs2.y, 9, 96); }); }
  finish(tl, T);
};

// ---------------------------------------------------------------- s007: top-down; four old men skip very slowly, Kirito sweeps, the radio on the sill
// plan view (set o.top): world X = x, Y = 900 - z. A person seen from above: shoes, arms, shoulders, head with cap/hair; rope loop / broom.
function sgTop(c, o) {
  const s = o.s * (1 + (o.hop || 0) * 0.07), d = o.dir ?? 0, f = P(Math.cos(d), Math.sin(d)), n = P(-f.y, f.x);
  const at = (a, b) => P(o.x + f.x * a * s + n.x * b * s, o.y + f.y * a * s + n.y * b * s);
  const ol = 0.014 * s; c.lineJoin = 'round'; c.lineCap = 'round';
  const blob = (p, rx, ry, ang, fill, lw = ol) => { c.beginPath(); c.ellipse(p.x, p.y, rx, ry, ang, 0, 7); c.fillStyle = fill; c.fill(); wl(c, lw, C.line); c.stroke(); };
  const rope = (above) => { if (!o.rope) return; const ph = o.ph, R = 0.62, up = Math.sin(ph) < 0; if (up !== above) return;
    const hl = at(0.06, -0.2), hr = at(0.06, 0.2), ap = at(0.06 + R * Math.cos(ph), 0), m = lerpP(hl, hr, 0.5);
    c.beginPath(); c.moveTo(hl.x, hl.y); c.bezierCurveTo(lerp(hl.x, ap.x, 0.9) + (hl.x - m.x) * 0.6, lerp(hl.y, ap.y, 0.9) + (hl.y - m.y) * 0.6, lerp(hr.x, ap.x, 0.9) + (hr.x - m.x) * 0.6, lerp(hr.y, ap.y, 0.9) + (hr.y - m.y) * 0.6, hr.x, hr.y);
    wl(c, 0.022 * s, C.line); c.stroke(); wl(c, 0.012 * s, up ? '#efe2c4' : '#a89c84'); c.stroke(); };
  rope(false);
  const st = o.step || 0;   // shoes poke out from under the shoulders
  blob(at(0.1 + st * 0.06, -0.075), 0.075 * s, 0.035 * s, d, o.shoe || '#2a2630'); blob(at(0.08 - st * 0.06, 0.075), 0.075 * s, 0.035 * s, d, o.shoe || '#2a2630');
  if (o.broom) { const b = o.broom, top = at(-0.05, -0.12), head = at(0.62 + b, 0.08), ang = Math.atan2(head.y - top.y, head.x - top.x);
    c.save(); c.translate(head.x, head.y); c.rotate(ang); c.beginPath(); c.roundRect(-0.03 * s, -0.13 * s, 0.07 * s, 0.26 * s, 0.015 * s); c.fillStyle = '#d8b25a'; c.fill(); wl(c, ol, C.line); c.stroke();
    wl(c, 0.004 * s, 'rgba(120,80,20,.7)'); for (let k = -5; k <= 5; k++) line2(c, 0.0, k * 0.022 * s, 0.035 * s, k * 0.024 * s); c.fillStyle = '#c0141f'; c.fillRect(-0.03 * s, -0.13 * s, 0.018 * s, 0.26 * s); c.restore();
    wl(c, 0.03 * s, C.line); line2(c, top.x, top.y, head.x, head.y); wl(c, 0.018 * s, '#b07a3a'); line2(c, top.x, top.y, head.x, head.y); }
  // arms: sleeve from shoulder to the hand, a dark hand ball
  for (const sd of [-1, 1]) { const shp = at(-0.01, sd * 0.15), hp = o.hands ? o.hands[sd < 0 ? 0 : 1] : at(0.08, sd * 0.2), hpp = typeof hp.x === 'number' ? hp : at(hp[0], hp[1]);
    wl(c, 0.075 * s, C.line); line2(c, shp.x, shp.y, hpp.x, hpp.y); wl(c, 0.055 * s, o.shirt); line2(c, shp.x, shp.y, hpp.x, hpp.y); blob(hpp, 0.036 * s, 0.036 * s, 0, '#1d1b24'); }
  blob(at(-0.015, 0), 0.085 * s, 0.17 * s, d, o.shirt);                                   // shoulders
  c.save(); c.beginPath(); c.ellipse(at(-0.015, 0).x, at(-0.015, 0).y, 0.085 * s, 0.17 * s, d, 0, 7); c.clip(); c.fillStyle = 'rgba(0,0,0,.22)'; const sp = at(-0.07, 0.07); c.beginPath(); c.ellipse(sp.x, sp.y, 0.08 * s, 0.17 * s, d, 0, 7); c.fill(); c.restore();
  if (o.hood) blob(at(-0.09, 0), 0.07 * s, 0.12 * s, d, o.hood);
  const hc = at(0.01, 0), R = 0.12 * s; blob(hc, R, R, 0, '#1f1c26');                           // head (black like the rig)
  if (o.head) o.head(c, hc, R, d, at);
  c.beginPath(); c.arc(hc.x - R * 0.25, hc.y - R * 0.3, R * 0.55, Math.PI * 1.05, Math.PI * 1.6); wl(c, R * 0.08, 'rgba(255,225,190,.35)'); c.stroke();
  rope(true);
}
const SG_TOPHEAD = {
  old1: (c, hc, R, d, at) => { c.beginPath(); c.arc(hc.x, hc.y, R * 0.95, 0, 7); c.fillStyle = '#243a6a'; c.fill(); wl(c, R * 0.1, C.line); c.stroke(); const b = at(0.13, 0); c.beginPath(); c.ellipse(b.x, b.y, R * 0.55, R * 0.8, d, -Math.PI / 2, Math.PI / 2); c.fillStyle = '#142244'; c.fill(); c.stroke(); c.beginPath(); c.arc(hc.x, hc.y, R * 0.1, 0, 7); c.fillStyle = '#142244'; c.fill(); },
  old2: (c, hc, R) => { c.beginPath(); c.arc(hc.x, hc.y, R * 0.98, 0, 7); c.strokeStyle = '#e8e4ee'; c.lineWidth = R * 0.18; c.stroke(); c.beginPath(); c.ellipse(hc.x - R * 0.2, hc.y - R * 0.25, R * 0.35, R * 0.2, -0.6, 0, 7); c.fillStyle = 'rgba(255,240,225,.35)'; c.fill(); },
  old3: (c, hc, R) => { c.beginPath(); c.arc(hc.x, hc.y, R * 0.8, 0, 7); c.fillStyle = '#a8a4b2'; c.fill(); c.beginPath(); c.arc(hc.x, hc.y, R * 0.92, 0, 7); c.strokeStyle = '#f4f2f6'; c.lineWidth = R * 0.22; c.stroke(); },
  old4: (c, hc, R, d, at) => { const b = at(0.05, 0); c.beginPath(); c.ellipse(b.x, b.y, R * 1.1, R * 0.98, d, 0, 7); c.fillStyle = '#7a6a52'; c.fill(); wl(c, R * 0.1, C.line); c.stroke(); const r = rng(3); c.fillStyle = 'rgba(40,30,20,.35)'; for (let k = 0; k < 40; k++) c.fillRect(b.x + (r() - 0.5) * R * 1.6, b.y + (r() - 0.5) * R * 1.4, 2, 2); },
  kirito: () => {},
  nana: (c, hc, R) => { c.beginPath(); c.arc(hc.x, hc.y, R * 0.9, 0, 7); c.fillStyle = '#b8b4c2'; c.fill(); const r = rng(8); for (let k = 0; k < 14; k++) { const a = k / 14 * 7, rr = R * (0.6 + r() * 0.3); c.beginPath(); c.arc(hc.x + Math.cos(a) * rr, hc.y + Math.sin(a) * rr, R * 0.2, 0, 7); c.fillStyle = '#d8d4de'; c.fill(); } c.beginPath(); c.arc(hc.x - R * 0.3, hc.y, R * 0.3, 0, 7); c.fillStyle = '#e8e4ee'; c.fill(); wl(c, R * 0.06, 'rgba(0,0,0,.4)'); c.stroke(); },
};
function sgTopGlow(ctx, t, mood) { const M = GYMIN_MOOD[mood], k = 1 + (CAM.z - 1) * 1.45;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const L = GYM_IN.bulbs[i], p = worldToScreen(L.x, 900 - L.z, 1.45), on = M.bulbs[i] * gymInBulbFlicker(i, t); if (on <= 0.05) continue; const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 200 * k);
    gr.addColorStop(0, `rgba(255,205,140,${0.22 * on})`); gr.addColorStop(1, 'rgba(255,170,100,0)'); ctx.fillStyle = gr; ctx.fillRect(p.x - 200 * k, p.y - 200 * k, 400 * k, 400 * k); }
  ctx.restore(); }
SHOT.c02_s007 = (tl, sh, T) => {
  const mood = 'evening'; gymInLight({ mood, top: true });
  camTo({ x: 450 + tl * 14, y: 592 - tl * 6, z: 1.08 + tl * 0.015, rot: -0.02 + tl * 0.01 });   // Nana on her stool stays fully in frame
  if (reg('s007', [])) return;
  gymInBG(g, T, { mood, top: true });
  const S = 300, figs = [];
  OLD_POS.forEach(([x, z], k) => { const rate = [0.62, 0.55, 0.68, 0.5][k], ph = tl * rate * Math.PI * 2 + k * 1.9, hop = Math.max(0, Math.sin(ph)) * 0.9;
    figs.push({ x, y: 900 - z, s: S, dir: -0.08 + k * 0.05, shirt: TOWN_PAL[OLD[k]].hood, head: SG_TOPHEAD[OLD[k]], rope: true, ph, hop }); });
  const sw = Math.sin(tl * 4.2);
  figs.push({ x: KIR_SWEEP[0], y: 900 - KIR_SWEEP[1], s: S * 0.82, dir: 0.15, shirt: '#7b4ae0', hood: '#6a3cc8', head: SG_TOPHEAD.kirito, broom: sw * 0.07, step: sw * 0.4,
    hands: [[0.2 + sw * 0.05, -0.12], [0.34 + sw * 0.06, 0.02]] });
  figs.push({ x: GYM_IN.stool.x, y: 900 - GYM_IN.stool.z, s: S * 0.76, dir: -0.3, shirt: '#2f8a86', head: SG_TOPHEAD.nana, hands: [[0.2, -0.07], [0.2, 0.08]] });
  // soft shadows straight down-right (bulbs overhead), then the lit figures
  camSet(g, 1); for (const o of figs) { g.save(); g.filter = 'blur(10px)'; g.beginPath(); g.ellipse(o.x + 14 + (o.hop || 0) * 26, o.y + 18 + (o.hop || 0) * 30, 0.22 * o.s, 0.2 * o.s, 0, 0, 7); g.fillStyle = 'rgba(20,8,6,.45)'; g.fill(); g.restore(); }
  litFigures(g, figs.map(o => ({ draw: c => { camSet(c, 1); sgTop(c, o); }, z: CAM.z * o.s / 400, foot: null, k: 0.8 })), { rays: false });
  // dust from the broom
  { const r = rng(17); camSet(g, 1); g.save(); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 16; k++) { const a = (tl * 1.5 + r()) % 1, x = KIR_SWEEP[0] + 0.62 * 246 + r() * 40 + a * 60, y = 900 - KIR_SWEEP[1] + (r() - 0.5) * 70 - a * 10; g.beginPath(); g.arc(x, y, 3 + a * 9, 0, 7); g.fillStyle = `rgba(255,225,185,${0.18 * (1 - a)})`; g.fill(); } g.restore(); }
  sgTopGlow(g, T, mood);   // only the bulbs' warm glow: the out-of-focus shades read as dirt on the floor
  finish(tl, T);
};

// ---------------------------------------------------------------- old men skipping that can stop: the rope goes slack on the floor, heads up
const SG_STAND = [   // four different "stopped, watching" poses (weight shift, arms) so the old men don't stand like clones
  { hx: -0.03, hy: -0.45, lean: 0.03, fFx: -0.06, fBx: 0.06, hFx: -0.04, hFy: -0.42, hBx: 0.08, hBy: -0.44, tilt: 0.0 },     // weight on the back leg, handles hanging
  { hx: 0.0, hy: -0.448, lean: 0.05, fFx: -0.05, fBx: 0.07, hFx: -0.1, hFy: -0.5, hBx: 0.13, hBy: -0.6, tilt: 0.04 },        // near hand on the hip, handles up at the chest
  { hx: 0.03, hy: -0.445, lean: 0.11, fFx: -0.07, fBx: 0.05, hFx: 0.06, hFy: -0.5, hBx: 0.14, hBy: -0.52, tilt: 0.08 },      // leaning in, curious
  { hx: 0.02, hy: -0.45, lean: 0.04, fFx: -0.06, fBx: 0.07, hFx: -0.02, hFy: -0.42, hBx: 0.14, hBy: -0.6, tilt: -0.04 } ];  // weight on the front leg, chin up
function sgSkipStop(k, t, tStop, o = {}) {
  const x = o.pos ? o.pos[0] : OLD_POS[k][0] + (o.dx || 0), z = o.pos ? o.pos[1] : OLD_POS[k][1], rate = [0.62, 0.55, 0.68, 0.5][k];
  if (t < tStop) return sgSkip(OLD[k], x, z, t, Object.assign({ rate, ph: k * 1.9, emo: 'sgEasy', yaw: 0.35, k }, o));
  const u = ss(seg(t, tStop, tStop + 0.25)), Q = SG_STAND[k], q = Object.assign({}, Q, { lean: Q.lean + (1 - u) * 0.04, tilt: Q.tilt - u * 0.06 });
  const F = sgFig(OLD[k], x, z, q, Object.assign({ emo: t > tStop + 0.06 ? 'sgLook' : 'sgEasy', yaw: 0.35 }, o, o.yawStop !== undefined ? { yaw: o.yawStop } : {}, o.gazeStop ? { gaze: o.gazeStop } : {}));
  F.after = c => { const a = figWorld(F, realHand(F.pose, 'handF')), b = figWorld(F, realHand(F.pose, 'handB')), fy = F.y + 0.004 * F.s, fx = (F.mir ? -1 : 1) * 0.26 * F.s;
    c.beginPath(); c.moveTo(a.x, a.y); c.bezierCurveTo(a.x, fy, F.x + fx, fy + 0.01 * F.s, F.x + fx * 0.6, fy); c.bezierCurveTo(F.x + fx * 0.2, fy - 0.01 * F.s, b.x, fy, b.x, b.y);
    wl(c, 0.016 * F.s, C.line); c.stroke(); wl(c, 0.009 * F.s, '#a89c84'); c.stroke(); };
  return F;
}
// ---------------------------------------------------------------- s008: the door swings open; Dex walks in with a new kit bag, his father behind filming; 6 pops; the old men stop
// a hand-keyed upright walk along a floor path: feet plant on fixed floor spots (no sliding), the body glides between them
// pathFn(d) -> { x, z } for d world px walked; D = distance walked now; scale: 0.82 for the kids
function sgStroll(who, pathFn, D, o = {}) {
  const Lw = o.step ?? 70, hp = pathFn(Math.max(0, D)), ph = gymInPlace(hp.x, hp.z, false), S0 = SA * ph.k, S = S0 * (/13/.test(who) ? 0.82 : 1);   // S: the drawn scale (kids are 0.82)
  const footAt = (par) => { const m = Math.floor((D - par * Lw) / (2 * Lw)), a = (2 * m + par) * Lw, st = a + 0.6 * Lw, u = clamp((D - st) / (0.8 * Lw), 0, 1);
    const d0 = Math.max(0, D <= 0 ? par * Lw - 2 * Lw * 0 : a), d1 = a + 2 * Lw, dd = D < Lw * 0.6 && m < 0 ? 0 : lerp(d0, d1, ss(u)), fp = pathFn(Math.max(0, Math.min(dd, D + 1.4 * Lw))), w = gymInPlace(fp.x, fp.z, false);
    return { p: P((w.x - ph.x) / S, (w.y - ph.y) / S), lift: Math.sin(Math.PI * u) * 0.04, u }; };
  const fA = footAt(0), fB = footAt(1), sw = Math.sin(D / Lw * Math.PI), bob = Math.abs(Math.cos(D / Lw * Math.PI)) * 0.008;
  const q = Object.assign({ hx: 0, hy: -0.445 + bob, lean: 0.06, fFx: fA.p.x, fFy: fA.p.y - fA.lift - (fA.lift > 0 ? 0 : 0.0005), fBx: fB.p.x, fBy: fB.p.y - fB.lift - 0.0005,
    hFx: 0.03, hFy: -0.42, hBx: 0.08 + 0.05 * sw, hBy: -0.47, tilt: 0.04 }, o.q || {});
  const F = townFig(who, ph.x, ph.y, S0, q, o); F.pose = fitLegs(F.pose, 0.98, false); F.par = ph.par; F.wz = hp.z; return F;
}
SHOT.c02_s008 = (tl, sh, T) => {
  const mood = 'evening'; gymInLight({ mood });
  camTo({ x: 60 + tl * 12, y: 585, z: 1.1 + tl * 0.01 });
  const door = ss(seg(tl, 0.0, 0.32)), D0 = GYM_IN.door;
  // Dex: out of the stairwell, straight through the doorway, then diagonally into the room; upright, the new kit bag hanging from a straight arm
  const path = (u, dx = 0, z0 = 880) => { const u1 = (z0 - 700) / 0.85; return u < u1 ? { x: -545 + dx + u * 0.2, z: z0 - u * 0.85 } : { x: -545 + dx + u1 * 0.2 + (u - u1) * 0.8, z: 700 - (u - u1) * 0.58 }; };
  const D = sgStroll('dex13', u => path(u, 40), 330 * Math.max(0, tl - 0.08), { step: 62, emo: 'smug', yaw: 0.5, gaze: [0.7, 0.2], q: { hBx: 0.06, hBy: -0.48 } }); D.after = sgKitBag(D);
  // the father: comes along the stairwell from the left (hidden by the wall) and turns through the door well after Dex, phone at his ear
  const Fa = sgStroll('dex_father', u => u < 300 ? { x: -920 + u, z: 900 } : path(u - 300, -75, 900), 330 * Math.max(0, tl - 0.2), { step: 80, emo: 'smug', yaw: 0.45, gaze: [0.6, 0.1], phone: 'B', film: false, armBOver: true, q: { hBx: 0.07, hBy: -0.84 } });
  const O = [0, 1, 2, 3].map(k => sgSkipStop(k, tl, 0.6 + k * 0.05, { mir: true, pos: [[70, 380], [330, 110], [560, 330], [800, 60]][k], yawStop: 0.62, gazeStop: [0.85, 0.05] }));
  if (reg('s008', [['dex13', D], ['dex_father', Fa], ...O.map((F, k) => [OLD[k], F])], { noClash: true })) return;
  gymInBG(g, T, { mood, door });
  // figures still inside the stairwell are seen only through the doorway
  const dA = gymInScr(D0.x0, D0.y0, GYM_IN.zW), dB = gymInScr(D0.x1, D0.y1, GYM_IN.zW);
  const inside = [Fa, D].filter(F => F.wz > GYM_IN.zW), room = [Fa, D].filter(F => F.wz <= GYM_IN.zW);
  if (inside.length && door > 0.05) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(dA.x + (dB.x - dA.x) * 0.0, dA.y, dB.x - dA.x, dB.y - dA.y); g.clip(); drawFigs(g, inside, T, { rays: false }); g.restore(); }
  drawFigs(g, [...room, ...O.slice().sort((a, b) => b.wz - a.wz)], T);
  gymInFG(g, T, { mood, fgProps: false });
  if (D.wz < GYM_IN.zW + 60) { const hs = sgHeadS(D, -0.3); sgPop(g, '6', hs.x, hs.y, tl - 0.78, 104, ['#ffe0e0', '#ff5a5a']); }
  finish(tl, T);
};
// ---------------------------------------------------------------- s009: Dex works the heavy bag in his new red gloves; his father films (level camera)
const SG_BAG_HITS = [[0.15, 'handB'], [0.45, 'handB'], [0.75, 'handB'], [1.05, 'handB']];   // jab, jab, jab, hard straight (all with the lead hand: the rear glove stays at the cheek)
function sgStrikeK(t, hits, lead = 0.1, back = 0.16) {   // strike envelope 0..1: 2-frame snap out, short hold, ease back
  for (const [th, hand] of hits) { const d = t - th; if (d > -lead && d < back + 0.08) {
    const k = d < -0.067 ? 0 : d < 0 ? (d + 0.067) / 0.067 : d < 0.08 ? 1 : 1 - eio((d - 0.08) / back); return { k: clamp(k, 0, 1), hand, d, th }; } }
  return { k: 0, hand: null, d: 9, th: null };
}
SHOT.c02_s009 = (tl, sh, T) => {
  const mood = 'evening'; gymInLight({ mood });
  camTo({ x: 215 + tl * 6, y: 700, z: 2.05 + tl * 0.03 });
  const hit = sgStrikeK(tl, SG_BAG_HITS), last = SG_BAG_HITS.filter(([th]) => th <= tl).at(-1), bo = { mood, bagHit: last ? T - tl + last[0] : null, bagDir: 1, bagAmp: 0.03 };
  let bagPt = null; const Dx = 56, bag = GYM_IN.bagAt(T, bo), bob = Math.sin(tl * 9) * 0.008;
  const q = { hx: -0.01, hy: -0.42 + bob, lean: 0.24, fFx: -0.13, fBx: 0.13, hFx: 0.05, hFy: -0.8, hBx: 0.2, hBy: -0.73, tilt: 0.03 };   // rear glove by the cheek, lead glove out at chin height
  const D = sgFig('dex13', Dx, 0, q, { emo: 'sgGrim', yaw: 0.2, gaze: [0.6, 0.1], pose: { gloves: 'dex', armFOver: true, armBOver: true } });
  if (hit.hand) {   // aim at the bag's surface at shoulder height
    const yW = D.y - 0.66 * D.s, B = GYM_IN.bag, p1 = gymInP(B.x, GYM_IN.FL, B.z), ySet = GYM_IN.FL - (p1.y - yW) / p1.s, xs = B.x + Math.sin(bag.a) * (ySet - GYM_IN.CEIL) - B.r * 0.92;
    bagPt = P(gymInP(xs, ySet, B.z).x, yW); const tl0 = sgLocal(D, P(bagPt.x - 0.04 * D.s, yW)), tgt = P(tl0.x * 1.1, tl0.y);   // the slight yaw foreshortens the arm's screen reach
    const pq = toPose(Object.assign({}, q, { lean: q.lean + 0.3 * hit.k, hx: q.hx }), {}), shp = rigShoulder(pq, hit.hand), a = P(shp.x + 0.33, shp.y + 0.015);   // a straight arm; Dx puts the glove on the bag (tgt only for reference)
    q.lean += 0.3 * hit.k; q.hx += 0.0 * hit.k; const hk = hit.hand === 'handB' ? ['hBx', 'hBy'] : ['hFx', 'hFy']; q[hk[0]] = lerp(q[hk[0]], a.x, hit.k); q[hk[1]] = lerp(q[hk[1]], a.y + (hit.hand === 'handF' ? 0.04 : 0), hit.k);
    }
  const D2 = sgFig('dex13', Dx, 0, q, { emo: hit.k > 0.5 ? 'angry' : 'sgGrim', yaw: 0.2, gaze: [0.6, 0.1], pose: { gloves: 'dex', armFOver: true, armBOver: true } });
  const Fa = sgFig('dex_father', 560, 90, { hy: -0.462, lean: 0.05, fFx: -0.08, fBx: 0.08, hFx: -0.02, hFy: -0.44, hBx: 0.27, hBy: -0.84, tilt: 0.04 + Math.sin(tl * 2) * 0.01 }, { mir: true, emo: 'smug', yaw: 0.3, gaze: [0.95, 0.15], phone: 'B', film: false, armBOver: true });
  const O = [0, 2].map(k => sgSkip(OLD[k], OLD_POS[k][0] - 120 + k * 260, 520, tl + k, { rate: 0.55, ph: k, emo: 'sgEasy' }));
  if (reg('s009', [['dex13', D2], ['dex_father', Fa]], { noClash: true, hit: hit.k > 0.9 })) return;
  for (const F of O) F.blur = 6;
  gymInBG(g, T, bo); drawFigs(g, [...O, Fa, D2], T);
  if (hit.hand && hit.d >= 0 && hit.d < 0.09) { const at = W2S(figWorld(D2, realHand(D2.pose, hit.hand))), bp = P(at.x + 14, at.y); pulseRing(g, bp.x, bp.y, hit.d * 2, 20, 150, '255,230,200', 2, 0.25); dustPuff(g, bp.x + 6, bp.y + 10, hit.d * 3, 0.5); }   // only while the glove is in contact (the hold), at the glove
  if (hit.hand && hit.d > -0.07 && hit.d < 0.3) { const tr = arcPts(qq => { const h = figWorld(D2, P(lerp(0.12, realHand(D2.pose, hit.hand).x, qq), lerp(-0.72, realHand(D2.pose, hit.hand).y, qq))); return W2S(h); }, 0, 1, 6); swoosh(g, tr, Math.max(0, hit.d), '255,215,200', 0.3); }
  gymInFG(g, T, { mood, fgProps: false });
  // phone: a tiny REC glint + beep flash at the start
  if (tl < 0.12) { const p = W2S(figWorld(Fa, realHand(Fa.pose, 'handB'))); g.save(); g.globalCompositeOperation = 'lighter'; star4(g, p.x, p.y - 10, 40 * (1 - tl / 0.12), 'rgba(255,240,240,.9)'); g.restore(); }
  finish(tl, T);
};
// ---------------------------------------------------------------- s011 (merged s011..s012): track gloves -> paid coach on pads -> father filming, 11 - 0 | one Saturday: alone in the ring, waiting
const SG_PAD_HITS = [[0.25, 'handB'], [0.55, 'handB'], [0.82, 'handF'], [1.3, 'handB'], [1.56, 'handF'], [2.0, 'handB'], [2.25, 'handB'], [2.5, 'handF']];
const SG_PADS = { dx: 520, cx: 520 + 0.66 * KID_S, z: 40 };
function sgPadScene(tl) {
  const hit = sgStrikeK(tl, SG_PAD_HITS), bob = Math.sin(tl * 10) * 0.008;
  // the coach: pads up at a kid's head height, he gives a little "push" into each punch (recoil on contact)
  const rc = hit.hand && hit.d >= 0 && hit.d < 0.12 ? (1 - hit.d / 0.12) * 0.025 : 0;
  const cq = { hy: -0.43, lean: 0.12, fFx: -0.12, fBx: 0.12, hFx: 0.24 - (hit.hand === 'handF' ? rc : 0), hFy: -0.66, hBx: 0.27 - (hit.hand === 'handB' ? rc : 0), hBy: -0.8, tilt: 0.08 };
  const Cm = sgFig('cornerman', SG_PADS.cx, SG_PADS.z, cq, { mir: true, emo: 'sgEasy', yaw: 0.45, gaze: [0.4, 0.4], pose: { handFx: sgPadFx, armFOver: true, armBOver: true } });
  const q = { hx: 0.02, hy: -0.43 + bob, lean: 0.12, fFx: -0.14, fBx: 0.14, hFx: 0.14, hFy: -0.76, hBx: 0.22, hBy: -0.8, tilt: 0.03 };
  const pad = w => sgLocal(DEXP(), figWorld(Cm, add(realHand(Cm.pose, w), P(0.04, 0))));
  function DEXP() { const p = gymInPlace(SG_PADS.dx, SG_PADS.z, false); return { x: p.x, y: p.y, s: KID_S * p.k, mir: false }; }
  if (hit.hand) { const tg = pad(hit.hand), pq = toPose(Object.assign({}, q, { lean: q.lean + 0.12 * hit.k, hx: q.hx + 0.03 * hit.k }), {}), a = sgAim(pq, hit.hand, tg);
    q.lean += 0.12 * hit.k; q.hx += 0.03 * hit.k; const hk = hit.hand === 'handB' ? ['hBx', 'hBy'] : ['hFx', 'hFy']; q[hk[0]] = lerp(q[hk[0]], a.x, hit.k); q[hk[1]] = lerp(q[hk[1]], a.y, hit.k); }
  const D = sgFig('dex13', SG_PADS.dx, SG_PADS.z, q, { emo: hit.k > 0.4 ? 'angry' : 'sgGrim', yaw: 0.45, gaze: [0.6, 0.0], pose: { gloves: 'dex', armFOver: true, armBOver: true } });
  return { D, Cm, hit };
}
SHOT.c02_s011 = (tl, sh, T) => {
  const i = tl < 3.26 ? 0 : 1, lt = tl - (i ? 3.26 : 0);
  if (i === 0) {
    const mood = 'evening'; gymInLight({ mood });
    const { D, Cm, hit } = sgPadScene(tl);
    const Fa = sgFig('dex_father', 950, -60, { hy: -0.462, lean: 0.05, fFx: -0.08, fBx: 0.08, hFx: -0.02, hFy: -0.44, hBx: 0.27, hBy: -0.84, tilt: 0.04 }, { mir: true, emo: 'smug', yaw: 0.3, gaze: [0.95, 0.15], phone: 'B', film: false, armBOver: true });   // phone out in front of his eyes, its back to Dex; he watches the screen; free arm hangs
    const gl = W2S(figWorld(Cm, realHand(Cm.pose, 'handB'))), u = eio(seg(lt, 0.15, 2.55));
    const path = [P(SG_PADS.dx + 0.42 * KID_S, 590), P(SG_PADS.cx + 10, 520), P(950 - 60, 520)];
    const cp = u < 0.5 ? lerpP(path[0], path[1], eio(u * 2)) : lerpP(path[1], path[2], eio(u * 2 - 1));
    camTo({ x: cp.x, y: cp.y + 30, z: lerp(3.0, 2.35, u) });
    if (reg('s011', [['dex13', D], ['cornerman', Cm], ['dex_father', Fa]], { noClash: true, hit: hit.k > 0.9 })) return;
    gymInBG(g, T, { mood });
    drawFigs(g, [Cm, D, Fa], T);
    if (hit.hand && hit.d >= 0 && hit.d < 0.25) { const at = W2S(figWorld(D, realHand(D.pose, hit.hand))); impactFX(g, hit.d * 1.4, P(at.x + 20, at.y), 0.22); pulseRing(g, at.x + 20, at.y, hit.d, 20, 160, '255,236,200', 2, 0.3); }
    if (hit.hand && hit.d > -0.07 && hit.d < 0.3) { const e = realHand(D.pose, hit.hand), tr = arcPts(qq => W2S(figWorld(D, P(lerp(0.14, e.x, qq), lerp(-0.74, e.y, qq) - Math.sin(qq * Math.PI) * 0.02))), 0, 1, 6); swoosh(g, tr, Math.max(0, hit.d), '255,200,190', 0.3); }
    gymInFG(g, T, { mood, fgProps: false });
    finish(tl, T);
    const ps = W2S(P(950 - 170, 400)); sgPop(g, '11 – 0', ps.x, ps.y, lt - 2.8, 120, ['#ffe8e8', '#ff4a4a']);
    return;
  }
  // ONE SATURDAY: day light; Dex alone in the ring, bouncing, staring at the closed door; coach and father on their phones
  const mood = 'day'; gymInLight({ mood });
  camTo({ x: 720 + lt * 8, y: 560, z: 1.0 + lt * 0.01 });
  const D = sgMc('dex13', 1640, 200, 'kirito_guard', mcLoop('kirito_guard', lt * 0.9 + 0.5, 0.1, 3.8), { mir: true, emo: 'sgGrim', yaw: 0.4, gaze: [0.7, 0.05], pose: { gloves: 'dex' }, armFOver: true, armBOver: true }, true);
  const Cm = sgFig('cornerman', SAT_CM[0], SAT_CM[1], { hy: -0.462, lean: 0.06, fFx: -0.06, fBx: 0.08, hFx: 0.14, hFy: -0.62, hBx: 0.2, hBy: -0.6, tilt: 0.22 }, { emo: 'sgPhone', yaw: 0.3, phone: 'B', armBOver: true, armFOver: true });
  Cm.after = c => sgPhoneGlow(c, Cm, 'handB', 0.5);
  const Fa = sgFig('dex_father', SAT_FA[0], SAT_FA[1], { hy: -0.462, lean: 0.04, fFx: -0.08, fBx: 0.08, hFx: 0.0, hFy: -0.48, hBx: 0.18, hBy: -0.62, tilt: 0.2 }, { emo: 'sgPhone', yaw: 0.35, phone: 'B', armBOver: true });
  Fa.after = c => sgPhoneGlow(c, Fa, 'handB', 0.5);
  const N = sgNana(lt + 2, { front: true });
  if (reg('s012', [['dex13', D], ['cornerman', Cm], ['dex_father', Fa], ['nana', N]], { noClash: true })) return;
  gymInBG(g, T, { mood, door: 0 }); drawFigs(g, [D, N, Fa, Cm], T); gymInFG(g, T, { mood, fgProps: false });
  finish(tl, T);
};

// ---------------------------------------------------------------- the Saturday: positions
const SAT_KIR = [430, 60];                          // Kirito sweeps in front of the mat
const SAT_FA = [700, -90], SAT_CM = [880, -20];    // the father and the coach by the ring steps
const RG = { z: 100, xK: 1640, xD: 1640 + 0.8 * KID_S };   // fighters on the canvas (gap 0.65 x height)
// ---------------------------------------------------------------- s013 (merged s013..s015): the coach points the pads at Kirito | the ring looks huge | through the ropes
// Kirito's climb, keyed in world px at depth z = 220: feet plant on the three treads and the apron, he ducks under the top rope
const CLB_Z = 220;
const CLB_FB = [[0, 955, 900], [0.15, 955, 900], [0.35, 1024, 877], [0.55, 1024, 877], [0.75, 1084, 831], [1.0, 1084, 831]];
const CLB_FF = [[0, 905, 900], [0.35, 905, 900], [0.55, 1050, 854], [0.75, 1050, 854], [0.95, 1102, 831]];   // ends with both feet on the top tread, left of the corner post, clear of the ropes
function sgFootAt(K, t) { if (t <= K[0][0]) return { p: P(K[0][1], K[0][2]), air: false };
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [a, ax, ay] = K[i - 1], [b, bx, by] = K[i]; if (ax === bx && ay === by) return { p: P(ax, ay), air: false };
    const u = eio((t - a) / (b - a)); return { p: P(lerp(ax, bx, u), lerp(ay, by, u) - Math.sin(u * Math.PI) * 0.07 * KID_S), air: true }; }
  const L = K.at(-1); return { p: P(L[1], L[2]), air: false }; }
function sgClimber(lt, o = {}) {
  const fb = sgFootAt(CLB_FB, lt), ff = sgFootAt(CLB_FF, lt), S = KID_S;
  const crouch = 0, flinch = lt > 1.24 && lt < 1.45;   // upright the whole way (no folding over)
  const pl = [fb, ff].filter(f => !f.air), baseY = pl.length ? Math.max(...pl.map(f => f.p.y)) : Math.max(fb.p.y, ff.p.y), hipX = (fb.p.x + ff.p.x) / 2 + (0.02 + crouch * 0.05) * S;
  const p = gymInP(hipX, baseY, CLB_Z), k = p.s;
  const loc = w => P((w.x - hipX) / S, (w.y - baseY) / S);
  const lean = 0.12 + crouch * 0.42, hy = -0.44 + crouch * 0.24 + (flinch ? 0.02 : 0);
  const q = { hx: 0, hy, lean, fFx: loc(ff.p).x, fFy: (y => ff.air && Math.abs(y) < 0.004 ? -0.004 : y)(loc(ff.p).y), fBx: loc(fb.p).x, fBy: (y => fb.air && Math.abs(y) < 0.004 ? -0.004 : y)(loc(fb.p).y), tilt: 0.05 + crouch * 0.55 + (flinch ? 0.12 : 0),
    hFx: lean * 0.29 + 0.13, hFy: hy - 0.2 + crouch * 0.04, hBx: lean * 0.29 + 0.2, hBy: hy - 0.3 + crouch * 0.06 };
  if (o.q) { Object.assign(q, o.q); o = Object.assign({}, o); delete o.q; }
  const emo = flinch ? 'closed' : lt > 1.9 ? 'sgScared' : crouch > 0.3 ? 'sgScared' : 'sgScared';
  const F = townFig('kirito13', p.x, p.y, SA * k, q, Object.assign({ emo, yaw: 0.35, gaze: lt > 1.95 ? [-0.6 + Math.sin(lt * 7) * 0.5, -0.2] : [0.6, -0.15], armFOver: true, armBOver: true }, o));
  F.pose = fitLegs(F.pose, 0.97, false); F.par = k; F.wz = CLB_Z; F.noBalance = true;
  F.after = c => { const a = figWorld(F, realHand(F.pose, 'handB')), b = figWorld(F, realHand(F.pose, 'handF')); broomAt(c, a, b, 1.02, F.s); };
  return F;
}
function sgBroomTop(F) { const a = figWorld(F, realHand(F.pose, 'handB')), b = figWorld(F, realHand(F.pose, 'handF')), d = dist(a, b) || 1; return P(a.x - (b.x - a.x) / d * 0.18 * F.s, a.y - (b.y - a.y) / d * 0.18 * F.s); }
SHOT.c02_s013 = (tl, sh, T) => {
  const mood = 'day'; gymInLight({ mood }); const i = tl < 1.8 ? 0 : tl < 3.36 ? 1 : 2, lt = tl - [0, 1.8, 3.36][i];
  if (i === 0) {
    // the coach lifts the pads, looks round, then SNAPS one pad out at Kirito; whip pan; Kirito frozen mid-sweep
    const pt = seg(lt, 0.5, 0.57), up = ss(seg(lt, 0.0, 0.3));
    const cq = { hy: -0.455, lean: 0.06 + pt * 0.08, fFx: -0.08, fBx: 0.1, hFx: lerp(0.06, 0.18, up), hFy: lerp(-0.5, -0.74, up), hBx: lerp(0.12, 0.42, pt) + (1 - pt) * up * 0.12, hBy: lerp(lerp(-0.5, -0.74, up), -0.76, pt), tilt: 0.02 - pt * 0.04 };   // points the mitt out at shoulder height
    const Cm = sgFig('cornerman', SAT_CM[0], SAT_CM[1], cq, { mir: true, emo: lt < 0.42 ? 'sgEasy' : 'smug', yaw: 0.45, gaze: [0.8, -0.1], pose: { handFx: sgPadFx, armFOver: true, armBOver: true } });
    const frz = 0.9, kt = lt < frz ? lt : frz, K = sgSweep('kirito13', SAT_KIR[0], SAT_KIR[1], kt + 3.1, { emo: lt > 1.13 ? 'shocked' : 'calm', yaw: 0.45, gaze: lt > 1.13 ? [0.9, -0.1] : undefined });
    if (lt > 1.13) K.pose.headTilt = (K.pose.headTilt || 0) - 0.1 * ss(seg(lt, 1.13, 1.25));
    const O = [0, 1, 2, 3].map(k => sgSkipStop(k, lt + 3, 4.15 + k * 0.06)); O.forEach(F => F.blur = 4);
    const Fa = sgFig('dex_father', 1040, -50, { hy: -0.462, lean: 0.04, fFx: -0.08, fBx: 0.08, hFx: 0.0, hFy: -0.48, hBx: 0.18, hBy: -0.62, tilt: 0.2 - ss(seg(lt, 0.5, 0.7)) * 0.2 }, { emo: lt > 0.6 ? 'smug' : 'sgPhone', yaw: 0.35, gaze: lt > 0.6 ? [-0.8, 0] : undefined, phone: 'B', armBOver: true });
    const wp = eio(seg(lt, 0.72, 1.05)), cx = lerp(SAT_CM[0] + 30, SAT_KIR[0] + 60, wp);
    camTo({ x: cx, y: lerp(600, 630, wp), z: lerp(1.55, 1.75, wp) + (lt > 1.05 ? (lt - 1.05) * 0.12 : 0) });
    const N = sgNana(lt + 1, { front: true });
    if (reg('s013a', [['cornerman', Cm], ['kirito13', K], ['dex_father', Fa], ['nana', N]], { noClash: true })) return;
    gymInBG(g, T, { mood }); drawFigs(g, [...O, N, K, Fa, Cm], T); gymInFG(g, T, { mood, fgProps: false });
    if (lt > 0.72 && lt < 1.05) streaks(g, lt, 1, 0.55 * Math.sin(Math.PI * seg(lt, 0.72, 1.05)), 7, 40);
    if (lt > 0.5 && lt < 0.85) { const h = W2S(figWorld(Cm, realHand(Cm.pose, 'handB'))); swoosh(g, arcPts(u => W2S(figWorld(Cm, P(lerp(0.22, 0.42, u), lerp(-0.72, -0.76, u)))), 0, 1, 6), lt - 0.57, '255,230,210', 0.3); }
    if (lt > 1.13) { const hs = sgHeadS(K, -0.08); g.setTransform(1, 0, 0, 1, 0, 0); for (let k = 0; k < 3; k++) { const a = -0.9 + k * 0.45, r0 = 150, gr = ss(seg(lt, 1.13, 1.22)) * (1 - ss(seg(lt, 1.45, 1.7)));
      wl(g, 7 * gr, `rgba(255,250,240,${0.9 * gr})`); line2(g, hs.x + Math.cos(a) * r0, hs.y + Math.sin(a) * r0 - 60, hs.x + Math.cos(a) * (r0 + 60), hs.y + Math.sin(a) * (r0 + 60) - 60); } }   // surprise ticks
    finish(tl, T); return;
  }
  if (i === 1) {   // knee height at the ring steps: tilt up the ropes, the ring towers over him
    const u = eio(seg(lt, 0.05, 1.5));
    camTo({ x: lerp(1000, 1030, u), y: lerp(645, 660, u), z: lerp(2.9, 3.0, u) });   // medium shot: head on the upper third, the corner post and ropes tower at the right
    const K = sgClimber(0, { emo: 'sgScared', gaze: [0.5, -0.75], q: { hBx: 0.15, hBy: -0.58, hFx: 0.25, hFy: -0.44 } });   // clutches the broom low in front of his belly, slanted forward (not a staff) K.pose.headTilt = -0.15;
    if (reg('s014', [['kirito13', K]])) return;
    gymInBG(g, T, { mood, low: true }); drawFigs(g, [K], T); gymInFG(g, T, { mood, low: true, fgProps: false });
    const hs = sgHeadS(K, 0); sweatBeads(g, hs.x - 30, hs.y - 20, 60, 5, lt * 0.4, 0.9 * ss(seg(lt, 0.6, 0.9)));
    finish(tl, T); return;
  }
  // wide: up the steps, under the top rope; the broom handle knocks the rope; the old men drop their ropes to watch
  camTo({ x: 905 + lt * 6, y: 615, z: 1.2 });
  const K = sgClimber(lt), O = [0, 1, 2, 3].map(k => sgSkipStop(k, lt + 6, 6.55 + k * 0.08, { pos: [[0, 230], [270, 70], [290, 280], [520, 120]][k] }));
  const Fa = sgFig('dex_father', 705, -90, { hy: -0.462, lean: 0.04, fFx: -0.08, fBx: 0.08, hFx: 0.0, hFy: -0.48, hBx: 0.2, hBy: -0.74, tilt: 0.0 }, { emo: 'smug', yaw: 0.35, gaze: [0.6, -0.2], phone: 'B', film: true, armBOver: true });
  const Cm = sgFig('cornerman', 870, 10, { hy: -0.455, lean: 0.06, fFx: -0.08, fBx: 0.1, hFx: 0.1, hFy: -0.55, hBx: 0.14, hBy: -0.56, tilt: 0.02 }, { emo: 'smug', yaw: 0.35, gaze: [0.6, -0.2], pose: { handFx: sgPadFx } });
  const D = sgMc('dex13', RG.xD, RG.z, 'kirito_guard', mcLoop('kirito_guard', lt * 0.8 + 1.5, 0.1, 3.8), { mir: true, emo: 'smug', yaw: 0.4, gaze: [0.6, 0.1], pose: { gloves: 'dex' }, armFOver: true, armBOver: true }, true);
  if (reg('s015', [['kirito13', K], ['dex13', D], ['dex_father', Fa], ['cornerman', Cm], ...O.map((F, k) => [OLD[k], F])], { noClash: true })) return;
  const S = gymInBuild(mood); gymInBG(g, T, { mood });
  drawFigs(g, [...O, D, Cm, Fa], T);
  // the near half of the left-side ropes passes in front of him; the top rope jiggles after the broom knocks it
  const tb = 1.26, wob = lt > tb ? Math.exp(-(lt - tb) * 5) * Math.sin((lt - tb) * 38) : 0, R = GYM_IN.ring;
  R.ropes.forEach((h, j) => { const pts = []; for (let n = 0; n <= 14; n++) { const u = n / 14, z = lerp(CLB_Z - 10, R.z0, u), sag = Math.sin(lerp(0.33, 1, u) * Math.PI) * 9 + (j === 2 ? wob * 14 * Math.sin(lerp(0.33, 1, u) * Math.PI) : 0); pts.push(gymInScr(R.x0, GYM_IN.FL - GYM_IN.RH - h + sag, z)); }
    gymInRope(g, pts, 11, S.pr.ropeL, 20 + j); });
  drawFigs(g, [K], T);   // he stands outside the ropes: they pass behind his head, not across his face
  if (lt > tb - 0.02 && lt < tb + 0.4) { const bt = W2S(sgBroomTop(K), K.par); pulseRing(g, bt.x, bt.y, lt - tb, 10, 90, '255,245,225', 2, 0.35); star4(g, bt.x, bt.y, 34 * (1 - seg(lt, tb, tb + 0.15)), 'rgba(255,250,235,.9)'); }
  gymInFG(g, T, { mood, fgProps: false });
  finish(tl, T);
};

// ---------------------------------------------------------------- the spar (s016a..e): Kirito (left, huge old gloves) vs Dex (right, red gloves)
const KG = { hx: 0, hy: -0.43, lean: 0.06, fFx: -0.13, fBx: 0.12, hFx: 0.13, hFy: -0.76, hBx: 0.21, hBy: -0.8, tilt: 0.04 };          // clumsy guard: gloves too low, elbows out
const KDUCK = { hx: 0.0, hy: -0.27, lean: 0.34, fFx: -0.15, fBx: 0.14, hFx: 0.1, hFy: -0.56, hBx: 0.2, hBy: -0.66, tilt: 0.16 };   // flinch: knees fold, chin down, eyes shut
const DG = { hx: 0.0, hy: -0.43, lean: 0.1, fFx: -0.13, fBx: 0.15, hFx: 0.12, hFy: -0.7, hBx: 0.22, hBy: -0.72, tilt: -0.02 };       // cocky low guard
const KPOSE = { gloves: 'old', gloveZF: 0.55, gloveZB: 0.55, armFOver: true, armBOver: true };
function sgKir(q, o = {}) { const F = sgFig('kirito13', RG.xK, RG.z, q, Object.assign({ yaw: 0.4, emo: 'sgScared', gaze: [0.7, 0] }, o, { pose: Object.assign({}, KPOSE, o.faceFn ? { faceFn: o.faceFn } : {}, o.pose || {}) }), true); return F; }
function sgDex(q, o = {}) { const F = sgFig('dex13', RG.xD + (o.dx || 0), RG.z, q, Object.assign({ mir: true, yaw: 0.45, emo: 'smug', gaze: [0.7, 0.1] }, o, { pose: Object.assign({ gloves: 'dex', armFOver: true, armBOver: true }, o.faceFn ? { faceFn: o.faceFn } : {}, o.pitch ? { pitch: o.pitch } : {}, o.pose || {}) }), true); return F; }
const sgKirFace = () => figWorld(sgKir(KG), add(rigHead(sgKir(KG).pose), P(0.1, 0.0)));   // where his face is when he stands in guard
// Dex's jab: the far arm (shoulder in front of the neck) straight at the standing face
const SG16B_DX = -0.09 * KID_S;   // s016b: Dex presses in, so the jabs really sail over the ducked head
function sgDexJab(k, q0 = DG, dx = 0) { const q = Object.assign({}, q0, { lean: q0.lean + 0.42 * k, hx: q0.hx });   // the torso goes forward over the front knee: the gap is wide
  const D0 = sgDex(q, { dx }), tg = sgLocal(D0, sgKirFace()), a = sgReach(D0.pose, 'handB', sgAim(D0.pose, 'handB', P(tg.x, tg.y - 0.1)), 1.2); q.hBx = lerp(q0.hBx, a.x, k); q.hBy = lerp(q0.hBy, a.y, k); return q; }
// Dex's big right: chambered beside his own ear (wind-up past the ear), it fires over the top where Kirito's head used to be
const DEX_SH = [-0.035, 0.03];
function sgDexRight(wk, k) {   // wk: wind-up 0..1, k: the throw 0..1
  const q = Object.assign({}, DG); q.lean += -0.1 * wk + 0.3 * k; q.hx += -0.03 * wk + 0.08 * k; q.tilt = -0.02 + 0.05 * wk - 0.04 * k; q.hy += 0.02 * k;
  const D0 = sgDex(q, { pose: { shBOff: DEX_SH } }), hd = rigHead(D0.pose), ch = add(hd, P(-0.07, 0.13));   // chambered low at the cheek / jaw, elbow down
  const end = add(sgLocal(D0, sgKirFace()), P(0.0, -0.42)), mid = P(hd.x + 0.32, hd.y + 0.2);   // out under his own chin first, then up and over   // over the top of his head
  const tg = k <= 0 ? lerpP(P(q.hBx, q.hBy), ch, wk) : (u => P(lerp(lerp(ch.x, mid.x, u), lerp(mid.x, end.x, u), u), lerp(lerp(ch.y, mid.y, u), lerp(mid.y, end.y, u), u)))(k);
  const a = sgReach(D0.pose, 'handB', sgAim(D0.pose, 'handB', tg), 1.18); q.hBx = a.x; q.hBy = a.y;
  q.hFx = q.hx + q.lean * 0.29 + 0.06 + 0.06 * (1 - k); q.hFy = q.hy - 0.28 + 0.06 * k;   // the near glove stays at his chin, drops as he commits
  return q;
}
// Kirito's flinch FORWARD: eyes squeezed, he lunges in and down; the oversized far glove shoots out and meets Dex's nose
function sgKirLunge(kf, noseW) {
  const q = mixQ(KG, { hx: 0.04, hy: -0.4, lean: 0.26, fFx: -0.13, fBx: 0.12, hFx: 0.16, hFy: -0.74, hBx: 0.34, hBy: -0.86, tilt: 0.08 }, ss(kf));
  if (noseW) { const K0 = sgKir(q), tg = sgLocal(K0, noseW), gr = 0.06 * 1.55, a = sgAim(K0.pose, 'handB', P(tg.x - gr * 0.85, tg.y + 0.01)); q.hBx = lerp(q.hBx, a.x, EASE.in(kf)); q.hBy = lerp(q.hBy, a.y, EASE.in(kf)); }
  return q;
}
function sgDexNose(D) { const hc = rigHead(D.pose); return figWorld(D, P(hc.x + 0.135 * 0.97, hc.y + 0.025)); }
function sgRingBG(T, o = {}) { gymInBG(g, T, Object.assign({ mood: 'day' }, o)); }
function sgOldWatch(lt) { return [0, 1, 2, 3].map(k => { const F = sgFig(OLD[k], 1000 - k * 120, -260 + k * 40, { hy: -0.45, lean: 0.06, fFx: -0.05, fBx: 0.06, hFx: 0.12 + k * 0.02, hFy: -0.6, hBx: 0.18, hBy: -0.62, tilt: -0.06 }, { emo: 'sgLook', yaw: 0.3, gaze: [0.6, -0.3] }); F.blur = 6; return F; }); }

// s016a: an old man takes the broom over the rope and slaps the huge old gloves shut; Kirito turns to Dex with a clumsy guard
const SG16A = { cam: 900, kx: 1250, ox: 1050, z: 300 };   // along the left side ropes, deeper than the corner post (the post stays out from between them)
SHOT.c02_s016a = (tl, sh, T) => {
  gymInLight({ mood: 'day' });
  camTo({ x: SG16A.cam + 60, y: 610, z: 2.25 + tl * 0.05 });
  const turn = tl >= 0.3, rise = ss(seg(tl, 0.32, 0.55));
  const qk = turn ? mixQ({ hx: 0, hy: -0.44, lean: 0.04, fFx: -0.12, fBx: 0.1, hFx: 0.1, hFy: -0.56, hBx: 0.16, hBy: -0.58, tilt: 0.02 }, Object.assign({}, KG, { hFx: 0.07, hBx: 0.13, hBy: -0.82 }), rise)   // scared guard tucked close (clear of the corner post)
                  : { hx: 0, hy: -0.44, lean: 0.12, fFx: -0.1, fBx: 0.12, hFx: 0.3, hFy: -0.62, hBx: 0.34, hBy: -0.64, tilt: 0.12 };
  const K = sgFig('kirito13', SG16A.kx, SG16A.z, qk, { mir: !turn, yaw: 0.4, emo: turn ? 'sgScared' : 'sgLook', gaze: turn ? [0.8, 0] : [0.6, 0.4], pose: KPOSE }, true);
  // the old man (bald, white beard) outside the ropes: one hand on the glove's strap, the other carries the broom away
  const gW = figWorld(K, realHand(K.pose, 'handB')), O2 = sgFig('old2', SG16A.ox, SG16A.z, {}, {});
  const tgt = turn ? P(0.24, -0.62) : add(sgLocal(O2, gW), P(-0.04, 0.02)), pat = !turn && tl > 0.12 ? Math.abs(Math.sin((tl - 0.12) * 26)) * 0.03 : 0;
  const bro = ss(seg(tl, 0, 0.35));
  const qo = { hy: -0.45, lean: 0.14, fFx: -0.08, fBx: 0.1, hBx: tgt.x, hBy: tgt.y - pat, hFx: 0.0, hFy: -0.5, tilt: 0.05 };   // broom tucked under the near arm, the free (far) hand holds the glove's strap out over the top rope
  const O = sgFig('old2', SG16A.ox, SG16A.z, qo, { emo: 'joy', yaw: 0.35, gaze: [0.5, -0.3], armFOver: true, armBOver: true });
  O.after = c => { const h = figWorld(O, realHand(O.pose, 'handF')), pit = figWorld(O, P(0.08, -0.68)); broomAt(c, pit, h, 0.95, O.s * 0.82); };   // shaft under the armpit, head down behind him
  if (reg('s016a', [['kirito13', K], ['old2', O]], { noClash: true, snap: tl > 0.28 && tl < 0.36 })) return;
  sgRingBG(T); drawFigs(g, [O, K], T); gymInFG(g, T, { mood: 'day', fgProps: false });
  if (tl < 0.2) { const p = W2S(gW); pulseRing(g, p.x, p.y, tl, 16, 110, '255,240,220', 2, 0.25); }
  if (turn && tl < 0.42) swoosh(g, arcPts(u => W2S(figWorld(K, P(0.2 - 0.4 * u, -0.7))), 0, 1, 6), tl - 0.3, '230,215,255', 0.2);
  finish(tl, T);
};
// s016b: three lazy jabs; each time he flinches down with his eyes squeezed shut and the jab sails over; Dex cocks the big right
const SG_JABS = [[0.2, 'handB'], [0.54, 'handB'], [0.88, 'handB']];
function sgDuck(t) { let d = 0; for (const [th] of SG_JABS) d = Math.max(d, ss(seg(t, th - 0.11, th - 0.04)) * (1 - ss(seg(t, th + 0.12, th + 0.28)))); return d; }
SHOT.c02_s016b = (tl, sh, T) => {
  gymInLight({ mood: 'day' });
  const mid = (RG.xK + RG.xD) / 2; camTo({ x: mid + 10, y: 585, z: 2.15 + tl * 0.04 });
  const j = sgStrikeK(tl, SG_JABS, 0.1, 0.22), wk = ss(seg(tl, 1.0, 1.2)), bob = Math.sin(tl * 11) * 0.01 * (1 - wk);
  let qd = Object.assign({}, DG, { hy: DG.hy + bob }); qd = wk > 0 ? sgDexRight(wk, 0) : sgDexJab(j.k, qd, SG16B_DX);
  const D = sgDex(qd, { dx: SG16B_DX, emo: tl > 0.97 ? 'angry' : 'smug', gaze: [0.7, 0.15], pose: wk > 0 ? { shBOff: DEX_SH, armBOver: true, armBendB: -1 } : {} });
  const dk = sgDuck(tl), K = sgKir(mixQ(KG, KDUCK, dk), dk > 0.25 ? { faceFn: faceHit } : { emo: 'sgScared', gaze: [0.75, 0.05] });
  if (reg('s016b', [['kirito', K], ['dex', D]])) return;
  sgRingBG(T); drawFigs(g, [...sgOldWatch(tl), D, K], T); gymInFG(g, T, { mood: 'day', fgProps: false });
  if (j.hand && j.d > -0.07 && j.d < 0.3) { const e = realHand(D.pose, 'handB'); swoosh(g, arcPts(u => W2S(figWorld(D, P(lerp(0.24, e.x + 0.06, u), lerp(-0.74, e.y, u))), D.par), 0, 1, 6), Math.max(0, j.d), '255,210,200', 0.3); }
  if (dk > 0.6) { const hs = sgHeadS(K, -0.05); g.setTransform(1, 0, 0, 1, 0, 0); for (const s of [-1, 1]) { wl(g, 5, 'rgba(255,255,255,.8)'); line2(g, hs.x + s * 70, hs.y - 70, hs.x + s * 95, hs.y - 100); } }   // flinch ticks
  finish(tl, T);
};
// s016c: slow motion, snap zoom: the big right sails over; his flinch forward pops Dex's nose with the oversized glove; a drop of blood
const SG_HIT = 0.3;
SHOT.c02_s016c = (tl, sh, T) => {
  gymInLight({ mood: 'day' });
  const k = EASE.in(clamp((tl - 0.03) / (SG_HIT - 0.03), 0, 1)), after = Math.max(0, tl - SG_HIT), snapB = ss(clamp(after / 0.25, 0, 1));
  const qd0 = sgDexRight(1 - k, k * 0.85 + 0.15 * clamp(after / 0.2, 0, 1)); const qd = mixQ(qd0, { lean: qd0.lean - 0.24, hx: qd0.hx - 0.05, tilt: -0.3, hy: qd0.hy - 0.01, hBx: 0.24, hBy: -0.62 }, snapB * 0.9);   // head snaps back, the big right flops down
  { const D0 = sgDex(qd, { pose: { shBOff: DEX_SH } }), h0 = D0.pose.handB, a = sgReach(D0.pose, 'handB', h0, 1.18); qd.hBx += a.x - h0.x; qd.hBy += a.y - h0.y; }
  const D = sgDex(qd, { emo: tl < SG_HIT ? 'angry' : 'shocked', faceFn: tl >= SG_HIT && tl < SG_HIT + 0.07 ? faceHit : sgBloodFace(after * 3), pose: { shBOff: DEX_SH, armBOver: true, armBendB: -1, pitch: -0.25 * snapB } });
  const nose = sgDexNose(sgDex(sgDexRight(0, 0.85)));   // where his nose is at the moment of contact
  const kf = clamp((tl - 0.03) / (SG_HIT - 0.03), 0, 1), K = sgKir(sgKirLunge(kf, nose), { faceFn: faceHit });
  const contact = W2S(nose, D.par);
  const cz = lerp(2.3, 3.3, EASE.out(clamp(tl / 0.1, 0, 1))) + tl * 0.15; camTo({ x: (RG.xK + RG.xD) / 2 + 20, y: 470, z: cz });
  if (after < 0.2 && tl >= SG_HIT) { const a = 14 * Math.exp(-after * 12), r = rng(Math.floor(tl * 30)); CAM.sx += (r() - 0.5) * 2 * a; CAM.sy += (r() - 0.5) * 2 * a; }
  if (reg('s016c', [['kirito', K], ['dex', D]], { hit: tl > SG_HIT - 0.12, noClash: true })) return;
  sgRingBG(T, { dof: 9 }); drawFigs(g, [D, K], T);
  const at = W2S(nose, D.par);
  if (k > 0.5) swoosh(g, arcPts(u => { const Du = sgDex(sgDexRight(1 - u, u * 0.85), { pose: { shBOff: DEX_SH, armBendB: -1 } }); return W2S(figWorld(Du, realHand(Du.pose, 'handB')), D.par); }, Math.max(0.4, k - 0.45), k, 8), Math.max(0, tl - SG_HIT) * 0.5, '255,200,200', 0.45);
  if (tl >= SG_HIT) { const nn = W2S(sgDexNose(D), D.par);   // the burst rides on his nose as the head snaps back, and is gone after 2 frames
    if (after < 0.07) impactFX(g, after * 0.6, nn, 0.45); if (after < 0.2) pulseRing(g, nn.x, nn.y, after * 0.7, 20, 260, '255,245,230', 3, 0.5);
    // the drop of blood: leaves the nose, turns slowly in the air (slow motion), with two specks
    for (const [vx, vy, r, dl] of [[260, -320, 11, 0], [180, -420, 5, 0.03], [320, -230, 4, 0.05]]) { const tt = Math.max(0, after - dl), x = at.x + vx * tt, y = at.y + vy * tt + 600 * tt * tt;
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(x, y); g.rotate(Math.atan2(vy + 1200 * tt, vx) + Math.PI / 2); g.beginPath(); g.moveTo(0, -r * 1.8); g.quadraticCurveTo(r, -r * 0.2, r * 0.9, r * 0.3); g.arc(0, r * 0.3, r * 0.9, 0, Math.PI); g.quadraticCurveTo(-r, -r * 0.2, 0, -r * 1.8);
      g.fillStyle = '#d0182a'; g.fill(); wl(g, 2.5, '#4a0610'); g.stroke(); g.beginPath(); g.arc(-r * 0.3, r * 0.1, r * 0.25, 0, 7); g.fillStyle = 'rgba(255,230,230,.9)'; g.fill(); g.restore(); } }
  if (tl < SG_HIT) speedLines(g, at.x, at.y, 0.25 * k, 21, tl, 420);
  finish(tl, T);
  const f = Math.round((tl - SG_HIT) * 30); if (f === 0 || f === 1) { impactFrame(g, f, at.x, at.y, tl); letterbox(); }
};
// s016d: the father lowers the phone and laughs out loud (mocap laugh: he doubles over)
function sgFatherLaugh(t, x, z, o = {}) {   // hand-keyed laugh (the mocap one squatted): upright, shoulders shake, torso pumps forward, free arm hanging, phone lowered
  const low = ss(seg(t, 0.0, 0.2)), pump = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI * 2.6), shake = Math.sin(t * 2 * Math.PI * 7.5) * 0.006;
  const q = { hx: 0.01 * pump, hy: -0.45 + shake, lean: 0.04 + 0.1 * pump * low, fFx: -0.06, fBx: 0.06, tilt: lerp(0.0, -0.14 + 0.2 * pump, low),
    hFx: lerp(0.06, -0.02, low), hFy: lerp(-0.56, -0.43, low),   /* the free arm hangs at his side */ hBx: lerp(0.2, 0.2, low), hBy: lerp(-0.86, -0.55, low) + shake };
  return sgFig('dex_father', x, z, q, Object.assign({ emo: 'joy', yaw: 0.4, phone: 'B', armBOver: true }, o));
}
SHOT.c02_s016d = (tl, sh, T) => {
  gymInLight({ mood: 'day' });
  camTo({ x: SAT_FA[0] + 60, y: 600, z: 2.35 + tl * 0.08 });
  const Fa = sgFatherLaugh(tl, SAT_FA[0], SAT_FA[1], { emo: tl < 0.07 ? 'shocked' : 'joy' });
  const Cm = sgFig('cornerman', 515, 10, { hy: -0.455, lean: 0.06, fFx: -0.08, fBx: 0.1, hFx: 0.12, hFy: -0.56, hBx: 0.16, hBy: -0.6, tilt: 0.0 }, { emo: 'shocked', yaw: 0.35, gaze: [0.7, -0.3], pose: { handFx: sgPadFx } }); Cm.blur = 3;
  if (reg('s016d', [['dex_father', Fa]])) return;
  sgRingBG(T); drawFigs(g, [Cm, Fa], T); gymInFG(g, T, { mood: 'day', fgProps: false });
  // the laugh shakes out of him: little "HA" ticks off the mouth
  const hs = sgHeadS(Fa, 0.05); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let n = 0; n < 3; n++) { const a = seg(tl, 0.08 + n * 0.14, 0.4 + n * 0.14); if (a <= 0 || a >= 1) continue; const x = hs.x + 190 + a * 130, y = hs.y - 60 - n * 50 - a * 40;   // clear of his eyes
    g.save(); g.translate(x, y); g.rotate(-0.2 + n * 0.15); g.font = '900 64px "Helvetica Neue", Helvetica, Inter, sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = `rgba(20,10,14,${1 - a})`; g.strokeText('HA', 0, 0); g.fillStyle = `rgba(255,240,215,${1 - a})`; g.fillText('HA', 0, 0); g.restore(); }
  finish(tl, T);
};
// s016e: just above Dex, close: he stares at his father, blood on his lip, half his face in shadow
SHOT.c02_s016e = (tl, sh, T) => {
  gymInLight({ mood: 'day' });
  const q = Object.assign({}, DG, { lean: 0.02, hx: -0.02, tilt: 0.16 + Math.sin(tl * 40) * 0.004, hFx: 0.16, hFy: -0.62, hBx: 0.2, hBy: -0.6 });
  const D = sgDex(q, { emo: 'sgStung', faceFn: sgBloodFace(1), gaze: [0.75, 0.55], pitch: 0.18 });
  D.pose.pitch = 0.18;
  const hd = figWorld(D, rigHead(D.pose)); camTo({ x: hd.x - 40, y: hd.y + 30, z: 4.1 + tl * 0.12, rot: 0.03 });
  if (reg('s016e', [['dex', D]])) return;
  sgRingBG(T, { dof: 14 }); drawFigs(g, [D], T);
  // half the face in shadow (the light comes from the windows behind him)
  const c = W2S(hd, D.par); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); const gr = g.createLinearGradient(c.x - 260, 0, c.x + 120, 0);
  gr.addColorStop(0, 'rgba(10,6,14,0)'); gr.addColorStop(0.55, 'rgba(10,6,14,0)'); gr.addColorStop(1, 'rgba(10,6,14,.62)'); g.fillStyle = gr; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore();
  { const e = W2S(P(hd.x + 0.14 * D.s, hd.y), D.par), R = Math.abs(e.x - c.x);   // a hard terminator across the face: the far half really in shadow (eyes included)
    g.save(); g.beginPath(); g.arc(c.x, c.y, R, 0, 7); g.clip(); const t2 = g.createLinearGradient(c.x - R, 0, c.x + R, 0);
    t2.addColorStop(0, 'rgba(6,4,10,0)'); t2.addColorStop(0.42, 'rgba(6,4,10,0)'); t2.addColorStop(0.52, 'rgba(6,4,10,.8)'); t2.addColorStop(1, 'rgba(6,4,10,.88)'); g.fillStyle = t2; g.fillRect(c.x - R, c.y - R, 2 * R, 2 * R);
    g.restore(); }
  finish(tl, T);
};
// s017 (merged s017..s018): life back to normal | ECU Dex's eyes, the father laughing out of focus behind; the laugh echoes
SHOT.c02_s017 = (tl, sh, T) => {
  gymInLight({ mood: 'day' }); const i = tl < 1.76 ? 0 : 1, lt = tl - (i ? 1.76 : 0);
  if (i === 0) {
    camTo({ x: 900 + tl * 10, y: 575, z: 1.02 });
    const O = [0, 1, 2, 3].map(k => sgSkip(OLD[k], [180, 60, 290, 455][k], [240, 170, 310, 260][k], tl + k, { rate: [1.5, 1.7, 1.4, 1.8][k], amp: [1.6, 1.4, 1.7, 1.5][k], ph: k * 1.9, emo: 'sgEasy', yaw: 0.35, k }));   // back to normal: real skipping
    const K = sgSweep('kirito13', 300, -200, tl + 1.0, { emo: 'calm', yaw: 0.35, mir: true });   // back to sweeping, front left on the open floor, in front of (not between) the old men
    const D = sgDex(Object.assign({}, DG, { hy: -0.43, lean: 0.02, hFx: 0.1, hFy: -0.5, hBx: 0.14, hBy: -0.52, tilt: 0.1 }), { emo: 'sgRage', faceFn: sgBloodFace(1), gaze: [0.8, 0.5], dx: -190 });
    const Fa = sgFatherLaugh(tl + 0.6, SAT_FA[0], SAT_FA[1], { emo: 'joy' });
    const Cm = sgFig('cornerman', SAT_CM[0], SAT_CM[1], { hy: -0.462, lean: 0.06, fFx: -0.06, fBx: 0.08, hFx: 0.14, hFy: -0.62, hBx: 0.2, hBy: -0.6, tilt: 0.22 }, { emo: 'sgPhone', yaw: 0.3, phone: 'B', armBOver: true, armFOver: true });
    const N = sgNana(tl + 4, { front: true });
    if (reg('s017', [['kirito13', K], ['dex13', D], ['dex_father', Fa], ['cornerman', Cm], ['nana', N], ...O.map((F, k) => [OLD[k], F])], { noClash: true })) return;
    sgRingBG(T); drawFigs(g, [...O, D, N, K, Cm, Fa], T); gymInFG(g, T, { mood: 'day', fgProps: false }); finish(tl, T); return;
  }
  if (QA_MODE) return;
  // ECU: Dex's eyes fill the right of the frame; far behind, out of focus, the father still laughing; the laugh rings out and fades
  camTo({ x: SAT_FA[0] + 260, y: 560, z: 2.6 });
  sgRingBG(T, { dof: 18 });
  const Fa = sgFatherLaugh(lt + 1.2, SAT_FA[0], SAT_FA[1], { emo: 'joy' }); Fa.blur = 12;
  drawFigs(g, [Fa], T, { rays: false });
  const hs = sgHeadS(Fa, 0.05); for (let n = 0; n < 3; n++) pulseRing(g, hs.x, hs.y, ((lt + n * 0.6) % 1.8) * 0.5, 40, 700, '255,240,220', 1, 0.9);
  const Sx = 2600 * (1 + 0.06 * eio(lt / 1.9)), q = Object.assign({}, DG, { hFy: -0.46, hBy: -0.46, hFx: 0.06, hBx: 0.1, lean: 0.02, tilt: 0.06 + Math.sin(lt * 31) * 0.003 });
  const D = sgDex(q, { emo: 'sgRage', faceFn: sgBloodFace(1), gaze: [0.85, 0.2] }); const hc = rigHead(D.pose);
  Object.assign(D, { screen: true, s: Sx, x: 1420 + hc.x * Sx, y: 600 - hc.y * Sx, par: 1 }); D.pose.legs = false;
  drawFigs(g, [D], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); const gr = g.createLinearGradient(1450 - 700, 0, 1450 + 700, 0); gr.addColorStop(0, 'rgba(10,6,14,0)'); gr.addColorStop(0.6, 'rgba(10,6,14,0)'); gr.addColorStop(1, 'rgba(10,6,14,.55)');
  g.globalCompositeOperation = 'multiply'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  finish(tl, T);
};
