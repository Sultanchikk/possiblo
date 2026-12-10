// =================== c12 shots: round three with the eyes shut, the three tells (sonar at grow 0.7 / 0.85 / 1.0), the counter, the coin ===================
const SFX = {"c12_s001": [[0, "heartbeat", 0], [0, "crowd_far", -4], [0.2, "rope_creak", -6], [0.3, "step", -10], [0.7, "step", -10], [1.1, "step", -10]], "c12_s002": [[0, "heartbeat", -2], [0, "crowd_far", -6], [0.8, "whoosh_slow", -14]], "c12_s004": [[0, "heartbeat", -4], [0.2, "glove_on_glove", -2], [0.24, "soft_puff_dust", -6]], "c12_s005": [[0, "heartbeat", -4], [0.4, "leather", -8]], "c12_s006a": [[0.15, "swish", -4], [0.22, "dust", 0]], "c12_s006b": [[0, "dust", -4], [0.1, "slowmo_whoosh", -10]], "c12_s006c": [[0, "total_silence"]], "c12_s007": [[0, "heartbeat", -2], [0, "crowd_far", -8]], "c12_s008": [[0.05, "glove_creak", 4], [0.55, "sonar_ping", 0], [0.6, "hard_cut_silence"], [0.95, "sonar_ping", -4], [1.05, "swish", -4]], "c12_s010": [[0, "low_drone", 0], [0.1, "whoosh_low", -10], [0.25, "chalk_scratch", 0], [1.04, "swish", -6], [1.2, "step", -10]], "c12_s012": [[0.05, "squeak", 4], [0.6, "sonar_ping", 0], [0.65, "hard_cut_silence"], [1.0, "sonar_ping", -4], [1.15, "swish_big", -4]], "c12_s014": [[0, "low_drone", 0], [0.2, "chalk_scratch", 0], [0.96, "swish", -6], [1.3, "step", -10]], "c12_s016": [[0, "hard_cut_silence"], [0.35, "sharp_breath_in_close", 4], [1.0, "sonar_ping", 2], [1.4, "sonar_ping", -2], [1.8, "sonar_ping", -6]], "c12_s018": [[0, "heartbeat", 0], [0.3, "leather", -4], [0.9, "slowmo_whoosh", -2], [2.29, "low_drone", 0], [2.6, "breath_in", -12], [3.6, "breath_in", -12], [4.6, "breath_in", -12], [4.0, "crowd_muffled", -8], [6.13, "slowmo_whoosh", -6], [7.2, "total_silence"]], "c12_s021": [[0, "total_silence"], [0.2, "heartbeat", -6]], "c12_s022": [[0, "hearing_aid_hiss", 0]], "c12_s023": [[0, "crowd_through_water", -6]], "c12_s024": [[0, "radio", 6], [0.2, "radio_crowd_low", 0], [2.2, "hard_cut_silence"]], "c12_s025": [[0, "total_silence"]], "c12_s026a": [[0, "slowmo_whoosh", -4]], "c12_s026b": [[0, "slowmo_whoosh", -2], [0.4, "swish", -8]], "c12_s026c": [[0, "total_silence"]], "c12_s026d": [[0, "heavy_impact", 4], [0.02, "fist_hit", 0]], "c12_s026e": [[0, "slowmo_whoosh", -4], [0.4, "pop_in", -16]], "c12_s026f": [[0.4, "body_fall", 2]], "c12_s026g": [[0, "total_silence"], [0.42, "coin_on_steel_ring", -8]], "c12_s027": [[0, "total_silence"], [0.4, "cloth", -14], [2.7, "coin_on_steel_ring", 2], [3.0, "coin_roll", -6]], "c12_s028": [[0, "coin_spin", 0]], "c12_s029": [[0, "coin_spin", -6], [0, "whisper_through_mouthguard", -10], [1.1, "coin_settle", -6]], "c12_s030": [[0, "crowd_explode", 0], [0.2, "ring_bell", -10]], "c12_s031": [[0, "crowd_explode", -4], [0.1, "swish", -6], [0.5, "swish", -6], [0.9, "swish", -6], [1.3, "swish", -6]], "c12_s032": [[0, "crowd_through_water", 0], [0.2, "hearing_aid_hiss", 0], [0.9, "cloth", -10]], "c12_s034": [[0, "crowd_explode", -2], [0.5, "cloth", -10]], "c12_s035": [[0, "room_tone", -4], [0, "laugh", -4]], "c12_s036": [[0, "crowd_explode", -6]], "c12_s037": [[0, "crowd_explode", -10], [0.3, "pat", -4]], "c12_s038": [[0, "crowd_cheer", 0], [0.2, "swish", -6], [0.6, "flash_pop", -4], [1.2, "flash_pop", -4]]};
const CLK = { c12_s001: [3, 110], c12_s002: [3, 107], c12_s004: [3, 103], c12_s005: [3, 102], c12_s006a: [3, 100], c12_s007: [3, 98], c12_s008: [3, 95], c12_s010: [3, 92], c12_s012: [3, 88], c12_s014: [3, 85], c12_s016: [3, 81], c12_s018: [3, 79] }, CLK_DEFAULT = [3, 72];
const RD = { gloves: 'dexRosin' };   // after the rosin box (c11 s021) Dex's gloves are caked white
const kirShut = (q, o = {}) => kirOpen(q, Object.assign({ emo: 'closedGrim', faceFn: faceRubber, headFx: browCut(1) }, o));
const dexW = (q, o = {}) => dexG(q, Object.assign({}, RD, o));
// a pale cloud of rosin dust (world px), k 0..1 age
function rosinCloud(ctx, at, dir, k, spread = 1, seed = 3) { const r = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) { const a = (r() - 0.5) * 1.1, v = 0.4 + r(), d = k * 260 * v * spread, x = at.x + Math.cos(a) * d * dir, y = at.y + Math.sin(a) * d * 0.6 + k * k * 120 * r(), R = (6 + r() * 18) * (0.6 + k);
    const gr = ctx.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(255,250,240,${0.45 * (1 - k) ** 1.2})`); gr.addColorStop(1, 'rgba(255,250,240,0)'); ctx.fillStyle = gr; ctx.fillRect(x - R, y - R, R * 2, R * 2); }
  ctx.restore(); }
// ---------------------------------------------------------------- round three: Dex circles a man whose eyes are shut
SHOT.c12_s001 = (tl, sh, T) => {   // canvas height, tracking round Kirito; Dex circles; Kirito dead centre, does not turn
  const ph = lerp(-0.8, 0.9, tl / 1.4), R = 330, dx = Math.cos(ph) * R, dz = Math.sin(ph), sc = 1 - dz * 0.18;
  const K = Object.assign(FIG_K(), { x: 900, pose: kirShut({ ...KQ0, tilt: 0.02 }, { yaw: 0.2 }) });
  const D = Object.assign(FIG_D(), { x: 900 + dx, y: FL - dz * 40, s: SD * sc, mir: dx > 0, pose: dexW({ fFx: -0.1 + Math.sin(tl * 9) * 0.06, fBx: 0.24 - Math.sin(tl * 9) * 0.06 }, { emo: 'angry', faceFn: faceDart(0.1, 0.05, 'shocked'), yaw: dx > 0 ? 0.6 : 0.3 }) });
  camTo({ x: 900, y: 650, z: 1.3, rot: Math.sin(ph) * 0.03 }); if (reg('s001', [['kirito', K], ['dex', D]], { noClash: true, noFacing: true, snap: true })) return;
  liveArena(T, { blur: 3, flash: 0.4, phones: 0.6 }); drawFigs(g, dz > 0 ? [K, D] : [D, K], T); finish(tl, T);
};
SHOT.c12_s002 = (tl, sh, T) => {   // merged: Dex level, ghosts of his past opponents fanned behind him, eyes wide and fixed on him | over Dex's shoulder onto Kirito: shut eyes, calm
  const [i, lt, u] = cuts(tl, [0, 0.8]);
  if (i === 0) { const D = Object.assign(FIG_D(), { x: 1060, pose: dexW({}, { emo: 'angry', yaw: 0.2 }) }); camTo({ x: 1000, y: 470, z: 1.55 });
    if (reg('s002', [['dex', D]])) return; liveArena(T, { blur: 6, dim: 0.25 });
    for (let k = 0; k < 6; k++) { const G = { x: 1250 + k * 150 - (k % 2) * 60, y: 860 - k * 14, s: 360 - k * 18, mir: true, alpha: 0.22 + 0.05 * (k % 2), lk: 0.3, pal: { hood: ['#2a6a3a', '#5a3a8a', '#8a5a2a', '#2a4a8a', '#6a2a2a', '#3a6a6a'][k], hoodSh: '#1a1a22', hoodRib: '#f0d040', jean: '#2a2a34', jeanSh: '#16161e' },
      pose: toPose({ hx: 0, hy: -0.4, lean: 0.12, fFx: -0.1, fBx: 0.16, hFx: 0.16, hFy: -0.66, hBx: 0.22, hBy: -0.68, tilt: 0 }, { faceFn: faceRubber, emo: 'wide', gaze: [1, 0], gloves: 'kirito', noContact: true, armFOver: true, armBOver: true }) };
      drawFigs(g, [Object.assign(G, { after: c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(170,200,255,.45)'; c.fillRect(0, 0, W, H); c.restore(); } })], T, { rays: false }); }
    drawFigs(g, [D], T); finish(tl, T); return; }
  const K = Object.assign(FIG_K(), { pose: kirShut({ ...KQ0, tilt: 0.03 }, { yaw: 0.45 }) }), D = Object.assign(FIG_D(), { pose: dexW({}) }), hd = figWorld(K, rigHead(K.pose));
  camTo({ x: hd.x + 60, y: hd.y + 110, z: 2.3 + 0.35 * eio(u) }); if (reg('s003', [['kirito', K], ['dex', D]], { noClash: true })) return;
  liveArena(T, { blur: 10 }); D.blur = 10; drawFigs(g, [K, D], T); finish(tl, T);
};
SHOT.c12_s004 = (tl, sh, T) => {   // close on Dex's gloves: white rosin on the leather; he taps them together once; a small white puff
  const tap = Math.sin(Math.PI * seg(tl, 0.05, 0.3)), D = Object.assign(FIG_D(), { pose: dexW({ hFx: 0.32 - 0.06 * tap, hFy: -0.62, hBx: 0.3 + 0.06 * tap, hBy: -0.6 }, { emo: 'smug' }) });
  const gl = lerpP(figWorld(D, realHand(D.pose, 'handF')), figWorld(D, realHand(D.pose, 'handB')), 0.5); camTo({ x: gl.x, y: gl.y, z: 4.2 });
  if (reg('s004', [['dex', D]])) return; liveArena(T, { blur: 14 }); drawFigs(g, [D], T); if (tl > 0.15) { camSet(g, 1); for (const d of [1, -1]) rosinCloud(g, gl, d, seg(tl, 0.15, 0.7), 0.7, 5 + d); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(gl.x, gl.y, 0, gl.x, gl.y, 90); rg.addColorStop(0, `rgba(255,252,246,${0.8 * (1 - seg(tl, 0.15, 0.5))})`); rg.addColorStop(1, 'rgba(255,252,246,0)'); g.fillStyle = rg; g.fillRect(gl.x - 100, gl.y - 100, 200, 200); g.restore(); } finish(tl, T);
};
SHOT.c12_s005 = (tl, sh, T) => {   // Dex medium, gloves dusted white; his cornerman behind the ropes out of focus
  const D = Object.assign(FIG_D(), { x: 1060, pose: dexW({ lean: 0.16 + 0.02 * Math.sin(T * 6) }, { emo: 'smug', yaw: 0.35 }) }), Cm = Object.assign(townFig('cornerman', 1500, 780, 300, {}, { mir: true, emo: 'look' }), { blur: 8, par: 0.85 });
  camTo({ x: 1100, y: 500, z: 1.6 }); if (reg('s005', [['dex', D]])) return; liveArena(T, { blur: 4 }); drawFigs(g, [Cm, D], T); finish(tl, T);
};
SHOT.c12_s006a = (tl, sh, T) => {   // Dex flicks the white powder at Kirito's face (the lime throw of c02: same flick)
  const fl = EASE.out(seg(tl, 0.1, 0.2)), K = Object.assign(FIG_K(), { pose: kirShut({ ...KQ0 }) }), D = Object.assign(FIG_D(), { pose: dexW({ hFx: lerp(0.24, 0.42, fl), hFy: lerp(-0.72, -0.8, fl), lean: 0.14 + 0.08 * fl }, { emo: 'smug' }) });
  camTo({ x: 960, y: 520, z: 1.7 }); if (reg('s006a', [['kirito', K], ['dex', D]], { noClash: true })) return;
  liveArena(T, { blur: 4 }); drawFigs(g, [D, K], T); if (tl > 0.15) { const gl = figWorld(D, realHand(D.pose, 'handF')); camSet(g, 1); rosinCloud(g, gl, -1, seg(tl, 0.15, 0.6), 1.2, 9); } finish(tl, T);
};
SHOT.c12_s006b = (tl, sh, T) => {   // ECU: the powder hits the shut lids and slides off like snow off a roof
  if (QA_MODE) return; liveArena(T, { blur: 20, dim: 0.2 }); const F = bigKir(960, 560, 380, { ...KQ0, tilt: 0 }, { yaw: 0.05, emo: 'closedGrim', faceFn: faceRubber, gloves: 'kirito' }); F.relight = false; drawFigs(g, [F], T, { rays: false });
  const r = rng(12); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 90; i++) { const x0 = 760 + r() * 420, t0 = r() * 0.3, k = Math.max(0, tl - t0), land = 470 + r() * 40, y = k < 0.1 ? 300 + k * 1700 : land + (k - 0.1) ** 2 * 1400, x = x0 + (k > 0.1 ? (x0 - 960) * (k - 0.1) * 0.8 : 0);
    g.beginPath(); g.arc(x, Math.min(y, 1100), 2 + r() * 4, 0, 7); g.fillStyle = `rgba(255,252,246,${0.7 * (1 - seg(k, 0.3, 0.7))})`; g.fill(); }
  g.restore(); finish(tl, T);
};
SHOT.c12_s006c = (tl, sh, T) => {   // knee height: hold absolutely still, no blink; only the dust moves
  const K = Object.assign(FIG_K(), { pose: kirShut({ ...KQ0 }, { sway: 0 }) }); camTo({ x: 860, y: 640, z: 1.9 }); if (reg('s006c', [['kirito', K]])) return;
  liveArena(0, { blur: 8, flash: 0 }); drawFigs(g, [K], 0); camSet(g, 1); rosinCloud(g, add(figWorld(K, rigHead(K.pose)), P(60, 0)), -1, 0.55 + tl * 0.3, 1, 14); finish(tl, T);
};
SHOT.c12_s007 = (tl, sh, T) => {   // Kirito from below in the foreground; Dex soft behind him, stunned
  const K = Object.assign(FIG_K(), { x: 700, pose: kirShut({ ...KQ0 }) }), D = Object.assign(FIG_D(), { x: 1180, y: 860, s: 380, pose: dexW({ lean: 0.04, hFy: -0.6, hBy: -0.58 }, { emo: 'shocked' }), blur: 8 });
  camTo({ x: 820, y: 620 - tl * 10, z: 1.9 + tl * 0.08, rot: -0.03 }); if (reg('s007', [['kirito', K]])) return; liveArena(T, { blur: 6 }); drawFigs(g, [D, K], T); finish(tl, T);
};
// ---------------------------------------------------------------- the three tells: each one a sound, then the sonar shows the punch, then the dodge
function sonarBeat(lt, grow, S, threatW, label) {   // S: {K, D, Rf}; the world goes black, purple rings from his ear reveal the punch
  const ear = figWorld(S.K, add(rigHead(S.K.pose), P(-0.12, 0.02)));
  const lines = [[180, 676], [180, 612], [180, 548]].map(([x, y]) => { const a = W2S(P(x, y)), b = W2S(P(1700, y)); return [a.x, a.y, b.x, b.y]; }); { const a = W2S(P(0, FL)), b = W2S(P(1900, FL)); lines.push([a.x, a.y, b.x, b.y]); }
  sonarView(g, lt, { ear: W2S(ear), grow, figs: [Object.assign({}, S.Rf, { sonCol: 'rgba(186,140,255,.5)' }), S.D, Object.assign({}, S.K, { sonCol: 'rgba(186,140,255,.35)' })], threat: { at: W2S(threatW), r: 40, label }, lines });
  letterbox();
}
SHOT.c12_s008 = (tl, sh, T) => {   // ECU: the glove creasing as it loads (tell 1) | sonar, grow .7: the jab arrives in outline, he slips it
  const [i, lt] = cuts(tl, [0, 0.55]);
  if (i === 0) { const D = Object.assign(FIG_D(), { pose: dexW({ hFx: 0.2, hFy: -0.7 }) }), gl = figWorld(D, realHand(D.pose, 'handF')); camTo({ x: gl.x, y: gl.y, z: 6.0 + lt * 0.4 });
    if (reg('s008', [['dex', D]])) return; liveArena(T, { blur: 18 }); drawFigs(g, [D], T);
    g.setTransform(1, 0, 0, 1, 0, 0); g.save(); wl(g, 6, 'rgba(120,90,90,.7)'); for (let k = 0; k < 4; k++) { const sq = ss(seg(lt, 0.05 + k * 0.05, 0.3)); g.beginPath(); g.moveTo(880 + k * 30, 480 - k * 10); g.quadraticCurveTo(920 + k * 30, 520 + sq * 30, 900 + k * 30, 580); g.stroke(); } g.restore();
    pulseRing(g, 960, 540, lt - 0.05, 30, 260, '255,255,255', 2, 0.5); finish(tl, T); return; }
  const jab = EASE.out(seg(lt, 0.25, 0.45)), slip = ss(seg(lt, 0.3, 0.42));
  const K = Object.assign(FIG_K(), { pose: kirShut(mixQ({ ...KQ0 }, { ...KQ0, hx: -0.02, hy: -0.27, lean: 0.12, tilt: 0.24, dy: 0.03, hFy: -0.6, hBy: -0.62 }, slip)) });
  const D = Object.assign(FIG_D(), { pose: dexW({ hFx: lerp(0.24, 0.46, jab), hFy: -0.76, lean: 0.14 + 0.1 * jab, hx: 0.08 + 0.04 * jab }) }), Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  camTo({ x: 980, y: 560, z: 1.55 }); if (reg('s009', [['kirito', K], ['dex', D]], { noClash: true, snap: true })) return;
  sonarBeat(lt, 0.7, { K, D, Rf }, figWorld(D, realHand(D.pose, 'handF')), 'JAB · LEFT');
};
SHOT.c12_s010 = (tl, sh, T) => {   // merged: freeze at full extension, chalk traces the jab past his cheek | knee height, real speed: he comes back to guard
  const [i, lt, u] = cuts(tl, [0, 1.04]);
  const slip = i === 0 ? 1 : 1 - ss(seg(lt, 0.1, 0.5)), jab = i === 0 ? 1 : 1 - EASE.out(seg(lt, 0, 0.25));
  const K = Object.assign(FIG_K(), { pose: kirShut(mixQ({ ...KQ0 }, { ...KQ0, hx: -0.02, hy: -0.27, lean: 0.12, tilt: 0.24, dy: 0.03, hFy: -0.6, hBy: -0.62 }, slip)) });
  const D = Object.assign(FIG_D(), { pose: dexW({ hFx: lerp(0.24, 0.46, jab), hFy: -0.76, lean: 0.14 + 0.1 * jab, hx: 0.08 + 0.04 * jab }) }), Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  if (i === 0) { const th = lerp(-0.12, 0.12, eio(u)); camTo({ x: 970 + th * 300, y: 540, z: 1.9, rot: th * 0.15 }); } else camTo({ x: 960, y: 640, z: 1.6, rot: -0.03 });
  if (reg('s010', [['kirito', K], ['dex', D]], { noClash: true, snap: i === 1 && lt < 0.1 })) return;
  liveArena(i === 0 ? 0 : T, { blur: 3, flash: i === 0 ? 0 : 0.4 }); drawFigs(g, [Rf, D, K], T);
  if (i === 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, W, H); g.restore();
    const sh0 = W2S(figWorld(D, rigShoulder(D.pose, 'handF'))), gl = W2S(figWorld(D, realHand(D.pose, 'handF'))), ck = W2S(figWorld(K, add(rigHead(K.pose), P(0.12, 0.04))));
    chalk(g, [P(sh0.x, sh0.y - 30), P(gl.x, gl.y - 40), P(gl.x - 160, gl.y - 60)], seg(lt, 0.1, 0.6), 6, 201, 1, true); chalk(g, chalkArc(ck.x, ck.y, 46, 0, 6.3), seg(lt, 0.5, 0.8), 4, 202); chalkText(g, 'JAB', gl.x + 40, gl.y - 70, 54, seg(lt, 0.6, 0.85)); }
  finish(tl, T);
};
SHOT.c12_s012 = (tl, sh, T) => {   // the camera on the canvas: Dex's front shoe twists large and squeaks (tell 2) | sonar, grow .85: the hook in outline, he rolls under
  const [i, lt] = cuts(tl, [0, 0.6]);
  if (i === 0) { if (QA_MODE) return; useLitArena(); camTo({ x: 960, y: 760, z: 1.2 }); liveArena(T, { blur: 14, dim: 0.15 });
    const tw = ss(seg(lt, 0.05, 0.3)), F = { x: 1150, y: 1180, s: 2400, mir: true, pal: DEX_PAL, screen: true, pose: dexW({ fFx: -0.08, angF: -0.35 * tw, fBx: 0.3 }) }; F.pose.armFOver = false;
    drawFigs(g, [F], T, { rays: false }); dustPuff(g, 780, 1010, lt - 0.12, 1.4); pulseRing(g, 800, 1000, lt - 0.08, 20, 260, '255,255,255', 2, 0.5); finish(tl, T); return; }
  const hook = EASE.out(seg(lt, 0.25, 0.5)), roll = Math.sin(Math.PI * seg(lt, 0.28, 0.85));
  const K = Object.assign(FIG_K(), { pose: kirShut(mixQ({ ...KQ0 }, { ...KQ0, hx: -0.04, hy: -0.24, lean: 0.36, tilt: 0.26, dy: 0.03, hFy: -0.52, hBy: -0.54 }, roll)) });
  const D = Object.assign(FIG_D(), { pose: dexW({ hFx: lerp(0.24, 0.44, hook), hFy: lerp(-0.74, -0.82, hook), lean: 0.14 + 0.2 * hook, hx: 0.08 + 0.04 * hook, armBendF: 1 }, { armFOver: true }) }), Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  camTo({ x: 980, y: 560, z: 1.55 }); if (reg('s013', [['kirito', K], ['dex', D]], { noClash: true, snap: true })) return;
  sonarBeat(lt, 0.85, { K, D, Rf }, figWorld(D, realHand(D.pose, 'handF')), 'HOOK · LEFT');
};
SHOT.c12_s014 = (tl, sh, T) => {   // merged: freeze mid-arc, chalk traces the hook over the top of his head | track: back to guard
  const [i, lt, u] = cuts(tl, [0, 0.96]);
  const roll = i === 0 ? 1 : 1 - ss(seg(lt, 0.1, 0.6)), hook = i === 0 ? 0.8 : 1 - EASE.out(seg(lt, 0, 0.3));
  const K = Object.assign(FIG_K(), { pose: kirShut(mixQ({ ...KQ0 }, { ...KQ0, hx: -0.04, hy: -0.24, lean: 0.36, tilt: 0.26, dy: 0.03, hFy: -0.52, hBy: -0.54 }, roll)) });
  const D = Object.assign(FIG_D(), { pose: dexW({ hFx: lerp(0.24, 0.44, hook), hFy: lerp(-0.74, -0.82, hook), lean: 0.14 + 0.2 * hook, hx: 0.08 + 0.04 * hook, armBendF: 1 }) }), Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  if (i === 0) { const th = lerp(0.1, -0.1, eio(u)); camTo({ x: 960 + th * 300, y: 540, z: 1.9, rot: th * 0.15 }); } else camTo({ x: 940 + lt * 30, y: 560, z: 1.5 });
  if (reg('s014', [['kirito', K], ['dex', D]], { noClash: true })) return;
  liveArena(i === 0 ? 0 : T, { blur: 3, flash: i === 0 ? 0 : 0.4 }); drawFigs(g, [Rf, D, K], T);
  if (i === 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, W, H); g.restore();
    const hd = W2S(figWorld(K, rigHead(K.pose))), path = arcPts(q => W2S(figWorld(D, realHand(dexW({ hFx: lerp(0.24, 0.44, q), hFy: lerp(-0.74, -0.82, q), lean: 0.14 + 0.2 * q, hx: 0.08 + 0.04 * q, armBendF: 1 }), 'handF'))), 0, 1, 16);
    chalk(g, path.map(p => P(p.x, p.y - 20)), seg(lt, 0.1, 0.65), 6, 211, 1, true); chalkText(g, 'HOOK', hd.x, hd.y - 220, 54, seg(lt, 0.55, 0.8)); }
  finish(tl, T);
};
SHOT.c12_s016 = (tl, sh, T) => {   // MATCH c01 s010: Dex's nostril flares (tell 3), the crowd drops out | sonar, grow 1: three sharp rings fill the arena; the right hand is read
  const [i, lt] = cuts(tl, [0, 1.0]);
  if (i === 0) { frozenArena(); const fl = ss(seg(lt, 0.35, 0.49)) * (1 - 0.3 * ss(seg(lt, 0.8, 1.0)));
    const S = tabC(0, { dex: { headFx: dexNose(fl), gloves: 'dexRosin' } }); S.D.pose = dexW({}, { headFx: dexNose(fl) }); const nose = figWorld(S.D, add(rigHead(S.D.pose), P(0.14, 0.03)));
    camTo({ x: nose.x + 10, y: nose.y - 6, z: 5.6 + lt * 0.06 }); if (reg('s016', [['dex', S.D]])) return;
    liveArena(T, { blur: 16 }); drawFigs(g, [S.D], T);
    const n = W2S(nose), r = rng(5); g.save(); g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 26; k++) { const a = -0.8 + r() * 1.6 + Math.PI, d0 = 120 + r() * 420, kk = seg(lt, 0.32 + r() * 0.1, 0.56 + r() * 0.1); if (kk <= 0 || kk >= 1) continue; const d = d0 * (1 - EASE.in(kk));
      const x = n.x + Math.cos(a) * d, y = n.y + Math.sin(a) * d * 0.7; wl(g, 2 + 2 * r(), `rgba(255,240,220,${0.6 * (1 - kk)})`); line2(g, x, y, x + Math.cos(a) * 40, y + Math.sin(a) * 28); }
    g.restore(); finish(tl, T); return; }
  const load = ss(seg(lt, 0.4, 1.2)); const K = Object.assign(FIG_K(), { pose: kirShut({ ...KQ0 }) }), D = Object.assign(FIG_D(), { pose: dexW({ hBx: lerp(0.3, 0.22, load), hBy: -0.68, lean: 0.14 - 0.05 * load }) }), Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  camTo({ x: 1000, y: 580, z: 1.35 }); if (reg('s017', [['kirito', K], ['dex', D]], { noClash: true })) return;
  sonarBeat(lt, 1, { K, D, Rf }, figWorld(D, realHand(D.pose, 'handB')), 'RIGHT HAND · 0.2 s');
};
// ---------------------------------------------------------------- the right hand nobody ever sees, crawling to the frozen moment of c01
SHOT.c12_s018 = (tl, sh, T) => {
  const [i, lt, u] = cuts(tl, [0, 2.29, 6.13]);
  // c01 phase k: -0.6 = chambered overhand right .. 0 = one inch from the nose (the frozen moment)
  const k = i === 0 ? lerp(-0.6, -0.42, ss(seg(lt, 0.3, 2.2))) : i === 1 ? lerp(-0.42, -0.12, u) : lerp(-0.12, 0, EASE.out(u));
  const S = tabC(k, { hair: 0.3, st: T }); S.D.pose = dexPose(k, { gloves: 'dexRosin' }); frozenArena(); ARENA.flashRate = i === 0 ? 0.3 : 0;
  if (i === 0) camTo({ x: 960, y: 700, z: 1.4, rot: -0.03 });   // canvas level: the shoulder loads
  else if (i === 1) { const th = lerp(-0.15, 0.15, u); camTo({ x: 1000 + th * 400, y: 560, z: 1.7, rot: th * 0.1 }); }
  else camTo({ x: lerp(960, 872, EASE.io(u)), y: lerp(560, 560, u), z: lerp(1.7, 3.25, EASE.io(u)) });   // ramps to zero on the c01 s001 composition
  if (reg('s018', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBGc(i === 0 ? T : ST0); if (i === 1) {   // ghosts of past opponents taking the same right, each after a small nostril puff; the cornerman shouts behind the ropes
    for (let g2 = 0; g2 < 3; g2++) { const gk = clamp((u * 3 - g2) * 1.0, 0, 1); if (gk <= 0) continue; const Op = { x: 1500 + g2 * 120, y: 840 - g2 * 20, s: 330, mir: true, alpha: 0.28 * (1 - gk * 0.6), pal: { hood: ['#2a6a3a', '#5a3a8a', '#8a5a2a'][g2], hoodSh: '#1a1a22', hoodRib: '#f0d040', jean: '#2a2a34', jeanSh: '#16161e' },
      rot: gk > 0.6 ? -0.6 * (gk - 0.6) / 0.4 : 0, px: 0, py: 0, pose: toPose({ hx: 0, hy: -0.4, lean: 0.12, fFx: -0.1, fBx: 0.16, hFx: 0.16, hFy: -0.66, hBx: 0.22, hBy: -0.68, tilt: gk > 0.6 ? -0.4 : 0 }, { faceFn: faceRubber, emo: gk > 0.6 ? 'shocked' : 'wide', gloves: 'kirito', noContact: true, armFOver: true, armBOver: true }) };
      drawFigs(g, [Op], T, { rays: false }); }
    const Cm = Object.assign(townFig('cornerman', 1650, 780, 300, { hFx: 0.1, hFy: -0.9, hBx: 0.2, hBy: -0.86 }, { mir: true, emo: 'scream', armFOver: true, armBOver: true }), { blur: 6, par: 0.85 }); drawFigs(g, [Cm], T, { rays: false }); }
  drawFigs(g, [S.Rf, S.D, S.K], T);
  if (i >= 1) { const n = W2S(figWorld(S.D, add(rigHead(S.D.pose), P(0.14, 0.03)))); pulseRing(g, n.x, n.y, (lt % 1.0) - 0.05, 8, 80, '255,255,255', 1, 0.5);
    const c = W2S(P(900, 548)); sweatBeads(g, c.x, c.y, 260 * CAM.z / 2, 4 * CAM.z, 0, 0.9); }
  if (i === 2) frontRope(g, lerp(1300, 120, EASE.io(u)), lerp(1320, 150, EASE.io(u)), 16, '#d8283a', 60);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(0,0,0,${i === 0 ? 0 : 0.25 * u + (i === 2 ? 0.25 : 0)})`; g.fillRect(0, 0, W, H); g.restore();
  finish(tl, T);
};
function stageBGc(st, o = {}) { arenaBG(g, st); beams(g, o.motes ?? st); ring(g, st); const b = (o.blur ?? 0) + Math.max(0, CAM.z - 1.3) * 2.4; if (b > 0.4) blurCopy(Math.min(b, 26)); if (o.dim) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,3,8,${o.dim})`; g.fillRect(0, 0, W, H); } }
// the frozen moment, as c01 s001 (frozen): camera under the rope, glove one inch from the nose
function tabC(k, o = {}) { const h = o.hair ?? 0.55, st = o.st ?? 0.4; return tableau(k, Object.assign({}, o, { kir: Object.assign({ headFx: browCut(1, kiritoHairs(h, st)) }, o.kir || {}) })); }
function frozenOneInch(tl, T, o = {}) { frozenArena(); const S = tabC(o.k ?? 0, { hair: o.hair ?? 0.55, st: o.st ?? 0.4 }); S.D.pose = dexPose(o.k ?? 0, { gloves: 'dexRosin' });
  camTo(o.cam || { x: 872, y: 560, z: 3.25 + tl * 0.02 }); return S; }
SHOT.c12_s021 = (tl, sh, T) => {   // MATCH c01 s001 frozen: red glove one inch from his nose, sweat hanging, head tipping, hairs lifting off the ear
  const S = frozenOneInch(tl, T); if (reg('s021', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBGc(ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0); const c = W2S(P(900, 548)); sweatBeads(g, c.x, c.y, 260, 7, 0, 0.95); frontRope(g, 120, 150, 16, '#d8283a', 60); finish(tl, T);
};
SHOT.c12_s022 = (tl, sh, T) => {   // MATCH c01 s027: her hand through the ropes, wrap on the wrist, a coin between thumb and finger; two coins on the steel step below
  if (QA_MODE) return; frozenArena(); camTo({ x: 250, y: 900, z: 2.2 }); stageBGc(ST0, { blur: 8, dim: 0.35 });
  g.setTransform(1, 0, 0, 1, 0, 0); const tr = Math.sin(tl * 37) * 0.012; nanaHand(g, 900, 430, 260, 0.55 + tr, { pinch: true, coinAt: true, t: tl, sleeveLen: 4 });
  frontRope(g, 640, 610, 3, '#3d5bd8', 34); g.save(); g.translate(0, -560); steelSteps(g, 700, 1560, 300, 2, tl); g.restore(); finish(tl, T);
};
SHOT.c12_s023 = (tl, sh, T) => {   // MATCH c01 s020: wide from above, the arena frozen, phones up, Kirito small in the light
  if (QA_MODE) return; frozenArena(); camTo({ x: 960, y: 540, z: 1.0 + tl * 0.02 }); const crane = lerp(30, -10, eio(tl / 1.5)); arenaHigh(g, ST0, crane);
  const sc = 64 / SK, Xk = 935, Y = 664 + crane, S = tableau(0, { hair: 0.55 }); S.D.pose = dexPose(0, { gloves: 'dexRosin' });
  const small = F => Object.assign({}, F, { x: Xk + (F.x - KX) * sc, y: Y + (F.y - FL) * sc, s: F.s * sc, screen: true });
  drawFigs(g, [small(S.Rf), small(S.D), small(S.K)], ST0, { rays: false }); g.setTransform(1, 0, 0, 1, 0, crane); ringPostsHigh(g); finish(tl, T);
};
SHOT.c12_s024 = (tl, sh, T) => {   // warm flashback: the radio on the sill in front, knob turned all the way up; Kirito at 13 in the wrap on the apron, Nana beside him soft in profile
  if (QA_MODE) return; useLit('gym_evening'); camTo({ x: 1330 + tl * 20, y: 640, z: 1.45 + tl * 0.08 }); gymBG(g, T, { time: 'evening' });
  const KP = gymFig(1260, -235, false), K = townFig('kirito13', KP.x, KP.y, KP.s, { ...KSIT, hy: -0.27 }, { emo: 'closed', yaw: 0.2 }); Object.assign(K, { par: KP.par, noBalance: true }); K.pose.blindfold = true; K.pose.faceFn = (ctx, R) => { ctx.beginPath(); ctx.arc(0.004, MY - 0.012, 0.026, 0.35, Math.PI - 0.35); wl(ctx, 0.008); ctx.stroke(); };
  const NP = gymFig(1470, -235, false), N = nanaFig(NP.x, NP.y, 380 * NP.s / 400, { q: { ...KSIT, hy: -0.27, hFx: 0.14, hFy: -0.32, hBx: 0.2, hBy: -0.32 } }); Object.assign(N, { par: NP.par, mir: true, blur: 6, lk: 0.5 });
  drawFigs(g, [N, K], T); gymAir(g, T, { time: 'evening' });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = 'blur(2px)'; radioSet(g, 330, 1080, 5.2, 1); g.restore();   // the radio, huge in front, the dial burning
  g.save(); g.translate(330 + 50 * 5.2, 1080 - 22 * 5.2); g.rotate(2.3); wl(g, 8, '#fff2c0'); line2(g, 0, 0, 0, -26); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(470, 820, 0, 470, 820, 500); rg.addColorStop(0, 'rgba(255,190,110,.35)'); rg.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = rg; g.fillRect(0, 300, 1100, 780); g.restore();
  finish(tl, T, { warm: 0.25 }); if (tl > 2.2) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
};
SHOT.c12_s025 = (tl, sh, T) => {   // still frozen; the red glove fills the soft edge of the frame; total silence
  const S = frozenOneInch(tl, T, { cam: { x: 800, y: 548, z: 4.6 + tl * 0.05 } }); if (reg('s025', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBGc(ST0, { blur: 6 }); S.D.blur = 10; drawFigs(g, [S.Rf, S.D, S.K], ST0); finish(tl, T);
};
// ---------------------------------------------------------------- the thaw and the counter (MATCH c01 s015 a/b/c)
SHOT.c12_s026a = (tl, sh, T) => { frozenArena(); const k = 0.55 * eio(tl / 0.6), S = tableau(k, { hair: 0.55 + k, st: tl }); S.D.pose = dexPose(k, { gloves: 'dexRosin' });
  camTo({ x: 872, y: 556, z: 3.2 }); if (reg('s026a', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBGc(ST0, { motes: ST0 + tl * 0.3 }); drawFigs(g, [S.Rf, S.D, S.K], ST0); const c = W2S(P(900, 548)); sweatBeads(g, c.x, c.y, 260, 7, tl * 0.6, 0.95); frontRope(g, 120, 150, 16, '#d8283a', 60); finish(tl, T); };
SHOT.c12_s026b = (tl, sh, T) => { frozenArena(); const k = 0.55 + 0.45 * EASE.out(tl / 0.72), S = tableau(k, { hair: 1, st: 0.9 + tl }); S.D.pose = dexPose(k, { gloves: 'dexRosin' });
  const gl = figWorld(S.D, realHand(S.D.pose, 'handB')); camTo({ x: gl.x - 30, y: gl.y + 40, z: 3.6 }); if (reg('s026b', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBGc(ST0, { motes: ST0 + tl * 0.3 }); drawFigs(g, [S.Rf, S.D, S.K], ST0); const c = W2S(P(880, 548)); sweatBeads(g, c.x, c.y, 900, 10, 0.45 + tl * 0.5, 0.85); finish(tl, T); };
SHOT.c12_s026c = (tl, sh, T) => { frozenArena(); const S = tabC(1.995, { hair: 1, st: 1.8 }); S.D.pose = dexPose(1.995, { gloves: 'dexRosin' });   // 9 frames, nothing moves, no sound
  camTo({ x: 930, y: 640, z: 1.62, rot: -0.025 }); if (reg('s026c', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return; stageBGc(ST0); drawFigs(g, [S.Rf, S.D, S.K], ST0); finish(tl, T); };
SHOT.c12_s026d = (tl, sh, T) => {   // it lands: inverted frames, white flash, a shockwave ring from the jaw
  frozenArena(); const S = tabC(2, { hair: 1, st: 1.8 }); S.D.pose = dexPose(2, { gloves: 'dexRosin', emo: 'shocked' }); const f = Math.round(tl * 30);
  const jaw = dexJaw(); S.K.pose.handB = add(figLocal(S.K, jaw), P(-0.03, 0)); S.D.pose.headTilt = -0.1 - 0.2 * EASE.out(clamp(tl / 0.15, 0, 1));
  camTo({ x: 930, y: 620, z: 1.7 }); if (f < 6) { const rr = rng(f + 3); CAM.sx = (rr() - 0.5) * 40; CAM.sy = (rr() - 0.5) * 30; }
  if (reg('s026d', [['kirito', S.K], ['dex', S.D]], { hit: true })) return; stageBGc(ST0 + tl); drawFigs(g, [S.Rf, S.D, S.K], ST0 + tl);
  const at = W2S(jaw); impactFX(g, tl, at, 1.2); pulseRing(g, at.x, at.y, tl, 30, 900, '255,255,255', 2, 0.6); grade(g, T); impactFrame(g, f, at.x, at.y, tl); if (f >= 2) flashWhite(g, 0.6 * (1 - (f - 2) / 4)); letterbox();
};
SHOT.c12_s026e = (tl, sh, T) => {   // slow-motion aftermath: Dex's head turns with the punch, his mouthguard tumbles away; slow orbit (as c01 s016)
  frozenArena(); const u = eio(tl / 0.84), th = lerp(-0.2, 0.15, u), S = tableau(2, { hair: 1, st: 1.8 + tl * 0.2, kir: { yaw: 0.5 - th } }); S.D.pose = dexPose(2, { gloves: 'dexRosin', emo: 'shocked', yaw: 0.55 + th });
  S.D.pose.headTilt = -0.3 - 0.25 * u; S.K.pose.handB = add(figLocal(S.K, dexJaw()), P(-0.03, 0));
    camTo({ x: lerp(900, 1000, u), y: 560, z: 1.95, rot: lerp(-0.03, 0.02, u) }); if (reg('s026e', [['kirito', S.K], ['dex', S.D]], { hit: true, noClash: true })) return;
  stageBGc(ST0); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const jw = W2S(dexJaw()), mg = P(jw.x + 20 + u * 420, jw.y - 10 - Math.sin(u * Math.PI) * 220 + u * 60); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(mg.x, mg.y); g.rotate(tl * 9); g.beginPath(); g.roundRect(-34, -14, 68, 28, 12); g.fillStyle = '#d8283a'; g.fill(); wl(g, 4, C.line); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-26, -9, 40, 4); g.restore();
  sweatBeads(g, jw.x + 80, jw.y - 40, 300, 8, tl * 1.5, 0.9); finish(tl, T);
};
SHOT.c12_s026f = (tl, sh, T) => {   // the camera lies on the canvas: Dex falls toward the lens; Kirito stands above him, from below
  Object.assign(ARENA, { clock: 72, round: 3 }); const f = EASE.in(seg(tl, 0, 0.45)), ret = ss(seg(tl, 0.1, 0.5)), K = Object.assign(FIG_K(), { x: 880, y: 980, s: 520, pose: kirShut({ ...KQ0, hx: 0.06 - 0.06 * ret, lean: 0.25 - 0.18 * ret, hFy: -0.6, hBx: lerp(0.42, 0.21, ret), hBy: lerp(-0.86, -0.7, ret) }, { yaw: 0.2 }) });
  const D = { x: 1130, y: 1100, s: 640, mir: true, pal: DEX_PAL, rot: -1.45 * f, px: 0, py: 0, pose: dexW({ lean: -0.1, tilt: -0.4, hFx: 0.05, hFy: -0.5, hBx: 0.12, hBy: -0.46 }, { emo: 'shocked', faceFn: faceHit, armFOver: true, armBOver: true }) };
  camTo({ x: 960, y: 640, z: 1.0, rot: 0.04 }); if (reg('s026f', [['kirito', K]], { noBalance: true })) return;
  stageBGc(ST0 + tl, { blur: 6 }); drawFigs(g, [K, D], T); if (tl > 0.45) dustPuff(g, 1100, 1040, tl - 0.45, 2.2); finish(tl, T);
};
SHOT.c12_s026g = (tl, sh, T) => {   // same angle as s023: the arena frozen by shock; a tiny coin ring on the last frame
  if (QA_MODE) return; frozenArena(); ARENA.phones = 1; camTo({ x: 960, y: 540, z: 1.04 }); arenaHigh(g, ST0, -10);
  const sc = 64 / SK, Y = 654; const K = { x: 935, y: Y, s: SK * sc, screen: true, pose: kirShut({ ...KQ0 }) }, D = { x: 975, y: Y + 10, s: SD * sc, screen: true, mir: true, pal: DEX_PAL, rot: -1.5, px: 0, py: 0, pose: dexW({}) };
  const Rr = { x: 1010, y: Y - 26, s: 0.86 * SK * sc, screen: true, mir: true, pal: REF_PAL, pose: refQ({ lean: 0.2, hBx: 0.3, hBy: -0.6 }) }; drawFigs(g, [Rr, D, K], ST0, { rays: false }); g.setTransform(1, 0, 0, 1, 0, -10); ringPostsHigh(g); finish(tl, T);
};
// ---------------------------------------------------------------- the third coin
SHOT.c12_s027 = (tl, sh, T) => {   // her fingers open (same framing as s022), the coin falls in slow motion, the camera tilts down with it to the step; far back, soft, Kirito turns his head toward the sound, eyes shut
  if (QA_MODE) return; frozenArena(); const op = tl > 0.5, drop = Math.max(0, tl - 0.5), tilt = eio(seg(tl, 0.8, 2.6)), TY = 620;
  camTo({ x: 250, y: 900, z: 2.2 }); stageBGc(ST0, { blur: 8, dim: 0.35 });
  const K = { x: 1500, y: 720 - tilt * 200, s: 220, screen: true, blur: 10, lk: 0.5, pose: kirShut({ ...KQ0, tilt: -0.2 * ss(seg(tl, 2.8, 3.4)) }, { yaw: 0.5 - 0.8 * ss(seg(tl, 2.8, 3.4)) }) }; K.pose.legs = false; drawFigs(g, [K], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(0, -tilt * TY);
  nanaHand(g, 900, 430, 260, 0.55 + (op ? 0.12 : 0), { pinch: !op, coinAt: !op, t: tl, sleeveLen: 4 }); g.restore(); frontRope(g, 640 - tilt * TY, 610 - tilt * TY, 3, '#3d5bd8', 34); g.save(); g.translate(0, -tilt * TY);
  const top = steelSteps(g, 700, 1560, 300, 2, tl); const cy = 430 + 120 + 0.5 * 420 * drop * drop, landed = cy >= top.y - 10, cx = top.x + 150;
  if (op) coin(g, cx, landed ? top.y + 4 : cy, 0.13 * 300, landed ? 0.38 : Math.abs(Math.cos(drop * 4)) * 0.9 + 0.1, 0.8, drop * 2); g.restore();
  if (landed) pulseRing(g, cx, top.y + 4 - tilt * TY, tl - 2.7, 20, 380, '255,250,220', 2, 0.8); finish(tl, T);
};
SHOT.c12_s028 = (tl, sh, T) => {   // extreme close on the steel step: two coins flat (rounds 1 and 2), the third still spinning beside them
  if (QA_MODE) return; frozenArena(); camTo({ x: 300, y: 1000, z: 3 }); stageBGc(ST0, { blur: 16, dim: 0.4 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(-1440, -2413); g.scale(2.4, 2.4); const top = steelSteps(g, 700, 1560, 300, 2, tl); g.restore();
  const p = P(-1440 + (top.x + 150) * 2.4, -2413 + (top.y + 4) * 2.4), sp = tl * (22 - tl * 6), w = Math.abs(Math.cos(sp)); coin(g, p.x, p.y - 40 * w, 0.13 * 300 * 2.4, Math.max(0.08, w), 0.8, 0); finish(tl, T);
};
SHOT.c12_s029 = (tl, sh, T) => {   // low beside the step, the spinning coin soft in front; he whispers through the mouthguard; the coin settles flat on heads as he says "Heads"
  if (QA_MODE) return; frozenArena(); camTo({ x: 1000, y: 230, z: 2.2 }); stageBGc(ST0, { blur: 10 }); bokeh(g, 28, 22, 0.8);
  const op = lipAt('c12_s029', 'kirito', tl), Sx = 2500, q = toPose({ hx: 0, hy: -0.4, lean: 0.05, fFx: -0.17, fBx: 0.17, hFx: 0.14, hFy: -0.62, hBx: 0.22, hBy: -0.64, tilt: -0.12 }, { faceFn: mouthguardFace(op), emo: 'closedGrim', plaster: 'cheekStars', gloves: 'kirito', legs: false, noContact: true, armFOver: true, armBOver: true, headFx: browCut(1) });
  const hc = rigHead(q); drawFigs(g, [{ x: 1100 - hc.x * Sx, y: 560 - (hc.y + 0.06) * Sx, s: Sx, mir: false, screen: true, pose: q }], T, { rays: false });
  const sp = tl * (20 - tl * 8), set = seg(tl, 0.9, 1.15), w = lerp(Math.abs(Math.cos(sp)), 0.35, set); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = 'blur(9px)'; coin(g, 420, 900, 110, Math.max(0.08, w), 0.6, 0); g.restore(); finish(tl, T);
};
// ---------------------------------------------------------------- the count; she does not need to hear it
SHOT.c12_s030 = (tl, sh, T) => {   // from behind Nana: her head and her stool soft in front; the referee counts over Dex; the crowd rises like a wave; she does not move
  if (QA_MODE) return; useLitArena(); camTo({ x: 1000, y: 470, z: 1.45 }); Object.assign(ARENA, { clock: 72, round: 3, stand: ss(seg(tl, 0.2, 1.4)), phones: 1, flashRate: 2, hypeT: 0.4 + (T - tl), dof: null });
  arenaBG(g, T); beams(g, T); ring(g, T);
  const D = { x: 1150, y: 900, s: SD, mir: true, rot: -1.5, px: 0, py: 0, pal: DEX_PAL, pose: dexW({}, { faceFn: faceHit }) }, n = 1 + Math.floor(tl / 0.25);
  const Rf = Object.assign(FIG_R(), { x: 1350, y: 880, pose: refQ({ lean: 0.3, hBx: 0.3, hBy: -0.6 + 0.2 * Math.abs(Math.sin(tl * 12)) }, { handFx: countHand(Math.min(5, n), 'B'), emo: 'look' }) });
  drawFigs(g, [D, Rf], T);
  const Sx = 2700, N = nanaFig(0, 0, 1, { back: true, head: { aidLed: 0.3 } }); Object.assign(N, { x: 520, y: 440 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, blur: 12, lk: 0.4 }); N.pose.legs = false; drawFigs(g, [N], T, { rays: false });
  flashPops(T, 30, 2, 33, 0); finish(tl, T);
};
SHOT.c12_s031 = (tl, sh, T) => {   // the referee level with Dex on the canvas, chopping the count with his arm; each number pops on its chop
  const ch = (tl * 2.6) % 1, n = Math.min(10, 7 + Math.floor(tl * 2.6)), chop = ch < 0.3 ? EASE.in(ch / 0.3) : 1 - EASE.out(seg(ch, 0.3, 1));
  const Rf = Object.assign(FIG_R(), { x: 1060, y: 960, s: 380, mir: true, pose: refQ({ hy: -0.25, lean: 0.4, fFx: -0.2, fBx: 0.2, hBx: 0.3, hBy: lerp(-0.85, -0.3, chop), tilt: 0.2 }, { emo: 'look', faceFn: talkFace(chop, 'look'), armBOver: true }) });
  const D = { x: 820, y: 958, s: SD, mir: false, rot: -1.52, px: 0, py: 0, pal: DEX_PAL, pose: dexW({ fFx: -0.05, fBx: 0.1, hFx: 0.1, hFy: -0.55, hBx: 0.16, hBy: -0.5 }, { faceFn: faceHit }), noFoot: true };
  camTo({ x: 900, y: 760, z: 1.5 }); if (reg('s031', [['referee', Rf]], { noBalance: true })) return;
  liveArena(T, { blur: 6, stand: 1, flash: 2 }); drawFigs(g, [Rf, D], T);
  const pk = backOut(seg(ch, 0.3, 0.55)); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(1350, 360); g.scale(pk, pk); g.textAlign = 'center'; g.font = '900 220px Impact, Helvetica, sans-serif'; g.lineWidth = 22; g.strokeStyle = '#0d0b11'; g.strokeText(String(n), 0, 0); g.fillStyle = '#fff'; g.fillText(String(n), 0, 0); g.restore(); finish(tl, T);
};
SHOT.c12_s032 = (tl, sh, T) => {   // merged: her ear and the beige hearing aid only, face turned away; the count underwater | her hands folded in her lap, the wrap on the wrist; the thumb that held the coin rubs once on the finger
  if (QA_MODE) return; const [i, lt] = cuts(tl, [0, 0.7]); useLitArena();
  if (i === 0) { camTo({ x: 400, y: 560, z: 2.0 }); liveArena(T, { blur: 20, dim: 0.35, stand: 1 });
    const Sx = 3400, N = nanaFig(0, 0, 1, { back: true, head: { aidLed: 0.4 + 0.4 * Math.sin(lt * 6) } }); Object.assign(N, { x: 1250, y: 520 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, lk: 0.5 }); N.pose.legs = false; drawFigs(g, [N], T, { rays: false }); finish(tl, T); return; }
  camTo({ x: 400, y: 700, z: 2.0 }); liveArena(T, { blur: 20, dim: 0.45, stand: 1 }); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = grad(g, 0, 600, 0, 1080, [[0, '#3c3846'], [1, '#262230']]); g.beginPath(); g.ellipse(960, 1100, 900, 460, 0, 0, 7); g.fill();   // her skirt in the lap
  const rub = Math.sin(Math.PI * seg(lt, 0.2, 0.6)); nanaHand(g, 700, 720, 300, 0.1, { t: T, sleeveLen: 3 }); nanaHand(g, 1250, 700, 300, Math.PI - 0.15 + rub * 0.05, { t: T, sleeveLen: 3, wrap: false, pinch: rub > 0.5 }); finish(tl, T);
};
SHOT.c12_s034 = (tl, sh, T) => {   // level on the landlord in the front row: the crowd jumps all round him; he alone sits still and slowly lowers his phone
  if (QA_MODE) return; useLitArena(); camTo({ x: 960, y: 520, z: 1.6 }); liveArena(T, { blur: 14, stand: 1, flash: 2, noRing: true });
  const lw = eio(seg(tl, 0.2, 1.2)), F = townFig('dex_father', 960, 1080, 620, { ...KSIT, hy: -0.27, hFx: lerp(0.33, 0.24, lw), hFy: lerp(-0.72, -0.4, lw), hBx: 0.26, hBy: -0.34 }, { emo: 'shocked', yaw: 0.1, phone: 'F', armFOver: true });
  F.noBalance = true; const fans = [[300, 1150, 11, 680], [620, 1110, 26, 740], [1320, 1120, 37, 700], [1660, 1160, 58, 660]].map(([x, y, sd, sz], j) => { const f = fanFig(x, y + Math.sin(T * (7 + j * 1.3) + sd) * 24, sz, sd); return Object.assign(f, { blur: 3 + j % 2 }); });
  drawFigs(g, [...fans.slice(0, 2), F, ...fans.slice(2)], T, { rays: false }); finish(tl, T);
};
SHOT.c12_s035 = (tl, sh, T) => {   // flashback (warm): five years ago, his father lowers the phone and laughs; young Dex, a drop of blood under his nose, stares at him
  if (QA_MODE) return; useLit('gym_evening'); camTo({ x: 700, y: 560, z: 1.9 }); gymBG(g, T, { time: 'evening' });
  const FP = gymFig(860, 60, false), Fa = townFig('dex_father', FP.x, FP.y, FP.s, { hFx: 0.18, hFy: -0.5, hBx: 0.12, hBy: -0.4, tilt: -0.15 }, { emo: 'joy', yaw: 0.3, phone: 'F', mir: true }); Fa.par = FP.par;
  const DP = gymFig(520, -40, false), Dx = townFig('dex13', DP.x, DP.y, DP.s, { hFx: 0.1, hFy: -0.5, hBx: 0.16, hBy: -0.5 }, { emo: 'shocked', yaw: 0.4 }); Dx.par = DP.par;
  Dx.pose.headFx = (ctx, R) => { TOWN_HEAD.dex13 && TOWN_HEAD.dex13(ctx, R); ctx.beginPath(); ctx.moveTo(R * 0.6, R * 0.25); ctx.quadraticCurveTo(R * 0.62, R * 0.4, R * 0.58, R * 0.5); wl(ctx, R * 0.05, '#c4122a'); ctx.stroke(); };
  drawFigs(g, [Fa, Dx], T); gymAir(g, T, { time: 'evening' }); finish(tl, T, { warm: 0.3 });
};
SHOT.c12_s036 = (tl, sh, T) => {   // from slightly above: the landlord small for the first time
  if (QA_MODE) return; useLitArena(); camTo({ x: 960, y: 600, z: 1.3 + tl * 0.1 }); liveArena(T, { blur: 16, stand: 1, noRing: true, dim: 0.2 });
  g.setTransform(1, 0, 0, 1, 0, 0); for (let r2 = 0; r2 < 4; r2++) { g.fillStyle = `hsl(262,14%,${14 - r2 * 2}%)`; g.fillRect(0, 760 + r2 * 90, W, 70); g.fillStyle = 'rgba(255,200,150,.12)'; g.fillRect(0, 760 + r2 * 90, W, 4); }
  g.fillStyle = '#2a2236'; g.beginPath(); g.roundRect(860, 930, 220, 40, 8); g.fill(); g.fillRect(880, 970, 14, 60); g.fillRect(1046, 970, 14, 60); g.beginPath(); g.roundRect(870, 820, 200, 110, 10); g.fill();
  const F = townFig('dex_father', 960, 1010, 360, { ...KSIT, hy: -0.27, hFx: 0.2, hFy: -0.36, hBx: 0.26, hBy: -0.34, tilt: 0.25 }, { emo: 'sad', yaw: 0.1, phone: 'F', pitch: 0.4 }); drawFigs(g, [F], T, { rays: false }); finish(tl, T);
};
SHOT.c12_s037 = (tl, sh, T) => {   // over the back of her head (soft): her small hand through the ropes rests on the back of his calf; he stands, back to her, eyes shut
  if (QA_MODE) return; useLitArena(); camTo({ x: 760, y: 560, z: 1.5 }); liveArena(T, { blur: 4, stand: 1 });
  const K = Object.assign(FIG_K(), { x: 820, y: 800, s: 520, mir: false, pose: kirShut({ hx: 0, hy: -0.44, lean: 0.03, fFx: -0.07, fBx: 0.08, hFx: -0.02, hFy: -0.44, hBx: 0.08, hBy: -0.44, tilt: 0.1 }, { yaw: 1.15, armFOver: false, armBOver: false }) }); drawFigs(g, [K], T);
  g.setTransform(1, 0, 0, 1, 0, 0); frontRope(g, 690, 680, 3, '#3d5bd8', 34); const reach = eio(seg(tl, 0.1, 0.6)); const calf = W2S(figWorld(K, P(-0.09, -0.13)));
  nanaHand(g, calf.x - 0.8 * 240 * reach - 40, calf.y + 100 - 60 * reach, 240, -0.4, { t: T, sleeveLen: 4 });
  const Sx = 2600, N = nanaFig(0, 0, 1, { back: true }); Object.assign(N, { x: 300, y: 460 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, blur: 14, lk: 0.3 }); N.pose.legs = false; drawFigs(g, [N], T, { rays: false }); finish(tl, T);
};
SHOT.c12_s038 = (tl, sh, T) => {   // knee height, pull out: the referee raises Kirito's glove, the belt is carried in; his head stays tilted back toward his corner, toward her
  const up = ss(seg(tl, 0.0, 0.4)), K = Object.assign(FIG_K(), { x: 900, pose: kirShut({ ...KQ0, hFx: 0.14, hFy: -0.5, hBx: lerp(0.22, 0.25, up), hBy: lerp(-0.6, -0.96, up), tilt: -0.22, lean: 0.0 }, { yaw: -0.3, armBOver: true }) });
  const Rf = Object.assign(FIG_R(), { x: 1120, y: 880, s: 380, mir: true, pose: refQ({ hFx: 0.1, hFy: -0.46, hBx: lerp(0.3, 0.32, up), hBy: lerp(-0.6, -0.92, up), lean: 0.06 }, { emo: 'joy', armBOver: true }) });
  const B = townFig('passer:7', 1560 - tl * 60, 860, 360, { hFx: 0.02, hFy: -0.52, hBx: 0.5, hBy: -0.54 }, { mir: true, emo: 'joy' });
  camTo({ x: 980, y: 640 - tl * 40, z: 1.6 - tl * 0.2, rot: -0.03 }); if (reg('s038', [['kirito', K], ['referee', Rf]], { noClash: true })) return;
  liveArena(T, { stand: 1, flash: 2.5, blur: 3 }); drawFigs(g, [B, Rf, K], T);
  const b1 = figWorld(B, realHand(B.pose, 'handF')), b2 = figWorld(B, realHand(B.pose, 'handB')), bh = P((b1.x + b2.x) / 2 + 20, (b1.y + b2.y) / 2), bw = Math.abs(b1.x - b2.x) + 50; camSet(g, 1); g.fillStyle = '#c9a03a'; g.beginPath(); g.roundRect(bh.x - 20 - bw / 2, bh.y - 26, bw, 52, 20); g.fill(); wl(g, 4, C.line); g.stroke(); g.beginPath(); g.ellipse(bh.x - 20, bh.y, 44, 34, 0, 0, 7); g.fillStyle = '#ffe08a'; g.fill(); g.stroke();
  flashPops(T, 30, 2.2, 37, 0.06); finish(tl, T);
};
