// =================== c01 shots: cut to film/blindfold_boxing/shots/c01.yml, timed to lines/timing.json ===================
// Each shot: SHOT[id](tl, sh) with tl = local seconds. Merged rows are cut inside at the narration's sentence starts.
// Sound per shot (local time, cue, dB) for proto/lib/mix.py: keep SFX on ONE line, valid JSON.
const SFX = {"c01_s001": [[0, "glove_swish", -2], [0, "crowd_roar", 2], [0.36, "hard_cut_silence"], [0.8, "heartbeat", 0]], "c01_s002": [[0, "heartbeat", -9], [0, "low_room_tone", 0], [0.25, "chalk_scratch", -2], [2.24, "whoosh_short", -8], [4.48, "crowd_roar_muffled", -6]], "c01_s007": [[0, "heartbeat", -4]], "c01_s008": [[0.04, "penlight_click", 2], [0.5, "soft_whoosh", -10]], "c01_s009": [[0.1, "heartbeat", -4]], "c01_s010": [[0.42, "sharp_breath_in_close", 3]], "c01_s011": [[0, "low_room_tone", 0], [0.08, "sharp_breath_in_close", -6], [0.32, "chalk_scratch", 0], [2.48, "heartbeat", -4]], "c01_s014": [[0, "crowd_through_water", 0]], "c01_s015a": [[0, "slowmo_whoosh", 0]], "c01_s015b": [[0.05, "slowmo_whoosh", -3]], "c01_s015c": [[0.0, "whoosh", -6], [0.46, "total_silence"]], "c01_s016": [[0, "low_drone", 0], [0.3, "chalk_scratch", -2]], "c01_s017": [[0.25, "sharp_breath_in_close", -5], [0.3, "flash_pop_muffled", -10], [0.35, "chalk_scratch", 0]], "c01_s018": [[0, "crowd_through_water", 0]], "c01_s019": [[0, "soft_whoosh_tail", -6]], "c01_s020": [[0, "crowd_roar_muffled", 0]], "c01_s021": [[0, "crowd_roar_muffled", 0], [0.55, "hard_cut_silence"], [0.6, "sonar_ping", 0], [0.62, "sharp_breath_in_close", 0], [1.0, "sonar_ping", -4], [2.96, "crowd_cheer", -10], [2.96, "flash_pop", -2], [3.45, "heavy_impact", -6], [3.82, "flash_pop", -2], [4.12, "heavy_impact", -6], [4.48, "body_fall", -4]], "c01_s025": [[0, "low_drone", 0]], "c01_s026": [[0, "crowd_through_water", -4], [0.2, "hearing_aid_hiss", 0]], "c01_s027": [[0, "low_drone", 0], [0.5, "coin_ring", -10]], "c01_s028": [[0, "whisper_through_mouthguard", -8]], "c01_s029": [[0, "hearing_aid_hiss", 0]], "c01_s030": [[0, "low_drone", 0], [0.9, "title_hit", -10]], "c01_s031": [[0, "crowd_roar", 0], [0.3, "flash_pop", 0], [0.31, "hard_cut_silence"]], "c01_s032": [[0, "wind_dust", 0]]};

let QA_MODE = false, QA_REG = [];
function reg(shot, list, o = {}) { if (!QA_MODE) return false; for (const [who, F] of list) QA_REG.push(Object.assign({ who, shot, X: F.x, Y: F.y, S: F.s }, F, typeof o === 'function' ? o(who) : o)); return true; }
const camTo = c => Object.assign(CAM, { x: 960, y: 540, z: 1, rot: 0, sx: 0, sy: 0 }, c);
const camLerp = (a, b, u) => camTo({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), rot: lerp(a.rot || 0, b.rot || 0, u) });
function handheld(tl, amt, seed = 3) { CAM.sx += (Math.sin(tl * 2.3 + seed) + 0.5 * Math.sin(tl * 5.1 + seed * 2)) * amt; CAM.sy += (Math.cos(tl * 1.9 + seed) + 0.5 * Math.sin(tl * 4.3)) * amt * 0.7; }
function stageBG(ctx, st, o = {}) {
  arenaBG(ctx, st); beams(ctx, o.motes ?? st); ring(ctx, st);
  const b = (o.blur ?? 0) + Math.max(0, CAM.z - 1.3) * 2.4; if (b > 0.4) blurCopy(Math.min(b, 26));
  if (o.dim) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(4,3,8,${o.dim})`; ctx.fillRect(0, 0, W, H); }
}
// figures, back to front; F.screen = drawn in screen space (no camera)
function drawFigs(ctx, figs, st, o = {}) {
  return litFigures(ctx, figs.map(F => ({
    draw: c => { if (F.screen) c.setTransform(1, 0, 0, 1, 0, 0); else camSet(c, F.par ?? 1); if (F.alpha != null && F.alpha < 1) {} drawFig(c, F, F.st ?? st); if (F.after) F.after(c); },
    z: (F.screen ? 1 : CAM.z) * F.s / 400, foot: (F.noFoot || F.screen) ? null : worldToScreen(F.x + (F.mir ? -1 : 1) * 0.0 * F.s, F.y, F.par ?? 1),
    blur: F.blur, k: F.lk, alpha: F.alpha, shadow: F.shadow, ao: F.ao })), o);
}
const W2S = (p, f = 1) => worldToScreen(p.x, p.y, f);
function finish(tl, T) { grade(g, T); letterbox(); }
function kidHead(F, scale = 0.84) { return Object.assign({}, F, { s: F.s * scale }); }

// ---------------------------------------------------------------- the shots
const SHOT = {};
SHOT.c01_s001 = (tl, sh, T) => {   // ECU under the rope: the glove arrives at real speed and freezes one inch from the nose
  frozenArena(); const live = tl < 0.36, KF = q => q < 0.14 ? -0.6 : lerp(-0.6, 0, EASE.out(clamp((q - 0.14) / 0.22, 0, 1))), k = live ? KF(tl) : 0, st = live ? ST0 - 0.36 + tl : ST0;
  if (live) ARENA.flashRate = 1;
  const wp = EASE.out(clamp((tl - 0.12) / 0.2, 0, 1)); camTo({ x: lerp(990, 872, wp), y: lerp(520, 560, wp), z: 3.25 + tl * 0.04 }); handheld(tl, live ? 3 : 0);   // open on the cocked arm, whip with the glove
  const S = tableau(k, { hair: live ? 0.2 + tl : 0.55, st: live ? tl : 0.4 }); if (reg('s001', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, st, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], st);
  if (live) { swoosh(g, arcPts(q => W2S(figWorld(FIG_D(), realHand(dexPose(KF(q)), 'handB'))), Math.max(0, tl - 0.12), tl), 0, '255,200,200', 0.2); streaks(g, tl, -1, 0.35, 11, 30); }
  const c = W2S(P(900, 548)); sweatBeads(g, c.x, c.y, 260, 7, live ? (tl - 0.36) * 2.5 : 0, 0.95);
  frontRope(g, 120, 150, 16, '#d8283a', 60);
  finish(tl, T); if (tl >= 0.36 && tl < 0.46) flashWhite(g, 0.5 * (1 - (tl - 0.36) / 0.1));
};
SHOT.c01_s002 = (tl, sh, T) => {   // merged s002..s006
  frozenArena(); const S = tableau(0, { hair: 0.55, st: 0.4 + tl * 0.05 }); const st = ST0;
  const cuts = [0, 1.5, 2.24, 3.04, 4.48, 7.2]; const i = cuts.findIndex((c, j) => tl >= c && tl < cuts[j + 1]), u = seg(tl, cuts[i], cuts[i + 1]), lt = tl - cuts[i];
  CAST.tally = i === 3;
  if (i === 0) camTo({ x: 893, y: 552, z: 5.0 + 0.35 * u });                                              // s002 insert: the gap
  if (i === 1) camLerp({ x: 905, y: 556, z: 3.2 }, { x: 990, y: 600, z: 1.55 }, EASE.out(u));             // s003 pull out
  if (i === 2) { const sn = EASE.out(clamp(lt / 0.13, 0, 1)); camTo({ x: 1030, y: 505, z: lerp(1.9, 2.9, sn) + lt * 0.04 }); }  // s004 snap zoom on Dex, level
  if (i === 3) { const gl = figWorld(S.D, realHand(S.D.pose, 'handB')), sh = figWorld(S.D, rigShoulder(S.D.pose, 'handB')), tp = lerpP(gl, sh, 0.1 * SD / dist(gl, sh)); camTo({ x: tp.x - u * 6, y: tp.y + 4, z: 6.4 + u * 0.4 }); }          // s005 tally insert
  if (i === 4) camLerp({ x: 1015, y: 585, z: 2.35 }, { x: 905, y: 560, z: 2.45 }, eio(u));               // s006 track along the arm
  if (reg('s002', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, st, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], st);
  if (i === 0) {   // chalk ruler across the inch: base line + ticks, then a small handwritten "1 in"
    const a = W2S(P(887, 557)), b = W2S(P(908 - 0.046 * SD + 1, 557)), y = a.y + 40;
    chalk(g, [P(a.x, y), P(b.x, y)], seg(lt, 0.15, 0.55), 5, 3);
    for (let k = 0; k <= 4; k++) chalk(g, [P(lerp(a.x, b.x, k / 4), y - (k % 4 ? 14 : 26)), P(lerp(a.x, b.x, k / 4), y + (k % 4 ? 2 : 10))], seg(lt, 0.4 + k * 0.08, 0.5 + k * 0.08), 4, 10 + k);
    chalkText(g, '1 inch', (a.x + b.x) / 2, y + 70, 44, seg(lt, 0.85, 1.05));
    sweatBeads(g, a.x, a.y - 40, 420, 9, 0, 0.85);
  }
  if (i === 1) { const c = W2S(P(900, 548)); sweatBeads(g, c.x, c.y, 180 * CAM.z / 3, 2.5 * CAM.z, 0, 0.9); }
  if (i === 2 && lt < 0.13) speedLines(g, 960, 520, 0.5 * (1 - lt / 0.13), 7, tl, 300);
  finish(tl, T);
};
SHOT.c01_s007 = (tl, sh, T) => {   // ECU shut lids, slow push, lids glow under the hard light
  frozenArena(); const S = tableau(0, { hair: 0.5, st: 0.4, kir: { emo: 'closedGlow' } });
  camTo({ x: 838, y: 552, z: 5.0 + 0.55 * eio(tl / 2.68) }); if (reg('s007', [['kirito', S.K]])) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const c = W2S(P(900, 520)); sweatBeads(g, c.x, c.y, 500, 14, 0, 0.8);
  finish(tl, T);
};
SHOT.c01_s008 = (tl, sh, T) => {   // flash insert: this morning, the doctor's penlight, eyes open for the first time
  if (QA_MODE) return; officeBG(g);
  const keep = { ...LIT }; Object.assign(LIT, { key: [255, 250, 240], rim: [255, 255, 250], backK: 0.25, rays: 0, falloff: 0 });
  const Sx = 2300, F = { x: 760, y: 560 + 0.92 * Sx, s: Sx, mir: false, screen: true, pose: toPose({ hx: 0, hy: -0.4, lean: 0.04, fFx: -0.17, fBx: 0.17, hFx: 0.14, hFy: -0.5, hBx: 0.2, hBy: -0.5, tilt: 0.03 }, { faceFn: faceRubber, gaze: [0.55, -0.1], emo: tl < 0.12 ? 'look' : 'dazzled', plaster: 'cheekStars', legs: false, noContact: true }) };
  drawFigs(g, [F], 0, { rays: false });
  Object.assign(LIT, keep);
  // doctor's white-coat sleeve and hand from the right, pinching a steel penlight
  const on = tl > 0.07, hx = 1600 - tl * 30, hy = 700, ha = Math.PI + 0.3, hs = 330;
  g.setTransform(1, 0, 0, 1, 0, 0);
  const DOC_SL = ['#ffffff', '#e8eaf0', '#aeb3c0', '#f4f5f8', '#c9ccd6', 'rgba(120,128,150,.25)', 'rgba(255,255,255,.3)', 'rgba(110,118,140,.5)'];
  const pl = (u, v) => P(hx + Math.cos(ha) * u * hs - Math.sin(ha) * v * hs, hy + Math.sin(ha) * u * hs + Math.cos(ha) * v * hs);
  const pa = pl(0.62, -0.5), pb = pl(1.55, -0.62), ang = Math.atan2(pb.y - pa.y, pb.x - pa.x);
  nanaHand(g, hx, hy, hs, ha, { pinch: true, wrap: false, sleeve: DOC_SL, t: tl });
  g.save(); g.translate(pa.x, pa.y); g.rotate(ang); const L = dist(pa, pb) + 120;
  g.beginPath(); g.roundRect(-120, -15, L, 30, 14); g.fillStyle = grad(g, 0, -15, 0, 15, [[0, '#f4f6fa'], [0.45, '#9aa3b3'], [1, '#e1e5ec']]); g.fill(); wl(g, 6, C.line); g.stroke();
  g.fillStyle = '#c4202e'; g.fillRect(-60, -17, 16, 34); g.beginPath(); g.roundRect(L - 140, -18, 26, 36, 6); g.fillStyle = '#d8dde6'; g.fill(); wl(g, 5, C.line); g.stroke(); g.restore();
  nanaHand(g, hx, hy, hs, ha, { pinch: true, wrap: false, sleeve: DOC_SL, t: tl, fingersOnly: true });
  const tipW = P(pa.x + Math.cos(ang) * (L - 120), pa.y + Math.sin(ang) * (L - 120));
  if (on) { const tip = tipW, eye = P(780, 548);
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(tip.x, tip.y, eye.x, eye.y); gr.addColorStop(0, 'rgba(255,252,235,.9)'); gr.addColorStop(1, 'rgba(255,252,235,.25)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(tip.x, tip.y - 10); g.lineTo(eye.x, eye.y - 90); g.lineTo(eye.x, eye.y + 90); g.lineTo(tip.x, tip.y + 10); g.closePath(); g.fill();
    const fl = g.createRadialGradient(eye.x, eye.y, 0, eye.x, eye.y, 260); fl.addColorStop(0, 'rgba(255,255,250,.95)'); fl.addColorStop(1, 'rgba(255,255,250,0)'); g.fillStyle = fl; g.fillRect(eye.x - 300, eye.y - 300, 600, 600); star4(g, eye.x, eye.y, 120, 'rgba(255,255,255,.9)'); g.restore(); }
  grade(g, T); flashWhite(g, seg(tl, 0.42, 0.62) ** 1.5); letterbox();
};
SHOT.c01_s009 = (tl, sh, T) => {   // back in the ring: eyes shut again, one bead on the lashes
  frozenArena(); const S = tableau(0, { hair: 0.5, st: 0.4 });
  camTo({ x: 836, y: 548, z: 5.6 + tl * 0.05 }); if (reg('s009', [['kirito', S.K]])) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const e = W2S(P(846, 546)); sweatBeads(g, e.x - 60, e.y + 20, 2, 16, 0, 1);
  finish(tl, T); flashWhite(g, 1 - seg(tl, 0, 0.14));
};
SHOT.c01_s010 = (tl, sh, T) => {   // ECU Dex's nose: one nostril flares (the tell)
  frozenArena(); const fl = ss(seg(tl, 0.42, 0.56)) * (1 - 0.3 * ss(seg(tl, 0.9, 1.3)));
  const S = tableau(0, { dex: { headFx: dexNose(fl) } }); const nose = figWorld(S.D, add(rigHead(S.D.pose), P(0.14, 0.03)));
  camTo({ x: nose.x + 10, y: nose.y - 6, z: 5.6 + tl * 0.06 }); if (reg('s010', [['dex', S.D]])) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  // air pulled in: specks streak into the nostril
  const n = W2S(nose), r = rng(5); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const a = -0.8 + r() * 1.6 + Math.PI, d0 = 120 + r() * 420, k = seg(tl, 0.38 + r() * 0.1, 0.62 + r() * 0.1); if (k <= 0 || k >= 1) continue; const d = d0 * (1 - EASE.in(k));
    const x = n.x + Math.cos(a) * d, y = n.y + Math.sin(a) * d * 0.7; wl(g, 2 + 2 * r(), `rgba(255,240,220,${0.6 * (1 - k)})`); line2(g, x, y, x + Math.cos(a) * 40, y + Math.sin(a) * 28); }
  g.restore(); finish(tl, T);
};
SHOT.c01_s011 = (tl, sh, T) => {   // merged s011..s013
  frozenArena(); const cuts = [0, 1.24, 2.48, 3.5], i = cuts.findIndex((c, j) => tl >= c && tl < cuts[j + 1]), u = seg(tl, cuts[i], cuts[i + 1]), lt = tl - cuts[i];
  const S = tableau(0, { hair: 0.55, st: 0.4 + tl * 0.05, dex: { headFx: dexNose(i === 0 ? 0.6 * (1 - ss(seg(lt, 0.2, 0.9))) : 0) } });
  const hdD = figWorld(S.D, rigHead(S.D.pose)), nose = figWorld(S.D, add(rigHead(S.D.pose), P(0.11, 0.035))), hdK = figWorld(S.K, rigHead(S.K.pose));
  if (i === 0) camLerp({ x: 1010, y: 540, z: 2.05 }, { x: 960, y: 560, z: 2.1 }, eio(seg(lt, 0.3, 1.2)));        // s011 pan with the chalk
  if (i === 1) camTo({ x: hdD.x - 10, y: hdD.y - 34, z: 3.5 + u * 0.12 });                                         // s012 a hair above Dex's eye line
  if (i === 2) { const ear = figWorld(S.K, add(rigHead(S.K.pose), P(-0.07, 0.01))); camTo({ x: ear.x + 30, y: ear.y + 40, z: 4.4 + 0.5 * eio(u), rot: -0.04 }); }   // s013 Kirito's ear from below
  if (reg('s011', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  if (i === 0) { const n = W2S(nose); pulseRing(g, n.x, n.y, lt - 0.05, 16, 120, '255,255,255', 3, 0.7);
    const sh0 = figWorld(S.D, rigShoulder(S.D.pose, 'handB')), gl = figWorld(S.D, realHand(S.D.pose, 'handB'));
    const path = [n, W2S(P(nose.x + 20, nose.y + 40)), W2S(sh0), W2S(lerpP(sh0, gl, 0.5)), W2S(add(gl, P(14, -24)))].map(p => P(p.x, p.y - 28));
    chalk(g, path, seg(lt, 0.3, 1.15), 6, 21, 1, true); }
  if (i === 2) { const e = W2S(figWorld(S.K, add(rigHead(S.K.pose), P(-0.07, 0.01)))); for (let k = 0; k < 3; k++) pulseRing(g, e.x, e.y, 0.9 - (lt - k * 0.2), 30, 600, '220,230,255', 1, 0.9); }
  finish(tl, T);
};
SHOT.c01_s014 = (tl, sh, T) => {   // Nana: "Listen." from behind her head, out of focus; Kirito sharp beyond the ropes
  frozenArena(); const S = tableau(0, { hair: 0.55, st: 0.4 });
  camTo({ x: 880, y: 600, z: 1.75 + tl * 0.02 }); if (reg('s014', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08, blur: 1.5 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  frontRope(g, 690, 700, 4, '#3d5bd8', 26); frontRope(g, 860, 874, 5, '#f3f0f7', 28);
  const talk = (LIPS.c01_s014?.nana || [])[Math.round(tl * 30)] || 0;
  const N = nanaFig(0, 0, 1, { back: true, q: { tilt: 0.05 + talk * 0.03 } }); Object.assign(N, { x: 230, y: 330 + 0.93 * 3000 * 0.76, s: 3000 * 0.76, screen: true, blur: 16, lk: 0.45 });
  drawFigs(g, [N], ST0, { rays: false }); finish(tl, T);
};
SHOT.c01_s015a = (tl, sh, T) => {   // the frame unfreezes: the head finishes its tilt (slow motion)
  frozenArena(); const k = 0.55 * eio(tl / 0.9); const S = tableau(k, { hair: 0.55 + k, st: tl });
  camTo({ x: 905, y: 545, z: 2.55 + tl * 0.05 }); if (reg('s015a', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.3 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const c = W2S(P(900, 548)); sweatBeads(g, c.x, c.y, 470, 6.5, tl * 0.5, 0.9); finish(tl, T);
};
SHOT.c01_s015b = (tl, sh, T) => {   // ECU riding with the glove as it slides past the ear and lifts the hair
  frozenArena(); const k = 0.55 + 0.45 * EASE.out(tl / 0.9); const S = tableau(k, { hair: 1, st: 0.9 + tl });
  const gl = figWorld(S.D, realHand(S.D.pose, 'handB')); camTo({ x: gl.x - 30, y: gl.y + 20, z: 3.9 });
  if (reg('s015b', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.3 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const c = W2S(P(880, 548)); sweatBeads(g, c.x, c.y, 900, 10, 0.45 + tl * 0.5, 0.85); finish(tl, T);
};
SHOT.c01_s015c = (tl, sh, T) => {   // knee height: his right hand already rising; freeze one frame before it lands
  frozenArena(); const k = 1 + EASE.out(clamp(tl / 0.44, 0, 1)); const S = tableau(k, { hair: 1, st: 1.8 });
  camTo({ x: 930, y: 640, z: 1.62, rot: -0.025 }); if (reg('s015c', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.3 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  swoosh(g, arcPts(q => W2S(figWorld(FIG_K(), realHand(kirPose(1 + EASE.out(clamp(q / 0.44, 0, 1))), 'handB'))), Math.max(0, tl - 0.2), Math.min(tl, 0.44)), tl > 0.44 ? tl - 0.44 : 0, '210,190,255');
  finish(tl, T); if (Math.round(tl * 30) === 14) flashWhite(g, 0.25);
};
SHOT.c01_s016 = (tl, sh, T) => {   // slow drift round the frozen dodge (parallax) + a chalk arc measuring the angle
  // 2D orbit: the camera swings round the pair. Spacing compresses by cos, the nearer fighter grows and is drawn last,
  // faces and chests turn against the camera (Kirito more frontal as Dex turns away), the arena slides behind (parallax).
  frozenArena(); const u = eio(tl / 2.1), th = lerp(-0.3, 0.3, u);
  const S = tableau(2, { hair: 1, st: 1.8, kir: { yaw: 0.5 - th }, dex: { yaw: 0.55 + th } }), m = (KX + DX0) / 2;
  for (const F of [S.K, S.D]) { const dx = F.x - m, z = dx * Math.sin(th); F.x = m + dx * Math.cos(th); F.s *= 1 - z * 0.0006; }
  camTo({ x: lerp(840, 1010, u), y: lerp(585, 560, u), z: lerp(1.9, 2.05, u), rot: lerp(-0.03, 0.025, u) });
  if (reg('s016', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.1 }); drawFigs(g, th > 0 ? [S.Rf, S.K, S.D] : [S.Rf, S.D, S.K], ST0);
  const sh0 = figWorld(S.D, rigShoulder(S.D.pose, 'handB')), gl = figWorld(S.D, realHand(S.D.pose, 'handB')), ear = figWorld(S.K, add(rigHead(S.K.pose), P(-0.04, -0.02)));
  const o = W2S(sh0), a = W2S(gl), b = W2S(ear), A = Math.atan2(a.y - o.y, a.x - o.x), B = Math.atan2(b.y - o.y, b.x - o.x), R = dist(o, a) * 1.25;
  chalk(g, [o, P(o.x + Math.cos(A) * R * 1.15, o.y + Math.sin(A) * R * 1.15)], seg(tl, 0.2, 0.6), 4, 31);
  chalk(g, [o, P(o.x + Math.cos(B) * R * 1.15, o.y + Math.sin(B) * R * 1.15)], seg(tl, 0.45, 0.85), 4, 32);
  chalk(g, chalkArc(o.x, o.y, R, A, B), seg(tl, 0.85, 1.3), 5, 33);
  finish(tl, T);
};
SHOT.c01_s017 = (tl, sh, T) => {   // the race inside his head: the ear line reaches the hand before the eye line
  frozenArena(); const S = tableau(2, { hair: 1, st: 1.8 }); const hd = figWorld(S.K, rigHead(S.K.pose));
  camTo({ x: hd.x + 40, y: hd.y + 70, z: 2.55 + 0.3 * eio(tl / 2.84) }); if (reg('s017', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,8,20,.42)'; g.fillRect(0, 0, W, H);
  const ear = W2S(figWorld(S.K, add(rigHead(S.K.pose), P(-0.07, 0.01)))), eye = W2S(figWorld(S.K, add(rigHead(S.K.pose), P(0.06, -0.012)))), nk = W2S(figWorld(S.K, rigNeck(S.K.pose)));
  const shB = W2S(figWorld(S.K, rigShoulder(S.K.pose, 'handB'))), gl = W2S(figWorld(S.K, realHand(S.K.pose, 'handB'))), mid = W2S(figWorld(S.K, lerpP(rigShoulder(S.K.pose, 'handB'), realHand(S.K.pose, 'handB'), 0.5)));
  const fl = P(1720, 190);   // one camera flash frozen in the crowd
  g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, 90); rg.addColorStop(0, 'rgba(255,255,255,.95)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(fl.x - 100, fl.y - 100, 200, 200); star4(g, fl.x, fl.y, 60, 'rgba(255,255,255,.9)'); g.restore();
  pulseRing(g, ear.x, ear.y, tl - 0.25, 10, 90, '255,255,255', 2, 0.6);
  const ap = [ear, P(ear.x + 10, nk.y), nk, shB, mid, gl], bp = [fl, eye, P(eye.x - 10, nk.y), nk, shB, mid, gl];
  chalk(g, ap, seg(tl, 0.35, 1.45), 6, 41, 1, true);
  chalk(g, bp, seg(tl, 0.45, 2.6) * 0.999, 5, 42, 0.75, false);
  if (tl > 1.45) pulseRing(g, gl.x, gl.y, tl - 1.45, 20, 120, '255,255,255', 1, 0.6);
  // chalk marks: a sound squiggle at the ear, a lightning tick at the flash
  chalk(g, [P(ear.x - 70, ear.y - 40), P(ear.x - 55, ear.y - 55), P(ear.x - 40, ear.y - 40), P(ear.x - 25, ear.y - 55), P(ear.x - 10, ear.y - 40)], seg(tl, 0.3, 0.6), 4, 43);
  finish(tl, T);
};
SHOT.c01_s018 = (tl, sh, T) => {   // her tiny hand with the black wrap on the bottom rope; his feet sharp beyond; her eyes a glint in the dark
  frozenArena(); const S = tableau(2, { hair: 1, st: 1.8 });
  camTo({ x: 930, y: 860, z: 2.0 + tl * 0.03 }); if (reg('s018', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = 'blur(30px)'; g.fillStyle = 'rgba(4,3,8,.92)'; g.beginPath(); g.ellipse(230, 90, 620, 300, 0.12, 0, 7); g.fill(); g.filter = 'blur(14px)'; g.fillStyle = 'rgba(14,12,20,.95)'; g.beginPath(); g.arc(300, 40, 330, 0, 7); g.fill(); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; for (const x of [250, 360]) { const gl = 0.6 + 0.3 * Math.sin(tl * 2 + x); star4(g, x, 150, 12 * gl, `rgba(255,255,255,${0.8 * gl})`); g.beginPath(); g.arc(x, 150, 3.5, 0, 7); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); } g.restore();
  frontRope(g, 705, 665, 1.0, '#d8283a', 60);
  nanaHand(g, 250, 600, 330, 0.3, { t: tl });
  finish(tl, T);
};
SHOT.c01_s019 = (tl, sh, T) => {   // tilt down: three hairs drift from his ear past the red glove's laces
  frozenArena(); const S = tableau(2, { hair: 1, st: 1.8 + tl * 0.3 }); const gl = figWorld(S.D, realHand(S.D.pose, 'handB'));
  camTo({ x: gl.x + 6, y: gl.y + 10 + 46 * eio(tl / 1.5), z: 4.6 }); if (reg('s019', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.1 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const o = W2S(add(gl, P(-24, -6))); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 3; i++) { const k = tl + i * 0.12, x = o.x - 90 - i * 60 - k * (70 + i * 20) + Math.sin(k * 3 + i) * 30, y = o.y - 30 - i * 30 - k * (90 + i * 30), a = 0.6 + Math.sin(k * 2 + i * 2) * 0.6;   // drift up and back in the glove's wake, off his face
    g.save(); g.translate(x, y); g.rotate(a); g.lineCap = 'round'; g.beginPath(); g.moveTo(-60, 0); g.quadraticCurveTo(0, -22, 62, 6); wl(g, 7, '#0a0810'); g.stroke(); wl(g, 2.6, 'rgba(255,240,220,.95)'); g.stroke();
    g.globalCompositeOperation = 'lighter'; star4(g, 50, 4, 12, 'rgba(255,240,210,.7)'); g.restore(); }
  finish(tl, T);
};
SHOT.c01_s020 = (tl, sh, T) => {   // wide from the upper bowl: the frozen arena, phones up, Kirito small in the light
  if (QA_MODE) return;
  frozenArena(); camTo({ x: 960, y: 540, z: 1.0 + tl * 0.02 }); const crane = lerp(30, -10, eio(tl / 1.4));
  arenaHigh(g, ST0, crane);
  const sc = 64 / SK, Xk = 935, Y = 664 + crane, S = tableau(2, { hair: 1, st: 1.8 });
  const small = (F, dx) => Object.assign({}, F, { x: Xk + (F.x - KX) * sc + dx, y: Y + (F.y - FL) * sc, s: F.s * sc, screen: true });
  const figs = [small(S.Rf, 0), small(S.D, 0), small(S.K, 0)];
  g.setTransform(1, 0, 0, 1, 0, 0); for (const F of figs) { g.beginPath(); g.ellipse(F.x + 4, F.y + 1, 0.18 * F.s, 0.035 * F.s, 0, 0, 7); g.fillStyle = 'rgba(10,5,20,.55)'; g.fill(); }
  drawFigs(g, figs, ST0, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, crane); ringPostsHigh(g);
  // cones from the rig onto the ring
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, w, a] of [[960, 300, 0.1], [700, 150, 0.05], [1220, 150, 0.05]]) { g.fillStyle = grad(g, 0, 0, 0, 700 + crane, [[0, `rgba(255,236,200,${a})`], [1, 'rgba(255,236,200,0)']]); g.beginPath(); g.moveTo(x - 20, -20); g.lineTo(x + 20, -20); g.lineTo(x + w, 720 + crane); g.lineTo(x - w, 720 + crane); g.closePath(); g.fill(); }
  g.restore();
  // centre-hung screen, near the lens (out of focus) + a truss
  g.save(); g.setTransform(1.5, 0, 0, 1.5, -540, -75 + crane * 1.3); g.filter = 'blur(3px)'; videoCube(g, ST0); truss(g, -200, 2400, 40, 24); g.restore();
  // fans' heads in the foreground rows, phones up, soft
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = 'blur(7px)'; const r = rng(88);
  for (let i = 0; i < 16; i++) { const x = -40 + i * 130 + r() * 50, y = 1000 + r() * 40 + crane * 1.4; g.beginPath(); g.ellipse(x, y + 120, 90, 120, 0, 0, 7); g.fillStyle = `hsl(${r() * 360},15%,10%)`; g.fill(); g.beginPath(); g.arc(x, y, 52, 0, 7); g.fillStyle = '#0b0910'; g.fill();
    if (r() < 0.5) { const px = x + 40, py = y - 140 - r() * 40; g.save(); g.translate(px, py); g.rotate((r() - 0.5) * 0.4); g.fillStyle = '#111018'; g.beginPath(); g.roundRect(-16, -26, 32, 52, 6); g.fill(); g.fillStyle = 'rgba(150,190,240,.55)'; g.fillRect(-12, -21, 24, 40); g.restore(); } }
  g.restore(); finish(tl, T);
};
SHOT.c01_s021 = (tl, sh, T) => {   // merged s021..s024
  const cuts = [0, 0.55, 1.95, 2.96, 3.82, 4.95], i = cuts.findIndex((c, j) => tl >= c && tl < cuts[j + 1]), lt = tl - cuts[i], u = seg(tl, cuts[i], cuts[i + 1]);
  if (i === 0) {   // a row of frozen screaming mouths at ringside, lit from below by their phones
    if (QA_MODE) return; frozenArena(); camTo({ x: 1150, y: 330, z: 2.6 }); handheld(tl, 4);
    stageBG(g, ST0, { motes: ST0, blur: 4 });
    const fans = [[200, 1060, 11], [560, 1010, 12], [930, 1070, 13], [1290, 1020, 14], [1660, 1060, 15], [2000, 1000, 16]].map(([x, y, sd]) => Object.assign(fanFig(x, y + 0.6 * 900, 900, sd), { screen: true, lk: 0.8,
      after: c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = grad(c, 0, 380, 0, 900, [[0, 'rgba(120,170,255,0)'], [1, 'rgba(150,200,255,.18)']]); c.fillRect(0, 0, W, H); c.restore(); } }));
    const keep = { ...LIT }; Object.assign(LIT, { rays: 0.25 }); drawFigs(g, fans, ST0); Object.assign(LIT, keep);
    finish(tl, T); return;
  }
  if (i === 1) {   // SONAR (film signature, chapter 1 = early: two short, blurry rings): "you hear one breath ... five years in the dark"
    frozenArena(); const S = tableau(2, { hair: 1, st: 1.8 }), ear = figWorld(S.K, add(rigHead(S.K.pose), P(-0.07, 0.01)));
    const dx = figWorld(S.D, add(rigHead(S.D.pose), P(0.1, 0.07)));   // Dex's mouth: the breath
    camTo({ x: 1010 + lt * 10, y: 600, z: 1.5 + lt * 0.04 }); if (reg('s022', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
    if (lt < 0.08) { stageBG(g, ST0, { dim: 0.9 }); drawFigs(g, [S.Rf, S.D, S.K], ST0, { rays: false }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,3,10,${lt / 0.08})`; g.fillRect(0, 0, W, H); finish(tl, T); return; }   // the world goes black
    const lines = [[180, 676], [180, 612], [180, 548]].map(([x, y]) => { const a = W2S(P(x, y)), b = W2S(P(1700, y)); return [a.x, a.y, b.x, b.y]; });
    { const a = W2S(P(0, FL)), b = W2S(P(1900, FL)); lines.push([a.x, a.y, b.x, b.y]); }
    sonarView(g, lt - 0.08, { ear: W2S(ear), grow: 0, figs: [Object.assign({}, S.Rf, { sonCol: 'rgba(186,140,255,.55)' }), S.D, Object.assign({}, S.K, { sonCol: 'rgba(186,140,255,.35)' })],
      threat: { at: W2S(dx), r: 34, label: 'BREATH' }, lines });
    letterbox(); return;
  }
  if (i === 2) {   // the 13-year-old with the wrap over his eyes, a ghost over the 18-year-old face
    frozenArena(); const S = tableau(2, { hair: 1, st: 1.8 }); const hd = figWorld(S.K, rigHead(S.K.pose));
    camTo({ x: hd.x + 30, y: hd.y + 30, z: 3.6 + 0.4 * eio(u) }); if (reg('s023', [['kirito', S.K]])) return;
    stageBG(g, ST0, { dim: 0.85 }); const a = Math.sin(Math.PI * clamp(u * 1.05, 0, 1)) * 0.62;
    const kid = Object.assign({}, S.K, { s: S.K.s * 0.84, x: S.K.x + 8, y: S.K.y - (S.K.s * 0.16) * 0.93 + 4, alpha: a, lk: 0.6,
      after: c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(175,200,255,.5)'; c.fillRect(0, 0, W, H); c.restore(); },
      pose: Object.assign({}, S.K.pose, { blindfold: true, emo: 'closed', plaster: null, headFx: null }) });
    drawFigs(g, [S.K, kid], ST0, { rays: false }); const hc = W2S(hd); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(hc.x, hc.y, 0, hc.x, hc.y, 420); rg.addColorStop(0, `rgba(150,180,255,${0.25 * a})`); rg.addColorStop(1, 'rgba(150,180,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); finish(tl, T); return;
  }
  // rounds 1 and 2: eyes open, jumping from flash to flash; the red glove lands; he goes down
  const r2 = i === 4, tH = r2 ? 0.3 : 0.49, k0 = lt - tH; Object.assign(ARENA, { clock: r2 ? 131 : 104, round: r2 ? 2 : 1, stand: 0.4, phones: 0.5, flashRate: 1, hypeT: 1e9, dof: null });
  const st = 20 + tl * (r2 ? 1 : 1) + (r2 ? 7 : 0);
  const dk = k0 < 0 ? lerp(-0.6, -0.05, EASE.in(clamp((lt - (tH - 0.22)) / 0.2, 0, 1))) : 0.02;
  const dartX = [-0.6, 0.7, 0.2, -0.8, 0.5][Math.floor(lt * 8) % 5], dartY = [-0.3, -0.5, 0.1, -0.4, -0.2][Math.floor(lt * 8) % 5];
  let kq = { ...KQ0, tilt: 0.02 }, kemo = { faceFn: faceDart(dartX, dartY, 'look') }, snap = false;
  if (k0 >= 0) { const h = EASE.out(clamp(k0 / 0.12, 0, 1)); kq = mixQ(kq, { ...KQ0, hx: -0.05, lean: -0.12, tilt: -0.42, dy: 0.02, hFx: 0.08, hFy: -0.58, hBx: 0.14, hBy: -0.6 }, h); kemo = { faceFn: faceHit }; }
  if (r2 && k0 > 0.12) { const f = EASE.in(clamp((k0 - 0.12) / 0.32, 0, 1)); snap = k0 < 0.5;   // folds down onto one knee
    kq = mixQ(kq, { hx: -0.06, hy: -0.2, lean: 0.34, fFx: -0.13, fBx: 0.3, fBy: 0, hFx: 0.12, hFy: -0.22, hBx: 0.2, hBy: -0.26, tilt: 0.45, dy: 0.03, angB: 0.9 }, f); }
  const Kp = toPose(kq, Object.assign({ faceFn: faceRubber, yaw: 0.5, emo: 'look', plaster: 'cheekStars', gloves: 'kirito', noContact: true, armFOver: true, armBOver: true }, kemo));
  const K = Object.assign(FIG_K(), { pose: Kp }), D = Object.assign(FIG_D(), { pose: dexPose(dk, { dex: {} }) }), Rf = Object.assign(FIG_R(), { pose: refPose(0) });
  camTo({ x: 960, y: 560, z: 1.55 }); handheld(tl, 6, r2 ? 9 : 4);
  const hitK = Math.abs(k0) < 0.07; if (k0 >= 0 && k0 < 0.3) { const a = 22 * Math.exp(-k0 * 9), rr = rng(Math.floor(tl * 30)); CAM.sx += (rr() - 0.5) * 2 * a; CAM.sy += (rr() - 0.5) * 2 * a; }
  if (reg(r2 ? 's024b' : 's024a', [['kirito', K], ['dex', D]], { hit: k0 > -0.1 && k0 < 0.25, snap })) return;
  stageBG(g, st, { motes: st }); drawFigs(g, [Rf, D, K], st);
  const at = W2S(figWorld(D, realHand(D.pose, 'handB')));
  impactFX(g, k0, at, 0.6); spray(g, k0, at, -1, 0.6); if (r2) dustPuff(g, W2S(P(KX - 30, FL)).x, W2S(P(KX, FL)).y, k0 - 0.44, 1.1);
  grade(g, T); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); g.restore();   // earlier rounds: drained
  impactFrame(g, Math.round(k0 * 30), at.x, at.y, tl); flashWhite(g, 0.45 * (1 - seg(lt, 0, 0.1))); letterbox();
};
SHOT.c01_s025 = (tl, sh, T) => {   // knee height: his back to Nana, a dark soft shape behind the ropes of his corner
  frozenArena(); const S = tableau(2, { hair: 1, st: 1.8 });
  camTo({ x: 700 + tl * 8, y: 745, z: 1.5 }); if (reg('s025', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 });
  camSet(g, 0.85); ringPost(g, 170, 790, 330, '#2f5ad8');
  drawFigs(g, [S.Rf, S.D, S.K], ST0);
  const N = nanaFig(0, 0, 1, { back: true, q: { hy: -0.4, tilt: 0.06 } }); Object.assign(N, { x: 250, y: 380 + 0.93 * 1900 * 0.76, s: 1900 * 0.76, screen: true, blur: 12, lk: 0.22 });
  drawFigs(g, [N], ST0, { rays: false }); frontRope(g, 800, 770, 9, '#d8283a', 40); frontRope(g, 560, 530, 9, '#f3f0f7', 36);
  finish(tl, T);
};
SHOT.c01_s026 = (tl, sh, T) => {   // Nana in profile, face soft; the hearing aid and the coin in her fingers sharp
  if (QA_MODE) return; frozenArena(); camTo({ x: 330, y: 470, z: 2.6 }); stageBG(g, ST0, { blur: 5 });
  const Sx = 2500, N = nanaFig(0, 0, 1, { head: { aidLed: 0 } }); Object.assign(N, { x: 820, y: 520 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, blur: 22, lk: 0.32 });
  N.pose.legs = false; const L = drawFigs(g, [N], ST0, { rays: false });
  // the hearing aid again, sharp (same transform as the head)
  const hc = rigHead(N.pose), R = 0.135; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(N.x + hc.x * N.s, N.y + hc.y * N.s); g.scale(N.s, N.s); g.rotate(N.pose.headTilt || 0);
  nanaHead({ only: 'aid', aidLed: 0.6 })(g, R, tl, 0.0105); g.restore();
  nanaHand(g, 1450, 1000, 300, -1.1, { pinch: true, coinAt: true, t: tl });
  finish(tl, T);
};
SHOT.c01_s027 = (tl, sh, T) => {   // hands only: the coin trembles a hair; tilt down to the two coins on the steel step
  if (QA_MODE) return; frozenArena(); const dy = -560 * eio(seg(tl, 0.35, 1.5));
  camTo({ x: 250, y: 900, z: 2.2 }); stageBG(g, ST0, { blur: 8, dim: 0.35 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(0, dy);
  const tr = Math.sin(tl * 37) * 0.012 + Math.sin(tl * 23) * 0.008;
  const na = 0.55 + tr; nanaHand(g, 900, 430, 260, na, { pinch: true, coinAt: true, t: tl, sleeveLen: 4 });
  g.save(); g.globalCompositeOperation = 'lighter'; const cx = 900 + Math.cos(na) * 0.6 * 260 + Math.sin(na) * 0.56 * 260, cy = 430 + Math.sin(na) * 0.6 * 260 - Math.cos(na) * 0.56 * 260;
  star4(g, cx - 10, cy - 12, 30 + 10 * Math.sin(tl * 9), 'rgba(255,250,225,.85)'); g.restore();
  steelSteps(g, 700, 1560, 300, 2, tl);
  g.restore(); finish(tl, T);
};
SHOT.c01_s028 = (tl, sh, T) => {   // "I hear you, Nana." Low angle on his lips behind the mouthguard; only the lips move
  if (QA_MODE) return; frozenArena(); camTo({ x: 1000, y: 230, z: 2.2 }); stageBG(g, ST0, { blur: 10 }); bokeh(g, 28, 22, 0.8);
  const op = (LIPS.c01_s028?.kirito || [])[Math.round(tl * 30)] || 0, Sx = 2500;
  const q = toPose({ hx: 0, hy: -0.4, lean: 0.05, fFx: -0.17, fBx: 0.17, hFx: 0.14, hFy: -0.62, hBx: 0.22, hBy: -0.64, tilt: -0.12 }, { faceFn: mouthguardFace(op), emo: 'closedGrim', plaster: 'cheekStars', gloves: 'kirito', legs: false, noContact: true, armFOver: true, armBOver: true });
  const hc = rigHead(q); const F = { x: 900 - hc.x * Sx, y: 560 - (hc.y + 0.06) * Sx, s: Sx, mir: false, screen: true, pose: q };
  drawFigs(g, [F], ST0, { rays: false }); finish(tl, T);
};
SHOT.c01_s029 = (tl, sh, T) => {   // behind her ear: the whisper ring fades out before it reaches her
  if (QA_MODE) return; frozenArena(); camTo({ x: 820, y: 560, z: 2.4 }); stageBG(g, ST0, { blur: 6 });
  const Sx = 2900, N = nanaFig(0, 0, 1, { back: true, head: { aidLed: 0.4 + 0.4 * Math.sin(tl * 6) } }); Object.assign(N, { x: 520, y: 470 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, lk: 0.6 });
  N.pose.legs = false; drawFigs(g, [N], ST0, { rays: false });
  const hc = rigHead(N.pose), ax = N.x + (hc.x + 0.135 * 0.9) * N.s, ay = N.y + (hc.y - 0.135 * 0.12) * N.s;
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 2; k++) { const v = seg(tl, 0.15 + k * 0.35, 1.2 + k * 0.35); if (v <= 0 || v >= 1) continue; const R = lerp(1100, 330, v), a = 0.7 * (1 - v) ** 1.6 * Math.min(1, v * 6);
    g.beginPath(); g.arc(ax + 1400, ay, R + 1100 - 1400 + 300, Math.PI * 0.86, Math.PI * 1.14); wl(g, 5, `rgba(230,236,255,${a})`); g.stroke(); }
  g.restore(); finish(tl, T);
};
SHOT.c01_s030 = (tl, sh, T) => {   // crane up from canvas height; a ghost wrap draws across his shut eyes; the title
  frozenArena(); const u = eio(tl / 3.16), wipe = ss(seg(tl, 0.35, 1.0)), hairs = kiritoHairs(1, 1.8);
  const S = tableau(2, { hair: 1, st: 1.8, kir: { headFx: (ctx, R, t, o) => { hairs(ctx, R); if (wipe <= 0) return; ctx.save(); ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.rect(-R * 1.3, -R * 2, R * 2.6 * wipe, R * 4); ctx.clip(); blindfold(ctx, R, t, o, 0.2); ctx.restore(); } } });
  const uc = eio(clamp(tl / 1.2, 0, 1)); camTo({ x: lerp(930, 975, uc), y: lerp(780, 450, uc), z: lerp(1.4, 1.02, uc) }); if (reg('s030', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.08 }); drawFigs(g, [S.Rf, S.D, S.K], ST0);
  finish(tl, T); titleCard(g, ['WHAT IF YOU BOXED', 'BLINDFOLDED FOR 5 YEARS?'], seg(tl, 0.9, 2.2) * 1.0 + (tl > 0.9 ? 0.01 : 0), 270); letterbox();
};
SHOT.c01_s031 = (tl, sh, T) => {   // snap back to real speed for 0.3 s, a camera flash to white, then black (the punch never lands on screen)
  if (tl > 0.4) { if (!QA_MODE) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); flashWhite(g, 1 - seg(tl, 0.3, 0.42)); } return; }
  frozenArena(); ARENA.flashRate = 1; const k = 1.55 + 0.45 * clamp(tl / 0.3, 0, 1), st = ST0 + tl;
  const S = tableau(Math.min(k, 1.995), { hair: 1, st: 1.8 + tl * 3 }); const zz = lerp(1.05, 1.7, EASE.out(clamp(tl / 0.2, 0, 1)));
  camTo({ x: 950, y: 560, z: zz }); if (reg('s031', [['kirito', S.K], ['dex', S.D]], { noClash: true })) return;
  stageBG(g, st, { motes: st }); drawFigs(g, [S.Rf, S.D, S.K], st);
  speedLines(g, 960, 540, 0.35 * (1 - clamp(tl / 0.25, 0, 1)), 13, tl, 420);
  finish(tl, T); flashWhite(g, seg(tl, 0.27, 0.31));
};
SHOT.c01_s032 = (tl, sh, T) => {   // out of black: Dex alone under the top light, white powder drifting; his face becomes the 13-year-old's
  frozenArena(); const S = tableau(0, {}); const hd = figWorld(S.D, rigHead(S.D.pose));
  camTo({ x: hd.x - 60, y: hd.y + 120, z: 2.3 + 0.35 * eio(tl / 1.76) }); if (reg('s032', [['dex', S.D]])) return;
  stageBG(g, ST0, { motes: ST0 + tl * 0.2, dim: 0.55 });
  const a = ss(seg(tl, 1.3, 1.35)), bloom = Math.exp(-(((tl - 1.32) / 0.12) ** 2));   // match-dissolve hidden inside a bloom of the top light
  const kid = Object.assign({}, S.D, { s: S.D.s * 0.8, y: S.D.y, x: S.D.x - 10, alpha: a, pal: Object.assign({}, DEX_PAL, { hood: '#3a2a30', hoodRib: '#8e1022' }),
    pose: Object.assign({}, S.D.pose, { emo: 'smug', acc: null, gloves: null, headFx: dexNose(0) }) });
  const adult = Object.assign({}, S.D, { alpha: 1 - a });
  drawFigs(g, [adult, kid], ST0);
  // lime dust drifting in the beam
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const r = rng(71);
  for (let i = 0; i < 120; i++) { const x = (r() * 2200 + tl * (30 + r() * 60)) % 2200 - 140, y = (r() * 1100 + tl * (14 + r() * 20)) % 1100, s = 1 + r() * 4; g.beginPath(); g.arc(x, y, s, 0, 7); g.fillStyle = `rgba(255,255,250,${0.15 + r() * 0.35})`; g.fill(); }
  g.restore(); finish(tl, T);
  if (bloom > 0.01) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const c = W2S(hd), rg = g.createRadialGradient(c.x, c.y - 200, 0, c.x, c.y - 200, 900); rg.addColorStop(0, `rgba(255,250,235,${0.95 * bloom})`); rg.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); }
  fadeBlack(g, 1 - seg(tl, 0, 0.4));
};

// ---------------------------------------------------------------- dispatcher + QA hook
function shotAt(t) { const f = Math.round(t * 30); for (const s of SHOTS) { const a = Math.round(s.T0 * 30); if (f >= a && f < a + s.n) return [s, (f - a) / 30]; } const s = SHOTS.at(-1); return [s, (s.n - 1) / 30]; }
function chapterFrame(t) {
  const [s, tl] = shotAt(t); CAST.tally = false; LIT.on = true;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const fn = SHOT[s.id]; if (fn) fn(tl, s, t); else { g.fillStyle = '#300'; g.fillRect(0, 0, W, H); }
}
function QA_FIGS(t) { QA_MODE = true; QA_REG = []; try { const [s, tl] = shotAt(t); const fn = SHOT[s.id]; if (fn) fn(tl, s, t); } finally { QA_MODE = false; } return QA_REG.map(r => Object.assign(r, { shot: r.shot })); }
