// =================== c07 shots: Tells. Kirito 16 in Nana's gym hears the punches before they come; 17 in the city gym, the young partner ===================
// Sonar curve: c06 0.2 -> c07 0.35 (s015a: the partner's breath read in the dark, a little sharper and wider).
const SFX = {"c07_s001a": [[0, "cloth", 6], [0.05, "leather", -6]], "c07_s001b": [[0, "squeak", 6], [0.05, "step", -6]], "c07_s001c": [[0, "breath", 6]], "c07_s002": [[0, "room_tone", 0], [0.1, "cloth", -6], [0.5, "chalk_scratch", -2], [1.6, "chalk_scratch", -4], [3.7, "cloth", 0]], "c07_s005": [[0, "room_tone", 0], [0.3, "squeak", -2], [2.0, "breath", -2], [4.5, "chalk_scratch", -2], [5.6, "chalk_scratch", -4]], "c07_s008": [[0, "chalk_scratch", -4], [1.8, "room_tone", 0], [3.6, "breath", -2], [4.3, "pop", -22]], "c07_s011": [[0, "busy_gym", 0], [0.4, "bag_thud", -10], [1.1, "bag_thud", -12], [0.2, "rope_tap", -10], [1.5, "ring_bell", -10]], "c07_s012": [[0, "busy_gym", -2], [0.2, "step", -10], [0.7, "step", -10], [1.2, "step", -10], [1.7, "step", -10], [1.0, "hard_cut_silence"], [1.02, "room_tone", 0]], "c07_s013": [[0, "busy_gym", -14], [0.4, "leather", -8]], "c07_s014": [[0, "busy_gym", -14], [0.8, "cloth", -6], [1.2, "step", -8], [1.6, "step", -8]], "c07_s015a": [[0, "hard_cut_silence"], [0.02, "breath", 4], [0.06, "sonar_ping", -2]], "c07_s015b": [[0.1, "swish_big", -2], [0.12, "slip", -6]], "c07_s015c": [[0, "squeak", 4]], "c07_s015d": [[0.15, "swish", -2], [0.2, "slip", -6]], "c07_s015e": [[0, "cloth", 4]], "c07_s015f": [[0.1, "swish", -6], [0.32, "deep_body_thud", 4], [0.33, "punch_toon", -6]], "c07_s015g": [[0.1, "body_on", 0], [0.2, "rope_creak", -6]], "c07_s016": [[0.1, "chalk_circle", -2], [1.3, "chalk_circle", -2], [2.75, "chalk_circle", -2], [4.3, "chalk_scratch", 0], [5.4, "chalk_scratch", -2]], "c07_s020": [[0, "room_tone", -2]], "c07_s021": [[0, "room_tone", -2], [1.2, "pop", -24]]};

const SONAR_C7 = 0.35;
EMO_G.bandSmile = { shut: 1, brow: { y: -0.056, inner: -0.004, outer: 0.002, arch: 0.008 }, mouth: 'smirkBig' };
// (copied from c01/stage.js: that file can't be loaded with c02's stage) a short boxer's nose with a nostril that flares
function dexNose(flare) { return (ctx, R) => {
  // a short boxer's nose: a bump on the facing edge of the head, ridge highlight, nostril that flares on the breath in
  const nose = c => { c.moveTo(R * 0.9, -R * 0.2); c.quadraticCurveTo(R * 1.04, -R * 0.02, R * 1.2, R * 0.16); c.quadraticCurveTo(R * 1.24, R * 0.26, R * 1.12, R * 0.27); c.quadraticCurveTo(R * 1.0, R * 0.28, R * 0.9, R * 0.24); c.closePath(); };
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); nose(ctx); ctx.lineWidth = R * 0.075; ctx.strokeStyle = C.line; ctx.stroke(); ctx.fillStyle = '#1c1a24'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(R * 0.97, -R * 0.12); ctx.quadraticCurveTo(R * 1.08, R * 0.02, R * 1.17, R * 0.15); wl(ctx, R * 0.03, 'rgba(255,190,150,.5)'); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(R * 1.06, R * 0.22, R * (0.05 + flare * 0.04), R * (0.022 + flare * 0.02), 0.2, 0, 7); ctx.fillStyle = '#030206'; ctx.fill();
  ctx.restore();
}; }

GLOVES.black = { base: '#22242a', sh: '#0c0d10', rim: '#c8d4ff', cuff: '#d8283a', lace: '#f2f2f2' };
// ---- city gym placement (ring platform RH 120) ----
function onCity(F, x, z, ring) { const p = cityPlace(x, z, ring); F.y = p.y; return F; }
const cK = (age, x, z, q, o = {}, ring = true) => onCity(kirAt(age, x, z, q, Object.assign({ pose: Object.assign(KFACE(o.emo6 || 'bandGrim'), { gloves: 'kirito' }, o.pose || {}) }, o)), x, z, ring);
function partner(x, z, q = {}, o = {}, ring = true) { const p = cityPlace(x, z, ring); const F = townFig('passer:21', p.x, p.y, SA * p.k, q, Object.assign({ h: 1.08, armFOver: true, armBOver: true, emo: o.emo || 'smug', yaw: 0.4 }, o)); F.par = p.par;
  F.pal = TPAL('#5a5e68', '#3a3e46', '#d8e4ff'); F.pose.gloves = 'black'; F.pose.headFx = (ctx, R) => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip(); ctx.fillStyle = '#16141a'; ctx.fillRect(-R, -R * 1.05, R * 2, R * 0.45); ctx.restore(); ctx.fillStyle = '#d8283a'; ctx.fillRect(-R * 1.02, -R * 0.55, R * 2.04, R * 0.14); }; return F; }
const GUARD = { hy: -0.39, lean: 0.07, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69, tilt: 0.0 };
const SPC = { z: 300, xK: 1950, xP: 1950 + 0.58 * 400 };
const cityAt = () => { cityLight(); GYM_IN.Ey = 540; };
// a part of a figure, very close (insert): the figure drawn at scale S with the local point loc at screen (sx, sy)
function closeOn(F0, loc, S, sx = 960, sy = 540) { const F = Object.assign({}, F0, { s: S, screen: true }); const w = P(loc.x * (F.mir ? -1 : 1) * S, loc.y * S); F.x = sx - w.x; F.y = sy - w.y; return F; }
const NOSE_L = F => add(rigHead(F.pose), P(0.14, 0.03)), SHOULDER_L = F => rigShoulder(F.pose, 'handB'), FOOT_L = F => P(F.pose.footF.x + 0.02, -0.02);
// chalk sound mark: a tiny wave
function soundMark(ctx, x, y, u, seed) { chalk(ctx, [P(x - 30, y), P(x - 18, y - 16), P(x - 6, y), P(x + 6, y - 16), P(x + 18, y), P(x + 30, y - 16)], u, 5, seed); }

// ---------------------------------------------------------------- Nana's gym, Kirito at 16, the old men's tells
const OLD_TELL = (k = 0) => oldAt(1, 880, 60, { hy: -0.42, lean: 0.1 + 0.05 * k, fFx: -0.1, fBx: 0.13, hFx: 0.13, hFy: -0.64, hBx: 0.2 - 0.05 * k, hBy: -0.66 + 0.03 * k, tilt: -0.04 - 0.04 * k }, { gear: true, mir: true, emo: 'look', yaw: 0.4 });
const KIR16 = (q = {}, o = {}) => kirAt(16, 640, 60, Object.assign({}, GUARD, q), Object.assign({ yaw: 0.35, pose: Object.assign(KFACE('bandGrim'), { gloves: 'kirito' }) }, o));
SHOT.c07_s001a = (tl, sh, T) => {   // ECU: a shoulder rolling inside a sweatshirt
  if (QA_MODE) return; gymMood('evening'); gymLight(); const O = OLD_TELL(EASE.io(seg(tl, 0.1, 0.5))); const F = closeOn(O, SHOULDER_L(O), 3600, 900, 560);
  camTo({ x: 900, y: 450, z: 2.5 }); gymBG(g, T, { dof: 20 }); drawFigs(g, [F], T, { rays: false }); pulseRing(g, 900, 560, tl - 0.2, 20, 420, '255,220,190', 2, 0.6); finish(tl, T);
};
SHOT.c07_s001b = (tl, sh, T) => {   // ECU: a shoe twisting on canvas
  if (QA_MODE) return; gymMood('evening'); gymLight(); const O = OLD_TELL(0); O.pose.angF = -0.35 * EASE.io(seg(tl, 0.1, 0.45)); const F = closeOn(O, FOOT_L(O), 3000, 960, 700);
  camTo({ x: 900, y: 860, z: 3.0 }); gymBG(g, T, { dof: 20 }); drawFigs(g, [F], T, { rays: false }); pulseRing(g, 960, 760, tl - 0.25, 20, 420, '255,220,190', 2, 0.6, 0.35); finish(tl, T);
};
SHOT.c07_s001c = (tl, sh, T) => {   // ECU: a nostril flaring
  if (QA_MODE) return; gymMood('evening'); gymLight(); const O = OLD_TELL(0), fl = ss(seg(tl, 0.15, 0.35)); O.pose.headFx = headgear((ctx, R) => { TOWN_HEAD.old2(ctx, R); dexNose(fl)(ctx, R); }); const F = closeOn(O, NOSE_L(O), 3800, 980, 560);
  camTo({ x: 900, y: 400, z: 2.5 }); gymBG(g, T, { dof: 20 }); drawFigs(g, [F], T, { rays: false }); pulseRing(g, 980, 560, tl - 0.3, 20, 420, '255,220,190', 2, 0.6); finish(tl, T);
};
SHOT.c07_s002 = (tl, sh, T) => {   // merged s002 (knee height: he stops mid-guard as the jab loads) + s003 (chalk: the sound reaches his ear before the glove moves) + s004 (a ring on the shoulder)
  gymMood('evening'); gymLight(); lowCam(); const [i, lt, u] = cutIdx(tl, [0, 0.48, 3.68]);
  const k = i === 0 ? EASE.io(seg(lt, 0, 0.48)) : 1, O = OLD_TELL(k), K = KIR16({ tilt: i === 0 ? 0.12 * k : 0.12 }, {}), W1 = oldAt(3, 400, 300, { hy: -0.22, lean: 0.1, fFx: 0.12, fBx: 0.18, hFx: 0.1, hFy: -0.22, hBx: 0.15, hBy: -0.2 }, { yaw: 0.4 });
  camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(O, rigHead(O.pose)), 0.5), K.par, i === 1 ? 1.6 + u * 0.1 : 1.9, 960, 430);
  if (reg('s002', [['kirito', K], ['old', O]], { noClash: true })) return;
  gymBG(g, T, { gin: { low: true } }); drawFigs(g, [K, O], T);
  if (i === 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,8,14,.3)'; g.fillRect(0, 0, W, H);
    const sh0 = W2S(figWorld(O, SHOULDER_L(O)), O.par), ear = W2S(figWorld(K, add(rigHead(K.pose), P(-0.07, 0.01))), K.par), gl = W2S(figWorld(O, realHand(O.pose, 'handB')), O.par), hd = W2S(figWorld(K, rigHead(K.pose)), K.par);
    chalk(g, chalkArc(sh0.x, sh0.y, 26, 0, 7, 14), seg(lt, 0.1, 0.4), 5, 701); chalk(g, [sh0, P((sh0.x + ear.x) / 2, Math.min(sh0.y, ear.y) - 80), ear], seg(lt, 0.3, 1.2), 5, 702, 1, true);
    chalkWord(g, 'sound', (sh0.x + ear.x) / 2, Math.min(sh0.y, ear.y) - 110, 44, seg(lt, 0.6, 0.9));
    chalk(g, [gl, P((gl.x + hd.x) / 2, gl.y + 30), hd], seg(lt, 1.6, 2.8), 5, 703, 0.8, true); chalkWord(g, 'glove', (gl.x + hd.x) / 2, gl.y + 90, 44, seg(lt, 2.2, 2.5)); }
  if (i === 2) { const sh0 = W2S(figWorld(O, SHOULDER_L(O)), O.par); for (let k2 = 0; k2 < 2; k2++) pulseRing(g, sh0.x, sh0.y, lt - 0.1 - k2 * 0.6, 14, 160, '255,210,170', 2, 0.8); }
  finish(tl, T);
};
SHOT.c07_s005 = (tl, sh, T) => {   // merged s005 (tilt down to the front foot: a ring on the shoe) + s006 (tilt up: a ring on the nostril; three rings glow) + s007 (an old poster comes alive in chalk: "watch the head")
  gymMood('evening'); gymLight(); const [i, lt, u] = cutIdx(tl, [0, 1.88, 4.4]);
  if (i < 2) { const O = OLD_TELL(0); O.pose.angF = i === 0 ? -0.3 * EASE.io(seg(lt, 0.6, 1.0)) : -0.3; const fl = i === 1 ? ss(seg(lt, 0.4, 0.6)) : 0; O.pose.headFx = headgear((ctx, R) => { TOWN_HEAD.old2(ctx, R); dexNose(fl)(ctx, R); });
    const sh0 = figWorld(O, SHOULDER_L(O)), ft = figWorld(O, FOOT_L(O)), ns = figWorld(O, NOSE_L(O));
    const p = i === 0 ? lerpP(sh0, ft, EASE.io(seg(lt, 0, 0.9))) : lerpP(ft, ns, EASE.io(seg(lt, 0, 1.0))); camOn(p, O.par, 2.6, 960, 540);
    if (reg('s005', [['old', O]])) return; gymBG(g, T, { dof: 10 }); drawFigs(g, [O], T);
    const S0 = W2S(sh0, O.par), F0 = W2S(ft, O.par), N0 = W2S(ns, O.par);
    pulseRing(g, S0.x, S0.y, (lt % 0.9), 14, 140, '255,210,170', 1, 0.8);
    if (i === 0 && lt > 0.9 || i === 1) pulseRing(g, F0.x, F0.y, ((lt - 0.9) % 0.9 + 0.9) % 0.9, 14, 140, '255,210,170', 1, 0.8, 0.4);
    if (i === 1 && lt > 0.9) pulseRing(g, N0.x, N0.y, ((lt - 0.9) % 0.9), 14, 140, '255,210,170', 1, 0.8);
    finish(tl, T); return; }
  if (QA_MODE) return; chalkBoard(g, tl);   // a training poster drawn in chalk: the coach points at his eyes, then at the opponent's head
  chalk(g, [P(260, 150), P(1660, 150), P(1660, 960), P(260, 960), P(260, 150)], seg(lt, 0, 0.4), 6, 801); chalkWord(g, 'WATCH THE HEAD', 960, 240, 64, seg(lt, 0.2, 0.5));
  chalkStick(g, 600, 900, 520, seg(lt, 0.2, 0.7), 81, 0); chalkStick(g, 1350, 900, 520, seg(lt, 0.4, 0.9), 82, 0);
  const pt = seg(lt, 0.9, 1.3) - seg(lt, 1.6, 2.0); const hand0 = P(690, 520), eye = P(600, 465), head = P(1350, 470);
  const tip = pt > 0 ? lerpP(hand0, eye, pt) : lerpP(hand0, head, seg(lt, 1.6, 2.0)); chalk(g, [P(615, 590), tip], seg(lt, 0.8, 1.0), 6, 83);
  if (lt > 1.9) { const n = 14; for (let k = 0; k < n; k++) { const a = lerpP(eye, head, k / n), b = lerpP(eye, head, (k + 0.5) / n); if ((k + 0.5) / n < seg(lt, 1.9, 2.4)) chalk(g, [a, b], 1, 4, 90 + k); } }
  finish(tl, T, 0.1);
};
SHOT.c07_s008 = (tl, sh, T) => {   // merged s008 (chalk: the head dips before the arm leaves, ghost frames) + s009 (below his chin, the old man's head bobbing behind) + s010 (the nostril sharp, his ear turns to it)
  gymMood('evening'); gymLight(); const [i, lt, u] = cutIdx(tl, [0, 1.72, 3.52]); GYM_IN.Ey = i === 1 ? 1000 : 540;
  if (i === 0) { if (QA_MODE) return; chalkBoard(g, tl);
    for (let k = 0; k < 4; k++) { const tt = Math.min(lt, 0.3 + k * 0.3), dip = EASE.io(seg(tt, 0.2, 0.6)) * 40, arm = EASE.out(seg(tt, 0.7, 1.0)); const a = k === 3 || lt < 0.3 + k * 0.3 ? 1 : 0.25;
      if (lt < k * 0.3) continue; g.save(); g.globalAlpha = a; const x = 900, y = 900;
      chalk(g, chalkArc(x + 20 * dip / 40, y - 470 + dip, 60, 0, 7, 20), 1, 5, 850 + k); chalk(g, [P(x, y - 410 + dip * 0.6), P(x + 10, y - 180)], 1, 5, 860 + k); chalk(g, [P(x - 60, y), P(x + 10, y - 180), P(x + 80, y)], 1, 5, 870 + k);
      chalk(g, [P(x - 20, y - 360), P(x + 60 + 260 * arm, y - 380 - 20 * arm)], 1, 5, 880 + k); g.restore(); }
    chalkWord(g, '1  head', 1240, 380, 48, seg(lt, 0.5, 0.8)); chalkWord(g, '2  arm', 1320, 560, 48, seg(lt, 1.1, 1.4)); finish(tl, T, 0.1); return; }
  const O = OLD_TELL(0), bob = Math.sin(lt * 4) * 0.02; Object.assign(O.pose, { headDy: bob }); const K = KIR16({ tilt: 0.06 });
  if (i === 1) { camOn(add(figWorld(K, rigHead(K.pose)), P(40, 60)), K.par, 3.0, 800, 520, 0.05); if (reg('s009', [['kirito', K], ['old', O]], { noClash: true })) return;
    gymBG(g, T, { gin: { low: true }, dof: 12 }); O.blur = 9; drawFigs(g, [O, K], T); finish(tl, T); return; }
  const fl = ss(seg(lt, 0.4, 0.6)); O.pose.headFx = headgear((ctx, R) => { TOWN_HEAD.old2(ctx, R); dexNose(fl)(ctx, R); }); const turn = EASE.io(seg(lt, 0.8, 1.2)); K.pose.yaw = lerp(0.35, -0.2, turn); K.pose.headTilt = 0.06 + 0.08 * turn;
  if (QA_MODE) return; const F = closeOn(O, NOSE_L(O), 3400, 640, 500), Kc = closeOn(K, add(rigHead(K.pose), P(-0.07, 0.01)), 1800, 1500, 560);
  camTo({ x: 760, y: 420, z: 2.2 }); gymBG(g, T, { dof: 18 }); Kc.blur = 7; drawFigs(g, [Kc], T, { rays: false }); drawFigs(g, [F], T, { rays: false });
  for (let k = 0; k < 2; k++) pulseRing(g, 640, 500, lt - 0.45 - k * 0.3, 20, 1000, '255,210,170', 1, 1.0);
  finish(tl, T);
};
// ---------------------------------------------------------------- the city gym, 17
SHOT.c07_s011 = (tl, sh, T) => {   // wide pan across the busy floor to the ring: the partner stops bouncing when he sees the wrap
  cityAt(); camTo({ x: lerp(400, 1700, EASE.io(tl / 2.1)), y: 500, z: 1.1 });
  const stop = seg(tl, 1.3, 1.5), Pt = partner(SPC.xP, SPC.z, Object.assign({}, GUARD, { hy: -0.39 - Math.abs(Math.sin(tl * 7)) * 0.015 * (1 - stop), tilt: 0.04 * stop }), { mir: true, emo: stop > 0.5 ? 'look' : 'smug' });
  const M = [walkFig('passer:31', -300, FL, SA, 'walk', tl, { yaw: 0.3 }), sgSkip('passer:32', 300, 500, tl, { rate: 1.6 }), sgSkip('passer:33', 900, 700, tl, { rate: 1.4, mir: true })].map(F => { const p = cityPlace((F.x - 960) / (F.par || 1) + 960, 0); return F; });
  const K = kirAt(17, 1200, -100, { hy: -0.44, lean: 0.05, fFx: -0.07, fBx: 0.08, hFx: -0.04, hFy: -0.42, hBx: 0.07, hBy: -0.42 }, { yaw: 0.3, pose: KFACE('bandFlat') });
  if (reg('s011', [['partner', Pt]], { noClash: true, noFacing: true })) return;
  cityBG(g, T); drawFigs(g, [Pt, ...M.slice(1)], T); cityFG(g, T); drawFigs(g, [M[0]], T); finish(tl, T, 0);
};
SHOT.c07_s012 = (tl, sh, T) => {   // track behind Nana and Kirito crossing the floor; she leads him by the elbow; members stop to stare
  cityAt(); camTo({ x: 900 + tl * 120, y: 520, z: 1.25 });
  const N = walkFig('nana', 820, FL, SA * 0.76, 'walk', tl, {}); const nf = nanaF(N.x, N.y, SA, { emo: 'nanaShut' }); Object.assign(nf.pose, N.pose, { headFx: nf.pose.headFx, faceFn: nf.pose.faceFn, headUnder: nanaUnder, bodyFx: nanaBody, neckFx: nanaNeck, emo: 'nanaShut' }); nf.x = N.x;
  const K = walkFig('kirito13', 520, FL, SA, 'walk', tl, { h: AGEH(17), yaw: 0.3, pose: KFACE('bandFlat'), speed: 0.76 / AGEH(17) / 0.82 });
  const stare = seg(tl, 0.8, 1.1), M = [0, 1, 2].map(k => { const F = kirAt(17, 1500 + k * 380, 500 + k * 120, { hy: -0.45, fFx: -0.07, fBx: 0.08, hFx: -0.05, hFy: -0.44, hBx: 0.06, hBy: -0.44, tilt: -0.05 * stare }, { mir: true, yaw: 0.2 }); const T2 = townFig('passer:' + (40 + k), F.x, F.y, F.s / AGEH(17) / 0.82, { hy: -0.46, tilt: -0.05 * stare }, { mir: true, yaw: lerp(0.3, 0.6, stare), emo: stare > 0.5 ? 'shocked' : 'look' }); T2.par = F.par; return T2; });
  const Pt = partner(SPC.xP + 200, SPC.z, Object.assign({}, GUARD), { mir: true, emo: 'look' });
  if (reg('s012', [['kirito', K]], { noBalance: true })) return;
  cityBG(g, T); drawFigs(g, [Pt, ...M], T); cityFG(g, T, { ropes: true }); drawFigs(g, [K, nf], T); finish(tl, T, 0);
};
SHOT.c07_s013 = (tl, sh, T) => {   // "Is this a joke?" Level on the partner, over Kirito's shoulder; he points a glove at the wrap
  cityAt(); const v = lipAt('c07_s013', 'sparring_partner', tl), f = Math.round(tl * 30), pt = EASE.io(seg(tl, 0.2, 0.5));
  const Pt = partner(SPC.xP, SPC.z, Object.assign({}, GUARD, { hBx: lerp(0.2, 0.33, pt), hBy: lerp(-0.69, -0.76, pt) }), { mir: true, pose: { faceFn: faceTalk('look', v, f) } });
  const K = cK(17, SPC.xK, SPC.z, Object.assign({}, GUARD, { hFy: -0.45, hBy: -0.46, hFx: 0.02, hBx: 0.08 }), { yaw: 0.35 });
  camOn(figWorld(Pt, rigHead(Pt.pose)), Pt.par, 2.4, 1150, 460);
  if (reg('s013', [['kirito', K], ['partner', Pt]], { noClash: true })) return;
  cityBG(g, T); drawFigs(g, [Pt], T); K.blur = 4; drawFigs(g, [K], T, { rays: false }); cityFG(g, T, { ropes: false }); finish(tl, T, 0);
};
SHOT.c07_s014 = (tl, sh, T) => {   // "Hit him and find out." Nana from behind at the apron, soft, pointing into the ring; Kirito lifts his guard, starts to bounce
  cityAt(); const gd = EASE.io(seg(tl, 0.6, 1.0)), bo = tl > 1.0 ? Math.abs(Math.sin((tl - 1.0) * 7)) * 0.015 : 0;
  const K = cK(17, SPC.xK, SPC.z, mixQ({ hy: -0.44, lean: 0.04, fFx: -0.13, fBx: 0.15, hFx: 0.02, hFy: -0.45, hBx: 0.08, hBy: -0.46 }, Object.assign({}, GUARD, { hy: -0.39 - bo }), gd), { yaw: 0.35 });
  const Pt = partner(SPC.xP, SPC.z, Object.assign({}, GUARD, { hFy: -0.6 + 0.1 * (1 - gd), tilt: 0.08 }), { mir: true, emo: 'look' });
  camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(Pt, rigHead(Pt.pose)), 0.5), K.par, 1.8, 1000, 420);
  if (reg('s014', [['kirito', K], ['partner', Pt]], { noClash: true, noBalance: true })) return;
  cityBG(g, T); drawFigs(g, [K, Pt], T); cityFG(g, T);
  const N = nanaF(0, 0, 1, { back: true, q: { hx: 0, hy: -0.4, lean: 0.1, fFx: -0.08, fBx: 0.08, hFx: 0.02, hFy: -0.42, hBx: 0.34, hBy: -0.62, tilt: 0.06 } }); N.pose.legs = false;
  Object.assign(N, { x: 220, y: 1400, s: 1100 * 0.76, screen: true, blur: 9, lk: 0.5 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T, 0);
};
// ---- the exchange (s015a..g): breath -> right hand into air; foot -> slip left past the hook; shoulder -> duck + hook to the body; he sits down
const XP = { z: 300 };
function exchange(tl0) {   // returns poses for the partner and Kirito at exchange time tl0 (0 = breath)
  const r1 = EASE.out(seg(tl0, 0.85, 0.92)) * (1 - EASE.io(seg(tl0, 1.35, 1.55))), s1 = EASE.out(seg(tl0, 0.72, 0.85)) * (1 - EASE.io(seg(tl0, 1.5, 1.8)));
  const h2 = EASE.out(seg(tl0, 2.12, 2.2)) * (1 - EASE.io(seg(tl0, 2.5, 2.75))), s2 = EASE.out(seg(tl0, 2.0, 2.14)) * (1 - EASE.io(seg(tl0, 2.65, 2.9)));
  const r3 = EASE.out(seg(tl0, 3.5, 3.6)) * (1 - EASE.io(seg(tl0, 3.8, 3.95))), d3 = EASE.out(seg(tl0, 3.45, 3.6)), k3 = EASE.out(seg(tl0, 3.62, 3.68)) * (1 - EASE.io(seg(tl0, 3.9, 4.2)));
  const fall = EASE.in(seg(tl0, 3.75, 4.0));
  const qP = Object.assign({}, GUARD, { lean: 0.07 + 0.16 * r1 + 0.14 * r3 + 0.1 * h2, hx: 0.05 * r1 + 0.03 * r3, hBx: lerp(0.2, 0.44, Math.max(r1, r3)), hBy: lerp(-0.69, r3 > 0 ? -0.74 : -0.72, Math.max(r1, r3)), hFx: lerp(0.14, 0.34, h2), hFy: lerp(-0.66, -0.74, h2), tilt: -0.04 - 0.06 * h2 });
  if (fall > 0) Object.assign(qP, { hy: lerp(-0.39, -0.12, fall), lean: lerp(qP.lean, -0.1, fall), fFx: lerp(-0.13, 0.14, fall), fBx: lerp(0.15, 0.32, fall), hFx: 0.1, hFy: lerp(-0.66, -0.2, fall), hBx: 0.18, hBy: lerp(-0.69, -0.22, fall), tilt: 0.1 });
  const qK = Object.assign({}, GUARD, { hx: -0.06 * s1 + 0.02 * s2, lean: 0.07 + 0.2 * s1 + 0.12 * s2 + 0.25 * d3, tilt: 0.32 * s1 - 0.1 * s2 + 0.1 * d3, hy: -0.39 + 0.05 * s2 + 0.07 * d3 });
  return { qP, qK, k3, fall, hit3: tl0 >= 3.66 && tl0 < 3.75 };
}
function exFigs(tl0) { if (GYM_IN.Ey !== 1000) GYM_IN.Ey = 540; const e = exchange(tl0), K0 = cK(17, SPC.xK, XP.z, Object.assign({}, GUARD)), body = figWorld(K0, P(0.62, -0.5));
  const Pt = partner(SPC.xP, XP.z, e.qP, { mir: true, emo: e.fall > 0.2 ? 'shocked' : 'angry' }); const bl = figLocal(K0, figWorld(Pt, P(0.02, -0.48)));
  if (e.k3 > 0) Object.assign(e.qK, { hBx: lerp(0.2, Math.min(bl.x - 0.06, 0.34), e.k3), hBy: lerp(-0.69, bl.y, e.k3) });
  const K = cK(17, SPC.xK, XP.z, e.qK, { yaw: 0.35, emo6: e.k3 > 0.5 ? 'bandRage' : 'bandGrim' }); return { K, Pt, e }; }
SHOT.c07_s015a = (tl, sh, T) => {   // the partner breathes in: the gym noise drops; the sense view (grow 0.35): his breath in red
  cityAt(); const { K, Pt } = exFigs(tl); camOn(figWorld(Pt, rigHead(Pt.pose)), Pt.par, 2.0, 1000, 470); if (reg('s015a', [['kirito', K], ['partner', Pt]], { noClash: true })) return;
  const ear = W2S(figWorld(K, add(rigHead(K.pose), P(-0.07, 0.01))), K.par), ns = W2S(figWorld(Pt, NOSE_L(Pt)), Pt.par);
  const lines = []; for (let k = 0; k < 4; k++) { const A = gymInScr(1400, 780, k * 200), B = gymInScr(2800, 780, k * 200); lines.push([A.x, A.y, B.x, B.y]); }
  sonarView(g, tl + 0.3, { ear, grow: SONAR_C7, figs: [Object.assign({}, Pt, { sonCol: 'rgba(200,160,255,.85)', sonW: 4 }), Object.assign({}, K, { sonCol: 'rgba(200,160,255,.5)' })], threat: { at: ns, r: 40 * CAM.z, label: 'BREATH · RIGHT HAND' }, lines }); letterbox();
};
SHOT.c07_s015b = (tl, sh, T) => {   // knee height: the right hand punches empty air where his head was
  cityAt(); GYM_IN.Ey = 1000; const { K, Pt, e } = exFigs(0.72 + tl); camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(Pt, rigHead(Pt.pose)), 0.5), K.par, 1.8, 960, 460);
  if (reg('s015b', [['kirito', K], ['partner', Pt]], { noClash: true, hit: false })) return;
  cityBG(g, T, { low: true }); drawFigs(g, [K, Pt], T); const gl = figWorld(Pt, realHand(Pt.pose, 'handB')); swoosh(g, arcPts(q => W2S(figWorld(Pt, realHand(exchange(0.72 + q).qP && partner(SPC.xP, XP.z, exchange(0.72 + q).qP, { mir: true }).pose, 'handB')), Pt.par), Math.max(0, tl - 0.15), tl), 0, '255,255,255', 0.3);
  cityFG(g, T, { ropes: false }); finish(tl, T, 0);
};
SHOT.c07_s015c = (tl, sh, T) => {   // ECU: his foot twists on the canvas
  if (QA_MODE) return; cityAt(); const { Pt } = exFigs(1.9 + tl * 0.4); Pt.pose.angF = 0.35 * EASE.io(seg(tl, 0.05, 0.3)); const F = closeOn(Pt, FOOT_L(Pt), 2800, 960, 700);
  camTo({ x: 1950, y: 760, z: 3 }); cityBG(g, T, { dof: 16 }); drawFigs(g, [F], T, { rays: false }); pulseRing(g, 960, 760, tl - 0.1, 20, 420, '255,210,170', 2, 0.6, 0.35); finish(tl, T, 0);
};
SHOT.c07_s015d = (tl, sh, T) => {   // handheld: he slips left as the hook passes
  cityAt(); const { K, Pt } = exFigs(2.0 + tl); camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(Pt, rigHead(Pt.pose)), 0.5), K.par, 2.2, 960, 470); handheld(tl, 5, 4);
  if (reg('s015d', [['kirito', K], ['partner', Pt]], { noClash: true })) return; cityBG(g, T); drawFigs(g, [K, Pt], T); cityFG(g, T, { ropes: false }); finish(tl, T, 0);
};
SHOT.c07_s015e = (tl, sh, T) => {   // ECU: his shoulder rolls
  if (QA_MODE) return; cityAt(); const { Pt } = exFigs(3.3 + tl * 0.4); const F = closeOn(Pt, SHOULDER_L(Pt), 3400, 960, 540);
  camTo({ x: 1950, y: 500, z: 2.6 }); cityBG(g, T, { dof: 18 }); drawFigs(g, [F], T, { rays: false }); pulseRing(g, 960, 540, tl - 0.1, 20, 420, '255,210,170', 2, 0.6); finish(tl, T, 0);
};
SHOT.c07_s015f = (tl, sh, T) => {   // camera on the canvas: the punch passes over his head as his hook sinks into the ribs
  cityAt(); GYM_IN.Ey = 1000; const t0 = 3.4 + tl * 0.55, { K, Pt, e } = exFigs(t0); camOn(figWorld(K, P(0.3, -0.55)), K.par, 2.0, 900, 520); shake(t0, 3.66, 12);
  if (reg('s015f', [['kirito', K], ['partner', Pt]], { noClash: true, hit: e.k3 > 0.3 })) return;
  cityBG(g, T, { low: true }); drawFigs(g, [Pt, K], T); const at = W2S(figWorld(K, realHand(K.pose, 'handB')), K.par); impactFX(g, t0 - 3.66, at, 0.45);
  cityFG(g, T, { ropes: false }); finish(tl, T, 0); if (Math.round((t0 - 3.66) / 0.55 * 30) === 0) impactFrame(g, 0, at.x, at.y, tl);
};
SHOT.c07_s015g = (tl, sh, T) => {   // wide: the partner sits down on the canvas, surprised; the whole gym has stopped; the ropes still sway
  cityAt(); const { K, Pt } = exFigs(4.2); Pt.pose.emo = 'shocked'; camTo({ x: 1700, y: 520, z: 1.2 });
  const M = [0, 1, 2].map(k => { const p = cityPlace(-200 + k * 500, 200 + k * 150); const F = townFig('passer:' + (50 + k), p.x, p.y, SA * p.k, { hy: -0.46, tilt: -0.05 }, { yaw: 0.6, emo: 'shocked' }); F.par = p.par; return F; });
  if (reg('s015g', [['kirito', K], ['partner', Pt]], { noClash: true, noBalance: true })) return;
  cityBG(g, T); drawFigs(g, M, T); drawFigs(g, [K, Pt], T); gymInRot(g); g.save(); g.translate(0, Math.sin(tl * 14) * 3 * (1 - tl / 0.6)); cityRingSide(g, 'front'); g.restore(); finish(tl, T, 0);
};
SHOT.c07_s016 = (tl, sh, T) => {   // merged s016-s019: the replay frozen: 1 breath, 2 foot, 3 shoulder; then a chalk timeline: each sound well before its punch
  cityAt(); const [i, lt, u] = cutIdx(tl, [0, 1.28, 2.72, 4.24]);
  if (i < 3) { if (QA_MODE) return; const t0 = [0.0, 1.95, 3.4][i], { K, Pt } = exFigs(t0); if (i === 0) Pt.pose.headFx = (ctx, R) => { dexNose(1)(ctx, R); ctx.fillStyle = '#d8283a'; ctx.fillRect(-R * 1.02, -R * 0.55, R * 2.04, R * 0.14); }; const loc = [NOSE_L, FOOT_L, SHOULDER_L][i](Pt); const F = closeOn(Pt, loc, [3800, 2800, 3400][i], 960, 540);
    camTo({ x: 1950, y: [450, 760, 500][i], z: 2.6 }); cityBG(g, T, { dof: 18 }); drawFigs(g, [F], T, { rays: false });
    g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 0, W, H); g.restore();
    chalk(g, chalkArc(960, 540, 130, 0, 7, 30), seg(lt, 0.05, 0.5), 7, 900 + i); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,10,14,.6)'; g.beginPath(); g.arc(1560, 300, 110, 0, 7); g.fill(); g.restore(); chalkWord(g, String(i + 1), 1560, 345, 150, seg(lt, 0.2, 0.4)); finish(tl, T, 0); return; }
  const { K, Pt } = exFigs(3.0); camTo({ x: 2050, y: 480, z: lerp(1.8, 1.25, EASE.out(seg(lt, 0, 1.0))) }); if (reg('s019', [['kirito', K], ['partner', Pt]], { noClash: true })) return;
  cityBG(g, T); drawFigs(g, [K, Pt], T); cityFG(g, T); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,12,20,.45)'; g.fillRect(0, 0, W, H);
  const y0 = 860; chalk(g, [P(260, y0), P(1660, y0)], seg(lt, 0.1, 0.6), 6, 910, 1, true); chalkWord(g, 'time', 1700, y0 + 50, 40, seg(lt, 0.5, 0.7));
  [['breath', 'right'], ['squeak', 'hook'], ['rustle', 'body']].forEach(([s0, p0], k) => { const x = 380 + k * 440, a = seg(lt, 0.6 + k * 0.4, 0.9 + k * 0.4);
    soundMark(g, x, y0 - 40, a, 920 + k); chalkWord(g, s0, x, y0 + 50, 34, a); chalk(g, chalkArc(x + 230, y0 - 20, 60, Math.PI, Math.PI * 2, 12), seg(lt, 0.8 + k * 0.4, 1.1 + k * 0.4), 5, 930 + k, 1, true); chalkWord(g, p0, x + 230, y0 - 100, 34, seg(lt, 0.9 + k * 0.4, 1.1 + k * 0.4)); });
  finish(tl, T, 0);
};
SHOT.c07_s020 = (tl, sh, T) => {   // "Late." Nana from behind at the apron, soft; the partner gapes up at her from the canvas
  cityAt(); const { K, Pt } = exFigs(4.2); Pt.pose.emo = tl > 0.5 && tl < 0.6 ? 'blink' in EMO_G ? 'blink' : 'shocked' : 'shocked'; Pt.pose.yaw = 0.8; Pt.pose.headTilt = -0.05 - 0.1 * EASE.out(seg(tl, 0.2, 0.5)); camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(Pt, rigHead(Pt.pose)), 0.5), K.par, 1.7, 1100, 460);
  if (reg('s020', [['kirito', K], ['partner', Pt]], { noClash: true, noBalance: true })) return;
  cityBG(g, T); drawFigs(g, [K, Pt], T); cityFG(g, T);
  const N = nanaF(0, 0, 1, { back: true, q: { hx: 0, hy: -0.4, lean: 0.1, fFx: -0.08, fBx: 0.08, hFx: 0.02, hFy: -0.42, hBx: 0.08, hBy: -0.42, tilt: 0.06 + lipAt('c07_s020', 'nana', tl) * 0.03 } }); N.pose.legs = false;
  Object.assign(N, { x: 300, y: 1450, s: 1150 * 0.76, screen: true, blur: 10, lk: 0.5 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T, 0);
};
SHOT.c07_s021 = (tl, sh, T) => {   // "She is smiling." Kirito sharp in front, Nana soft in profile behind | ECU: his ear and the corner of his mouth; a soft ring from her side; his mouth lifts too
  cityAt(); const [i, lt] = cutIdx(tl, [0, 1.14]); const lift = i === 1 ? ss(seg(lt, 0.4, 0.8)) : 0;
  const K = cK(17, SPC.xK, SPC.z, Object.assign({}, GUARD, { hFy: -0.45, hBy: -0.46, hFx: 0.02, hBx: 0.08, tilt: 0.08 }), { yaw: -0.2, emo6: lift > 0.5 ? 'bandSmile' : 'bandGrim' });
  if (i === 0) { camOn(figWorld(K, rigHead(K.pose)), K.par, 2.4, 1100, 470); if (reg('s021', [['kirito', K]])) return; cityBG(g, T, { dof: 6 }); drawFigs(g, [K], T);
    const N = nanaF(0, 0, 1, { mir: false, back: true, q: { hx: 0, hy: -0.4, lean: 0.1, fFx: -0.08, fBx: 0.08, hFx: 0.02, hFy: -0.42, hBx: 0.08, hBy: -0.42, tilt: 0.06 } }); N.pose.legs = false;
    Object.assign(N, atHeadC(N.pose, 420, 520, 1300 * 0.76), { blur: 12, lk: 0.4 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T, 0); return; }
  if (QA_MODE) return; const F = closeOn(K, add(rigHead(K.pose), P(-0.02, 0.05)), 3600, 1100, 520); camTo({ x: 1950, y: 420, z: 2.6 }); cityBG(g, T, { dof: 18 }); drawFigs(g, [F], T, { rays: false });
  pulseRing(g, 200, 520, lt - 0.1, 40, 900, '255,220,200', 2, 1.0); finish(tl, T, 0);
};
function atHeadC(pose, sx, sy, S) { const hc = rigHead(pose); return { x: sx - hc.x * S, y: sy - hc.y * S, s: S, screen: true }; }
