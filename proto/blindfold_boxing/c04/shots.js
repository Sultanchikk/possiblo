// =================== c04 shots: cut to film/blindfold_boxing/shots/c04.yml, timed to lines/timing.json ===================
// Night gym (one bulb + cold street light), Kirito 13 with gauze over his eyes; Nana teaches him to listen; the wrap goes on.
// Sound per shot (local time, cue, dB) for proto/lib/mix.py: keep SFX on ONE line, valid JSON.
const RADIO_AT = () => gymInP(G4.RADIO.x, G4.RADIO.y - 34, G4.RADIO.z);
const SFX = {"c04_s001": [[0, "radio_commentator", 4], [0, "room_tone", 0], [0.9, "radio_bell", -14], [0.4, "cloth", -10]], "c04_s002": [[0, "radio_commentator", -3], [0.25, "knob_click", 0], [0.6, "knob_click", 0], [0.95, "knob_click", 2], [0.3, "radio_crowd_swell", -6], [0.2, "cloth", -10], [1.9, "cloth", -12]], "c04_s004": [[0, "radio_commentator", -2], [0, "footsteps_shuffle", -10], [1.7, "hard_cut_silence"], [1.72, "radio_commentator", -6], [2.0, "cloth", -6]], "c04_s005": [[0, "radio_crowd_roar", 0], [0, "crowd_roar", -18], [0.1, "radio_bell", -10]], "c04_s006": [[0, "radio_crowd_roar", -6], [0.1, "clock_tick", 4], [0.2, "cloth", -6]], "c04_s007": [[0, "radio_low", -6], [0, "room_tone", 0], [0.05, "cloth", -10]], "c04_s008": [[0, "radio_low", -6], [0, "room_tone", 0]], "c04_s009": [[0, "radio_low", -6], [1.3, "knuckles_creak", 4], [1.2, "leather", -6], [1.25, "cloth", -8]], "c04_s010": [[0, "crowd_distant", -8], [0, "room_tone", 0]], "c04_s011": [[0, "room_tone", 0], [0.15, "cloth_unroll", 0], [1.45, "cloth_rustle", -2], [2.2, "knot_tighten", 4], [0.1, "cloth", -4], [1.5, "swish", -10], [2.2, "zip", -10]], "c04_s012": [[0, "room_tone", 0], [0.2, "knuckle_tap_click", -8], [1.2, "knuckle_tap_click", -8], [0.25, "pat", -4], [1.25, "pat", -4]], "c04_s013": [[0, "radio_low", -8], [1.1, "finger_tap_click", -6], [0.6, "swish", -14], [1.1, "pat", -4]], "c04_s014": [[0, "room_tone", 0], [0.3, "knot_creak", -6], [1.1, "soft_whoosh", -14], [3.0, "pop_in", -10], [3.05, "cloth", -8]], "c04_s016": [[0.3, "chalk_scratch", 0], [1.6, "chalk_scratch", -2], [3.0, "chalk_scratch", -2], [4.6, "chalk_scratch", 0], [6.9, "chalk_scratch", -2], [7.6, "soft_chime", -4]], "c04_s018": [[0.2, "chalk_circle", 2], [0.9, "chalk_scratch", 0]], "c04_s019": [[0, "room_tone", 0], [0.05, "radio_bell", -4], [0.4, "cloth", -6], [0.5, "step", -8]]};

const NIGHT_K = 'rgba(16,10,30,', NIGHT_N = 'rgba(10,16,40,';
const tint = (F, col, a) => Object.assign(F, { after: c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = col + a + ')'; c.fillRect(0, 0, W, H); c.restore(); } });
// a screen-space figure whose head centre sits at (sx, sy) at scale S
function atHead(pose, sx, sy, S, o = {}) { const hc = rigHead(pose), mir = !!o.mir; return Object.assign({ x: sx - (mir ? -hc.x : hc.x) * S, y: sy - hc.y * S, s: S, mir, screen: true, pose }, o); }
const kHead = F => figWorld(F, rigHead(F.pose));
// Kirito's bandaged-boy faces per beat
const kirFace = (emo, v = 0, f = 0) => ({ faceFn: faceBand(emo, v, f) });

// ---------------------------------------------------------------- the shots
SHOT.c04_s001 = (tl, sh, T) => {   // wide: the empty gym at night, the two of them on the apron, the radio blaring in the window
  gymMood('night'); gymLight(); camTo({ x: 1140 + tl * 6, y: 560, z: 1.12 + tl * 0.006 });
  const K = kirSit({ q: { tilt: -0.16 }, p: Object.assign({ yaw: 0.25, pitch: -0.25 }, kirFace('bandGrim')) }), N = nanaSit({ q: { tilt: 0.1 } });
  if (reg('s001', [['kirito', K], ['nana', N]])) return;
  gymBG(g, T, { radio: { shake: 0.3 } }); tint(K, NIGHT_K, 0.12); tint(N, NIGHT_N, 0.14); N.blur = 0.8;
  drawFigs(g, [K, N], T);
  finish(tl, T);
};
SHOT.c04_s002 = (tl, sh, T) => {   // merged s002 (her hand turns the knob, three clicks) + s003 (Nana in the foreground, forty years of corners)
  gymMood('night'); gymLight(); const [i, lt, u] = cutIdx(tl, [0, 1.88]);
  if (i === 0) {
    if (QA_MODE) return;
    const clicks = [0.25, 0.6, 0.95], nc = clicks.filter(c => lt >= c).length, vol = 0.55 + 0.15 * nc - (nc < 3 ? 0 : 0) ;
    camOn(add(RADIO_AT(), P(8, 4)), 0.55, 9.0 + lt * 0.25, 960, 560);
    const S = gymBG(g, T, { radioSharp: true, radio: { vol: Math.min(1, vol), shake: 0.15 * nc, glint: nc >= 3 ? '255,200,160' : null }, dof: 14 });
    // her hand from the right: thumb and index pinch the knob and turn it a notch per click (a small wrist roll, then a hold)
    const rot = nc * 0.35 + 0.35 * EASE.out(clamp((lt - (clicks[nc] ?? 9) + 0.08) / 0.08, 0, 1)) * 0;
    const ks = S.knob, kk = S.k;
    hand(g, ks.x + 26 * kk, ks.y + 9 * kk, 42 * kk, Math.PI + 0.55 + rot * 0.25, { pose: 'pinch', sleeveLen: 6 });
    for (let k = 0; k < nc; k++) pulseRing(g, S.radio.x, S.radio.y, lt - clicks[k], 20, 260 + k * 180, '230,235,255', 2, 0.8);
    finish(tl, T); return;
  }
  // s003: Nana in profile, soft, filling the right of the frame; old ring corners drift through her silhouette; Kirito sharp beyond
  const K = kirSit({ q: { tilt: -0.14 }, p: Object.assign({ yaw: 0.25, pitch: -0.2 }, kirFace('bandFlat')) }); camHead(K, lerp(2.0, 2.15, eio(u)), lerp(820, 800, u), 420);
  if (reg('s003', [['kirito', K]])) return;
  gymBG(g, T, { dof: 6 }); tint(K, NIGHT_K, 0.1); drawFigs(g, [K], T);
  const N = nanaF(0, 0, 1, { mir: true, q: NSIT, emo: 'nanaShut', yaw: 0.1 }); const Sx = 1650;
  Object.assign(N, atHead(N.pose, 1500, 520, Sx * 0.76, { mir: true }), { blur: 9, lk: 0.5 });
  const ghost = ss(seg(lt, 0.1, 0.6)) * (1 - ss(seg(lt, 2.2, 2.68)));
  N.after = c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(8,6,16,.35)'; c.fillRect(0, 0, W, H);
    // forty years of corners inside her silhouette: post + ropes, a stool, a bucket, a towel; each fades in and out on its own beat
    const items = [[0.0, (x) => { gymPost(x, 1350, 900, 420, '#b8303a', 30); for (let k = 0; k < 3; k++) gymRope(x, 1350, 700 - k * 100, 1950, 720 - k * 110, GY_ROPES[k], 12, 6); }],
      [0.6, (x) => { x.fillStyle = '#3a3430'; x.beginPath(); x.ellipse(1600, 760, 70, 18, 0, 0, 7); x.fill(); wl(x, 9, '#3a3430'); line2(x, 1550, 768, 1535, 900); line2(x, 1650, 768, 1665, 900); }],
      [1.1, (x) => { x.beginPath(); x.moveTo(1440, 820); x.lineTo(1540, 820); x.lineTo(1528, 930); x.lineTo(1452, 930); x.closePath(); x.fillStyle = '#2a5ab8'; x.fill(); }],
      [1.6, (x) => { x.fillStyle = '#e8e2d8'; x.beginPath(); x.moveTo(1380, 460); x.quadraticCurveTo(1480, 430, 1560, 470); x.lineTo(1550, 640); x.quadraticCurveTo(1470, 600, 1390, 650); x.closePath(); x.fill(); }]];
    c.globalCompositeOperation = 'source-atop'; c.beginPath(); c.rect(0, 690, W, H); c.clip();
    for (const [t0, fn] of items) { const a = Math.sin(Math.PI * clamp((lt - t0) / 1.1, 0, 1)) * 0.4 * ghost; if (a <= 0.01) continue; c.save(); c.globalAlpha = a; c.filter = 'blur(3px)'; fn(c); c.restore(); }
    c.restore(); };
  drawFigs(g, [N], T, { rays: false }); finish(tl, T);
};
SHOT.c04_s004 = (tl, sh, T) => {   // two-shot at apron height, backlit by the window: "Blue is winning. His feet got quiet."
  gymMood('night'); gymLight();
  const v = lipAt('c04_s004', 'nana', tl), f = Math.round(tl * 30), turn = ss(seg(tl, 1.95, 2.6));
  const K = kirSit({ q: { tilt: lerp(-0.14, 0.03, turn), lean: lerp(0.14, 0.2, turn) }, p: Object.assign({ yaw: lerp(0.25, 0.45, turn), pitch: lerp(-0.2, 0, turn) }, kirFace(turn > 0.3 ? 'bandRaiseC' : 'bandFlat')) });
  const N = nanaSit({ faceFn: faceTalk(tl > 3.4 ? 'nanaShutSmile' : 'nanaShut', v, f), q: { tilt: 0.1 + v * 0.02 } });
  { const a = headOf(K), b = headOf(N); camOn(lerpP(a, b, 0.5), K.par, 1.55 + tl * 0.01, 960, 470); }
  if (reg('s004', [['kirito', K], ['nana', N]])) return;
  gymBG(g, T); tint(K, NIGHT_K, 0.12); tint(N, NIGHT_N, 0.16); N.blur = 3;
  drawFigs(g, [K, N], T); finish(tl, T);
};
SHOT.c04_s005 = (tl, sh, T) => {   // ECU on the radio, snap zoom: "and he's down" — the grille buzzes, rings burst from the speaker
  if (QA_MODE) return; gymMood('night'); gymLight();
  const sn = EASE.out(clamp(tl / 0.13, 0, 1)); camOn(add(RADIO_AT(), P(-8, -4)), 0.55, lerp(5.5, 11, sn) + tl * 0.3, 960, 540); handheld(tl, 3, 7);
  const S = gymBG(g, T, { radioSharp: true, radio: { vol: 1, shake: 0.9, glint: '255,230,200' }, dof: 16 });
  if (tl < 0.13) speedLines(g, 960, 540, 0.5 * (1 - tl / 0.13), 9, tl, 300);
  for (let k = 0; k < 4; k++) pulseRing(g, S.radio.x, S.radio.y, tl - 0.1 - k * 0.28, 40, 900, '255,240,225', 2, 0.9);
  finish(tl, T);
};
SHOT.c04_s006 = (tl, sh, T) => {   // "The commentator says it eleven seconds later": his bandaged head turns slowly from the radio to Nana; +11 SECONDS
  gymMood('night'); gymLight(); const turn = eio(seg(tl, 0.15, 1.3));
  const K = kirSit({ q: { tilt: lerp(-0.3, 0.1, turn), lean: lerp(0.1, 0.18, turn) }, p: Object.assign({ yaw: lerp(0.15, 0.55, turn), pitch: lerp(-0.4, 0.05, turn) }, kirFace('bandRaise')) });
  camHead(K, 1.9 + tl * 0.02, 700, 480);
  const N = nanaSit({});
  if (reg('s006', [['kirito', K], ['nana', N]])) return;
  gymBG(g, T); tint(K, NIGHT_K, 0.1); tint(N, NIGHT_N, 0.2); N.blur = 4;
  drawFigs(g, [K, N], T); finish(tl, T);
  const n = 1 + Math.floor(10 * clamp(seg(tl, 0.12, 1.15), 0, 1)); popText(g, `+${n} SECOND${n > 1 ? 'S' : ''}`, 1290, 330, seg(tl, 0.08, 0.4) + 0.01, 92, n >= 11 ? '#ffd27a' : '#ffffff');
};
// low angle, close: the bulb behind his head, screen-space figure over a blurred upward view of the gym
function lowAngleBG(tl, T, dof = 10) { camTo({ x: 1650, y: 500, z: 1.25, rot: -0.03 }); return gymBG(g, T, { dof, gin: { low: true } }); }
SHOT.c04_s007 = (tl, sh, T) => {   // "Teach me." Camera below his knees, looking up
  const v = lipAt('c04_s007', 'kirito', tl), f = Math.round(tl * 30);
  const q = Object.assign({}, KSIT, { tilt: -0.05, lean: 0.16 }), pose = kidPose(q, Object.assign({ yaw: 0.15, pitch: -0.15, faceFn: faceBand('bandGrim', v, f, true) }));
  const K = atHead(pose, 900, 640 - tl * 4, 1100);
  if (reg('s007', [['kirito', K]])) return;
  lowAngleBG(tl, T); tint(K, NIGHT_K, 0.06); drawFigs(g, [K], T, { rays: false }); finish(tl, T);
};
SHOT.c04_s008 = (tl, sh, T) => {   // "You'll hate it." Over his shoulder: Nana in profile, soft
  gymMood('night'); gymLight(); const v = lipAt('c04_s008', 'nana', tl), f = Math.round(tl * 30);
  const N = nanaSit({ faceFn: faceTalk('nanaLook', v * 0.35, f), q: { tilt: 0.06 }, yaw: 0.2 });
  camHead(N, 3.0 + tl * 0.02, 1040, 520);
  if (reg('s008', [['nana', N]])) return;
  gymBG(g, T); tint(N, NIGHT_N, 0.26); N.blur = 7;
  const pk = kidPose(Object.assign({}, KSIT, { tilt: 0.04 }), Object.assign({ yaw: -1.45 }, kirFace('bandGrim')));
  const K = atHead(pk, 430, 560, 1700, { blur: 2.5, lk: 0.6 }); tint(K, NIGHT_K, 0.35);
  drawFigs(g, [N], T); drawFigs(g, [K], T, { rays: false }); finish(tl, T);
};
// an open hand that closes into a fist (rig handFx): fingers out of the fist ellipse, shrinking as it closes
function openHandFx(open) { return (ctx, fc, fu, o, back) => { if (open <= 0.02) return; const a = Math.atan2(fu.y, fu.x); ctx.save(); ctx.translate(fc.x, fc.y); ctx.rotate(a);
  for (let i = 0; i < 4; i++) { const yy = -0.016 + i * 0.011, L = 0.04 * open; ctx.beginPath(); ctx.roundRect(0.012, yy - 0.005, 0.012 + L, 0.01, 0.005); ctx.fillStyle = back ? '#1f1c25' : '#25222c'; ctx.fill(); ctx.lineWidth = o * 0.8; ctx.strokeStyle = C.line; ctx.stroke(); }
  ctx.restore(); }; }
SHOT.c04_s009 = (tl, sh, T) => {   // "I already hate everything." Low angle, push in; his hands close into fists on his knees
  const v = lipAt('c04_s009', 'kirito', tl), f = Math.round(tl * 30), cl = ss(seg(tl, 1.2, 1.5)), open = 1 - cl, ang = tl > 1.9;
  const q = Object.assign({}, KSIT, { tilt: -0.04 + cl * 0.04, lean: 0.17 + cl * 0.03, hFy: -0.06 + cl * 0.01, hBy: -0.055 + cl * 0.01 });
  const pose = kidPose(q, { yaw: 0.2, pitch: -0.12, handFx: openHandFx(open), faceFn: faceBand(ang ? 'bandRage' : 'bandGrim', ang ? 0 : v, f, true) });
  const z = 1 + 0.08 * eio(tl / 2.43); const K = atHead(pose, 930, 360 + 20 * z, 880 * z);
  if (reg('s009', [['kirito', K]])) return;
  lowAngleBG(tl, T, 11); tint(K, NIGHT_K, 0.06); drawFigs(g, [K], T, { rays: false }); finish(tl, T);
};
SHOT.c04_s010 = (tl, sh, T) => {   // hold: from behind Nana, she looks at him a long time; he faces a little the wrong way
  gymMood('night'); gymLight();
  const K = kirSit({ q: { tilt: 0.06, lean: 0.17 }, p: Object.assign({ yaw: 0.6, pitch: 0.05 }, kirFace('bandGrim')) });
  camHead(K, 1.8 + tl * 0.015, 700, 440);
  if (reg('s010', [['kirito', K]])) return;
  gymBG(g, T); tint(K, NIGHT_K, 0.1); drawFigs(g, [K], T);
  const nq = Object.assign({}, NSIT, { tilt: 0.0 }); const N = nanaF(0, 0, 1, { back: true, mir: true, q: nq }); N.pose.legs = false;
  Object.assign(N, atHead(N.pose, 1560, 470, 2300 * 0.76, { mir: true }), { blur: 10, lk: 0.4 }); tint(N, NIGHT_N, 0.4);
  drawFigs(g, [N], T, { rays: false }); finish(tl, T);
};
SHOT.c04_s011 = (tl, sh, T) => {   // her hands: the black wrap unrolls (1.4 s), then goes over the gauze and the knot is pulled hard
  gymMood('night'); gymLight(); const [i, lt] = cutIdx(tl, [0, 1.4]);
  if (i === 0) {
    if (QA_MODE) return; camTo({ x: 880, y: 360, z: 1.9 }); gymBG(g, T, { dof: 16 });
    const un = EASE.out(seg(lt, 0.1, 1.2)), sw = Math.sin(lt * 5) * 14 * (1 - un * 0.5);
    const A = P(560, 420 + Math.sin(lt * 2) * 6), roll = P(lerp(700, 1280, un), 440 + 20 * un), tail = P(roll.x - 120 + sw * 2, roll.y + 200 + 160 * (1 - un * 0.6));
    g.setTransform(1, 0, 0, 1, 0, 0);
    clothStrip(g, A, roll, 40 + 30 * un, 86, lt); clothStrip(g, roll, tail, 60 + sw, 80, lt + 1);
    hand(g, A.x - 40, A.y + 30, 320, -0.35, { pose: 'pinch', rim: 'rgba(255,200,150,.6)' });
    wrapRoll(g, roll.x, roll.y, lerp(70, 36, un), lt * 8);
    hand(g, roll.x + 90, roll.y + 50, 320, Math.PI + 0.35, { pose: 'pinch' });
    finish(tl, T); return;
  }
  // beat 2: close on his head in profile; the band crosses the gauze from the back, then her hands pull the knot behind his head
  const wipe = ss(seg(lt, 0.0, 0.45)), knot = seg(lt, 0.75, 0.85), jerk = Math.exp(-Math.max(0, lt - 0.8) * 14) * (lt > 0.8 ? 1 : 0);
  const pose = kidPose(Object.assign({}, KSIT, { tilt: 0.02 - jerk * 0.08 }), Object.assign({ yaw: 0.25, headFx: bandageFx({ wrap: Math.max(0.001, wipe), flap: 0.2 + knot }) }, kirFace(lt > 0.82 && lt < 1.2 ? 'bandRage' : 'bandGrim')));
  const K = atHead(pose, 1060 - jerk * 16, 560 + jerk * 8, 2600);
  if (reg('s011', [['kirito', K]])) return;
  camTo({ x: 980, y: 400, z: 1.6 }); gymBG(g, T, { dof: 14 }); tint(K, NIGHT_K, 0.08); drawFigs(g, [K], T, { rays: false });
  const R = 0.135 * 2600, hc = P(1060 - jerk * 16, 560 + jerk * 8), kx = hc.x - R * 0.97, ky = hc.y + (EY - 0.001) * 2600;
  const pull = 40 * EASE.out(seg(lt, 0.7, 0.85));
  // tails in her two hands, pulled apart (up-left and down-left) at the knot
  const h1 = P(kx - 220 - pull, ky - 150 - pull * 0.4), h2 = P(kx - 280 - pull, ky - 10 + pull * 0.3);
  g.setTransform(1, 0, 0, 1, 0, 0); clothStrip(g, P(kx, ky - 8), h1, 8, 34, lt); clothStrip(g, P(kx, ky + 8), h2, -8, 34, lt + 2);
  hand(g, h1.x - 60, h1.y - 10, 330, 0.45, { pose: 'fist', rim: 'rgba(255,200,150,.5)', sleeveLen: 4 }); hand(g, h2.x - 60, h2.y + 10, 330, -0.1, { pose: 'fist', sleeveLen: 4 });
  if (lt > 0.8 && lt < 1.0) pulseRing(g, kx, ky, lt - 0.8, 14, 160, '255,230,210', 1, 0.5);
  finish(tl, T);
};
SHOT.c04_s012 = (tl, sh, T) => {   // insert: "Wraps protect what you hit with." — her fingertips tap his knuckles twice
  if (QA_MODE) return; gymMood('night'); gymLight(); camTo({ x: 900, y: 900, z: 2.6 }); gymBG(g, T, { dof: 18 });
  g.setTransform(1, 0, 0, 1, 0, 0);
  // his knee + thigh (dark purple jeans) across the bottom, out of the bulb's pool
  g.save(); g.fillStyle = grad(g, 0, 640, 0, 1080, [[0, '#2e3460'], [1, '#141a34']]); g.beginPath(); g.moveTo(-50, 700); g.quadraticCurveTo(900, 610, 1400, 690); g.quadraticCurveTo(1560, 760, 1500, 1100); g.lineTo(-50, 1100); g.closePath(); g.fill(); wl(g, 10, C.line); g.stroke();
  wl(g, 5, 'rgba(10,6,24,.6)'); for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(900 + k * 120, 660 + k * 20); g.quadraticCurveTo(980 + k * 120, 720, 940 + k * 120, 820); g.stroke(); }
  wl(g, 4, 'rgba(255,200,150,.25)'); g.beginPath(); g.moveTo(-50, 708); g.quadraticCurveTo(900, 618, 1400, 698); g.stroke(); g.restore();
  { g.save(); g.translate(820, 640); g.rotate(-0.12); g.fillStyle = grad(g, 0, -170, 0, 170, [[0, '#6a40c8'], [1, '#3a2280']]); g.beginPath(); g.moveTo(-1200, -150); g.lineTo(-300, -165); g.lineTo(-300, 165); g.lineTo(-1200, 180); g.closePath(); g.fill(); wl(g, 10, C.line); g.stroke();
    wl(g, 5, 'rgba(20,6,50,.5)'); for (const k of [-700, -520]) { g.beginPath(); g.moveTo(k, -150); g.quadraticCurveTo(k + 40, 0, k, 160); g.stroke(); } g.restore(); }   // his sleeved forearm off the frame
  kidFist(g, 820, 640 + (Math.min(...[0.2, 1.2].map(t0 => Math.abs(tl - t0 - 0.06))) < 0.04 ? 5 : 0), 520, -0.12, 0);
  const taps = [0.2, 1.2], tp = taps.reduce((a, t0) => a + Math.max(0, 1 - Math.abs(tl - t0 - 0.06) / 0.08), 0), hit = taps.some(t0 => Math.abs(tl - t0 - 0.06) < 0.04);
  // target: the second knuckle; the hand is placed so its index tip lands there on the tap frames
  const tgt = P(1035, 585 + (hit ? 5 : 0)), ang = Math.PI * 0.86, S = 420, loc = P(0.9, -0.18), off = P(Math.cos(ang) * loc.x - Math.sin(ang) * loc.y, Math.sin(ang) * loc.x + Math.cos(ang) * loc.y);
  const lift = (1 - tp) * 70; const hp = P(tgt.x - off.x * S + lift * 0.5, tgt.y - off.y * S - lift);
  hand(g, hp.x, hp.y, S, ang, { pose: 'point' });
  for (const t0 of taps) if (tl > t0 + 0.06) pulseRing(g, tgt.x, tgt.y, tl - t0 - 0.06, 10, 120, '255,235,210', 1, 0.5);
  finish(tl, T);
};
SHOT.c04_s013 = (tl, sh, T) => {   // knee height, push in: "You hit with your ears now." Only her finger enters and taps his ear. First wrap image: clean.
  const tap = 1.1, k = seg(tl, 0.55, tap), back = seg(tl, tap + 0.1, tap + 0.6), tp = Math.max(0, 1 - Math.abs(tl - tap) / 0.07);
  const pose = kidPose(Object.assign({}, KSIT, { tilt: 0.02 - (tl > tap ? 0.07 * (1 - Math.exp(-(tl - tap) * 12)) : 0) }), Object.assign({ yaw: 0.2, pitch: -0.1, headFx: bandageFx({ wrap: 1, flap: 0.2 }) }, kirFace(tl > tap + 0.05 ? 'bandFlat' : 'bandGrim')));
  const z = 1 + 0.07 * eio(tl / 2.27), K = atHead(pose, 1010, 470, 2000 * z);
  if (reg('s013', [['kirito', K]])) return;
  lowAngleBG(tl, T, 12); tint(K, NIGHT_K, 0.06); drawFigs(g, [K], T, { rays: false });
  const hcS = P(K.x + rigHead(K.pose).x * K.s, K.y + rigHead(K.pose).y * K.s), ang0 = K.pose.headTilt, el = P(-0.075, 0.052), ear = P(hcS.x + (el.x * Math.cos(ang0) - el.y * Math.sin(ang0)) * K.s, hcS.y + (el.x * Math.sin(ang0) + el.y * Math.cos(ang0)) * K.s);
  const reach = EASE.out(k) * (1 - EASE.io(back)), tipTarget = P(ear.x - 10, ear.y);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (reach > 0.01) { const from = P(-260, 860), hp = lerpP(from, P(tipTarget.x - 330, tipTarget.y + 150), reach); hand(g, hp.x - tp * 12, hp.y + tp * 6, 400, -0.42, { pose: 'point', rim: 'rgba(255,200,150,.5)' }); }
  if (tl > tap) { pulseRing(g, ear.x, ear.y, tl - tap, 20, 520, '200,175,255', 3, 0.9); }
  finish(tl, T);
};
SHOT.c04_s014 = (tl, sh, T) => {   // merged s014 (ECU the knot, a ghost of the doctor passes) + s015 (her one raised finger, sharp; Nana soft from behind)
  gymMood('night'); gymLight(); const [i, lt, u] = cutIdx(tl, [0, 2.96]);
  if (i === 0) {
    const pose = kidPose(Object.assign({}, KSIT, { tilt: 0.02 }), Object.assign({ yaw: 0.2, headFx: bandageFx({ wrap: 1, flap: 0.25 }) }, kirFace('bandGrim')));
    const z = 1 + 0.12 * eio(u), K = atHead(pose, 1700, 520, 4200 * z);
    if (reg('s014', [['kirito', K]])) return;
    camTo({ x: 700, y: 420, z: 1.7 }); gymBG(g, T, { dof: 18 });
    // the doctor's ghost from chunk 3 crosses behind, penlight in hand, and is gone
    const gx = lerp(-200, 1300, seg(lt, 0.6, 2.6)), ga = Math.sin(Math.PI * seg(lt, 0.6, 2.6)) * 0.42;
    if (ga > 0.01) { const D = { x: gx, y: 1500, s: 1600, mir: false, screen: true, pal: DOC_PAL, alpha: ga, blur: 6, lk: 0.3,
      pose: toPose({ hx: 0, hy: -0.42, lean: 0.06, fFx: -0.1, fBx: 0.12, hFx: 0.2, hFy: -0.62, hBx: 0.18, hBy: -0.45, tilt: 0.04 }, { faceFn: faceRubber, emo: 'look', yaw: 0.2, noHood: true, noPocket: true, noContact: true, legs: false, armFOver: true }) };
      drawFigs(g, [D], T, { rays: false }); const hpw = P(D.x + 0.2 * D.s + 30, D.y - 0.62 * D.s); g.save(); g.globalAlpha = ga * 2; g.globalCompositeOperation = 'lighter'; star4(g, hpw.x + 40, hpw.y - 20, 50, 'rgba(255,255,240,.9)'); g.restore(); }
    tint(K, NIGHT_K, 0.08); drawFigs(g, [K], T, { rays: false });
    // a bulb glint slides along the knot
        finish(tl, T); return;
  }
  // s015: from behind Nana (soft), her right hand up with one finger raised, sharp; Kirito waits on the apron beyond
  const K = kirSit({ q: { tilt: 0.04 }, p: Object.assign({ yaw: 0.35, headFx: bandageFx({ wrap: 1, flap: 0.2 }) }, kirFace('bandGrim')) });
  camHead(K, 1.9 + lt * 0.02, 760, 440);
  if (reg('s015', [['kirito', K]])) return;
  gymBG(g, T); tint(K, NIGHT_K, 0.1); drawFigs(g, [K], T);
  const nq = Object.assign({}, NSIT, { hBx: 0.12, hBy: -0.62, tilt: 0.0 }); const N = nanaF(0, 0, 1, { back: true, mir: true, q: nq }); N.pose.legs = false; N.pose.armBOver = true;
  Object.assign(N, atHead(N.pose, 1500, 560, 2200 * 0.76, { mir: true }), { blur: 9, lk: 0.4 }); tint(N, NIGHT_N, 0.4);
  drawFigs(g, [N], T, { rays: false });
  const up = EASE.back(seg(lt, 0.05, 0.3)); g.setTransform(1, 0, 0, 1, 0, 0);
  hand(g, 1190, 520 + (1 - up) * 120, 300, -Math.PI / 2 - 0.05, { pose: 'up', rim: 'rgba(255,210,160,.7)' });
  finish(tl, T);
};
SHOT.c04_s016 = (tl, sh, T) => {   // merged s016 (2008: blindfolded volunteers, five tally marks) + s017 (the chalk brain: touch lights the back)
  if (QA_MODE) return; const [i, lt] = cutIdx(tl, [0, 4.52]);
  chalkBoard(g, tl, { z: 1 + tl * 0.004 });
  if (i === 0) {
    chalkWord(g, '2008', 330, 230, 92, seg(lt, 0.15, 0.4));
    for (let k = 0; k < 5; k++) chalkStick(g, 520 + k * 230, 680, 330, seg(lt, 0.3 + k * 0.22, 0.9 + k * 0.22), k + 1, seg(lt, 1.5 + k * 0.12, 1.8 + k * 0.12));
    for (let k = 0; k < 5; k++) { const x = 760 + k * 90, k1 = seg(lt, 2.6 + k * 0.22, 2.8 + k * 0.22); if (k < 4) chalk(g, [P(x, 750), P(x + 6, 880)], k1, 9, 200 + k); else chalk(g, [P(720, 870), P(1100, 760)], k1, 9, 205); }
    chalkWord(g, '5 DAYS BLINDFOLDED', 1460, 230, 64, seg(lt, 3.2, 3.6));
    for (let k = 0; k < 5; k++) if (lt > 2.6 + k * 0.22) chalkWord(g, `day ${k + 1}`, 770 + k * 90, 985, 26, seg(lt, 2.7 + k * 0.22, 2.9 + k * 0.22) * 0.7);
  } else {
    const br = chalkBrain(g, 1000, 450, 310, { draw: seg(lt, 0.05, 1.6), eye: seg(lt, 1.0, 1.5), eyeX: seg(lt, 1.6, 1.9), touch: seg(lt, 2.0, 3.2), glow: ss(seg(lt, 3.0, 3.6)) * (0.85 + 0.15 * Math.sin(lt * 8)), vc: seg(lt, 1.2, 1.8) });
    chalkWord(g, 'SEEING', br.vc.x + 260, br.vc.y - 160, 48, seg(lt, 1.7, 2.0)); chalk(g, [P(br.vc.x + 170, br.vc.y - 150), P(br.vc.x + 60, br.vc.y - 40)], seg(lt, 1.8, 2.1), 5, 301, 1, true);
    chalkWord(g, 'TOUCH', 620, 900, 48, seg(lt, 2.0, 2.3));
    chalkWord(g, 'day 5', 300, 240, 64, seg(lt, 0.2, 0.5));
  }
  finish(tl, T, 0.1);
};
SHOT.c04_s018 = (tl, sh, T) => {   // "Five days changed their brains." The five tallies circled hard; pull out
  if (QA_MODE) return; const z = lerp(1.35, 1.0, EASE.out(seg(tl, 0, 1.2)));
  chalkBoard(g, tl, { z, dx: (960 - 915) * (z - 1), dy: (540 - 815) * (z - 1) });
  g.setTransform(z, 0, 0, z, 915 * (1 - z), 815 * (1 - z));
  for (let k = 0; k < 4; k++) chalk(g, [P(760 + k * 90, 750), P(766 + k * 90, 880)], 1, 9, 200 + k); chalk(g, [P(720, 870), P(1100, 760)], 1, 9, 205);
  for (let k = 0; k < 5; k++) chalkStick(g, 520 + k * 230, 680, 330, 1, k + 1, 1);
  g.save(); for (let k = 0; k < 5; k++) chalkWord(g, `day ${k + 1}`, 915 + (770 + k * 90 - 915) * z, 815 + (985 - 815) * z, 26 * z, 0.7); g.restore(); g.setTransform(z, 0, 0, z, 915 * (1 - z), 815 * (1 - z));
  for (let lap = 0; lap < 2; lap++) chalk(g, chalkArc(915, 815, 270, -2.6 + lap * 0.25, -2.6 + Math.PI * 2 + lap * 0.25, 40).map(p => P(p.x, 815 + (p.y - 815) * 0.42)), seg(tl, 0.2 + lap * 0.25, 0.7 + lap * 0.25), 11 - lap * 3, 400 + lap);
  g.setTransform(1, 0, 0, 1, 0, 0); popText(g, '5 DAYS', 960, 250, seg(tl, 0.9, 1.2), 120);
  finish(tl, T, 0.1);
};
SHOT.c04_s019 = (tl, sh, T) => {   // floor level, push in: he stands alone in the middle of the ring under the bulb. "You have five years."
  gymMood('night'); gymLight();
  const br = Math.sin(tl * 2.1) * 0.004, cl = ss(seg(tl, 0.4, 0.7));
  const gd = EASE.io(seg(tl, 0.35, 0.75)), q = mixQ({ hx: 0, hy: -0.415 + br, lean: 0.03, fFx: -0.13, fBx: 0.15, hFx: -0.08, hFy: -0.4, hBx: 0.12, hBy: -0.4, tilt: 0.0 }, { hx: 0, hy: -0.39 + br, lean: 0.08, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69, tilt: 0.06 }, gd);
  const K = placeFig({ kScale: 0.82, mir: false, pose: kidPose(q, Object.assign({ yaw: 0.05, headFx: bandageFx({ wrap: 1, flap: 0.2 }), armBOver: true }, kirFace('bandGrim'))) }, 1330, 120, 810);
  camOn(add(headOf(K), P(0, 130)), K.par, lerp(1.35, 1.55, eio(tl / 2.03)), 960, 560);
  if (reg('s019', [['kirito', K]])) return;
  gymBG(g, T, { dof: 1.2 }); tint(K, NIGHT_K, 0.05); drawFigs(g, [K], T);
  finish(tl, T);
  const m = seg(tl, 0, 0.3); popText(g, m < 1 ? '5 DAYS' : '5 YEARS', 960, 230, m < 1 ? 1 - m * 0.2 : seg(tl, 0.3, 0.55) + 0.01, 120, m < 1 ? '#f5f3ec' : '#c9b2ff');
};
