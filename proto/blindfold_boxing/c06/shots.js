// =================== c06 shots: Clicks. Kirito 13 -> 15 in Nana's gym (lead's set), the bag, echoes, the old men ===================
// Sonar curve: c05 0.1 -> c06 0.2 (s014b: the bag read by a click, still blurry and short).
const SFX = {"c06_s001": [[0, "busy_gym", -14], [0, "rope_tap", 0], [0.3, "step", -14], [1.2, "cloth", -12]], "c06_s002": [[0, "rope_tap", -4], [1.0, "slowmo_whoosh", -10], [1.1, "rope_tap", 2], [1.95, "rope_tap", 2]], "c06_s004": [[0.1, "cloth", -6], [0.15, "chain_creak", -2], [0.75, "tongue_click", 0], [0.98, "tongue_click", 0], [1.15, "pop", -22]], "c06_s005": [[0, "chain_creak", -8], [0.3, "cloth", -10], [0.5, "room_tone", 0], [2.35, "bag_thud", 4], [2.36, "punch_toon", -6], [2.55, "body_fall", 0], [2.7, "tongue_click", 4], [3.1, "tongue_click", 2], [4.6, "tongue_click", 0], [4.85, "tongue_click", 0], [5.2, "pop", -20], [5.3, "chain_creak", -12]], "c06_s009": [[0, "traffic", 0], [0.2, "cane", -4], [0.35, "tongue_click", -4], [0.8, "step", -10], [1.1, "cane", -4], [1.25, "tongue_click", -4], [1.7, "step", -10], [2.0, "cane", -4]], "c06_s010": [[0.3, "chalk_scratch", 0], [1.6, "chalk_scratch", -2], [3.5, "chalk_scratch", 0], [5.2, "soft_chime", -6]], "c06_s012": [[0.2, "chalk_circle", 0], [1.0, "chalk_scratch", -2]], "c06_s013": [[0, "room_tone", 0], [0.5, "tongue_click", 0], [0.6, "chain_creak", -10]], "c06_s014a": [[0, "chain_creak", -4], [0.2, "bag_whoosh", -6]], "c06_s014b": [[0, "hard_cut_silence"], [0.02, "tongue_click", 2], [0.08, "sonar_ping", -2], [0.45, "slowmo_whoosh", -2], [0.5, "cloth", -8]], "c06_s014c": [[0.15, "tongue_click", 0], [0.4, "swish", -6], [0.55, "bag_thud", 4], [0.56, "punch_toon", -4], [0.6, "dust", -12]], "c06_s014d": [[0, "chain_rattle", 2], [0.1, "chain_creak", -4]], "c06_s015": [[0.3, "chalk_scratch", 0], [1.2, "pop", -18], [2.0, "chalk_scratch", -2], [4.7, "chalk_scratch", 0], [5.6, "pop", -18], [6.0, "boing", -16], [6.5, "chalk_scratch", 0], [8.5, "tick", -10], [9.2, "chalk_scratch", -2]], "c06_s018": [[0.2, "chalk_scratch", -4], [1.5, "chalk_scratch", -6], [3.0, "room_tone", 0], [3.2, "leather", 2], [3.4, "glove_creak", 0], [4.6, "swish", -10], [5.7, "cloth", -8], [6.0, "swish", -6], [6.1, "step", -10]], "c06_s021": [[0, "radio", -6], [0.2, "knob_click", -2], [1.0, "knob_click", -2], [1.8, "knob_click", -2], [2.6, "knob_click", -2], [0.3, "radio_crowd_swell", -8]], "c06_s022": [[0, "radio_crowd", -4], [0.2, "glove_on_glove", -4], [0.55, "swish", -10], [0.9, "glove_on_glove", -4], [1.3, "step", -10], [1.6, "glove_on_glove", -4]], "c06_s023": [[0, "radio_crowd", -10], [0.3, "step", -14], [0.9, "step", -14], [1.5, "step", -14], [2.0, "pop_in", -10], [0.6, "pop_in", -10], [1.3, "pop_in", -10], [2.9, "slowmo_whoosh", -10], [3.4, "cloth", -8], [3.9, "cloth", -6]], "c06_s025": [[0, "radio_crowd", -10], [0.5, "swish_big", -6], [0.8, "punch_light", 0], [0.81, "glove_hit", -2], [1.0, "cloth", -6], [1.9, "breath", -2], [2.3, "body_on", -10], [2.6, "breath", -4], [3.1, "breath", -6], [3.7, "leather", -6], [3.9, "chain_creak", -14], [5.2, "radio_crowd", -12]], "c06_s028": [[0.05, "pop_in", -4], [0.85, "tongue_click", 0], [1.2, "punch_toon", -4], [1.22, "pop", -6], [1.25, "ding", -8]]};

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
// the heavy bag under our control: o.angle overrides the set's own sway (lead's gymInBagAngle is a plain function: wrap it)
const _bagAngle0 = gymInBagAngle; gymInBagAngle = (t, o = {}) => (o.angle != null ? o.angle : _bagAngle0(t, o));
const BAG_L = (GYM_IN.bag.top + GYM_IN.bag.bot) / 2 - GYM_IN.CEIL;
const bagSwing = (t, a0, ph = 0, damp = 0.05) => a0 * Math.cos(2.44 * t + ph) * Math.exp(-damp * t);   // a pendulum ~1.6 m long
const bagPt = (a, y = 600) => { const r = y - GYM_IN.CEIL; return P(GYM_IN.bag.x + Math.sin(a) * r, GYM_IN.CEIL + Math.cos(a) * r); };   // world (x, y) at z 0
const W2D = (x, y, z = 0) => gymInScr(x, y, z);   // world -> screen (with the camera)
// rings of sound in the real room: a click from a mouth, an echo coming back from an object
function clickRings(ctx, at, age, col = '200,175,255', n = 2, r1 = 520) { pulseRing(ctx, at.x, at.y, age, 12, r1, col, n, 0.8); }
const SONAR_GROW = 0.2;
function gymAt(mood) { gymMood(mood); gymLight(); }

// ---------------------------------------------------------------- the shots
SHOT.c06_s001 = (tl, sh, T) => {   // floor-level wide: he skips fast and clean; two old men behind skip slowly, out of time
  gymAt('evening'); camTo({ x: 160, y: 500, z: 1.25 });
  const K = sgSkip('kirito13', 120, 140, tl, { rate: 2.3, amp: 1.4, yaw: 0.15, pose: KFACE('bandFlat') });
  const O1 = sgSkip('old2', -200, 360, tl, { rate: 0.9, ph: 1.3, yaw: 0.3 }), O2 = sgSkip('old4', 420, 380, tl, { rate: 0.8, ph: 2.1, yaw: 0.3, mir: true });
  if (reg('s001', [['kirito', K], ['old', O1], ['old2', O2]], { noBalance: true })) return;
  gymBG(g, T, { gin: { low: true } }); drawFigs(g, [O1, O2, K], T); gymFore(g, T, { fgProps: false }); finish(tl, T);
};
SHOT.c06_s002 = (tl, sh, T) => {   // medium on him skipping | slow motion: the rope slaps the floor, a ring at every hit, tilt up to his ear
  gymAt('evening'); const [i, lt, u] = cutIdx(tl, [0, 1.0]);
  const slow = i === 1 ? 1.0 + lt * 0.3 : tl, K = sgSkip('kirito13', 120, 140, slow, { rate: 2.3, amp: 1.4, yaw: 0.15, pose: KFACE('bandFlat') });
  if (i === 0) { camHead(K, 2.2, 960, 380); if (reg('s002', [['kirito', K]], { noBalance: true })) return; gymBG(g, T); drawFigs(g, [K], T); finish(tl, T); return; }
  const ft = figWorld(K, P(0.02, 0)), ear = figWorld(K, add(rigHead(K.pose), P(-0.07, 0.01))), tu = EASE.io(seg(lt, 0.3, 1.5));
  camOn(lerpP(ft, ear, tu), K.par, 4.2, 960, 560); if (reg('s002b', [['kirito', K]], { noBalance: true })) return;
  gymBG(g, T, { dof: 14 }); drawFigs(g, [K], T, { rays: false });
  const ph = slow * 2.3; for (let k = 0; k < 3; k++) { const hit = (Math.floor(ph) - k) / 2.3, age = slow - hit; if (age < 0 || age > 1.4) continue;
    const f = W2S(ft, K.par); pulseRing(g, f.x, f.y, age * 0.8, 20, 900, '235,225,255', 1, 1.2, 0.3); }
  const e = W2S(ear, K.par); if (tu > 0.9) pulseRing(g, e.x, e.y, lt - 1.45, 20, 160, '200,175,255', 2, 0.6);
  finish(tl, T);
};
// the bag scene: Kirito (13) stands square in the bag's arc, facing it (it hangs to his right)
const KB = { x: 480, z: 0 };
const kirBag = (q = {}, o = {}) => kirAt(13, KB.x, KB.z, Object.assign({ hy: -0.445, lean: 0.03, fFx: -0.08, fBx: 0.09, hFx: 0.05, hFy: -0.42, hBx: 0.09, hBy: -0.42, tilt: 0.04 }, q), Object.assign({ mir: true, yaw: 0.3 }, o));
SHOT.c06_s004 = (tl, sh, T) => {   // wide: Nana's arm shoves the bag away; he stands in its arc and clicks twice
  gymAt('evening'); const a = tl < 0.15 ? -0.06 - tl * 2 : bagSwing(tl - 0.15, -0.38, 0, 0.02); camTo({ x: 380, y: 520, z: 1.35 });
  const K = kirBag({}, { pose: KFACE(tl > 0.7 && tl < 1.1 ? 'bandFlat' : 'bandGrim', tl > 0.72 && tl < 0.8 || tl > 0.95 && tl < 1.03 ? 0.4 : 0, 1) });
  if (reg('s004', [['kirito', K]])) return;
  gymBG(g, T, { gin: { angle: a } }); drawFigs(g, [K], T);
  // Nana on the left edge: her back and arm pushing, soft (she is between us and the bag)
  const N = nanaF(0, 0, 1, { back: true, q: { hx: 0, hy: -0.4, lean: 0.22, fFx: -0.1, fBx: 0.12, hFx: 0.2, hFy: -0.5, hBx: 0.36 + Math.min(0.06, tl * 0.4), hBy: -0.55, tilt: 0.06 } });
  Object.assign(N, { x: 40, y: 1230, s: 900 * 0.76, screen: true, blur: 6, lk: 0.5 }); N.pose.legs = false; drawFigs(g, [N], T, { rays: false });
  const m = W2S(figWorld(K, add(rigHead(K.pose), P(0.1, 0.07))), K.par), b = W2D(bagPt(a, 590).x, 590, 0);
  for (const c of [0.75, 0.98]) clickRings(g, m, tl - c, '200,175,255', 1, 460); if (tl > 1.15) pulseRing(g, b.x, b.y, tl - 1.15, 10, 300, '255,180,120', 1, 0.6);
  gymFore(g, T, { fgProps: false }); finish(tl, T);
};
SHOT.c06_s005 = (tl, sh, T) => {   // merged s005 (the bag swings silently, he turns the wrong way) + s006 (the thud: flat on his back, freeze) + s007 (ECU: the click) + s008 (two clicks, the echo comes back)
  gymAt('evening'); const [i, lt, u] = cutIdx(tl, [0, 2.68, 4.32]);
  if (i === 0) {
    const hitT = 2.35, a = lt < hitT ? bagSwing(lt + 0.6, 0.5, 0, 0.0) * 0.4 + 0.42 * EASE.in(seg(lt, 1.6, hitT)) : 0.42 - 0.3 * EASE.out(seg(lt, hitT, 2.68));
    const fall = EASE.in(seg(lt, hitT, hitT + 0.22)), snap = lt >= hitT && lt < hitT + 0.25;
    const K = kirBag({ tilt: lt < 0.3 ? 0.04 : 0.12, lean: lerp(0.03, -0.2, fall), hFx: lerp(0.05, 0.25, fall), hFy: lerp(-0.42, -0.7, fall), hBx: lerp(0.09, 0.3, fall), hBy: lerp(-0.42, -0.74, fall) },
      { yaw: lt < 0.3 ? 0.3 : -0.6, pose: Object.assign(KFACE(lt >= hitT ? 'bandRage' : 'bandFlat'), lt >= hitT ? { faceFn: faceHit } : {}) });
    if (fall > 0) { K.rot = -fall * 1.48; K.px = 0.0; K.py = 0; K.shadow = false; }
    camTo({ x: lerp(440, 560, fall), y: lerp(580, 720, fall), z: 1.75 }); handheld(lt, 2.5, 5); shake(lt, hitT, 18);
    if (reg('s005', [['kirito', K]], { hit: lt >= hitT - 0.05, snap, noBalance: fall > 0 })) return;
    gymBG(g, T, { gin: { angle: a } }); drawFigs(g, [K], T);
    if (lt >= hitT) { const at = W2D(bagPt(0.42, 640).x + 50, 640, 0); impactFX(g, lt - hitT, at, 0.55); }
    finish(tl, T); if (lt >= hitT + 0.22) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, W, H); g.restore(); flashWhite(g, 0.35 * (1 - seg(lt, hitT + 0.22, hitT + 0.3))); }   // freeze on the fall
    if (Math.round((lt - hitT) * 30) === 0) impactFrame(g, 0, 960, 540, tl); return;
  }
  if (i === 1) {   // ECU on his mouth, the wrap's lower edge at the top of the frame: two clicks, rings out of the mouth
    const clk = [0.05, 0.42], v = clk.some(c => lt > c && lt < c + 0.1) ? 0.45 : 0;
    const pose = toPose(Object.assign({}, STANDQ, { tilt: 0.04 }), Object.assign({ yaw: 0.2, legs: false, armFOver: false, armBOver: false, noContact: true }, KFACE('bandGrim', v, Math.round(lt * 30))));
    const R = 0.135 * 5200, K = { x: 0, y: 0, s: 5200, mir: true, screen: true, pose }; const hc = rigHead(pose); Object.assign(K, { x: 960 + hc.x * 5200, y: 300 - (hc.y + 0.06) * 5200 });
    if (reg('s007', [['kirito', K]])) return;
    camTo({ x: 400, y: 450, z: 2.2 }); gymBG(g, T, { dof: 20 }); drawFigs(g, [K], T, { rays: false });
    for (const c of clk) clickRings(g, P(960, 610), lt - c, '220,200,255', 2, 900);
    finish(tl, T); return;
  }
  // wide: he stands again in the bag's arc; two clicks travel out, an orange echo comes back from the bag to his ear
  const a = bagSwing(lt + 1.2, 0.18, 0, 0.0), K = kirBag({ tilt: 0.1 }, { pose: KFACE('bandGrim', (lt > 0.28 && lt < 0.36) || (lt > 0.53 && lt < 0.61) ? 0.45 : 0, 1) });
  camTo({ x: 380, y: 540, z: 1.45 }); if (reg('s008', [['kirito', K]])) return;
  gymBG(g, T, { gin: { angle: a } }); drawFigs(g, [K], T);
  const m = W2S(figWorld(K, add(rigHead(K.pose), P(0.1, 0.07))), K.par), ear = W2S(figWorld(K, add(rigHead(K.pose), P(-0.07, 0.01))), K.par), b = W2D(bagPt(a, 590).x, 590, 0);
  for (const c of [0.28, 0.53]) clickRings(g, m, lt - c, '200,175,255', 1, 700);
  const e = seg(lt, 0.9, 1.6); if (e > 0 && e < 1) { const p = lerpP(b, ear, EASE.io(e)); g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); g.arc(p.x, p.y, 30 + 40 * (1 - e), 0, 7); wl(g, 4, `rgba(255,170,100,${0.8 * (1 - e * 0.5)})`); g.stroke(); g.restore(); }
  if (lt > 1.55) pulseRing(g, ear.x, ear.y, lt - 1.55, 10, 120, '255,190,130', 2, 0.6);
  finish(tl, T);
};
SHOT.c06_s009 = (tl, sh, T) => {   // street: a blind man walks with a white cane, clicking; rings come back off the lamp post and a café table
  gymExtLight({}); const B = walkFig('passer:7', 420, FL, SA, 'walk', tl + 0.3, { yaw: 0.2, emo: 'look', pose: { headFx: wrapFx({ tails: 0 }), faceFn: faceBand('bandFlat') } }), P2 = walkFig('passer:3', 1700, FL, SA, 'walk', tl, { yaw: 0.3, mir: true });
  camTo({ x: 700 + tl * 60, y: 560, z: 1.15 });
  B.after = c => { const h = figWorld(B, realHand(B.pose, 'handB')), tip = P(h.x + 0.36 * B.s + Math.sin(tl * 5.2) * 0.12 * B.s, FL - 4); wl(c, 9, C.line); line2(c, h.x, h.y, tip.x, tip.y); wl(c, 5, '#f4f2ec'); line2(c, h.x, h.y, lerp(h.x, tip.x, 0.86), lerp(h.y, tip.y, 0.86)); wl(c, 5, '#d02a2a'); line2(c, lerp(h.x, tip.x, 0.86), lerp(h.y, tip.y, 0.86), tip.x, tip.y); };
  if (reg('s009', [['passer', B], ['passer2', P2]], { noClash: true })) return;
  gymExtBG(g, tl + 6, {}); drawFigs(g, [B, P2], tl);
  const m = W2S(figWorld(B, add(rigHead(B.pose), P(0.1, 0.07))));
  for (const c of [0.35, 1.25, 2.15]) { clickRings(g, m, tl - c, '200,175,255', 1, 600); const lp = W2S(P(B.x + 520, 600)); if (tl > c + 0.35) pulseRing(g, lp.x, lp.y, tl - c - 0.35, 10, 220, '255,180,120', 1, 0.6); }
  gymExtFG(g, tl + 6, { noWires: true }); finish(tl, T);
};
// ---------------------------------------------------------------- chalk explainers
SHOT.c06_s010 = (tl, sh, T) => {   // 2011: a scanner tube, two chalk figures slide in | the chalk brain: echoes in at the ear, the seeing part lights up
  if (QA_MODE) return; const [i, lt] = cutIdx(tl, [0, 3.4]); chalkBoard(g, tl, { z: 1 + tl * 0.004 });
  if (i === 0) { chalkWord(g, '2011 · BRAIN SCAN', 960, 200, 70, seg(lt, 0.1, 0.4));
    const tube = []; chalk(g, [P(760, 420), P(1500, 420)], seg(lt, 0.2, 0.6), 7, 501); chalk(g, [P(760, 700), P(1500, 700)], seg(lt, 0.3, 0.7), 7, 502);
    chalk(g, chalkArc(760, 560, 140, -Math.PI / 2, Math.PI * 1.5, 30).map(p => P(760 + (p.x - 760) * 0.35, p.y)), seg(lt, 0.4, 0.8), 6, 503); chalk(g, chalkArc(1500, 560, 140, -Math.PI / 2, Math.PI / 2, 16).map(p => P(1500 + (p.x - 1500) * 0.35, p.y)), seg(lt, 0.5, 0.9), 6, 504);
    chalk(g, [P(700, 760), P(1600, 760)], seg(lt, 0.7, 1.0), 5, 505);   // the bed
    for (let k = 0; k < 2; k++) { const x = lerp(420 - k * 180, 980 + k * 260, EASE.io(seg(lt, 1.0 + k * 0.9, 1.9 + k * 0.9))); g.save(); g.translate(x, 742); g.rotate(-Math.PI / 2); chalkStick(g, 0, 0, 230, 1, 30 + k, 0); g.restore(); }
  } else { const br = chalkBrain(g, 960, 470, 320, { draw: 1, eye: 1, eyeX: 1, ear: seg(lt, 0.3, 1.3), glow: ss(seg(lt, 1.2, 1.8)) * (0.85 + 0.15 * Math.sin(lt * 8)), vc: 1 });
    const e = P(960 + 0.15 * 320, 470 + 0.95 * 320); for (let k = 0; k < 3; k++) pulseRing(g, e.x - 160, e.y, lt - 0.1 - k * 0.3, 10, 160, '240,240,232', 1, 0.8);
    chalkWord(g, 'ECHO', e.x - 300, e.y + 20, 48, seg(lt, 0.2, 0.5)); chalkWord(g, 'SEEING', br.vc.x + 260, br.vc.y - 160, 48, seg(lt, 1.3, 1.6)); }
  finish(tl, T, 0.1);
};
SHOT.c06_s012 = (tl, sh, T) => {   // one of the two is circled; a chalk band appears over its eyes. BLIND AT 14
  if (QA_MODE) return; chalkBoard(g, tl);
  chalkStick(g, 700, 820, 420, 1, 41, 0); chalkStick(g, 1220, 820, 420, 1, 42, seg(tl, 0.7, 1.0));
  chalk(g, chalkArc(1220, 600, 260, -2.4, -2.4 + Math.PI * 2.1, 40).map(p => P(p.x, 600 + (p.y - 600) * 1.15)), seg(tl, 0.15, 0.7), 9, 43);
  chalkWord(g, 'BLIND AT 14', 1220, 200, 80, seg(tl, 1.0, 1.3)); finish(tl, T, 0.1);
};
SHOT.c06_s013 = (tl, sh, T) => {   // knee height: back to the 13-year-old in the bag's path, jaw set; one click
  gymAt('evening'); const K = kirBag({ tilt: 0.08 }, { pose: KFACE('bandGrim', tl > 0.5 && tl < 0.6 ? 0.45 : 0, 1) }); camHead(K, 2.4, 1000, 430, 0.04);
  if (reg('s013', [['kirito', K]])) return;
  gymBG(g, T, { gin: { angle: bagSwing(tl, 0.12) } }); drawFigs(g, [K], T);
  clickRings(g, W2S(figWorld(K, add(rigHead(K.pose), P(0.1, 0.07))), K.par), tl - 0.5, '200,175,255', 2, 400); finish(tl, T);
};
// the dodge: the bag comes from his right (screen left); he slips back and away, then hooks it on the way back
const DODGE = { a0: 0.46 };
SHOT.c06_s014a = (tl, sh, T) => {   // low, behind the bag: it swings at him
  gymAt('evening'); const a = lerp(-0.1, 0.34, EASE.in(seg(tl, 0, 0.84))); const K = kirBag({ hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69, hy: -0.4, fFx: -0.12, fBx: 0.14 }, { pose: KFACE('bandGrim') });
  camTo({ x: 330, y: 500, z: 1.7, rot: -0.04 }); if (reg('s014a', [['kirito', K]])) return;
  gymBG(g, T, { gin: { angle: a, low: true }, dof: 3 }); drawFigs(g, [K], T);
  streaks(g, tl, 1, 0.25 * seg(tl, 0.3, 0.84), 61, 40); finish(tl, T);
};
SHOT.c06_s014b = (tl, sh, T) => {   // a click, the sense view (grow 0.2): the bag outlined in red; then slow motion: he leans back, it misses by a finger
  gymAt('evening'); const sv = tl < 0.42, lt = tl - 0.42, lean = EASE.out(seg(lt, 0, 0.3));
  const a = sv ? 0.3 : lerp(0.3, 0.44, seg(lt, 0, 0.54));
  const K = kirBag({ hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69, hy: -0.4 + lean * 0.01, fFx: -0.12, fBx: 0.14, lean: lerp(0.03, -0.17, lean), hx: lerp(0, 0.06, lean), tilt: lerp(0.04, -0.1, lean) }, { pose: KFACE('bandGrim', tl < 0.08 ? 0.45 : 0, 1) });
  camOn(figWorld(K, P(0.02, -0.62)), K.par, 2.3, 980, 540);
  if (reg('s014b', [['kirito', K]])) return;
  if (sv) { const ear = W2S(figWorld(K, add(rigHead(K.pose), P(-0.07, 0.01))), K.par), bp = W2D(bagPt(a, 590).x, 590, 0);
    const lines = []; for (let k = 0; k < 4; k++) { const A = W2D(-300, 900, k * 120), Bp = W2D(1100, 900, k * 120); lines.push([A.x, A.y, Bp.x, Bp.y]); }
    sonarView(g, tl, { ear, grow: SONAR_GROW, figs: [Object.assign({}, K, { sonCol: 'rgba(186,140,255,.4)' })], threat: { at: bp, r: 70 * CAM.z, label: 'BAG · RIGHT · 0.3 s' }, lines }); letterbox(); return; }
  gymBG(g, T, { gin: { angle: a } }); drawFigs(g, [K], T);
  finish(tl, T);
};
SHOT.c06_s014c = (tl, sh, T) => {   // it swings back: click, slip, a short hook as it passes; snap zoom on the impact, dust off the leather
  gymAt('evening'); const hitT = 0.55, a = tl < hitT ? lerp(0.44, 0.25, EASE.io(seg(tl, 0, hitT))) : 0.25 - 0.22 * EASE.out(seg(tl, hitT, 1.08));
  const k = tl < hitT - 0.07 ? 0 : tl < hitT ? (tl - (hitT - 0.07)) / 0.07 : 1 - 0.6 * seg(tl, hitT + 0.15, 1.0);   // 2-frame strike, short hold
  const tgt = bagPt(a, 610), K0 = kirBag({}, {}), loc = figLocal(K0, gymInP(tgt.x, tgt.y, 0));
  const K = kirBag({ hFx: 0.14, hFy: -0.66, hy: -0.39, fFx: -0.12, fBx: 0.14, lean: 0.1 + 0.08 * k, hx: 0.02 * k, hBx: lerp(0.2, Math.min(loc.x, 0.36), k), hBy: lerp(-0.69, loc.y, k), tilt: 0.02 }, { pose: KFACE(k > 0.5 ? 'bandRage' : 'bandGrim', tl > 0.15 && tl < 0.22 ? 0.45 : 0, 1) });
  const sn = EASE.out(seg(tl, hitT, hitT + 0.1)); camOn(lerpP(figWorld(K, P(0.1, -0.6)), gymInP(tgt.x, tgt.y, 0), 0.5 * sn), K.par, lerp(1.9, 2.8, sn), 960, 540); shake(tl, hitT, 14);
  if (reg('s014c', [['kirito', K]], { hit: k > 0.5 })) return;
  gymBG(g, T, { gin: { angle: a } }); drawFigs(g, [K], T);
  const at = W2D(tgt.x, tgt.y, 0); impactFX(g, tl - hitT, at, 0.45); dustPuff(g, at.x, at.y + 30, tl - hitT, 1.4);
  finish(tl, T); if (Math.round((tl - hitT) * 30) === 0) impactFrame(g, 0, at.x, at.y, tl); if (Math.round((tl - hitT) * 30) === 1) impactFrame(g, 1);
};
SHOT.c06_s014d = (tl, sh, T) => {   // the bag spins on its chain: tilt up to the ceiling hook, the chain rattling
  if (QA_MODE) return; gymAt('evening'); const u = EASE.io(seg(tl, 0.05, 0.7)), a = -0.03 + Math.sin(tl * 9) * 0.02;
  camOn(gymInP(GYM_IN.bag.x, lerp(560, 260, u), 0), 1, 2.6, 960, 540); gymBG(g, T, { gin: { angle: a, bagAmp: 0 }, dof: 4 });
  const c = W2D(GYM_IN.bag.x, 230, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 6; k++) { const yy = c.y + k * 40 + (tl * 300 % 40); star4(g, c.x + Math.sin(tl * 40 + k) * 6, yy, 8, 'rgba(255,230,200,.45)'); } g.restore();
  finish(tl, T);
};
SHOT.c06_s015 = (tl, sh, T) => {   // 1998: one ear plugged; the blind listener's arrow hits the sound | a sighted one misses | one degree, straight ahead
  if (QA_MODE) return; const [i, lt] = cutIdx(tl, [0, 4.6, 6.32]); chalkBoard(g, tl, { z: 1 + tl * 0.003 });
  const head = (cx, cy, r, seed, plug = true) => { chalk(g, chalkArc(cx, cy, r, 0, Math.PI * 2, 36).map(p => P(p.x, cy + (p.y - cy) * 1.12)), 1, 6, seed);   // top view: a round head, a nose, two ears
    chalk(g, [P(cx - 12, cy - r * 1.1), P(cx, cy - r * 1.28), P(cx + 12, cy - r * 1.1)], 1, 5, seed + 1);
    chalk(g, chalkArc(cx - r - 10, cy, 18, Math.PI * 0.6, Math.PI * 1.4, 8), 1, 5, seed + 2); chalk(g, chalkArc(cx + r + 10, cy, 18, -Math.PI * 0.4, Math.PI * 0.4, 8), 1, 5, seed + 3);
    if (plug) { chalk(g, [P(cx + r - 10, cy - 30), P(cx + r + 40, cy + 30)], 1, 7, seed + 4); chalk(g, [P(cx + r + 40, cy - 30), P(cx + r - 10, cy + 30)], 1, 7, seed + 5); } };
  if (i === 0) { chalkWord(g, '1998', 260, 220, 90, seg(lt, 0.1, 0.4)); chalkWord(g, 'blind since childhood', 960, 960, 44, seg(lt, 0.2, 0.6)); head(960, 600, 120, 600);
    const dot = P(1500, 420); if (lt > 1.1) { chalk(g, chalkArc(dot.x, dot.y, 20, 0, 7, 12), 1, 6, 610); pulseRing(g, dot.x, dot.y, lt - 1.1, 10, 120, '240,240,232', 2, 0.8); }
    const ang = lerp(-Math.PI / 2 - 0.9, Math.atan2(dot.y - 600, dot.x - 960), EASE.back(seg(lt, 1.6, 2.4))); if (lt > 1.6) chalk(g, [P(960, 600), P(960 + Math.cos(ang) * 460, 600 + Math.sin(ang) * 460)], 1, 7, 611, 1, true);
    if (lt > 2.4) chalkWord(g, '✓', dot.x + 60, dot.y - 30, 80, seg(lt, 2.4, 2.6)); }
  if (i === 1) { chalkWord(g, 'sighted', 960, 960, 44, seg(lt, 0.0, 0.3)); head(960, 600, 120, 620); const dot = P(1500, 420); chalk(g, chalkArc(dot.x, dot.y, 20, 0, 7, 12), 1, 6, 630);
    const ang = -Math.PI / 2 - 0.2 + Math.sin(lt * 9) * 0.5 * (1 - seg(lt, 0.8, 1.5)) + 0.35 * seg(lt, 0.8, 1.5); chalk(g, [P(960, 600), P(960 + Math.cos(ang) * 460, 600 + Math.sin(ang) * 460)], 1, 7, 631, 1, true);
    chalkWord(g, '?', 1200, 260, 130, seg(lt, 1.2, 1.4)); }
  if (i === 2) { head(960, 760, 110, 640, false); const d = seg(lt, 1.8, 2.6), a0 = -Math.PI / 2, a1 = a0 + 0.0175 * 8 * d;   // one degree, drawn 8x so it shows
    chalk(g, [P(960, 760), P(960 + Math.cos(a0) * 520, 760 + Math.sin(a0) * 520)], seg(lt, 0.3, 0.8), 6, 641);
    if (d > 0) chalk(g, [P(960, 760), P(960 + Math.cos(a1) * 520, 760 + Math.sin(a1) * 520)], 1, 6, 642);
    const dt = P(960 + Math.cos(a1) * 520, 760 + Math.sin(a1) * 520); chalk(g, chalkArc(dt.x, dt.y, 16, 0, 7, 10), 1, 6, 643); pulseRing(g, dt.x, dt.y, (lt % 0.9), 8, 90, '240,240,232', 1, 0.7);
    if (d > 0.5) { chalk(g, chalkArc(960, 760, 300, a0, a1, 10), 1, 5, 644); chalkWord(g, '1°', 1080, 380, 70, seg(lt, 2.4, 2.7)); }
    chalkWord(g, 'quiet room · straight ahead', 960, 980, 44, seg(lt, 0.2, 0.6)); }
  finish(tl, T, 0.1);
};
SHOT.c06_s018 = (tl, sh, T) => {   // merged s018 (his arm straight out; a chalk 1° wedge to the fist, ½ inch) + s019 (ECU the old man's glove creaks; Kirito's head already tips) + s020 (he slips the jab)
  gymAt('evening'); const [i, lt, u] = cutIdx(tl, [0, 3.0, 5.64]);
  if (i === 0) {
    const K = kirAt(13, 700, 0, { hy: -0.44, hBx: 0.36, hBy: -0.68, hFx: 0.06, hFy: -0.42, lean: 0.03, tilt: 0.0 }, { yaw: 0.1, pose: Object.assign(KFACE('bandFlat'), { gloves: 'kirito' }) });
    camOn(figWorld(K, P(0.2, -0.66)), K.par, 2.4, 960, 520); if (reg('s018', [['kirito', K]])) return;
    gymBG(g, T); drawFigs(g, [K], T); finish(tl, T);
    const hd = W2S(figWorld(K, rigHead(K.pose)), K.par), gl = W2S(figWorld(K, realHand(K.pose, 'handB')), K.par), A = Math.atan2(gl.y - hd.y, gl.x - hd.x), L = dist(hd, gl) + 40, A2 = A - 0.0175 * 6;
    chalk(g, [hd, P(hd.x + Math.cos(A) * L, hd.y + Math.sin(A) * L)], seg(lt, 0.2, 0.8), 5, 701); chalk(g, [hd, P(hd.x + Math.cos(A2) * L, hd.y + Math.sin(A2) * L)], seg(lt, 0.6, 1.2), 5, 702);
    chalkWord(g, '1°', hd.x + Math.cos(A - 0.05) * 180, hd.y + Math.sin(A - 0.05) * 180 - 20, 50, seg(lt, 1.1, 1.4));
    const e1 = P(hd.x + Math.cos(A) * L, hd.y + Math.sin(A) * L), e2 = P(hd.x + Math.cos(A2) * L, hd.y + Math.sin(A2) * L); chalk(g, [P(e1.x + 30, e1.y), P(e2.x + 30, e2.y)], seg(lt, 1.4, 1.8), 5, 703);
    chalkWord(g, '½ INCH', e1.x + 140, (e1.y + e2.y) / 2 + 14, 54, seg(lt, 1.7, 2.0)); return;
  }
  const jabT = i === 1 ? 2.2 : 0.3, t2 = i === 1 ? lt : lt + 2.64, jab = mcLoop('dex_jabs', 0.1 + Math.max(0, t2 - jabT) * 0.5, 0.0, 1.95);
  const O = oldMc(2, 1180, 40, 'dex_jabs', jab, { mir: true, gear: true, emo: 'angry', yaw: 0.4 }), slip = EASE.out(seg(t2, 2.0, 2.5));
  const K = kirMc(13, 820, 40, 'kirito_guard', mcLoop('kirito_guard', t2 * 0.6 + 0.3, 0.1, 3.8), { yaw: 0.3, w: 0.5, q: { hx: lerp(0, -0.04, slip), lean: lerp(0.07, 0.2, slip), tilt: lerp(0, 0.18, slip), hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69 }, pose: Object.assign(KFACE('bandGrim'), { gloves: 'kirito' }) });
  if (i === 1) { const gl = figWorld(O, realHand(O.pose, 'handF')); camOn(gl, O.par, 4.0 - lt * 0.3, 1100, 520); if (reg('s019', [['kirito', K], ['old', O]], { noClash: true })) return;
    gymBG(g, T, { dof: 14 }); K.blur = Math.max(0, 8 - lt * 5); O.blur = Math.min(6, lt * 3); drawFigs(g, [K, O], T, { rays: false });
    const c = W2S(gl, O.par); pulseRing(g, c.x, c.y, lt - 0.2, 10, 200, '255,200,150', 2, 0.7); finish(tl, T); return; }
  camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(O, rigHead(O.pose)), 0.5), K.par, 1.9, 960, 470); if (reg('s020', [['kirito', K], ['old', O]], { noClash: true })) return;
  gymBG(g, T); drawFigs(g, [K, O], T); finish(tl, T);
};
SHOT.c06_s021 = (tl, sh, T) => {   // the radio and Nana's hand, the same move every day: the window light cycles; ghosts of sparring flicker behind
  if (QA_MODE) return; const day = Math.floor(tl / 0.8), lt = tl - day * 0.8; gymMood(['evening', 'night', 'day', 'evening', 'night'][day % 5]); gymLight();
  const vol = lt < 0.2 ? 0.55 : 0.55 + 0.45 * EASE.out(seg(lt, 0.2, 0.35)); camOn(add(gymInP(G4.RADIO.x, G4.RADIO.y - 34, G4.RADIO.z), P(8, 4)), 0.55, 7.0, 960, 560);
  const S = gymBG(g, T, { radioSharp: true, radio: { vol, shake: lt > 0.35 ? 0.3 : 0 }, dof: 12 });
  g.save(); g.globalAlpha = 0.25 * Math.sin(Math.PI * clamp(lt / 0.8, 0, 1)); g.filter = 'blur(10px)'; for (let k = 0; k < 2; k++) { g.fillStyle = '#08060a'; g.beginPath(); g.arc(500 + k * 900 + Math.sin(tl * 3 + k) * 60, 380, 90, 0, 7); g.fill(); g.fillRect(430 + k * 900 + Math.sin(tl * 3 + k) * 60, 470, 140, 420); } g.restore();
  hand(g, S.knob.x + 26 * S.k, S.knob.y + 9 * S.k, 42 * S.k, Math.PI + 0.55, { pose: 'pinch', sleeveLen: 6 });
  if (lt > 0.35) pulseRing(g, S.radio.x, S.radio.y, lt - 0.35, 20, 500, '230,235,255', 2, 0.6);
  finish(tl, T); popText(g, `DAY ${['1', '212', '640', '1,105', '1,460'][day % 5]}`, 260, 180, seg(lt, 0, 0.1) + 0.01, 60, '#ffd27a');
};
// sparring on the canvas (z 100): Kirito left facing +x, the old man right facing -x
const SP = { z: 100, xK: 1480, xO: 1480 + 0.7 * 400 };
SHOT.c06_s022 = (tl, sh, T) => {   // wide handheld: sparring with an old man in headgear; the other two watch from the bench outside the ropes
  gymAt('evening'); camTo({ x: 1500, y: 520, z: 1.3 }); handheld(tl, 4, 2);
  const O = oldMc(1, SP.xO, SP.z, 'dex_jabs', mcLoop('dex_jabs', tl * 0.45 + 0.2, 0.0, 1.95), { mir: true, gear: true, emo: 'angry', yaw: 0.4 }, true);
  const K = kirMc(14, SP.xK, SP.z, 'kirito_guard', mcLoop('kirito_guard', tl * 0.8 + 0.6, 0.1, 3.8), { yaw: 0.35, pose: Object.assign(KFACE('bandGrim'), { gloves: 'kirito' }) }, true);
  const W1 = oldAt(0, 820, -60, { hy: -0.2, lean: 0.1, fFx: 0.12, fBx: 0.18, hFx: 0.12, hFy: -0.2, hBx: 0.16, hBy: -0.2 }, { yaw: 0.5 }), W2 = oldAt(3, 960, -40, { hy: -0.2, lean: 0.12, fFx: 0.12, fBx: 0.18, hFx: 0.1, hFy: -0.22, hBx: 0.15, hBy: -0.2 }, { yaw: 0.4 });
  if (reg('s022', [['kirito', K], ['dex', O]], { noClash: true })) return;
  gymBG(g, T); drawFigs(g, [K, O], T); drawFigs(g, [W1, W2], T); gymFore(g, T); finish(tl, T);
};
SHOT.c06_s023 = (tl, sh, T) => {   // merged s023 (pan along three old men bouncing slowly; 74 · 76 · 79 pop above them) + s024 (a very slow jab; he slips it; the old man celebrates anyway)
  gymAt('evening'); const [i, lt, u] = cutIdx(tl, [0, 2.44]);
  if (i === 0) { camTo({ x: lerp(1250, 2050, EASE.io(u)), y: 500, z: 1.55 });
    const Os = [0, 1, 2].map(k => oldAt([1, 2, 3][k], 1380 + k * 300, 120 + k * 40, { hy: -0.43 + Math.abs(Math.sin(tl * 2.2 + k)) * 0.012, fFy: 0, hFx: 0.13, hFy: -0.64, hBx: 0.2, hBy: -0.66, lean: 0.1 }, { gear: true, yaw: 0.4, mir: true }, true));
    if (reg('s023', Os.map((O, k) => ['old' + k, O]), { noClash: true, noBalance: true })) return;
    gymBG(g, T); drawFigs(g, Os, T); finish(tl, T);
    Os.forEach((O, k) => { const h = W2S(figWorld(O, add(rigHead(O.pose), P(0, -0.25))), O.par); popText(g, ['74', '76', '79'][k], h.x, h.y, seg(lt, 0.4 + k * 0.6, 0.6 + k * 0.6) + 0.001, 80, '#ffd27a'); }); return; }
  const jab = EASE.io(seg(lt, 0.4, 1.3)), slip = EASE.out(seg(lt, 0.5, 0.75)), cheer = EASE.back(seg(lt, 1.5, 1.8));
  const O = oldAt(2, SP.xO, SP.z, { hx: -0.02, hy: -0.42, lean: 0.12 + 0.08 * jab - 0.12 * cheer, fFx: -0.1, fBx: 0.13, hFx: 0.13, hFy: -0.64, hBx: lerp(0.2, 0.4, jab * (1 - cheer)) - 0.05 * cheer, hBy: lerp(-0.66, -0.7, jab) - 0.32 * cheer, tilt: -0.05 - 0.1 * cheer }, { gear: true, mir: true, emo: cheer > 0.3 ? 'smug' : 'angry', yaw: 0.4 }, true);
  const K = kirAt(14, SP.xK, SP.z, { hy: -0.39, lean: lerp(0.07, 0.16, slip), hx: lerp(0, -0.03, slip), tilt: lerp(0, 0.16, slip), fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69 }, { yaw: 0.35, pose: Object.assign(KFACE('bandGrim'), { gloves: 'kirito' }) }, true);
  camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(O, rigHead(O.pose)), 0.5), K.par, 2.0, 960, 470);
  if (reg('s024', [['kirito', K], ['old', O]], { noClash: true })) return;
  gymBG(g, T); drawFigs(g, [K, O], T); finish(tl, T);
};
SHOT.c06_s025 = (tl, sh, T) => {   // merged s025 (15: a hook lands clean; the old man sits down on the stool to breathe) + s026 (his headgear on a nail, swinging) + s027 (low into the ring: two old men left)
  gymAt('evening'); const [i, lt, u] = cutIdx(tl, [0, 1.7, 3.56, 5.16]);
  if (i === 0) { const hitT = 0.8, wind = EASE.io(seg(lt, 0.2, 0.7)), h = lt < hitT - 0.07 ? 0 : lt < hitT ? (lt - hitT + 0.07) / 0.07 : 1 - 0.7 * seg(lt, hitT + 0.3, 1.5);
    const K0 = kirAt(15, SP.xK, SP.z, {}, {}, true), jaw = figWorld(K0, add(rigHead(K0.pose), P(0.06, 0.1))), O0 = oldAt(1, SP.xO, SP.z, {}, { mir: true }, true), jl = figLocal(O0, jaw);
    const O = oldAt(1, SP.xO, SP.z, { hy: -0.42, lean: 0.12 + 0.1 * h, fFx: -0.1, fBx: 0.13, hBx: lerp(0.2, Math.min(jl.x + 0.02, 0.36), h), hBy: lerp(-0.66 + 0.05 * wind, jl.y, h), hFx: 0.12, hFy: -0.64, tilt: -0.05 }, { gear: true, mir: true, emo: 'angry', yaw: 0.4, pose: { shBOff: [-0.02, 0.0] } }, true);
    const r = lt > hitT ? Math.exp(-(lt - hitT) * 4) : 0;
    const K = kirAt(15, SP.xK, SP.z, { hy: -0.39, lean: 0.07 - 0.15 * r, hx: -0.03 * r, tilt: -0.3 * r, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66 + 0.06 * r, hBx: 0.2, hBy: -0.69 + 0.08 * r }, { yaw: 0.35, pose: Object.assign(KFACE('bandGrim'), { gloves: 'kirito' }, r > 0.2 ? { faceFn: faceHit } : {}) }, true);
    camOn(lerpP(figWorld(K, rigHead(K.pose)), figWorld(O, rigHead(O.pose)), 0.5), K.par, 2.1, 960, 470); shake(lt, hitT, 12);
    if (reg('s025', [['kirito', K], ['old', O]], { hit: lt >= hitT - 0.05 && lt < hitT + 0.4 })) return;
    gymBG(g, T); drawFigs(g, [K, O], T); const at = W2S(jaw, K.par); impactFX(g, lt - hitT, at, 0.4);
    finish(tl, T); popText(g, '15', 160, 180, seg(lt, 0, 0.12) + 0.01, 90, '#ffd27a'); if (Math.round((lt - hitT) * 30) === 0) impactFrame(g, 0, at.x, at.y, tl); return; }
  if (i === 1) {   // he lowers himself onto the stool by the ring steps, wheezing, proud
    const s = EASE.io(seg(lt, 0.1, 0.9)), br = Math.sin(lt * 7) * 0.01;
    const O = oldAt(1, GYM_IN.stool.x + 10, GYM_IN.stool.z + 10, { hy: lerp(-0.43, -0.29, s) + br, lean: lerp(0.1, 0.22, s), fFx: 0.08, fBx: 0.2, fFy: 0, fBy: 0, hFx: lerp(0.12, 0.14, s), hFy: lerp(-0.6, -0.3, s), hBx: lerp(0.18, 0.2, s), hBy: lerp(-0.62, -0.32, s), tilt: 0.08 + br * 3 }, { gear: true, emo: lt > 1.0 ? 'smug' : 'look', yaw: 0.3 });
    camOn(figWorld(O, P(0.05, -0.45)), O.par, 2.0, 960, 520); if (reg('s025b', [['old', O]], { noBalance: true })) return;
    gymBG(g, T); drawFigs(g, [O], T); const m = W2S(figWorld(O, add(rigHead(O.pose), P(0.12, 0.08))), O.par); for (const c of [0.8, 1.3]) pulseRing(g, m.x, m.y, lt - c, 6, 90, '255,255,255', 1, 0.5); finish(tl, T); return; }
  if (i === 2) { if (QA_MODE) return; camOn(gymInP(-600, 470, 736), 0.55, 4.0, 960, 540); gymBG(g, T, { dof: 18 });
    // the headgear on a nail: swings, settles (screen space over the blurred wall)
    const a = 0.5 * Math.cos(lt * 6) * Math.exp(-lt * 2.4); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#7a7470'; g.beginPath(); g.arc(960, 300, 9, 0, 7); g.fill(); wl(g, 3, '#2a2420'); g.stroke();
    g.save(); g.translate(960, 300); g.rotate(a); wl(g, 6, '#2a0a0a'); line2(g, 0, 0, 0, 80); g.translate(0, 250); g.scale(1700, 1700); headgear(null)(g, 0.135, 0, 0.009); g.restore();
    if (lt < 0.5) hand(g, 1200 - lt * 400, 420 + lt * 200, 330, Math.PI * 0.9, { pose: 'open', sleeve: ['#8a8a92', '#5a5a62', '#3a3a42', '#6a6a72', '#4a4a52', 'rgba(0,0,0,.3)', 'rgba(255,255,255,.12)', 'rgba(0,0,0,.5)'] });
    finish(tl, T); return; }
  // low into the ring: Kirito between two old men; the retired one on the bench outside, his headgear on the nail above
  camTo({ x: 1600, y: 500, z: 1.2 });
  const O1 = oldAt(2, 1350, 200, { hy: -0.42, fFx: -0.1, fBx: 0.13, hFx: 0.13, hFy: -0.64, hBx: 0.2, hBy: -0.66, lean: 0.1 }, { gear: true, yaw: 0.4 }, true), O2 = oldAt(3, 2150, 200, { hy: -0.42, fFx: -0.1, fBx: 0.13, hFx: 0.13, hFy: -0.64, hBx: 0.2, hBy: -0.66, lean: 0.1 }, { gear: true, yaw: 0.4, mir: true }, true);
  const K = kirAt(15, 1750, 150, { hy: -0.39, lean: 0.07, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69 }, { yaw: 0.05, pose: Object.assign(KFACE('bandGrim'), { gloves: 'kirito' }) }, true);
  const R = oldAt(1, GYM_IN.stool.x + 10, GYM_IN.stool.z + 10, { hy: -0.29, lean: 0.2, fFx: 0.16, fBx: 0.22, hFx: 0.14, hFy: -0.3, hBx: 0.2, hBy: -0.32, tilt: 0.1 }, { yaw: 0.3 });
  if (reg('s027', [['kirito', K], ['old1', O1], ['old2', O2]], { noClash: true, noFacing: true })) return;
  gymBG(g, T, { gin: { low: true } }); drawFigs(g, [O1, O2, K], T); drawFigs(g, [R], T); gymFore(g, T, { fgProps: false }); finish(tl, T);
};
SHOT.c06_s028 = (tl, sh, T) => {   // "Subscribe." A button pops up beside his head | "You don't have to look." He clicks once and jabs it dead centre; it flips
  gymAt('evening'); const hitT = 1.2, k = tl < hitT - 0.07 ? 0 : tl < hitT ? (tl - hitT + 0.07) / 0.07 : 1 - seg(tl, hitT + 0.25, 1.8);
  const K0 = kirAt(15, 900, 0, {}), btn = add(figWorld(K0, P(0.62, -0.72)), P(0, 0)), bl = figLocal(K0, btn);
  const K = kirAt(15, 900, 0, { hy: -0.39, lean: 0.07 + 0.08 * k, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: lerp(0.2, Math.min(0.42, bl.x - 0.04), k), hBy: lerp(-0.69, bl.y, k), tilt: 0.0 }, { yaw: 0.2, pose: Object.assign(KFACE('bandGrim', tl > 0.85 && tl < 0.93 ? 0.45 : 0, 1), { gloves: 'kirito' }) });
  const sn = EASE.out(seg(tl, 0, 0.12)); camOn(lerpP(figWorld(K, rigHead(K.pose)), btn, 0.45), K.par, lerp(1.9, 2.5, sn), 960, 520);
  if (reg('s028', [['kirito', K]])) return;
  gymBG(g, T); drawFigs(g, [K], T);
  const b = W2S(btn, K.par), pop = EASE.back(seg(tl, 0.05, 0.3)), done = tl > hitT, sq = tl > hitT && tl < hitT + 0.1 ? 0.85 : 1;
  if (pop > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(b.x, b.y); g.scale(pop * sq, pop * sq);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.roundRect(-205, -52, 420, 112, 56); g.fill();
    g.fillStyle = done ? '#3a3a44' : '#d8283a'; g.beginPath(); g.roundRect(-210, -60, 420, 112, 56); g.fill(); wl(g, 8, '#0d0b11'); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(-196, -52, 392, 40, 30); g.fill();
    g.font = '900 46px Inter, "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(done ? '✓ SUBSCRIBED' : 'SUBSCRIBE', 0, -2); g.restore(); }
  clickRings(g, W2S(figWorld(K, add(rigHead(K.pose), P(0.1, 0.07))), K.par), tl - 0.85, '200,175,255', 2, 500);
  if (done) { impactFX(g, tl - hitT, b, 0.3); }
  finish(tl, T);
};
