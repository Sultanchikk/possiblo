// =================== c03 hospital shots (s001..s006, s009): the hospital room in daylight ===================
// Set: ../c08/set_hosp.js (shared, not edited here). Everything extra (the big plastic chair, the contoured blanket over the
// lying boy, the raised backrest, a detailed wall calendar, the clipboard) is drawn in this file. All globals are prefixed h3 / H3.
// Kirito lies on his back, head on the pillow at the left (head end), torso slightly propped by the raised backrest; thick gauze
// over both eyes; a pale hospital gown. Nana sits on a plastic chair that is too big for her, feet dangling. The doctor stands
// just past the foot of the bed.
const SFX_HOSP = {"c03_s001": [[0, "heart_monitor", -4], [0, "room_tone", -2], [0.15, "corridor_cart_far", -6], [0.35, "squeak", -12], [0.6, "chain_rattle", -14], [1.1, "squeak", -14], [1.45, "chain_rattle", -18], [0.8, "cloth", -18], [1.6, "breath", -20], [0.5, "clock_tick", -6]], "c03_s002": [[0, "heart_monitor", -6], [0, "room_tone", -4], [0.05, "paper", -10], [0.3, "step", -16], [0.55, "cloth", -16], [1.4, "pen_click", -10], [2.2, "paper", -14], [0, "clock_tick", -10]], "c03_s003": [[0, "heart_monitor", -10], [0, "room_tone", -6], [0.2, "paper", -12], [0.62, "pen_tap", -2], [0.92, "pen_tap", -4], [1.75, "pen_tap", -4], [0.7, "chalk", -6], [1.9, "chalk", -10], [2.6, "chalk", -12], [3.1, "cloth", -16]], "c03_s004": [[0, "heart_monitor", -6], [0, "room_tone", -4], [0.1, "leather", -8], [0.85, "leather", -6], [1.6, "grip_creak", -8], [0.4, "cloth", -16], [1.2, "clock_tick", -10]], "c03_s005": [[0, "heart_monitor", -6], [0, "room_tone", -4], [0.12, "blanket", -12], [0.2, "cloth", -10], [0.45, "pillow_rustle", -12], [1.05, "cloth", -16], [2.3, "breath", -14], [2.9, "blanket", -16]], "c03_s006": [[0, "clock_tick", 0], [0, "room_tone", -4], [0, "heart_monitor", -12], [0.08, "calendar_flip", -6], [0.22, "calendar_flip", -8], [0.36, "calendar_flip", -8], [0.5, "calendar_flip", -10], [0.64, "calendar_flip", -10], [0.72, "whoosh_slow", -16], [1.9, "pillow_rustle", -16]], "c03_s009": [[0, "clock_tick", 2], [0, "room_tone", -4], [0, "heart_monitor", -14], [0.35, "breath", -14], [1.1, "cloth", -18]]};

// set_hosp.js calls gxRad (defined in ../c02/set_gym_ext.js, which this chapter does not load): same helper, only if missing
if (typeof window.gxRad !== 'function') window.gxRad = function (x, cx, cy, r, stops, sy = 1) { x.save(); x.translate(cx, cy); x.scale(1, sy); const rg = x.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([o, c]) => rg.addColorStop(o, c)); x.fillStyle = rg; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); };
const H3 = { kir: { x: 980, z: 175 }, chair: { x: 1250, z: -60, seat: 116 }, doc: { x: 1505, z: 335 } };
const H3_GOWN = TPAL('#cfdde4', '#9db2c0', '#ffffff', { hoodRib: '#b9cad4', hoodPocket: '#b9cad4', hoodLine: 'rgba(40,60,80,.55)', hoodHi: 'rgba(255,255,255,.45)' });
Object.assign(EMO_G, {
  h3Doc:     { lid: [-0.62, -0.5], open: 0.92, pupil: 0.95, look: [0.35, 0.2], brow: { y: -0.054, inner: -0.014, outer: 0.006, arch: 0.004 }, mouth: 'line' },
  h3DocDown: { lid: [-0.3, -0.2], open: 0.8, pupil: 0.95, look: [0.25, 0.6], brow: { y: -0.054, inner: -0.012, outer: 0.006, arch: 0.004 }, mouth: 'line' },
  h3Nana:    { lid: [-0.6, -0.5], open: 0.95, pupil: 1.0, look: [0.3, 0.1], brow: { y: -0.054, inner: -0.004, outer: 0.002, arch: 0.006 }, mouth: 'line' },
  h3NanaFr:  { lid: [-0.5, -0.35], open: 0.95, pupil: 1.0, look: [0.35, 0.05], brow: { y: -0.05, inner: 0.012, outer: -0.004, arch: 0 }, mouth: 'grim' },
  h3bFlat:   { shut: 1, brow: { y: -0.074, inner: 0.002, outer: 0, arch: 0.004 }, mouth: 'line' },
  h3bRaise:  { shut: 1, brow: { y: -0.084, inner: -0.012, outer: 0.002, arch: 0.012 }, mouth: 'line' },
  h3bSad:    { shut: 1, brow: { y: -0.078, inner: -0.016, outer: 0.008, arch: 0.004 }, mouth: 'wobble' },
});
// faces: emotion eyes/brows + a talk viseme from the voice loudness + blinks
function h3Vis(a, f) { if (a > 0.72) return 'A'; if (a > 0.45) return (f >> 1) % 2 ? 'E' : 'O'; if (a > 0.2) return 'U'; if (a > 0.07) return 'M'; return null; }
const h3Lip = (shot, who, tl) => (LIPS[shot]?.[who] || [])[Math.round(tl * 30)] || 0;
const h3Blink = (t, list) => list.some(b => t >= b && t < b + 0.1);
function h3Face(emo, o = {}) { return (ctx, R, e, t) => { const G = EMO_G[emo], Ge = o.blink ? Object.assign({}, G, { shut: 1 }) : G;
  EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); eyeV2(ctx, ex, EY, s, Ge, RUBBER); });
  if (o.v) mouthTalk(ctx, o.v, RUBBER); else mouthV2(ctx, G, RUBBER); }; }
// the bandaged boy: brows above the gauze + the mouth (no eyes: they are under the pads)
function h3BandFace(emo, o = {}) { return (ctx, R, e, t) => { const G = EMO_G[emo];
  EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); });
  if (o.swallow) { brush(ctx, -0.03, MY + 0.004, 0.004, MY - 0.004 + o.swallow * 0.004, 0.036, MY + 0.004, 0.008, 0.008); } else mouthV2(ctx, G, RUBBER); }; }
// thick gauze over both eyes: a wide wrap round the head, a padded dressing over each eye (follows the head turn), two crossing
// turns, white tape in an X over each pad, a tucked end at the back
function h3Bandage() { return (ctx, R, t, oo) => {
  const yaw = window._YAW || 0, y0 = EY - 0.062, y1 = EY + 0.05, lw = (oo || 0.0105);
  const fx = x => R * Math.sin(clamp(Math.asin(clamp(x / R, -1, 1)) + yaw, -1.5, 1.5));   // a face point turned by the yaw
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip();
  const band = (c, a, b) => { c.moveTo(-R * 1.1, a + 0.004); c.quadraticCurveTo(0, a - 0.018, R * 1.1, a + 0.002); c.lineTo(R * 1.1, b + 0.002); c.quadraticCurveTo(0, b + 0.018, -R * 1.1, b + 0.004); c.closePath(); };
  ctx.beginPath(); band(ctx, y0, y1); ctx.fillStyle = '#efeae1'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx, y0, y1); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, y0, 0, y1, [[0, 'rgba(255,255,255,.35)'], [0.55, 'rgba(0,0,0,0)'], [1, 'rgba(110,95,85,.35)']]); ctx.fillRect(-R * 1.2, y0 - 0.03, R * 2.4, y1 - y0 + 0.06);
  ctx.fillStyle = grad(ctx, -R, 0, R, 0, [[0, 'rgba(90,80,80,.35)'], [0.35, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-R * 1.2, y0 - 0.03, R * 2.4, y1 - y0 + 0.06);
  wl(ctx, 0.0026, 'rgba(150,135,120,.5)'); for (const k of [0.2, 0.42, 0.64, 0.84]) { ctx.beginPath(); ctx.moveTo(-R * 1.1, lerp(y0, y1, k) + 0.006); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.01, R * 1.1, lerp(y0, y1, k) + 0.004); ctx.stroke(); }
  wl(ctx, 0.0011, 'rgba(160,150,140,.3)'); for (let k = -12; k < 12; k++) line2(ctx, k * 0.012, y0 - 0.01, k * 0.012 + 0.02, y1 + 0.01);
  ctx.restore();
  // padded dressings over the eyes: raised soft ovals with a shadow under each
  for (const ex of EX) { const x = fx(ex), sq = Math.cos(clamp(Math.asin(clamp(ex / R, -1, 1)) + yaw, -1.5, 1.5)); if (sq < 0.15) continue;
    ctx.beginPath(); ctx.ellipse(x + 0.004, EY + 0.008, 0.036 * sq, 0.03, 0, 0, 7); ctx.fillStyle = 'rgba(90,80,75,.3)'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, EY, 0.034 * sq, 0.029, 0, 0, 7); ctx.fillStyle = grad(ctx, x - 0.02, EY - 0.025, x + 0.02, EY + 0.03, [[0, '#ffffff'], [0.6, '#f1ece4'], [1, '#d6cec2']]); ctx.fill(); wl(ctx, 0.0035, 'rgba(70,60,60,.55)'); ctx.stroke();
    ctx.save(); ctx.translate(x, EY); ctx.scale(sq, 1); ctx.fillStyle = 'rgba(252,250,244,.95)'; wl(ctx, 0.0018, 'rgba(120,110,100,.55)');
    for (const a of [0.7, -0.7]) { ctx.save(); ctx.rotate(a); ctx.fillRect(-0.04, -0.007, 0.08, 0.014); ctx.strokeRect(-0.04, -0.007, 0.08, 0.014); ctx.restore(); } ctx.restore(); }
  // a second turn on the slant over the forehead side
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0 - 0.02); ctx.lineTo(-R * 0.1, y0 - 0.006); ctx.lineTo(-R * 0.15, y0 + 0.022); ctx.lineTo(-R * 1.1, y0 + 0.01); ctx.closePath(); ctx.fillStyle = '#f5f1ea'; ctx.fill(); wl(ctx, 0.0035, 'rgba(70,60,60,.5)'); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip(); wl(ctx, lw * 0.85, C.line);
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0 + 0.004); ctx.quadraticCurveTo(0, y0 - 0.018, R * 1.1, y0 + 0.002); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-R * 1.1, y1 + 0.004); ctx.quadraticCurveTo(0, y1 + 0.018, R * 1.1, y1 + 0.002); ctx.stroke(); ctx.restore();
  // gauze bulges a little past the skull at the sides + the tucked end at the back
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * R * 0.99, (y0 + y1) / 2, 0.012, (y1 - y0) * 0.52, 0, 0, 7); ctx.fillStyle = '#e9e3d9'; ctx.fill(); wl(ctx, lw * 0.6, C.line); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-R * 0.98, y0 + 0.012); ctx.lineTo(-R * 1.16, y0 + 0.036); ctx.lineTo(-R * 1.1, y1 - 0.004); ctx.lineTo(-R * 0.97, y1 - 0.012); ctx.closePath(); ctx.fillStyle = '#e4ddd2'; ctx.fill(); wl(ctx, 0.0045, C.line); ctx.stroke();
}; }

// ---------------------------------------------------------------- Kirito in the bed
// lies on his back: figure rotated -90 deg about the hip (head to the left, legs to the right, face up); `lean` props the torso up
// (the raised backrest); yaw 1.05 = face to the ceiling, smaller = turned toward the camera side; tilt = chin toward the feet.
const H3_LIE = { hx: 0, hy: -0.46, lean: 0.4, fFx: 0.0, fBx: 0.04, hFx: 0.05, hFy: -0.27, hBx: 0.08, hBy: -0.29, tilt: 0, dy: 0 };
function h3Br(t) { return 0.5 + 0.5 * Math.sin(t * 2 * Math.PI / 3.4 - 1.2); }   // breath 0..1 (about 18 a minute)
function h3Kir(t, o = {}) {
  const B = HOSP.bed, k = hpS(H3.kir.z), p = hpPlace(H3.kir.x, H3.kir.z, B.top - 24), br = h3Br(t);
  const q = Object.assign({}, H3_LIE, { lean: H3_LIE.lean + 0.02 * br, tilt: o.tilt ?? 0, hBx: H3_LIE.hBx + 0.008 * br });
  const F = townFig('kirito13', p.x, p.y, SA * k, q, { yaw: o.yaw ?? 0.42, pose: { faceFn: h3BandFace(o.emo || 'h3bFlat', o), headFx: h3Bandage(), noHood: true, noPocket: true, armFOver: false, armBOver: false, sway: 0 } });
  F.y += 0.46 * F.s; F.pal = H3_GOWN; F.par = p.par; F.rot = -Math.PI / 2; F.px = 0; F.py = -0.46; F.noFoot = true; F.noBalance = true; F.wk = k; return F;
}
// a local figure point of a rotated figure -> its par-space point
function h3W(F, q) { const dx = q.x - F.px, dy = q.y - F.py, c = Math.cos(F.rot), s = Math.sin(F.rot); return figWorld(F, P(F.px + dx * c - dy * s, F.py + dx * s + dy * c)); }
// ...and -> the set's world (x, y) at the figure's depth
function h3Wd(F, q) { const w = h3W(F, q); return P(960 + (w.x - 960) / F.wk, HOSP.Ey + (w.y - HOSP.Ey) / F.wk); }
// the raised backrest section under his back (drawn before the boy): the mattress' head part hinged up at his hips, the pillow under his head
function h3Backrest(ctx, K) { const B = HOSP.bed, hip = h3Wd(K, P(0, -0.46)), hd = h3Wd(K, rigHead(K.pose)), ang = Math.atan2(hip.y - hd.y, hip.x - hd.x) * 0.95, hx = hip.x + 10, top = B.top, L = hx - B.x0 + 10;
  const ex = hx - Math.cos(ang) * L, ey = top - Math.sin(ang) * L;
  hpQuad(ctx, [[hx, top + 30, B.z1], [ex, ey + 30, B.z1], [ex, top + 30, B.z1], [hx, top + 30, B.z1]], 'rgba(60,70,76,.35)');   // the gap under it
  hpQuad(ctx, [[hx, top, B.z1], [ex, ey, B.z1], [ex, ey + 30, B.z1], [hx, top + 30, B.z1]], '#c8ced2');
  hpQuad(ctx, [[hx, top, B.z0], [ex, ey, B.z0], [ex, ey, B.z1], [hx, top, B.z1]], '#f4f6f6');
  hpQuad(ctx, [[hx, top, B.z0], [ex, ey, B.z0], [ex, ey + 30, B.z0], [hx, top + 30, B.z0]], '#e2e7ea', [2, 'rgba(20,24,30,.8)']);
  // the pillow: a soft fat rectangle lying on the backrest, his head sunk into its middle
  const c = hpP(hd.x - 18, hd.y + 30, H3.kir.z), k = hpS(H3.kir.z) * CAM.z, w = 125 * k, h = 50 * k;
  ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(-ang);
  ctx.fillStyle = 'rgba(40,50,60,.25)'; ctx.beginPath(); ctx.ellipse(6 * k, h * 0.55, w * 1.0, h * 0.4, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w, -h * 0.55); ctx.quadraticCurveTo(0, -h * 0.9, w, -h * 0.6); ctx.quadraticCurveTo(w * 1.12, 0, w, h * 0.6); ctx.quadraticCurveTo(0, h * 0.85, -w, h * 0.6); ctx.quadraticCurveTo(-w * 1.12, 0, -w, -h * 0.55); ctx.closePath();
  ctx.fillStyle = grad(ctx, 0, -h, 0, h, [[0, '#ffffff'], [0.55, '#eef1f3'], [1, '#c3cbd1']]); ctx.fill(); wl(ctx, 2.5, 'rgba(20,24,30,.85)'); ctx.stroke();
  wl(ctx, 1.6, 'rgba(120,135,150,.45)'); for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s2 * w * 0.95, -h * 0.4); ctx.quadraticCurveTo(s2 * w * 0.7, 0, s2 * w * 0.95, h * 0.4); ctx.stroke(); }
  ctx.fillStyle = 'rgba(150,165,180,.35)'; ctx.beginPath(); ctx.ellipse(18 * k, -h * 0.05, w * 0.45, h * 0.32, 0, 0, 7); ctx.fill();   // the dent under the head
  ctx.restore();
}
// the blanket over the boy, contoured to his body (chest to the foot end), the folded sheet cuff at the chest, the near side rail
function h3Blanket(ctx, F, t) { ctx.setTransform(1, 0, 0, 1, 0, 0);
  const B = HOSP.bed, z0 = B.z0 - 8, z1 = B.z1 + 8, zc = H3.kir.z, br = h3Br(t);
  // crown line along the body (world x, y at the boy's depth): chest -> belly -> thighs -> knees -> shins -> toes -> the foot end
  const hip = h3Wd(F, P(0, -0.46)), neck = h3Wd(F, P(F.pose.lean * 0.29, -0.75)), foot = h3Wd(F, P(0.02, 0.0)), top = B.top;
  const ux = (hip.x - neck.x), uy = (hip.y - neck.y), ul = Math.hypot(ux, uy), nx = uy / ul, ny = -ux / ul;   // normal pointing up-ish
  const tor = (u, th) => P(lerp(neck.x, hip.x, u) + nx * th, lerp(neck.y, hip.y, u) + ny * th);
  const ch = tor(0.12, 40 + 2 * br);
  const lg = hip.y, crown = [[ch.x, ch.y], [tor(0.45, 50 + 5 * br).x, tor(0.45, 50 + 5 * br).y], [tor(0.8, 46 + 3 * br).x, tor(0.8, 46 + 3 * br).y], [hip.x + 30, lg - 42], [lerp(hip.x, foot.x, 0.5), lg - 40], [foot.x - 34, lg - 36], [foot.x - 4, lg - 60], [foot.x + 22, lg - 50], [foot.x + 70, top - 24], [B.x1 + 10, top - 18]];
  const at = (x, y, z) => hpP(x, y, z), edge = (z, dh) => crown.map(([x, y]) => at(x, Math.min(top + 2, y + dh), z));
  const smooth = (c, pts, first) => { pts.forEach((p, i) => { if (i === 0) { first ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y); return; } if (i === pts.length - 1) { c.lineTo(p.x, p.y); return; } const m = lerpP(p, pts[i + 1], 0.5); c.quadraticCurveTo(p.x, p.y, m.x, m.y); }); };
  const path = (pts, back) => { ctx.beginPath(); smooth(ctx, pts, true); smooth(ctx, back.slice().reverse(), false); ctx.closePath(); };
  const C0 = edge(zc, 0), Eb = edge(z1, 26), Ef = edge(z0, 22), Fb = crown.map(([x]) => at(x, top + 42, z0));
  path(C0, Eb); ctx.fillStyle = '#8fb6d2'; ctx.fill();
  path(Ef, C0); ctx.fillStyle = grad(ctx, 0, C0[3].y, 0, Ef[3].y, [[0, '#a8cbe2'], [1, '#93b9d4']]); ctx.fill();
  path(Fb, Ef); ctx.fillStyle = '#82a9c6'; ctx.fill(); wl(ctx, 2.5, 'rgba(20,30,40,.85)'); ctx.stroke();
  // soft folds hanging over the near side + a highlight along the crown
  for (let i = 1; i < crown.length - 1; i++) { const a = Ef[i], b = Fb[i]; ctx.strokeStyle = 'rgba(50,80,110,.28)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a.x + 4, a.y + 6); ctx.quadraticCurveTo(a.x + 14, (a.y + b.y) / 2, a.x + 22, b.y - 2); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(235,245,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); smooth(ctx, C0, true); ctx.stroke();
  // the folded-back white sheet: a cuff along the blanket's top end, from the far edge over his chest and down the near side
  { const w = 16, q = [at(ch.x, ch.y + 30, z1), at(ch.x, ch.y, zc), at(ch.x, ch.y + 26, z0), at(ch.x, top + 42, z0)], r = [at(ch.x + w, ch.y + 30, z1), at(ch.x + w, ch.y - 1, zc), at(ch.x + w, ch.y + 25, z0), at(ch.x + w, top + 42, z0)];
    ctx.beginPath(); smooth(ctx, q, true); smooth(ctx, r.slice().reverse(), false); ctx.closePath(); ctx.fillStyle = '#f3f5f5'; ctx.fill(); wl(ctx, 2.2, 'rgba(20,24,30,.8)'); ctx.stroke(); }
  // the raised near side rail (foot half)
  const ra = 1060; for (const yy of [top - 40, top + 5]) hpQuad(ctx, [[ra, yy, z0 - 20], [B.x1 - 60, yy, z0 - 20], [B.x1 - 60, yy + 10, z0 - 20], [ra, yy + 10, z0 - 20]], '#c9cfd3', [2, 'rgba(20,24,30,.7)']);
  for (const x of [ra + 10, B.x1 - 70]) hpQuad(ctx, [[x, top - 40, z0 - 20], [x + 10, top - 40, z0 - 20], [x + 10, top + 15, z0 - 20], [x, top + 15, z0 - 20]], '#b4bbc0', [1.5, 'rgba(20,24,30,.7)']);
}
// the IV line from the drip to the back of his hand (under the blanket edge)
function h3IVLine(ctx, F) { const a = hpP(640, 360, 240), h = h3W(F, realHand(F.pose, 'handB')), hs = worldToScreen(h.x, h.y, F.par); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(225,235,245,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(a.x + 60, hs.y + 140, hs.x, hs.y); ctx.stroke(); }

// ---------------------------------------------------------------- the big plastic chair and Nana on it
// an orange moulded stacking chair, adult size: seat 132 above the floor (her feet hang ~40 short), back on the right (she faces the bed head, left)
function h3Chair(ctx, back) { const { x, z, seat } = H3.chair, y = 900 - seat, w = 120, d = 110, z0 = z - d / 2, z1 = z + d / 2;
  const col = '#e07a2a', sh = '#a8501a', mid = '#c4621a';
  const leg = (lx, lz) => { const a = hpP(lx, y + 8, lz), b = hpP(lx, 900, lz); wl(ctx, 7 * hpS(lz), '#3a3c40'); line2(ctx, a.x, a.y, b.x, b.y); wl(ctx, 2.5 * hpS(lz), 'rgba(200,205,210,.6)'); line2(ctx, a.x - 2, a.y, b.x - 2, b.y);
    ctx.fillStyle = '#1e2024'; ctx.beginPath(); ctx.ellipse(b.x, b.y, 7 * hpS(lz), 3 * hpS(lz), 0, 0, 7); ctx.fill(); };
  if (back) { leg(x - w / 2 + 8, z1 - 8); leg(x + w / 2 - 8, z1 - 8); return; }
  // AO on the floor under the chair
  { const c = hpP(x, 900, z); ctx.fillStyle = 'rgba(20,30,30,.22)'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 80 * hpS(z), 16 * hpS(z), 0, 0, 7); ctx.fill(); }
  leg(x - w / 2 + 8, z0 + 8); leg(x + w / 2 - 8, z0 + 8);
  // seat shell: top, front lip
  hpQuad(ctx, [[x - w / 2, y, z1], [x + w / 2, y, z1], [x + w / 2, y, z0], [x - w / 2, y, z0]], col);
  hpQuad(ctx, [[x - w / 2, y, z0], [x + w / 2, y, z0], [x + w / 2, y + 12, z0], [x - w / 2, y + 12, z0]], mid, [2, 'rgba(30,20,10,.8)']);
  hpQuad(ctx, [[x - w / 2, y, z0], [x - w / 2, y, z1], [x - w / 2, y + 12, z1], [x - w / 2, y + 12, z0]], sh);
  // back shell on the right, slightly reclined, with a hand hole
  const bx = x + w / 2 - 4, by0 = y - 4, by1 = y - 150;
  hpQuad(ctx, [[bx, by0, z0], [bx + 16, by1, z0], [bx + 16, by1, z1], [bx, by0, z1]], col, [2, 'rgba(30,20,10,.8)']);
  hpQuad(ctx, [[bx + 16, by1, z0], [bx + 22, by1 - 2, z0], [bx + 22, by1 - 2, z1], [bx + 16, by1, z1]], '#f0944a');
  { const c = hpP(bx + 13, by1 + 22, z); ctx.fillStyle = 'rgba(60,30,10,.75)'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 5 * hpS(z), 18 * hpS(z), 0, 0, 7); ctx.fill(); }
  // gloss
  { const a = hpP(x - w / 2 + 10, y, z0 + 10), b = hpP(x + w / 2 - 20, y, z0 + 10); wl(ctx, 3, 'rgba(255,210,170,.45)'); line2(ctx, a.x, a.y, b.x, b.y); }
}
// Nana on the chair, in profile facing the bed (left), feet dangling; o.hands: grip on the handbag strap; o.look head turn
function h3Nana(t, o = {}) {
  const { x, z, seat } = H3.chair, p = hpPlace(x + 34, z, 900 - seat), sw = Math.sin(t * 2.1) * 0.025, br = Math.sin(t * 2 * Math.PI / 3.8);
  const grip = o.grip ?? 0;
  const q = { hx: 0, hy: -0.04, lean: 0.1 + 0.006 * br, fFx: 0.255 + sw, fFy: 0.165, fBx: 0.265 - sw * 0.7, fBy: 0.16, angF: 0.15, angB: 0.2,
    hFx: 0.19 - grip * 0.01, hFy: -0.14 - grip * 0.012, hBx: 0.24, hBy: -0.15 - grip * 0.012, tilt: (o.tilt ?? 0.04) };
  const N = nanaFig(p.x, p.y, SA * p.k, { back: !!o.back, mir: true, q, head: { aid: false } });
  N.par = p.par; N.pose.armFOver = true; N.pose.armBOver = false; N.noBalance = true; N.noFoot = true; N.wk = p.k;
  if (o.faceFn) N.pose.faceFn = o.faceFn; N.pose.emo = o.emo || 'h3Nana'; N.pose.yaw = o.yaw ?? 0.8; N.pose.gaze = o.gaze || [0.5, 0.25];
  N.after = c => h3Bag(c, N, grip); return N;
}
// her handbag on the lap: a small brown leather bag, both hands on the strap
function h3Bag(c, N, grip) { const a = figWorld(N, realHand(N.pose, 'handF')), b = figWorld(N, realHand(N.pose, 'handB')), s = N.s, m = lerpP(a, b, 0.5);
  c.save(); c.translate(m.x, m.y + 0.07 * s); const w = 0.2 * s, h = 0.12 * s;
  c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.quadraticCurveTo(w / 2 + 0.01 * s, h / 2, w / 2 - 0.02 * s, h / 2); c.lineTo(-w / 2 + 0.02 * s, h / 2); c.quadraticCurveTo(-w / 2 - 0.01 * s, h / 2, -w / 2, -h / 2); c.closePath();
  c.fillStyle = grad(c, 0, -h / 2, 0, h / 2, [[0, '#8a5a3a'], [1, '#5a3622']]); c.fill(); wl(c, 0.011 * s, C.line); c.stroke();
  c.fillStyle = '#6e4630'; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2 - 0.01 * s, -h / 2 + 0.04 * s); c.quadraticCurveTo(0, -h / 2 + 0.06 * s, -w / 2 + 0.01 * s, -h / 2 + 0.04 * s); c.closePath(); c.fill(); wl(c, 0.006 * s, C.line); c.stroke();
  c.fillStyle = '#d8b25a'; c.beginPath(); c.arc(0, -h / 2 + 0.045 * s, 0.009 * s, 0, 7); c.fill();
  c.restore();
  // the strap loop between the two fists
  wl(c, 0.016 * s, C.line); c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(m.x, m.y - 0.05 * s - grip * 0.01 * s, b.x, b.y); c.stroke(); wl(c, 0.009 * s, '#6e4630'); c.stroke();
  // the near hand drawn again over the strap (the fist closes on it)
  c.beginPath(); c.arc(a.x, a.y, 0.03 * s, 0, 7); c.fillStyle = C.line; c.fill();
}
// the doctor: white coat, clipboard in the far hand against his chest, pen in the near hand
function h3Doc(t, o = {}) { const at = o.at || H3.doc, p = hpPlace(at.x, at.z), br = Math.sin(t * 2 * Math.PI / 4.2);
  const q = Object.assign({}, H3_DOCQ, o.q || {}); q.lean += 0.006 * br;
  const D = townFig('doctor', p.x, p.y, SA * p.k, q, { mir: true, yaw: o.yaw ?? 0.45, pose: { faceFn: o.faceFn, armFOver: true, armBOver: true } });
  D.par = p.par; D.wk = p.k; D.after = c => h3Clip(c, D, o.sketch ?? 0); return D; }
function h3Clip(c, D, sk) { const h = figWorld(D, realHand(D.pose, 'handB')), s = D.s, d = D.mir ? -1 : 1;
  c.save(); c.translate(h.x + d * 0.02 * s, h.y - 0.02 * s); c.rotate(d * -0.35); const w = 0.15 * s, hh = 0.2 * s;
  c.fillStyle = '#8a6a44'; c.beginPath(); c.roundRect(-w / 2, -hh / 2, w, hh, 0.01 * s); c.fill(); wl(c, 0.008 * s, C.line); c.stroke();
  c.fillStyle = '#f7f6f0'; c.fillRect(-w / 2 + 0.012 * s, -hh / 2 + 0.03 * s, w - 0.024 * s, hh - 0.042 * s);
  c.fillStyle = '#b8bcc4'; c.fillRect(-0.03 * s, -hh / 2 - 0.006 * s, 0.06 * s, 0.03 * s); wl(c, 0.004 * s, C.line); c.strokeRect(-0.03 * s, -hh / 2 - 0.006 * s, 0.06 * s, 0.03 * s);
  c.fillStyle = 'rgba(60,60,80,.45)'; for (let k = 0; k < 6; k++) c.fillRect(-w / 2 + 0.02 * s, -hh / 2 + 0.05 * s + k * 0.02 * s, (k % 2 ? 0.08 : 0.1) * s, 0.004 * s);
  c.restore();
  // the pen in the near hand
  const pn = figWorld(D, realHand(D.pose, 'handF')); wl(c, 0.012 * s, C.line); line2(c, pn.x, pn.y, pn.x + d * 0.05 * s, pn.y - 0.06 * s); wl(c, 0.007 * s, '#1a3a8a'); line2(c, pn.x, pn.y, pn.x + d * 0.05 * s, pn.y - 0.06 * s);
}

// the bed's frame and mattress again (same shapes as set_hosp.js), drawn over the doctor who stands behind the bed
function h3BedAgain(ctx) { const B = HOSP.bed; ctx.setTransform(1, 0, 0, 1, 0, 0);
  hpBox(ctx, B.x0, B.x1, B.top + 30, B.top + 70, B.z0, B.z1, '#bfc6ca', '#9aa2a8', '#7e868c');
  for (const [x, z] of [[B.x0 + 40, B.z0], [B.x1 - 40, B.z0]]) { const p = hpP(x, 890, z), s = hpS(z); ctx.fillStyle = '#2a2e32'; ctx.beginPath(); ctx.arc(p.x, p.y - 10 * s, 14 * s, 0, 7); ctx.fill(); ctx.strokeStyle = '#8a9298'; ctx.lineWidth = 7 * s; const q = hpP(x, B.top + 70, z); ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y - 20 * s); ctx.stroke(); }
  hpBox(ctx, B.x0, B.x1, B.top, B.top + 30, B.z0, B.z1, '#f4f6f6', '#e2e7ea', '#c8ced2');
}
function h3FootBoard(ctx) { const B = HOSP.bed; ctx.setTransform(1, 0, 0, 1, 0, 0); hpBox(ctx, B.x1, B.x1 + 26, B.top - 110, B.top + 70, B.z0, B.z1, '#d6dbde', '#c7cdd1', '#aab1b6');
  const a = hpP(B.x1 + 13, B.top - 100, B.z0 + 30); ctx.fillStyle = '#f6f6f0'; ctx.fillRect(a.x - 2, a.y + 6, 18 * hpS(B.z0), 26 * hpS(B.z0)); }   // a chart slot
// a detailed paper wall calendar over the set's one (same spot): spiral binding, a photo of a sunny field, the month grid
const H3_CAL = { x0: 1692, x1: 1798, y0: 318, y1: 462 };
const H3_MON = ['MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER', 'JANUARY', 'FEBRUARY'];
function h3CalPage(ctx, m, a = 1, k = 1) {   // one page in world units at the back wall; k = how far it is flipped down (1 = flat, 0 = edge-on)
  const { x0, x1, y0, y1 } = H3_CAL, z = HOSP.zW - 2, yb = y0 + 10, yk = y => yb + (y - yb) * k, Q = (x, y) => hpP(x, yk(y), z), sc = hpS(z) * CAM.z;
  ctx.save(); ctx.globalAlpha = a;
  const A = Q(x0, yb), Bq = Q(x1, y1); ctx.fillStyle = '#fbfaf5'; ctx.fillRect(A.x, A.y, Bq.x - A.x, Bq.y - A.y); ctx.strokeStyle = 'rgba(60,60,70,.7)'; ctx.lineWidth = 1.2 * sc; ctx.strokeRect(A.x, A.y, Bq.x - A.x, Bq.y - A.y);
  if (k > 0.25) {
    const ph = Q(x0 + 6, yb + 6), ph2 = Q(x1 - 6, yb + 58), hz = lerp(ph.y, ph2.y, 0.55);
    ctx.fillStyle = grad(ctx, 0, ph.y, 0, hz, [[0, '#9fd0f0'], [1, '#e8f4fb']]); ctx.fillRect(ph.x, ph.y, ph2.x - ph.x, hz - ph.y);
    ctx.fillStyle = grad(ctx, 0, hz, 0, ph2.y, [[0, '#9cc860'], [1, '#5f9a3a']]); ctx.fillRect(ph.x, hz, ph2.x - ph.x, ph2.y - hz);
    ctx.fillStyle = '#ffe48a'; ctx.beginPath(); ctx.arc(lerp(ph.x, ph2.x, 0.76), lerp(ph.y, hz, 0.35), 5 * sc, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,210,80,.9)'; for (let i = 0; i < 14; i++) { const r = rng(i + m * 17); ctx.beginPath(); ctx.arc(lerp(ph.x, ph2.x, r()), lerp(hz, ph2.y, 0.2 + r() * 0.75), (0.8 + r()) * sc, 0, 7); ctx.fill(); }
    const hd = Q(x0, yb + 62); ctx.fillStyle = '#c84040'; ctx.font = `800 ${10 * sc * k}px "Helvetica Neue", Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(H3_MON[m % 12], (A.x + Bq.x) / 2, hd.y + 6 * sc * k);
    ctx.font = `600 ${4.6 * sc * k}px "Helvetica Neue", Arial, sans-serif`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const d = r * 7 + c - (m * 3 % 7) + 1; if (d < 1 || d > 31) continue; const p = Q(x0 + 10 + c * 14.3, yb + 84 + r * 13); ctx.fillStyle = c === 6 ? '#c84040' : '#33343c'; ctx.fillText(String(d), p.x, p.y); }
    ctx.strokeStyle = 'rgba(60,60,70,.18)'; ctx.lineWidth = 0.6 * sc; for (let r = 0; r < 6; r++) { const a2 = Q(x0 + 4, yb + 77 + r * 13), b2 = Q(x1 - 4, yb + 77 + r * 13); line2(ctx, a2.x, a2.y, b2.x, b2.y); }
  }
  ctx.restore();
}
function h3Calendar(ctx, T, o = {}) { ctx.setTransform(1, 0, 0, 1, 0, 0); const { x0, x1, y0 } = H3_CAL, z = HOSP.zW - 2, sc = hpS(z) * CAM.z;
  { const a = hpP(x0 + 3, y0 + 13, z), b = hpP(x1 + 3, H3_CAL.y1 + 4, z); ctx.fillStyle = 'rgba(40,50,50,.22)'; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); }   // its shadow on the wall
  h3CalPage(ctx, 0, 1, 1);
  // ghost pages flipping up over the binding (on "Five years")
  if (o.flip > 0 && o.flip < 1) { const n = 60, f = o.flip * n; for (let i = Math.max(0, Math.floor(f) - 4); i <= Math.floor(f); i++) { const u = f - i; if (u < 0 || u > 1.2) continue; h3CalPage(ctx, i + 1, 0.42 * (1 - u / 1.2) * o.ghostA, Math.max(0.02, Math.cos(u * Math.PI / 2))); } }
  // the wire binding + the nail
  const bA = hpP(x0 + 6, y0 + 10, z), bB = hpP(x1 - 6, y0 + 10, z); ctx.strokeStyle = '#3a3c44'; ctx.lineWidth = 1.6 * sc; for (let i = 0; i <= 16; i++) { const x = lerp(bA.x, bB.x, i / 16); ctx.beginPath(); ctx.ellipse(x, bA.y, 1.4 * sc, 3.4 * sc, 0, 0, 7); ctx.stroke(); }
  const nl = hpP((x0 + x1) / 2, y0 + 2, z); ctx.strokeStyle = '#3a3c44'; ctx.lineWidth = 1 * sc; line2(ctx, nl.x, nl.y, bA.x + (bB.x - bA.x) * 0.3, bA.y); line2(ctx, nl.x, nl.y, bA.x + (bB.x - bA.x) * 0.7, bA.y); ctx.fillStyle = '#8a8c94'; ctx.beginPath(); ctx.arc(nl.x, nl.y, 1.8 * sc, 0, 7); ctx.fill();
}

// ---------------------------------------------------------------- the room: set + doctor (behind the bed) + bed + boy + blanket + chair/Nana, in depth order
function h3Room(T, figs, o = {}) {
  hospLight(); hospBG(g, T); h3Calendar(g, T);
  if (figs.D) { drawFigs(g, [figs.D], T); h3BedAgain(g); }
  h3Backrest(g, figs.K);
  drawFigs(g, [figs.K], T); h3IVLine(g, figs.K); h3Blanket(g, figs.K, T); h3FootBoard(g);
  if (o.bgBlur) blurCopy(o.bgBlur);
  if (figs.N) { g.setTransform(1, 0, 0, 1, 0, 0); h3Chair(g, true); h3Chair(g); drawFigs(g, [figs.N], T); }
  hospFG(g, T);
}
const H3_DOCQ = { hx: 0, hy: -0.462, lean: 0.05, fFx: -0.08, fBx: 0.08, hFx: 0.12, hFy: -0.6, hBx: 0.17, hBy: -0.63, tilt: 0.06 };

// ======================================================================= the shots
SHOT.c03_s001 = (tl, sh, T) => {   // wide: daylight ward, the boy in bed under the blanket, bandages over both eyes; Nana tiny on the big chair, from behind
  camTo({ x: 1075 - tl * 5, y: 612, z: 1.34 + tl * 0.01 });
  const K = h3Kir(T, { yaw: 0.42 }), N = h3Nana(T, { back: true, grip: ss(seg(tl, 1.1, 1.4)) });
  if (reg('s001', [['kirito', K], ['nana', N]], { noClash: true })) return;
  h3Room(T, { K, N });
  finish(tl, T);
};
SHOT.c03_s002 = (tl, sh, T) => {   // medium: the doctor behind the foot of the bed with the chart; the back of Nana's head soft in the foreground
  const f = Math.round(tl * 30), lip = h3Lip('c03_s002', 'doctor', tl), up = ss(seg(tl, 0.35, 0.65));
  camTo({ x: 1490 + tl * 4, y: 585, z: 2.05 });
  const D = h3Doc(T, { q: Object.assign({}, H3_DOCQ, { tilt: lerp(0.2, 0.05, up), hFy: -0.6 + 0.02 * Math.sin(tl * 3) }), faceFn: h3Face(up < 0.5 ? 'h3DocDown' : 'h3Doc', { v: h3Vis(lip, f), blink: h3Blink(tl, [1.9]) }) });
  const K = h3Kir(T, { yaw: 0.42 }), N = h3Nana(T, { back: true, tilt: 0.0 });
  N.blur = 7;
  if (reg('s002', [['doctor', D], ['kirito', K], ['nana', N]], { noClash: true })) return;
  h3Room(T, { K, N, D }, { bgBlur: 1.5 });
  finish(tl, T);
};
// camera so that a par-space point p (parallax f) lands on screen (tx, ty) at zoom z
function h3CamOn(p, f, z, tx, ty, o = {}) { const ze = 1 + (z - 1) * f, cx = p.x - (tx - 960) / ze, cy = p.y - (ty - 540) / ze; camTo(Object.assign({ x: 960 + (cx - 960) / f, y: 540 + (cy - 540) / f, z }, o)); }
// the clipboard of s003, turned to Nana: an eye sketched in pencil (side view: lids, iris, the dome of the cornea in front)
function h3ClipBig(c, D, tl) { const h = figWorld(D, realHand(D.pose, 'handB')), s = D.s, w = 0.2 * s, hh = 0.26 * s, cxy = P(h.x - 0.045 * s, h.y - 0.07 * s);
  c.save(); c.translate(cxy.x, cxy.y); c.rotate(0.12);
  c.fillStyle = 'rgba(30,30,40,.25)'; c.beginPath(); c.roundRect(-w / 2 + 0.006 * s, -hh / 2 + 0.008 * s, w, hh, 0.012 * s); c.fill();
  c.fillStyle = '#8a6a44'; c.beginPath(); c.roundRect(-w / 2, -hh / 2, w, hh, 0.012 * s); c.fill(); wl(c, 0.007 * s, C.line); c.stroke();
  c.fillStyle = '#fbfaf4'; c.fillRect(-w / 2 + 0.012 * s, -hh / 2 + 0.035 * s, w - 0.024 * s, hh - 0.048 * s);
  c.fillStyle = '#b8bcc4'; c.beginPath(); c.roundRect(-0.04 * s, -hh / 2 - 0.008 * s, 0.08 * s, 0.034 * s, 0.006 * s); c.fill(); wl(c, 0.004 * s, C.line); c.stroke();
  c.fillStyle = 'rgba(60,60,80,.4)'; for (let k = 0; k < 3; k++) c.fillRect(-w / 2 + 0.024 * s, -hh / 2 + 0.05 * s + k * 0.014 * s, (k % 2 ? 0.07 : 0.11) * s, 0.0035 * s);
  // the eye: almond lids, iris + pupil, the cornea's clear dome bulging in front (to the left)
  const ex = 0.0, ey = 0.03 * s, r = 0.045 * s; c.strokeStyle = 'rgba(50,50,70,.85)'; c.lineWidth = 0.0035 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(ex - r * 1.5, ey); c.quadraticCurveTo(ex, ey - r * 1.25, ex + r * 1.5, ey); c.quadraticCurveTo(ex, ey + r * 1.15, ex - r * 1.5, ey); c.stroke();
  c.beginPath(); c.arc(ex, ey, r * 0.55, 0, 7); c.stroke(); c.fillStyle = 'rgba(50,50,70,.8)'; c.beginPath(); c.arc(ex, ey, r * 0.24, 0, 7); c.fill();
  c.beginPath(); c.arc(ex, ey, r * 0.85, Math.PI * 0.72, Math.PI * 1.28); c.stroke();
  c.fillStyle = 'rgba(50,50,70,.6)'; c.font = `600 ${0.016 * s}px "Helvetica Neue", Arial, sans-serif`; c.fillText('cornea', ex - r * 2.0, ey - r * 1.0);
  c.restore();
  return (lx, ly) => { const a = 0.12, x = lx * s, y = ly * s; return P(cxy.x + x * Math.cos(a) - y * Math.sin(a), cxy.y + x * Math.sin(a) + y * Math.cos(a)); };   // clipboard-local (units) -> par space
}
SHOT.c03_s003 = (tl, sh, T) => {   // close, push in: the doctor taps the eye sketch on his clipboard; chalk: the inflamed eye calms down
  const f = Math.round(tl * 30), lip = h3Lip('c03_s003', 'doctor', tl), TAPS = [0.62, 0.92, 1.75];
  const q = Object.assign({}, H3_DOCQ, { hBx: 0.2, hBy: -0.6, hFx: 0.1, hFy: -0.62, tilt: 0.14, lean: 0.07 });
  const D = h3Doc(T, { q, yaw: 0.35, faceFn: h3Face(tl < 0.45 || (tl > 0.55 && tl < 2.0) ? 'h3DocDown' : 'h3Doc', { v: h3Vis(lip, f), blink: h3Blink(tl, [2.15]) }) });
  D.after = null;
  // the pen hand: hovers over the sketch, taps the cornea three times (2-frame down, short hold, lift)
  let tap = 0; for (const t0 of TAPS) tap = Math.max(tap, ss(seg(tl, t0 - 0.07, t0)) * (1 - ss(seg(tl, t0 + 0.08, t0 + 0.2))));
  let toClip = null; { const dummy = document.createElement('canvas').getContext('2d'); toClip = h3ClipBig(dummy, D, tl); }
  const tip = toClip(-0.038, 0.03 - 0.02 * (1 - tap) - 0.012 * (1 - ss(seg(tl, 0.3, 0.55)))), hand = figLocal(D, P(tip.x - (D.mir ? -1 : 1) * 0.045 * D.s, tip.y + 0.055 * D.s));
  D.pose.handF = hand;
  const hd = figWorld(D, P(0.02, -0.74)); h3CamOn(hd, D.par, 3.2 + tl * 0.09, 900, 520);
  if (reg('s003', [['doctor', D]], { noClash: true })) return;
  hospLight(); hospBG(g, T); h3Calendar(g, T); blurCopy(7);
  D.after = c => { h3ClipBig(c, D, tl); const pn = figWorld(D, realHand(D.pose, 'handF')), tp = tip; wl(c, 0.012 * D.s, C.line); line2(c, pn.x, pn.y, tp.x, tp.y); wl(c, 0.007 * D.s, '#1a3a8a'); line2(c, pn.x, pn.y, tp.x, tp.y);
    c.fillStyle = C.line; c.beginPath(); c.arc(pn.x, pn.y, 0.026 * D.s, 0, 7); c.fill(); };   // the fist closed round the pen
  drawFigs(g, [D], T);
  // chalk overlay on the sketch: the eye traced, red inflamed vessels creeping over it, then fading as the eye "goes quiet"
  const S = (lx, ly) => W2S(toClip(lx, ly), D.par), e0 = S(0, 0.03), R = dist(S(0, 0.03), S(0.045, 0.03));
  g.setTransform(1, 0, 0, 1, 0, 0);
  chalk(g, chalkArc(e0.x, e0.y, R * 1.45, Math.PI, Math.PI * 3), seg(tl, 0.7, 1.25), 4, 7, 0.75);
  const red = clamp(seg(tl, 0.95, 1.4), 0, 1) * (1 - ss(seg(tl, 2.35, 3.25)));
  if (red > 0) { g.save(); g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const r = rng(i * 7 + 3), a0 = (i / 9) * Math.PI * 2 + r() * 0.4; g.beginPath(); let x = e0.x + Math.cos(a0) * R * 0.6, y = e0.y + Math.sin(a0) * R * 0.6; g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { const a = a0 + (r() - 0.5) * 0.9, L = R * (0.18 + r() * 0.12) * Math.min(1, red * 1.6); x += Math.cos(a) * L; y += Math.sin(a) * L; g.lineTo(x, y); }
      g.strokeStyle = `rgba(230,40,50,${0.85 * red})`; g.lineWidth = 3.2; g.stroke(); }
    g.globalCompositeOperation = 'screen'; gxRad(g, e0.x, e0.y, R * 1.3, [[0, `rgba(255,60,60,${0.35 * red})`], [1, 'rgba(255,60,60,0)']]); g.restore(); }
  const calm = ss(seg(tl, 2.55, 3.1)); if (calm > 0) { chalk(g, chalkArc(e0.x, e0.y, R * 1.05, -Math.PI * 0.75, Math.PI * 0.75), calm, 3, 11, 0.6); g.save(); g.globalCompositeOperation = 'screen'; gxRad(g, e0.x, e0.y, R * 1.2, [[0, `rgba(150,210,255,${0.28 * calm})`], [1, 'rgba(150,210,255,0)']]); g.restore(); }
  hospFG(g, T); finish(tl, T);
};
SHOT.c03_s004 = (tl, sh, T) => {   // close: her small hands wring the handbag strap in focus; her profile above, soft, against the window
  const f = Math.round(tl * 30), lip = h3Lip('c03_s004', 'nana', tl), grip = ss(seg(tl, 0.5, 0.75)) * (1 - 0.4 * ss(seg(tl, 1.9, 2.2))) + 0.5 * ss(seg(tl, 1.3, 1.45));
  const N = h3Nana(T, { grip, tilt: 0.12, yaw: 0.85, gaze: [0.55, 0.55], faceFn: h3Face('h3NanaFr', { v: h3Vis(lip, f), blink: h3Blink(tl, [0.3, 1.95]) }) });
  const lap = figWorld(N, P(0.2, -0.12)); h3CamOn(lap, N.par, 3.0, 1000, 690);
  if (reg('s004', [['nana', N]], { noClash: true })) return;
  // background: the window behind her profile (the room drawn from a little further left: a cheat for the soft window light)
  const keep = Object.assign({}, CAM); camTo({ x: CAM.x - 610, y: CAM.y - 40, z: CAM.z }); hospLight(); hospBG(g, T); blurCopy(10); Object.assign(CAM, keep);
  g.setTransform(1, 0, 0, 1, 0, 0); h3Chair(g, true); h3Chair(g);
  // the figure soft (focus on the hands): drawn blurred, then again sharp only below the chest
  const Nb = Object.assign({}, N, { blur: 7, after: null }); drawFigs(g, [Nb], T);
  const cut = W2S(figWorld(N, P(0, -0.33)), N.par).y; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, cut, W, H - cut); g.clip(); drawFigs(g, [N], T); g.restore();
  hospFG(g, T); finish(tl, T);
};
// Kirito's head + the pillow in screen space (s006/s009): lying back, face turned up toward the wall at his side
function h3KirScreen(t, hx, hy, S, o = {}) {
  const br = h3Br(t), q = Object.assign({}, H3_LIE, { lean: H3_LIE.lean + 0.02 * br, tilt: o.tilt ?? 0.3 });
  const F = townFig('kirito13', 0, 0, S / 0.82, q, { yaw: o.yaw ?? 0.5, pose: { faceFn: h3BandFace(o.emo || 'h3bFlat', o), headFx: h3Bandage(), noHood: true, noPocket: true, armFOver: false, armBOver: false, sway: 0 } });
  F.pal = H3_GOWN; F.screen = true; F.rot = -Math.PI / 2 + (o.rot ?? 0.25); F.px = 0; F.py = -0.46; F.noFoot = true; F.noBalance = true;
  const hc = h3W(F, rigHead(F.pose)); F.x += hx - hc.x; F.y += hy - hc.y; return F;
}
function h3PillowS(ctx, F, k = 1) {   // the pillow under his head, screen space
  const hc = h3W(F, rigHead(F.pose)), R = 0.135 * F.s; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.translate(hc.x - R * 0.9, hc.y + R * 0.55); ctx.rotate(-0.25);
  const w = R * 3.0, h = R * 1.1; ctx.beginPath(); ctx.moveTo(-w, -h * 0.5); ctx.quadraticCurveTo(0, -h * 0.95, w, -h * 0.55); ctx.quadraticCurveTo(w * 1.1, 0, w, h * 0.6); ctx.quadraticCurveTo(0, h * 0.9, -w, h * 0.6); ctx.quadraticCurveTo(-w * 1.1, 0, -w, -h * 0.5); ctx.closePath();
  ctx.fillStyle = grad(ctx, 0, -h, 0, h, [[0, '#ffffff'], [0.55, '#eef1f3'], [1, '#bdc6cc']]); ctx.fill(); wl(ctx, Math.max(2.5, R * 0.03), 'rgba(20,24,30,.85)'); ctx.stroke();
  ctx.fillStyle = 'rgba(140,155,170,.35)'; ctx.beginPath(); ctx.ellipse(R * 0.9, -h * 0.1, R * 1.2, h * 0.35, 0, 0, 7); ctx.fill();
  wl(ctx, Math.max(1.5, R * 0.015), 'rgba(120,135,150,.45)'); for (const s2 of [-0.6, 0.3]) { ctx.beginPath(); ctx.moveTo(s2 * w, -h * 0.5); ctx.quadraticCurveTo(s2 * w + R * 0.3, 0, s2 * w, h * 0.5); ctx.stroke(); }
  ctx.restore();
}
function h3BlanketS(ctx, F, t) {   // gown shoulder + the blanket edge over his chest, screen space (the body runs off the bottom right)
  const R = 0.135 * F.s, nk = h3W(F, P(F.pose.lean * 0.29, -0.75)), br = h3Br(t); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const x0 = nk.x + R * 0.55, y0 = nk.y - R * (0.85 + 0.04 * br);
  ctx.beginPath(); ctx.moveTo(x0, H + 20); ctx.lineTo(x0 - R * 0.15, y0 + R * 0.5); ctx.quadraticCurveTo(x0 + R * 0.2, y0, x0 + R * 1.4, y0 - R * 0.05); ctx.quadraticCurveTo(x0 + R * 4, y0 + R * 0.1, W + 40, y0 + R * 0.6); ctx.lineTo(W + 40, H + 20); ctx.closePath();
  ctx.fillStyle = grad(ctx, 0, y0, 0, y0 + R * 3, [[0, '#a8cbe2'], [1, '#7ea4c0']]); ctx.fill(); wl(ctx, Math.max(2.5, R * 0.03), 'rgba(20,30,40,.85)'); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x0 - R * 0.15, y0 + R * 0.5); ctx.quadraticCurveTo(x0 + R * 0.2, y0, x0 + R * 1.4, y0 - R * 0.05); ctx.quadraticCurveTo(x0 + R * 4, y0 + R * 0.1, W + 40, y0 + R * 0.6); ctx.lineTo(W + 40, y0 + R * 0.95); ctx.quadraticCurveTo(x0 + R * 4, y0 + R * 0.45, x0 + R * 1.4, y0 + R * 0.3); ctx.quadraticCurveTo(x0 + R * 0.4, y0 + R * 0.35, x0 + R * 0.05, y0 + R * 0.75); ctx.closePath();
  ctx.fillStyle = '#f3f5f5'; ctx.fill(); wl(ctx, Math.max(2, R * 0.025), 'rgba(20,24,30,.8)'); ctx.stroke();
  wl(ctx, Math.max(2, R * 0.03), 'rgba(50,80,110,.3)'); for (let i = 0; i < 4; i++) { const x = x0 + R * (1.2 + i * 1.6); ctx.beginPath(); ctx.moveTo(x, y0 + R * 1.0); ctx.quadraticCurveTo(x + R * 0.4, y0 + R * 1.8, x + R * 0.2, H); ctx.stroke(); }
}
SHOT.c03_s006 = (tl, sh, T) => {   // over his bandaged profile to the wall calendar: ghost pages flip forward on "Five years"
  const cc = hpP((H3_CAL.x0 + H3_CAL.x1) / 2, (H3_CAL.y0 + H3_CAL.y1) / 2, HOSP.zW); // just for the shape of the call
  camTo({ x: 1745, y: 392, z: 1 }); { const f = hpS(HOSP.zW), p = P(960 + (1745 - 960) * f, HOSP.Ey + (392 - HOSP.Ey) * f); h3CamOn(p, f, 7.2 + tl * 0.06, 1250, 400); }
  const K = h3KirScreen(T, 470, 800, 980, { tilt: 0.42, yaw: 0.55, rot: 0.3, emo: 'h3bFlat' }); K.blur = 2.5;
  if (reg('s006', [['kirito', K]], { noClash: true, noBalance: true })) return;
  hospLight(); hospBG(g, T); h3Calendar(g, T, { flip: seg(tl, 0.05, 0.95), ghostA: 1 - ss(seg(tl, 0.85, 1.05)) }); blurCopy(1.2);
  h3PillowS(g, K); drawFigs(g, [K], T); h3BlanketS(g, K, T);
  hospFG(g, T); finish(tl, T);
};
SHOT.c03_s009 = (tl, sh, T) => {   // ECU: the bandages; the calendar a white blur behind; focus pulls from the calendar to the gauze
  const fp = ss(seg(tl, 0.1, 0.65));
  { const f = hpS(HOSP.zW), p = P(960 + (1745 - 960) * f, HOSP.Ey + (392 - HOSP.Ey) * f); h3CamOn(p, f, 7.6, 1450, 330); }
  const sw = ss(seg(tl, 0.95, 1.15)) * (1 - ss(seg(tl, 1.3, 1.45)));
  const K = h3KirScreen(T, 820, 650, 2300, { tilt: 0.42, yaw: 0.5, rot: 0.3, emo: 'h3bSad', swallow: sw > 0.05 ? sw : 0 }); K.blur = lerp(6, 0, fp);
  if (reg('s009', [['kirito', K]], { noClash: true, noBalance: true })) return;
  hospLight(); hospBG(g, T); h3Calendar(g, T); blurCopy(lerp(0.6, 14, fp));
  h3PillowS(g, K); drawFigs(g, [K], T); h3BlanketS(g, K, T);
  hospFG(g, T); finish(tl, T);
};
SHOT.c03_s005 = (tl, sh, T) => {   // close: he turns his bandaged head toward the voice; the doctor soft behind, at the foot of the bed
  const f = Math.round(tl * 30), lip = h3Lip('c03_s005', 'doctor', tl), turn = ss(seg(tl, 0.12, 0.5));
  const emo = tl > 1.05 && tl < 2.6 ? 'h3bRaise' : 'h3bFlat', sw = ss(seg(tl, 2.95, 3.1)) * (1 - ss(seg(tl, 3.2, 3.4)));
  const K = h3Kir(T, { yaw: lerp(0.42, 0.3, turn), tilt: lerp(0, 0.36, turn) + 0.03 * Math.sin(tl * 1.3), emo, swallow: sw > 0.05 ? sw : 0 });
  const D = h3Doc(T, { q: Object.assign({}, H3_DOCQ, { tilt: 0.12 }), faceFn: h3Face('h3Doc', { v: h3Vis(lip, f), blink: h3Blink(tl, [1.6]) }) });
  D.blur = 6;
  const hd = h3W(K, rigHead(K.pose)); h3CamOn(hd, K.par, 2.7, 640, 600);
  if (reg('s005', [['kirito', K], ['doctor', D]], { noClash: true })) return;
  h3Room(T, { K, D }, { bgBlurPre: 0 });
  finish(tl, T);
};
