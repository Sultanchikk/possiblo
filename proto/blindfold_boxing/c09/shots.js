// c09: Nana can't hear the coin. The hearing aids; the numbers; Kirito becomes her ears; the letter; the rule that ends it.
// Sets: the lead's gym (gym_nana, evening/night), c07 city gym, c08 hospital, the c02 street, a doctor's office (set_doc.js).
// Sonar curve: c09 at 0.5 (the reveal rings: the whistle from her ear).
const SFX = {"c09_s001a": [[0, "room_tone", 0], [0.25, "coin", 0], [0.45, "coin_roll", -4], [0.1, "cloth", -12]], "c09_s001b": [[0, "coin_roll", -4], [0.35, "coin_spin", -6], [0.6, "coin", -10]], "c09_s001c": [[0, "room_tone", -2], [0.1, "cloth", -16]], "c09_s002": [[0, "room_tone", -2]], "c09_s003": [[0, "room_tone", -2], [0.5, "breath", -14]], "c09_s004": [[0, "hard_cut_silence"], [0.02, "hearing_aid", -6], [0.1, "whistle", -14]], "c09_s005": [[0, "room_tone", -4], [0.05, "whistle", -12], [0.95, "aid_hiss", -6], [1.6, "rustle", -10], [2.55, "zip", -12], [2.6, "whistle", -16], [3.95, "radio", -14], [4.6, "cloth", -14], [5.5, "crowd_roar_huge", -12]], "c09_s010": [[0, "room_tone", -2], [1.9, "chalk", -6], [2.6, "chalk", -8], [4.0, "pop", -24], [6.3, "chalk", -6], [7.2, "pop", -24], [2.0, "whisper", -20]], "c09_s013": [[0, "room_tone", -2], [0.45, "pop_in", -10], [1.95, "coin", -6], [2.77, "coin", -6], [3.59, "coin", -6], [4.41, "coin", -6], [5.23, "coin", -6], [1.9, "clock", -18]], "c09_s015": [[0, "room_tone", -2], [0.05, "cloth", -12], [0.9, "cloth", -14]], "c09_s016": [[0, "room_tone", -2], [0.3, "cloth", -12], [2.7, "coin", -8], [3.4, "coin", -8], [4.1, "coin", -8], [3.0, "footstep", -14], [3.7, "footstep", -14], [5.1, "pat", -10], [5.95, "cloth", -12]], "c09_s019": [[0, "room_tone", -2], [0, "whisper", -6], [0.3, "whisper", -8], [1.1, "cloth", -12]], "c09_s020": [[0, "radio", -4], [0, "crowd_muffled", -8], [1.5, "cloth", -10], [2.05, "pat", -4], [2.45, "pat", -4]], "c09_s022": [[0, "room_tone", -6], [0.4, "pat", -4], [0.75, "pat", -4], [1.3, "coin", -10], [1.63, "pat", -4]], "c09_s024": [[0, "room_tone", -4], [0.15, "envelope", 0], [0.3, "paper", -4], [0.9, "paper", -8]], "c09_s026": [[0, "crowd", -8], [0.3, "flash_pops", -6], [0.9, "camera_flash", -8], [1.5, "camera_flash", -8], [0.2, "crowd_cheer", -10], [2.04, "busy_gym", -14], [2.5, "paper", -10], [3.2, "pen_", -12]], "c09_s028": [[0, "paper", -4], [0.12, "title_hit", -6]], "c09_s029": [[0, "room_tone", -4], [0.2, "chalk", -6], [1.3, "chalk", -4], [1.0, "chalk", -8], [2.6, "stamp", 0], [2.62, "bonk", -12]], "c09_s030": [[0, "room_tone", -4], [0.3, "chalk", -2], [0.75, "chalk", -2]], "c09_s031": [[0, "room_tone", -4], [0.1, "lamp_click", -6], [1.05, "stamp", 0], [1.07, "heavy_impact", -10]], "c09_s032": [[0, "street", -6], [0.1, "hum", -8], [0.5, "switch", -12], [0.9, "switch", -6], [1.1, "chalk", -4], [0.3, "footstep", -16], [0.9, "footstep", -16]], "c09_s033": [[0, "busy_gym", -14], [0.3, "button", -8], [0.6, "pocket", -8], [0.9, "cloth", -8]], "c09_s034": [[0, "heart_monitor", -10], [0, "room_tone", -6], [0.25, "cloth", -12]], "c09_s035": [[0, "room_tone", -6], [0.1, "rope_tap", -12], [0.55, "rope_tap", -12], [1.0, "rope_tap", -12], [1.45, "rope_tap", -12], [1.9, "rope_tap", -12], [0.1, "calendar", -4], [0.6, "calendar", -6], [1.1, "calendar", -6], [1.6, "calendar", -6], [2.1, "chalk", -4]]};
const SONAR_C9 = 0.5;
const KS = AGEH(17);
// lower caption (copied from c02/shots.js, not included here)
function capText(ctx, txt, k, x = 140, y = 930) {
  if (k <= 0) return; const n = Math.ceil(txt.length * clamp(k * 1.6, 0, 1)), a = clamp(k * 5, 0, 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 54px "Helvetica Neue", Helvetica, "DejaVu Sans", Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.globalAlpha = a; ctx.fillStyle = '#7b4ae0'; ctx.fillRect(x - 24, y - 50, 8, 62);
  ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(8,6,14,.85)'; ctx.strokeText(txt.slice(0, n), x, y); ctx.fillStyle = '#f4f1fa'; ctx.fillText(txt.slice(0, n), x, y);
  ctx.restore();
}
function closeOn(F0, loc, S, sx = 960, sy = 540) { const F = Object.assign({}, F0, { s: S, screen: true }); const w = P(loc.x * (F.mir ? -1 : 1) * S, loc.y * S); F.x = sx - w.x; F.y = sy - w.y; return F; }
// Nana with her hearing aids (from c09 on), back or profile
const nanaA = (x, y, s, o = {}) => nanaF(x, y, s, Object.assign({ aid: true }, o));
function nanaStandA(q = {}, o = {}, x = NX5, y = FLY) { return nanaStand(q, Object.assign({ aid: true }, o), x, y); }
// Kirito 17 on the c05 floor (kirAge from coin5.js), with the approved plaster
const k17 = (q, o = {}, x = KX5) => { const K = kirAge(17, q, o, x); K.pose.plaster = 'cheekStars'; return K; };
const ear9 = N => figWorld(N, add(rigHead(N.pose), P(0.0, 0.01)));

// ---------------------------------------------------------------- s001a-c: the coin drop, the roll, she stands still with her head tilted the wrong way
const DROP9 = { td: 0.25, rest: 1060 };
SHOT.c09_s001a = (tl, sh, T) => {
  eve(1); gymLight(); cam5({ x: 960, y: 930, z: 1.45 });
  const c = coinAt(tl, DROP9.td, P(NX5 + 92, FLY - 150), P(DROP9.rest, FLY));
  const N = nanaStandA(tl < DROP9.td ? NDROP : {}, { emo: 'nanaShut' }); N.blur = 1.2;
  const K = k17({ tilt: 0.05 }, {}); K.blur = 1.5;
  if (reg('s001a', [['kirito', K], ['nana', N]], { noFacing: true })) return;
  gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.12); drawFigs(g, [K, N], T); camSet(g, 1); floorCoin(g, c.p, T, { spin: c.spin }); finish(tl, T);
};
SHOT.c09_s001b = (tl, sh, T) => {   // ECU tracking the coin: it rolls, wobbles and stops flat
  eve(1); gymLight(); const t = 0.7 + tl, c = coinAt(t, DROP9.td, P(NX5 + 92, FLY - 150), P(DROP9.rest, FLY));
  const q = W2S(P(c.p.x + OX, c.p.y + OY)); camTo({ x: c.p.x + OX, y: FLY + OY - 30, z: 5.2 });
  if (reg('s001b', [], {})) return;
  gymBG(g, T, { kit: false, dof: 22 }); camSet(g, 1); floorCoin(g, c.p, T, { spin: c.spin * (1 - seg(tl, 0.3, 0.6)), k: 1.2 });
  const s = W2S(P(c.p.x + OX, c.p.y + OY)); if (tl > 0.45) pulseRing(g, s.x, s.y - 10, tl - 0.45, 10, 200, '255,220,170', 1, 0.5, 0.3); finish(tl, T);
};
SHOT.c09_s001c = (tl, sh, T) => {   // over her shoulder (her back, big and soft in front): still, head tilted toward the wrong side; the coin lies sharp beyond
  eve(1); gymLight(); const tt = EASE.io(seg(tl, 0.05, 0.4));
  const K = k17({}, {}); K.blur = 3; camTo({ x: DROP9.rest + OX - 60, y: FLY + OY - 260, z: 1.6 });
  if (reg('s001c', [['kirito', K]], { noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 8 }); drawFigs(g, [K], T); camSet(g, 1); floorCoin(g, P(DROP9.rest, FLY), T, { flat: true, k: 1.3 });
  const N = nanaF(0, 0, 1, { back: true, aid: false, q: { hx: 0, hy: -0.4, lean: 0.08, fFx: -0.08, fBx: 0.08, hFx: 0.02, hFy: -0.42, hBx: 0.06, hBy: -0.43, tilt: 0.06 - 0.12 * tt } }); N.pose.legs = false;
  Object.assign(N, { x: 470, y: 1900, s: 1700 * 0.76, screen: true, blur: 7, lk: 0.45 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T);
};
// ---------------------------------------------------------------- s002: knee height; Kirito sharp in front; Nana soft in profile behind: "Did it land?"
SHOT.c09_s002 = (tl, sh, T) => {
  eve(1); gymLight(); const v = lipAt('c09_s002', 'nana', tl), tt = EASE.io(seg(tl, 0.6, 1.0));
  const K = k17({ tilt: 0.08 + 0.1 * tt }, { faceFn: faceWrap('bandFlat') }, KX5 - 60);
  const N = nanaStandA({ tilt: 0.1 + 0.03 * v }, { emo: 'nanaShut' }); N.blur = 3;
  const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x - 220, y: hd.y + 250, z: 1.9 });
  if (reg('s002', [['kirito', K], ['nana', N]], { noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 8 }); drawFigs(g, [N, K], T); camSet(g, 1); floorCoin(g, P(DROP9.rest, FLY), T, { flat: true }); finish(tl, T); GYM_IN.Ey = 540;
};
// ---------------------------------------------------------------- s003: below his chin, slow push; the coin out of focus behind him
SHOT.c09_s003 = (tl, sh, T) => {
  eve(1); gymLight(); const K = k17({ tilt: 0.14 }, { faceFn: faceWrap('bandFlat') }, KX5 - 60);
  const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x + 40, y: hd.y + 120, z: lerp(2.6, 3.0, EASE.io(tl / 2.28)) });
  if (reg('s003', [['kirito', K]], { noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 14 }); drawFigs(g, [K], T); finish(tl, T); GYM_IN.Ey = 540;
};
// ---------------------------------------------------------------- s004: ECU pan behind her head from one ear (aid) to the other (aid), rim-lit, a thin whistle
// A behind-the-ear hearing aid as it really sits, seen from behind: the ear pokes out from under the curls at the edge of the
// head; the beige shell lies in the fold between ear and skull, its top tucked over the ear; a thin clear tube arcs over the
// top of the ear to the canal; a few curls fall over the shell. (cx, cy) = head centre on screen, R = head radius, dir = +1 right ear.
function drawAid(ctx, cx, cy, R, dir = 1, a = 1, o = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(dir, 1);
  const ex = R * 1.4, ey = R * 0.16;   // the ear's root at the silhouette edge
  // the ear (dark skin like the head), slightly cupped outward, with a warm rim light on its outer edge
  ctx.beginPath(); ctx.moveTo(ex - R * 0.06, ey - R * 0.2); ctx.bezierCurveTo(ex + R * 0.16, ey - R * 0.3, ex + R * 0.24, ey - R * 0.05, ex + R * 0.17, ey + R * 0.12);
  ctx.bezierCurveTo(ex + R * 0.13, ey + R * 0.24, ex + R * 0.02, ey + R * 0.28, ex - R * 0.05, ey + R * 0.2); ctx.closePath();
  ctx.fillStyle = '#18141c'; ctx.fill(); wl(ctx, R * 0.04, C.line); ctx.stroke();
  wl(ctx, R * 0.03, 'rgba(255,180,120,.55)'); ctx.beginPath(); ctx.moveTo(ex + R * 0.08, ey - R * 0.24); ctx.bezierCurveTo(ex + R * 0.2, ey - R * 0.18, ex + R * 0.21, ey, ex + R * 0.15, ey + R * 0.12); ctx.stroke();
  if (a > 0) { ctx.globalAlpha = a;
    // the shell: a curved bean in the fold behind the ear, top end hooked over the ear
    ctx.beginPath(); ctx.moveTo(ex - R * 0.02, ey - R * 0.27); ctx.bezierCurveTo(ex + R * 0.07, ey - R * 0.3, ex + R * 0.08, ey - R * 0.2, ex + R * 0.03, ey - R * 0.12);
    ctx.bezierCurveTo(ex - R * 0.01, ey - R * 0.02, ex - R * 0.02, ey + R * 0.08, ex - R * 0.06, ey + R * 0.1); ctx.bezierCurveTo(ex - R * 0.11, ey + R * 0.08, ex - R * 0.1, ey - R * 0.05, ex - R * 0.08, ey - R * 0.15);
    ctx.bezierCurveTo(ex - R * 0.07, ey - R * 0.23, ex - R * 0.05, ey - R * 0.26, ex - R * 0.02, ey - R * 0.27); ctx.closePath();
    const gr = ctx.createLinearGradient(ex - R * 0.1, 0, ex + R * 0.06, 0); gr.addColorStop(0, '#b89870'); gr.addColorStop(0.55, '#dcc29c'); gr.addColorStop(1, '#f0dcbc'); ctx.fillStyle = gr; ctx.fill(); wl(ctx, R * 0.022, 'rgba(30,20,14,.85)'); ctx.stroke();
    ctx.fillStyle = 'rgba(255,248,235,.75)'; ctx.beginPath(); ctx.ellipse(ex + R * 0.0, ey - R * 0.17, R * 0.014, R * 0.06, 0.35, 0, 7); ctx.fill();   // specular
    ctx.fillStyle = 'rgba(60,40,28,.6)'; ctx.beginPath(); ctx.arc(ex - R * 0.045, ey - R * 0.1, R * 0.012, 0, 7); ctx.fill();   // the button
    // the clear tube over the top of the ear, into the canal
    ctx.strokeStyle = 'rgba(230,238,245,.9)'; ctx.lineWidth = R * 0.022; ctx.beginPath(); ctx.moveTo(ex + R * 0.02, ey - R * 0.29); ctx.bezierCurveTo(ex + R * 0.12, ey - R * 0.36, ex + R * 0.22, ey - R * 0.22, ex + R * 0.14, ey - R * 0.08); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = R * 0.008; ctx.stroke();
    ctx.globalAlpha = 1; }
  // curls fall over the root of the ear and the lower half of the shell
  const r = rng(77); ctx.fillStyle = '#b9b3bf'; for (let k = 0; k < 5; k++) { const yy = ey - R * 0.05 + k * R * 0.07, xx = ex - R * 0.1 - r() * R * 0.05; ctx.beginPath(); ctx.arc(xx, yy, R * (0.07 + r() * 0.03), 0, 7); ctx.fill(); wl(ctx, R * 0.015, 'rgba(70,64,80,.6)'); ctx.stroke(); }
  ctx.restore();
}
function earClose(tl, T, side, o = {}) {   // side 0 = near ear (left of frame), 1 = far ear; Nana from behind, big, rim-lit
  eve(2); gymLight(); const N = nanaF(NX5 + OX, FLY + OY, 400, { back: true, aid: false, q: { hx: 0, hy: -0.41, lean: 0.08, fFx: -0.07, fBx: 0.08, hFx: 0.03, hFy: -0.42, hBx: 0.12, hBy: -0.44, tilt: 0.04 } }); const hc = rigHead(N.pose);
  const S = o.S || 2600, sx = o.sx ?? 960, F = closeOn(N, add(hc, P(lerp(-0.07, 0.07, side), 0.01)), S, sx, o.sy ?? 560); F.lk = 0.35; F.relight = false;
  camTo({ x: 960, y: 540, z: 1 }); gymBG(g, T, { kit: false, dof: 26 }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,6,16,.45)'; g.fillRect(0, 0, W, H);
  drawFigs(g, [F], T, { rays: false });
  // rim light around the hair silhouette
  const hs = P(F.x + (F.mir ? -hc.x : hc.x) * S, F.y + hc.y * S); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(hs.x, hs.y, S * 0.15, hs.x, hs.y, S * 0.24); rg.addColorStop(0, 'rgba(255,190,120,0)'); rg.addColorStop(0.7, 'rgba(255,180,110,.25)'); rg.addColorStop(1, 'rgba(255,180,110,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore();
  const HR = S * 0.105; drawAid(g, hs.x, hs.y, HR, 1, o.aidR ?? 1); drawAid(g, hs.x, hs.y, HR, -1, o.aidL ?? 1);
  return { F, hs, S, HR };
}
SHOT.c09_s004 = (tl, sh, T) => {
  if (reg('s004', [], {})) return; const u = EASE.io(seg(tl, 0.35, 1.1));
  const { hs, S } = earClose(tl, T, u, { sx: lerp(1250, 670, u) });
  const ex = hs.x + lerp(-0.2, 0.2, u) * S * 0.6; for (let k = 0; k < 3; k++) pulseRing(g, lerp(1250, 670, u) - 330 + 660 * u, 560, ((tl * 2.2 + k / 3) % 1) * 0.6, 6, 160, '255,236,210', 1, 0.6);
  finish(tl, T);
};
// ---------------------------------------------------------------- s005-s009: his head turns as the ring reaches him; rings over her ear; fingers tuck the hair; snap to the other ear; callback (c04): she lifts a finger before the radio
SHOT.c09_s005 = (tl, sh, T) => {
  const [i, lt, u] = cutIdx(tl, [0, 0.95, 1.55, 2.55, 3.95]);
  if (i === 0) {   // his head turns toward Nana as the ring reaches his ear
    eve(1); gymLight(); const tt = EASE.io(seg(lt, 0.35, 0.75)); const K = k17({ tilt: lerp(0.12, -0.04, tt) }, { faceFn: faceWrap('bandRaise'), yaw: lerp(0.15, 0.5, tt) }, KX5 - 60);
    const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x - 120, y: hd.y + 80, z: 2.7 });
    if (reg('s005', [['kirito', K]], { noFacing: true })) return;
    gymBG(g, T, { kit: false, dof: 12 }); drawFigs(g, [K], T); const e = W2S(figWorld(K, add(rigHead(K.pose), P(0.04, 0.01))));
    pulseRing(g, e.x - 700, e.y, lt - 0.05, 30, 740, '255,236,210', 2, 0.6); finish(lt, T); return; }
  if (i === 1) { if (reg('s006', [], {})) return; const { hs, S, HR } = earClose(lt, T, 0, { sx: 1100, aidL: 0, aidR: 0 }); const ex = hs.x - HR * 1.5; for (let k = 0; k < 3; k++) pulseRing(g, ex, hs.y + 0.02 * S, lt - k * 0.15, 6, 220, '255,240,220', 1, 0.5); finish(lt, T); return; }
  if (i === 2) {   // insert: wrinkled fingers tuck the hair back and reveal the beige aid
    if (reg('s007', [], {})) return; const tk = EASE.io(seg(lt, 0.1, 0.6)); const { hs, S, HR } = earClose(lt, T, 0, { sx: 1150, S: 3400, aidL: tk, aidR: 0 });
    const ex = hs.x - HR * 1.5, ey = hs.y + HR * 0.1; g.setTransform(1, 0, 0, 1, 0, 0);
    nanaHand(g, lerp(ex - 60, ex + 10, tk), lerp(ey + 420, ey + 40, tk), 360, lerp(-1.3, -1.75, tk), {});
    if (lt > 0.6) pulseRing(g, ex, ey, lt - 0.6, 6, 160, '255,240,220', 1, 0.5); finish(lt, T); return; }
  if (i === 3) {   // snap zoom to the other ear: a matching aid
    if (reg('s008', [], {})) return; const z = EASE.out(seg(lt, 0, 0.12)); const { hs, S, HR } = earClose(lt, T, 1, { sx: 760, S: lerp(2200, 3200, z), aidL: 1, aidR: 1 });
    if (lt > 0.15) pulseRing(g, hs.x + HR * 1.5, hs.y + HR * 0.1, lt - 0.15, 6, 160, '255,240,220', 1, 0.5); finish(lt, T); return; }
  // callback to c04: the 13-year-old and Nana on the apron by the radio; she lifts one finger; a beat later the radio crowd erupts
  G4.mood = 'evening'; gymLight(); const fing = EASE.io(seg(lt, 0.6, 0.9)), roar = lt > 1.6;
  const K = kirSit({}), N = nanaSit({ q: { hBx: lerp(0.08, 0.2, fing), hBy: lerp(-0.075, -0.5, fing) }, emo: 'nanaShut' }); N.blur = 2.5;
  camOn(lerpP(headOf(K), headOf(N), 0.5), K.par, lerp(1.8, 2.0, EASE.io(lt / 3.7)), 960, 520);
  if (reg('s009', [['kirito', K], ['nana', N]], { noClash: true, noBalance: true })) return;
  gymBG(g, T, { kit: false, radioSharp: true, gin: { ropesFG: false } }); drawFigs(g, [K, N], T);
  const R = gymInScr(G4.RADIO.x, G4.RADIO.y - 30, G4.RADIO.z); if (roar) for (let k = 0; k < 3; k++) pulseRing(g, R.x, R.y, lt - 1.6 - k * 0.2, 10, 300, '255,200,140', 1, 0.8);
  if (lt > 0.9) { const f = W2S(figWorld(N, realHand(N.pose, 'handB'))); pulseRing(g, f.x, f.y, lt - 0.9, 6, 120, '255,255,255', 1, 0.5); }
  finish(lt, T, 0.45);
};

// ---------------------------------------------------------------- s010-s012: match cut to the present on the apron; the coin unclaimed; then the bench of old members with chalk statistics
const OLDB = [{ x: 480, i: 0 }, { x: 760, i: 2 }];   // two old members on the wooden bench under window 2 (seat y 798, z 680)
function oldBench(o = {}) { return OLDB.map(({ x, i }, k) => { const F = oldAt(i, x, 680, Object.assign({}, KSIT, { lean: 0.12, hFx: 0.14, hFy: -0.08, hBx: 0.2, hBy: -0.06, tilt: 0.04 }, (o.q || [])[k] || {}), Object.assign({ yaw: 0.35, mir: false, emo: 'look' }, (o.o || [])[k] || {})); const p = spot(x, 680, 798); Object.assign(F, { x: p.x, y: p.y, shadow: false, ao: 0 }); return F; }); }
function chalkRow(ctx, cx, cy, n, filled, t0, lt) {   // n chalk stick figures in a row; one figure's ear fills and pulses
  const gap = 120; for (let k = 0; k < n; k++) { const x = cx + (k - (n - 1) / 2) * gap, u = seg(lt, t0 + k * 0.12, t0 + k * 0.12 + 0.3);
    chalk(ctx, chalkArc(x, cy, 26, 0, 7, 20), u, 7, 900 + k); chalk(ctx, [P(x, cy + 26), P(x, cy + 110)], u, 7, 910 + k); chalk(ctx, [P(x - 36, cy + 60), P(x, cy + 46), P(x + 36, cy + 60)], u, 7, 920 + k); chalk(ctx, [P(x - 26, cy + 170), P(x, cy + 110), P(x + 26, cy + 170)], u, 7, 930 + k);
    if (k === filled && lt > t0 + 0.6) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,220,150,.95)'; ctx.beginPath(); ctx.ellipse(x + 26, cy, 8, 12, 0, 0, 7); ctx.fill(); ctx.restore(); pulseRing(ctx, x + 26, cy, (lt - t0 - 0.6) % 0.8, 8, 70, '255,220,150', 1, 0.7); } }
}
SHOT.c09_s010 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 1.8, 6.2]);
  G4.mood = 'evening'; gymLight();
  if (i === 0) {   // same angle as s009, now: Kirito 17 and Nana (aids) on the apron; the coin lies between them, unclaimed
    const K = kirBench17(), N = nanaSit({ emo: 'nanaShut', aid: true }); N.blur = 2.5;
    camOn(lerpP(headOf(K), headOf(N), 0.5), K.par, 1.85, 960, 520);
    if (reg('s010', [['kirito', K], ['nana', N]], { noClash: true, noBalance: true })) return;
    gymBG(g, T, { kit: false, gin: { ropesFG: false } }); drawFigs(g, [K, N], T); const cp = gymInScr(1440, 900, -260); g.setTransform(1, 0, 0, 1, 0, 0); coin(g, cp.x, cp.y - 6, 12 * cp.k * CAM.z, 0.3, 0.7, 0); finish(lt, T, 0.45); return; }
  // the two old members on the bench, wide; chalk rows above them
  const talk = Math.abs(Math.sin(lt * 9)) * 0.5, O = oldBench({ o: [{ pose: { faceFn: faceTalk('calm', talk, Math.round(lt * 30)) } }, {}] });
  camTo({ x: 640, y: 560, z: 2.1 });
  if (reg('s011', [['old', O[0]], ['old2', O[1]]], { noClash: true, noBalance: true, noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 3 }); drawFigs(g, O, T); g.setTransform(1, 0, 0, 1, 0, 0);
  if (i === 1) { chalkRow(g, 960, 150, 3, 1, 0.1, lt); chalkWord(g, '65–74', 960, 410, 54, seg(lt, 0.8, 1.1)); }
  else { chalkRow(g, 960, 150, 2, 0, 0.05, lt); chalkWord(g, '75+', 960, 410, 54, seg(lt, 0.3, 0.6)); }
  finish(lt, T, 0.45);
};
function kirBench17(q = {}, o = {}) { const F = townFig('kirito13', 0, 0, 1, Object.assign({}, KSIT, { lean: 0.16, hFx: 0.13, hFy: -0.06, hBx: 0.17, hBy: -0.055, tilt: 0.04 }, q), { h: KS, yaw: o.yaw ?? 0.3, pose: KFACE(o.emo8 || 'bandFlat', o.v || 0, o.f || 0) }); F.kScale = 0.82 * KS; return placeFig(F, G4.KSEAT, G4.SEAT_Z, 810); }
// ---------------------------------------------------------------- s013 + s014: "Nana is eighty-one" (tiny on the stool, from behind); the c05 time-lapse angle, 13 -> 17
SHOT.c09_s013 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 1.88]);
  if (i === 0) { G4.mood = 'evening'; gymLight(); const p = spot(1070, 0, 762);
    const N = nanaF(p.x, p.y, 400 * p.k, { aid: true, emo: 'nanaShut', mir: true, q: Object.assign({}, NSIT, { lean: 0.08, tilt: 0.06 }) }); N.par = p.par;
    camTo({ x: 1000, y: 520, z: 1.05 });
    if (reg('s013', [['nana', N]], { noBalance: true })) return;
    gymBG(g, T, { kit: false, gin: { ropesFG: false } }); drawFigs(g, [N], T); gymFore(g, T, {}); finish(lt, T, 0.45);
    const hp = W2S(figWorld(N, rigHead(N.pose)), N.par); popText(g, '81', hp.x + 140, hp.y - 80, seg(lt, 0.4, 0.6) + 0.001, 120, '#ffd27a'); return; }
  const yr = Math.min(4, Math.floor(lt / 0.82)), u = lt - yr * 0.82, age = 13 + yr;
  eve([1, 2, 3, 4, 1][yr]); gymLight(); cam5({ x: 960, y: 930, z: 1.45 });
  const c = coinAt(u, 0.1, P(NX5 + 92, FLY - 150), P([1300, 900, 1080, 1010, 1180][yr], FLY)), pr = EASE.io(seg(u, 0.55 - yr * 0.09, 0.68 - yr * 0.09));
  const tilt = 0.06 + yr * 0.04, cup = yr === 4 ? EASE.io(seg(u, 0.2, 0.45)) : 0;
  const N = nanaStand({ tilt, hFx: lerp(0.03, 0.12, cup), hFy: lerp(-0.42, -0.76, cup) }, { aid: yr >= 2, back: false, emo: 'nanaShut' }); N.blur = 1.2;
  const K = kirAge(age, Object.assign(PT(pr, 0.27, -0.4), { tilt: 0.16 }), { handFx: pointFx(pr), faceFn: faceWrap('bandFlat') });
  if (reg('s014', [['kirito', K], ['nana', N]], { noFacing: true })) return;
  gymBG(g, T, { kit: false }); tint(N, EVE_N, 0.2); drawFigs(g, [N, K], T); camSet(g, 1); floorCoin(g, c.p, T, { spin: c.spin }); finish(lt, T); popText(g, String(age), 160, 180, seg(u, 0, 0.1) + 0.01, 90, '#ffd27a');
};
// ---------------------------------------------------------------- s015: knee height: "Quarter. Heads." Kirito points straight at the coin; Nana (back, soft) bends toward it
SHOT.c09_s015 = (tl, sh, T) => {
  eve(1); gymLight(); const v = lipAt('c09_s015', 'kirito', tl), f = Math.round(tl * 30), pr = EASE.io(seg(tl, 0.05, 0.3)), bend = EASE.io(seg(tl, 0.8, 1.5));
  const K = k17(Object.assign(PT(pr, 0.27, -0.4), { tilt: 0.18 }), { handFx: pointFx(pr), faceFn: faceBand('bandFlat', v, f, true) }, KX5 - 60);
  const N = nanaStandA(mixQ({}, NSQUAT, bend * 0.5), { emo: 'nanaShut' }); N.blur = 6;
  const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x - 260, y: hd.y + 170, z: 1.6 });
  if (reg('s015', [['kirito', K], ['nana', N]], { noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 8 }); drawFigs(g, [K], T); camSet(g, 1); floorCoin(g, P(DROP9.rest, FLY), T, { flat: true, k: 1.3 }); drawFigs(g, [N], T); finish(tl, T); GYM_IN.Ey = 540;
};
// ---------------------------------------------------------------- s016-s018: he becomes her ears
SHOT.c09_s016 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 2.68, 5.04]);
  if (i === 0) {   // from behind Nana: her ear and aid soft in the foreground; Kirito leans down to speak into it
    eve(1); gymLight(); const lean = EASE.io(seg(lt, 0.2, 0.8)), v = Math.abs(Math.sin(lt * 11)) * 0.5 * (lt > 0.9 ? 1 : 0);
    const K = k17({ lean: lerp(0.03, 0.28, lean), hy: -0.44 + 0.04 * lean, tilt: 0.1 }, { faceFn: faceBand('bandFlat', v, Math.round(lt * 30), true) }, NX5 + 300);
    const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x - 150, y: hd.y + 60, z: 2.1 });
    if (reg('s016', [['kirito', K]], { noFacing: true })) return;
    gymBG(g, T, { kit: false, dof: 8 }); drawFigs(g, [K], T);
    const N = nanaF(0, 0, 1, { back: true, aid: false, q: { hx: 0, hy: -0.4, lean: 0.08, fFx: -0.08, fBx: 0.08, hFx: 0.02, hFy: -0.42, hBx: 0.06, hBy: -0.43, tilt: 0.1 } }); N.pose.legs = false;
    Object.assign(N, { x: 520, y: 1900, s: 1700 * 0.76, screen: true, blur: 8, lk: 0.45 }); drawFigs(g, [N], T, { rays: false });
    const hc = rigHead(N.pose), hs = P(N.x + hc.x * N.s, N.y + hc.y * N.s), HR = N.s * 0.105; g.save(); g.filter = 'blur(5px)'; drawAid(g, hs.x, hs.y, HR, 1, 1); g.restore();
    finish(lt, T); return; }
  if (i === 1) {   // high wide: several evenings overlap; the coin lands somewhere new, he points, she walks straight to it
    eve(1); gymLight(); cam5({ x: 980, y: 760, z: 1.0 }); const figs = []; const ev = [[900, 0.0], [1320, 0.7], [640, 1.4]];
    for (const [rx, t0] of ev) { const u = lt - t0; if (u < -0.2) continue; const a = clamp(u < 0 ? 0 : 1 - Math.max(0, u - 0.9) / 0.4, 0, 1) * 0.75; if (a <= 0) continue;
      const pr = EASE.io(seg(u, 0.25, 0.4)), K = kirAge(17, Object.assign(PT(pr, 0.27, -0.4), { tilt: 0.16 }), { handFx: pointFx(pr), faceFn: faceWrap('bandFlat') }); K.pose.plaster = 'cheekStars'; K.alpha = a;
      const walk = EASE.io(seg(u, 0.4, 1.1)), N = nanaStandA({}, { back: false, emo: 'nanaShut' }, lerp(NX5, rx - 120, walk)); N.alpha = a; N.blur = 0.8; figs.push(N, K);
      const c = coinAt(u, 0.0, P(NX5 + 92, FLY - 150), P(rx, FLY)); figs.push({ coin: c, a }); }
    if (reg('s017', [], {})) return;
    gymBG(g, T, { kit: false }); drawFigs(g, figs.filter(F => !F.coin), T); camSet(g, 1); figs.filter(F => F.coin).forEach(F => { g.globalAlpha = F.a; floorCoin(g, F.coin.p, T, { spin: F.coin.spin }); g.globalAlpha = 1; }); finish(lt, T); return; }
  // Nana taps her hearing aid and points at him; Kirito sharp, a small smile
  eve(1); gymLight(); const tap = EASE.io(seg(lt, 0.1, 0.35)) * (1 - EASE.io(seg(lt, 0.7, 0.9))), pt = EASE.io(seg(lt, 0.9, 1.2));
  const K = k17({ tilt: 0.06 }, { faceFn: faceWrap('bandSmile' in EMO_G ? 'bandSmile' : 'bandFlat') }, KX5 - 100); const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x - 120, y: hd.y + 90, z: 2.3 });
  if (reg('s018', [['kirito', K]], { noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 8 }); drawFigs(g, [K], T);
  const N = nanaF(0, 0, 1, { back: true, aid: false, q: { hx: 0, hy: -0.4, lean: 0.08, fFx: -0.08, fBx: 0.08, hFx: lerp(lerp(0.02, 0.08, tap), 0.4, pt), hFy: lerp(lerp(-0.42, -0.86, tap), -0.72, pt), hBx: 0.06, hBy: -0.43, tilt: 0.06 } }); N.pose.legs = false;
  Object.assign(N, { x: 430, y: 1850, s: 1600 * 0.76, screen: true, blur: 7, lk: 0.45 }); drawFigs(g, [N], T, { rays: false });
  const hc = rigHead(N.pose), hs = P(N.x + hc.x * N.s, N.y + hc.y * N.s), HR = N.s * 0.105; drawAid(g, hs.x, hs.y, HR, 1, 1); if (tap > 0.8) pulseRing(g, hs.x + HR, hs.y, (lt - 0.3) % 0.6, 8, 100, '255,236,210', 1, 0.5);
  finish(lt, T);
};
EMO_G.bandSmile = EMO_G.bandSmile || { shut: 1, brow: { y: -0.056, inner: -0.004, outer: 0.002, arch: 0.008 }, mouth: 'smirkBig' };
// ---------------------------------------------------------------- s019: gag: the two old members mumble at her at once; she cups her ear and shrugs
SHOT.c09_s019 = (tl, sh, T) => {
  G4.mood = 'evening'; gymLight(); const f = Math.round(tl * 30), O = oldBench({ o: [{ pose: { faceFn: faceTalk('calm', Math.abs(Math.sin(tl * 13)) * 0.6, f) } }, { pose: { faceFn: faceTalk('calm', Math.abs(Math.sin(tl * 10 + 1)) * 0.6, f + 7) } }], q: [{ hFx: 0.3, hFy: -0.4 }, {}] });
  camTo({ x: 640, y: 520, z: 1.7 });
  if (reg('s019', [['old', O[0]], ['old2', O[1]]], { noClash: true, noBalance: true, noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 4 }); drawFigs(g, O, T);
  const cup = EASE.io(seg(tl, 0.3, 0.6)), sh2 = EASE.io(seg(tl, 1.1, 1.3)) * (1 - EASE.io(seg(tl, 1.6, 1.9)));
  const N = nanaF(0, 0, 1, { back: true, aid: true, q: { hx: 0, hy: -0.4 + 0.02 * sh2, lean: 0.06, fFx: -0.08, fBx: 0.08, hFx: lerp(0.02, 0.07, cup), hFy: lerp(-0.42, -0.86, cup), hBx: 0.06 + 0.1 * sh2, hBy: -0.43 - 0.12 * sh2, tilt: 0.12 } }); N.pose.legs = false;
  Object.assign(N, { x: 1300, y: 1700, s: 1300 * 0.76, screen: true, blur: 5, lk: 0.5 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T, 0.45);
};
// ---------------------------------------------------------------- s020: by the loud radio she can't hear him either; push in: he takes her palm and taps twice
function palmTap(ctx, cx, cy, sc, taps, t0s, lt, o = {}) {   // Nana's open hand from the lower left (palm up); Kirito's index finger from the upper right taps its centre; a small ring per tap
  const k = sc / 3.4; nanaHand(ctx, cx - 260 * k, cy + 170 * k, 300 * k, -0.45, {});
  let lift = 1; for (const t0 of t0s) { const u = lt - t0; if (u > -0.12 && u < 0.15) lift = Math.min(lift, Math.abs(u) / 0.12); }
  const pc = P(cx - 120 * k, cy + 40 * k), tip = P(pc.x, pc.y - 70 * lift * k); hand(ctx, tip.x + 150 * k, tip.y - 150 * k, 150 * k, 2.36, { pose: 'point', sleeve: KSLEEVE9, sleeveLen: 3.5 });
  for (const t0 of t0s) if (lt > t0) pulseRing(ctx, pc.x, pc.y, lt - t0, 6, 140 * k, '255,236,210', 1, 0.6);
}
const KSLEEVE9 = ['#8a58e6', '#6a3cc4', '#3e2184', '#7a4ad8', '#40228a', 'rgba(30,10,60,.35)', 'rgba(230,210,255,.12)', 'rgba(20,8,40,.6)'];
SHOT.c09_s020 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 1.5]);
  if (i === 0) { G4.mood = 'evening'; gymLight(); const K = kirBench17({ tilt: 0.1 }, { emo8: 'bandFlat', v: Math.abs(Math.sin(lt * 10)) * 0.5, f: Math.round(lt * 30) }), N = nanaSit({ emo: 'nanaShut', aid: true }); N.blur = 2;
    camOn(lerpP(headOf(K), headOf(N), 0.5), K.par, lerp(1.7, 2.2, EASE.io(lt / 1.5)), 960, 520);
    if (reg('s020', [['kirito', K], ['nana', N]], { noClash: true, noBalance: true })) return;
    gymBG(g, T, { kit: false, radioSharp: true, gin: { ropesFG: false } }); drawFigs(g, [K, N], T); const R = gymInScr(G4.RADIO.x, G4.RADIO.y - 30, G4.RADIO.z); for (let k = 0; k < 3; k++) pulseRing(g, R.x, R.y, ((lt * 2 + k / 3) % 1) * 0.8, 10, 340, '255,200,140', 1, 0.8); finish(lt, T, 0.45); return; }
  if (reg('s021', [], {})) return; G4.mood = 'evening'; gymLight(); camTo({ x: 960, y: 540, z: 1 }); gymBG(g, T, { kit: false, dof: 30 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(20,10,8,.35)'; g.fillRect(0, 0, W, H); palmTap(g, 900, 640, 3.4, 2, [0.55, 0.95], lt); finish(lt, T, 0.45);
};
// ---------------------------------------------------------------- s022 + s023: split frame: the coin heads up / two taps; then tails / one tap
SHOT.c09_s022 = (tl, sh, T) => {
  if (reg('s022', [], {})) return; const tails = tl > 1.28, lt = tails ? tl - 1.28 : tl;
  G4.mood = 'evening'; gymLight(); camTo({ x: 960, y: 540, z: 1 }); gymBG(g, T, { kit: false, dof: 34 }); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(14,8,6,.55)'; g.fillRect(0, 0, W, H);
  // left: the coin on the floorboards, heads or tails
  g.save(); g.beginPath(); g.rect(0, 0, 950, H); g.clip(); g.fillStyle = '#6a3e1e'; g.fillRect(0, 600, 950, 480); for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? 'rgba(0,0,0,.18)' : 'rgba(255,200,140,.08)'; g.fillRect(0, 600 + k * 54, 950, 3); }
  coin(g, 470, 700, 130, 0.42, 0.8, 0); g.fillStyle = 'rgba(80,50,10,.8)'; g.font = '800 70px Inter, sans-serif'; g.textAlign = 'center'; g.save(); g.translate(470, 726); g.scale(1, 0.42); g.fillText(tails ? 'T' : 'H', 0, 0); g.restore(); g.restore();
  g.fillStyle = '#0c0a10'; g.fillRect(950, 0, 20, H);
  g.save(); g.beginPath(); g.rect(970, 0, 950, H); g.clip(); palmTap(g, 1420, 640, 2.6, tails ? 1 : 2, tails ? [0.35] : [0.4, 0.75], lt); g.restore();
  chalkWord(g, tails ? 'TAILS · 1' : 'HEADS · 2', 960, 160, 64, seg(lt, 0.1, 0.3)); finish(tl, T, 0.45);
};
// ---------------------------------------------------------------- s024: floor level: an envelope slides under the gym door into a stripe of light
SHOT.c09_s024 = (tl, sh, T) => {   // floor level at the door: a stripe of stair light under it; the envelope slides out into the light
  if (reg('s024', [], {})) return; G4.mood = 'night'; gymLight(); camTo({ x: -400, y: 700, z: 1.6 }); gymBG(g, T, { kit: false, dof: 24 });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(8,6,10,.55)'; g.fillRect(0, 0, W, H);
  // the door leaf (green paint, scuffed kick plate) and the floorboards running toward us
  g.fillStyle = '#23352c'; g.fillRect(0, 0, W, 560); g.fillStyle = '#7d8a86'; g.fillRect(0, 470, W, 70); g.fillStyle = 'rgba(0,0,0,.35)'; for (let k = 0; k < 14; k++) g.fillRect(k * 150 + 20, 480, 70, 3);
  const fl = g.createLinearGradient(0, 560, 0, H); fl.addColorStop(0, '#3a2414'); fl.addColorStop(1, '#6a4224'); g.fillStyle = fl; g.fillRect(0, 560, W, H - 560);
  for (let k = -12; k <= 12; k++) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(960 + k * 60, 566); g.lineTo(960 + k * 260, H); g.stroke(); }
  // the gap: a stripe of warm light from the stairs, spilling onto the boards
  g.fillStyle = '#ffd9a0'; g.fillRect(0, 548, W, 12); g.save(); g.globalCompositeOperation = 'lighter'; const lg = g.createLinearGradient(0, 560, 0, 900); lg.addColorStop(0, 'rgba(255,210,150,.5)'); lg.addColorStop(1, 'rgba(255,210,150,0)'); g.fillStyle = lg; g.beginPath(); g.moveTo(0, 560); g.lineTo(W, 560); g.lineTo(W + 600, 900); g.lineTo(-600, 900); g.closePath(); g.fill(); g.restore();
  // the envelope slides out from under the door (paper on wood), comes to rest in the light
  const k = EASE.out(seg(tl, 0.15, 0.95)), ey = lerp(552, 760, k), sc = lerp(0.6, 1.0, k);
  g.save(); g.beginPath(); g.rect(0, 556, W, H); g.clip(); g.translate(1000, ey); g.scale(sc, sc * 0.42); g.rotate(-0.06);
  g.fillStyle = '#efe6d2'; g.fillRect(-300, -170, 600, 340); g.strokeStyle = C.line; g.lineWidth = 6; g.strokeRect(-300, -170, 600, 340); g.strokeStyle = 'rgba(120,100,70,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-300, -170); g.lineTo(0, 30); g.lineTo(300, -170); g.stroke();
  g.fillStyle = '#c23a3a'; g.fillRect(170, -140, 90, 70); g.fillStyle = 'rgba(40,30,30,.6)'; g.fillRect(-120, 60, 240, 14); g.fillRect(-90, 90, 180, 12); g.restore();
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(1000, ey + 75 * sc, 300 * sc, 18 * sc, 0, 0, 7); g.fill();
  finish(tl, T, 0.4);
};
// ---------------------------------------------------------------- s026 + s027: Dex, city champion, belt overhead, his father filming; then the promoter picks from a list
function beltAfter(F, k) { return c => { const a = figWorld(F, realHand(F.pose, 'handF')), b = figWorld(F, realHand(F.pose, 'handB')), s = F.s, y = Math.min(a.y, b.y) - 0.01 * s, x0 = Math.min(a.x, b.x) - 0.04 * s, x1 = Math.max(a.x, b.x) + 0.04 * s, m = (x0 + x1) / 2;
  c.save(); c.fillStyle = '#18181e'; c.beginPath(); c.roundRect(x0, y - 0.025 * s, x1 - x0, 0.05 * s, 0.01 * s); c.fill(); wl(c, 0.006 * s, C.line); c.stroke();
  c.fillStyle = '#e8c14a'; c.beginPath(); c.roundRect(m - 0.09 * s, y - 0.05 * s, 0.18 * s, 0.1 * s, 0.02 * s); c.fill(); wl(c, 0.007 * s, C.line); c.stroke();
  c.fillStyle = '#c23a3a'; c.beginPath(); c.roundRect(m - 0.045 * s, y - 0.025 * s, 0.09 * s, 0.05 * s, 0.01 * s); c.fill(); c.fillStyle = '#f6e6a8'; for (const d of [-0.065, 0.065]) { c.beginPath(); c.arc(m + d * s, y, 0.012 * s, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(255,255,230,.7)'; c.fillRect(m - 0.08 * s, y - 0.045 * s, 0.05 * s, 0.01 * s); c.restore(); }; }
SHOT.c09_s026 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 2.04]); cityLight(); GYM_IN.Ey = 540;
  if (i === 0) {
    const up = EASE.out(seg(lt, 0.0, 0.3)), pD = cityPlace(1900, 250, true);
    const D = townFig('dex13', pD.x, pD.y, SA * pD.k, Object.assign({}, TOWN_Q, { hFx: lerp(0.1, 0.2, up), hFy: lerp(-0.6, -0.98, up), hBx: lerp(0.0, -0.16, up), hBy: lerp(-0.6, -0.98, up), tilt: -0.08 }), { h: KS, yaw: 0.45, emo: 'joy', pose: { gloves: 'dex' } }); D.after = beltAfter(D, up);
    const pF = cityPlace(1350, 80), Fa = townFig('dex_father', pF.x, pF.y, SA * pF.k, Object.assign({}, TOWN_Q, { hFx: 0.2, hFy: -0.82, hBx: 0.18, hBy: -0.8, tilt: 0.04 }), { yaw: 0.4, emo: 'joy', phone: 'F' });
    const pP = cityPlace(2500, 120), Ps = townFig('passer:21', pP.x, pP.y, SA * pP.k, Object.assign({}, TOWN_Q, { hFx: 0.12, hFy: -0.62 + 0.04 * Math.abs(Math.sin(lt * 14)), hBx: 0.14, hBy: -0.62 }), { mir: true, yaw: 0.4, emo: 'joy' });
    camTo({ x: 1720, y: 420, z: 1.35 });
    if (reg('s026', [['dex', D], ['father', Fa], ['passer', Ps]], { noClash: true, noBalance: true })) return;
    cityBG(g, T); drawFigs(g, [D, Ps], T); cityFG(g, T, { ropes: true }); drawFigs(g, [Fa], T);
    for (const t0 of [0.3, 0.9, 1.5]) flashWhite(g, 0.5 * Math.max(0, 1 - (lt - t0) / 0.08) * (lt > t0 ? 1 : 0)); finish(lt, T, 0); return; }
  // the promoter (a passer in a suit, clipboard) runs a finger down a list; the father on the phone over his shoulder; slightly above
  const pP = cityPlace(800, 100), Pr = townFig('passer:33', pP.x, pP.y, SA * pP.k, Object.assign({}, TOWN_Q, { lean: 0.1, hFx: 0.22, hFy: -0.6, hBx: 0.24, hBy: -0.62 - 0.08 * seg(lt, 0.3, 1.8), tilt: 0.18 }), { yaw: 0.45, emo: 'look' });
  Pr.pal = TPAL('#2a2e3a', '#1a1d26', '#a0a8c0'); Pr.after = c => { const h = figWorld(Pr, realHand(Pr.pose, 'handF')), s = Pr.s; c.save(); c.translate(h.x, h.y); c.rotate(-0.3); c.fillStyle = '#8a6a44'; c.fillRect(-0.06 * s, -0.12 * s, 0.13 * s, 0.17 * s); c.fillStyle = '#f4f2ea'; c.fillRect(-0.05 * s, -0.1 * s, 0.11 * s, 0.14 * s); c.fillStyle = 'rgba(40,40,60,.6)'; for (let k = 0; k < 7; k++) c.fillRect(-0.04 * s, -0.085 * s + k * 0.018 * s, 0.08 * s, 0.005 * s); c.restore(); };
  const pF = cityPlace(1160, 160), Fa = townFig('dex_father', pF.x, pF.y, SA * pF.k, Object.assign({}, TOWN_Q, { hFx: 0.1, hFy: -0.8, hBx: 0.05, hBy: -0.45, tilt: 0.06 }), { mir: true, yaw: 0.35, emo: 'look', phone: 'F', pose: { faceFn: faceTalk('smug', Math.abs(Math.sin(lt * 9)) * 0.5, Math.round(lt * 30)) } });
  camTo({ x: 980, y: 470, z: 1.7 });
  if (reg('s027', [['promoter', Pr], ['father', Fa]], { noClash: true, noBalance: true })) return;
  cityBG(g, T); drawFigs(g, [Fa, Pr], T); cityFG(g, T, { ropes: false }); finish(lt, T, 0);
};
// ---------------------------------------------------------------- s028: snap zoom: her hands and the letter; the heading
SHOT.c09_s028 = (tl, sh, T) => {
  if (reg('s028', [], {})) return; G4.mood = 'evening'; gymLight(); camTo({ x: 960, y: 540, z: 1 }); gymBG(g, T, { kit: false, dof: 30 });
  const z = lerp(0.8, 1.0, EASE.out(seg(tl, 0, 0.12))); g.setTransform(z, 0, 0, z, 960 * (1 - z), 540 * (1 - z)); g.fillStyle = 'rgba(14,8,6,.4)'; g.fillRect(-200, -200, W + 400, H + 400);
  g.save(); g.translate(960, 560); g.rotate(-0.04); g.fillStyle = '#f4efe2'; g.fillRect(-520, -300, 1040, 600); g.strokeStyle = C.line; g.lineWidth = 5; g.strokeRect(-520, -300, 1040, 600);
  g.fillStyle = 'rgba(60,50,40,.35)'; for (let k = 0; k < 8; k++) g.fillRect(-440, 40 + k * 30, 880 - (k % 3) * 120, 8); g.restore();
  nanaHand(g, 460, 800, 300, 0.25, {}); nanaHand(g, 1460, 800, 300, -0.25, {}); g.setTransform(1, 0, 0, 1, 0, 0);
  popText(g, 'CITY TITLE FIGHT', 960, 380, seg(tl, 0.06, 0.2) + 0.001, 96, '#1a1414'); popText(g, 'IN THREE WEEKS', 960, 470, seg(tl, 0.2, 0.32) + 0.001, 64, '#2a1a14'); popText(g, 'DEX VS. KIRITO', 960, 570, seg(tl, 0.32, 0.46) + 0.001, 92, '#b0201c');
  finish(tl, T, 0.45);
};
// ---------------------------------------------------------------- s029: the doctor's office: the eye chart; a chalk boxer's head, one eye crossed out; a chalk licence card stamped DENIED
function chalkHead(ctx, cx, cy, r, u, seed) { chalk(ctx, chalkArc(cx, cy, r, 0, 7, 30), u, 8, seed); chalk(ctx, [P(cx - r * 0.7, cy + r * 0.75), P(cx - r * 0.9, cy + r * 1.6)], u, 8, seed + 1); chalk(ctx, [P(cx + r * 0.7, cy + r * 0.75), P(cx + r * 0.9, cy + r * 1.6)], u, 8, seed + 2);
  chalk(ctx, chalkArc(cx + r * 1.0, cy + r * 0.2, r * 0.32, 0, 7, 14), u, 8, seed + 3); }   // + a glove at the cheek
function chalkStamp(ctx, txt, x, y, k, rot = -0.12, col = '255,90,80') { if (k <= 0) return; const s = 1 + 1.4 * (1 - EASE.out(clamp(k * 3, 0, 1))); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 4, 0, 1);
  ctx.strokeStyle = `rgba(${col},.95)`; ctx.lineWidth = 9; ctx.font = '900 92px Inter, sans-serif'; const w = ctx.measureText(txt).width + 60; ctx.strokeRect(-w / 2, -70, w, 120); ctx.fillStyle = `rgba(${col},.95)`; ctx.textAlign = 'center'; ctx.fillText(txt, 0, 22); ctx.restore(); }
SHOT.c09_s029 = (tl, sh, T) => {
  if (reg('s029', [], {})) return; hospLight(); camTo({ x: lerp(980, 1000, tl / 4.34), y: 470, z: lerp(1.25, 1.4, EASE.io(tl / 4.34)) }); docBG(g, T); docFG(g, T);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(10,14,20,.45)'; g.fillRect(0, 0, W, H);
  chalkHead(g, 560, 420, 120, seg(tl, 0.2, 0.9), 300); chalk(g, chalkArc(520, 400, 18, 0, 7, 10), seg(tl, 0.7, 0.9), 7, 310); chalk(g, chalkArc(600, 400, 18, 0, 7, 10), seg(tl, 0.7, 0.9), 7, 311);
  chalk(g, [P(575, 375), P(625, 425)], seg(tl, 1.3, 1.45), 9, 312); chalk(g, [P(625, 375), P(575, 425)], seg(tl, 1.45, 1.6), 9, 313);
  chalk(g, [P(1180, 300), P(1600, 300), P(1600, 560), P(1180, 560), P(1180, 300)], seg(tl, 1.0, 1.5), 8, 320); chalkWord(g, 'BOXING LICENCE', 1390, 360, 40, seg(tl, 1.4, 1.7));
  chalk(g, chalkArc(1260, 460, 46, 0, 7, 16), seg(tl, 1.5, 1.8), 6, 321); for (let k = 0; k < 3; k++) chalk(g, [P(1340, 430 + k * 34), P(1560, 430 + k * 34)], seg(tl, 1.6 + k * 0.1, 1.8 + k * 0.1), 5, 322 + k);
  chalkStamp(g, 'DENIED', 1390, 450, seg(tl, 2.6, 3.0)); capText(g, 'OHIO ADMINISTRATIVE CODE 3773-4-02', seg(tl, 0.2, 1.4));
  finish(tl, T, 0.2);
};
// ---------------------------------------------------------------- s030: below him; two chalk X marks scratch over the wrap, one per eye
SHOT.c09_s030 = (tl, sh, T) => {
  eve(2); gymLight(); lowCam(); const K = k17({ tilt: 0.04 }, { faceFn: faceWrap('bandGrim') }, KX5 - 60); const hd = figWorld(K, rigHead(K.pose));
  camTo({ x: hd.x, y: hd.y + 140, z: 2.8 });
  if (reg('s030', [['kirito', K]], { noFacing: true })) return;
  gymBG(g, T, { kit: false, dof: 14 }); drawFigs(g, [K], T); g.setTransform(1, 0, 0, 1, 0, 0);
  const e1 = W2S(figWorld(K, add(rigHead(K.pose), P(0.0, -0.01)))), e2 = W2S(figWorld(K, add(rigHead(K.pose), P(0.065, -0.01)))), r = 26;
  for (const [e, t0, sd] of [[e1, 0.3, 400], [e2, 0.75, 410]]) { chalk(g, [P(e.x - r, e.y - r), P(e.x + r, e.y + r)], seg(tl, t0, t0 + 0.12), 9, sd); chalk(g, [P(e.x + r, e.y - r), P(e.x - r, e.y + r)], seg(tl, t0 + 0.12, t0 + 0.24), 9, sd + 1); }
  finish(tl, T); GYM_IN.Ey = 540;
};
// ---------------------------------------------------------------- s031: the doctor shines a penlight into a blank chalk silhouette; FORFEIT slams down
SHOT.c09_s031 = (tl, sh, T) => {
  hospLight(); const p = hpPlace(760, 60), D = townFig('passer:44', p.x, p.y, SA * p.k, Object.assign({}, TOWN_Q, { lean: 0.08, hFx: 0.29, hFy: -0.7, hBx: 0.08, hBy: -0.46 }), { yaw: 0.4, emo: 'look', armFOver: true }); D.par = p.par; D.pal = TPAL('#f2f2f0', '#c8ccd0', '#ffffff');
  camTo({ x: 1000, y: 470, z: 1.35 });
  if (reg('s031', [['doctor', D]], { noBalance: true })) return;
  docBG(g, T); drawFigs(g, [D], T); const h = W2S(figWorld(D, realHand(D.pose, 'handF')), D.par);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(h.x, h.y); g.rotate(-0.1); g.fillStyle = '#c8ccd4'; g.fillRect(-10, -6, 60, 12); g.strokeStyle = C.line; g.lineWidth = 3; g.strokeRect(-10, -6, 60, 12); g.fillStyle = '#fffbe0'; g.fillRect(46, -5, 6, 10); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,250,220,.35)'; g.beginPath(); g.moveTo(h.x + 50, h.y - 5); g.lineTo(h.x + 340, h.y - 70); g.lineTo(h.x + 340, h.y + 40); g.closePath(); g.fill(); g.restore();
  const cx = h.x + 400, cy = h.y - 20; chalkHead(g, cx, cy, 90, seg(tl, 0, 0.4), 500); chalk(g, [P(cx - 60, cy + 150), P(cx - 90, cy + 380)], seg(tl, 0.2, 0.5), 8, 510); chalk(g, [P(cx + 60, cy + 150), P(cx + 90, cy + 380)], seg(tl, 0.2, 0.5), 8, 511);
  docFG(g, T); chalkStamp(g, 'FORFEIT', 960, 300, seg(tl, 1.05, 1.4), -0.08); finish(tl, T, 0.2);
};
// ---------------------------------------------------------------- s032: the street: NANA'S BOXING flickers and dies; a chalk line crosses it out; passers don't look up
SHOT.c09_s032 = (tl, sh, T) => {
  const P1 = walkFig('passer:3', 260, FL + 100, SA * 1.08, 'walk', tl, { yaw: 0.2 }), P2 = walkFig('passer:8', 1600, FL + 120, SA * 1.1, 'walk_slow', tl + 1, { mir: true, yaw: 0.2 });
  camTo({ x: 1000, y: 260, z: 0.95 });
  if (reg('s032', [['passer', P1], ['passer2', P2]], { noClash: true })) return;
  const dead = tl > 0.9, fl = dead ? 1 : (Math.sin(tl * 47) > 0.2 ? 0 : 1);
  gymExtLight({}); gymExtBG(g, tl + 3, { flicker: 1 }); drawFigs(g, [P2, P1], tl); gymExtFG(g, tl + 3, {});
  const a = W2S(P(540, -60)), b = W2S(P(1540, 120)); g.setTransform(1, 0, 0, 1, 0, 0); if (fl) { g.fillStyle = `rgba(8,6,14,${dead ? 0.62 : 0.4})`; g.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); }
  chalk(g, [P(a.x - 40, b.y + 10), P(b.x + 40, a.y - 10)], seg(tl, 1.1, 1.5), 12, 600); finish(tl, T);
};
// ---------------------------------------------------------------- s033: from slightly above: the father ends the call, pockets the phone, smooths his coat
SHOT.c09_s033 = (tl, sh, T) => {
  cityLight(); GYM_IN.Ey = 540; const pk = EASE.io(seg(tl, 0.3, 0.7)), sm = EASE.io(seg(tl, 0.8, 1.2)) * (1 - EASE.io(seg(tl, 1.25, 1.45)));
  const pF = cityPlace(1060, 160), Fa = townFig('dex_father', pF.x, pF.y, SA * pF.k, Object.assign({}, TOWN_Q, { hFx: lerp(0.1, 0.04, pk), hFy: lerp(-0.8, -0.5, pk) + 0.06 * sm, hBx: 0.05 + 0.06 * sm, hBy: -0.45 - 0.08 * sm, tilt: 0.04 }), { mir: true, yaw: 0.35, emo: 'smug', phone: pk < 0.6 ? 'F' : undefined });
  camTo({ x: pF.x - 60, y: pF.y - 420, z: 2.1 });
  if (reg('s033', [['father', Fa]], { noBalance: true })) return;
  cityBG(g, T); drawFigs(g, [Fa], T); cityFG(g, T, { ropes: false }); finish(tl, T, 0);
};
// ---------------------------------------------------------------- s034: callback (c03): the doctor holds up five fingers; Nana from behind on the too-big plastic chair; Kirito (13) in bed
SHOT.c09_s034 = (tl, sh, T) => {
  hospLight(); const B = HOSP.bed, pp = hpPlace(860, 180, B.top - 4);
  const K = townFig('kirito13', pp.x, pp.y, SA * pp.k, Object.assign({}, { hx: 0, hy: -0.04, lean: -0.22, fFx: 0.42, fFy: -0.02, fBx: 0.44, fBy: -0.01, hFx: 0.14, hFy: -0.22, hBx: 0.18, hBy: -0.2, tilt: -0.04, dy: 0 }), { yaw: 0.3, pose: { headFx: bandageFx({}), faceFn: faceBand('bandGrim'), plaster: 'cheekStars' } }); K.par = pp.par;
  const up = EASE.out(seg(tl, 0.2, 0.45)), pd = hpPlace(1250, 40), D = townFig('passer:44', pd.x, pd.y, SA * pd.k, Object.assign({}, TOWN_Q, { hFx: 0.14, hFy: lerp(-0.46, -0.82, up), hBx: 0.08, hBy: -0.46 }), { mir: true, yaw: 0.35, emo: 'look', pose: { faceFn: faceTalk('calm', Math.abs(Math.sin(tl * 9)) * 0.5, Math.round(tl * 30)) } }); D.par = pd.par; D.pal = TPAL('#f2f2f0', '#c8ccd0', '#ffffff');
  D.after = c => { if (up < 0.5) return; const h = figWorld(D, realHand(D.pose, 'handF')), s = D.s; c.fillStyle = C.line; for (let k = 0; k < 5; k++) { const a = -2.2 + k * 0.32; c.beginPath(); c.ellipse(h.x + Math.cos(a) * 0.05 * s, h.y + Math.sin(a) * 0.05 * s, 0.009 * s, 0.024 * s, a + Math.PI / 2, 0, 7); c.fill(); } };
  camTo({ x: 1020, y: 520, z: 1.35 });
  if (reg('s034', [['kirito', K], ['doctor', D]], { noClash: true, noBalance: true })) return;
  hospBG(g, T); drawFigs(g, [K], T); g.setTransform(1, 0, 0, 1, 0, 0); hospBlanket(g, T, 900); drawFigs(g, [D], T);
  const N = nanaF(0, 0, 1, { back: true, aid: false, q: Object.assign({}, NSIT, { lean: 0.05, tilt: 0.04 }) }); N.pose.legs = false; Object.assign(N, { x: 470, y: 1330, s: 1000 * 0.76, screen: true, blur: 6, lk: 0.5 });
  g.save(); g.filter = 'blur(6px)'; g.fillStyle = '#e07a2a'; g.beginPath(); g.roundRect(230, 860, 480, 260, 30); g.fill(); g.restore(); drawFigs(g, [N], T, { rays: false }); hospFG(g, T); finish(tl, T, 0.2);
};
// ---------------------------------------------------------------- s035: the gym's wall calendar flips its months, each crossed out except the last; Kirito skips out of focus behind
SHOT.c09_s035 = (tl, sh, T) => {
  G4.mood = 'evening'; gymLight(); const K = kirSkip(17, 600, 300, tl, 2.2, {}); K.blur = 6;
  camTo({ x: 900, y: 520, z: 1.3 });
  if (reg('s035', [['kirito', K]], { noBalance: true })) return;
  gymBG(g, T, { kit: false, dof: 8 }); drawFigs(g, [K], T); g.setTransform(1, 0, 0, 1, 0, 0);
  const n = Math.min(11, Math.floor(seg(tl, 0.1, 2.0) * 11.99)), MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'], last = n >= 11;
  const cx = 1380, cy = 520; wl(g, 3, 'rgba(40,30,20,.8)'); line2(g, cx - 80, cy - 300, cx, cy - 380); line2(g, cx + 80, cy - 300, cx, cy - 380); g.fillStyle = '#8a8a90'; g.beginPath(); g.arc(cx, cy - 380, 8, 0, 7); g.fill(); g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; g.fillStyle = '#f4efe2'; g.fillRect(cx - 260, cy - 300, 520, 620); g.restore();
  g.fillStyle = '#b8342e'; g.fillRect(cx - 260, cy - 300, 520, 110); g.fillStyle = '#fff'; g.font = '800 80px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(MON[(n + 1) % 12], cx, cy - 212);
  g.fillStyle = '#2a2420'; g.font = '600 28px Inter, sans-serif'; for (let d = 0; d < 31; d++) g.fillText(String(d + 1), cx - 210 + (d % 7) * 70, cy - 130 + Math.floor(d / 7) * 82);
  if (!last) { wl(g, 16, 'rgba(200,30,30,.9)'); line2(g, cx - 230, cy - 170, cx + 230, cy + 300); line2(g, cx + 230, cy - 170, cx - 230, cy + 300); }
  else { chalk(g, chalkArc(cx - 210 + 6 * 70, cy - 140 + 4 * 82, 40, 0, 7, 20), seg(tl, 2.1, 2.5), 7, 760); }
  const fp = (seg(tl, 0.1, 2.0) * 11.99) % 1; if (!last && fp < 0.5) { g.save(); g.translate(cx, cy - 300); g.scale(1, 1 - fp * 2); g.fillStyle = '#e8e2d2'; g.fillRect(-260, 0, 520, 620); g.restore(); }
  finish(tl, T, 0.45);
};
