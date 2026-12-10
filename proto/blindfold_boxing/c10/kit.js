// =================== c10-c13 shared shot kit: QA registry, camera, lit figure drawing, finishing, dispatcher ===================
let QA_MODE = false, QA_REG = [];
function reg(shot, list, o = {}) { if (!QA_MODE) return false; for (const [who, F] of list) QA_REG.push(Object.assign({ who, shot, X: F.x, Y: F.y, S: F.s }, F, typeof o === 'function' ? o(who) : o)); return true; }
const camTo = c => Object.assign(CAM, { x: 960, y: 540, z: 1, rot: 0, sx: 0, sy: 0 }, c);
const camLerp = (a, b, u) => camTo({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), rot: lerp(a.rot || 0, b.rot || 0, u) });
function drawFigs(ctx, figs, st, o = {}) {
  return litFigures(ctx, figs.map(F => ({
    draw: c => { if (F.screen) c.setTransform(1, 0, 0, 1, 0, 0); else camSet(c, F.par ?? 1); drawFig(c, F, F.st ?? st); if (F.after) F.after(c); },
    z: (F.screen ? 1 : CAM.z) * F.s / 400, foot: (F.noFoot || F.screen) ? null : worldToScreen(F.x, F.y, F.par ?? 1),
    blur: F.blur, k: F.lk, alpha: F.alpha, shadow: F.shadow, ao: F.ao, shadowA: F.shadowA, relight: F.relight })), o);
}
const W2S = (p, f = 1) => worldToScreen(p.x, p.y, f);
const cuts = (tl, cs) => { const i = Math.max(0, cs.findIndex((c, j) => tl >= c && (j === cs.length - 1 || tl < cs[j + 1]))); return [i, tl - cs[i], seg(tl, cs[i], cs[i + 1] ?? cs[i] + 1)]; };
function finish(tl, T, o = {}) { grade(g, T); if (o.warm) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,170,90,${o.warm})`; g.fillRect(0, 0, W, H); g.restore(); } letterbox(); }
function vignette(a = 0.5, cy = 540) { g.setTransform(1, 0, 0, 1, 0, 0); const r = g.createRadialGradient(960, cy, 300, 960, cy, 1200); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(3,2,8,${a})`); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function topShade(a, y1 = 420) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = grad(g, 0, 0, 0, y1, [[0, `rgba(2,2,6,${a})`], [1, 'rgba(2,2,6,0)']]); g.fillRect(0, 0, W, y1); }
// Kirito seen big in screen space (ECU / close): head centre at (hx, hy) on screen, head radius px
function bigKir(hx, hy, Rpx, q, o) { const Sx = Rpx / 0.135, p = kir(q, Object.assign({ legs: false }, o)), hc = rigHead(p); return { x: hx - hc.x * Sx * (o && o.mir ? -1 : 1), y: hy - hc.y * Sx, s: Sx, mir: !!(o && o.mir), screen: true, pose: p }; }
function headOf(F) { return figWorld(F, rigHead(F.pose)); }
// Kirito's hand close (bare black hand, purple hoodie cuff)
const KIR_SL = ['#8f5bff', '#6b40c9', '#3a2370', '#7a4ae0', '#4a2a90', 'rgba(30,10,70,.35)', 'rgba(230,210,255,.12)', 'rgba(20,6,50,.6)'];
const GOWN_SL = ['#b8d0e0', '#8eaac0', '#5a7a90', '#a8c4d8', '#6a8aa0', 'rgba(40,70,90,.3)', 'rgba(255,255,255,.2)', 'rgba(30,60,80,.5)'];
const SCRUB_SL = ['#4a9a8a', '#2f7a6e', '#1c5048', '#3f8a7e', '#205a52', 'rgba(8,46,40,.35)', 'rgba(210,255,245,.12)', 'rgba(6,36,30,.6)'];
const SHOT = {};
// exam chair under a seated figure F (chair scale cs): the seat top meets the hip
function chairUnder(F, cs, front) { const hipY = F.y + F.pose.hip.y * F.s; examChair(g, F.x + (F.mir ? -1 : 1) * F.pose.hip.x * F.s, hipY + 118 * cs + 0.02 * F.s, cs, front); }
// screen-space soft focus for a rectangle
function blurRegion(x, y, w, h, px) { tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.filter = `blur(${px}px)`; tg.drawImage(cv, 0, 0); tg.filter = 'none'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(tmpC, 0, 0); g.restore(); }
function tearDrops(K, tl) { const hd = headOf(K); for (const s of [-1, 1]) { const e = W2S(add(hd, P((s < 0 ? -0.045 : 0.047) * K.s * 0.98, 0.03 * K.s))), y = e.y + ((tl * 60) % 50);
  g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.ellipse(e.x, y, 5 * CAM.z, 8 * CAM.z, 0, 0, 7); g.fillStyle = 'rgba(200,230,255,.85)'; g.fill(); } }
SHOT.c10_s015 = (tl, sh, T) => {   // slow push into one wet eye: the red extinguisher reflected small in the iris; a dry beat
  if (QA_MODE) return; useLit('office'); officeRoom(g, T, { wall: 'door', blur: 18 });
  const z = 1 + 2.2 * eio(tl / 4.2), bl = Math.abs(tl - 2.9) < 0.07, ez = (z - 1) / 2.2;
  const F = bigKir(960 - 0.047 / 0.135 * 330 * z * ez * 0.95, 560 + 40 * z + 0.012 / 0.135 * 330 * z * ez, 330 * z, { ...KSTAND, tilt: 0 }, { yaw: 0, emo: bl ? 'blinkHard' : 'dryOpen', headFx: (ctx, R) => { if (bl) return;
    // reflection in the far eye (screen right): a tiny red cylinder + a bright window square
    ctx.save(); ctx.translate(EX[1] + 0.006, EY + 0.004); ctx.beginPath(); ctx.ellipse(0, 0, 0.0075, 0.0095, 0, 0, 7); ctx.fillStyle = 'rgba(230,240,255,.35)'; ctx.fill();
    ctx.fillStyle = '#ff2a3c'; ctx.beginPath(); ctx.roundRect(-0.0022, -0.004, 0.0044, 0.0095, 0.0018); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-0.0016, -0.0005, 0.0032, 0.0022); ctx.fillStyle = '#222'; ctx.fillRect(-0.001, -0.0062, 0.002, 0.0022); ctx.lineWidth = 0.0008; ctx.strokeStyle = '#222'; ctx.beginPath(); ctx.moveTo(0.0008, -0.0055); ctx.quadraticCurveTo(0.0045, -0.004, 0.0035, 0.002); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(-0.012, -0.011, 0.005, 0.005); ctx.restore();
    ctx.beginPath(); ctx.moveTo(EX[1] - 0.006, EY + 0.03); ctx.quadraticCurveTo(EX[1] - 0.01, EY + 0.07, EX[1] - 0.004, EY + 0.11); ctx.lineWidth = 0.004; ctx.strokeStyle = 'rgba(190,220,255,.6)'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(EX[1] - 0.004, EY + 0.03, 0.006, 0.009, 0, 0, 7); ctx.fillStyle = 'rgba(200,230,255,.8)'; ctx.fill(); } });
  F.relight = z < 1.2; g.setTransform(1, 0, 0, 1, 0, 0); drawFigs(g, [F], T, { rays: false });
  finish(tl, T);
};
SHOT.c10_s016 = (tl, sh, T) => {   // over his shoulder to the chart wall: the doctor points at the chart
  useLit('office'); camTo({ x: 1330, y: 470, z: 1.75 });
  const op = lipAt('c10_s016', 'doctor', tl), pt = ss(seg(tl, 0.1, 0.5));
  const D = docFig(1530, 880, 380, { hFx: 0.08, hFy: -0.42, hBx: lerp(0.16, 0.34, pt), hBy: lerp(-0.42, -0.86, pt), tilt: -0.05 }, { mir: true, yaw: 0.45, faceFn: talkFace(op, 'calmLook') });
  const Kb = { x: 760, y: 1300, s: 900, noBalance: true, blur: 8, pose: kir({ ...KSIT, tilt: -0.04 }, { yaw: 0, faceFn: () => {}, emo: 'calm', plaster: null, legs: false }) };
  if (reg('s016', [['doctor', D]])) return;
  officeRoom(g, T, { wall: 'chart' }); drawFigs(g, [D], T, { rays: false });
  drawFigs(g, [Object.assign(Kb, { mir: true })], T, { rays: false }); finish(tl, T);
};
SHOT.c10_s017 = (tl, sh, T) => {   // his profile soft in front, the chart sharp: P E C F D firms up letter by letter as he reads
  if (QA_MODE) return; useLit('office'); camTo({ x: 1150, y: 420, z: 2.4 }); officeRoom(g, T, { wall: 'chart', blur: 3 });
  const at = [0, 0.44, 0.8, 1.24, 1.6], L = 'PECFD';
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(846, -20, 800, 1200); g.fillStyle = '#fbfbf7'; g.fillRect(830, -40, 800, 1200); wl(g, 10, '#8a8f8a'); g.strokeRect(830, -40, 800, 1200);
  g.textAlign = 'center'; g.fillStyle = '#111'; g.font = 'bold 150px Helvetica'; g.fillText('T  O  Z', 1210, 190); g.font = 'bold 112px Helvetica'; g.fillText('L  P  E  D', 1210, 380);
  g.save(); g.filter = 'blur(5px)'; g.font = 'bold 60px Helvetica'; g.fillText('E D F C Z P', 1210, 700); g.font = 'bold 46px Helvetica'; g.fillText('F E L O P Z D', 1210, 800); g.font = 'bold 36px Helvetica'; g.fillText('D E F P O T E C', 1210, 880); g.restore();
  for (let k = 0; k < 5; k++) { const a = seg(tl, at[k] - 0.05, at[k] + 0.12); g.save(); g.filter = `blur(${lerp(9, 0, a)}px)`; g.globalAlpha = 0.45 + 0.55 * a; g.font = 'bold 84px Helvetica'; g.fillText(L[k], 930 + k * 140, 540); g.restore(); }
  g.fillStyle = '#c4202e'; g.fillRect(860, 566, 700, 6); g.font = '22px Helvetica'; g.fillStyle = '#777'; g.fillText('20/40', 1590, 520);
  const op = lipAt('c10_s017', 'kirito', tl);
  const F = bigKir(470, 470, 300, { ...KSTAND, tilt: -0.02 }, { yaw: 0.85, faceFn: talkFace(op, 'squintHard') }); F.blur = 9;
  drawFigs(g, [F], T, { rays: false }); finish(tl, T);
};
SHOT.c10_s018 = (tl, sh, T) => {   // the doctor stamps the clearance form and holds it out: 20/40 - CLEARED
  useLit('office'); camTo({ x: 1080, y: 560, z: 1.4 });
  const op = lipAt('c10_s018', 'doctor', tl), st = tl < 0.42 ? EASE.in(seg(tl, 0.1, 0.42)) : 1 - ss(seg(tl, 0.45, 0.8)), give = ss(seg(tl, 0.9, 1.4));
  const D = docFig(1420, 940, 440, { lean: 0.1 - 0.06 * give, hFx: lerp(0.2, 0.3, give), hFy: lerp(-0.52 + st * 0.06, -0.62, give), hBx: lerp(0.24, 0.32, give), hBy: lerp(-0.62 + st * 0.18, -0.6, give) }, { mir: true, yaw: 0.4, faceFn: talkFace(op, 'docSmile') });
  const K = { ...OK, noBalance: true, pose: kir({ ...KSIT, tilt: 0.02 }, { yaw: 0.35, emo: 'calmLook' }) };
  if (reg('s018', [['kirito', K], ['doctor', D]], { noBalance: true, noClash: true })) return;
  officeRoom(g, T, { wall: 'chart', blur: 2 }); camSet(g, 1); chairUnder(K, 1.3, false);
  // desk edge with the form (before he lifts it)
  drawFigs(g, [K, D], T, { rays: false });
  const hand = figWorld(D, realHand(D.pose, 'handF')); camSet(g, 1); g.save(); g.translate(hand.x - 70, hand.y - 30); g.rotate(-0.08);
  g.fillStyle = '#fbfaf4'; g.fillRect(-60, -80, 150, 190); wl(g, 3, '#8a8a80'); g.strokeRect(-60, -80, 150, 190); wl(g, 2, 'rgba(60,60,60,.5)'); for (let k = 0; k < 7; k++) line2(g, -46, -56 + k * 16, 70, -56 + k * 16);
  g.font = '700 15px Helvetica'; g.fillStyle = '#222'; g.textAlign = 'center'; g.fillText('FIGHT CLEARANCE', 15, -62);
  if (tl > 0.42) { g.save(); g.rotate(-0.18); g.strokeStyle = 'rgba(200,30,40,.9)'; g.lineWidth = 4; g.strokeRect(-48, 40, 130, 44); g.font = '900 20px Helvetica'; g.fillStyle = 'rgba(200,30,40,.92)'; g.fillText('20/40', 17, 60); g.fillText('CLEARED', 17, 80); g.restore(); }
  g.restore();
  if (tl > 0.42 && tl < 0.6) { const c = W2S(hand); pulseRing(g, c.x - 60, c.y + 30, tl - 0.42, 10, 120, '255,255,255', 1, 0.4); }
  finish(tl, T);
};
SHOT.c10_s019 = (tl, sh, T) => {   // merged: wide, low, facing him; Nana small in the doorway | his head turns a few degrees, stops | the window glass: her smeared reflection; he lowers his eyes
  const [i, lt, u] = cuts(tl, [0, 2.8, 4.31]); useLit('office');
  const N = nanaFig(1010, 740, 260, { q: { hy: -0.43, fFx: -0.04, fBx: 0.05, hFx: 0.13, hFy: -0.5, hBx: 0.17, hBy: -0.5, tilt: 0.04 } }); N.blur = 7; N.lk = 0.2;
  if (i === 0) { camTo({ x: 980 + lt * 6, y: 640, z: 1.05 });
    const K = { x: 640, y: 1040, s: 470, noBalance: true, pose: kir({ ...KSIT, tilt: 0.0 }, { yaw: 0.1, emo: 'calmLook', faceFn: faceDart(0.2, 0.05, 'calmLook') }) };
    const D = docFig(1600, 900, 380, { hFx: 0.2, hFy: -0.56, hBx: 0.24, hBy: -0.58, tilt: 0.12 }, { mir: true, yaw: 0.5, emo: 'lowered' });
    if (reg('s019a', [['kirito', K], ['doctor', D]], { noBalance: true })) return;
    officeRoom(g, T, { wall: 'door', blur: 5 }); camSet(g, 1); drawFigs(g, [N], T, { rays: false });
    drawFigs(g, [D], T, { rays: false }); const hd = figWorld(D, realHand(D.pose, 'handF')); camSet(g, 1); g.fillStyle = '#20242c'; g.save(); g.translate(hd.x, hd.y); g.rotate(0.3); g.fillRect(-36, -26, 72, 52); g.fillStyle = 'rgba(140,200,255,.7)'; g.fillRect(-30, -20, 60, 40); g.restore();
    camSet(g, 1); chairUnder(K, 1.4, true); drawFigs(g, [K], T, { rays: false }); finish(tl, T); return; }
  if (i === 1) { camTo({ x: 960, y: 740, z: 1.9 }); const turn = ss(seg(lt, 0.2, 0.7)) * (1 - 0.3 * ss(seg(lt, 0.9, 1.3)));
    const K = { x: 720, y: 1060, s: 460, noBalance: true, pose: kir({ ...KSIT, tilt: 0.05 * turn }, { yaw: -0.1 + 0.5 * turn, emo: 'calmLook', faceFn: faceDart(0.6 * turn, 0.15, 'calmLook') }) };
    if (reg('s019b', [['kirito', K]], { noBalance: true })) return;
    officeRoom(g, T, { wall: 'door', blur: 14 }); N.blur = 14; camSet(g, 1); drawFigs(g, [N], T, { rays: false });
    camSet(g, 1); chairUnder(K, 1.4, true); drawFigs(g, [K], T, { rays: false }); finish(tl, T); return; }
  // the window glass: daylight city soft beyond, her dark smeared reflection; his shoulder and head lower in the foreground
  if (QA_MODE) return; camTo({}); const pz = 1 + 0.12 * eio(u), low = ss(seg(lt, 1.2, 2.0));
  g.setTransform(pz, 0, 0, pz, 960 * (1 - pz), 540 * (1 - pz));
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#e8f2fa'], [1, '#bccbd6']]); g.fillRect(0, 0, W, H);
  g.save(); g.filter = 'blur(26px)'; g.globalAlpha = 0.6; for (let k = 0; k < 9; k++) { g.fillStyle = `hsl(210,${10 + k * 2}%,${70 - k * 3}%)`; g.fillRect(100 + k * 200, 560 - (k % 3) * 120, 160, 700); } g.restore();
  for (let y = 0; y < H; y += 26) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, y, W, 9); g.fillStyle = 'rgba(120,140,150,.25)'; g.fillRect(0, y + 9, W, 2); }
  g.save(); g.globalAlpha = 0.42; g.filter = 'blur(16px)'; g.fillStyle = '#2a2a34'; g.beginPath(); g.ellipse(1240, 420, 70, 80, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(1240, 640, 110, 190, 0, 0, 7); g.fill(); g.fillStyle = '#2f8a86'; g.fillRect(1150, 520, 180, 200); g.restore();
  g.fillStyle = '#e8ece8'; g.fillRect(0, 0, 90, H); g.fillRect(W - 90, 0, 90, H);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const F = bigKir(420, 470, 230, { ...KSTAND, tilt: 0.12 * low }, { yaw: 0.6, emo: low > 0.5 ? 'lowered' : 'calmLook' }); F.blur = 3;
  drawFigs(g, [F], T, { rays: false }); finish(tl, T);
};
SHOT.c10_s022 = (tl, sh, T) => {   // from behind Nana in the doorway: her back and hearing aids big; the back of his head in the chair beyond
  if (QA_MODE) return; useLit('office'); camTo({ x: 820, y: 500, z: 1.3 }); officeRoom(g, T, { wall: 'chart', blur: 4 });
  const Kb = { x: 820, y: 960, s: 360, mir: true, noBalance: true, pose: kir({ ...KSIT, tilt: 0 }, { yaw: 0, faceFn: () => {}, plaster: null }) };
  camSet(g, 1); chairUnder(Kb, 1.1, true); drawFigs(g, [Kb], T, { rays: false });
  const op = lipAt('c10_s022', 'nana', tl);
  const Sx = 2300, N = nanaFig(0, 0, 1, { back: true, q: { tilt: 0.04 + op * 0.03, hFx: 0.1, hFy: -0.46, hBx: 0.14, hBy: -0.46 }, head: { aidLed: 0.5 } }); Object.assign(N, { x: 1400, y: 380 + 0.93 * Sx * 0.76, s: Sx * 0.76, screen: true, lk: 0.5 }); N.pose.legs = false;
  drawFigs(g, [N], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#e8e6e0'; g.fillRect(0, 0, 120, H); g.fillRect(W - 100, 0, 100, H); g.fillRect(0, 0, W, 90);
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(110, 0, 10, H); finish(tl, T);
};
SHOT.c10_s023 = (tl, sh, T) => {   // knee height: he stands and fixes his eyes ahead; the light goes hard and white (the arena pre-laps)
  useLit('office'); const up = eio(seg(tl, 0.0, 0.6)), hard = ss(seg(tl, 0.5, 1.5));
  camTo({ x: 880, y: 700 - up * 30, z: 2.0 + tl * 0.08 });
  const q = mixQ({ ...KSIT, hx: 0.04, lean: 0.25, hFx: 0.2, hFy: -0.32, hBx: 0.26, hBy: -0.33 }, { ...KSTAND, hy: -0.44, lean: 0.03, fFx: 0.12, fBx: 0.24, hx: 0.18, hFx: 0.14, hFy: -0.43, hBx: 0.26, hBy: -0.43 }, up);
  const K = { x: 820, y: 1000, s: 440, noBalance: true, pose: kir(q, { yaw: 0.0, emo: 'set', armFOver: false, armBOver: false }) };
  if (reg('s023', [['kirito', K]], { noBalance: true, snap: true })) return;
  officeRoom(g, T, { wall: 'door', blur: 14 }); camSet(g, 1); examChair(g, 838, 1043, 1.3, true); drawFigs(g, [K], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(30,25,45,${0.6 * hard})`; g.fillRect(0, 0, W, H); g.restore();
  const hd = W2S(headOf(K)); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = grad(g, 0, hd.y - 400, 0, hd.y + 200, [[0, `rgba(255,252,240,${0.0})`], [0.6, `rgba(255,252,240,${0.35 * hard})`], [1, 'rgba(255,252,240,0)']]); g.beginPath(); g.moveTo(hd.x - 120, -100); g.lineTo(hd.x + 120, -100); g.lineTo(hd.x + 420, H); g.lineTo(hd.x - 420, H); g.fill(); g.restore();
  finish(tl, T);
};
// ---------------------------------------------------------------- dispatcher + QA hook
function shotAt(t) { const f = Math.round(t * 30); for (const s of SHOTS) { const a = Math.round(s.T0 * 30); if (f >= a && f < a + s.n) return [s, (f - a) / 30]; } const s = SHOTS.at(-1); return [s, (s.n - 1) / 30]; }
function chapterFrame(t) {
  const [s, tl] = shotAt(t); CAST.tally = false; LIT.on = true;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const fn = SHOT[s.id]; if (fn) fn(tl, s, t); else { g.fillStyle = '#300'; g.fillRect(0, 0, W, H); }
}
// ---------------------------------------------------------------- dispatcher + QA hook
function shotAt(t) { const f = Math.round(t * 30); for (const s of SHOTS) { const a = Math.round(s.T0 * 30); if (f >= a && f < a + s.n) return [s, (f - a) / 30]; } const s = SHOTS.at(-1); return [s, (s.n - 1) / 30]; }
function chapterFrame(t) {
  const [s, tl] = shotAt(t); CAST.tally = false; LIT.on = true;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const fn = SHOT[s.id]; if (fn) fn(tl, s, t); else { g.fillStyle = '#300'; g.fillRect(0, 0, W, H); }
}
function QA_FIGS(t) { QA_MODE = true; QA_REG = []; try { const [s, tl] = shotAt(t); const fn = SHOT[s.id]; if (fn) fn(tl, s, t); } finally { QA_MODE = false; } return QA_REG.map(r => Object.assign(r, { shot: r.shot })); }
