// c08: rain on the gym's street; Dex and his two friends under the cleaners' awning; one punch; Nana; the hospital; the field; the
// quiet week. Street on the lead's c02 exterior in a night-rain version (set_rain.js); the gym is the lead's set (night).
// Sonar curve: c08 grows to 0.45 (the quiet-week rings at every source).
const SFX = {"c08_s001": [[0, "rain", 0], [0, "street", -8], [0.3, "car_pass", -6], [0.2, "cane", -6], [0.75, "cane", -8], [1.3, "cane", -8], [0.5, "step", -14], [1.0, "step", -14], [1.5, "step", -14], [0.9, "laugh", -20]], "c08_s002": [[0, "rain", -2], [0.1, "cane", -8], [0.3, "step", -12], [0.55, "cloth", -12], [0.6, "sonar_ping", -14], [0.95, "pop", -26]], "c08_s003": [[0, "rain", -4], [0, "awning", -6], [0.3, "cloth", -14], [2.2, "pocket", -14]], "c08_s004": [[0, "rain", -6], [0.3, "cane", 0], [0.72, "cane", 0], [0.5, "drip", -10], [1.15, "laugh", -4], [1.6, "laugh", -6], [1.2, "cloth", -12]], "c08_s006": [[0, "rain", -6], [0.05, "paper", -4], [0.35, "paper", -4], [0.4, "cloth", -6], [0.7, "paper", -6], [1.2, "paper", -8], [1.8, "paper", -8], [2.4, "laugh", -16]], "c08_s007": [[0, "rain", -8], [0.4, "grip_creak", -2], [0.75, "knuckles_creak", -4], [0.9, "drip", -12]], "c08_s008": [[0, "rain", -14], [0.0, "cane", 0], [0.32, "cane", -6], [0.62, "cane", -10], [0.5, "step", -6], [0.7, "slip", -10], [0.05, "slowmo_whoosh", -16]], "c08_s009a": [[0, "rain", -10], [0.3, "cloth", -4], [0.5, "swish_big", -4]], "c08_s009b": [[0, "rain", -10], [0.0, "swish_big", -2], [0.05, "slip", -6], [0.1, "step", -10]], "c08_s009c": [[0, "swish", -4], [0.06, "swish_big", -4], [0.12, "jaw_crack", 0], [0.13, "punch_toon", -6]], "c08_s009d": [[0, "rain", -6], [0.2, "body_on", 0], [0.22, "bonk", -10], [0.4, "slide_down", -4], [0.6, "cloth", -10]], "c08_s009e": [[0, "rain", -2], [0.05, "step_run", -6], [0.3, "step_run", -8], [0.5, "drip", -10], [0.2, "breath", -10]], "c08_s010": [[0, "replay_impact", -4], [0.05, "hard_cut_silence"], [1.15, "chalk", -4], [2.3, "jaw_crack", -10], [2.85, "jaw_crack", -10]], "c08_s012": [[0, "rain", -14], [0, "room_tone", -4], [0.3, "drip", -6], [0.9, "drip", -6], [1.5, "drip", -6]], "c08_s013": [[0, "room_tone", -4], [0, "rain", -16], [0.2, "cloth", -14], [1.4, "breath", -12]], "c08_s014": [[0, "room_tone", -4], [0, "rain", -16], [1.75, "cloth", -12], [2.1, "pat", -14], [2.25, "pat", -14]], "c08_s015": [[0, "heart_monitor", -8], [0, "room_tone", -6], [0.4, "paper", -8], [0.7, "rustle", -10], [1.0, "cloth", -10], [2.0, "hum", -14], [2.9, "envelope", -4], [3.2, "beep", -20]], "c08_s017": [[0, "crickets", -4], [0.3, "squeak", -14], [0.95, "chalk", -6], [1.46, "gavel", 0], [3.0, "wind_gust", -4], [3.1, "dust", -8]], "c08_s018": [[0, "room_tone", -4], [0.1, "broom", -6], [0.5, "broom", -8], [0.9, "bag_thud", -10], [1.3, "broom", -8], [1.6, "bag_thud", -12], [2.0, "broom", -10], [0, "rain", -18], [2.3, "radio", -30], [2.35, "hard_cut_silence"], [2.4, "room_tone", -6], [2.5, "dust", -16], [4.2, "rain", -18], [4.55, "drip", -4], [5.25, "dryer", -6], [5.95, "hum", -8], [6.65, "chain_creak", -6], [7.3, "siren", -10]]};
// lower caption (copied from c02/shots.js, not included here)
function capText(ctx, txt, k, x = 140, y = 930) {   // a quiet lower caption, typed on letter by letter (FIVE YEARS EARLIER)
  if (k <= 0) return; const n = Math.ceil(txt.length * clamp(k * 1.6, 0, 1)), a = clamp(k * 5, 0, 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 54px "Helvetica Neue", Helvetica, "DejaVu Sans", Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.globalAlpha = a; ctx.fillStyle = '#7b4ae0'; ctx.fillRect(x - 24, y - 50, 8, 62);
  ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(8,6,14,.85)'; ctx.strokeText(txt.slice(0, n), x, y); ctx.fillStyle = '#f4efe6'; ctx.fillText(txt.slice(0, n), x, y);
  ctx.restore();
}

const SONAR_C8 = 0.45;
const KSLEEVE = ['#8a58e6', '#6a3cc4', '#3e2184', '#7a4ad8', '#40228a', 'rgba(30,10,60,.35)', 'rgba(230,210,255,.12)', 'rgba(20,8,40,.6)'];   // Kirito's purple hoodie sleeve for hand()
const KS = AGEH(17);                         // Kirito at 17 (townFig 'kirito13' scaled up)
const DEXQ = { hy: -0.455, lean: -0.02, fFx: -0.08, fBx: 0.1, hFx: -0.02, hFy: -0.44, hBx: 0.02, hBy: -0.44, tilt: -0.03 };   // hands in the hoodie pocket
const FGUARD = { hy: -0.4, lean: 0.1, fFx: -0.12, fBx: 0.16, hFx: 0.15, hFy: -0.64, hBx: 0.19, hBy: -0.66, tilt: 0.02 };   // street guard (bare fists)
const KGUARD = { hy: -0.39, lean: 0.07, fFx: -0.13, fBx: 0.15, hFx: 0.14, hFy: -0.66, hBx: 0.2, hBy: -0.69, tilt: 0.0 };
// close-up framing on a body point (copied from c07)
function closeOn(F0, loc, S, sx = 960, sy = 540) { const F = Object.assign({}, F0, { s: S, screen: true }); const w = P(loc.x * (F.mir ? -1 : 1) * S, loc.y * S); F.x = sx - w.x; F.y = sy - w.y; return F; }
const STR = { awnL: -330, dex: 40, fr1: -160, fr2: 210, kStop: 700 };   // street spots (world x, pavement y 900)

// ---- people on the street ----
function kirSt(x, q, o = {}) { return townFig('kirito13', x, FL, SA, q, Object.assign({ h: KS, mir: true, yaw: 0.3 }, o, { pose: Object.assign(KFACE(o.emo8 || 'bandFlat', o.v || 0, o.f || 0), o.pose || {}) })); }
function kirWalk(x0, t, o = {}) { return walkFig('kirito13', x0, FL, SA, 'walk', t, Object.assign({ h: KS, mir: true, yaw: 0.3, speed: KS * 0.8, pose: KFACE('bandFlat') }, o)); }
function dexSt(x, q = {}, o = {}) { return townFig('dex13', x, FL, SA, Object.assign({}, DEXQ, q), Object.assign({ h: KS, yaw: 0.35, emo: 'smug', armFOver: false, armBOver: false }, o)); }
function frSt(i, x, q = {}, o = {}) { return townFig(i ? 'friend2' : 'friend1', x, FL, SA, Object.assign({}, TOWN_Q, q), Object.assign({ h: AGE_S[17], yaw: 0.35, emo: 'smug' }, o)); }
// the white cane from the front hand to the ground (tip sweeps); o.tip forces the tip point (world)
function caneAfter(F, t, o = {}) { return c => { const d = F.mir ? -1 : 1, hA = figWorld(F, realHand(F.pose, 'handF')), hB2 = figWorld(F, realHand(F.pose, 'handB')), h = o.tip || (hA.x * d >= hB2.x * d) ? hA : hB2;
  const tip = o.tip || P(h.x + d * (0.34 * F.s + Math.sin(t * 5.2) * 0.1 * F.s), FL - 3);
  wl(c, 0.024 * F.s, C.line); line2(c, h.x, h.y, tip.x, tip.y); wl(c, 0.013 * F.s, '#f4f2ec'); line2(c, h.x, h.y, lerp(h.x, tip.x, 0.86), lerp(h.y, tip.y, 0.86));
  wl(c, 0.013 * F.s, '#d02a2a'); line2(c, lerp(h.x, tip.x, 0.86), lerp(h.y, tip.y, 0.86), tip.x, tip.y);
  wl(c, 0.004 * F.s, 'rgba(255,200,140,.7)'); line2(c, h.x + 2, h.y, lerp(h.x, tip.x, 0.84) + 2, lerp(h.y, tip.y, 0.84)); }; }
function umbrellaAfter(F) { return c => { const h = figWorld(F, realHand(F.pose, 'handF')), s = F.s, top = P(h.x + 0.02 * s, h.y - 0.5 * s), R = 0.42 * s;
  wl(c, 0.014 * s, C.line); line2(c, h.x, h.y + 0.04 * s, top.x, top.y);
  c.beginPath(); c.moveTo(top.x - R, top.y + 0.13 * s); c.bezierCurveTo(top.x - R, top.y - 0.16 * s, top.x + R, top.y - 0.16 * s, top.x + R, top.y + 0.13 * s);
  for (let k = 0; k < 4; k++) { const x0 = top.x + R - k * R / 2, x1 = x0 - R / 2; c.quadraticCurveTo((x0 + x1) / 2, top.y + 0.07 * s, x1, top.y + 0.13 * s); }
  c.closePath(); c.fillStyle = '#20283a'; c.fill(); wl(c, 0.012 * s, C.line); c.stroke();
  wl(c, 0.006 * s, 'rgba(10,12,20,.8)'); for (const k of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(top.x, top.y - 0.1 * s); c.quadraticCurveTo(top.x + k * R * 0.9, top.y - 0.05 * s, top.x + k * R, top.y + 0.1 * s); c.stroke(); }
  c.fillStyle = 'rgba(255,190,120,.28)'; c.beginPath(); c.ellipse(top.x + 0.14 * s, top.y - 0.04 * s, 0.16 * s, 0.04 * s, -0.15, 0, 7); c.fill();
  wl(c, 0.016 * s, C.line); line2(c, top.x, top.y - 0.11 * s, top.x, top.y - 0.16 * s);
  for (let k = 0; k < 5; k++) { const ph = (performance.now ? 0 : 0) + ((k * 0.37 + F.x * 0.001) % 1); c.fillStyle = 'rgba(210,225,255,.7)'; c.beginPath(); c.arc(top.x - R + k * R / 2, top.y + 0.15 * s + ph * 0.3 * s, 0.006 * s, 0, 7); c.fill(); } }; }
function sugarAfter(F, shake) { return c => { const h = figWorld(F, realHand(F.pose, 'handF')), s = F.s, a = -0.4 + 0.5 * Math.sin(shake);
  c.save(); c.translate(h.x, h.y - 0.02 * s); c.rotate(a); c.fillStyle = '#f2efe6'; c.fillRect(-0.025 * s, -0.07 * s, 0.05 * s, 0.08 * s); wl(c, 0.004 * s, C.line); c.strokeRect(-0.025 * s, -0.07 * s, 0.05 * s, 0.08 * s);
  c.fillStyle = '#c23a3a'; c.fillRect(-0.025 * s, -0.045 * s, 0.05 * s, 0.012 * s); c.restore(); }; }
const streetCam = (x, y, z) => camTo({ x, y, z });
function streetShot(T, figs, o = {}) { rainLight(); rainBG(g, T, o); rainRefl(g, figs.filter(F => !F.noRefl), T); drawFigs(g, figs, T); rainFG(g, T, o); }

// ---------------------------------------------------------------- s001: wide track, rain; Kirito walks home with his white cane
SHOT.c08_s001 = (tl, sh, T) => {
  streetCam(lerp(1050, 880, EASE.io(tl / 2.1)), 520, 0.72);
  const K = kirWalk(1700, tl); K.after = caneAfter(K, tl);
  const P1 = walkFig('passer:12', 380, FL + 70, SA * 1.08, 'walk', tl + 0.7, { yaw: 0.25, speed: 1.15 }); P1.y = FL + 70; P1.after = umbrellaAfter(P1);
  const D = dexSt(STR.dex, {}, { emo: 'look' }), F1 = frSt(0, STR.fr1, {}, { emo: 'joy' }), F2 = frSt(1, STR.fr2, { tilt: -0.04 }, { mir: true, emo: 'joy' });
  for (const F of [D, F1, F2]) { F.lk = 0.55; }
  if (reg('s001', [['kirito', K], ['passer', P1], ['dex', D]], { noClash: true, noBalance: true })) return;
  streetShot(T, [F1, D, F2, P1, K]); finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s002: push in to the ear; he stops; a voice ahead (ring from the left)
SHOT.c08_s002 = (tl, sh, T) => {
  const st = EASE.out(seg(tl, 0, 0.5)), tilt = EASE.io(seg(tl, 0.7, 1.2));
  const K = kirSt(STR.kStop, Object.assign({}, TOWN_Q, { hy: -0.45, lean: 0.03 - 0.02 * tilt, fFx: -0.07, fBx: 0.08, hFx: 0.16, hFy: -0.47, hBx: 0.04, hBy: -0.43, tilt: -0.12 * tilt }), { emo8: 'bandFlat' });
  K.after = caneAfter(K, 0.3);
  const hd = figWorld(K, rigHead(K.pose)), u = EASE.io(seg(tl, 0, 2.9));
  camTo({ x: lerp(hd.x + 60, hd.x + 10, u), y: lerp(hd.y + 260, hd.y + 10, u), z: lerp(1.5, 3.6, u) });
  if (reg('s002', [['kirito', K]], { noBalance: true })) return;
  streetShot(T, [K], { near: 0.5 });
  const ear = W2S(figWorld(K, add(rigHead(K.pose), P(0.02, 0.01))));
  for (let k = 0; k < 2; k++) pulseRing(g, ear.x - 900, ear.y, tl - 0.6 - k * 0.35, 30, 900, '255,190,140', 1, 1.0);
  finish(tl, T, 0.6); capText(g, 'THREE MONTHS BEFORE THE FIGHT', seg(tl, 0.1, 1.3));
};
// ---------------------------------------------------------------- s003: Dex under the awning, hands in his pockets: "Look who's out."
SHOT.c08_s003 = (tl, sh, T) => {
  const v = lipAt('c08_s003', 'dex', tl), f = Math.round(tl * 30);
  const D = dexSt(STR.dex, { tilt: -0.03 + 0.02 * Math.sin(tl * 2) }, { pose: { faceFn: faceTalk('smug', v, f) }, yaw: 0.5 });
  const F1 = frSt(0, STR.fr1, { lean: 0.05 }, { emo: 'joy' }), F2 = frSt(1, STR.fr2, { hFx: 0.02, hFy: -0.56, hBx: -0.02, hBy: -0.55 }, { mir: true, emo: 'look', armFOver: true, armBOver: true });
  const hd = figWorld(D, rigHead(D.pose)); camTo({ x: hd.x + 40, y: hd.y + 170, z: 1.85 });
  if (reg('s003', [['dex', D], ['friend1', F1], ['friend2', F2]], { noClash: true })) return;
  streetShot(T, [F1, F2, D], { near: 0.6 }); finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s004: insert: the cane taps flat wet pavement twice; then s005: the friends laugh anyway
SHOT.c08_s004 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 1.1]);
  if (i === 0) {
    const K = kirSt(STR.kStop, Object.assign({}, TOWN_Q, { hy: -0.45, fFx: -0.07, fBx: 0.08, hFx: 0.2, hFy: -0.46 }));
    const taps = [0.3, 0.72], tp = taps.reduce((a, c) => a + (lt > c ? 1 : 0), 0), sw = Math.sin(lt * 9) * 0.04 * (1 - seg(lt, 0.25, 0.3));
    const lift = Math.max(0, Math.sin(clamp((lt - 0.05) / 0.67, 0, 1) * Math.PI * 2)) * 18;
    const tip = P(STR.kStop - (0.42 + sw) * K.s, FL - 3 - lift); K.after = caneAfter(K, 0, { tip });
    camTo({ x: tip.x + 170, y: FL - 45, z: 5.4 });
    if (reg('s004', [['kirito', K]], { noBalance: true })) return;
    streetShot(T, [K], { near: 0.3 });
    const s = W2S(tip); for (const c of taps) { pulseRing(g, s.x, s.y, lt - c, 6, 140, '255,210,160', 1, 0.5, 0.25); if (lt > c && lt < c + 0.18) { g.setTransform(1, 0, 0, 1, 0, 0); const k = (lt - c) / 0.18; for (let d = 0; d < 7; d++) { const a = -Math.PI * (0.15 + 0.7 * d / 6); g.fillStyle = `rgba(220,230,255,${0.8 * (1 - k)})`; g.beginPath(); g.arc(s.x + Math.cos(a) * 60 * k, s.y + Math.sin(a) * 50 * k + 40 * k * k, 4, 0, 7); g.fill(); } } }
    finish(tl, T, 0.6); return;
  }
  const L = k => 0.5 + 0.5 * Math.sin(lt * 18 + k);
  const D = dexSt(STR.dex, { tilt: -0.05 }, { emo: 'smug' });
  const F1 = frSt(0, STR.fr1, { lean: 0.12 * L(0), tilt: 0.06 * L(1), hFx: 0.29, hFy: -0.68, hBx: 0.0, hBy: -0.42 + 0.04 * L(2) }, { emo: 'joy' });
  const F2 = frSt(1, STR.fr2, { lean: -0.08 + 0.1 * L(3), tilt: -0.08 * L(4), hFx: 0.1, hFy: -0.52, hBx: 0.04, hBy: -0.5 }, { mir: true, emo: 'joy' });
  camTo({ x: STR.dex + 40, y: 560, z: 1.25 });
  if (reg('s005', [['dex', D], ['friend1', F1], ['friend2', F2]], { noClash: true })) return;
  streetShot(T, [D, F1, F2]); finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s006: a friend rattles a sugar packet at Kirito's ear; he flinches
SHOT.c08_s006 = (tl, sh, T) => {
  const v = lipAt('c08_s006', 'dex', tl), f = Math.round(tl * 30), fl = EASE.out(seg(tl, 0.32, 0.42)) * (1 - 0.6 * EASE.io(seg(tl, 1.2, 2.2)));
  const K = kirSt(STR.kStop, Object.assign({}, TOWN_Q, { hy: -0.45, hx: 0.02 * fl, hFx: 0.2, hFy: -0.46, tilt: 0.16 * fl, lean: -0.04 * fl }), { emo8: 'bandGrim' }); K.after = caneAfter(K, 0.3);
  const F1 = frSt(0, STR.kStop - 190, { lean: 0.1, hFx: 0.3, hFy: -0.8, hBx: 0.02, hBy: -0.44, tilt: 0.05 }, { pose: { faceFn: faceTalk('smug', v, f) }, armFOver: true });
  F1.after = sugarAfter(F1, tl * 40);
  const m = lerpP(figWorld(K, rigHead(K.pose)), figWorld(F1, rigHead(F1.pose)), 0.5); camTo({ x: m.x, y: m.y + 120, z: 2.3 });
  if (reg('s006', [['kirito', K], ['friend1', F1]], { noClash: true })) return;
  streetShot(T, [F1, K], { near: 0.5 });
  const pk = W2S(figWorld(F1, realHand(F1.pose, 'handF'))); for (let k = 0; k < 3; k++) pulseRing(g, pk.x, pk.y, ((tl * 3 + k / 3) % 1) * 0.6, 8, 90, '255,240,220', 1, 0.6);
  finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s007: ECU: the fist closes on the cane handle (the arm does not rise)
SHOT.c08_s007 = (tl, sh, T) => {
  const k = EASE.io(seg(tl, 0.35, 0.75)), tr = k > 0.9 ? Math.sin(tl * 60) * 0.004 : 0;
  const K = kirSt(STR.kStop, Object.assign({}, TOWN_Q, { hy: -0.45, hFx: 0.2 + tr, hFy: -0.46, hBx: -0.25, hBy: -0.3 }), { emo8: 'bandGrim' }); K.after = caneAfter(K, 0.3);
  const hW = realHand(K.pose, 'handF'), S = lerp(2200, 2350, EASE.io(tl / 1.4)), F = closeOn(K, hW, S, 980, 520);
  F.after = c => { const h = figWorld(F, realHand(F.pose, 'handF')), tip = figWorld(F, add(realHand(F.pose, 'handF'), P(0.34, 0.45))), s = F.s;
    wl(c, 0.024 * s, C.line); line2(c, h.x, h.y, tip.x, tip.y); wl(c, 0.013 * s, '#f4f2ec'); line2(c, h.x, h.y, tip.x, tip.y);
    wl(c, 0.004 * s, 'rgba(255,200,140,.7)'); line2(c, h.x + 3, h.y, tip.x + 3, tip.y);
    c.fillStyle = '#1b1b20'; c.save(); c.translate(h.x, h.y); c.rotate(Math.atan2(tip.y - h.y, tip.x - h.x)); c.fillRect(-0.03 * s, -0.016 * s, 0.07 * s, 0.032 * s); c.restore();
    // the fist closes: the hand squeezes, knuckles catch the light, drops are pressed out
    const R = 0.05 * s; c.save(); c.translate(h.x, h.y); c.scale(1 + 0.08 * k, 1 - 0.1 * k); c.fillStyle = C.line; c.beginPath(); c.arc(0, 0, R * (1.15 - 0.15 * k), 0, 7); c.fill();
    c.fillStyle = `rgba(255,190,130,${0.25 + 0.4 * k})`; for (let d = 0; d < 4; d++) { c.beginPath(); c.ellipse(-R * 0.6 + d * R * 0.4, -R * 0.75, R * 0.16, R * 0.08, 0, 0, 7); c.fill(); } c.restore();
    if (k > 0.5) { wl(c, 0.004 * s, 'rgba(255,240,220,.8)'); for (let d = 0; d < 5; d++) { const a = -2.4 + d * 0.45, r1 = R * 1.5, r2 = R * (1.8 + 0.3 * k); line2(c, h.x + Math.cos(a) * r1, h.y + Math.sin(a) * r1, h.x + Math.cos(a) * r2, h.y + Math.sin(a) * r2); } }
    for (let d = 0; d < 8; d++) { const r = rng(d + 3), u = clamp((tl - 0.5) * 1.6 - r() * 0.3, 0, 1); if (u <= 0) continue; c.fillStyle = `rgba(220,230,255,${0.8 * (1 - u)})`; c.beginPath(); c.arc(h.x + (r() - 0.5) * R * 2, h.y + R + u * 0.25 * s, 0.006 * s, 0, 7); c.fill(); } };
  rainLight(); camTo({ x: 960, y: 540, z: 1 }); rainBG(g, T, { dof: 30 }); camTo({ x: 960, y: 540, z: 1 }); drawFigs(g, [F], T, { rays: false });
  rainFG(g, T, { noWires: true, noLamp: true, noHydrant: true, near: 1 }); finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s008: ground level: the cane bounces in the puddle (slow); his feet slide into a stance
SHOT.c08_s008 = (tl, sh, T) => {
  const st = EASE.io(seg(tl, 0.2, 1.35));
  const K = kirSt(STR.kStop, Object.assign({}, TOWN_Q, { hy: lerp(-0.45, -0.4, st), fFx: lerp(-0.07, -0.15, st), fBx: lerp(0.08, 0.16, st), hFx: lerp(0.16, 0.14, st), hFy: lerp(-0.46, -0.74, st), hBx: lerp(0.05, 0.2, st), hBy: lerp(-0.44, -0.77, st), lean: 0.06 * st }));
  camTo({ x: STR.kStop - 220, y: FL - 90, z: 3.4 });
  if (reg('s008', [['kirito', K]], { noBalance: true })) return;
  streetShot(T, [K], { rain: lerp(1, 0.25, seg(tl, 0, 0.6)), near: 0.2 });
  // the cane: falls flat, bounces twice in slow motion with splash crowns
  const ph = tl / 1.5, yb = Math.abs(Math.sin(Math.min(ph * 3.2, 3) * Math.PI)) * 60 * Math.exp(-ph * 2.2), cx = STR.kStop - 330, a = 0.08 * Math.sin(ph * 8) * Math.exp(-ph * 2);
  g.save(); camSet(g, 1); g.fillStyle = `rgba(0,0,0,${0.45 - yb / 200})`; g.beginPath(); g.ellipse(cx, FL + 2, 280, 9, 0, 0, 7); g.fill(); g.restore(); g.save(); camSet(g, 1); g.translate(cx, FL - 6 - yb); g.rotate(a); wl(g, 15, C.line); line2(g, -260, 0, 260, 0); wl(g, 9, '#f2f0ea'); line2(g, -260, 0, 200, 0); wl(g, 9, '#d02a2a'); line2(g, 200, 0, 260, 0); g.fillStyle = '#1c1c22'; g.fillRect(-270, -8, 70, 16); g.restore();
  for (const c of [0.0, 0.32, 0.62]) { const s = W2S(P(cx, FL)); pulseRing(g, s.x, s.y, tl - c, 10, 220, '255,210,160', 1, 0.6, 0.2); }
  finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s009a-e: the fight (sound beats)
const FX0 = STR.kStop - 265;
const GSIT = { hx: 0, hy: -0.05, lean: -0.12, fFx: 0.26, fFy: -0.01, fBx: 0.32, fBy: -0.005, hFx: 0.19, hFy: -0.46, hBx: -0.12, hBy: -0.12, tilt: 0.12, dy: 0 };   // slumped against the wall, a hand on the jaw   // the friend's spot
let FXCAL = null;   // shift the friend so his jaw is exactly where Kirito's counter lands (computed once)
function fxCal() { if (FXCAL !== null) return FXCAL; FXCAL = 0; const { K, F } = fightFigs(1.62); const kf = figWorld(K, realHand(K.pose, 'handB')), jaw = figWorld(F, add(rigHead(F.pose), P(0.07, 0.07))); FXCAL = kf.x - jaw.x; return FXCAL; }
function fightFigs(t) {   // t: fight clock (0 = s009a start)
  const wind = EASE.io(seg(t, 0.15, 0.55)) * (1 - EASE.out(seg(t, 0.62, 0.72)));  // the friend draws the right hand back (s009a)
  const p1 = EASE.out(seg(t, 0.64, 0.8)) * (1 - EASE.io(seg(t, 1.15, 1.4)));      // right hand (s009b)
  const s1 = EASE.out(seg(t, 0.6, 0.76)) * (1 - EASE.io(seg(t, 1.2, 1.45)));      // Kirito slips left (his head off the line)
  const dk = EASE.out(seg(t, 1.42, 1.55)) * (1 - EASE.io(seg(t, 1.8, 2.1)));      // he dips under the hook as he counters
  const h2 = EASE.out(seg(t, 1.5, 1.62));                                         // the hook winds and comes (s009c)
  const c3 = EASE.out(seg(t, 1.52, 1.62)) * (1 - EASE.io(seg(t, 1.9, 2.2)));     // Kirito's counter, one punch to the jaw
  const fly = EASE.out(seg(t, 1.62, 1.8)), slide = EASE.io(seg(t, 1.84, 2.3));
  const Fq = Object.assign({}, FGUARD, { lean: 0.1 + 0.2 * p1 + 0.1 * h2 - 0.25 * fly - 0.08 * wind, hx: 0.06 * p1 - 0.08 * fly - 0.03 * wind, hBx: lerp(lerp(lerp(0.19, 0.02, wind), 0.42, p1) + 0.12 * h2, -0.3, fly), hBy: lerp(lerp(lerp(-0.66, -0.7, wind), -0.92, p1) - 0.1 * h2, -0.6, fly), hFx: lerp(lerp(0.15, 0.1, h2), 0.1, fly), hFy: lerp(lerp(-0.64, -0.5, h2), -0.78, fly), tilt: 0.02 + 0.06 * h2 - 0.4 * fly, hy: -0.4 + 0.02 * h2 });
  const Kq = Object.assign({}, KGUARD, { hx: -0.05 * s1 + 0.04 * c3, hy: -0.39 + 0.09 * s1 + 0.07 * dk, lean: 0.07 + 0.32 * s1 + 0.22 * dk, tilt: 0.45 * s1 + 0.2 * dk, hFx: 0.14 + 0.06 * s1 + 0.04 * dk, hFy: -0.66 + 0.14 * s1 + 0.1 * dk, hBx: lerp(0.2, 0.47, c3), hBy: lerp(-0.69 + 0.12 * s1, -0.8, c3), fFx: -0.16 });
  const K = kirSt(STR.kStop, Kq, { emo8: c3 > 0.3 ? 'bandRage' : 'bandGrim', yaw: 0.15 });
  const F = frSt(0, lerp(FX0 + fxCal(), RAIN.pier.x1 - 40, fly), Fq, { emo: fly > 0 ? 'shocked' : 'smug', yaw: 0.2 });
  F.y = lerp(FL - 70 * Math.sin(Math.PI * fly), FL - 26, slide > 0 ? 1 : fly);
  if (slide > 0) { const q0 = Object.assign({}, TOWN_Q, { lean: -0.12, tilt: -0.25, hFx: 0.2, hFy: -0.5, hBx: -0.12, hBy: -0.4 }), qq = {}; for (const k in GSIT) qq[k] = lerp(q0[k] ?? 0, GSIT[k], slide); Object.assign(F.pose, toPose(qq, { faceFn: F.pose.faceFn, emo: 'shocked', headFx: F.pose.headFx, headBack: F.pose.headBack, bodyFx: F.pose.bodyFx, neckFx: F.pose.neckFx, yaw: 0.2, noContact: true })); }
  return { K, F, p1, s1, h2, c3, fly, slide, wind };
}
SHOT.c08_s009a = (tl, sh, T) => {   // ECU: only the wet sleeve, throwing off a spray of drops
  const { F } = fightFigs(tl); const hd = figWorld(F, realHand(F.pose, 'handB')); camTo({ x: hd.x - 60, y: hd.y + 40, z: 3.4 });
  if (reg('s009a', [['friend1', F]], { noBalance: true })) return;
  streetShot(T, [F], { near: 0.5, dof: 30 });
  const s = W2S(hd); swoosh(g, [P(s.x - 420, s.y + 60), P(s.x - 200, s.y + 10), s], tl - 0.4, '220,230,255', 0.4);
  for (let d = 0; d < 26; d++) { const r = rng(d + 40), u = clamp((tl - 0.4) * 2.2 - r() * 0.3, 0, 1); if (u <= 0) continue; g.fillStyle = `rgba(225,235,255,${0.85 * (1 - u)})`; g.beginPath(); g.arc(s.x - 120 + r() * 160 + u * (200 + r() * 260), s.y - 60 + r() * 120 + u * (r() - 0.5) * 220, 3 + r() * 5, 0, 7); g.fill(); }
  finish(tl, T, 0.6);
};
SHOT.c08_s009b = (tl, sh, T) => {   // knee height: the fist passes through the rain where his head was
  const t = 0.72 + tl, { K, F, p1 } = fightFigs(t); const m = lerpP(figWorld(K, rigHead(K.pose)), figWorld(F, rigHead(F.pose)), 0.5);
  camTo({ x: m.x, y: m.y + 170, z: 1.45 });
  if (reg('s009b', [['kirito', K], ['friend1', F]], { noClash: true, noBalance: true })) return;
  streetShot(T, [F, K], { near: 0.6 });
  const fs = W2S(figWorld(F, realHand(F.pose, 'handB'))); if (p1 > 0.6) { g.setTransform(1, 0, 0, 1, 0, 0); for (let d = 0; d < 18; d++) { const r = rng(d + 70), a = r() * Math.PI * 2, R = 60 + r() * 70; g.strokeStyle = 'rgba(220,232,255,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(fs.x + Math.cos(a) * R, fs.y + Math.sin(a) * R); g.lineTo(fs.x + Math.cos(a) * (R + 26), fs.y + Math.sin(a) * (R + 26)); g.stroke(); } }
  swoosh(g, [P(fs.x - 260, fs.y + 20), P(fs.x - 120, fs.y), fs], t - 0.8, '255,255,255', 0.35);
  finish(tl, T, 0.6);
};
SHOT.c08_s009c = (tl, sh, T) => {   // the hook comes; one counter to the jaw (impact frame)
  const t = 1.45 + tl, { K, F, c3, fly } = fightFigs(t); const m = lerpP(figWorld(K, rigHead(K.pose)), figWorld(F, rigHead(F.pose)), 0.45);
  camTo({ x: m.x, y: m.y + 90, z: 2.0 }); shake(tl, 0.12, 22);
  if (reg('s009c', [['kirito', K], ['friend1', F]], { noClash: true, noBalance: true, hit: true, snap: fly > 0 })) return;
  streetShot(T, [F, K], { near: 0.7 });
  const jaw = W2S(figWorld(F, add(rigHead(F.pose), P(0.05, 0.06)))); const kf = W2S(figWorld(K, realHand(K.pose, 'handB')));
  swoosh(g, [P(kf.x + 200, kf.y + 30), P(kf.x + 90, kf.y + 6), kf], tl - 0.06, '255,240,220', 0.3);
  impactFX(g, tl - 0.12, kf, 0.55); const fi = Math.floor((tl - 0.12) * 30); if (fi === 0 || fi === 1) impactFrame(g, fi, kf.x, kf.y, tl);
  finish(tl, T, 0.6);
};
SHOT.c08_s009d = (tl, sh, T) => {   // wide: he hits the wet wall and slides down, holding his jaw
  const t = 1.6 + tl * 0.85, { K, F, slide, fly } = fightFigs(t);
  camTo({ x: 560, y: 560, z: 1.05 }); shake(tl, 0.05, 14);
  if (reg('s009d', [['kirito', K], ['friend1', F]], { noClash: true, noBalance: true, noFacing: true, snap: fly < 1 })) return;
  streetShot(T, [F, K]);
  const th = (1.8 - 1.62) / 0.9, lt2 = tl - th; if (lt2 > 0 && lt2 < 0.3) { const w = W2S(P(RAIN.pier.x1 - 70, FL - 0.75 * F.s)); pulseRing(g, w.x, w.y, lt2, 10, 200, '230,236,255', 2, 0.5); for (let d = 0; d < 20; d++) { const r = rng(d + 9), u = lt2 / 0.3; g.fillStyle = `rgba(225,235,255,${0.8 * (1 - u)})`; g.beginPath(); g.arc(w.x + (r() - 0.3) * 220 * u, w.y + (r() - 0.5) * 260 * u, 3 + r() * 4, 0, 7); g.fill(); } }
  finish(tl, T, 0.6);
};
SHOT.c08_s009e = (tl, sh, T) => {   // Kirito's back in the foreground, still in guard; Dex and the second friend splash off down the street
  const K = townFig('kirito13', STR.kStop + 330, FL + 520, SA * 2.3, Object.assign({}, KGUARD), { h: KS, mir: true, yaw: -0.3, pose: KFACE('bandGrim') }); K.blur = 3; K.noRefl = true;
  const D = walkFig('dex13', STR.dex + 200, FL, SA, 'run', tl + 0.2, { h: KS, mir: true, speed: 1.0, emo: 'shocked', yaw: 0.5 }); D.x = STR.dex + 200 - 700 * tl;
  const F2 = walkFig('friend2', STR.fr2 + 330, FL, SA, 'run', tl + 0.55, { h: AGE_S[17], mir: true, speed: 1.0, emo: 'shocked', yaw: 0.5 }); F2.x = STR.fr2 + 420 - 760 * tl;
  const F = frSt(0, RAIN.pier.x1 - 40, GSIT, { emo: 'shocked', yaw: 0.2 }); F.y = FL - 26;
  camTo({ x: 640, y: 560, z: 1.05 });
  if (reg('s009e', [['dex', D], ['friend2', F2]], { noClash: true, noBalance: true })) return;
  streetShot(T, [F, D, F2, K]);
  for (const Fg of [D, F2]) { const s = W2S(P(Fg.x, FL)); pulseRing(g, s.x, s.y, (tl * 2.6) % 1 * 0.5, 8, 120, '220,232,255', 1, 0.5, 0.25); }
  finish(tl, T, 0.6);
};
// ---------------------------------------------------------------- s010 + s011: the impact frozen and replayed; chalk jaw, two cracks on two ticks
SHOT.c08_s010 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 1.1]);
  const { K, F } = fightFigs(1.64); const jawW = figWorld(F, add(rigHead(F.pose), P(0.05, 0.06)));
  if (i === 0) { camTo({ x: jawW.x + 80, y: jawW.y + 60, z: lerp(2.1, 2.3, lt) }); } else { const hd = figWorld(F, rigHead(F.pose)); camTo({ x: hd.x, y: hd.y + 20, z: lerp(3.6, 4.2, EASE.io(lt / 2.4)) }); }
  if (reg('s010', [['kirito', K], ['friend1', F]], { noClash: true, noBalance: true, hit: true })) return;
  rainLight(); rainBG(g, 0.4, { dof: 18 }); drawFigs(g, [F, K], 0.4); rainFG(g, 0.4, { rain: 0.6, near: 0 });
  // frozen: desaturate, slight cool, frozen drops
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(0, 0, W, H); g.restore();
  if (i === 0) { flashWhite(g, 0.6 * (1 - seg(lt, 0, 0.12))); const j = W2S(jawW); impactFX(g, 0.08, j, 0.7); }
  if (i === 1) { const R = F.s * 0.16 * CAM.z, hd = W2S(figWorld(F, rigHead(F.pose))), jaw = [];
    for (let k = 0; k <= 24; k++) { const a = 0.1 + Math.PI * 0.8 * k / 24; jaw.push(P(hd.x + Math.cos(a) * R * 1.02, hd.y + Math.sin(a) * R * 1.02)); }
    chalk(g, jaw, seg(lt, 0.05, 0.6), 12, 811);
    const cr = (a, seed) => { const b = P(hd.x + Math.cos(a) * R, hd.y + Math.sin(a) * R), r = rng(seed); return [b, P(b.x + 26 + r() * 10, b.y - 30), P(b.x - 6, b.y - 56), P(b.x + 30, b.y - 86)]; };
    const t1 = 1.2, t2 = 1.75;
    if (lt > t1) { chalk(g, cr(0.55, 3), seg(lt, t1, t1 + 0.12), 11, 812); pulseRing(g, hd.x + Math.cos(0.55) * R, hd.y + Math.sin(0.55) * R, lt - t1, 6, 110, '255,255,255', 1, 0.4); }
    if (lt > t2) { chalk(g, cr(1.95, 5), seg(lt, t2, t2 + 0.12), 11, 813); pulseRing(g, hd.x + Math.cos(1.95) * R, hd.y + Math.sin(1.95) * R, lt - t2, 6, 110, '255,255,255', 1, 0.4); }
  }
  finish(tl, T, 0.3);
};

// ======================================================================= the gym, night, rain on the windows
const BENCH = { x: 1260, z: -185, y: 810 };   // Kirito on the front apron edge (the bench he always sits on in c04)
function kirBench(q = {}, o = {}) { const F = townFig('kirito13', 0, 0, 1, Object.assign({}, KSIT, { lean: 0.2, hFx: 0.15, hFy: -0.07, hBx: 0.19, hBy: -0.06, tilt: 0.1 }, q), { h: KS, yaw: o.yaw ?? 0.3, pose: Object.assign(KFACE(o.emo8 || 'bandGrim', o.v || 0, o.f || 0), o.pose || {}) });
  F.kScale = 0.82 * KS; return placeFig(F, o.x ?? BENCH.x, o.z ?? BENCH.z, BENCH.y); }
function winRain(ctx, t) {   // rain streaks and running drops on both gym windows (clipped to the glass)
  for (const w of GYM_IN.win) { const a = gymInScr(w.x0, w.y0, GYM_IN.zW), b = gymInScr(w.x1, w.y1, GYM_IN.zW); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.clip();
    ctx.fillStyle = 'rgba(40,50,80,.25)'; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);
    const r = rng(Math.round(w.x0)); ctx.lineCap = 'round'; for (let i = 0; i < 60; i++) { const x = a.x + r() * (b.x - a.x), ph = (t * (0.4 + r()) + r()) % 1, y = a.y + ph * (b.y - a.y + 60) - 30; ctx.strokeStyle = 'rgba(200,215,240,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y + 18); ctx.stroke(); }
    for (let i = 0; i < 14; i++) { const x = a.x + r() * (b.x - a.x), y = a.y + ((t * 0.08 * (1 + r()) + r()) % 1) * (b.y - a.y); ctx.fillStyle = 'rgba(220,230,255,.5)'; ctx.beginPath(); ctx.ellipse(x, y, 2.5, 3.5, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(220,230,255,.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 30 * r()); ctx.stroke(); }
    ctx.restore(); }
}
function gymNight(T, o = {}) { gymMood('night'); gymLight(); gymBG(g, T, o); winRain(g, T); }
// ---------------------------------------------------------------- s012: wide; Nana from behind, near and soft; Kirito on the bench, dripping
SHOT.c08_s012 = (tl, sh, T) => {
  const K = kirBench({}, { emo8: 'bandGrim' }); camTo({ x: 1080, y: 560, z: 1.25 });
  if (reg('s012', [['kirito', K]], { noBalance: true })) return;
  gymNight(T, { dof: 4, gin: { ropesFG: false } }); drawFigs(g, [K], T);
  // drips from his sleeve, a puddle growing under it
  const hd = figWorld(K, realHand(K.pose, 'handF')), fl = gymInScr(BENCH.x + 40, 900, BENCH.z - 20); const pr = lerp(10, 34, seg(tl, 0, 2.1)) * K.par;
  camSet(g, K.par); g.fillStyle = 'rgba(150,170,220,.35)'; g.beginPath(); g.ellipse(hd.x, BENCH.y + 0.3 * K.s + 60, pr * 2.4, pr * 0.5, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(210,225,255,.85)'; for (let k = 0; k < 3; k++) { const u = ((tl * 1.6 + k / 3) % 1); g.beginPath(); g.arc(hd.x, hd.y + 10 + u * (BENCH.y + 0.3 * K.s + 60 - hd.y - 10), 2.5, 0, 7); g.fill(); }
  gymFore(g, T, {});
  const N = nanaF(0, 0, 1, { back: true, q: { hx: 0, hy: -0.4, lean: 0.06, fFx: -0.08, fBx: 0.08, hFx: 0.02, hFy: -0.42, hBx: 0.06, hBy: -0.43, tilt: 0.04 } }); N.pose.legs = false;
  Object.assign(N, { x: 260, y: 1380, s: 820 * 0.76, screen: true, blur: 7, lk: 0.45 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T, 0.4);
};
// ---------------------------------------------------------------- s013: from below, "He said it first. I heard him." His shaking hands near us
SHOT.c08_s013 = (tl, sh, T) => {
  const v = lipAt('c08_s013', 'kirito', tl), f = Math.round(tl * 30), sh2 = Math.sin(tl * 47) * 0.006;
  lowCam(); const K = kirBench({ hFx: 0.16 + sh2, hFy: -0.1, hBx: 0.2 - sh2, hBy: -0.09, tilt: 0.05 }, { emo8: 'bandRaise', v, f, yaw: 0.35 });
  camHead(K, 2.6, 980, 330);
  if (reg('s013', [['kirito', K]], { noBalance: true })) return;
  gymNight(T, { gin: { low: true, ropesFG: false }, dof: 14 }); drawFigs(g, [K], T); { const ch = W2S(figWorld(K, add(rigHead(K.pose), P(0.02, 0.12))), K.par); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(210,225,255,.85)'; for (let k = 0; k < 3; k++) { const u = (tl * 1.3 + k / 3) % 1; g.beginPath(); g.ellipse(ch.x + (k - 1) * 30, ch.y + u * 600, 4, 7, 0, 0, 7); g.fill(); } } finish(tl, T, 0.4); GYM_IN.Ey = 540;
};
// ---------------------------------------------------------------- s014: over Nana's shoulder: "You heard him. You didn't listen." (a finger tapped against her ear)
SHOT.c08_s014 = (tl, sh, T) => {
  const v = lipAt('c08_s014', 'nana', tl), tap = EASE.io(seg(tl, 1.7, 2.0)) * (1 - EASE.io(seg(tl, 2.6, 2.8))), tk = tl > 2.05 && tl < 2.5 ? Math.abs(Math.sin((tl - 2.05) * 14)) : 0;
  const K = kirBench({ tilt: 0.12 }, { emo8: 'bandGrim', yaw: 0.45 }); camHead(K, 2.0, 1180, 470);
  if (reg('s014', [['kirito', K]], { noBalance: true })) return;
  gymNight(T, { dof: 6, gin: { ropesFG: false } }); drawFigs(g, [K], T); gymFore(g, T, {});
  const N = nanaF(0, 0, 1, { back: true, q: { hx: 0, hy: -0.4, lean: 0.08, fFx: -0.08, fBx: 0.08, hFx: lerp(0.02, -0.02, tap), hFy: lerp(-0.42, -0.84 - 0.01 * tk, tap), hBx: 0.06, hBy: -0.43, tilt: 0.05 + 0.03 * v } }); N.pose.legs = false;
  Object.assign(N, { x: 330, y: 1950, s: 1750 * 0.76, screen: true, blur: 6, lk: 0.5 }); drawFigs(g, [N], T, { rays: false }); finish(tl, T, 0.4);
};

// ======================================================================= the hospital
function capPolice(base) { return (ctx, R, t, o) => { if (base) base(ctx, R, t, o); ctx.fillStyle = '#16203a'; ctx.beginPath(); ctx.moveTo(-R * 1.05, -R * 0.55); ctx.quadraticCurveTo(-R * 0.9, -R * 1.35, R * 0.1, -R * 1.3); ctx.quadraticCurveTo(R * 1.1, -R * 1.25, R * 1.05, -R * 0.6); ctx.closePath(); ctx.fill(); wl(ctx, R * 0.07, C.line); ctx.stroke();
  ctx.fillStyle = '#0c0c10'; ctx.beginPath(); ctx.ellipse(R * 0.55, -R * 0.55, R * 0.75, R * 0.16, -0.08, 0, 7); ctx.fill(); ctx.fillStyle = '#e3c25a'; ctx.beginPath(); ctx.arc(R * 0.25, -R * 0.95, R * 0.13, 0, 7); ctx.fill(); ctx.fillStyle = '#e8e8f0'; ctx.fillRect(-R * 1.0, -R * 0.72, R * 2.0, R * 0.1); }; }
function jawWire(base) { return (ctx, R, t, o) => { if (base) base(ctx, R, t, o); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.02, 0, 7); ctx.clip();
  ctx.strokeStyle = '#f4f2ea'; ctx.lineWidth = R * 0.26; ctx.beginPath(); ctx.ellipse(R * 0.02, R * 0.02, R * 0.66, R * 1.06, 0.08, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,140,130,.55)'; ctx.lineWidth = R * 0.03; for (const d of [-0.08, 0.08]) { ctx.beginPath(); ctx.ellipse(R * 0.02, R * 0.02, R * (0.66 + d), R * (1.06 + d), 0.08, 0, 7); ctx.stroke(); } ctx.restore();
  ctx.fillStyle = '#f4f2ea'; ctx.beginPath(); ctx.ellipse(-R * 0.3, -R * 1.02, R * 0.22, R * 0.12, -0.5, 0, 7); ctx.ellipse(-R * 0.02, -R * 1.04, R * 0.2, R * 0.11, 0.5, 0, 7); ctx.fill(); wl(ctx, R * 0.05, C.line); ctx.stroke();
  ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = R * 0.045; ctx.beginPath(); ctx.moveTo(R * 0.32, R * 0.43); ctx.lineTo(R * 0.78, R * 0.36); ctx.stroke(); ctx.fillStyle = '#fff'; for (const x of [0.4, 0.55, 0.7]) { ctx.beginPath(); ctx.arc(R * x, R * 0.4, R * 0.035, 0, 7); ctx.fill(); } }; }
const BEDQ = { hx: 0, hy: -0.04, lean: -0.22, fFx: 0.42, fFy: -0.02, fBx: 0.44, fBy: -0.01, hFx: 0.14, hFy: -0.22, hBx: 0.18, hBy: -0.2, tilt: -0.04, dy: 0 };
SHOT.c08_s015 = (tl, sh, T) => {   // jaw wired, a complaint form waved away; pan to the father who sets an envelope on the blanket, eyes on his phone
  const pan = EASE.io(seg(tl, 1.55, 2.35)), wave = EASE.io(seg(tl, 0.55, 0.8)) * (1 - EASE.io(seg(tl, 1.3, 1.6))), wv = Math.sin(tl * 16) * 0.05 * wave;
  const B = HOSP.bed, pp = hpPlace(860, 180, B.top - 4);
  const Fr = townFig('friend1', pp.x, pp.y, SA * pp.k, Object.assign({}, BEDQ, { hBx: lerp(0.18, 0.25, wave) + wv, hBy: lerp(-0.2, -0.48, wave) }), { h: AGE_S[17], yaw: 0.25, emo: 'sad', armFOver: false, armBOver: false }); Fr.par = pp.par; Fr.pose.headFx = jawWire(null);
  const po = hpPlace(560, 30), Off = townFig('passer:5', po.x, po.y, SA * po.k, Object.assign({}, TOWN_Q, { lean: 0.1, hFx: lerp(0.27, 0.22, wave), hFy: -0.58, hBx: 0.1, hBy: -0.5 }), { yaw: 0.35, emo: 'look', armFOver: true }); Off.par = po.par;
  Off.pal = TPAL('#22304e', '#141c30', '#9fb0d8'); Off.pose.headBack = undefined; Off.pose.headFx = capPolice(null);
  Off.after = c => { const h = figWorld(Off, realHand(Off.pose, 'handF')), s = Off.s; c.save(); c.translate(h.x, h.y); c.rotate(-0.1); c.fillStyle = '#f6f4ee'; c.fillRect(-0.02 * s, -0.12 * s, 0.1 * s, 0.13 * s); wl(c, 0.004 * s, C.line); c.strokeRect(-0.02 * s, -0.12 * s, 0.1 * s, 0.13 * s); c.fillStyle = 'rgba(60,60,80,.5)'; for (let k = 0; k < 6; k++) c.fillRect(0, -0.1 * s + k * 0.018 * s, 0.065 * s, 0.004 * s); wl(c, 0.008 * s, '#1a2a6a'); line2(c, 0.06 * s, -0.02 * s, 0.11 * s, -0.08 * s); c.restore(); };
  const down = EASE.io(seg(tl, 2.45, 2.9)), pf = hpPlace(1470, 20), Fa = townFig('dex_father', pf.x, pf.y, SA * pf.k, Object.assign({}, TOWN_Q, { lean: 0.04 + 0.12 * down, hFx: 0.12, hFy: -0.7, hBx: lerp(0.1, 0.28, down), hBy: lerp(-0.45, -0.4, down), tilt: 0.1 }), { mir: true, yaw: 0.35, emo: 'look', phone: 'F', armFOver: true }); Fa.par = pf.par;
  const env = c => { const s = Fa.s, at = down < 1 ? figWorld(Fa, realHand(Fa.pose, 'handB')) : null; const p = at || (() => { const q = hpP(1330, B.top - 30, 150); return P(q.x, q.y); })(); c.save(); if (!at) c.setTransform(1, 0, 0, 1, 0, 0); c.translate(p.x, p.y); c.rotate(-0.08); c.fillStyle = '#d9c39a'; c.fillRect(-0.09 * s, -0.035 * s, 0.18 * s, 0.07 * s); wl(c, 0.004 * s, C.line); c.strokeRect(-0.09 * s, -0.035 * s, 0.18 * s, 0.07 * s); c.strokeStyle = 'rgba(120,90,50,.7)'; c.beginPath(); c.moveTo(-0.09 * s, -0.035 * s); c.lineTo(0, 0.005 * s); c.lineTo(0.09 * s, -0.035 * s); c.stroke(); c.restore(); };
  if (down < 1) Fa.after = env;
  camTo({ x: lerp(760, 1300, pan), y: 520, z: 1.35 });
  if (reg('s015', [['friend', Fr], ['officer', Off], ['father', Fa]], { noClash: true, noBalance: true })) return;
  hospLight(); hospBG(g, T); drawFigs(g, [Fr], T); { const a = hpP(640, 360, 240), h = figWorld(Fr, realHand(Fr.pose, 'handF')), hs = worldToScreen(h.x, h.y, Fr.par); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = 'rgba(225,235,245,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(a.x + 60, hs.y + 120, hs.x, hs.y); g.stroke(); } drawFigs(g, [Off], T); g.setTransform(1, 0, 0, 1, 0, 0); hospBlanket(g, T, 900); if (down >= 1) env(g); drawFigs(g, [Fa], T); hospFG(g, T);
  finish(tl, T, 0.2);
};

// ======================================================================= the school field at dusk: ghosts of Chunk 2, a chalk court
SHOT.c08_s017 = (tl, sh, T) => {
  const u = EASE.io(tl / 4.37), blow = EASE.io(seg(tl, 3.0, 4.0)), gh = (0.4 - 0.1 * u) * (1 - blow);
  camTo({ x: lerp(960, 1200, u), y: lerp(540, 600, u), z: lerp(1, 1.45, u) });
  const ghosts = [townFig('dex13', 1160, 990, SA, { tilt: -0.04, hFx: 0.3, hFy: -0.6 }, { mir: true, emo: 'smug' }), townFig('friend1', 1420, 975, SA, {}, { kid: true, emo: 'joy' }), townFig('friend2', 920, 975, SA, {}, { kid: true, emo: 'joy' }), townFig('kirito13', 600, 1010, SA, {}, { yaw: 0.3 })];
  ghosts.forEach((F, i) => { F.alpha = gh; F.x += blow * (120 + i * 60); F.lk = 0.2; F.relight = false; F.shadowA = 0; });
  if (reg('s017', [], {})) return;
  fieldLight({ dusk: 0.7 }); fieldBG(g, T, { dusk: 0.7, floods: 0.4 }); drawFigs(g, ghosts, T, { rays: false }); fieldFG(g, T, {});
  // the chalk court: judge's bench and gavel draw themselves on "court"; one tap on "asking"; then blown away with the powder
  g.setTransform(1, 0, 0, 1, 0, 0); const ca = 1 - blow, ox = blow * 260, oy = -blow * 40; g.save(); g.globalAlpha = ca; g.translate(ox, oy);
  g.translate(-760, 60);
  // a raised judge's bench: desk top, front panel with a seal, two side pedestals, a high-backed chair behind
  chalk(g, [P(1250, 250), P(1250, 160), P(1330, 130), P(1410, 160), P(1410, 250)], seg(tl, 0.85, 1.05), 8, 178);
  chalk(g, [P(1120, 250), P(1700, 250)], seg(tl, 0.9, 1.05), 11, 172);
  chalk(g, [P(1150, 250), P(1150, 520), P(1670, 520), P(1670, 250)], seg(tl, 0.95, 1.2), 10, 171);
  chalk(g, [P(1110, 520), P(1710, 520)], seg(tl, 1.1, 1.2), 11, 176);
  chalk(g, chalkArc(1410, 385, 58, 0, 7, 26), seg(tl, 1.1, 1.3), 7, 173); chalk(g, [P(1380, 385), P(1440, 385)], seg(tl, 1.2, 1.3), 6, 177);
  const ga = tl < 1.38 ? -0.7 : tl < 1.46 ? lerp(-0.7, 0.05, (tl - 1.38) / 0.08) : lerp(0.05, -0.35, EASE.out(seg(tl, 1.46, 1.8)));
  if (tl > 1.1) { g.save(); g.translate(1520, 240); g.rotate(ga); chalk(g, [P(0, 0), P(170, 0)], seg(tl, 1.1, 1.25), 10, 174);   // handle
    chalk(g, [P(150, -46), P(215, -46), P(215, 46), P(150, 46), P(150, -46)], seg(tl, 1.15, 1.32), 10, 175); chalk(g, [P(150, -26), P(215, -26)], seg(tl, 1.25, 1.32), 5, 179); chalk(g, [P(150, 26), P(215, 26)], seg(tl, 1.25, 1.32), 5, 180); g.restore();
    chalk(g, [P(1650, 245), P(1690, 225), P(1730, 245)], seg(tl, 1.15, 1.3), 7, 181); }   // the sound block
  if (tl > 1.46) pulseRing(g, 1690, 240, tl - 1.46, 8, 140, '255,255,255', 2, 0.5);
  g.restore();
  if (blow > 0) { const r = rng(17); for (let i = 0; i < 160; i++) { const x0 = 1100 + r() * 700, y0 = 260 + r() * 300, d = blow * (200 + r() * 600); g.fillStyle = `rgba(250,250,245,${0.6 * (1 - blow) * r()})`; g.beginPath(); g.arc(x0 + d, y0 - d * 0.15 + Math.sin(i + tl * 3) * 10, 1.5 + r() * 3, 0, 7); g.fill(); } }
  finish(tl, T, 1);
};

// ======================================================================= the quiet week (s018 + s019 + s020)
const BAGX = 250;
SHOT.c08_s018 = (tl, sh, T) => {
  const [i, lt] = cutIdx(tl, [0, 2.3, 4.15]);
  if (i === 0) {   // a week of days, locked off: window light jumps; Nana sweeps past again and again, never turning her head
    const day = Math.min(6, Math.floor(lt / (2.3 / 7))), moods = ['day', 'evening', 'night', 'day', 'evening', 'night', 'day'], dt = lt - day * (2.3 / 7);
    gymMood(moods[day]); gymLight(); camTo({ x: 900, y: 540, z: 1.0 });
    const hit = (dt * 3) % 1 < 0.15, K = kirAt(17, BAGX + 150, 0, Object.assign({}, KGUARD, { hBx: hit ? 0.4 : 0.2, hBy: -0.7, lean: hit ? 0.14 : 0.07 }), { pose: KFACE('bandGrim') }); K.mir = true;
    const nx = [-200, 650, 900, -100, 700, 980, 300][day] + dt * 160, S = sweepFig('kirito13', 0, 0, 1, lt * 2); const p = gymInPlace(nx, 140);
    const N = nanaF(p.x, p.y, 400 * p.k, { emo: 'nanaShut' }); Object.assign(N.pose, { q: undefined }); Object.assign(N.pose, mixPose(S.pose, N.pose, 0)); N.pose.headFx = nanaF(0, 0, 1, {}).pose.headFx; N.par = p.par; withBroom(N);
    if (reg('s018a', [['kirito', K]], { noBalance: true, noFacing: true })) return;
    gymBG(g, T, { bagHit: hit ? T : undefined }); if (moods[day] !== 'day') winRain(g, T); drawFigs(g, [N, K], T); gymFore(g, T, {}); finish(lt, T); return;
  }
  if (i === 1) {   // insert: the radio on the sill, off, dust settling; rain on the glass behind
    gymMood('night'); gymLight(); camOn(gymInP(G4.RADIO.x, G4.RADIO.y - 34, G4.RADIO.z), 0.55, 8.5 + lt * 0.3, 960, 580);
    if (reg('s019', [], {})) return;
    gymBG(g, T, { radioSharp: true, radio: { vol: 0, off: true }, dof: 12 }); winRain(g, T);
    g.setTransform(1, 0, 0, 1, 0, 0); motes(g, T, 0.6, W, H, 40, 9, 0.5); finish(lt, T, 0.4); return;
  }
  // pull out from Kirito alone on the apron to the whole dark gym; every small sound rings at its source and his head turns to it
  gymMood('night'); gymLight(); const u = EASE.io(seg(lt, 0, 3.9));
  const SRC = [[0.35, 2500, 690, 690, '200,225,255', 0.5], [1.05, 600, 900, 200, '255,200,150', -0.2], [1.75, 860, 430, 60, '255,230,170', 0.1], [2.45, 250, 230, 0, '220,210,255', -0.4], [3.1, 0, 520, 736, '255,120,110', -0.55]];
  let yaw = 0.3, tilt = 0.06; for (const [t0, x] of SRC) { const k = EASE.io(seg(lt, t0 + 0.08, t0 + 0.4)); if (k > 0) { yaw = lerp(yaw, x > 1260 ? 0.7 : -0.5, k); tilt = lerp(tilt, x > 1260 ? 0.12 : -0.08, k); } }
  const K = kirBench({ tilt }, { emo8: 'bandGrim', yaw });
  const hd = figWorld(K, rigHead(K.pose)); camOn(lerpP(hd, P(1000, 560), u), K.par, lerp(3.2, 1.0, u), 960, lerp(460, 540, u));
  if (reg('s020', [['kirito', K]], { noBalance: true })) return;
  gymBG(g, T, { dof: lerp(10, 2, u), gin: { ropesFG: false } }); winRain(g, T); drawFigs(g, [K], T);
  for (const [t0, x, y, z, col] of SRC) { const p = gymInScr(x, y, z); for (let k = 0; k < 2; k++) pulseRing(g, p.x, p.y, lt - t0 - k * 0.3, 8, Math.min(320, 260 * p.k * CAM.z), col, 1, 0.9); }
  sonarView && false; finish(lt, T, 0.4);
};
