// =================== c02 shots: cut to film/blindfold_boxing/shots/c02.yml, timed to lines/timing.json ===================
// Five years earlier: Nana's gym above the laundromat, the accidental punch, the laugh; the school field and the lime.
// Each shot: SHOT[id](tl, sh, T) with tl = local seconds. Merged rows are cut inside at the narration's sentence starts.
// Sound per shot (local time, cue, dB) for proto/lib/mix.py: keep SFX on ONE line, valid JSON.
const SFX = {"c02_s001": [[0, "dryer", 0], [0, "traffic", 0], [0, "drone", -6], [0.15, "pop_in", -6], [0.5, "step", -6], [1.05, "step", -6], [1.6, "step", -6], [0.9, "cloth", -4]], "c02_s003": [[0, "dryer", 0], [0, "traffic", -2], [0.4, "broom", 2], [0.3, "step", -8], [0.85, "step", -8], [1.4, "step", -8]], "c02_s031": [[0, "traffic", 0], [0.2, "cloth", -6], [0.6, "click", -8]], "c02_s024": [[0, "low_hiss", -10], [0.35, "chalk_scratch", -4], [1.55, "chalk_scratch", -4], [4.7, "chalk_scratch", -4], [6.6, "low_hiss", -6]]};

let QA_MODE = false, QA_REG = [];
function reg(shot, list, o = {}) { if (!QA_MODE) return false; for (const [who, F] of list) QA_REG.push(Object.assign({ who, shot, X: F.x, Y: F.y, S: F.s }, F, typeof o === 'function' ? o(who) : o)); return true; }
const camTo = c => Object.assign(CAM, { x: 960, y: 540, z: 1, rot: 0, sx: 0, sy: 0 }, c);
const camLerp = (a, b, u) => camTo({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), rot: lerp(a.rot || 0, b.rot || 0, u) });
function handheld(tl, amt, seed = 3) { CAM.sx += (Math.sin(tl * 2.3 + seed) + 0.5 * Math.sin(tl * 5.1 + seed * 2)) * amt; CAM.sy += (Math.cos(tl * 1.9 + seed) + 0.5 * Math.sin(tl * 4.3)) * amt * 0.7; }
function drawFigs(ctx, figs, st, o = {}) {
  return litFigures(ctx, figs.map(F => ({
    draw: c => { if (F.screen) c.setTransform(1, 0, 0, 1, 0, 0); else camSet(c, F.par ?? 1); drawFig(c, F, F.st ?? st); if (F.after) F.after(c); },
    z: (F.screen ? 1 : CAM.z) * F.s / 400, foot: (F.noFoot || F.screen) ? null : worldToScreen(F.x, F.y, F.par ?? 1),
    blur: F.blur, k: F.lk, alpha: F.alpha, shadow: F.shadow, ao: F.ao })), o);
}
const W2S = (p, f = 1) => worldToScreen(p.x, p.y, f);
// flashback grade: warm, a touch faded, soft vignette (five years earlier)
function finish(tl, T, o = {}) { grade(g, T);
  if (o.flash !== false) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,196,140,.22)'; g.fillRect(0, 0, W, H); g.restore(); }
  letterbox(); }

const SHOT = {};
// ---------------------------------------------------------------- s024: LIME = ALKALI (chalk on black, merged s024..s027)
// 0 grains drift out of the black, a chalk label hooks onto them | 1.4 two bars, ALKALI taller than ACID (no numbers) |
// 4.56 a chalk cross-section of an eye, grains settle on the front | 6.48 the grains sink through the clear front layer.
const GRAINS = (() => { const r = rng(2402); return Array.from({ length: 90 }, () => ({ x: r(), y: r(), s: 0.6 + r() * 1.6, ph: r() * 7, v: 0.3 + r() * 0.7 })); })();
function chalkBoard(ctx, tl) {   // near-black slate: soft vignette, faint smudges of old chalk
  ctx.setTransform(1, 0, 0, 1, 0, 0); const rg = ctx.createRadialGradient(960, 520, 100, 960, 540, 1150); rg.addColorStop(0, '#1d1c22'); rg.addColorStop(1, '#060608'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  const r = rng(91); ctx.save(); ctx.globalAlpha = 0.022; ctx.filter = 'blur(30px)'; ctx.fillStyle = '#e8e6e0';
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 120 + r() * 260, 30 + r() * 60, r() * 3, 0, 7); ctx.fill(); }
  ctx.restore();
}
function grain(ctx, x, y, s, a = 1) {   // a lime grain: a lit, slightly angular speck with a glow
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(x, y, 0, x, y, s * 5); rg.addColorStop(0, `rgba(255,255,248,${0.35 * a})`); rg.addColorStop(1, 'rgba(255,255,248,0)');
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, s * 5, 0, 7); ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.6); ctx.lineTo(x + s * 0.8, y - s); ctx.lineTo(x + s * 1.1, y + s * 0.5); ctx.lineTo(x - s * 0.4, y + s); ctx.closePath(); ctx.fillStyle = `rgba(250,250,244,${a})`; ctx.fill();
}
function eyeSection(ctx, cx, cy, R, u, lt) {   // side cross-section, front (cornea) to the right: the white wall opens at the back for the nerve and at the front for the clear cornea
  const A0 = Math.PI * 0.28, A1 = Math.PI * 0.84;
  chalk(ctx, chalkArc(cx, cy, R, -A1, -A0, 26), u, 7, 41); chalk(ctx, chalkArc(cx, cy, R, A0, A1, 26), u, 7, 47);   // sclera, two walls
  chalk(ctx, chalkArc(cx + R * 0.3145, cy, R * 0.8355, -1.174, 1.174, 26), seg(u, 0.3, 0.7), 6, 42);                 // cornea: one clear bulge joining the walls
  chalk(ctx, [P(cx + R * 0.7, cy - R * 0.58), P(cx + R * 0.7, cy - R * 0.22)], seg(u, 0.5, 0.75), 5, 43);            // iris top
  chalk(ctx, [P(cx + R * 0.7, cy + R * 0.58), P(cx + R * 0.7, cy + R * 0.22)], seg(u, 0.5, 0.75), 5, 44);            // iris bottom
  chalk(ctx, chalkArc(cx + R * 0.5, cy, R * 0.2, 0, Math.PI * 2, 30), seg(u, 0.6, 0.9), 5, 45);                       // lens
  const nT = P(cx + R * Math.cos(A1), cy - R * Math.sin(A1)), nB = P(cx + R * Math.cos(A1), cy + R * Math.sin(A1));    // optic nerve: a tube from the back opening
  chalk(ctx, [nT, P(nT.x - R * 0.5, nT.y + R * 0.12)], seg(u, 0.7, 0.95), 6, 46); chalk(ctx, [nB, P(nB.x - R * 0.5, nB.y - R * 0.06)], seg(u, 0.7, 0.95), 6, 48);
}
SHOT.c02_s024 = (tl, sh, T) => {
  camTo({}); if (reg('s024', [])) return;
  const cuts = [0, 1.4, 4.56, 6.48, 8.76], i = cuts.findIndex((c, j) => tl >= c && tl < cuts[j + 1]), lt = tl - cuts[Math.max(0, i)];
  chalkBoard(g, tl); g.setTransform(1, 0, 0, 1, 0, 0);
  const ex = 960, ey = 560, ER = 250;   // the eye (sections 2-3)
  if (i === 0) {   // grains in slow motion, a label line hooks one grain
    const z = 1 + tl * 0.06;
    for (const p of GRAINS) { const x = 960 + (p.x - 0.5) * 2100 * z + Math.sin(tl * p.v + p.ph) * 12, y = 540 + (p.y - 0.5) * 1200 * z + tl * 14 * p.v; grain(g, x, y, p.s * 2.2 * z, ss(seg(tl, 0, 0.5)) * (0.5 + 0.5 * p.v)); }
    const a = P(1010, 500); grain(g, a.x, a.y, 7, ss(seg(tl, 0, 0.3)));
    chalk(g, [P(a.x + 14, a.y - 10), P(a.x + 120, a.y - 120), P(a.x + 330, a.y - 120)], seg(tl, 0.25, 0.65), 6, 3);
    chalkText(g, 'LIME = ALKALI', a.x + 345, a.y - 108, 64, seg(tl, 0.55, 0.85), 'left');
  }
  if (i === 1) {   // two bars: alkali burns are more common than acid burns (no numbers: the source gives none)
    const base = 820, a = seg(lt, 0, 0.25);
    chalk(g, [P(560, base), P(1360, base)], seg(lt, 0, 0.3), 6, 11);
    const hA = 430 * ss(seg(lt, 0.12, 0.75)), hC = 190 * ss(seg(lt, 0.3, 0.85));
    for (const [x, h, sd, lab] of [[740, hA, 12, 'ALKALI'], [1120, hC, 13, 'ACID']]) {
      if (h > 2) { chalk(g, [P(x - 95, base), P(x - 95, base - h), P(x + 95, base - h), P(x + 95, base)], 1, 7, sd);
        g.save(); g.beginPath(); g.rect(x - 95, base - h, 190, h); g.clip(); wl(g, 4, 'rgba(245,243,236,.22)'); for (let k = -24; k < 12; k++) line2(g, x - 95 + k * 26, base, x - 95 + k * 26 + 500, base - 500); g.restore(); }
      chalkText(g, lab, x, base + 70, 52, a); }
    chalkText(g, 'EYE BURNS', 960, 250, 56, seg(lt, 0.8, 1.2));
    // a few grains drift down past the alkali bar
    for (let k = 0; k < 14; k++) { const p = GRAINS[k]; grain(g, 640 + p.x * 200, (p.y * 900 + lt * 40 * p.v) % 900 + 60, p.s * 2, 0.6); }
  }
  if (i >= 2) {   // the eye; grains settle on the front, then sink through the clear front layer
    const push = i === 2 ? 1 + lt * 0.03 : 1.06 + lt * 0.05; g.save(); g.translate(ex, ey); g.scale(push, push); g.translate(-ex, -ey);
    eyeSection(g, ex, ey, ER, i === 2 ? seg(lt, 0, 0.65) : 1, tl);
    chalkText(g, 'cornea', ex + ER * 1.45, ey - ER * 0.95, 46, i === 2 ? seg(lt, 0.6, 0.9) : 1, 'left');
    if (i === 2 || i === 3) chalk(g, [P(ex + ER * 1.42, ey - ER * 0.9), P(ex + ER * 1.12, ey - ER * 0.55)], i === 2 ? seg(lt, 0.7, 1.0) : 1, 5, 51, 1, true);
    const settle = i === 2 ? ss(seg(lt, 0.4, 1.5)) : 1, sink = i === 3 ? ss(seg(lt, 0.3, 2.0)) : 0;
    for (let k = 0; k < 26; k++) { const p = GRAINS[k], a = (p.y - 0.5) * 1.3, surf = P(ex + ER * 0.3145 + Math.cos(a) * ER * 0.8355 + 8, ey + Math.sin(a) * ER * 0.8355);
      const from = P(surf.x + 420 + p.x * 200, surf.y - 300 + p.x * 200), deep = P(surf.x - ER * (0.35 + p.v * 0.5), surf.y + (p.x - 0.5) * 40);
      const q = sink > 0 ? lerpP(surf, deep, sink * (0.5 + 0.5 * p.v)) : lerpP(from, surf, settle);
      grain(g, q.x, q.y, p.s * 2.4, 1 - sink * 0.35); }
    if (i === 3) {   // the damage spreads behind the cornea: a faint glow trail
      g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(ex + ER * 0.45, ey, 10, ex + ER * 0.45, ey, ER * 0.9 * sink + 1); rg.addColorStop(0, `rgba(255,250,235,${0.25 * sink})`); rg.addColorStop(1, 'rgba(255,250,235,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(ex + ER * 0.45, ey, ER, 0, 7); g.fill(); g.restore();
      chalkText(g, 'ALKALI GOES THROUGH', ex, ey + ER * 1.38, 54, seg(lt, 0.7, 1.1)); }
    g.restore();
  }
  finish(tl, T, { flash: false });
};
// ---------------------------------------------------------------- s023d: black frame (the scream cut at the hard cut)
SHOT.c02_s023d = (tl, sh, T) => { camTo({}); if (reg('s023d', [])) return; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); };


// ---------------------------------------------------------------- the street (gym_exterior)
function capText(ctx, txt, k, x = 140, y = 930) {   // a quiet lower caption, typed on letter by letter (FIVE YEARS EARLIER)
  if (k <= 0) return; const n = Math.ceil(txt.length * clamp(k * 1.6, 0, 1)), a = clamp(k * 5, 0, 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 54px "Helvetica Neue", Helvetica, "DejaVu Sans", Arial, sans-serif'; ctx.textAlign = 'left';
  ctx.globalAlpha = a; ctx.fillStyle = '#7b4ae0'; ctx.fillRect(x - 24, y - 50, 8, 62);
  ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(8,6,14,.85)'; ctx.strokeText(txt.slice(0, n), x, y); ctx.fillStyle = '#f4efe6'; ctx.fillText(txt.slice(0, n), x, y);
  ctx.restore();
}
function laundryBag(F) {   // a stuffed blue laundry bag hanging from the far hand
  return c => { const h = figWorld(F, realHand(F.pose, 'handB')), s = F.s;
    const bag = x => { x.moveTo(h.x - 0.02 * s, h.y); x.quadraticCurveTo(h.x - 0.13 * s, h.y + 0.08 * s, h.x - 0.11 * s, h.y + 0.24 * s); x.quadraticCurveTo(h.x, h.y + 0.3 * s, h.x + 0.11 * s, h.y + 0.23 * s); x.quadraticCurveTo(h.x + 0.13 * s, h.y + 0.08 * s, h.x + 0.02 * s, h.y); x.closePath(); };
    c.save(); c.scale(1 / s, 1 / s); c.restore();
    c.beginPath(); bag(c); c.fillStyle = '#3a5aa8'; c.fill(); wl(c, 0.012 * s, C.line); c.stroke();
    c.save(); c.beginPath(); bag(c); c.clip(); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(h.x - 0.2 * s, h.y, 0.08 * s, 0.4 * s); c.fillStyle = 'rgba(255,220,180,.25)'; c.fillRect(h.x + 0.06 * s, h.y, 0.1 * s, 0.4 * s);
    wl(c, 0.004 * s, 'rgba(10,20,50,.5)'); for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(h.x - 0.08 * s + k * 0.05 * s, h.y + 0.05 * s); c.quadraticCurveTo(h.x - 0.06 * s + k * 0.05 * s, h.y + 0.15 * s, h.x - 0.09 * s + k * 0.06 * s, h.y + 0.25 * s); c.stroke(); } c.restore(); };
}
SHOT.c02_s001 = (tl, sh, T) => {   // establishing: tilt up from the glowing laundromat to the hand-painted NANA'S BOXING sign
  const u = eio(clamp((tl - 0.25) / 1.8, 0, 1)); camTo({ x: 960, y: lerp(560, 60, u), z: 1 });
  const P1 = walkFig('passer:3', 260, FL + 120, SA * 1.1, 'walk', tl + 0.4, { yaw: 0.2 }); P1.after = laundryBag(P1);
  const P2 = walkFig('passer:8', 1760, FL + 140, SA * 1.12, 'walk_slow', tl + 1.1, { mir: true, yaw: 0.2 });
  if (reg('s001', [['passer', P1], ['passer', P2]], { noClash: true })) return;
  gymExtLight({}); gymExtBG(g, tl + 3, {}); drawFigs(g, [P2, P1], tl); gymExtFG(g, tl + 3, {});
  finish(tl, T); capText(g, 'FIVE YEARS EARLIER', seg(tl, 0.15, 1.1));
};
SHOT.c02_s003 = (tl, sh, T) => {   // crane up past the dryers to the gym window: 13-year-old Kirito sweeping upstairs; both floors in one frame
  const u = eio(clamp(tl / 2.7, 0, 1)); camTo({ x: lerp(900, 1040, u), y: lerp(640, -330, u), z: 1.6 });
  const w = gymExtWindow(), K = withBroom(sweepFig('kirito13', 1080, w.floorY, SA, tl + 2.2, { yaw: 0.25 }));
  K.par = w.par ?? 0.95; K.ao = 0;
  const P1 = walkFig('passer:5', 640, FL, SA, 'walk', tl, { yaw: 0.2 });
  if (reg('s003', [['kirito', K], ['passer', P1]], { noClash: true })) return;
  gymExtLight({}); gymExtBG(g, tl + 6, { noWinFrame: true }); drawFigs(g, [P1], tl);
  g.save(); w.clip(g);   // the room inside reads as a room, not the street wall: a warm, dim plastered interior under the lamp
  { const sc = w.screen; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(52,30,22,.5)'; g.fillRect(sc.x, sc.y, sc.w, sc.h);
    const lc = worldToScreen(1060, w.world.y + 40, w.par), rg = g.createRadialGradient(lc.x, lc.y, 10, lc.x, lc.y, sc.w * 0.6); rg.addColorStop(0, 'rgba(255,205,140,.32)'); rg.addColorStop(1, 'rgba(255,205,140,0)');
    g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rg; g.fillRect(sc.x, sc.y, sc.w, sc.h); g.restore(); }
  gymExtLight({ inside: true }); drawFigs(g, [K], tl); g.restore();
  gymExtLight({}); gymExtWindowFrame(g, tl + 6); gymExtFG(g, tl + 6, { noWires: true });
  finish(tl, T);
};
SHOT.c02_s031 = (tl, sh, T) => {   // from the gym window, looking down: the landlord on the pavement looks up at the sign, phone in hand
  camTo({ x: 960, y: 640 - tl * 8, z: 1.7 + tl * 0.04 });
  const F = townFig('dex_father', 960, 700, 300, { hFx: 0.12, hFy: -0.6, hBx: 0.06, hBy: -0.44, tilt: -0.35, lean: -0.04 }, { phone: 'F', emo: 'look', yaw: 0, gaze: [0.1, -1], pose: { pitch: -0.35 } });
  F.sq = 0.72;   // seen from above: squash the body, keep the head round
  if (reg('s031', [['dex_father', F]])) return;
  gymExtLight({ top: true }); gymExtBG(g, tl + 9, { top: true });
  litFigures(g, [{ draw: c => { camSet(c, 1); c.translate(F.x, F.y); c.scale(1, F.sq); c.translate(-F.x, -F.y); drawFig(c, F, tl); }, z: CAM.z * F.s / 400, foot: worldToScreen(F.x, F.y, 1) }]);
  gymExtFG(g, tl + 9, { top: true }); finish(tl, T);
};
// ---------------------------------------------------------------- dispatcher + QA hook
function shotAt(t) { const f = Math.round(t * 30); for (const s of SHOTS) { const a = Math.round(s.T0 * 30); if (f >= a && f < a + s.n) return [s, (f - a) / 30]; } const s = SHOTS.at(-1); return [s, (s.n - 1) / 30]; }
function chapterFrame(t) {
  const [s, tl] = shotAt(t); LIT.on = true;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const fn = SHOT[s.id]; if (fn) fn(tl, s, t); else { g.fillStyle = '#300'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '40px sans-serif'; g.fillText(s.id, 60, 120); }
}
function QA_FIGS(t) { QA_MODE = true; QA_REG = []; try { const [s, tl] = shotAt(t); const fn = SHOT[s.id]; if (fn) fn(tl, s, t); } finally { QA_MODE = false; } return QA_REG; }
