// =================== c13 shots: the morning after; the photo; he turns round; her face (the first sharp one); the wrap goes to his hands ===================
// Gym = the approved c02 room (../c02/set_gym_in.js): the dusty photo hangs on the back wall at (1690..1770, 420..520), the chalkboard at (1980..2340, 330..570), z = 736.
const SFX = {"c13_s001": [[0, "rope_tap_rhythm", 2], [0, "radio", 0], [0.1, "hop", -10], [0.4, "hop", -10], [0.7, "hop", -10], [1.0, "hop", -10], [1.3, "hop", -10], [1.6, "hop", -10]], "c13_s002": [[0, "radio", -4], [0.2, "paper_rustle", -8]], "c13_s003": [[0, "traffic_distant", 0], [0, "dryer", 0], [0.1, "door", -6], [0.3, "step", -8], [0.7, "step", -8], [1.1, "step", -8]], "c13_s004": [[0, "radio", -6], [0.5, "cloth", -6], [0.7, "squeak", 0], [1.3, "squeak", -4]], "c13_s005": [[0, "radio", -10]], "c13_s008": [[0, "clock_tick", 0], [0, "radio", -12], [0.5, "broom", -10], [3.3, "breath", -14]], "c13_s010": [[0, "radio", -8], [0.2, "cloth", -6], [0.5, "step", -10], [1.2, "step", -12], [1.5, "hard_cut_silence"]], "c13_s011": [[0, "room_tone", 0], [1.2, "breath", -16]], "c13_s012": [[0, "room_tone", 0], [0.1, "hearing_aid_whistle_faint", -6]], "c13_s014": [[0, "room_tone", -4], [0.1, "knot_loosen", 0], [0.6, "cloth", -2], [1.1, "cloth_winding", 0], [1.7, "cloth_winding", -2], [2.3, "knot_tighten", 0]], "c13_s015": [[0, "room_tone", 0], [0.4, "leather", -10], [2.2, "cloth", -10]], "c13_s016": [[0, "room_tone", 0], [0.55, "coin", 0], [1.0, "coin_roll", 0], [2.4, "coin_stop", -6]], "c13_s018": [[0, "room_tone", 0]], "c13_s019": [[0, "room_tone", 0], [0.9, "pat", 0], [1.6, "pat", 0], [3.68, "rope_tap_rhythm", -6], [3.68, "whoosh_slow", -16]], "c13_s022": [[0, "traffic_distant", 0], [0, "dryer", -4], [0.4, "step", -10], [0.8, "step", -10], [1.36, "pop", -6]], "c13_s024": [[0, "room_tone", 0], [0.45, "coin", -4], [0.6, "sonar_ping", -4], [0.7, "coin_roll", -6], [1.0, "swish", -10], [1.5, "hard_cut_silence"]]};
const GW = 736;   // back wall depth
const kirEyes = (q, o = {}) => toPose(q, Object.assign({ faceFn: faceRubber, yaw: 0.3, emo: 'look', plaster: 'cheekStars', noContact: true, armFOver: true, armBOver: true }, o));
// his hand wound in the black wrap: three turns over the knuckles + a tail (handFx on the rig's bare fist)
function wrapHandFx(which = 'B', k = 1) { return (ctx, fc, fu, o, back) => { if ((which === 'B') !== back || k <= 0) return; const a = Math.atan2(fu.y, fu.x); ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(a);
  for (let i = 0; i < Math.ceil(3 * k); i++) { ctx.beginPath(); ctx.roundRect(-0.02 + i * 0.012, -0.026, 0.014, 0.052, 0.006); ctx.fillStyle = '#1d1a24'; ctx.fill(); ctx.lineWidth = 0.003; ctx.strokeStyle = '#050407'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-0.022, 0.02); ctx.quadraticCurveTo(-0.04, 0.05, -0.034, 0.07); ctx.lineWidth = 0.009; ctx.strokeStyle = '#1d1a24'; ctx.stroke(); ctx.restore(); }; }
// the photo, large: a young woman raising a title belt (1966), grainy, small face; dust 0..1, wipe = cleared stripe; caption on the corner
function bigPhoto(ctx, x, y, s, o = {}) { const dust = o.dust ?? 1, wipe = o.wipe ?? 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(10,6,4,.45)'; ctx.fillRect(-96, -116, 200, 240); ctx.fillStyle = grad(ctx, -100, -120, 100, 120, [[0, '#5a3a22'], [1, '#2a1a10']]); ctx.fillRect(-100, -120, 200, 240);
  ctx.fillStyle = '#e4d8c0'; ctx.fillRect(-86, -106, 172, 212);
  const print = c => { c.fillStyle = grad(c, 0, -94, 0, 94, [[0, '#9a9488'], [0.6, '#6a645a'], [1, '#3a362f']]); c.fillRect(-74, -94, 148, 176);
    c.fillStyle = 'rgba(30,26,22,.5)'; c.fillRect(-74, 40, 148, 42); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(20,18,16,.6)'; c.beginPath(); c.arc(-66 + i * 17, 36, 7, 0, 7); c.fill(); }   // ropes + crowd heads
    c.fillStyle = '#1e1a16'; c.beginPath(); c.arc(-2, -42, 12, 0, 7); c.fill(); c.beginPath(); c.ellipse(-4, -52, 14, 7, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-16, -40, 5, 14, 0.5, 0, 7); c.fill();   // head, hair pinned up, a ponytail
    c.beginPath(); c.moveTo(-15, -28); c.lineTo(13, -28); c.quadraticCurveTo(6, -6, 9, 2); c.lineTo(-10, 2); c.quadraticCurveTo(-8, -6, -15, -28); c.closePath(); c.fill();   // vest with a waist
    c.fillStyle = '#4a443c'; c.beginPath(); c.moveTo(-12, 2); c.lineTo(12, 2); c.lineTo(15, 22); c.lineTo(-15, 22); c.closePath(); c.fill(); c.fillStyle = '#1e1a16'; c.fillRect(-11, 22, 8, 36); c.fillRect(3, 22, 8, 36);   // satin shorts, legs
    c.lineWidth = 7; c.strokeStyle = '#1e1a16'; c.lineCap = 'round'; c.beginPath(); c.moveTo(-14, -24); c.lineTo(-34, -60); c.moveTo(12, -24); c.lineTo(34, -62); c.stroke();   // arms up
    c.fillStyle = '#2a2420'; for (const sx of [-34, 34]) { c.beginPath(); c.arc(sx, -66, 8, 0, 7); c.fill(); }   // taped fists
    c.fillStyle = '#d8d0c0'; for (const sx of [-34, 34]) c.fillRect(sx - 6, -60, 12, 9); c.fillStyle = '#0c0a08'; for (const sx of [-34, 34]) { c.fillRect(sx - 7, -58, 14, 3); c.fillRect(sx - 7, -53, 14, 3); }   // white tape, the black wrap round it
    c.fillStyle = '#b8ae96'; c.beginPath(); c.roundRect(-40, -80, 80, 12, 5); c.fill(); c.fillStyle = '#efe6d0'; c.beginPath(); c.ellipse(0, -74, 15, 11, 0, 0, 7); c.fill(); c.strokeStyle = '#8a8070'; c.lineWidth = 1.5; c.stroke(); c.beginPath(); c.arc(0, -74, 6, 0, 7); c.stroke();   // the belt held up, its centre plate
    if (o.sharp) { c.fillStyle = '#e8e0d0'; for (const sx of [-6, 3]) { c.beginPath(); c.arc(sx, -43, 1.6, 0, 7); c.fill(); } c.lineWidth = 1.2; c.strokeStyle = '#e8e0d0'; c.beginPath(); c.arc(-2, -37, 3, 0.2, 2.9); c.stroke(); }
    const r = rng(77); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '255,250,240' : '0,0,0'},${0.05 + r() * 0.08})`; c.fillRect(-74 + r() * 148, -94 + r() * 176, 1.2, 1.2); }   // grain
    c.font = 'italic 10px Georgia'; c.fillStyle = 'rgba(40,30,20,.75)'; c.fillText('130 lb · 1966', 22, 100); };
  print(ctx);
  ctx.fillStyle = `rgba(200,192,178,${0.7 * dust})`; ctx.fillRect(-86, -106, 172, 212);
  if (wipe > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-86, -106, 172 * wipe, 212); ctx.clip(); print(ctx); ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-86 + 172 * wipe - 6, -106, 6, 212); }
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(-86, -106); ctx.lineTo(-10, -106); ctx.lineTo(-86, 20); ctx.fill();
  ctx.restore(); }
// a pinned letter on the chalkboard: the lease renewal with a red RENEWED stamp; the old c03 letter crossed out beside it
function leaseLetters(ctx, x, y, s, stamp = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const paper = (px, py, rot, title, cross) => { ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(4, 6, 120, 156); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(0, 0, 120, 156);
    ctx.font = '700 11px Helvetica'; ctx.textAlign = 'left'; ctx.fillStyle = '#222'; ctx.fillText(title, 10, 20); ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(60,60,60,.5)'; for (let k = 0; k < 10; k++) line2(ctx, 10, 34 + k * 11, 110 - (k % 3) * 14, 34 + k * 11);
    if (cross) { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(200,30,40,.85)'; line2(ctx, 6, 10, 114, 146); line2(ctx, 114, 10, 6, 146); }
    ctx.fillStyle = '#c4202e'; ctx.beginPath(); ctx.arc(60, 4, 5, 0, 7); ctx.fill(); ctx.restore(); };
  paper(-140, 0, -0.06, 'NOTICE TO QUIT', true); paper(0, -8, 0.04, 'LEASE RENEWAL', false);
  if (stamp > 0) { ctx.save(); ctx.translate(60, 100); ctx.rotate(-0.25); ctx.scale(1 + (1 - stamp) * 0.6, 1 + (1 - stamp) * 0.6); ctx.globalAlpha = stamp; ctx.strokeStyle = 'rgba(200,30,40,.9)'; ctx.lineWidth = 4; ctx.strokeRect(-52, -18, 104, 36); ctx.font = '900 22px Helvetica'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(200,30,40,.92)'; ctx.fillText('RENEWED', 0, 8); ctx.restore(); }
  ctx.restore(); }
const gymFigQ = (who, x, z, q, o, s = 400) => { const p = gymInPlace(x, z, false), F = who === 'kirito' ? { x: p.x, y: p.y, s: s * p.k, pose: kirEyes(q, o) } : townFig(who, p.x, p.y, s * p.k, q, o); F.par = p.par; return F; };
// ---------------------------------------------------------------- the morning after
SHOT.c13_s001 = (tl, sh, T) => {   // day: the four old men skip a little faster than before; pan off them to the chalkboard, where the renewal is pinned
  const u = eio(seg(tl, 0.6, 2.1)); useLit('gym_day'); camTo({ x: lerp(300, 2140, u), y: lerp(560, 400, u), z: lerp(1.15, 1.9, u) });
  const men = [['old1', -200, 300], ['old2', 150, 360], ['old3', 480, 300], ['old4', 820, 380]].map(([w, x, z], i) => { const ph = (tl * 2.9 + i * 0.27) % 1; return [gymFigQ(w, x, z, skipQ(ph), { emo: 'look', yaw: 0.1, armBOver: true }), ph, ['#c42020', '#2050c4', '#e0a020', '#20a050'][i]]; });
  if (reg('s001', men.map(([F], i) => ['old' + i, F]), { noBalance: true, snap: true })) return;
  gymBG(g, T, { time: 'day' }); gymInAt(g, 2230, 330, GW); leaseLetters(g, 0, 60, 0.9, 1);
  for (const [F, ph, c] of men) { camSet(g, F.par); skipRope(g, F, ph, c); } drawFigs(g, men.map(m => m[0]), T, { rays: false }); for (const [F, ph, c] of men) if (Math.sin(ph * 6.28) < 0) { camSet(g, F.par); skipRope(g, F, ph, c); }
  gymAir(g, T, { time: 'day' }); finish(tl, T);
};
SHOT.c13_s002 = (tl, sh, T) => {   // insert: the renewal pinned to the board with a red RENEWED stamp, next to the old notice crossed out
  if (QA_MODE) return; useLit('gym_day'); camTo({ x: 2100, y: 420, z: 3.0 }); gymBG(g, T, { time: 'day', dof: 26 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(40,30,20,.35)'; g.fillRect(0, 0, W, H); leaseLetters(g, 1000 - tl * 20, 300, 3.0 + tl * 0.12, 1);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = grad(g, 0, 0, W, H, [[0, 'rgba(220,235,255,.18)'], [1, 'rgba(220,235,255,0)']]); g.fillRect(0, 0, W, H); g.restore(); finish(tl, T);
};
SHOT.c13_s003 = (tl, sh, T) => {   // the street: a courier leaves the gym door and walks off empty-handed; the kerb where the landlord's car stood is empty
  if (QA_MODE) return; Object.assign(LIT, { on: true }); gymExtLight({}); camTo({ x: 960, y: 540, z: 1.0 }); gymExtBG(g, T, {});
  const out = ss(seg(tl, 0, 0.35)), wk = Math.max(0, tl - 0.3), ph = (wk * 1.7) % 1, sn = Math.sin(ph * 6.28), x = 1560 + wk * 300, C = townFig('passer:5', x, lerp(960, 1000, out), 380, { hy: -0.45 - Math.abs(Math.cos(ph * 6.28)) * 0.01, lean: 0.06, fFx: wk > 0 ? -0.02 - sn * 0.16 : -0.05, fBx: wk > 0 ? 0.04 + sn * 0.16 : 0.06, fFy: wk > 0 ? -Math.max(0, sn) * 0.03 : 0, fBy: wk > 0 ? -Math.max(0, -sn) * 0.03 : 0, hFx: 0.02 + sn * 0.08, hBx: 0.06 - sn * 0.08 }, { emo: 'look', yaw: 0.9 }); C.snap = true;
  drawFigs(g, [C], T); gymExtFG(g, T, {});
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(120,140,160,.28)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(235,240,255,.5)'; g.fillRect(0, 0, W, H); g.restore(); finish(tl, T);   // morning, not dusk
};
// ---------------------------------------------------------------- the photo
const PH = { x: 1730, y: 470 };   // the photo's centre on the back wall
function photoScreen() { return gymInScr(PH.x, PH.y, GW); }
SHOT.c13_s004 = (tl, sh, T) => {   // knee height, close: he wipes the dusty photo glass with his sleeve; the clean stripe follows the sleeve; dust lifts off the frame
  if (QA_MODE) return; const wp = seg(tl, 0.5, 1.7), sw = Math.sin(wp * Math.PI * 2.5);
  useLit('gym_day'); camTo({ x: PH.x, y: PH.y, z: 3 }); gymBG(g, T, { time: 'day' }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(20,14,10,.3)'; g.fillRect(0, 0, W, H);
  const pc = P(820, 540), ps = 2.6; bigPhoto(g, pc.x, pc.y, ps, { dust: 1, wipe: clamp(wp * 1.05 + 0.02 * sw, 0, 1) });
  const F = bigKir(1500, 470, 190, { ...KSTAND }, { yaw: -0.45, emo: 'look', faceFn: faceDart(-0.7, 0.05, 'look') }); F.blur = 3; F.relight = false; drawFigs(g, [F], T, { rays: false });
  const sx = pc.x - 86 * ps + 172 * ps * wp, up = ss(seg(tl, 0.1, 0.5)); g.setTransform(1, 0, 0, 1, 0, 0);
  nanaHand(g, sx + 60, lerp(1300, 560, up) + sw * 30, 340, Math.PI * 0.5 + 0.9, { wrap: false, sleeve: KIR_SL, t: tl, sleeveLen: 3 });
  if (wp > 0 && wp < 1) { g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(Math.floor(tl * 30)); for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(sx + (r() - 0.5) * 120, 400 + r() * 300 - (r()) * 60, 2 + r() * 4, 0, 7); g.fillStyle = 'rgba(255,250,235,.5)'; g.fill(); } g.restore(); }
  finish(tl, T);
};
SHOT.c13_s005 = (tl, sh, T) => {   // merged: the photo close, his faint reflection over it | pan from the belt to her fists wrapped in black | the caption: 130 lb · 1966
  if (QA_MODE) return; const [i, lt, u] = cuts(tl, [0, 0.32 + 2.52, 5.0]); useLit('gym_day'); camTo({ x: PH.x, y: PH.y, z: 3 }); gymBG(g, T, { time: 'day' }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(20,14,10,.4)'; g.fillRect(0, 0, W, H);
  const z = i === 0 ? 3.6 + lt * 0.15 : 5.2, tx = i === 0 ? 0 : lerp(0, 34, eio(seg(lt, 0, 1.6))), ty = i === 0 ? 0 : lerp(-60, -64, u);
  const P0 = i === 0 ? P(960, 560) : P(960 - tx * z, 560 - ty * z);
  bigPhoto(g, P0.x, P0.y, z, { dust: 0.08, wipe: 1 });
  if (i === 0) { const F = bigKir(1380, 470, 140, { ...KSTAND }, { yaw: 0.2, emo: 'look', faceFn: faceDart(-0.4, 0.1, 'look'), mir: true }); F.relight = false; g.save(); g.globalAlpha = 0.14; g.filter = 'blur(2px)'; drawFig(g, F, T); g.restore(); }
  if (tl > 2.84 + 1.4) { g.save(); g.translate(960 + (22 - 0) * 0, 0); g.restore(); }
  if (tl >= 2.84 + 1.0) { camTo({}); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(0,0,0,0)'; }
  finish(tl, T);
};
SHOT.c13_s008 = (tl, sh, T) => {   // merged: locked off, the photo on the left; ghosts of Nana pass it again and again (broom, coin, radio), shrinking and bending with age, never turning her head | close: in the glass, a tiny soft reflection of Nana in the doorway; he freezes
  const [i, lt] = cuts(tl, [0, 3.16]);
  if (i === 0) { useLit('gym_day'); camTo({ x: 1500, y: 520, z: 1.5 }); if (QA_MODE) return; gymBG(g, T, { time: 'day' }); gymInAt(g, PH.x, PH.y, GW); bigPhoto(g, 0, 0, 0.5, { dust: 1 });
    const cyc = Math.sin(lt * 2.4) * 0.5 + 0.5; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,${190 + 50 * cyc},${130 + 110 * cyc},${0.35 * (1 - cyc)})`; g.fillRect(0, 0, W, H); g.restore();
    for (let k = 0; k < 4; k++) { const tt = lt - k * 0.65; if (tt < 0 || tt > 1.6) continue; const pr = tt / 1.6, age = k / 3, p = gymInPlace(lerp(2300, 1150, pr), 660, false);
      const N = nanaFig(p.x, p.y, 400 * p.k * (1 - age * 0.12), { q: { hy: -0.43, lean: 0.12 + age * 0.18, fFx: -0.1 + Math.sin(tt * 9) * 0.1, fBx: 0.1 - Math.sin(tt * 9) * 0.1, hFx: 0.14, hFy: -0.46, hBx: 0.2, hBy: -0.56 + age * 0.04, tilt: 0.1 + age * 0.1 } });
      Object.assign(N, { par: p.par, mir: true, alpha: 0.45 * Math.sin(Math.PI * pr), lk: 0.4, shadow: false }); N.pose.yaw = 0.7; drawFigs(g, [N], T, { rays: false });
      const hn = figWorld(N, realHand(N.pose, 'handF')); camSet(g, N.par); g.save(); g.globalAlpha = N.alpha; if (k === 0) broomAt(g, figWorld(N, realHand(N.pose, 'handB')), hn, 1.0, 300 * p.k); else if (k === 1) coin(g, hn.x, hn.y, 8, 0.9, 0.5); else if (k === 2) radioSet(g, hn.x, hn.y + 20, 0.6); g.restore(); }
    gymAir(g, T, { time: 'day' }); finish(tl, T); return; }
  if (QA_MODE) return; useLit('gym_day'); camTo({ x: PH.x, y: PH.y, z: 3 }); gymBG(g, T, { time: 'day' }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(20,14,10,.4)'; g.fillRect(0, 0, W, H);
  bigPhoto(g, 960, 560, 3.8, { dust: 0.08, wipe: 1 });
  { const a = ss(seg(lt, 0.15, 0.5)); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalAlpha = 0.35 * a; g.filter = 'blur(3px)'; g.fillStyle = '#fff6e0'; g.fillRect(620, 200, 110, 230); g.restore(); }
  const N = nanaFig(675, 425, 150, { q: { hy: -0.43, hFx: 0.12, hFy: -0.5, hBx: 0.16, hBy: -0.5 } }); Object.assign(N, { screen: true, alpha: 0.55 * ss(seg(lt, 0.15, 0.5)), blur: 3, lk: 0.2, shadow: false }); drawFigs(g, [N], T, { rays: false });
  const F = bigKir(1380, 470, 140, { ...KSTAND }, { yaw: 0.2, emo: lt > 0.7 ? 'wide' : 'look', faceFn: lt > 0.7 ? faceDart(0.3, 0, 'wide') : faceDart(-0.4, 0.1, 'look'), mir: true }); F.relight = false; g.save(); g.globalAlpha = 0.16; g.filter = 'blur(2px)'; drawFig(g, F, T); g.restore(); finish(tl, T);
};
// ---------------------------------------------------------------- he turns round
SHOT.c13_s010 = (tl, sh, T) => {   // knee height: the turn he would not make in c10; slow; the radio fades out by the end
  const u = eio(seg(tl, 0.15, 1.65)), K = gymFigQ('kirito', 1600, 610, { hx: 0, hy: -0.44, lean: 0.04, fFx: -0.06, fBx: 0.07, hFx: -0.02, hFy: -0.44, hBx: 0.08, hBy: -0.44, tilt: 0.02 },
    { yaw: lerp(-1.25, 0.05, u), emo: 'look', faceFn: faceDart(lerp(-0.8, 0.1, u), 0, u > 0.8 ? 'open' : 'look'), mir: true, armFOver: false, armBOver: false });
  useLit('gym_day'); camTo({ x: 1620, y: 520, z: 1.9, rot: -0.02 }); if (reg('s010', [['kirito', K]], { snap: true })) return;
  gymBG(g, T, { time: 'day' }); gymInAt(g, PH.x, PH.y, GW); bigPhoto(g, 0, 0, 0.5, { dust: 0.1, wipe: 1 }); drawFigs(g, [K], T); gymAir(g, T, { time: 'day' }); finish(tl, T);
};
// her face, sharp and close: the first time in the film (POV rack from blur to sharp in 20 frames, then hold; a barely visible push after 3 s)
function nanaClose(cx, cy, Sx, o = {}) {
  const N = nanaFig(0, 0, 1, { head: { aid: false }, q: o.q }); N.pose.legs = !!o.legs; N.pose.emo = o.emo || 'dryOpen'; N.pose.faceFn = o.faceFn || faceRubber; N.pose.yaw = o.yaw ?? -0.1;
  const head0 = N.pose.headFx; N.pose.headFx = (ctx, R, t, oo) => { head0(ctx, R, t, oo);   // eighty-one: wrinkles round the eyes and mouth, a wet glint
    ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = R * 0.012; ctx.strokeStyle = 'rgba(255,230,215,.32)';
    for (const ex of EX) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(ex + (ex > 0 ? 0.03 : -0.03), EY + 0.004, 0.02 + k * 0.007, ex > 0 ? -0.5 : Math.PI - 0.3, ex > 0 ? 0.3 : Math.PI + 0.5); ctx.stroke(); }
    for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s2 * 0.028, MY - 0.02); ctx.quadraticCurveTo(s2 * 0.04, MY, s2 * 0.034, MY + 0.018); ctx.stroke(); }
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-0.04, -0.075 - k * 0.012); ctx.quadraticCurveTo(0, -0.08 - k * 0.012, 0.04, -0.075 - k * 0.012); ctx.stroke(); }
    if ((EMO_G[N.pose.emo] || {}).smile || o.smileArc) { ctx.beginPath(); ctx.moveTo(-0.032, MY - 0.004); ctx.quadraticCurveTo(0.004, MY + 0.028, 0.04, MY - 0.004); ctx.lineWidth = R * 0.05; ctx.strokeStyle = '#f6f1ea'; ctx.stroke(); }
    if (o.wet) for (const ex of EX) { ctx.beginPath(); ctx.arc(ex + 0.004, EY + 0.004, 0.024, 0.5, Math.PI - 0.5); ctx.lineWidth = R * 0.016; ctx.strokeStyle = 'rgba(215,238,255,.85)'; ctx.stroke(); }
    for (const sd of [1, -1]) { ctx.save(); ctx.scale(sd, 1); ctx.translate(-R * 0.52, 0); nanaHead({ only: 'aid', aidLed: 0.3 })(ctx, R, t, oo); ctx.restore(); }
    ctx.restore(); };
  const hc = rigHead(N.pose); return Object.assign(N, { x: cx - hc.x * Sx * 0.76, y: cy - hc.y * Sx * 0.76, s: Sx * 0.76, screen: true, lk: 0.5 });
}
SHOT.c13_s011 = (tl, sh, T) => {   // EMOTIONAL PEAK: his point of view, the first sharp face of Nana; a hearing aid in each ear, glasses on the cord, wet eyes, the frayed wrap at her wrist at the bottom edge
  if (QA_MODE) return; useLit('gym_day'); camTo({ x: 600, y: 520, z: 2.2 }); gymBG(g, T, { time: 'day', dof: 18 });
  const rack = clamp(tl / 0.67, 0, 1), push = tl > 3.0 ? (tl - 3) * 0.02 : 0, N = nanaClose(960, 470, 2600 * (1 + push), { wet: true, emo: Math.abs(tl - 1.9) < 0.07 ? 'closed' : 'dryOpen' });
  N.blur = (1 - EASE.out(rack)) * 22; drawFigs(g, [N], T, { rays: false });
  g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(3); for (let i = 0; i < 40; i++) { const x = (r() * W + tl * 12) % W, y = (r() * H + tl * 6) % H; g.beginPath(); g.arc(x, y, 1 + r() * 2.5, 0, 7); g.fillStyle = `rgba(255,245,225,${0.15 + r() * 0.25})`; g.fill(); } g.restore();
  finish(tl, T);
};
SHOT.c13_s012 = (tl, sh, T) => {   // merged: a very slow push onto her eyes; one blink, the start of a small smile | a slow tilt from her cheek past the beige hearing aid down to her thin hand with the frayed wrap
  if (QA_MODE) return; const [i, lt, u] = cuts(tl, [0, 2.36]); useLit('gym_day'); camTo({ x: 600, y: 520, z: 2.2 }); gymBG(g, T, { time: 'day', dof: 20 });
  if (i === 0) { const z = 1 + 0.35 * eio(lt / 2.36), bl = Math.abs(lt - 1.1) < 0.07, smile = ss(seg(lt, 1.4, 2.2));
    const N = nanaClose(960, 520, 3600 * z, { wet: true, emo: bl ? 'closed' : smile > 0.5 ? 'nanaSmile' : 'dryOpen' }); drawFigs(g, [N], T, { rays: false }); finish(tl, T); return; }
  const ty = lerp(0, -900, eio(u)), N = nanaClose(960, 420 + ty, 2600, { emo: 'nanaSmile', yaw: -0.35, legs: true, q: { hFx: 0.16, hFy: -0.6, hBx: 0.2, hBy: -0.5 } }); N.blur = 2; drawFigs(g, [N], T, { rays: false });
  const wr = figWorld(N, realHand(N.pose, 'handF')), sh0 = figWorld(N, rigShoulder(N.pose, 'handF')), ang = Math.atan2(wr.y - sh0.y, wr.x - sh0.x); g.setTransform(1, 0, 0, 1, 0, 0); wristWrap(g, lerp(wr.x, sh0.x, 0.12), lerp(wr.y, sh0.y, 0.12), N.s * 0.012, ang, tl); finish(tl, T);
};
if (!EMO_G.wide) EMO_G.wide = { lid: [-0.85, -0.85], open: 1.14, pupil: 0.6, look: [0, 0], brow: { y: -0.07, inner: -0.01, outer: 0.004, arch: 0.012 }, mouth: 'line' };
Object.assign(EMO_G, { nanaSmile: { lid: [-0.5, -0.5], open: 0.95, pupil: 0.8, look: [0, 0], brow: { y: -0.064, inner: -0.018, outer: 0.006, arch: 0.014 }, mouth: 'line', smile: true } });
// ---------------------------------------------------------------- the wrap goes to his hands
SHOT.c13_s014 = (tl, sh, T) => {   // two hands (the c04 tying close-up, reversed): her hand unties the wrap and holds it out; his takes it and winds it tight over his knuckles
  if (QA_MODE) return; useLit('gym_day'); camTo({ x: 900, y: 600, z: 2.4 }); gymBG(g, T, { time: 'day', dof: 18 }); g.setTransform(1, 0, 0, 1, 0, 0);
  const off = ss(seg(tl, 0.05, 0.5)), give = eio(seg(tl, 0.5, 1.0)), wind = seg(tl, 1.0, 2.4);
  nanaHand(g, 560 + give * 60, 640 - give * 40, 300, -0.15, { t: tl, wrap: off < 0.5, sleeveLen: 3 });
  const kh = P(1400 - give * 120, 560), ka = Math.PI + 0.2; nanaHand(g, kh.x, kh.y, 300, ka, { wrap: false, sleeve: ['#8f5bff', '#6b40c9', '#3a2370', '#7a4ae0', '#4a2a90', 'rgba(30,10,70,.35)', 'rgba(230,210,255,.12)', 'rgba(20,6,50,.6)'], t: tl, sleeveLen: 3 });
  // the strip: from her fingers to his hand, then turning over his knuckles
  const hf = P(560 + give * 60 + Math.cos(-0.15) * 0.5 * 300, 640 - give * 40 + Math.sin(-0.15) * 0.5 * 300), kk = P(kh.x + Math.cos(ka) * 0.25 * 300, kh.y + Math.sin(ka) * 0.25 * 300);
  if (off > 0.4 && wind < 1) wrapStrip(g, [hf, add(lerpP(hf, kk, 0.5), P(0, 90 - 40 * give)), kk], 30, tl);
  g.save(); g.translate(kh.x, kh.y); g.rotate(ka); for (let k = 0; k < Math.floor(wind * 3.4); k++) { g.beginPath(); g.roundRect(0.08 * 300 + k * 26, -0.22 * 300, 30, 0.44 * 300, 10); g.fillStyle = '#2c2834'; g.fill(); wl(g, 5, '#050407'); g.stroke(); wl(g, 3, 'rgba(200,190,215,.55)'); line2(g, 0.08 * 300 + k * 26 + 6, -0.2 * 300, 0.08 * 300 + k * 26 + 10, 0.2 * 300); } g.restore();
  finish(tl, T);
};
SHOT.c13_s015 = (tl, sh, T) => {   // eye level, profile two-shot: "For your hands now. Where it belongs." He closes the wrapped hand into a fist, eyes on her face
  const op = lipAt('c13_s015', 'nana', tl), fist = ss(seg(tl, 0.4, 0.9));
  const K = gymFigQ('kirito', 380, 100, { hx: 0, hy: -0.44, lean: 0.04, fFx: -0.06, fBx: 0.08, hFx: 0.06, hFy: -0.46, hBx: 0.26, hBy: -0.6, tilt: 0.24 }, { yaw: 0.35, emo: 'look', faceFn: faceDart(0.6, 0.3, 'look'), handFx: wrapHandFx('B', 1) });
  const NP = gymInPlace(640, 100, false), N = nanaFig(NP.x, NP.y, 400 * NP.k, { q: { hy: -0.43, hFx: 0.1, hFy: -0.48, hBx: 0.16, hBy: -0.48, tilt: -0.05 } }); Object.assign(N, { mir: true, par: NP.par });
  N.pose.faceFn = talkFace(op, 'nanaSmile'); N.pose.yaw = 0.5;
  K.pose.gloveZB = 0.2 * Math.sin(Math.PI * fist); useLit('gym_day'); camTo({ x: 520, y: 590, z: 1.8 }); if (reg('s015', [['kirito', K], ['nana', N]], { noClash: true })) return; gymBG(g, T, { time: 'day' }); drawFigs(g, [K, N], T); gymAir(g, T, { time: 'day' }); finish(tl, T);
};
SHOT.c13_s016 = (tl, sh, T) => {   // merged: she drops a coin (her wrist bare now) | floor level: it rolls between her small shoes and stops behind her heel
  if (QA_MODE) return; const [i, lt] = cuts(tl, [0, 1.45]); useLit('gym_day');
  if (i === 0) { camTo({ x: 600, y: 600, z: 2.4 }); gymBG(g, T, { time: 'day', dof: 14 }); g.setTransform(1, 0, 0, 1, 0, 0); const op = lt > 0.35, d = Math.max(0, lt - 0.37);
    nanaHand(g, 980, 420, 280, 1.3 + (op ? 0.15 : 0), { pinch: !op, coinAt: !op, wrap: false, t: tl, sleeveLen: 3 }); if (op) coin(g, 1030, 480 + 0.5 * 2600 * d * d, 30, Math.abs(Math.cos(d * 14)) * 0.9 + 0.1, 0.7, d * 6); finish(tl, T); return; }
  camTo({ x: 700, y: 870, z: 1.6 }); gymBG(g, T, { time: 'day', dof: 10 });
  const N = nanaFig(0, 0, 1, {}); Object.assign(N, { x: 1060, y: 960, s: 1600 * 0.76, screen: true, mir: true }); N.pose.footF = P(-0.05, 0); N.pose.footB = P(0.08, 0); drawFigs(g, [N], T, { rays: false });
  const r = EASE.out(seg(lt, 0, 1.2)), cx = lerp(320, 1150, r), cy = 930 - r * 20; g.setTransform(1, 0, 0, 1, 0, 0); if (r < 0.97) { g.save(); g.translate(cx, cy - 30); g.scale(0.28, 1); coin(g, 0, 0, 34, 1, 0.6, 0); g.restore(); } else coin(g, cx, cy, 34, 0.35, 0.7, 0); finish(tl, T);
};
SHOT.c13_s018 = (tl, sh, T) => {   // "Did it land?" He could look down at the coin now; he keeps his eyes on her face
  const op = lipAt('c13_s018', 'nana', tl), K = gymFigQ('kirito', 380, 100, { hx: 0, hy: -0.44, lean: 0.04, fFx: -0.06, fBx: 0.08, hFx: 0.06, hFy: -0.46, hBx: 0.18, hBy: -0.5, tilt: 0.24 }, { yaw: 0.35, emo: 'look', faceFn: faceDart(0.6, 0.3, 'look'), handFx: wrapHandFx('B', 1) });
  const NP = gymInPlace(640, 100, false), N = nanaFig(NP.x, NP.y, 400 * NP.k, { q: { hy: -0.43, hFx: 0.1, hFy: -0.48, hBx: 0.16, hBy: -0.48, tilt: -0.08 } }); Object.assign(N, { mir: true, par: NP.par }); N.pose.faceFn = talkFace(op, 'nanaSmile'); N.pose.yaw = 0.5;
  useLit('gym_day'); camTo({ x: 530, y: 560, z: 2.0 }); if (reg('s018', [['kirito', K], ['nana', N]], { noClash: true })) return; gymBG(g, T, { time: 'day' }); drawFigs(g, [K, N], T); finish(tl, T);
};
SHOT.c13_s019 = (tl, sh, T) => {   // merged: his wrapped hand taps twice on her palm | the coin on the boards behind her heel, heads up | slow crane up and back: two small figures in the middle of the gym, the old men skipping, the photo clean
  const [i, lt, u] = cuts(tl, [0, 2.84, 3.68]);
  if (i === 0) { if (QA_MODE) return; useLit('gym_day'); camTo({ x: 900, y: 600, z: 2.6 }); gymBG(g, T, { time: 'day', dof: 18 }); g.setTransform(1, 0, 0, 1, 0, 0);
    g.save(); g.translate(0, 1320); g.scale(1, -1); nanaHand(g, 760, 660, 300, -0.1, { t: tl, wrap: false, sleeveLen: 3 }); g.restore(); const tap = Math.max(...[0.9, 1.6].map(p => Math.exp(-(((lt - p) / 0.09) ** 2)))), ka = 2.1, tip = P(800, 660);
    nanaHand(g, tip.x - Math.cos(ka) * 0.82 * 280, tip.y - Math.sin(ka) * 0.82 * 280 - (1 - tap) * 130, 280, ka, { wrap: false, sleeve: ['#8f5bff', '#6b40c9', '#3a2370', '#7a4ae0', '#4a2a90', 'rgba(30,10,70,.35)', 'rgba(230,210,255,.12)', 'rgba(20,6,50,.6)'], t: tl, pinch: true, sleeveLen: 3 });
    { const hx = tip.x - Math.cos(ka) * 0.82 * 280, hy = tip.y - Math.sin(ka) * 0.82 * 280 - (1 - tap) * 130; g.save(); g.translate(hx, hy); g.rotate(ka); for (let k = 0; k < 3; k++) { g.beginPath(); g.roundRect(-40 + k * 24, -56, 26, 112, 10); g.fillStyle = '#1d1a24'; g.fill(); wl(g, 5, '#050407'); g.stroke(); } g.restore(); }
    finish(tl, T); return; }
  if (i === 1) { if (QA_MODE) return; useLit('gym_day'); camTo({ x: 700, y: 870, z: 1.6 }); gymBG(g, T, { time: 'day', dof: 10 }); const N = nanaFig(0, 0, 1, {}); Object.assign(N, { x: 1060, y: 1060, s: 1600 * 0.76, screen: true, mir: true, blur: 6 }); drawFigs(g, [N], T, { rays: false });
    g.setTransform(1, 0, 0, 1, 0, 0); coin(g, 1190, 970, 40, 0.38, 0.9, 0.2); g.font = '700 14px Helvetica'; finish(tl, T); return; }
  const cr = eio(u); useLit('gym_day'); camTo({ x: lerp(800, 900, cr), y: lerp(560, 500, cr), z: lerp(1.6, 1.08, cr) });
  const K = gymFigQ('kirito', 620, 160, { hx: 0, hy: -0.44, lean: 0.04, fFx: -0.06, fBx: 0.08, hFx: 0.06, hFy: -0.46, hBx: 0.2, hBy: -0.52, tilt: 0.1 }, { yaw: 0.6, emo: 'look', handFx: wrapHandFx('B', 1) });
  const NP = gymInPlace(800, 160, false), N = nanaFig(NP.x, NP.y, 400 * NP.k, { q: { hy: -0.43, hFx: 0.12, hFy: -0.48, hBx: 0.2, hBy: -0.5 } }); Object.assign(N, { mir: true, par: NP.par });
  const men = [['old1', -150, 420], ['old3', 300, 480]].map(([w, x, z], j) => { const ph = (lt * 2.9 + j * 0.4) % 1; return [gymFigQ(w, x, z, skipQ(ph), { emo: 'look', armBOver: true }), ph]; });
  if (reg('s021', [['kirito', K], ['nana', N]], { noClash: true, snap: true })) return;
  gymBG(g, T, { time: 'day' }); gymInAt(g, PH.x, PH.y, GW); bigPhoto(g, 0, 0, 0.5, { dust: 0.05, wipe: 1 });
  for (const [F, ph] of men) { camSet(g, F.par); skipRope(g, F, ph, '#c42020'); } drawFigs(g, [...men.map(m => m[0]), K, N], T); gymAir(g, T, { time: 'day' }); finish(tl, T);
};
SHOT.c13_s022 = (tl, sh, T) => {   // the street: the NANA'S BOXING sign lit; a passer walks under it; pull out (Tell us in the comments. And subscribe.)
  if (QA_MODE) return; gymExtLight({}); const po = eio(tl / 2.6); camTo({ x: 1000, y: lerp(150, 430, po), z: lerp(1.6, 1.05, po) }); gymExtBG(g, T, {});
  const ph = (tl * 1.5) % 1, sn0 = 0, sn = Math.sin(ph * 6.28), P2 = townFig('passer:23', 400 + tl * 260, 1000, 380, { lean: 0.06, fFx: -0.02 - sn * 0.16, fBx: 0.04 + sn * 0.16, fFy: -Math.max(0, sn) * 0.03, fBy: -Math.max(0, -sn) * 0.03, hFx: 0.02 + sn * 0.08, hBx: 0.06 - sn * 0.08 }, { emo: 'joy', yaw: 0.9 }); drawFigs(g, [P2], T); gymExtFG(g, T, {});
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(120,140,160,.28)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(235,240,255,.5)'; g.fillRect(0, 0, W, H); g.restore(); finish(tl, T);
};
SHOT.c13_s024 = (tl, sh, T) => {   // knee height: he shuts his eyes by choice and smiles | a coin off-screen: the sonar (grow 1, the finale) finds it on the floor | his wrapped hand points down at it; cut to black as it stops
  const sh2 = ss(seg(tl, 0.1, 0.3)), pt = ss(seg(tl, 1.0, 1.2)), CW = P(1360, 960);
  const K = gymFigQ('kirito', 760, 100, { hx: 0, hy: -0.44, lean: 0.04 + 0.06 * pt, fFx: -0.06, fBx: 0.08, hFx: 0.06, hFy: -0.46, hBx: lerp(0.2, 0.36, pt), hBy: lerp(-0.5, -0.52, pt), tilt: 0.04 + 0.12 * pt }, { yaw: 0.3, emo: sh2 > 0.5 ? 'closedSmirk' : 'look', handFx: wrapHandFx('B', 1), armBOver: true });
  const NP = gymInPlace(500, 160, false), N = nanaFig(NP.x, NP.y, 400 * NP.k, { q: { hy: -0.43, hFx: 0.12, hFy: -0.48, hBx: 0.2, hBy: -0.5 } }); Object.assign(N, { par: NP.par, blur: 4 });
  useLit('gym_day'); camTo({ x: 960, y: 600, z: 1.8, rot: -0.02 }); if (reg('s024', [['kirito', K]])) return;
  const coinS = W2S(CW, K.par);
  if (tl >= 0.55 && tl < 1.0) { const ear = W2S(figWorld(K, add(rigHead(K.pose), P(-0.12, 0.02))), K.par);
    sonarView(g, tl - 0.55, { ear, grow: 1, figs: [Object.assign({}, K, { sonCol: 'rgba(186,140,255,.45)' }), Object.assign({}, N, { sonCol: 'rgba(186,140,255,.35)' })], threat: { at: coinS, r: 26, label: 'COIN \u00b7 HEADS' }, lines: [[0, coinS.y + 14, W, coinS.y + 14]] }); letterbox(); return; }
  gymBG(g, T, { time: 'day' }); drawFigs(g, [N, K], T); camSet(g, K.par); coin(g, CW.x, CW.y, 14, 0.38, 0.7, 0.2); gymAir(g, T, { time: 'day' }); finish(tl, T);
  if (tl > 1.48) fadeBlack(g, 1);
};
