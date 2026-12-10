// =================== c10 shots: cut to film/blindfold_boxing/shots/c10.yml, timed to lines/timing.json ===================
// SHOT[id](tl, sh, T), tl = local seconds. Merged rows cut inside at the narration's sentence starts. SFX: ONE line, valid JSON.
const SFX = {"c10_s001": [[0, "street_hum", 0], [0, "room_tone", -4], [0.15, "cloth", 0], [0.25, "cloth_slide", 0], [0.45, "grab", 0], [0.7, "cloth", -2], [1.25, "swish", -6], [1.4, "grab", -2], [1.55, "knot_tighten", -4], [1.7, "cloth", -4]], "c10_s002": [[0, "clock_tick", 0], [0.05, "cloth", -4], [0.25, "swish", -8], [0.3, "pen_scratch", -4], [0.5, "step", -6], [0.6, "paper_rustle", -6]], "c10_s003": [[0, "room_tone", -4], [0.05, "knot_loosen", 0], [0.1, "cloth", -2], [0.4, "cloth_slide", -2], [0.6, "rustle", -4], [1.15, "grab", -2], [1.25, "cloth_winding", 0], [1.75, "cloth_winding", -2], [2.45, "knot_tighten", 0], [2.5, "cloth", 0], [2.95, "cardigan_rustle", -6], [2.95, "cloth", -2]], "c10_s005": [[0, "heart_monitor", 0], [0.3, "cloth", -8], [1.0, "quiet_corridor", 0], [1.2, "cloth", -4], [1.5, "pat", -8]], "c10_s006": [[0, "clock_tick_fast", 0], [0, "heart_monitor", -4], [0.05, "whoosh_slow", -12]], "c10_s007": [[0, "room_tone", -6], [0.1, "pen_scratch", -4], [0.5, "pen_scratch", -6], [0.9, "pen_scratch", -6], [1.46, "rope_tap_rhythm", 0], [1.46, "radio_crowd_low", -6], [1.5, "hop", -8], [1.95, "hop", -8], [2.4, "hop", -8], [2.62, "bag_whoosh", -4], [2.65, "leather", -4], [2.95, "chain_rattle", 0], [2.95, "slip", -10], [3.05, "swish_big", -4], [3.4, "bag_thud", -10], [4.34, "room_tone", -6], [4.6, "cloth", -6], [4.9, "pop_in", -14], [4.95, "coin_drop_distant", -8], [5.55, "coin_on_wood", 0], [5.85, "coin_roll", 0]], "c10_s011": [[0, "coin_roll", 0], [0.35, "swish", -8], [0.62, "shoe_on_coin", 0], [0.62, "step", 0], [1.25, "cloth", -4], [1.45, "pat", 0], [1.45, "pat", 0], [1.75, "pat", 0], [1.75, "pat", 0]], "c10_s012": [[0, "clock_tick", -4], [0.2, "bandage_unwind", 0], [0.2, "cloth", -6], [1.2, "bandage_unwind", 0], [1.2, "cloth", -6], [2.2, "bandage_unwind", 0], [2.2, "cloth", -6], [3.1, "rustle", -4], [3.35, "high_ringing_tone", 4]], "c10_s014a": [[0, "high_ringing_tone", 0], [0, "clock_tick_loud", 6]], "c10_s014b": [[0, "clock_tick_loud", 6], [0.05, "swish", -10], [0.35, "swish", -10]], "c10_s014c": [[0, "clock_tick_loud", 6]], "c10_s014d": [[0, "clock_tick_loud", 6], [0.05, "soft_whoosh", -10]], "c10_s014e": [[0, "clock_tick_loud", 6], [0.2, "breath_in", -8]], "c10_s015": [[0, "clock_tick_loud", 0]], "c10_s016": [[0, "clock_tick", -4], [0.15, "swish", -8], [0.3, "cloth", -6]], "c10_s017": [[0, "clock_tick", -6]], "c10_s018": [[0, "clock_tick", -6], [0.1, "swish", -8], [0.15, "pen_scratch", 0], [0.42, "stamp_thud", 4], [0.95, "cloth", -4], [1.1, "paper_rustle", -4], [1.1, "swish", -8]], "c10_s019": [[0, "clock_tick", -6], [0, "corridor_hum", 0], [0.3, "cloth", -10], [2.8, "cloth_slide", -12], [3.0, "cloth", -6], [5.6, "cloth", -8]], "c10_s022": [[0, "hearing_aid_whistle_faint", 0], [0, "corridor_hum", -4], [0.1, "cloth", -8]], "c10_s023": [[0, "crowd_rumble_far", -4], [0.05, "cloth", 0], [0.2, "leather", -8], [0.3, "footstep", -10], [0.35, "step", -4], [0.6, "leather", -8]]};

// ---------------------------------------------------------------- the gym at night: Kirito on the apron, Nana behind
const GK = () => gymFig(1330, -235, false);   // Kirito sitting on the apron's front edge (feet on the floor in front of it)
function gymNight(tl, T, o = {}) { useLit('gym_night'); gymBG(g, T, Object.assign({ time: 'night', ropesFG: true }, o)); }
SHOT.c10_s001 = (tl, sh, T) => {   // he lifts the wrap off and holds it back over his shoulder; her hands take it
  // keys: 0 wrap on; 0.15-0.55 near hand pulls it down off the eyes; 0.7-1.25 raises it back over his shoulder; 1.3-1.7 her hands come down and take it
  const pull = ss(seg(tl, 0.3, 0.6)), up = eio(seg(tl, 0.65, 1.2)), take = eio(seg(tl, 1.2, 1.6)), away = ss(seg(tl, 1.6, 2.0));
  const q = { ...KSIT, hx: 0.0, lean: 0.08 - 0.05 * up, tilt: 0.05 * pull - 0.06 * up };
  // near hand at the knot over the eye line -> pulls the wrap down off the eyes to the chest -> lifts it up and back, above and behind the head
  // far hand (shoulder in front) pulls the wrap down off the eyes to the chest; the near hand takes it there and lifts it up and back, clear of the head
  const hb = up > 0 ? lerpP(P(0.1, -0.5), P(0.24, -0.31), up) : lerpP(P(0.16, -0.86), P(0.1, -0.5), pull);
  const meet = ss(seg(tl, 0.45, 0.62)), hBack = P(-0.25, -0.86), hDown = P(0.16, -0.33);
  const hf = away > 0 ? lerpP(hBack, hDown, away) : up > 0 ? lerpP(P(0.05, -0.5), hBack, up) : lerpP(hDown, P(0.05, -0.5), meet);
  q.hFx = hf.x; q.hFy = hf.y; q.hBx = hb.x; q.hBy = hb.y;
  const K = Object.assign({ ...GK(), noBalance: true }, { pose: kir(q, { yaw: 0.05, emo: 'closed', blindfold: pull < 0.08, armFOver: (up < 0.55 && away === 0) || away > 0.3, armBOver: true }) });
  // Nana close behind him on the canvas, reaching up for it (she is small); she lowers it to her chest once she has it
  const NP = gymFig(1205, -40, true), N = nanaFig(NP.x, NP.y, 380 * NP.s / 400, { q: { hx: 0, hy: -0.43, lean: 0.14 + 0.06 * take, fFx: -0.05, fBx: 0.06, hFx: lerp(0.16, 0.26, take) - 0.1 * away, hFy: lerp(-0.5, -0.86, take) + 0.3 * away, hBx: lerp(0.2, 0.3, take) - 0.1 * away, hBy: lerp(-0.48, -0.84, take) + 0.3 * away, tilt: 0.12 - 0.12 * take } });
  N.par = NP.par; camTo({ x: K.x - 140 + tl * 4, y: K.y - 0.62 * K.s, z: 1.2 + tl * 0.015 });
  if (reg('s001', [['kirito', K]], { noBalance: true })) return;
  gymNight(tl, T); N.blur = 5; N.lk = 0.5; drawFigs(g, [N], T, { rays: false });
  gymInRingSide(g, 'front', gymInBuild('night'));
  drawFigs(g, [K], T);
  // the wrap: off his eyes in his hand -> held up behind his head -> her hands close on it -> she has it
  if (pull >= 0.08) { const hW = figWorld(K, realHand(K.pose, tl < 0.6 ? 'handB' : 'handF')), nh = figWorld(N, realHand(N.pose, 'handF')), nh2 = figWorld(N, realHand(N.pose, 'handB')); camSet(g, 1);
    const a = away > 0 ? nh : hW, b = away > 0 ? nh2 : take > 0.6 ? nh : add(hW, P(-20, 110 - 50 * up));
    camSet(g, K.par); wrapStrip(g, [a, add(lerpP(a, b, 0.5), P(8, 26)), b], 16, T);
    if (take > 0.6 && away === 0) { pulseRing(g, W2S(hW).x, W2S(hW).y, tl - 1.45, 6, 60, '255,240,220', 1, 0.4); } }
  gymAir(g, T, { time: 'night', ropesFG: false }); vignette(0.45); finish(tl, T);
};
SHOT.c10_s002 = (tl, sh, T) => {   // that afternoon: the doctor circles tomorrow on the wall calendar; Kirito (wrap on) tilts toward the voice
  useLit('office'); camTo({ x: 1080 + tl * 10, y: 560, z: 1.22 + tl * 0.05 });
  const K = { x: 700, y: 930, s: 420, noBalance: true, pose: kir({ ...KSIT, tilt: 0.06 + 0.06 * ss(seg(tl, 0.2, 0.7)), hFx: 0.18, hFy: -0.3, hBx: 0.24, hBy: -0.32 }, { yaw: 0.5, blindfold: true, emo: 'closed' }) };
  // the date on the wall (parallax 0.7 layer) in world px of the figure layer, and the pen tip tracing the circle
  const cs = worldToScreen(1438 + 4 * 22, 390 + 2 * 30 - 4, 0.7), cz = CAM.z, cw = P(CAM.x + (cs.x - 960) / cz, CAM.y + (cs.y - 540) / cz);
  const cu = ss(seg(tl, 0.35, 0.95)), ang = cu * 6.6, pen = add(cw, P(Math.cos(ang) * 14 * 1.1, Math.sin(ang) * 12 * 1.1));
  const DS = 400, DY = 830, dx = cw.x - 0.2 * DS;
  const D = docFig(dx, DY, DS, { hBx: (pen.x - dx) / DS - 0.03, hBy: (pen.y + 22 - DY) / DS, hFx: 0.04, hFy: -0.42, tilt: -0.08 }, { yaw: -0.25, faceFn: talkFace(Math.max(0, Math.sin(tl * 17)) * 0.7 * (tl < 0.4 ? 1 : 0), 'calmLook') });
  if (reg('s002', [['kirito', K], ['doctor', D]], { noBalance: true, noClash: true })) return;
  officeRoom(g, T, { wall: 'chart', calCircle: cu });
  camSet(g, 1); chairUnder(K, 1.3, false);
  drawFigs(g, [K, D], T, { rays: false });
  camSet(g, 1); const hb = figWorld(D, realHand(D.pose, 'handB')); wl(g, 7, '#1a1a22'); line2(g, hb.x, hb.y, pen.x, pen.y); wl(g, 3, '#c4202e'); line2(g, lerp(hb.x, pen.x, 0.6), lerp(hb.y, pen.y, 0.6), pen.x, pen.y);
  finish(tl, T);
};
SHOT.c10_s003 = (tl, sh, T) => {   // merged: ECU the wrap slides off shut, scarred lids | insert: her hands wind it twice round her wrist, knot, cuff down
  const [i, lt, u] = cuts(tl, [0, 1.1]);
  if (i === 0) { if (QA_MODE) return; useLit('gym_night'); camTo({ x: 1140, y: 380, z: 2.6 }); gymBG(g, T, { time: 'night' }); blurCopy(16); gymAir(g, T, { time: 'night' });
    const sl = ss(seg(lt, 0.1, 0.8)), loose = ss(seg(lt, 0, 0.2));
    const F = bigKir(930, 520, 300, { ...KSTAND, tilt: -0.05 + 0.03 * sl }, { yaw: 0.0, emo: 'closed', headFx: (ctx, R, t, o) => { lidScars(ctx, R); ctx.save(); ctx.globalAlpha = 1 - ss(seg(sl, 0.55, 0.95)); ctx.translate(-sl * R * 0.15, sl * R * 0.9 + loose * R * 0.02); ctx.rotate(sl * 0.25); blindfold(ctx, R, t * 0.3, o, 0.15 + loose * 0.3); ctx.restore(); } });
    drawFigs(g, [F], T, { rays: false });
    topShade(0.7, 300); vignette(0.6); finish(tl, T); return; }
  // her hands: left wrist horizontal, the right hand winds the strip over it twice, pulls the knot, tugs the cuff
  if (QA_MODE) return; useLit('gym_night'); camTo({ x: 1100, y: 640, z: 2.2 }); gymBG(g, T, { time: 'night' }); blurCopy(22); vignette(0.5);
  const wx = 900, wy = 600, S = 300, ang = -0.08, wind = seg(lt, 0.05, 1.3), knot = ss(seg(lt, 1.3, 1.7)), cuff = ss(seg(lt, 1.85, 2.3));
  const L2W = (u, v) => P(wx + (u * Math.cos(ang) - v * Math.sin(ang)) * S, wy + (u * Math.sin(ang) + v * Math.cos(ang)) * S);
  g.setTransform(1, 0, 0, 1, 0, 0);
  nanaHand(g, wx, wy, S, ang, { t: T, wrap: false, sleeveLen: 3 });
  // broad black turns of the strip round the wrist (2.5 turns), each a band with a lit top edge and a fold line
  const turns = Math.min(2.5, wind * 2.8);
  g.save(); g.translate(wx, wy); g.rotate(ang); g.scale(S, S);
  for (let k = 0; k < Math.ceil(turns); k++) { const part = Math.min(1, turns - k), x0 = -0.44 + k * 0.07; g.save(); g.beginPath(); g.rect(-2, -0.4, 4, 0.8 * part); g.clip();
    g.beginPath(); g.moveTo(x0 - 0.07, -0.36); g.quadraticCurveTo(x0, -0.39, x0 + 0.08, -0.35); g.lineTo(x0 + 0.1, 0.35); g.quadraticCurveTo(x0 + 0.02, 0.39, x0 - 0.05, 0.36); g.closePath();
    g.fillStyle = grad(g, 0, -0.36, 0, 0.36, [[0, '#2a2632'], [0.5, '#1a1720'], [1, '#0c0a10']]); g.fill(); wl(g, 0.02, '#050407'); g.stroke();
    wl(g, 0.01, 'rgba(255,170,120,.35)'); line2(g, x0 - 0.05, -0.34, x0 + 0.06, -0.33); wl(g, 0.008, 'rgba(140,120,160,.45)'); line2(g, x0 + 0.01, -0.3, x0 + 0.04, 0.3); g.restore(); }
  g.restore();
  // the free end runs from the top of the wrist to her right hand, which circles the wrist while winding, then pulls the knot
  const a = turns * Math.PI * 2, rh = knot > 0 || turns >= 2.5 ? lerpP(L2W(-0.2, 0.9), L2W(0.2, 1.1), knot) : L2W(-0.3 + Math.cos(a) * 0.12, 0.3 + Math.sin(a) * 0.55);
  const top = L2W(-0.36 + Math.floor(turns) * 0.07, Math.sin(a) * 0.33);
  wrapStrip(g, [top, lerpP(top, rh, 0.5), rh], 46, T);
  nanaHand(g, rh.x + 110, rh.y + 150, 260, -2.2 + knot * 0.2, { pinch: true, wrap: false, t: T, sleeveLen: 3 });
  // the cardigan cuff is pulled forward over the wrap: the ribbed sleeve end slides from the wrist bone over the turns
  if (cuff > 0) { const ce = lerp(-0.5, -0.14, cuff); g.save(); g.translate(wx, wy); g.rotate(ang); g.scale(S, S);
    g.beginPath(); g.moveTo(-1.2, -0.38); g.quadraticCurveTo(ce - 0.2, -0.36, ce, -0.34); g.quadraticCurveTo(ce + 0.05, 0, ce, 0.34); g.quadraticCurveTo(ce - 0.2, 0.37, -1.2, 0.4); g.closePath();
    g.fillStyle = grad(g, 0, -0.4, 0, 0.4, [[0, '#4bb3ac'], [0.45, '#2f8a86'], [1, '#1c5856']]); g.fill(); wl(g, 0.05, C.line); g.stroke();
    g.save(); g.clip(); g.fillStyle = grad(g, 0, -0.4, 0, 0.4, [[0, '#3c9f99'], [1, '#1d5a58']]); g.fillRect(ce - 0.3, -0.5, 0.32, 1); wl(g, 0.02, 'rgba(6,36,36,.6)'); for (let k = 0; k < 7; k++) { const yy = -0.3 + k * 0.1; line2(g, ce - 0.29, yy, ce - 0.02, yy * 0.95); }
    wl(g, 0.03, 'rgba(8,40,40,.4)'); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(ce - 0.45 - k * 0.12, -0.36); g.quadraticCurveTo(ce - 0.4 - k * 0.12, 0, ce - 0.47 - k * 0.12, 0.36); g.stroke(); } g.restore();
    g.restore(); }
  topShade(0.6, 300); finish(tl, T);
};
SHOT.c10_s005 = (tl, sh, T) => {   // crane down from the theatre lamp onto his bandaged face | match-cut, same framing: recovery, Nana's hand holds his
  if (QA_MODE) return; const [i, lt] = cuts(tl, [0, 1.05]);
  const face = (bgFn, lit) => { const F = bigKir(900, 520, 170, { ...KSTAND, tilt: 0.04, hFx: -0.02, hFy: -0.42, hBx: 0.04, hBy: -0.42 }, { yaw: 0.0, emo: 'closed', headFx: bandageFx(1), noHood: true, armFOver: false, armBOver: false });
    F.relight = true; return F; };
  if (i === 0) { useLit('theatre'); const cr = eio(seg(lt, 0, 1.05)); camTo({});
    theatreBG(g, T, { clock: 30 }); blurCopy(14);
    // the table: green drapes, the pillow under his head
    g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(0, (1 - cr) * -900);
    g.fillStyle = grad(g, 0, 380, 0, 1080, [[0, '#2f7a6a'], [1, '#1c5048']]); g.beginPath(); g.moveTo(-50, 700); g.quadraticCurveTo(900, 620, 2000, 680); g.lineTo(2000, 1100); g.lineTo(-50, 1100); g.fill();
    g.beginPath(); g.ellipse(900, 520, 420, 230, 0, 0, 7); g.fillStyle = '#e8f0ee'; g.fill(); wl(g, 4, 'rgba(80,110,100,.6)'); g.stroke();
    const F = face(); F.y += 0; drawFigs(g, [F], T, { rays: false });
    g.fillStyle = grad(g, 0, 600, 0, 1080, [[0, '#3a8a7a'], [1, '#1c5048']]); g.beginPath(); g.moveTo(-50, 720); g.quadraticCurveTo(900, 650, 2000, 700); g.lineTo(2000, 1100); g.lineTo(-50, 1100); g.closePath(); g.fill(); wl(g, 3, 'rgba(10,40,30,.6)'); g.stroke(); for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(100 + k * 240, 720); g.quadraticCurveTo(140 + k * 240, 900, 90 + k * 250, 1080); g.stroke(); }
    g.restore();
    theatreLamp(g, 960, -40 - cr * 900 + 380, 1.1, 1);
    g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const rr = g.createRadialGradient(820, 560, 50, 820, 560, 700); rr.addColorStop(0, 'rgba(220,255,235,.25)'); rr.addColorStop(1, 'rgba(220,255,235,0)'); g.fillStyle = rr; g.fillRect(0, 0, W, H); g.restore();
    finish(tl, T); return; }
  useLit('office'); camTo({}); recoveryBG(g, T); blurCopy(10);
  g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.ellipse(900, 520, 430, 240, 0, 0, 7); g.fillStyle = '#f4f6f8'; g.fill(); wl(g, 4, 'rgba(120,130,140,.5)'); g.stroke();
  drawFigs(g, [face()], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = grad(g, 0, 620, 0, 1080, [[0, '#dfe8ee'], [1, '#b0c0cc']]); g.beginPath(); g.moveTo(-50, 720); g.quadraticCurveTo(900, 650, 2000, 700); g.lineTo(2000, 1100); g.lineTo(-50, 1100); g.closePath(); g.fill(); wl(g, 5, 'rgba(90,110,130,.5)'); g.stroke();
  g.fillStyle = '#fbfcfd'; g.beginPath(); g.moveTo(-50, 720); g.quadraticCurveTo(900, 650, 2000, 700); g.lineTo(2000, 760); g.quadraticCurveTo(900, 712, -50, 782); g.fill();
  wl(g, 3, 'rgba(90,110,130,.35)'); for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(150 + k * 260, 760); g.quadraticCurveTo(190 + k * 260, 900, 150 + k * 270, 1080); g.stroke(); }
  // his hand on the blanket (gown sleeve), hers over it with the wrap on the wrist
  const br = Math.sin(lt * 2) * 3;
  nanaHand(g, 1350, 820 + br, 230, Math.PI - 0.15, { wrap: false, sleeve: GOWN_SL, t: T, sleeveLen: 3 });
  nanaHand(g, 1560, 760 + br, 230, Math.PI + 0.35, { t: T, sleeveLen: 3 });
  vignette(0.35); finish(tl, T);
};
SHOT.c10_s006 = (tl, sh, T) => {   // the theatre clock sweeps two hours; the surgeon's gloved hands ghost below
  if (QA_MODE) return; useLit('theatre'); const m = 30 + 120 * EASE.io(seg(tl, 0.05, 1.4));
  camTo({ x: 960, y: 0, z: 2.4 }); theatreBG(g, T, { clock: m }); blurCopy(2);
  g.setTransform(1, 0, 0, 1, 0, 0); camSet(g, 0.7); g.save(); g.translate(960, 80); g.beginPath(); g.arc(0, 0, 70, 0, 7); g.restore();
  camTo({}); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let k = 0; k < 7; k++) { const tt = tl * 9 + k * 0.9, a = 0.12 + (k === 6 ? 0.55 : 0), x = 760 + Math.sin(tt) * 160, y = 930 + Math.cos(tt * 1.3) * 40;
    tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); nanaHand(tg, x, y, 220, -0.6 + Math.sin(tt) * 0.3, { wrap: false, sleeve: SCRUB_SL, t: T, pinch: true }); nanaHand(tg, x + 520, y + 20, 220, Math.PI + 0.6 - Math.cos(tt) * 0.3, { wrap: false, sleeve: SCRUB_SL, t: T });
    tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = 'rgba(110,180,230,.55)'; tg.fillRect(0, 0, W, H); tg.globalCompositeOperation = 'source-over';
    g.save(); g.globalAlpha = a; g.filter = k === 6 ? 'blur(2px)' : 'blur(7px)'; g.drawImage(tmpC, 0, 0); g.restore(); }
  g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(120,200,230,.0)'; g.restore();
  finish(tl, T);
};
// ---------------------------------------------------------------- three weeks in bandages
SHOT.c10_s007 = (tl, sh, T) => {   // merged: calendar 21 days | skipping in bandages, two old men behind | the bag slip | her hand drops the coin
  const [i, lt, u] = cuts(tl, [0, 1.46, 2.62, 4.34]);
  if (i === 0) { if (QA_MODE) return; const day = Math.floor(lerp(6, 21.99, seg(tl, 0, 1.3))), fl = (lt * 16) % 1;
    useLit('gym_day'); camTo({ x: 1080, y: 330, z: 3.0 }); gymBG(g, T, { time: 'day', cal: 0 }); blurCopy(10);
    g.setTransform(1, 0, 0, 1, 0, 0); nanaPhoto(g, 330, 560, 2.3, 1); g.save(); g.filter = 'blur(5px)'; g.restore();
    paperCalendar(g, 1060, 560, 4.6, day, Math.min(1, fl * 1.5));
    // timelapse: daylight and night flicker across the wall as days pass
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(60,70,110,${0.45 * Math.max(0, Math.sin(lt * 50))})`; g.fillRect(0, 0, W, H); g.restore();
    blurRegion(0, 0, 640, 1080, 6); finish(tl, T); return; }
  if (i === 1) {   // knee height, rope rhythm; bandages instead of the wrap; two old men skip slowly behind
    const KP = gymFig(600, 200, false), P1 = gymFig(150, 470, false), P2 = gymFig(960, 450, false); useLit('gym_day'); camTo({ x: KP.x - 20, y: KP.y - 260, z: 1.25 });
    const ph = (lt * 2.2) % 1, kq = skipQ(ph);
    const K = Object.assign(KP, { pose: kir(kq, { yaw: 0.15, emo: 'closedGrim', headFx: bandageFx(1), armFOver: false, armBOver: true }) });
    const o1 = (lt * 1.2 + 0.3) % 1, o2 = (lt * 1.1 + 0.7) % 1;
    const O1 = Object.assign(townFig('old2', P1.x, P1.y, P1.s, skipQ(o1), { emo: 'look', yaw: 0.1, armBOver: true }), { par: P1.par });
    const O2 = Object.assign(townFig('old4', P2.x, P2.y, P2.s, skipQ(o2), { emo: 'look', yaw: 0.1, armBOver: true, mir: true }), { par: P2.par });
    if (reg('s007b', [['kirito', K], ['old1', O1], ['old2', O2]], { noBalance: true, snap: true })) return;
    gymBG(g, T, { time: 'day' });
    drawFigs(g, [O1, O2], T, { rays: false }); camSet(g, O1.par); skipRope(g, O1, o1, '#2050c4'); camSet(g, O2.par); skipRope(g, O2, o2, '#e0a020'); blurCopy(2);
    camSet(g, K.par); skipRope(g, K, ph, '#c42020'); drawFigs(g, [K], T); if (Math.sin(ph * Math.PI * 2) < 0) { camSet(g, K.par); skipRope(g, K, ph, '#c42020'); }
    if (ph < 0.08) dustPuff(g, W2S(P(K.x, K.y), K.par).x, W2S(P(K.x, K.y), K.par).y, ph * 3, 0.5);
    gymAir(g, T, { time: 'day' }); finish(tl, T); return; }
  if (i === 2) {   // the bag swings at his head; he slips it, the bag brushes past the bandage
    const KP = gymFig(0, 0, false); useLit('gym_day'); camTo({ x: 130, y: 560, z: 1.75 });
    const sw = lt < 0.45 ? lerp(0.5, -0.16, EASE.in(lt / 0.45)) : lerp(-0.16, 0.25, EASE.out(seg(lt, 0.45, 1.2)));   // bag angle (in from the right)
    const slip = clamp((lt - 0.3) / 0.067, 0, 1) * (1 - ss(seg(lt, 1.0, 1.5)));
    const q = { hx: 0.0 - slip * 0.03, hy: -0.39 + slip * 0.1, lean: 0.1 - slip * 0.22, fFx: -0.12, fBx: 0.16, hFx: 0.15, hFy: -0.64 + slip * 0.06, hBx: 0.22, hBy: -0.66 + slip * 0.06, tilt: -0.06 + slip * 0.22, dy: 0 };
    const K = Object.assign(KP, { pose: kir(q, { yaw: 0.45, emo: 'closedGrim', headFx: bandageFx(1), gloves: 'kirito' }) });
    if (reg('s007c', [['kirito', K]], { snap: lt > 0.29 && lt < 0.4 })) return;
    gymBG(g, T, { time: 'day', noBag: true }); drawFigs(g, [K], T);
    gymInBag(g, T, { mood: 'day', bagA: sw });
    if (lt > 0.35 && lt < 0.9) swoosh(g, arcPts(q2 => W2S(P(250 + Math.sin(lerp(0.45, -0.2, q2)) * 377, 210 + Math.cos(lerp(0.45, -0.2, q2)) * 377)), 0, 1), lt - 0.35, '255,255,255', 0.5);
    gymAir(g, T, { time: 'day' }); finish(tl, T); return; }
  // her hand only, wrap on the wrist; fingers open, the coin falls; tilt down: it hits the planks and rolls away
  if (QA_MODE) return; useLit('gym_evening'); const op = lt > 0.6, drop = Math.max(0, lt - 0.62), tilt = eio(seg(lt, 0.8, 1.5));
  camTo({ x: 600, y: 600 + tilt * 400, z: 2.4 }); gymBG(g, T, { time: 'evening', noRing: true }); blurCopy(14);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(0, -tilt * 900);
  nanaHand(g, 980, 420, 280, 1.25 + (op ? 0.15 : 0), { pinch: !op, coinAt: !op, t: T, sleeveLen: 3 });
  g.restore();
  if (op) { const fy = 420 + 0.05 * 280 + 0.5 * 2600 * drop * drop - tilt * 900, land = 1000, t2 = Math.max(0, drop - Math.sqrt((land + tilt * 900 - 434) / 1300));
    if (tilt > 0.05) {   // the planks come up into frame (sharp, warm), the coin bounces and rolls toward the lens
      g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalAlpha = ss(seg(tilt, 0.05, 0.5)); const VP = P(960, -300);
      g.fillStyle = grad(g, 0, 300, 0, H, [[0, '#4a3222'], [1, '#7a5638']]); g.fillRect(0, 300, W, H);
      const r = rng(3); for (let k = -14; k <= 14; k++) { const xb = 960 + k * 230; wl(g, 3, 'rgba(25,14,8,.75)'); line2(g, VP.x + (xb - VP.x) * 0.45, 300, xb, H);
        for (let j = 0; j < 5; j++) { const u = r(); wl(g, 1.5, `rgba(${r() < 0.5 ? '255,220,170' : '30,15,5'},.15)`); const x0 = lerp(VP.x + (xb - VP.x) * 0.45, xb, u) + 40 + r() * 120; line2(g, x0, lerp(300, H, u), x0 + 30, lerp(300, H, u) + 80); } }
      g.fillStyle = grad(g, 0, 300, 0, 520, [[0, 'rgba(20,10,6,.9)'], [1, 'rgba(20,10,6,0)']]); g.fillRect(0, 300, W, 220); g.restore(); }
    const onFloor = t2 > 0, bounce = Math.abs(Math.sin(t2 * 10)) * 90 * Math.exp(-t2 * 5), roll = EASE.out(seg(t2, 0.15, 2.2));
    const x = onFloor ? lerp(1060, 820, roll) + Math.sin(roll * 3) * 60 : 1040 + 70 * drop, y = onFloor ? lerp(land, 900, roll) - bounce : fy, r = onFloor ? lerp(40, 70, roll) : 34;
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (onFloor) { g.beginPath(); g.ellipse(x + 6, y + r * 0.35, r * 1.05, r * 0.3, 0, 0, 7); g.fillStyle = 'rgba(10,5,2,.45)'; g.fill(); }
    coin(g, x, y, r, onFloor ? (roll > 0.02 ? 0.95 - 0.1 * Math.sin(t2 * 6) : 0.35) : Math.abs(Math.cos(drop * 14)) * 0.9 + 0.1, 0.8, onFloor ? -roll * 9 : drop * 6); }
  vignette(0.4); finish(tl, T, { warm: 0.15 });
};
const p2 = x => x;
// screen-space soft focus for a rectangle (keeps the calendar sharp)
SHOT.c10_s011 = (tl, sh, T) => {   // floor level: his shoe traps the rolling coin | cut-in: he taps twice on her open palm
  if (QA_MODE) return; const [i, lt] = cuts(tl, [0, 1.2]);
  if (i === 0) { useLit('gym_evening'); camTo({ x: 960, y: 900, z: 1.0 });
    gymBG(g, T, { time: 'evening', noRing: true }); blurCopy(12);
    // a giant shoe (Kirito's near foot) comes down onto the coin at 0.62
    const cx = lerp(-80, 1230, EASE.out(seg(lt, 0, 0.62))), cy = 930, rolled = Math.min(lt, 0.62) * 9;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = grad(g, 0, 780, 0, 1080, [[0, 'rgba(90,60,40,0)'], [1, 'rgba(110,75,50,.9)']]); g.fillRect(0, 780, W, 300);
    wl(g, 3, 'rgba(30,18,10,.6)'); for (let k = -10; k < 14; k++) line2(g, 960 + k * 60, 800, 960 + k * 260, 1080);
    coin(g, cx, cy, 46, lt < 0.66 ? 0.95 : 0.3, 0.8, rolled);
    const down = EASE.in(seg(lt, 0.35, 0.62)), Sx = 2600, sole = lerp(560, 946, down);
    const F = { x: 1060, y: sole, s: Sx, screen: true, pose: toPose({ hx: -0.06, hy: -0.4, lean: 0.03, fFx: -0.02, fBx: 0.32, fBy: -0.1, hFx: 0.0, hFy: -0.4, hBx: 0.1, hBy: -0.4 }, { faceFn: faceRubber, noContact: true }) };
    drawFigs(g, [F], T, { rays: false }); if (lt > 0.62) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.beginPath(); g.rect(1205, 0, 400, H); g.clip(); coin(g, cx, cy, 46, 0.3, 0.9, rolled); g.restore(); }
    if (lt > 0.62 && lt < 0.8) { dustPuff(g, 1150, 950, (lt - 0.62) * 3, 1.2); }
    vignette(0.4); finish(tl, T, { warm: 0.15 }); return; }
  useLit('gym_evening'); camTo({ x: 900, y: 600, z: 2.6 }); gymBG(g, T, { time: 'evening', noRing: true }); blurCopy(18);
  g.setTransform(1, 0, 0, 1, 0, 0);
  nanaHand(g, 760, 660, 300, -0.1, { t: T, sleeveLen: 3 });   // her open palm, wrap on the wrist
  const tap = Math.max(Math.exp(-(((lt - 0.25) / 0.05) ** 2)), Math.exp(-(((lt - 0.55) / 0.05) ** 2)));
  const ka = 2.1, tip = P(800, 640), kx = tip.x - Math.cos(ka) * 0.82 * 280, ky = tip.y - Math.sin(ka) * 0.82 * 280 - (1 - tap) * 70;
  nanaHand(g, kx, ky, 280, ka, { wrap: false, sleeve: GOWN_SL.map((c, k) => KIR_SL[k]), t: T, pinch: true, sleeveLen: 3 });
  for (const tt of [0.25, 0.55]) pulseRing(g, tip.x, tip.y, lt - tt, 10, 140, '255,240,220', 1, 0.5);
  vignette(0.35); finish(tl, T, { warm: 0.15 });
};
// ---------------------------------------------------------------- fight morning: the doctor's office
const OK = { x: 800, y: 940, s: 430 };   // Kirito in the exam chair (chart-wall view)
SHOT.c10_s012 = (tl, sh, T) => {   // low angle, push in: three turns of bandage come off; on the last his eyes open; the frame burns white
  useLit('office'); const k = 1 - seg(tl, 0.2, 3.1), op = tl > 3.25;
  camTo({ x: 820, y: 520, z: 2.1 + tl * 0.08 });
  const K = { ...OK, noBalance: true, pose: kir({ ...KSIT, tilt: -0.04 }, { yaw: 0.05, emo: op ? 'dazzle2' : 'closed', headFx: bandageFx(k) }) };
  if (reg('s012', [['kirito', K]], { noBalance: true })) return;
  officeRoom(g, T, { wall: 'chart' }); camSet(g, 1); chairUnder(K, 1.3, false); drawFigs(g, [K], T, { rays: false });
  // the doctor's hand circles the head with the loose end
  const hd = W2S(headOf(K)), a = tl * 5.2, hand = P(hd.x + 380 + Math.cos(a) * 120, hd.y + Math.sin(a) * 140 - 40);
  if (k > 0) crepeStrip(g, P(hd.x + 90, hd.y - 10), hand, 60, 26, T);
  g.setTransform(1, 0, 0, 1, 0, 0); nanaHand(g, hand.x + 150, hand.y + 40, 240, Math.PI + 0.3, { pinch: true, wrap: false, sleeve: ['#ffffff', '#e8eaf0', '#aeb3c0', '#f4f5f8', '#c9ccd6', 'rgba(120,128,150,.25)', 'rgba(255,255,255,.3)', 'rgba(110,118,140,.5)'], t: T, sleeveLen: 3 });
  finish(tl, T);
  if (op) { const b = seg(tl, 3.25, 4.0); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(hd.x, hd.y, 0, hd.x, hd.y, 300 + b * 1600); rg.addColorStop(0, `rgba(255,255,255,${0.9})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); flashWhite(g, EASE.in(b)); letterbox(); }
};
// POV through new eyes: white, then the window, the hand, the plant (green), the extinguisher (red)
function povFrame(T, o) { useLit('office'); camTo(o.cam); officeRoom(g, T, { wall: 'chart', sat: o.sat, blur: o.blur });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(960, 540, 200, 960, 540, 1300); rg.addColorStop(0, `rgba(255,255,255,${o.halo * 0.5})`); rg.addColorStop(1, `rgba(255,255,255,${o.halo})`); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); }
SHOT.c10_s014a = (tl, sh, T) => { if (QA_MODE) return; const u = seg(tl, 0, 0.84);
  povFrame(T, { cam: { x: -250, y: 300, z: 1.5 }, sat: { '*': 0 }, blur: 30 - u * 14, halo: 0.2 }); flashWhite(g, 1 - u * 0.55); finish(tl, T); };
SHOT.c10_s014b = (tl, sh, T) => { if (QA_MODE) return; const u = seg(tl, 0, 0.66);
  povFrame(T, { cam: { x: 300, y: 400, z: 1.3 }, sat: { '*': 0 }, blur: 16 - u * 8, halo: 0.25 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.filter = `blur(${lerp(14, 1, u)}px)`; nanaHand(g, 1100 + Math.sin(tl * 9) * 160, 640, 520, -1.45 + Math.sin(tl * 9) * 0.15, { wrap: false, sleeve: ['#ffffff', '#e8eaf0', '#aeb3c0', '#f4f5f8', '#c9ccd6', 'rgba(120,128,150,.25)', 'rgba(255,255,255,.3)', 'rgba(110,118,140,.5)'], t: T, sleeveLen: 2.5 }); g.restore();
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); g.restore(); flashWhite(g, 0.25 * (1 - u)); finish(tl, T); };
SHOT.c10_s014c = (tl, sh, T) => { if (QA_MODE) return; const u = seg(tl, 0, 0.6);
  povFrame(T, { cam: { x: lerp(-380, -200, eio(u)), y: 420, z: 1.9 }, sat: { '*': 0, plant: ss(seg(tl, 0.12, 0.42)) }, blur: 3, halo: 0.15 }); finish(tl, T); };
SHOT.c10_s014d = (tl, sh, T) => { if (QA_MODE) return; const u = seg(tl, 0, 0.6), zz = EASE.out(seg(tl, 0, 0.12));
  povFrame(T, { cam: { x: lerp(560, 640, u), y: 470, z: lerp(1.9, 2.5, zz) }, sat: { '*': 0, plant: 1, ext: tl > 0.1 ? 1 : 0 }, blur: 2, halo: 0.12 });
  if (tl > 0.1 && tl < 0.2) { g.setTransform(1, 0, 0, 1, 0, 0); speedLines(g, 960, 540, 0.3, 5, tl, 380); } finish(tl, T); };
SHOT.c10_s014e = (tl, sh, T) => {   // low, facing him: blinking hard, tears; Nana soft in the bright doorway behind; he does not turn
  useLit('office'); camTo({ x: 930, y: 720, z: 1.9 });
  const bl = (tl > 0.12 && tl < 0.22) || (tl > 0.42 && tl < 0.52);
  const K = { x: 900, y: 1010, s: 440, noBalance: true, pose: kir({ ...KSIT, tilt: 0.03, hFx: 0.18, hFy: -0.32 }, { yaw: -0.05, emo: bl ? 'blinkHard' : 'wetOpen' }) };
  if (reg('s014e', [['kirito', K]], { noBalance: true })) return;
  officeRoom(g, T, { wall: 'door', blur: 12 });
  const N = nanaFig(1010, 760, 300, { q: { hy: -0.43, fFx: -0.04, fBx: 0.05, hFx: 0.14, hFy: -0.5, hBx: 0.18, hBy: -0.5 } }); N.blur = 10; N.lk = 0.2; camSet(g, 1); drawFigs(g, [N], T, { rays: false });
  camSet(g, 1); chairUnder(K, 1.3, true); drawFigs(g, [K], T, { rays: false });
  tearDrops(K, tl); finish(tl, T);
};
function QA_FIGS(t) { QA_MODE = true; QA_REG = []; try { const [s, tl] = shotAt(t); const fn = SHOT[s.id]; if (fn) fn(tl, s, t); } finally { QA_MODE = false; } return QA_REG.map(r => Object.assign(r, { shot: r.shot })); }
