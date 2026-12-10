// =================== c05 shots: the coin. Gym in the evening; Kirito 13 -> 17 with the black wrap only (no gauze from now on) ===================
// Sonar curve: c01 grow 0 (flash-forward); c05 grow 0.1 = first coin read ("Quarter. Heads."), two short blurry rings.
const SFX = {"c05_s001": [[0, "room_tone", 0], [0.62, "coin", 0], [0.8, "coin_roll", -4], [0.3, "cloth", -10]], "c05_s002": [[0, "coin_spin", -2], [0.5, "coin", -10], [0.64, "room_tone", 0], [1.2, "coin", -6], [2.2, "coin", -8], [2.9, "coin", -10], [3.48, "cloth_rustle", -12], [0.7, "step", -12], [3.6, "swish", -14], [3.7, "cloth", -8]], "c05_s005": [[0, "room_tone", 0]], "c05_s006": [[0, "hard_cut_silence"], [0, "room_tone", -6], [0.1, "swish", -10]], "c05_s007": [[0, "room_tone", -4], [0.7, "coin_ring", -18]], "c05_s009": [[0.15, "coin_scrape", 0], [0.1, "cloth", -10], [0.5, "pat", -10]], "c05_s010": [[0, "room_tone", 0], [0.05, "swish", -12], [0.1, "cloth", -8]], "c05_s011a": [[0.25, "coin", -4], [0.5, "swish", -14]], "c05_s011b": [[0.2, "coin", -4], [0.35, "coin_roll", -10], [0.6, "cloth", -10], [0.85, "swish", -14]], "c05_s011c": [[0.2, "coin", -4], [0.3, "coin_roll", -6], [0.35, "swish", -14]], "c05_s011d": [[0.2, "coin", -4], [0.3, "coin_roll", -6], [0.75, "shoe_tap", 0], [0.45, "step", -6]], "c05_s011e": [[0.2, "coin", -4], [0.25, "whisper", -12]], "c05_s012": [[0, "coin_hits_fast", -4], [0.6, "coin_hits_cascade", -6], [2.0, "coin_hits_cascade", -8]], "c05_s014": [[0, "coin", -2], [0.02, "coin_spin", -8], [0.7, "hard_cut_silence"], [0.72, "sonar_ping", 0], [1.12, "sonar_ping", -6]], "c05_s015": [[0.2, "cardigan_rustle", -2], [1.0, "pocket", 0], [0.1, "cloth", -6], [0.7, "step", -10]], "c05_s016": [[0.1, "coin_scrape", -6], [0.68, "slipper", -4], [1.5, "coins_in_pocket", 2], [0.7, "step", -10], [1.0, "step", -10], [1.3, "step", -12]], "c05_s019": [[0, "radio_low", -4], [0, "room_tone", 0]], "c05_s020": [[0, "radio_low", -6], [3.9, "knob_click", 0], [4.0, "radio_crowd_swell", -6], [3.85, "step", -10], [4.1, "step", -10], [4.35, "step", -10], [4.6, "cloth", -8]]};

const EVE_K = 'rgba(30,14,10,', EVE_N = 'rgba(30,16,20,';
const tint = (F, col, a) => Object.assign(F, { after: c => { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = col + a + ')'; c.fillRect(0, 0, W, H); c.restore(); } });
function atHead(pose, sx, sy, S, o = {}) { const hc = rigHead(pose), mir = !!o.mir; return Object.assign({ x: sx - (mir ? -hc.x : hc.x) * S, y: sy - hc.y * S, s: S, mir, screen: true, pose }, o); }
const FLY = 1150, NX5 = 720, KX5 = 1200, COIN0 = 930, OX = -240, OY = -250;   // shot coordinates are the old set's; OX/OY move them onto the lead's floor (y 900 at z 0)
const cam5 = c => camTo(Object.assign({}, c, { x: c.x + OX, y: c.y + OY }));   // the gym floor in front of the ring: Nana left, Kirito right (facing her)
const eve = (k = 0) => gymMood(['evening', 'evening', 'night', 'day', 'evening'][k] || 'evening', [null,
  { win: [255, 160, 90], sky: ['#3a3058', '#e08a50'] },     // autumn
  { win: [170, 190, 220], sky: ['#2a3448', '#8a9ab0'] },    // winter
  { win: [220, 230, 170], sky: ['#4a5a6a', '#d8dcb0'] },    // spring
  { win: [255, 130, 60], sky: ['#5a2a3a', '#ff9a40'] }][k] || { win: [255, 160, 90], sky: ['#3a3058', '#e08a50'] });
function kirAge(age, q, o = {}, x = KX5, y = FLY) { const s = 400 * AGE_S[age]; return { x: x + OX, y: y + OY, s, mir: true, pose: toPose(Object.assign({}, STANDQ, { hy: -0.44, fFx: -0.07, fBx: 0.08, hFx: -0.04, hBx: 0.07 }, q), Object.assign({ faceFn: faceWrap('bandFlat'), yaw: 0.25, headFx: wrapFx(), noContact: false, armFOver: true, armBOver: true }, o)) }; }
function nanaStand(q = {}, o = {}, x = NX5, y = FLY) { return nanaF(x + OX, y + OY, 400, Object.assign({ q: Object.assign({ hx: 0, hy: -0.41, lean: 0.08, fFx: -0.07, fBx: 0.08, hFx: 0.03, hFy: -0.42, hBx: 0.12, hBy: -0.44, tilt: 0.06 }, q), emo: 'nanaLook' }, o)); }
// Nana's arm out, coin pinched, then released (handB = far arm, in front)
const NDROP = { hBx: 0.3, hBy: -0.55, lean: 0.1 };
const NSQUAT = { hx: 0.0, hy: -0.16, lean: 0.62, fFx: -0.07, fBx: 0.08, hFx: 0.2, hFy: -0.2, hBx: 0.42, hBy: -0.08, tilt: 0.3 };
// a coin on the floor in world space (lying flat, seen low: squashed), its spin phase, its wobble rings
function floorCoin(ctx, p, t, o = {}) { const sp = o.spin ?? 0, tilt = o.flat ? 0.3 : 0.3 + 0.7 * Math.abs(Math.cos(sp)); const q = W2S(P(p.x + OX, p.y + OY)), z = CAM.z; ctx.setTransform(1, 0, 0, 1, 0, 0); coin(ctx, q.x, q.y - 4 * z, 9 * z * (o.k || 1), tilt, o.glint ?? 0.5, 0); }
// coin path for a drop at time td from hand h: falls, bounces twice, rolls to the rest point r, settles
function coinAt(t, td, h, r) { const u = t - td; if (u < 0) return { p: h, air: true }; const fall = Math.sqrt(2 * (FLY - h.y) / 2600);
  if (u < fall) return { p: P(h.x + (r.x - h.x) * 0.15 * u / fall, h.y + 1300 * u * u), air: true };
  const v = u - fall, roll = clamp(v / 0.9, 0, 1), b = Math.abs(Math.sin(v * 18)) * 22 * Math.exp(-v * 7);
  return { p: P(lerp(h.x + (r.x - h.x) * 0.15, r.x, EASE.out(roll)), FLY - b), air: false, hit: v, spin: v * 30 * Math.exp(-v * 1.5) }; }

// ---------------------------------------------------------------- the shots
SHOT.c05_s001 = (tl, sh, T) => {   // her hand holds the coin out, opens; the camera tilts down after it to the floor
  if (QA_MODE) return; eve(1); gymLight();
  const tilt = EASE.io(seg(tl, 0.35, 1.0)); cam5({ x: 900, y: lerp(560, 1080, tilt), z: 2.6 });
  gymBG(g, T, { dof: 10 });
  const hp = W2S(P(880 + OX, 620 + OY)), open = tl > 0.3, cy = tl < 0.3 ? hp.y + 40 : hp.y + 40 + 2600 * (tl - 0.3) ** 2 * 0.5 * 2.6;
  g.setTransform(1, 0, 0, 1, 0, 0);
  hand(g, hp.x - 60, hp.y, 380, -0.25, { pose: open ? 'open' : 'pinch', sleeveLen: 4 });
  const fl = W2S(P(930 + OX, FLY + OY)); const land = cy >= fl.y - 10;
  coin(g, hp.x + (open ? 120 : 150), land ? fl.y - 10 : cy, 34, land ? 0.35 : 0.8 + 0.2 * Math.sin(tl * 30), 0.6, tl * 9);
  if (land) pulseRing(g, hp.x + 120, fl.y - 10, tl - 0.62, 20, 300, '255,235,200', 2, 0.6, 0.35);
  finish(tl, T);
};
SHOT.c05_s002 = (tl, sh, T) => {   // merged s002 (macro: the coin spins down) + s003 (wide: three evenings of drops) + s004 (knee height: his arm rises, unsure)
  const [i, lt, u] = cutIdx(tl, [0, 0.64, 3.48]); eve(1); gymLight();
  if (i === 0) { if (QA_MODE) return;
    cam5({ x: 960, y: FLY - 30, z: 4.2 }); gymBG(g, T, { dof: 20, motes: false });
    const sp = (tl + 1.4) * 22 * Math.exp(-(tl + 0.6) * 1.6), w = Math.abs(Math.cos(sp)); g.setTransform(1, 0, 0, 1, 0, 0);
    // floorboards close (sharp), the coin wobbling down on its edge
    g.save(); g.fillStyle = grad(g, 0, 700, 0, 1080, [[0, 'rgba(90,60,40,.0)'], [1, 'rgba(120,80,50,.9)']]); g.fillRect(0, 700, W, 380); wl(g, 3, 'rgba(20,10,6,.6)'); for (let k = -8; k < 12; k++) line2(g, 960 + k * 120, 700, 960 + k * 260, 1080); g.restore();
    coin(g, 960, 820, 150, 0.25 + 0.75 * w * 0.6, 0.7, Math.sin(sp) * 0.3);
    for (let k = 0; k < 4; k++) pulseRing(g, 960, 880, (tl * 3 + k * 0.25) % 1, 160, 460, '255,235,200', 1, 0.8, 0.35);
    finish(tl, T); return; }
  if (i === 1) {   // wide: Nana from behind on the left, Kirito facing her; three ghosted drops stack up while the window light shifts
    cam5({ x: 960, y: 930, z: 1.45 }); const k = Math.min(2, Math.floor(lt / 0.95)), lk = lt - k * 0.95;
    eve(1);
    const N = nanaStand(lk < 0.3 ? NDROP : {}, {}), K = kirAge(13, { tilt: 0.05 }, { headFx: wrapFx(), yaw: 0.55 });
    if (reg('s003', [['kirito', K], ['nana', N]], { noFacing: true })) return;
    gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.12); tint(N, EVE_N, 0.2); drawFigs(g, [N, K], T);
    for (let j = 0; j <= k; j++) { const c = coinAt(j === k ? lk : 2, 0.3, P(NX5 + 92, FLY - 150), P(COIN0 + j * 60, FLY)); if (j !== k) continue; g.save(); camSet(g, 1); floorCoin(g, c.p, T, { spin: c.spin }); g.restore(); }
    finish(tl, T); return; }
  // knee height: his arm rises slowly, unsure (the far arm, a finger coming out)
  const r = EASE.io(seg(lt, 0.1, 1.0)), K = kirAge(13, { hBx: lerp(0.08, 0.3, r), hBy: lerp(-0.4, -0.66, r), tilt: lerp(0.05, -0.04, r) }, { handFx: pointFx(r), faceFn: faceWrap('bandFlat') });
  const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x - 80, y: hd.y + 170, z: 2.2 + lt * 0.03 });
  if (reg('s004', [['kirito', K]])) return;
  gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.1); drawFigs(g, [K], T); finish(tl, T);
};
SHOT.c05_s005 = (tl, sh, T) => {   // "Listen." His ear (the knot behind it) sharp; Nana a soft shape far back
  eve(1); gymLight(); const pose = toPose(Object.assign({}, STANDQ, { tilt: 0.04 }), { faceFn: faceWrap('bandGrim'), yaw: 0.2, headFx: wrapFx(), noContact: true, armFOver: false, armBOver: false, legs: false });
  const K = atHead(pose, 1180, 500, 3600, { mir: true });
  if (reg('s005', [['kirito', K]])) return;
  cam5({ x: 820, y: 860, z: 1.6 }); gymBG(g, T, { dof: 16 });
  const N = nanaStand({}, { faceFn: faceTalk('nanaLook', lipAt('c05_s005', 'nana', tl), Math.round(tl * 30)) }); N.blur = 12; tint(N, EVE_N, 0.3); drawFigs(g, [N], T);
  tint(K, EVE_K, 0.08); drawFigs(g, [K], T, { rays: false }); finish(tl, T);
};
SHOT.c05_s006 = (tl, sh, T) => {   // deadpan symmetrical wide: he points hard at the poster wall; the coin glints behind his heels
  eve(1); gymLight(); cam5({ x: 900, y: 930, z: 1.35 });
  const K = kirAge(13, { hBx: 0.34, hBy: -0.84, lean: -0.02, tilt: -0.12 }, { handFx: pointFx(1), faceFn: faceWrap('bandRaise') }, 960), N = nanaStand({}, {}, 420); N.blur = 1.2;
  if (reg('s006', [['kirito', K], ['nana', N]], { noFacing: true })) return;
  gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.12); tint(N, EVE_N, 0.2); drawFigs(g, [N, K], T);
  camSet(g, 1); floorCoin(g, P(1010, FLY + 4), T, { flat: true, glint: 0.6 + 0.4 * Math.sin(tl * 5) }); finish(tl, T);
};
SHOT.c05_s007 = (tl, sh, T) => {   // over his arm onto the bare wall (push in: nothing there) | the coin sharp on the floor, his heels soft beyond
  const [i, lt, u] = cutIdx(tl, [0, 0.7]); eve(1); gymLight();
  const K = kirAge(13, { hBx: 0.34, hBy: -0.84, lean: -0.02, tilt: -0.12 }, { handFx: pointFx(1), faceFn: faceWrap('bandRaise') }, 960);
  if (i === 0) { const gl = figWorld(K, realHand(K.pose, 'handB')); camTo({ x: gl.x - 60 - lt * 80, y: gl.y - 80, z: 2.0 + lt * 0.8 });
    if (reg('s007', [['kirito', K]])) return; gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.12); drawFigs(g, [K], T); finish(tl, T); return; }
  if (QA_MODE) return;
  cam5({ x: 1080, y: FLY - 20, z: 4.0 }); gymBG(g, T, { dof: 16 }); K.blur = 10; tint(K, EVE_K, 0.25); drawFigs(g, [K], T, { rays: false });
  g.setTransform(1, 0, 0, 1, 0, 0); coin(g, 1250, 930, 70, 0.35, 0.8 + 0.2 * Math.sin(tl * 4), 0.2); finish(tl, T);
};
SHOT.c05_s009 = (tl, sh, T) => {   // "Late." Hands only: her fingers pick the coin off the floor
  if (QA_MODE) return; eve(1); gymLight(); cam5({ x: 1120, y: FLY - 30, z: 4.0 }); gymBG(g, T, { dof: 18 });
  const k = EASE.io(seg(tl, 0.0, 0.3)), up = EASE.io(seg(tl, 0.45, 1.0)); g.setTransform(1, 0, 0, 1, 0, 0);
  const ang = Math.PI * 0.78, S = 420, loc = P(0.634, -0.379), off = P(Math.cos(ang) * loc.x - Math.sin(ang) * loc.y, Math.sin(ang) * loc.x + Math.cos(ang) * loc.y);
  const cp = P(1000, lerp(930, 600, up)), rest = P(cp.x - off.x * S, cp.y - off.y * S), hp = lerpP(P(1700, 380), rest, k);
  if (up <= 0) coin(g, 1000, 930, 70, 0.35, 0.6, 0.2);
  hand(g, hp.x, hp.y, S, ang, { pose: k < 0.95 ? 'open' : 'pinch', sleeveLen: 3 });
  if (up > 0) coin(g, cp.x, cp.y, 46, 0.55, 0.4, 0.5);
  finish(tl, T);
};
SHOT.c05_s010 = (tl, sh, T) => {   // his arm drops; "LATE." stacks up three times around his head, each one quieter
  eve(2); gymLight(); const dr = EASE.io(seg(tl, 0.0, 0.5));
  const K = kirAge(13, { hBx: lerp(0.34, 0.08, dr), hBy: lerp(-0.84, -0.4, dr), tilt: lerp(-0.12, 0.1, dr) }, { handFx: pointFx(1 - dr), faceFn: faceWrap('bandGrim') }, 960);
  const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x, y: hd.y + 120, z: 2.6 + 0.2 * eio(tl / 1.5) });
  if (reg('s010', [['kirito', K]])) return;
  gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.12); drawFigs(g, [K], T); finish(tl, T);
  const hs = W2S(hd); [[1380, 220, 0.15], [1430, 360, 0.55], [1470, 490, 0.95]].forEach(([x0, y0, t0], j) => popText(g, 'LATE.', x0, y0, seg(tl, t0, t0 + 0.2) * (1 - j * 0.3) + 0.001, 110 - j * 18, `rgba(255,255,255,${1 - j * 0.28})`));
};
// the time-lapse: one locked camera; Nana a back figure left, Kirito right; window light changes per year
function lapse(tl, T, age, wk, act) {
  eve(wk); gymLight(); cam5({ x: 960, y: 930, z: 1.45 });
  const drop = 0.2, rest = P(act.rest ?? 1020, FLY), c = coinAt(tl, drop, P(NX5 + 92, FLY - 150), rest);
  const nq = act.nq ? act.nq(tl) : (tl < drop ? NDROP : {}), N = nanaStand(nq, {}); N.blur = 1.2;
  const K = kirAge(age, act.kq(tl, c), act.ko ? act.ko(tl) : {});
  if (reg('lapse' + age, [['kirito', K], ['nana', N]], { noFacing: true, snap: act.snap?.(tl) })) return;
  gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.12); tint(N, EVE_N, 0.2); drawFigs(g, [N, K], T);
  if (!act.hideCoin?.(tl)) { camSet(g, 1); floorCoin(g, c.p, T, { spin: c.spin }); }
  finish(tl, T); popText(g, String(age), 160, 180, seg(tl, 0, 0.12) + 0.01, 90, '#ffd27a');
}
const PT = (r, x, y) => ({ hBx: lerp(0.08, x, r), hBy: lerp(-0.4, y, r) });
SHOT.c05_s011a = (tl, sh, T) => lapse(tl, T, 13, 1, { kq: t => Object.assign(PT(EASE.io(seg(t, 0.5, 0.8)), 0.3, -0.85), { tilt: -0.1 }), ko: t => ({ handFx: pointFx(seg(t, 0.5, 0.8)), faceFn: faceWrap('bandRaise') }), rest: 1330 });   // points the wrong way (the coin rolls behind him)
SHOT.c05_s011b = (tl, sh, T) => lapse(tl, T, 14, 2, { kq: t => Object.assign(PT(EASE.io(seg(t, 0.85, 1.05)), 0.32, -0.52), { tilt: 0.1 }), ko: t => ({ handFx: pointFx(seg(t, 0.85, 1.05)), faceFn: faceWrap('bandGrim') }), rest: 900,
  nq: t => t < 0.2 ? NDROP : mixQ({}, NSQUAT, EASE.io(seg(t, 0.55, 0.85))), hideCoin: t => t > 0.9 });   // right way, too late: she is already picking it up
SHOT.c05_s011c = (tl, sh, T) => lapse(tl, T, 15, 3, { kq: (t, c) => { const tgt = figLocal(kirAge(15, {}), P(c.p.x + OX, c.p.y + OY)); const r = EASE.io(seg(t, 0.35, 0.5)); return Object.assign(PT(r, clamp(tgt.x * 0.7, 0.18, 0.34), -0.56), { tilt: 0.12, lean: 0.06 }); },
  ko: t => ({ handFx: pointFx(seg(t, 0.35, 0.5)), faceFn: faceWrap('bandFlat') }), rest: 1080 });   // points before it stops: the finger tracks it
SHOT.c05_s011d = (tl, sh, T) => lapse(tl, T, 16, 4, { kq: t => { const lift = Math.sin(Math.PI * seg(t, 0.45, 0.75)); return { hy: -0.44 + 0.02 * Math.min(1, seg(t, 0.4, 0.5) * (1 - seg(t, 0.9, 1.1))), fFx: -0.07 - 0.1 * seg(t, 0.45, 0.75), fFy: -0.06 * lift, tilt: 0.14, lean: 0.06 }; },
  ko: () => ({ faceFn: faceWrap('bandFlat') }), rest: 1010, snap: t => t > 0.7 && t < 0.8 });   // traps it rolling with his foot
SHOT.c05_s011e = (tl, sh, T) => lapse(tl, T, 17, 1, { kq: () => ({ tilt: 0.04 }), ko: t => ({ faceFn: faceBand('bandFlat', t > 0.22 && t < 0.5 ? 0.6 : 0, Math.round(t * 30), true) }), rest: 1020 });   // says a word as it drops
SHOT.c05_s012 = (tl, sh, T) => {   // merged s012 (the five ages overlap and settle into 17; window cycles fast) + s013 (top-down: ghost coins pile up, dents in the wood)
  const [i, lt, u] = cutIdx(tl, [0, 1.96]);
  if (i === 0) { const cyc = Math.floor(lt * 7) % 4; eve(cyc + 1); gymLight(); cam5({ x: 960, y: 930, z: 1.45 });
    const ages = [13, 14, 15, 16, 17], K = kirAge(17, { tilt: 0.04 });
    if (reg('s012', [['kirito', K]])) return;
    gymBG(g, T, { kit: false }); const ghosts = ages.slice(0, 4).map((a, j) => { const F = kirAge(a, { tilt: 0.04 + (j - 2) * 0.02, lean: 0.02 * j }, {}, KX5 - (4 - j) * 70); F.alpha = 0.55 * (1 - ss(seg(lt, 0.4 + j * 0.15, 1.3 + j * 0.1))); F.shadow = false; tint(F, EVE_K, 0.3); return F; }).filter(F => F.alpha > 0.01);
    tint(K, EVE_K, 0.12); K.alpha = 0.6 + 0.4 * ss(seg(lt, 0.4, 1.3)); const N = nanaStand({}, {}); N.blur = 1.2; N.alpha = 1 - ss(seg(lt, 0.2, 0.9)); tint(N, EVE_N, 0.2); drawFigs(g, [N, ...ghosts, K], T);
    if (Math.floor(lt * 11) % 3 === 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, W, H); }   // bulbs flicker as the days go by
    finish(tl, T); return; }
  if (QA_MODE) return; g.setTransform(1, 0, 0, 1, 0, 0);
  // top-down floorboards in raking window light
  const r = rng(51); g.fillStyle = '#5a3c26'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 14; k++) { g.fillStyle = `hsl(${24 + r() * 8},${34 + r() * 10}%,${24 + r() * 8}%)`; g.fillRect(0, k * 84, W, 82); wl(g, 3, 'rgba(15,8,4,.7)'); line2(g, 0, k * 84 + 82, W, k * 84 + 82); for (let j = 0; j < 3; j++) { const x = r() * W; line2(g, x, k * 84, x, k * 84 + 82); } for (let j = 0; j < 12; j++) { g.fillStyle = 'rgba(30,16,8,.25)'; g.fillRect(r() * W, k * 84 + r() * 80, 80 + r() * 200, 2); } }
  const cz = 1 + 0.25 * eio(lt / 2.04); g.setTransform(cz, 0, 0, cz, 960 * (1 - cz), 540 * (1 - cz));
  const n = Math.floor(420 * EASE.out(seg(lt, 0, 1.6))); const rc = rng(9);
  for (let k = 0; k < 420; k++) { const a = rc() * 7, d = Math.abs(rc() + rc() - 1) * 300, x = 960 + Math.cos(a) * d, y = 600 + Math.sin(a) * d * 0.75, rot = rc() * 6;
    g.beginPath(); g.ellipse(x, y, 12, 10, rot, 0, 7); g.fillStyle = 'rgba(40,20,10,.18)'; g.fill(); g.beginPath(); g.arc(x + 1, y + 1, 11, 0.2, 1.6); wl(g, 2, 'rgba(255,210,160,.35)'); g.stroke();   // a dent in the wood
    if (k < n) { g.beginPath(); g.ellipse(x + 4, y + 5, 22, 20, 0, 0, 7); g.fillStyle = 'rgba(20,10,4,.45)'; g.fill(); coin(g, x, y, 22, 1, k > n - 12 ? 0.6 : 0, rot); } }
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = grad(g, 0, 0, W, 0, [[0, 'rgba(255,150,80,.18)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.35)']]); g.fillRect(0, 0, W, H);
  finish(tl, T); popText(g, '≈ 1,800 COINS', 960, 180, seg(lt, 0.2, 0.5) + 0.001, 96, '#ffd27a');
};
SHOT.c05_s014 = (tl, sh, T) => {   // knee height: "Quarter." then the sense view: the coin read by sound — "Heads." (sonar grow 0.1)
  eve(1); gymLight(); const v = lipAt('c05_s014', 'kirito', tl), f = Math.round(tl * 30);
  const K = kirAge(17, { tilt: 0.06 }, { faceFn: faceBand('bandGrim', v, f, true) });
  const hd = figWorld(K, rigHead(K.pose));
  if (tl < 0.7) { camTo({ x: hd.x - 20, y: hd.y + 170, z: 1.7, rot: 0.05 }); if (reg('s014', [['kirito', K]])) return; gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.1); drawFigs(g, [K], T); finish(tl, T); return; }
  cam5({ x: 1100, y: 1000, z: 1.9 }); if (reg('s014', [['kirito', K]])) return;
  const lt = tl - 0.7, ear = W2S(figWorld(K, add(rigHead(K.pose), P(-0.07, 0.01)))), cp = W2S(P(1020 + OX, FLY - 6 + OY));
  const lines = []; for (let k = 0; k < 6; k++) { const a = W2S(P(300 + k * 60 + OX, FLY + k * 40 + OY)), b = W2S(P(1900 + OX, FLY + k * 40 + OY)); lines.push([a.x, a.y, b.x, b.y]); }
  sonarView(g, lt, { ear, grow: 0.1, figs: [Object.assign({}, K, { sonCol: 'rgba(186,140,255,.35)' })], threat: { at: cp, r: 30, label: 'QUARTER · HEADS' }, lines });
  // the coin itself: a spinning outline in the threat red as the first ring passes
  const a = clamp((lt - 0.1) / 0.3, 0, 1); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(cp.x, cp.y); g.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(lt * 9))); g.beginPath(); g.arc(0, 0, 20, 0, 7); wl(g, 3, '#ff5a66'); g.stroke(); g.restore(); }
  letterbox();
};
SHOT.c05_s015 = (tl, sh, T) => {   // from behind Nana as she bends, picks the coin up and pockets it; Kirito soft beyond, waiting
  eve(1); gymLight(); const NST = { hx: 0, hy: -0.41, lean: 0.08, fFx: -0.07, fBx: 0.08, hFx: 0.03, hFy: -0.42, hBx: 0.12, hBy: -0.44, tilt: 0.06 };
  const nq = keyed(tl, [[0.05, NST], [0.5, NSQUAT], [0.65, NSQUAT], [1.1, Object.assign({}, NST, { hBx: 0.04, hBy: -0.4 })]]);
  const N = nanaStand(nq, { emo: 'nanaShut' }, 860), K = kirAge(17, { tilt: 0.06 }, {}, 1330);
  cam5({ x: 1050, y: 900, z: 1.7 });
  if (reg('s015', [['kirito', K], ['nana', N]], { noFacing: true, noBalance: true })) return;
  gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.15); tint(N, EVE_N, 0.2); drawFigs(g, [K, N], T);
  { const hw = figWorld(N, realHand(N.pose, 'handB')); if (tl < 0.5) floorCoin(g, P(975, FLY), T, { flat: true }); else if (tl < 1.0) floorCoin(g, P(hw.x - OX, hw.y + 4 - OY), T, { k: 0.8 }); }
  finish(tl, T);
};
SHOT.c05_s016 = (tl, sh, T) => {   // merged s016 (the coin, heads up, a frame before her fingers) + s017 (she walks off soft; he waits, head tilted) + s018 (the pocket sags, clink)
  const [i, lt, u] = cutIdx(tl, [0, 0.68, 1.5]); eve(1); gymLight();
  if (i === 0) { if (QA_MODE) return; cam5({ x: 1000, y: FLY - 30, z: 4.2 }); gymBG(g, T, { dof: 18 }); g.setTransform(1, 0, 0, 1, 0, 0);
    coin(g, 960, 800, 150, 0.42, 0.8, 0.1); hand(g, 1500 - lt * 300, 500 + lt * 150, 460, Math.PI * 0.8, { pose: 'open', sleeveLen: 3 }); finish(tl, T); return; }
  if (i === 1) { const K = kirAge(17, { tilt: 0.16 }, { faceFn: faceWrap('bandFlat') }, 1150); const hd = figWorld(K, rigHead(K.pose)); camTo({ x: hd.x + 180, y: hd.y + 170, z: 2.0 });
    if (reg('s017', [['kirito', K]])) return; gymBG(g, T, { kit: false }); tint(K, EVE_K, 0.1); drawFigs(g, [K], T);
    const wk = lt * 1.0, ph = (wk * 1.6) % 1; const N = nanaF(0, 0, 1, { back: true, mir: true, q: { hx: 0, hy: -0.4 + Math.abs(Math.sin(ph * Math.PI * 2)) * 0.01, lean: 0.12, fFx: lerp(-0.1, 0.1, ph), fBx: lerp(0.1, -0.1, ph), hFx: 0.02, hFy: -0.42, hBx: 0.08, hBy: -0.42, tilt: 0.08 } });
    Object.assign(N, atHead(N.pose, 1720 - lt * 200, 380, 1500 * 0.76, { mir: true }), { blur: 12, lk: 0.4 }); N.pose.legs = false; tint(N, EVE_N, 0.3); drawFigs(g, [N], T, { rays: false }); finish(tl, T); return; }
  if (QA_MODE) return; cam5({ x: 700, y: 700, z: 1.6 }); gymBG(g, T, { dof: 20 }); g.setTransform(1, 0, 0, 1, 0, 0);
  // the cardigan pocket, close: knit teal with a ribbed pocket band, the button band at the left; the pocket bellies out as the coin drops in among many
  const sag = 30 * EASE.back(seg(lt, 0.0, 0.25)); g.save();
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#2f8a86'], [1, '#1a5452']]); g.fillRect(0, -50, W, 1200);
  wl(g, 3, 'rgba(8,46,46,.35)'); for (let k = 0; k < 54; k++) { g.beginPath(); g.moveTo(k * 36, -50); g.quadraticCurveTo(6 + k * 36, 540, k * 36, 1150); g.stroke(); }
  if (lt < 0.2) coin(g, 1000, 120 + lt * 1500, 60, 0.9, 0.5, lt * 20);
  g.fillStyle = '#277572'; g.fillRect(180, -50, 150, 1200); wl(g, 6, C.line); line2(g, 330, -50, 330, 1150); for (const y of [120, 520, 920]) { g.beginPath(); g.arc(255, y, 30, 0, 7); g.fillStyle = '#e9dcc4'; g.fill(); wl(g, 5, C.line); g.stroke(); g.fillStyle = '#2a2420'; for (const [dx, dy] of [[-8, -8], [8, -8], [-8, 8], [8, 8]]) { g.beginPath(); g.arc(255 + dx, y + dy, 4, 0, 7); g.fill(); } }
  const pk = c => { c.moveTo(600, 380); c.lineTo(1400, 380); c.quadraticCurveTo(1440 + sag * 0.3, 700, 1330, 880 + sag); c.quadraticCurveTo(1000, 950 + sag * 1.3, 670, 880 + sag); c.quadraticCurveTo(560 - sag * 0.3, 700, 600, 380); c.closePath(); };
  g.beginPath(); pk(g); g.fillStyle = grad(g, 0, 380, 0, 950, [[0, '#2c827e'], [1, '#1f605d']]); g.fill(); g.save(); g.clip();
  for (let k = 0; k < 9; k++) { const x = 720 + k * 72, y = 790 + sag + Math.sin(k * 1.7) * 24; g.beginPath(); g.ellipse(x, y, 34, 20, 0.2 * Math.sin(k), 0, 7); g.fillStyle = 'rgba(10,40,40,.3)'; g.fill(); g.beginPath(); g.ellipse(x - 4, y - 6, 26, 10, 0, 3.4, 6); wl(g, 4, 'rgba(200,255,240,.18)'); g.stroke(); }   // coins pressing through the knit
  g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(1000, 920 + sag, 380, 60, 0, 0, 7); g.fill(); g.restore();
  wl(g, 8, C.line); g.beginPath(); pk(g); g.stroke();
  g.fillStyle = '#3c9f99'; g.fillRect(596, 366, 808, 56); wl(g, 3, 'rgba(8,46,46,.5)'); for (let k = 0; k < 40; k++) line2(g, 600 + k * 20, 368, 600 + k * 20, 420); wl(g, 7, C.line); g.strokeRect(596, 366, 808, 56);
  g.restore(); finish(tl, T);
};
SHOT.c05_s019 = (tl, sh, T) => {   // night: a slow pan along the back wall past the old posters; it stops on the framed photo
  if (QA_MODE) return; gymMood('night'); gymLight(); const u = EASE.out(seg(tl, 0, 1.3));
  camOn(gymInP(lerp(1300, G4.PHOTO.x, u), 450, 736), 0.55, 2.6, 960, 540); gymBG(g, T, { dof: 0.6 }); streetGlow(g); photoVec(g, T, { glare: 0.7 }); finish(tl, T);
};
SHOT.c05_s020 = (tl, sh, T) => {   // merged s020 (push into the photo; his wrap's reflection crosses the glass) + s021 (he sits by the wall, head turned away) + s022 (Nana walks past, turns the radio up)
  const [i, lt, u] = cutIdx(tl, [0, 2.48, 3.8]); gymMood('night'); gymLight();
  if (i === 0) { if (QA_MODE) return; camOn(gymInP(G4.PHOTO.x, G4.PHOTO.y, 736), 0.55, lerp(5.5, 9, eio(u)), 960, 540); gymBG(g, T, { dof: 8 }); streetGlow(g);
    photoVec(g, T, { glare: 0.75, reflect: c => { const x = lerp(-10, 90, seg(lt, 1.6, 2.4)); if (x <= -10 || x >= 90) return; c.save(); c.globalAlpha = 0.3; c.filter = 'blur(1.5px)'; c.fillStyle = '#0a0810'; c.globalAlpha = 0.18; c.beginPath(); c.arc(x, 62, 8, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, 84, 16, 9, 0, Math.PI, 0); c.fill(); c.restore(); } });
    finish(tl, T); return; }
  if (i === 1) {   // he sits on the floor, back to the wall by window 2, head turned away from the photo up on the wall
    const K = placeFig({ kScale: 0.96, mir: false, pose: toPose({ hx: 0, hy: -0.05, lean: 0.05, fFx: 0.3, fFy: 0, fBx: 0.34, fBy: 0, hFx: 0.2, hFy: -0.16, hBx: 0.25, hBy: -0.15, tilt: 0.15, angF: 0.6, angB: 0.6 }, { faceFn: faceWrap('bandFlat'), yaw: 0.6, headFx: wrapFx(), armFOver: true, armBOver: true }) }, 700, 690);
    camOn(gymInP(1000, 560, 700), K.par, 1.8, 960, 540); if (reg('s021', [['kirito', K]], { noBalance: true })) return;
    gymBG(g, T, { dof: 0.8 }); streetGlow(g, 1.4); photoVec(g, T, { glare: 0.7 }); tint(K, NIGHT_K5, 0.05); drawFigs(g, [K], T, { rays: false }); finish(tl, T); return; }
  // Nana walks along the wall past the photo without looking, and turns the radio up (from behind)
  if (QA_MODE) return; camOn(gymInP(1000, 600, 700), 0.57, 1.8, 960, 540);
  const reach = seg(lt, 0.7, 0.9), vol = 0.6 + 0.4 * EASE.io(seg(lt, 0.9, 1.2));
  const S = gymBG(g, T, { radioSharp: true, radio: { vol } });
  const wk = Math.min(lt, 0.8), ph = (wk * 1.7) % 1, x = lerp(640, 880, Math.min(1, lt / 0.8));
  const sw = Math.sin(ph * Math.PI * 2) * (1 - reach), N = nanaF(0, 0, 1, { back: true, mir: false, q: { hx: 0, hy: -0.4 + Math.abs(sw) * 0.01, lean: 0.1, fFx: -0.09 * sw, fFy: -0.04 * Math.max(0, sw), fBx: 0.09 * sw, fBy: -0.04 * Math.max(0, -sw), hFx: 0.02 - 0.05 * sw, hFy: -0.42, hBx: lerp(0.08 + 0.05 * sw, 0.31, reach), hBy: lerp(-0.42, -0.72, reach), tilt: 0.06 } });
  const p = spot(x, 690); Object.assign(N, { x: p.x, y: p.y, s: 400 * p.k * 0.76, par: p.par, footY: p.y }); tint(N, NIGHT_K5, 0.2); drawFigs(g, [N], T, { rays: false });
  finish(tl, T);
};
const NIGHT_K5 = 'rgba(16,10,30,';
function streetGlow(ctx, a = 1) {   // the street lamp through window 2 lights the wall around the photo (cold, soft)
  const c = gymInScr(G4.PHOTO.x - 120, G4.PHOTO.y + 60, 736), R = 900 * c.k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, R); gr.addColorStop(0, `rgba(110,140,210,${0.28 * a})`); gr.addColorStop(0.5, `rgba(90,110,180,${0.1 * a})`); gr.addColorStop(1, 'rgba(90,110,180,0)'); ctx.fillStyle = gr; ctx.fillRect(c.x - R, c.y - R, 2 * R, 2 * R); ctx.restore(); }
