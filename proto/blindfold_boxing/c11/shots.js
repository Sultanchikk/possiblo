// =================== c11 shots: cut to film/blindfold_boxing/shots/c11.yml, timed to lines/timing.json ===================
const SFX = {"c11_s001": [[0, "crowd_roar_huge", 0], [0.2, "flash_pop", -4], [0.7, "flash_pop", -6], [1.3, "flash_pop", -4], [1.7, "flash_pop", -8]], "c11_s003": [[0, "crowd_roar_muffled", 0], [0.3, "flash_pop", -6], [0.9, "flash_pop", -4], [1.5, "flash_pop", -6], [2.0, "flash_pop", -4], [0.1, "leather", -8], [1.2, "cloth", -8]], "c11_s004": [[0, "crowd_cheer", 0], [0.05, "swish", -6], [0.1, "leather", -4]], "c11_s006": [[0, "screen_whoosh", -4], [0.1, "pop_in", -6], [0.84, "crowd_cheer", -8], [1.4, "swish", -6], [2.0, "swish_big", -4], [2.15, "replay_impact", 0], [2.2, "crowd_gasp", -6], [3.6, "crowd_roar_wall", -6], [3.9, "flash_pop", -6], [4.5, "flash_pop", -6], [5.2, "flash_pop", -6]], "c11_s009a": [[0, "crowd_muffled", 0], [0.1, "flash_pop", -2], [0.3, "swish", -4], [0.45, "flash_pop", -2], [0.6, "swish", -4], [0.75, "flash_pop", -2]], "c11_s009b": [[0, "crowd_muffled", 0], [0.05, "flash_pop", -2], [0.25, "flash_pop", -4], [0.45, "flash_pop", -2], [0.6, "flash_pop", -4]], "c11_s009c": [[0, "crowd_muffled", 0], [0.2, "swish_big", -4], [0.32, "heavy_impact", 0], [0.6, "body_fall", -2]], "c11_s009d": [[0, "crowd_muffled", 0], [0.2, "cloth", -4], [0.45, "leather", -6], [0.6, "step", -6]], "c11_s009e": [[0, "crowd_muffled", 0], [0.1, "swish", -4], [0.22, "swish_big", -2], [0.3, "heavy_impact", 0], [0.55, "body_fall", 0]], "c11_s009f": [[0, "crowd_muffled", -4], [0.12, "ring_bell", 0]], "c11_s010": [[0, "crowd_through_water", -6], [0.35, "coin_on_steel_ring", 4]], "c11_s011": [[0, "crowd_through_water", -6], [0.0, "coin_settle", -6], [0.2, "chalk_scratch", -2], [0.56, "coins_in_pocket", 0], [0.9, "cloth", -6], [2.24, "ring_bell", -8], [2.7, "hearing_aid_hiss", 0]], "c11_s014": [[0, "crowd_muffled", 0], [0.4, "swish", -10], [0.9, "swish", -10], [1.4, "swish", -10]], "c11_s015": [[0, "crowd_roar_muffled", 0], [0.2, "step", -8], [0.6, "step", -8], [1.0, "step", -8], [1.4, "step", -8], [0.5, "flash_pop", -8]], "c11_s016": [[0, "low_drone", 0], [0.1, "whoosh_low", -8], [0.4, "chalk_scratch", 0], [1.9, "lamp_click", 0], [2.05, "test_tone_beep", -6], [3.0, "chalk_scratch", -4], [5.04, "chalk_scratch", -2], [5.6, "button_click", 0], [6.2, "button_click", 0], [6.8, "button_click", 0]], "c11_s018": [[0, "crowd_muffled", 0], [0.2, "chalk_scratch", 0], [1.2, "boing", -10], [1.4, "chalk_scratch", -4]], "c11_s019": [[0, "flash_pop_wall", 0], [0.2, "flash_pop", -4], [0.5, "flash_pop", -2], [0.8, "flash_pop", -4], [1.1, "flash_pop", -2], [1.5, "flash_pop", -4], [1.9, "flash_pop", -2]], "c11_s020": [[0, "crowd_roar_wall", 0]], "c11_s021": [[0, "crowd_roar_muffled", 0], [0.3, "paper_rustle", 0], [0.35, "cloth", -2], [0.9, "leather", -4]], "c11_s022": [[0, "crowd_roar_muffled", 0], [0.3, "cloth", -6], [0.9, "coin_on_steel_ring", 2], [1.4, "cloth", -8]], "c11_s023": [[0, "crowd_roar_muffled", 0], [0.4, "cloth", -10]], "c11_s025": [[0, "crowd_roar_muffled", 0], [0.3, "flash_pop", -2], [0.9, "flash_pop", -2], [1.6, "flash_pop", -2], [2.3, "flash_pop", -2], [2.9, "flash_pop", -2]], "c11_s026": [[0, "crowd_roar_muffled", -4], [1.3, "pat", 0], [1.55, "pat", 0]], "c11_s027": [[0, "crowd_fade_out", 0], [0.5, "heartbeat", 0]], "c11_s028": [[0, "heartbeat", 0], [0, "crowd_far", 0], [0.2, "cloth", -6], [0.3, "step", -8]], "c11_s029": [[0, "heartbeat", 0], [0.3, "cloth", -6], [0.5, "step", -6], [0.8, "step", -6], [1.2, "swish", -10], [1.6, "ring_bell_far", -8]]};
const CLK = CLK_C11;
// ---------------------------------------------------------------- the open: 8,000 people, too much to look at
SHOT.c11_s001 = (tl, sh, T) => {   // crane down from the roof rigging; phones and flashes everywhere
  if (QA_MODE) return; useLitArena(); camTo({ x: 960, y: 540, z: 1.0 + tl * 0.03 }); const crane = lerp(-60, 20, eio(tl / 2.1));
  arenaHigh(g, T * 3, crane);
  const sc = 64 / SK, Y = 664 + crane; g.setTransform(1, 0, 0, 1, 0, 0);
  const small = (F, x, y) => Object.assign({}, F, { x, y, s: F.s * sc, screen: true });
  const K = small(Object.assign(FIG_K(), { pose: kirOpen({ ...KQ0, hFy: -0.5, hBy: -0.5, tilt: -0.1 }) }), 760, Y + 40), D = small(Object.assign(FIG_D(), { pose: dexG({}) }), 1160, Y - 50), Rf = small(Object.assign(FIG_R(), { pose: refPose(0) }), 960, Y);
  drawFigs(g, [D, Rf, K], T, { rays: false }); g.setTransform(1, 0, 0, 1, 0, crane); ringPostsHigh(g);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, w, a] of [[960, 300, 0.1], [700, 150, 0.05], [1220, 150, 0.05]]) { g.fillStyle = grad(g, 0, 0, 0, 700 + crane, [[0, `rgba(255,236,200,${a})`], [1, 'rgba(255,236,200,0)']]); g.beginPath(); g.moveTo(x - 20, -20); g.lineTo(x + 20, -20); g.lineTo(x + w, 720 + crane); g.lineTo(x - w, 720 + crane); g.closePath(); g.fill(); }
  g.restore();
  g.save(); g.setTransform(1.6, 0, 0, 1.6, -580, -200 - crane * 2.4); g.filter = 'blur(5px)'; truss(g, -200, 2400, 60, 30); for (let i = 0; i < 10; i++) parCan(g, -100 + i * 260, 90, '#ffe3b0'); g.restore();
  flashPops(T, 60, 1.6, 11, 0); finish(tl, T);
};
SHOT.c11_s003 = (tl, sh, T) => {   // below knee height, orbiting him in his corner; his eyes jump up to the lights, the stands, the banners
  const u = eio(tl / 2.54), th = lerp(-0.25, 0.2, u), [dx, dy] = dartAt(tl * 1.1, 2);
  const K = Object.assign(FIG_K(), { x: 600, pose: kirOpen({ ...KQ0, hFy: -0.6, hBy: -0.62, tilt: 0.12 + dy * 0.1 }, { yaw: 0.5 - th, faceFn: faceDart(dx, dy - 0.2, 'wide') }) });
  camTo({ x: 640 + th * 200, y: 640, z: 1.75, rot: th * 0.06 });
  if (reg('s003', [['kirito', K]])) return;
  liveArena(T, { blur: 6, stand: 0.7 }); bokeh(g, 31, 26, 1.4); drawFigs(g, [K], T); flashPops(T, 30, 1.8, 5, 0.06);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.18; g.filter = 'blur(30px)'; g.drawImage(cv, 0, 0); g.restore();   // too much colour: bloom
  finish(tl, T);
};
SHOT.c11_s004 = (tl, sh, T) => {   // Dex across the ring raises a red glove to the crowd; his cornerman at his shoulder
  const up = ss(seg(tl, 0.05, 0.35));
  const D = Object.assign(FIG_D(), { x: 1150, pose: dexG({ hBx: lerp(0.3, 0.34, up), hBy: lerp(-0.7, -0.93, up), lean: 0.06, tilt: -0.14, hFx: 0.2, hFy: -0.6 }, { emo: 'smug', yaw: 0.3, armBOver: true }) });
  const Cm = Object.assign(townFig('cornerman', 1400, 820, 330, { hFx: 0.06, hFy: -0.5, hBx: 0.14, hBy: -0.5 }, { mir: true, yaw: 0.2, emo: 'look' }), { par: 0.9, blur: 3 });
  camTo({ x: 1180, y: 470, z: 1.65 });
  if (reg('s004', [['dex', D], ['cornerman', Cm]], { noClash: true })) return;
  liveArena(T, { stand: 0.8, blur: 2 }); drawFigs(g, [Cm, D], T); flashPops(T, 30, 1.6, 8, 0.05); finish(tl, T);
};
SHOT.c11_s006 = (tl, sh, T) => {   // merged: Dex's stat card on the big screen | replay of an old win, the right hand a smear | rack focus: Dex's nostril -> Kirito's open eyes chasing flashes
  const [i, lt, u] = cuts(tl, [0, 0.84, 3.6]);
  if (i < 2) { if (QA_MODE) return; useLitArena(); camTo({ x: 960, y: 300, z: 1.3 }); liveArena(T, { blur: 14, dim: 0.35, noRing: true });
    const sx = 260, sy = 120, sw = 1400, sh2 = 800; g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#0a0a10'; g.fillRect(sx - 30, sy - 30, sw + 60, sh2 + 60); wl(g, 6, '#2a2a34'); g.strokeRect(sx - 30, sy - 30, sw + 60, sh2 + 60);
    g.save(); g.beginPath(); g.rect(sx, sy, sw, sh2); g.clip();
    if (i === 0) { g.fillStyle = grad(g, sx, sy, sx + sw, sy + sh2, [[0, '#3a0a14'], [1, '#100408']]); g.fillRect(sx, sy, sw, sh2);
      const D = { x: sx + 380, y: sy + sh2 + 380, s: 1100, mir: true, screen: true, pal: DEX_PAL, pose: dexG({ hBx: 0.3, hBy: -0.72, hFx: 0.22, hFy: -0.66 }, { emo: 'smug', yaw: 0.4 }) }; D.pose.legs = false; drawFigs(g, [D], T, { rays: false });
      const pk = backOut(seg(lt, 0.1, 0.4)); g.save(); g.translate(sx + 1000, sy + 330); g.scale(pk, pk); g.textAlign = 'center'; g.font = '900 210px Impact, Helvetica, sans-serif'; g.lineWidth = 18; g.strokeStyle = '#0d0b11'; g.strokeText('21-0', 0, 0); g.fillStyle = '#fff'; g.fillText('21-0', 0, 0);
      g.font = '800 54px Helvetica'; g.fillStyle = '#ff5a66'; g.fillText('21 KO', 0, 90); g.fillStyle = '#e9e4f4'; g.font = '700 40px Helvetica'; g.fillText('"DEX"', 0, -190); g.restore(); }
    else { // replay: an opponent in another gym, Dex's jab, then the right hand comes from outside the frame, a smear; the opponent is already falling when the camera finds him
      const pan = eio(seg(lt, 0, 2.76)), op = seg(lt, 1.3, 1.6); g.fillStyle = '#1a1622'; g.fillRect(sx, sy, sw, sh2);
      g.save(); g.translate(-pan * 300, 0); g.filter = 'blur(6px)'; const rr = rng(4); for (let row = 0; row < 9; row++) for (let k = 0; k < 40; k++) { g.fillStyle = `hsl(${rr() * 360},18%,${14 + rr() * 14}%)`; g.beginPath(); g.arc(sx - 200 + k * 50 + (row % 2) * 25, sy + 40 + row * 44, 16, 0, 7); g.fill(); } g.filter = 'none'; g.fillStyle = grad(g, 0, sy + sh2 * 0.62, 0, sy + sh2, [[0, '#8a8498'], [1, '#c8c2d4']]); g.fillRect(sx - 300, sy + sh2 * 0.62, sw + 800, sh2); wl(g, 8, '#c42a3a'); line2(g, sx - 300, sy + sh2 * 0.5, sx + sw + 500, sy + sh2 * 0.5); g.restore();
      const Op = { x: sx + 760 - pan * 300, y: sy + sh2 - 20, s: 640, mir: true, screen: true, pal: { hood: '#2a6a3a', hoodSh: '#1a4426', hoodRib: '#f0d040', hoodRim: '#ffe0a0', hoodPocket: '#1a4426', hoodIn: '#0a1a10', hoodLine: 'rgba(0,0,0,.5)', hoodHi: 'rgba(255,255,255,.2)', jean: '#f0d040', jeanSh: '#a08a20', jeanRim: '#fff0a0' },
        rot: -0.9 * EASE.in(op), px: 0, py: 0, pose: toPose(mixQ({ hx: 0, hy: -0.4, lean: 0.1, fFx: -0.1, fBx: 0.16, hFx: 0.16, hFy: -0.66, hBx: 0.22, hBy: -0.68, tilt: 0 }, { hx: -0.05, lean: -0.2, tilt: -0.5, hFx: 0.0, hFy: -0.5, hBx: 0.06, hBy: -0.48 }, EASE.out(op)), { faceFn: faceRubber, emo: op > 0 ? 'shocked' : 'look', gloves: 'kirito', noContact: true, armFOver: true, armBOver: true }) };
      const jab = Math.sin(Math.PI * seg(lt, 0.5, 0.85)), Dx = { x: sx + 300 - pan * 420, y: sy + sh2 - 20, s: 660, mir: false, screen: true, pal: DEX_PAL, pose: dexG({ hFx: 0.24 + 0.2 * jab, hFy: -0.72, hBx: lt > 1.15 ? 0.5 : 0.3, hBy: -0.7, lean: 0.14 + 0.1 * jab }, { yaw: 0.4, emo: 'angry' }) };
      drawFigs(g, [Dx, Op], T, { rays: false });
      if (lt > 1.15 && lt < 1.6) { const a = 1 - seg(lt, 1.3, 1.6); g.save(); g.globalAlpha = a; g.filter = 'blur(10px)'; g.fillStyle = '#d8283a'; g.beginPath(); g.ellipse(sx + 600 - pan * 300, sy + 330, 260, 70, -0.2, 0, 7); g.fill(); g.restore(); streaks(g, lt, -1, 0.6 * a, 9, 40); }
      g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '700 34px Helvetica'; g.fillText('REPLAY', sx + 40, sy + 60); g.fillStyle = '#d8283a'; g.beginPath(); g.arc(sx + 20, sy + 48, 9, 0, 7); g.fill(); }
    // LED scanlines + screen glow
    g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = sy; y < sy + sh2; y += 6) g.fillRect(sx, y, sw, 2); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.filter = 'blur(40px)'; g.globalAlpha = 0.25; g.drawImage(cv, sx, sy, sw, sh2, sx - 60, sy - 60, sw + 120, sh2 + 120); g.restore();
    if (i === 0 && lt < 0.12) flashWhite(g, 0.3 * (1 - lt / 0.12)); finish(tl, T); return; }
  // rack focus: Dex's nose sharp in front -> Kirito behind, eyes chasing flashes
  const rk = ss(seg(lt, 0.9, 1.6)), [dx, dy] = dartAt(lt, 4);
  const S = tableau(0, { kir: { faceFn: faceDart(dx, dy, 'look'), emo: 'look' } }); S.K.pose = kirOpen({ ...KQ0 }, { faceFn: faceDart(dx, dy, 'look') }); S.D.pose = dexG({}, { headFx: dexNose(0.6 * ss(seg(lt, 0.3, 0.5)) * (1 - ss(seg(lt, 0.8, 1.2)))) });
  const nose = figWorld(S.D, add(rigHead(S.D.pose), P(0.14, 0.03))); camTo({ x: lerp(nose.x - 60, 900, rk), y: lerp(nose.y + 20, 560, rk), z: lerp(4.6, 3.2, rk) });
  if (reg('s008', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  liveArena(T, { blur: 10 }); S.D.blur = 14 * rk; S.K.blur = 14 * (1 - rk); drawFigs(g, [S.Rf, S.K, S.D], T); flashPops(T, 24, 1.8, 6, 0.08); finish(tl, T);
};
// ---------------------------------------------------------------- rounds one and two, eyes open
SHOT.c11_s009a = (tl, sh, T) => {   // over his shoulder: Dex's gloves multiply into ghost trails; every flash wipes the frame
  const ph = tl * 9, jb = q => Math.max(0, Math.sin(q)) ** 2, Dq = q => dexG({ hFx: 0.24 + 0.17 * jb(q), hFy: -0.72, lean: 0.14 + 0.08 * jb(q), hBx: 0.28 + 0.12 * jb(q + 2), hBy: -0.7 });
  const K = Object.assign(FIG_K(), { pose: kirOpen({ ...KQ0 }, { faceFn: () => {}, yaw: 0.2 }) }), D = Object.assign(FIG_D(), { pose: Dq(ph) });
  camTo({ x: 900, y: 540, z: 1.9 }); handheld(tl, 8, 2); if (reg('s009a', [['kirito', K], ['dex', D]], { noClash: true })) return;
  liveArena(T + 20, { blur: 4 });
  for (let k = 3; k >= 1; k--) { const Dg = Object.assign({}, D, { pose: Dq(ph - k * 0.9), alpha: 0.25 / k }); drawFigs(g, [Dg], T, { rays: false }); }
  drawFigs(g, [D, K], T); flashPops(T, 20, 3, 9, 0.18); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); g.restore(); finish(tl, T);
};
SHOT.c11_s009b = (tl, sh, T) => {   // both eyes: pupils jerk to each pop
  if (QA_MODE) return; const k = Math.floor(tl / 0.2), d = [[-0.8, -0.5], [0.8, -0.6], [-0.4, 0.3], [0.9, 0.1]][k % 4];
  liveArena(T + 20, { blur: 22, dim: 0.3 }); const F = bigKir(960, 620, 420, { ...KQ0, tilt: 0 }, { yaw: 0.0, faceFn: faceDart(d[0], d[1], 'shocked'), emo: 'shocked', gloves: 'kirito' }); F.relight = false;
  drawFigs(g, [F], T, { rays: false }); flashPops(T, 12, 3.2, 13, 0.15); finish(tl, T);
};
SHOT.c11_s009c = (tl, sh, T) => {   // Dex shot level: the red glove lands on his jaw; he drops out of the bottom of frame
  const S = knockdown(tl, 0.32, false, T, { x: 980, y: 520, z: 1.7 }); if (reg('s009c', [['kirito', S.K], ['dex', S.D]], { hit: S.k0 > -0.1 && S.k0 < 0.3, snap: S.snap, noBalance: true })) return;
  liveArena(T + 20, {}); drawFigs(g, [S.Rf, S.D, S.K], T);
  const at = W2S(S.jaw); impactFX(g, S.k0, at, 0.8); spray(g, S.k0, at, -1, 0.7);
  if (S.k0 > -0.07 && S.k0 < 0.4) swoosh(g, [W2S(add(S.jaw, P(160, 20))), W2S(add(S.jaw, P(80, 6))), at], S.k0 + 0.07, '255,200,200', 0.4);
  grade(g, T); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 0, W, H); g.restore();
  impactFrame(g, Math.round(S.k0 * 30), at.x, at.y, tl); letterbox();
};
SHOT.c11_s009d = (tl, sh, T) => {   // canvas level looking up: the referee holds up eight fingers against the lights; Kirito pushes up into frame
  const up = eio(seg(tl, 0.15, 0.85));
  const Rf = Object.assign(FIG_R(), { x: 1150, y: 980, pose: refQ({ hBx: 0.22, hBy: -0.94, hFx: -0.08, hFy: -0.93, lean: 0.05, tilt: -0.1 }, { handFx: (c, fc, fu, o, b) => countHand(b ? 5 : Math.min(3, 1 + Math.floor(tl / 0.3)), b ? 'B' : 'F')(c, fc, fu, o, b), yaw: 0.2, emo: 'look', armFOver: true }) });
  const K = Object.assign(FIG_K(), { x: 760, y: 900, noBalance: true, pose: kirOpen(mixQ({ hx: -0.06, hy: -0.18, lean: 0.45, fFx: -0.13, fBx: 0.3, fBy: 0, hFx: 0.18, hFy: -0.14, hBx: 0.22, hBy: -0.3, tilt: 0.3, dy: 0.03, angB: 0.9 }, { hx: -0.03, hy: -0.28, lean: 0.25, fFx: -0.13, fBx: 0.3, hFx: 0.14, hFy: -0.2, hBx: 0.22, hBy: -0.4, tilt: 0.12 }, up), { faceFn: faceHit }) });
  camTo({ x: 960, y: 640, z: 1.3, rot: -0.04 }); if (reg('s009d', [['referee', Rf], ['kirito', K]], { noBalance: true, noClash: true })) return;
  liveArena(T + 20, { blur: 6, noRing: false }); drawFigs(g, [Rf, K], T); flashPops(T, 14, 2, 4, 0); finish(tl, T);
};
SHOT.c11_s009e = (tl, sh, T) => {   // round two, wide: the same combination twice as fast; he hits the canvas
  const S = knockdown(tl, 0.3, true, T, { x: 960, y: 540, z: 1.35 }); if (reg('s009e', [['kirito', S.K], ['dex', S.D]], { hit: S.k0 > -0.1 && S.k0 < 0.3, snap: S.snap, noBalance: true })) return;
  liveArena(T + 40, {}); drawFigs(g, [S.Rf, S.D, S.K], T); const at = W2S(S.jaw);
  impactFX(g, S.k0, at, 0.7); dustPuff(g, W2S(P(KX - 30, FL)).x, W2S(P(KX, FL)).y, S.k0 - 0.44, 1.1); flashPops(T, 20, 3, 21, 0.2);
  grade(g, T); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); g.restore();
  impactFrame(g, Math.round(S.k0 * 30), at.x, at.y, tl); letterbox();
};
SHOT.c11_s009f = (tl, sh, T) => {   // the timekeeper's hand strikes the bell
  if (QA_MODE) return; useLitArena(); camTo({ x: 400, y: 560, z: 2.0 }); liveArena(T, { blur: 18, dim: 0.3, noRing: true });
  g.setTransform(1, 0, 0, 1, 0, 0); bellStand(g, 980, 900, 3.4); const hit = tl < 0.12 ? EASE.in(tl / 0.12) : 1 - EASE.out(seg(tl, 0.12, 0.4));
  const SUIT = ['#2a2a34', '#1c1c24', '#0e0e14', '#24242e', '#121218', 'rgba(0,0,0,.3)', 'rgba(255,255,255,.08)', 'rgba(0,0,0,.5)'];
  const head = lerpP(P(1420, 300), P(1146, 560), hit), hand = lerpP(P(1720, 300), P(1470, 470), hit);
  wl(g, 18, '#3a2a1a'); line2(g, hand.x - 40, hand.y, head.x, head.y); g.beginPath(); g.arc(head.x, head.y, 36, 0, 7); g.fillStyle = '#c9a03a'; g.fill(); wl(g, 4, C.line); g.stroke();
  nanaHand(g, hand.x + 60, hand.y + 20, 300, Math.PI - 0.4, { wrap: false, sleeve: SUIT, t: T, pinch: true, sleeveLen: 3 });
  if (tl > 0.12) pulseRing(g, 1146, 560, tl - 0.12, 40, 600, '255,240,200', 3, 0.6); finish(tl, T);
};
// ---------------------------------------------------------------- the coins: Nana counts the rounds
const STEP = { x: 760, y: 1250, s: 330 };
SHOT.c11_s010 = (tl, sh, T) => {   // step level: her wrapped hand drops a coin; it rings on the steel step; above the ropes Kirito's back on the stool, soft
  if (QA_MODE) return; useLitArena(); camTo({ x: 400, y: 560, z: 1.8 }); liveArena(T, { blur: 10, dim: 0.25, noRing: false });
  const K = { x: 520, y: 640, s: 420, blur: 10, lk: 0.5, pose: kirOpen({ ...KSIT, tilt: 0.1 }, { faceFn: () => {}, plaster: null, yaw: 0 }) }; camSet(g, 1); g.save(); g.filter = 'blur(8px)'; stool(g, 520, 640 + 4, 1.25); g.restore(); drawFigs(g, [K], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); frontRope(g, 600, 590, 8, '#3d5bd8', 40);
  const top = steelSteps(g, STEP.x, STEP.y, STEP.s, 0, T);
  const drop = Math.max(0, tl - 0.12), cy = Math.min(top.y, 220 + 0.5 * 4200 * drop * drop), landed = cy >= top.y;
  if (!landed) coin(g, top.x + 140, cy, 0.13 * STEP.s, 0.9, 0.6, drop * 10); else { coin(g, top.x + 140, top.y + 6, 0.13 * STEP.s, 0.38, 0.9, 0.3); pulseRing(g, top.x + 140, top.y, tl - 0.35, 20, 300, '255,250,220', 2, 0.7); }
  nanaHand(g, top.x + 220, 60 + (tl < 0.12 ? 0 : -20), 300, 1.5, { pinch: tl < 0.12, t: T, sleeveLen: 3 });
  finish(tl, T);
};
SHOT.c11_s011 = (tl, sh, T) => {   // merged: chalk draws two empty coin circles beside it | her fingers take the next coin from the cardigan pocket | rack focus bell -> her ear (the bell turns to hiss)
  if (QA_MODE) return; const [i, lt, u] = cuts(tl, [0, 0.56, 2.24]); useLitArena();
  if (i === 0) { camTo({ x: 400, y: 560, z: 1.8 }); liveArena(T, { blur: 12, dim: 0.35 }); g.setTransform(1, 0, 0, 1, 0, 0);
    const top = steelSteps(g, STEP.x, STEP.y, STEP.s, 0, T); coin(g, top.x + 140, top.y + 6, 0.13 * STEP.s, 0.38, 0.6, 0.3);
    const c0 = P(top.x + 140, top.y + 6); for (let k = 1; k <= 2; k++) chalk(g, chalkArc(c0.x - k * 110, c0.y, 0.13 * STEP.s, 0, Math.PI * 2, 30).map(p => P(p.x, c0.y + (p.y - c0.y) * 0.38)), seg(tl, 0.05 + k * 0.14, 0.3 + k * 0.14), 4, 50 + k);
    finish(tl, T); return; }
  if (i === 1) { camTo({ x: 300, y: 520, z: 2.2 }); liveArena(T, { blur: 18, dim: 0.3 });   // from behind Nana: the pocket, the coin pinched ready
    const Sx = 2200, N = nanaFig(0, 0, 1, { back: true, q: { hFx: 0.06, hFy: -0.42, hBx: 0.2, hBy: -0.44 } }); Object.assign(N, { x: 900, y: 1700 + 0.93 * Sx * 0.76 - 1250, s: Sx * 0.76, screen: true, lk: 0.5 }); N.pose.legs = false; drawFigs(g, [N], T, { rays: false });
    const pull = eio(seg(lt, 0.1, 0.9)); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#226e6a'; g.beginPath(); g.roundRect(1090, 930, 300, 220, 30); g.fill(); wl(g, 6, 'rgba(8,40,40,.8)'); g.stroke(); wl(g, 3, 'rgba(255,255,255,.15)'); for (let k = 0; k < 8; k++) line2(g, 1110 + k * 36, 940, 1110 + k * 36, 1140);
    nanaHand(g, 1200 + pull * 60, 1060 - pull * 180, 280, -1.2 + pull * 0.4, { pinch: true, coinAt: pull > 0.25, t: T, sleeveLen: 3 });
    g.fillStyle = '#2a7c78'; g.beginPath(); g.roundRect(1080, 1030, 320, 120, 20); g.fill(); wl(g, 6, 'rgba(8,40,40,.8)'); g.stroke();
    finish(tl, T); return; }
  // rack focus: the bell sharp in the back -> her ear and hearing aid sharp in front; the bell dulls
  const rk = ss(seg(lt, 0.25, 0.9)); camTo({ x: 400, y: 560, z: 2.0 }); liveArena(T, { blur: 18, dim: 0.35, noRing: true });
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = `blur(${rk * 14}px)`; bellStand(g, 600, 820, 2.0); g.restore(); if (lt < 0.2) pulseRing(g, 600, 640, lt + 0.1, 30, 400, '255,240,200', 2, 0.6);
  const Sx = 3000, N = nanaFig(0, 0, 1, { head: { aidLed: 0 } }); Object.assign(N, { x: 1260, y: 470 + 0.93 * Sx * 0.76, s: Sx * 0.76, mir: true, screen: true, blur: 22, lk: 0.3 }); N.x += 380; N.pose.legs = false; drawFigs(g, [N], T, { rays: false });
  const hc = rigHead(N.pose), R = 0.135; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(N.x - hc.x * N.s, N.y + hc.y * N.s); g.scale(-N.s, N.s); g.rotate(N.pose.headTilt || 0);
  g.filter = `blur(${(1 - rk) * 10}px)`; nanaHead({ only: 'aid', aidLed: 0.5 + 0.4 * Math.sin(lt * 6) })(g, R, lt, 0.0105); g.restore();
  finish(tl, T);
};
function top0() { return P(STEP.x + 1.0 * STEP.s, STEP.y - 0.84 * STEP.s - 0.12 * STEP.s); }
// ---------------------------------------------------------------- overhead: down at the end of round one; down again in round two
function lyingKir(x, y, s, o = {}) {   // flat on his back seen from above: the rig turned so the body lies along the canvas
  const p = kirOpen({ hx: 0, hy: -0.45, lean: 0, fFx: -0.06, fBx: 0.1, hFx: -0.2, hFy: -0.62, hBx: 0.3, hBy: -0.66, tilt: 0 }, Object.assign({ faceFn: faceDart(0, -0.4, 'dazzled'), emo: 'dazzled', yaw: 0, headFx: o.cut ? browCut(1) : null }, o.pose || {}));
  const F = { x, y, s, pose: p, screen: true, rot: -Math.PI / 2 + 0.12, px: 0, py: -0.45 }; return F; }
SHOT.c11_s014 = (tl, sh, T) => {   // overhead, close: Kirito flat on his back, eyes open into the white lights; the referee's counting hand cuts across
  if (QA_MODE) return; useLitArena(); LIT.rays = 0; canvasTop(g, T);
  const F = lyingKir(1180, 560, 520); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = 'blur(18px)'; g.globalAlpha = 0.5; g.translate(30, 40); drawFig(g, Object.assign({}, F, { pal: { hood: '#1a1020', hoodSh: '#1a1020', hoodRib: '#1a1020', jean: '#1a1020', jeanSh: '#1a1020' } }), T); g.restore();
  drawFigs(g, [F], T, { rays: false });
  const n = Math.min(8, 1 + Math.floor(tl / 0.5)), sw = (tl % 0.5) / 0.5; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = 'blur(6px)';
  const SL = ['#a9c6e6', '#7a98bd', '#4a6890', '#9dbadc', '#5a7898', 'rgba(40,60,100,.3)', 'rgba(255,255,255,.2)', 'rgba(30,50,80,.5)']; nanaHand(g, 1900 - Math.sin(sw * Math.PI) * 260, 260, 300, Math.PI + 0.25, { wrap: false, sleeve: SL, t: T, sleeveLen: 3 }); g.restore();
  g.font = '900 120px Impact, Helvetica'; g.fillStyle = 'rgba(255,255,255,.0)'; flashWhite(g, 0.25 * Math.max(0, Math.sin(T * 7)) ** 8); finish(tl, T);
};
SHOT.c11_s015 = (tl, sh, T) => {   // from above, wide: Kirito face down; Dex walks to a neutral corner raising a glove
  if (QA_MODE) return; useLitArena(); camTo({ x: 960, y: 540, z: 1.0 + tl * 0.04 }); const crane = lerp(10, -20, eio(tl / 1.88)); arenaHigh(g, T * 3, crane);
  const sc = 64 / SK, Y = 664 + crane, wk = tl * 1.6, ph = (wk * 1.4) % 1;
  const Kd = { x: 900, y: Y + 30, s: SK * sc, screen: true, rot: -Math.PI / 2 + 0.12, px: 0, py: -0.45, pose: kirOpen({ hx: 0, hy: -0.45, lean: 0, fFx: -0.06, fBx: 0.08, hFx: -0.1, hFy: -0.9, hBx: 0.15, hBy: -0.9, tilt: 0 }, { faceFn: () => {} }) };
  const D = { x: 1040 + Math.min(wk, 1.2) * 70, y: Y - 40 - Math.min(wk, 1.2) * 28, s: SD * sc, mir: false, pal: DEX_PAL, screen: true, pose: dexG({ fFx: -0.1 + Math.sin(ph * 6.28) * 0.1, fBx: 0.2 - Math.sin(ph * 6.28) * 0.1, hBx: 0.1, hBy: -1.15 }, { armBOver: false }) };
  const Rf = { x: 960, y: Y - 10, s: 0.86 * SK * sc, mir: true, pal: REF_PAL, screen: true, pose: refQ({ hBx: 0.3, hBy: -0.7 }) };
  drawFigs(g, [D, Rf, Kd], T, { rays: false }); g.setTransform(1, 0, 0, 1, 0, crane); ringPostsHigh(g); flashPops(T, 40, 1.6, 15, 0); finish(tl, T);
};
// ---------------------------------------------------------------- 1974: the light button and the tone button (chalk over the frozen, greyed knockdown)
SHOT.c11_s016 = (tl, sh, T) => {
  if (QA_MODE) return; const [i, lt] = cuts(tl, [0, 5.04]); useLitArena(); LIT.rays = 0;
  canvasTop(g, 0); const F = lyingKir(980, 560, 620); drawFigs(g, [F], 0, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = 'rgba(10,8,16,.62)'; g.fillRect(0, 0, W, H);
  if (i === 0) { const c = (a, b) => seg(lt, a, b);
    chalkText(g, '1974', 260, 210, 80, c(0.1, 0.5));
    chalk(g, [P(420, 760), P(1500, 760)], c(0.3, 0.9), 6, 61); chalk(g, [P(520, 760), P(520, 940)], c(0.6, 0.9), 5, 62); chalk(g, [P(1400, 760), P(1400, 940)], c(0.6, 0.9), 5, 63);   // the desk
    // the volunteer: a chalk stickman on a chair facing the lamp and the speaker
    chalk(g, chalkArc(330, 560, 46, 0, 6.3), c(0.9, 1.3), 5, 64); chalk(g, [P(320, 606), P(310, 760), P(430, 770), P(440, 900)], c(1.1, 1.5), 5, 65); chalk(g, [P(320, 640), P(430, 700), P(540, 740)], c(1.2, 1.6), 5, 66); chalk(g, [P(250, 700), P(250, 900), P(250, 770), P(380, 780), P(380, 900)], c(1.2, 1.5), 4, 67);
    // the lamp (flares on "flashed") and the speaker (rings on "tone"), together
    chalk(g, [P(1120, 740), P(1120, 560), P(1210, 500)], c(1.4, 1.8), 5, 68); chalk(g, chalkArc(1230, 490, 40, 0, Math.PI, 16), c(1.6, 1.9), 5, 69);
    chalk(g, [P(1300, 740), P(1300, 600), P(1380, 600), P(1380, 740), P(1300, 740)], c(1.5, 1.9), 5, 70); chalk(g, chalkArc(1340, 650, 24, 0, 6.3), c(1.7, 1.9), 4, 71);
    if (lt > 1.95) { const k = lt - 1.95; g.save(); g.globalCompositeOperation = 'lighter'; const a = Math.max(0, 1 - k * 1.2); const rg = g.createRadialGradient(1230, 520, 0, 1230, 520, 260); rg.addColorStop(0, `rgba(255,250,220,${0.7 * a})`); rg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = rg; g.fillRect(900, 200, 700, 700); g.restore();
      for (let r = 0; r < 3; r++) chalk(g, chalkArc(1400, 650, 60 + r * 50, -0.7, 0.7, 12), seg(k, r * 0.15, r * 0.15 + 0.3), 4, 72 + r); }
    chalkText(g, 'LIGHT + TONE', 960, 1000 - 60, 56, c(2.4, 2.9)); finish(tl, T); return; }
  // two big chalk buttons: a lamp and a note; the hand presses the lamp three times; dust gathers on the untouched tone button
  const B1 = P(700, 560), B2 = P(1220, 560), ap = seg(lt, 0, 0.4);
  for (const [b, s0] of [[B1, 80], [B2, 81]]) { chalk(g, chalkArc(b.x, b.y, 150, 0, 6.3), ap, 7, s0); chalk(g, chalkArc(b.x, b.y + 30, 150, 0, Math.PI, 20), ap, 5, s0 + 5); }
  chalk(g, chalkArc(B1.x, B1.y - 25, 42, Math.PI * 0.75, Math.PI * 2.25, 20), seg(lt, 0.3, 0.6), 5, 90); for (let k = 0; k < 3; k++) chalk(g, [P(B1.x - 20, B1.y + 22 + k * 14), P(B1.x + 20, B1.y + 22 + k * 14)], seg(lt, 0.5 + k * 0.05, 0.6 + k * 0.05), 5, 91 + k); chalk(g, [P(B1.x - 12, B1.y + 10), P(B1.x - 6, B1.y - 30), P(B1.x + 6, B1.y - 30), P(B1.x + 12, B1.y + 10)], seg(lt, 0.6, 0.8), 3, 95);
  chalk(g, [P(B2.x + 20, B2.y - 50), P(B2.x + 20, B2.y + 30)], seg(lt, 0.3, 0.6), 6, 97); chalk(g, chalkArc(B2.x, B2.y + 30, 22, 0, 6.3), seg(lt, 0.5, 0.7), 6, 98); chalk(g, [P(B2.x + 20, B2.y - 50), P(B2.x + 50, B2.y - 30)], seg(lt, 0.6, 0.7), 5, 99);
  const pr = [0.56, 1.16, 1.76].map(p => Math.exp(-(((lt - p) / 0.08) ** 2))), press = Math.max(...pr);
  chalk(g, [P(B1.x + 30, 80), P(B1.x + 20, B1.y - 230 + press * 90), P(B1.x + 6, B1.y - 190 + press * 90)], seg(lt, 0.4, 0.55), 7, 100); chalk(g, chalkArc(B1.x + 6, B1.y - 200 + press * 90, 16, 0, 6.3, 12), seg(lt, 0.45, 0.6), 6, 101);
  chalkText(g, '×3', B1.x, B1.y + 240, 70, seg(lt, 1.9, 2.2));
  const r = rng(7), dust = seg(lt, 0.6, 2.8); g.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 60 * dust; k++) { g.beginPath(); g.arc(B2.x + (r() - 0.5) * 260, B2.y - 60 + (r() - 0.5) * 120, 2 + r() * 3, 0, 7); g.fill(); }
  finish(tl, T);
};
SHOT.c11_s018 = (tl, sh, T) => {   // a chalk eye over his real eye swells and shoves a chalk ear out of frame; pull out to his profile squinting at the lights
  if (QA_MODE) return; const po = eio(seg(tl, 1.6, 3.6)), z = lerp(2.6, 1.0, po);
  liveArena(T, { blur: 14, dim: 0.2 }); const F = bigKir(960, 560, 300 * z, { ...KQ0, tilt: -0.12 }, { yaw: 0.6, faceFn: faceDart(0.5, -0.8, 'squintHard'), gloves: 'kirito' }); F.relight = z < 1.6;
  drawFigs(g, [F], T, { rays: false });
  const hc = P(960, 560), e = P(hc.x + 0.05 / 0.135 * 300 * z, hc.y - 0.012 / 0.135 * 300 * z), ear = P(hc.x - 0.07 / 0.135 * 300 * z, hc.y), sw = backOut(seg(tl, 0.5, 1.3));
  const er = 70 * z * (0.7 + 1.1 * sw); g.setTransform(1, 0, 0, 1, 0, 0); const fade = 1 - seg(tl, 2.4, 3.0);
  chalk(g, chalkArc(e.x, e.y, er, Math.PI * 0.05, Math.PI * 0.95, 20), seg(tl, 0.1, 0.4) * fade, 6, 120); chalk(g, chalkArc(e.x, e.y, er, Math.PI * 1.05, Math.PI * 1.95, 20), seg(tl, 0.2, 0.5) * fade, 6, 121);
  g.save(); g.globalAlpha = fade; g.beginPath(); g.arc(e.x, e.y, er * 0.35, 0, 7); wl(g, 6, 'rgba(255,255,255,.9)'); g.stroke(); g.restore();
  const ex = ear.x - sw * 900, ey = ear.y + sw * 60, eR = 70 * z; chalk(g, chalkArc(ex, ey - eR * 0.2, eR, Math.PI * 0.6, Math.PI * 1.9, 24), seg(tl, 0.1, 0.4) * fade, 6, 122); chalk(g, [P(ex + eR * 0.8, ey + eR * 0.2), P(ex + eR * 0.2, ey + eR * 1.1), P(ex - eR * 0.2, ey + eR * 0.9)], seg(tl, 0.2, 0.45) * fade, 6, 123); chalk(g, chalkArc(ex, ey - eR * 0.1, eR * 0.45, Math.PI * 0.9, Math.PI * 1.8, 14), seg(tl, 0.25, 0.5) * fade, 5, 124);
  if (sw > 0.2 && sw < 0.9) speedLines(g, ex, ey, 0.25, 3, tl, 120);
  flashPops(T, 14, 1.4, 17, 0); finish(tl, T);
};
SHOT.c11_s019 = (tl, sh, T) => {   // his eyeline from the ring, low: pan across the stands as the flashes cascade
  if (QA_MODE) return; useLitArena(); camTo({ x: lerp(300, 1650, eio(tl / 2.28)), y: 330, z: 1.6 }); liveArena(T, { phones: 1, stand: 0.7, flash: 3, noRing: true, blur: 1 });
  g.setTransform(1, 0, 0, 1, 0, 0); const r = rng(3); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) { const x = r() * W, y = 100 + r() * 650, t0 = r() * 2.2 + (x / W) * 1.6, k = tl - t0; if (k < 0 || k > 0.12) continue; const a = 1 - k / 0.12; const rg = g.createRadialGradient(x, y, 0, x, y, 90); rg.addColorStop(0, `rgba(255,255,255,${a})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(x - 100, y - 100, 200, 200); star4(g, x, y, 46 * a, `rgba(255,255,255,${a})`); }
  g.restore(); camSet(g, 1); frontRope(g, 860, 880, 10, '#3d5bd8', 40); finish(tl, T);
};
SHOT.c11_s020 = (tl, sh, T) => {   // Dex's nostril flares, the same tell as chunk 1, but no breath sound: only the crowd
  const fl = ss(seg(tl, 0.5, 0.65)) * (1 - 0.3 * ss(seg(tl, 1.0, 1.5)));
  const D = Object.assign(FIG_D(), { pose: dexG({}, { headFx: dexNose(fl) }) }), nose = figWorld(D, add(rigHead(D.pose), P(0.14, 0.03)));
  camTo({ x: nose.x + 10, y: nose.y - 6, z: 5.4 + tl * 0.06 }); if (reg('s020', [['dex', D]])) return;
  liveArena(T, { blur: 14 }); drawFigs(g, [D], T); flashPops(T, 16, 2, 23, 0.06); finish(tl, T);
};
SHOT.c11_s021 = (tl, sh, T) => {   // slightly above, Dex's corner: the cornerman pushes Dex's red gloves deep into the rosin box; they come out white. The referee has his back turned
  const dip = tl < 0.3 ? eio(tl / 0.3) : tl < 0.75 ? 1 : 1 - eio(seg(tl, 0.75, 1.1)), white = tl > 0.6, BX = P(840, 905);
  const D = Object.assign(FIG_D(), { x: 1025, y: 900 }); { const t = figLocal(D, P(BX.x + 20, BX.y - 70 - (1 - dip) * 120));
    D.pose = dexG({ lean: 0.2 + 0.28 * dip, hy: -0.4 + 0.27 * dip, fFx: -0.14, fBx: 0.26, hFx: t.x - 0.02, hFy: t.y, hBx: t.x + 0.04, hBy: t.y + 0.01 }, { gloves: white ? 'dexRosin' : 'dex', emo: 'smug', yaw: 0.6 }); }
  const Cm = townFig('cornerman', 705, 900, 400, {}, { emo: 'look', yaw: 0.4, armFOver: true, armBOver: true }); { const w = figLocal(Cm, P(BX.x - 15, BX.y - 100 - (1 - dip) * 110));
    Cm.pose = townFig('cornerman', 705, 900, 400, { lean: 0.15 + 0.26 * dip, hy: -0.44 + 0.27 * dip, fFx: -0.12, fBx: 0.14, hFx: w.x - 0.03, hFy: w.y, hBx: w.x + 0.02, hBy: w.y - 0.01 }, { emo: 'look', yaw: 0.4, armFOver: true, armBOver: true }).pose; }
  const Rf = Object.assign(FIG_R(), { x: 1500, y: 820, s: 300, mir: false, pose: refQ({ hBx: 0.3, hBy: -0.62 }, { faceFn: () => {}, yaw: 0 }) });
  camTo({ x: 900, y: 600, z: 1.5 }); if (reg('s021', [['dex', D], ['cornerman', Cm]], { noClash: true, noBalance: true })) return;
  liveArena(T, { blur: 2 }); drawFigs(g, [Rf], T, { rays: false }); camSet(g, 1); rosinBox(g, BX.x, BX.y, 1.4, 0); drawFigs(g, [Cm, D], T);
  if (tl > 0.28) { camSet(g, 1); g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(9), k = seg(tl, 0.28, 1.2); for (let n = 0; n < 40; n++) { const a = r() * 6.28, d = 30 + r() * 160 * k; g.beginPath(); g.arc(BX.x + Math.cos(a) * d, BX.y - 80 - r() * 140 * k, 4 + r() * 9, 0, 7); g.fillStyle = `rgba(255,250,240,${0.35 * (1 - k)})`; g.fill(); } g.restore(); }
  finish(tl, T);
};
// ---------------------------------------------------------------- the corner after round two
const KST = { x: 760, y: 1020, s: 440 };   // Kirito on the stool facing the camera (camera on the canvas, low)
function kirStool(q, o) { return Object.assign({ ...KST, noBalance: true }, { pose: kirOpen(Object.assign({ ...KSIT, hy: -0.27, hFx: 0.2, hFy: -0.34, hBx: 0.26, hBy: -0.36 }, q), Object.assign({ yaw: -0.05, faceFn: faceDart(0.1, 0, 'set'), headFx: browCut(1) }, o)) }); }
SHOT.c11_s022 = (tl, sh, T) => {   // low on the canvas facing him on the stool, blood over one eyebrow; Nana soft behind the ropes drops the second coin; an old man holds the spit bucket
  const K = kirStool({}, {}), O = townFig('old2', 1240, 1000, 400, { lean: 0.16, hFx: 0.2, hFy: -0.46, hBx: 0.26, hBy: -0.47 }, { mir: true, emo: 'look', yaw: 0.3, armFOver: true, armBOver: true });
  camTo({ x: 900, y: 650, z: 1.45 }); if (reg('s022', [['kirito', K], ['old1', O]], { noBalance: true })) return;
  liveArena(T, { blur: 10, dim: 0.15 });
  const N = nanaFig(520, 820, 380, { q: { hy: -0.43, fFx: -0.04, fBx: 0.05, hFx: 0.2, hFy: -0.62, hBx: 0.26, hBy: -0.64 } }); N.blur = 5; N.lk = 0.5; drawFigs(g, [N], T, { rays: false });
  camSet(g, 1); ringPost(g, 300, 900, 330, '#2f5ad8'); stool(g, 760, 1020, 1.3); drawFigs(g, [K, O], T);
  { const hb = figWorld(O, realHand(O.pose, 'handB')); camSet(g, 1); spitBucket(g, hb.x - 10, hb.y + 90, 1.0); }
  { const nh = figWorld(N, realHand(N.pose, 'handB')), cy = nh.y + 0.5 * 2600 * Math.max(0, tl - 0.62) ** 2, land = 905; camSet(g, 1); if (tl > 0.5) coin(g, nh.x + 6, Math.min(cy, land), 12, cy >= land ? 0.38 : 0.9, 0.7, tl * 8); coin(g, nh.x - 30, land + 2, 12, 0.38, 0.4, 0.3); }
  { const nh = figWorld(N, realHand(N.pose, 'handB')); if (tl > 0.9) pulseRing(g, W2S(P(nh.x + 6, 905)).x, W2S(P(nh.x + 6, 905)).y, tl - 0.9, 10, 160, '255,250,220', 2, 0.6); }
  g.setTransform(1, 0, 0, 1, 0, 0); frontRope(g, 300, 290, 10, '#3d5bd8', 30); finish(tl, T);
};
SHOT.c11_s023 = (tl, sh, T) => {   // merged: from behind Nana, her shoulder and hearing aid in front; the back of his head; Dex sharp across the ring | close, low, facing him: eyes locked forward, blood, Nana a dark blur behind
  const [i, lt] = cuts(tl, [0, 0.84]);
  if (i === 0) { if (QA_MODE) return; camTo({ x: 1100, y: 470, z: 1.6 }); liveArena(T, { blur: 2 });
    const D = Object.assign(FIG_D(), { x: 1380, y: 820, s: 300, pose: dexG({}, { emo: 'smug', gloves: 'dexRosin' }) }), Cm = townFig('cornerman', 1520, 820, 260, {}, { mir: true }); drawFigs(g, [Cm, D], T);
    const Kb = { x: 860, y: 1380, s: 760, blur: 6, mir: false, pose: kirOpen({ ...KSIT, hy: -0.27 }, { faceFn: () => {}, plaster: null, yaw: 0, legs: false }) }; drawFigs(g, [Kb], T, { rays: false });
    const Sx = 2600, N = nanaFig(0, 0, 1, { back: true, head: { aidLed: 0.6 } }); Object.assign(N, { x: 260, y: 360 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, blur: 10, lk: 0.4 }); N.pose.legs = false; drawFigs(g, [N], T, { rays: false });
    finish(tl, T); return; }
  const K = kirStool({ tilt: -0.04 }, { faceFn: faceDart(0.2, -0.05, 'set') }); camTo({ x: 780, y: 760, z: 2.2 + lt * 0.12 });
  if (reg('s024', [['kirito', K]], { noBalance: true })) return;
  liveArena(T, { blur: 16, dim: 0.2 }); const N = nanaFig(560, 760, 330, { q: { hy: -0.43 } }); N.blur = 16; N.lk = 0.2; drawFigs(g, [N], T, { rays: false });
  camSet(g, 1); stool(g, 760, 1020, 1.3); drawFigs(g, [K], T); flashPops(T, 16, 1.6, 27, 0); finish(tl, T);
};
SHOT.c11_s025 = (tl, sh, T) => {   // his POV across the ring: Dex plainly there, but each flash breaks him into ghosts in other places
  const n = Math.floor(tl / 0.6), sh2 = [[0, 0], [-90, 10], [70, -6], [-40, 14], [110, 0], [-120, -8]];
  const D = Object.assign(FIG_D(), { x: 1100, y: 860, s: 420, pose: dexG({ lean: 0.16 + 0.03 * Math.sin(T * 6), hy: -0.4 + 0.01 * Math.sin(T * 12) }, { emo: 'smug', gloves: 'dexRosin' }) });
  camTo({ x: 1060, y: 520, z: 1.5 }); handheld(tl, 5, 7); if (reg('s025', [['dex', D]])) return;
  liveArena(T, { blur: 3 }); for (let k = 1; k <= 3; k++) { const o = sh2[(n + k) % 6]; drawFigs(g, [Object.assign({}, D, { x: D.x + o[0], y: D.y + o[1], alpha: 0.22 / k })], T, { rays: false }); }
  const o = sh2[n % 6]; drawFigs(g, [Object.assign({}, D, { x: D.x + o[0] * 0.5, y: D.y + o[1] })], T); flashPops(T, 10, 1.66, 29, 0.35); finish(tl, T);
};
SHOT.c11_s026 = (tl, sh, T) => {   // close on the back of his ear; her wrapped hand taps his shoulder twice (their palm code)
  if (QA_MODE) return; liveArena(T, { blur: 18, dim: 0.3 });
  const tap = Math.max(...[1.3, 1.55].map(p => Math.exp(-(((tl - p) / 0.05) ** 2))));
  const F = bigKir(1100, 430 + tap * 6, 330, { ...KSIT, hy: -0.4, tilt: 0.04 }, { faceFn: () => {}, plaster: null, yaw: 0, mir: true }); F.relight = false; drawFigs(g, [F], T, { rays: false });
  const shp = figWorld(F, rigShoulder(F.pose, 'handB')), ang = -0.5, L = 0.82 * 280, tip = P(shp.x - 10, shp.y - 30 - (1 - tap) * 60);
  g.setTransform(1, 0, 0, 1, 0, 0); nanaHand(g, tip.x - Math.cos(ang) * L, tip.y - Math.sin(ang) * L, 280, ang, { t: T, sleeveLen: 3 });
  for (const p of [1.3, 1.55]) pulseRing(g, tip.x, tip.y + 20, tl - p, 10, 120, '255,240,220', 1, 0.4);
  finish(tl, T);
};
SHOT.c11_s027 = (tl, sh, T) => {   // knee-height push in: he shuts his eyes; the flashes stop reaching the image
  const sh2 = ss(seg(tl, 0.35, 0.55)), K = kirStool({ tilt: -0.02 }, { faceFn: sh2 > 0.5 ? faceRubber : faceDart(0.1, 0, 'set'), emo: 'closedGrim' }); camTo({ x: 780, y: 770, z: 2.7 + tl * 0.25 });
  if (reg('s027', [['kirito', K]], { noBalance: true })) return;
  liveArena(T, { blur: 18, dim: 0.2 + 0.5 * sh2 }); drawFigs(g, [K], T); flashPops(T, 16, 1.6, 31, 0, 1 - sh2); finish(tl, T);
};
SHOT.c11_s028 = (tl, sh, T) => {   // centre ring before round three: low on Kirito, eyes shut, guard up; the referee leans down into frame from above
  const op = lipAt('c11_s028', 'referee', tl), lean = eio(seg(tl, 0.0, 0.4));
  const K = Object.assign(FIG_K(), { x: 760, pose: kirOpen({ ...KQ0 }, { emo: 'closedGrim', faceFn: faceRubber, headFx: browCut(1) }) });
  const Rf = Object.assign(FIG_R(), { x: 1080, y: 880, s: 380, pose: refQ({ hx: 0.06 * lean, lean: 0.12 + 0.3 * lean, hy: -0.42 + 0.05 * lean, tilt: 0.18 + 0.2 * lean, hFx: 0.24, hFy: -0.5, hBx: 0.3, hBy: -0.46 }, { faceFn: talkFace(Math.min(op, 0.5), 'doubt'), yaw: 0.4 }) });
  camTo({ x: 880, y: 470, z: 1.8, rot: -0.03 }); if (reg('s028', [['kirito', K], ['referee', Rf]], { noClash: true })) return;
  liveArena(T, { blur: 6, flash: 0.3, phones: 0.4 }); drawFigs(g, [Rf, K], T); finish(tl, T);
};
SHOT.c11_s029 = (tl, sh, T) => {   // low wide: the referee shrugs, steps back and waves them on; Kirito eyes shut, guard up; Dex frowns at him
  const shr = Math.sin(Math.PI * seg(tl, 0.1, 0.6)), back = eio(seg(tl, 0.5, 1.2)), wave = Math.sin(Math.PI * seg(tl, 1.1, 1.7));
  const K = Object.assign(FIG_K(), { pose: kirOpen({ ...KQ0 }, { emo: 'closedGrim', faceFn: faceRubber, headFx: browCut(1) }) }), D = Object.assign(FIG_D(), { x: DX0 + 150, pose: dexG({}, { emo: 'angry', faceFn: faceDart(-0.3, 0.1, 'angry'), gloves: 'dexRosin' }) });
  const Rf = Object.assign(FIG_R(), { x: 1045 + back * 15, y: FL - 70 - back * 70, s: 0.8 * SK * (1 - back * 0.14), pose: refQ({ hFx: 0.2 - shr * 0.15, hFy: -0.52 - shr * 0.08, hBx: 0.26 + shr * 0.12, hBy: -0.5 - shr * 0.08 - wave * 0.4, tilt: 0.05 + shr * 0.08 }, { emo: 'look', yaw: 0.2 }) });
  camTo({ x: 970, y: 560, z: 1.3, rot: 0 }); if (reg('s029', [['kirito', K], ['dex', D], ['referee', Rf]], { noClash: true, snap: tl > 0.5 && tl < 1.2 })) return;
  liveArena(T, { blur: 1, flash: 0.4, phones: 0.6 }); drawFigs(g, [Rf, D, K], T); finish(tl, T);
};
