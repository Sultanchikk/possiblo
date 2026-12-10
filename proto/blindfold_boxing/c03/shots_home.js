// =================== c03 shots: home at night + the classroom (s018, s020 [+s021, s022], s023, s024 [+s025]) ===================
// Sets: set_home.js (homeBG/FG/Light, homeQuilt, the hall insert o.hall), set_class.js (clsBG/FG/Light, clsDesk, clsChair, clsFurniture).
// Story: light hurts him now: in bed, the hall light comes on under the door and he pulls the quilt over his head; the slit of light,
//  days pass in a timelapse (sneakers gather dust, he sits on the bed edge), Nana leaves plates outside his door that stay untouched;
//  at school his desk is pushed next to the door, the chairs scrape away from it, and a band of empty desks separates him from
//  the class, who whisper.
// Kirito after the injury: approved hoodie rig + cheekStars, thick gauze over BOTH eyes (hmBandage, no eyes), brows + mouth act.
const SFX_HOME = {"c03_s018": [[0, "tv_behind_wall", -8], [0, "clock_tick", -16], [0.25, "light_switch", -6], [0.27, "pop_in", -14], [0.36, "cloth", -12], [0.62, "cloth", -14], [0.95, "blanket_rustle", -2], [0.96, "swish", -8], [1.12, "cloth", -10], [1.45, "cloth", -16], [1.9, "cloth", -18]], "c03_s020": [[0, "tv_behind_wall", -6], [0.12, "step", -14], [0.34, "step", -14], [0.52, "step", -16], [0.67, "clock_tick", -6], [0.67, "whoosh", -16], [0.95, "clock_tick", -10], [1.15, "light_switch", -18], [1.3, "clock_tick", -10], [1.55, "light_switch", -18], [1.65, "clock_tick", -10], [1.9, "light_switch", -18], [2.0, "clock_tick", -10], [2.1, "cloth", -16], [2.39, "tv_behind_wall", -14], [2.45, "cloth", -12], [2.82, "plate_on_floor", -4], [2.84, "pat", -16], [3.06, "cloth", -14], [3.2, "door_knock_soft", -6], [3.38, "door_knock_soft", -8], [3.62, "whoosh", -16], [3.74, "clock_tick", -10], [3.9, "plate_on_floor", -10], [3.92, "pop_in", -16]], "c03_s023": [[0, "class_murmur", -14], [0.08, "chairs_scraping", -2], [0.15, "step", -14], [0.3, "desk_scrape", -10], [0.45, "step", -14], [0.62, "chairs_scraping", -4], [0.75, "step", -14], [0.95, "step", -14], [1.08, "chairs_scraping", -8], [1.2, "cloth", -16]], "c03_s024": [[0, "class_murmur", -14], [0.02, "desk_scrape", -2], [0.1, "step", -12], [0.32, "step", -12], [0.5, "bonk", -12], [0.52, "leather", -16], [0.62, "step", -12], [0.7, "step_toon", -14], [0.92, "step_toon", -14], [1.08, "pat", -12], [1.2, "cloth", -10], [1.34, "chairs_scraping", -12], [1.38, "pop_in", -18], [1.56, "class_murmur", -6], [1.56, "whoosh", -16], [1.9, "laugh", -22], [2.3, "class_murmur", -8], [2.6, "cloth", -16]]};

// ---------------------------------------------------------------- the bandaged boy
Object.assign(EMO_G, {
  hmLevel: { shut: 1, brow: { y: -0.052, inner: 0.004, outer: 0, arch: 0.004 }, mouth: 'line' },
  hmSad:   { shut: 1, brow: { y: -0.054, inner: -0.02, outer: 0.008, arch: 0.004 }, mouth: 'wobble' },
  hmPain:  { shut: 1, brow: { y: -0.04, inner: 0.024, outer: -0.012, arch: -0.002 }, mouth: 'grim' },
  hmWhisA: { lid: [-0.55, -0.55], open: 0.95, pupil: 0.9, look: [0.6, 0.1], brow: { y: -0.056, inner: -0.006, outer: 0.002, arch: 0.008 }, mouth: 'o' },
  hmWhisB: { lid: [-0.55, -0.55], open: 0.95, pupil: 0.9, look: [0.6, 0.1], brow: { y: -0.056, inner: -0.006, outer: 0.002, arch: 0.008 }, mouth: 'line' },
  hmSide:  { lid: [-0.6, -0.5], open: 0.95, pupil: 0.85, look: [-0.7, 0.05], brow: { y: -0.054, inner: -0.01, outer: 0, arch: 0.004 }, mouth: 'line' },
  hmAvert: { lid: [-0.7, -0.7], open: 0.9, pupil: 0.9, look: [0.3, 0.5], brow: { y: -0.052, inner: -0.014, outer: 0, arch: 0.004 }, mouth: 'line' },
});
// brows + mouth only: the eyes are under the gauze (same look as c04's faceBand)
function hmFace(emo) { return (ctx, R, e, t) => { const G = EMO_G[emo]; EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, Object.assign({}, G, { brow: Object.assign({}, G.brow, { y: G.brow.y - 0.012 }) }), RUBBER); }); mouthV2(ctx, G, RUBBER); }; }
// gauze over both eyes: a wide off-white band round the head, a second turn on the slant, medical tape, a tucked end (= c04 bandageFx)
function hmBandage() { return (ctx, R, t, oo) => {
  const y0 = EY - 0.05, y1 = EY + 0.046;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip();
  const band = (c, a, b, dy) => { c.moveTo(-R * 1.1, a + dy); c.quadraticCurveTo(0, a - 0.016 + dy, R * 1.1, a + dy * 0.4); c.lineTo(R * 1.1, b + dy * 0.4); c.quadraticCurveTo(0, b + 0.016 + dy, -R * 1.1, b + dy); c.closePath(); };
  ctx.beginPath(); band(ctx, y0, y1, 0); ctx.fillStyle = '#ece6dc'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx, y0, y1, 0); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, y0, 0, y1, [[0, 'rgba(255,255,255,.25)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(120,100,90,.35)']]); ctx.fillRect(-R * 1.2, y0 - 0.02, R * 2.4, y1 - y0 + 0.04);
  wl(ctx, 0.0028, 'rgba(150,135,120,.55)'); for (const k of [0.22, 0.48, 0.74]) { ctx.beginPath(); ctx.moveTo(-R * 1.1, lerp(y0, y1, k) + 0.006); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.008, R * 1.1, lerp(y0, y1, k) + 0.004); ctx.stroke(); }
  wl(ctx, 0.0012, 'rgba(160,150,140,.35)'); for (let k = -12; k < 12; k++) line2(ctx, k * 0.012, y0 - 0.01, k * 0.012 + 0.02, y1 + 0.01);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-R * 0.2, y0 - 0.006); ctx.lineTo(R * 1.1, y0 + 0.03); ctx.lineTo(R * 1.1, y0 + 0.062); ctx.lineTo(-R * 0.25, y0 + 0.03); ctx.closePath(); ctx.fillStyle = '#f3eee6'; ctx.fill(); wl(ctx, 0.004, 'rgba(70,60,60,.6)'); ctx.stroke();
  ctx.save(); ctx.translate(R * 0.45, y0 + 0.004); ctx.rotate(-0.5); ctx.fillStyle = 'rgba(250,246,236,.95)'; ctx.fillRect(-0.012, -0.03, 0.024, 0.06); wl(ctx, 0.002, 'rgba(120,110,100,.6)'); ctx.strokeRect(-0.012, -0.03, 0.024, 0.06); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip(); wl(ctx, (oo || 0.0105) * 0.85, C.line);
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0); ctx.quadraticCurveTo(0, y0 - 0.016, R * 1.1, y0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-R * 1.1, y1); ctx.quadraticCurveTo(0, y1 + 0.016, R * 1.1, y1); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-R * 0.98, y0 + 0.01); ctx.lineTo(-R * 1.12, y0 + 0.03); ctx.lineTo(-R * 1.08, y1 - 0.004); ctx.lineTo(-R * 0.97, y1 - 0.01); ctx.closePath(); ctx.fillStyle = '#e4ddd2'; ctx.fill(); wl(ctx, 0.0045, C.line); ctx.stroke();
}; }
function hmKid(x, y, s, q, o = {}) { const F = townFig('kirito13', x, y, s, q, Object.assign({ yaw: 0.3 }, o)); F.pose.headFx = hmBandage(); F.pose.faceFn = hmFace(o.face || 'hmLevel'); return F; }
// a world point (x, y, z) of a set -> the figure's local units (for hand / foot targets); place = homePlace / clsPlace / hallPlace
function hmLocal(F, place, x, z, y) { const p = place(x, z, y); return P((p.x - F.x) / F.s * (F.mir ? -1 : 1), (p.y - F.y) / F.s); }
// steps along x in WORLD units: n strides + a closing step; one foot moves at a time (eased, lifted), the other stays planted;
// the hip rides at the midpoint of the feet, so it never outruns them. lead = half the stance width (world px). Returns world x.
function hmGait(u, X0, X1, n, lead = 12) {
  const d = Math.sign(X1 - X0) || 1, L = (X1 - X0) / n, f = [X0 + d * lead, X0 - d * lead], lift = [0, 0], N = n + 1;
  u = clamp(u, 0, 1);
  for (let i = 0; i < N; i++) { const w = i % 2 ? 0 : 1, to = i < n ? X0 + L * (i + 1) + d * lead : X1 - d * lead;
    const k = clamp((u - i / N) * N, 0, 1); if (k <= 0) continue; f[w] = lerp(f[w], to, EASE.io(k)); if (k < 1) lift[w] = -Math.sin(k * Math.PI) * 0.04; }
  return { hip: (f[0] + f[1]) / 2, fF: f[0], fB: f[1], lF: lift[0], lB: lift[1] };
}
// gait feet (world x) -> pose keys for figure F standing at depth z of a set
function hmFeet(F, gt, place, z) { const sg = F.mir ? -1 : 1, x = wx => (place(wx, z).x - F.x) / F.s * sg; return { fFx: x(gt.fF), fFy: gt.lF, fBx: x(gt.fB), fBy: gt.lB }; }
// keep every hand within reach (the motion QA flags > 1.25 x arm): pull the target toward the shoulder
function hmReach(F, max = 1.15) { const q = F.pose; for (const h of ['handF', 'handB']) { if (!q[h]) continue; const sh = rigShoulder(q, h), v = q[h], d = dist(sh, v), m = max * (UA + FA); if (d > m) { q[h] = P(sh.x + (v.x - sh.x) * m / d, sh.y + (v.y - sh.y) * m / d); } } return F; }
const hmSmooth = (t, a, b) => EASE.io(seg(t, a, b));

// ---------------------------------------------------------------- s018: in bed, the hall light comes on, the quilt goes over his head
const HM_BED = { hipX: 980, hipY: 640, z: 390 };
function hmLying(t, o = {}) {   // the lying boy: rig rotated -90 deg about the hip (head toward the headboard on the left), face up
  const p = homePlace(HM_BED.hipX, HM_BED.z, HM_BED.hipY), s = SA * p.k * 0.82, br = Math.sin(t * 2.1) * 0.006;
  const q = Object.assign({ hx: 0, hy: -0.45, lean: 0.3, fFx: 0.04, fBx: -0.02, fFy: 0, fBy: 0, hFx: 0.12, hFy: -0.6, hBx: 0.04, hBy: -0.4, tilt: 0.04 + br, dy: 0 }, o.q || {});
  const F = hmKid(p.x, p.y + 0.45 * s / 0.82 * 0.82, SA * p.k, q, { yaw: o.yaw ?? 0.32, face: o.face || 'hmLevel', armFOver: o.armFOver ?? true, armBOver: false });
  F.y = p.y + 0.45 * F.s; F.x = p.x; F.rot = -Math.PI / 2; F.px = 0; F.py = -0.45; F.par = p.par; F.shadow = false; F.noFoot = true; return F;
}
SHOT.c03_s018 = (tl, sh, T) => {
  // timing: 0.25 the hall light snaps on (the strip flares and reaches the bed); 0.33 brows squeeze; 0.38-0.55 head turns away;
  // 0.55-0.9 the hand grips the quilt edge and tugs it down a little (anticipation); 0.92-1.1 the pull over the head; then the
  // lump curls a little and breathes; hold.
  const on = tl < 0.25 ? 0.55 : tl < 0.3 ? lerp(1.45, 1.25, seg(tl, 0.25, 0.3)) : 1.25 + 0.05 * Math.sin(tl * 9);
  const flinch = hmSmooth(tl, 0.36, 0.52), ant = hmSmooth(tl, 0.58, 0.88), pull = EASE.out(seg(tl, 0.92, 1.1)), curl = hmSmooth(tl, 1.25, 1.75);
  const B = HOME.bed, edge0 = 800;
  const edgeX = lerp(edge0 + 18 * ant, 520, pull);   // world x of the turned-down edge (moves past the head)
  const face = tl < 0.33 ? 'hmLevel' : tl < 0.9 ? 'hmPain' : 'hmSad';
  const K0 = hmLying(tl, { face, yaw: lerp(0.32, 0.12, flinch), q: { tilt: 0.04 - 0.34 * flinch + Math.sin(tl * 2.1) * 0.006, lean: 0.3 - 0.06 * curl } });
  // the hand follows the quilt edge (local y from the edge's world x), capped within reach
  const eL = hmLocal(K0, homePlace, edgeX, HM_BED.z, HM_BED.hipY - 40), hy = Math.max(-0.98, eL.x - 0.45);   // rotated rig: world x -> local y
  const K = hmLying(tl, { face, yaw: lerp(0.32, 0.12, flinch), q: { tilt: 0.04 - 0.34 * flinch + Math.sin(tl * 2.1) * 0.006, lean: 0.3 - 0.06 * curl, hFx: lerp(Math.min(0.13 + 0.03 * ant * (1 - pull), rigHead(K0.pose).x + 0.02 + 0.4 * clamp((hy + 0.7) / 0.3, 0, 1)), 0.06, hmSmooth(tl, 1.32, 1.55)), hFy: lerp(hy, -0.6, hmSmooth(tl, 1.12, 1.4)), fFx: 0.02 - 0.03 * curl, fBx: -0.03 - 0.02 * curl } });
  const head = homePlace(HM_BED.hipX - 330, HM_BED.z, HM_BED.hipY - 64);
  const qo = { door: on, x0: 548, edge: edgeX, head: pull, headAt: { x: HM_BED.hipX - 330, y: HM_BED.hipY - 70 }, top: 588, toe: 12 + 4 * curl, toeX: B.x1 - 150, shoulder: 44 * pull, shoulderX: HM_BED.hipX - 270, hip: HM_BED.hipX + 10, chest: HM_BED.hipX - 150, knee: HM_BED.hipX + 200 - 30 * curl, x1: B.x1 + 6 };
  K.after = c => { homeQuilt(c, T, qo);
    if (pull < 0.97) { const h = figWorld(K, realHand(K.pose, 'handF')); const hp = hmRotWorld(K, h); c.setTransform(1, 0, 0, 1, 0, 0); const sc = worldToScreen(hp.x, hp.y, K.par), k = K.s * CAM.z * K.par / 400;   // fingers curled over the quilt edge
      c.fillStyle = '#16141c'; c.strokeStyle = C.line; c.lineWidth = 3 * k; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(sc.x - 8 * k + i * 7 * k, sc.y - 4 * k + Math.abs(i - 1.5) * 2 * k, 5 * k, 8 * k, 0.2, 0, 7); c.fill(); c.stroke(); } } };
  camTo({ x: 1150, y: 600, z: lerp(1.32, 1.4, EASE.io(tl / sh.dur)) });
  if (reg('s018', [['kirito', K]], { noBalance: true, noClash: true, snap: true })) return;
  homeLight(); homeBG(g, T, { door: on });
  drawFigs(g, [K], T);
  homeFG(g, T, { door: on });
  finish(tl, T);
};
// figWorld ignores F.rot: rotate a figure-world point about the pivot
function hmRotWorld(F, w) { if (!F.rot) return w; const cx = F.x + F.px * F.s * (F.mir ? -1 : 1), cy = F.y + F.py * F.s, c = Math.cos(F.rot), s = Math.sin(F.rot), dx = w.x - cx, dy = w.y - cy; return P(cx + dx * c - dy * s, cy + dx * s + dy * c); }

// ---------------------------------------------------------------- s020: the slit (ECU) | s021 the timelapse on the bed edge | s022 Nana's plates
const HM_CUT20 = [0, 0.67, 2.39];
SHOT.c03_s020 = (tl, sh, T) => {
  const ci = tl < HM_CUT20[1] ? 0 : tl < HM_CUT20[2] ? 1 : 2, lt = tl - HM_CUT20[ci];
  if (ci === 0) return hm20Slit(lt, T);
  if (ci === 1) return hm21Bed(lt, T);
  return hm22Plates(lt, T);
};
function hm20Slit(lt, T) {   // floor level: the bright slit, dust in it; someone walks past in the hall (two feet shadows cross the light)
  camTo({ x: 1700, y: 878, z: lerp(4.0, 4.25, lt / 0.67) });
  if (reg('s020a', [])) return;
  const o = { door: 1.15, dof: 1.2, fg: false };
  homeLight(); homeBG(g, T, o);
  // the feet in the hall: each foot blocks the slit and throws a dark wedge on the floor toward us
  const R = HOME.room, D = HOME.door, walk = lt / 0.62;
  for (const [ph, w] of [[0.0, 70], [0.28, 70]]) { const u = (walk - ph) * 1.25; if (u < 0 || u > 1) continue; const fx = lerp(D.x1 + 60, D.x0 - 60, u), a = homeRScr(R, fx - w / 2, 893, R.zW - 2), b = homeRScr(R, fx + w / 2, 900, R.zW - 2);
    homeRRot(g); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(30,18,12,.92)'; g.fillRect(a.x, a.y - 6, b.x - a.x, b.y - a.y + 8);
    const n0 = homeRScr(R, fx - w * 0.7, 900, R.zW - 200), n1 = homeRScr(R, fx + w * 0.7, 900, R.zW - 200), gw = g.createLinearGradient(0, b.y, 0, n0.y); gw.addColorStop(0, 'rgba(25,14,10,.85)'); gw.addColorStop(1, 'rgba(25,14,10,0)'); g.fillStyle = gw;
    g.beginPath(); g.moveTo(a.x, b.y); g.lineTo(b.x, b.y); g.lineTo(n1.x, n1.y); g.lineTo(n0.x, n0.y); g.closePath(); g.fill(); g.restore(); }
  homeFG(g, T, o);
  finish(lt, T);
}
function hm21Bed(lt, T) {   // he sits on the bed edge; timelapse: the door light blinks (days), the curtains go day-bright and dark, dust gathers on the sneakers, ghosts of him in other places
  const D = 1.72, u = lt / D, day = Math.max(0, Math.sin(u * Math.PI * 2 * 2.5 - 1.2)), doorBlink = (Math.floor(lt * 7) % 3 === 0) ? 0.15 : 1.1;
  const p = homePlace(880, 200, 676), br = Math.sin(lt * 2.4) * 0.006;
  const q = { hx: 0, hy: -0.035, lean: 0.22 + br, fFx: 0.2, fFy: 0.34, fBx: 0.25, fBy: 0.35, hFx: 0.2, hFy: -0.06, hBx: 0.24, hBy: -0.05, tilt: 0.28 + br * 2, dy: 0, angF: 0.25, angB: 0.3 };
  const K = hmKid(p.x, p.y, SA * p.k, q, { yaw: 0.28, face: 'hmSad', armFOver: true, armBOver: false }); K.par = p.par; K.noFoot = true; K.shadow = false;
  // ghosts (timelapse): lying curled, standing at the window, sitting on the floor against the bed
  const ghosts = [];
  const gB = homeSm(0.3, 0.45, u) * (1 - homeSm(0.58, 0.68, u)), gC = homeSm(0.68, 0.8, u) * (1 - homeSm(0.88, 1, u));
  if (gB > 0.01) { const gp = homePlace(1490, 420), G = hmKid(gp.x, gp.y, SA * gp.k, { hx: 0, hy: -0.46, lean: 0.04, fFx: -0.05, fBx: 0.06, hFx: 0.05, hFy: -0.42, hBx: -0.02, hBy: -0.42, tilt: -0.12 }, { mir: true, yaw: 0.3, face: 'hmLevel', armFOver: true }); G.par = gp.par; G.alpha = 0.3 * gB; ghosts.push(G); }
  if (gC > 0.01) { const gp = homePlace(1420, 140), G = hmKid(gp.x, gp.y, SA * gp.k, { hx: 0, hy: -0.13, lean: 0.12, fFx: 0.34, fFy: 0, fBx: 0.3, fBy: -0.08, hFx: 0.28, hFy: -0.2, hBx: 0.3, hBy: -0.22, tilt: 0.25 }, { yaw: 0.3, face: 'hmSad', armFOver: true }); G.par = gp.par; G.alpha = 0.3 * gC; G.noFoot = true; ghosts.push(G); }
  camTo({ x: 1130, y: 560, z: lerp(1.42, 1.5, u) });
  if (reg('s021', [['kirito', K]], { noBalance: true, noClash: true })) return;
  const o = { door: doorBlink, dust01: homeSm(0.1, 0.95, u), carPh: 3.5, bedMade: true, edge: 700 };
  homeLight(); homeBG(g, T, o);
  // daylight through the curtains in the timelapse (cool, soft, over the far half of the room)
  if (day > 0.01) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'screen'; const c = homeRScr(HOME.room, 905, 200, 600); homeRad(g, c.x, c.y, 1300, [[0, `rgba(150,175,220,${0.42 * day})`], [1, 'rgba(150,175,220,0)']], 0.8); g.restore(); }
  if (ghosts.length) drawFigs(g, ghosts, T + 3);
  drawFigs(g, [K], T);
  homeFG(g, T, o);
  // timelapse look: a faint flicker of exposure
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(0,0,0,${0.06 * (Math.floor(lt * 15) % 2)})`; g.fillRect(0, 0, W, H);
  finish(lt, T);
}
function hmPlate(ctx, x, z, kind, a = 1, steam = 0, t = 0, y = 897) {   // a plate on the hall floor (world: hall), food on it
  const R = HALL.room, c = homeRScr(R, x, y, z), k = c.k; homeRRot(ctx); ctx.save(); ctx.globalAlpha = a; ctx.translate(c.x, c.y);
  if (y >= 896) { ctx.fillStyle = 'rgba(30,15,8,.5)'; ctx.beginPath(); ctx.ellipse(4 * k, 6 * k, 120 * k, 26 * k, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#f2efe6'; ctx.beginPath(); ctx.ellipse(0, 0, 116 * k, 24 * k, 0, 0, 7); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.4 * k; ctx.stroke();
  ctx.strokeStyle = 'rgba(80,110,170,.6)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(0, 0, 100 * k, 19 * k, 0, 0, 7); ctx.stroke();
  if (kind === 0) {   // a sandwich + an apple
    ctx.fillStyle = '#e8c890'; ctx.beginPath(); ctx.moveTo(-70 * k, -4 * k); ctx.lineTo(10 * k, -40 * k); ctx.lineTo(20 * k, -8 * k); ctx.lineTo(-60 * k, 8 * k); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7aa040'; ctx.fillRect(-60 * k, -2 * k, 72 * k, 5 * k); ctx.fillStyle = '#c03a2a'; ctx.beginPath(); ctx.arc(54 * k, -14 * k, 20 * k, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(48 * k, -20 * k, 6 * k, 0, 7); ctx.fill();
  } else {   // a bowl of soup + bread
    ctx.fillStyle = '#e8e4d8'; ctx.beginPath(); ctx.ellipse(-10 * k, -14 * k, 56 * k, 14 * k, 0, 0, Math.PI); ctx.lineTo(-66 * k, -14 * k); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d08a3a'; ctx.beginPath(); ctx.ellipse(-10 * k, -14 * k, 50 * k, 10 * k, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c89050'; ctx.beginPath(); ctx.ellipse(66 * k, -6 * k, 28 * k, 12 * k, 0.2, 0, 7); ctx.fill(); ctx.stroke();
    if (steam > 0) { ctx.strokeStyle = `rgba(255,250,240,${0.35 * steam})`; ctx.lineWidth = 4 * k; for (let i = 0; i < 3; i++) { ctx.beginPath(); const x0 = (-30 + i * 20) * k; ctx.moveTo(x0, -24 * k); for (let j = 1; j < 8; j++) ctx.lineTo(x0 + Math.sin(t * 3 + j + i) * 6 * k, -24 * k - j * 12 * k); ctx.stroke(); } }
  }
  ctx.restore();
}
function hm22Plates(lt, T) {   // outside his closed door: Nana's hands set a plate down, knock twice, go; timelapse: a second plate appears, the first untouched
  const D = 2.04, R = HALL.room;
  camTo({ x: 960, y: 760, z: lerp(2.15, 2.25, lt / D) });
  if (reg('s022', [])) return;
  const night = lt > 1.18 && lt < 1.34 ? 1 : 0;   // the timelapse beat: the hall goes dark-blue for a moment
  homeLight({ hall: true }); homeBG(g, T, { hall: true, tv: 1 });
  const down = EASE.io(seg(lt, 0, 0.42)), back = EASE.io(seg(lt, 0.6, 0.85)), knockA = seg(lt, 0.78, 0.86), knockB = seg(lt, 0.96, 1.04), out = EASE.in(seg(lt, 1.06, 1.25));
  // plate 1 (sandwich): from Nana's hands to the floor at (900, 240)
  const pz = 240, px = 870, hy = lerp(690, 897, down);
  const plateAt = (y) => { const c = homeRScr(R, px, y, pz); return c; };
  if (down < 1) { const c = homeRScr(R, px, hy, pz), k = c.k; homeRRot(g); g.save(); g.translate(0, 0); g.restore(); hmPlateAir(g, px, hy, pz, 0); }
  else hmPlate(g, px, pz, 0, 1, 0, T);
  // plate 2 (soup): set down in the timelapse by ghost hands, steaming
  const p2 = seg(lt, 1.28, 1.55); if (p2 > 0) hmPlate(g, 1110, 175, 1, EASE.out(p2), p2, T);   // timelapse: it is simply there (no hands)
  // Nana's hands (teal cardigan, no wrap yet): two hands at the plate rim from above-right; then one knocks low on the door
  // hands come down from above (Nana kneels out of frame): sleeves run up and out, fingertips grip the plate rim from each side
  const hs = 105 * homeRScr(R, px, 800, pz).k, lc = homeRScr(R, px - 104, hy - 4, pz), rc = homeRScr(R, px + 104, hy - 4, pz);
  const tip = (x, y, ang, r = 0.82) => [x - Math.cos(ang) * r * hs, y - Math.sin(ang) * r * hs];
  const lift = back * 300;
  if (out < 1) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
    const aL = 1.22 - 0.25 * back, [lx, ly] = tip(lc.x + 6, lc.y, aL);
    nanaHand(g, lx - 20 * back, ly - lift - out * 500, hs, aL, { wrap: false, sleeveLen: 3.2, pinch: back < 0.5 });
    const kn = Math.sin(Math.PI * knockA) + Math.sin(Math.PI * knockB), dk = homeRScr(R, 1000, 760, 299);
    const aR = lerp(1.92, 2.5, back) + kn * 0.12, [r0x, r0y] = tip(rc.x - 6, rc.y, 1.92), [r1x, r1y] = tip(dk.x + 12, dk.y, 2.5, 0.75);
    nanaHand(g, lerp(r0x, r1x, back) + kn * 14, lerp(r0y, r1y, back) - out * 500, hs, aR, { wrap: false, sleeveLen: 3.2, pinch: back < 0.5 });
    g.restore(); }
  // the timelapse flash: hall light off (blue night) for a beat
  if (night) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(60,70,120)'; g.fillRect(0, 0, W, H); g.restore(); }
  homeFG(g, T, { hall: true });
  finish(lt, T);
}
function hmPlateAir(ctx, x, y, z, kind, a = 1) {   // a plate held above the floor (same drawing, lifted, with its floor shadow fading in)
  const R = HALL.room, c = homeRScr(R, x, y, z), f = homeRScr(R, x, 897, z), k = c.k, near = clamp(1 - (897 - y) / 300, 0, 1);
  homeRRot(ctx); ctx.save(); ctx.globalAlpha = a * 0.4 * near; ctx.fillStyle = 'rgba(30,15,8,.8)'; ctx.beginPath(); ctx.ellipse(f.x, f.y + 4 * k, 120 * k, 24 * k, 0, 0, 7); ctx.fill(); ctx.restore();
  hmPlate(ctx, x, z, kind, a, kind ? 1 : 0, 0, y);
}

// ---------------------------------------------------------------- the classroom
// a pupil on a chair facing -x (mir): origin = feet on the floor; hips over the seat (local y from the seat height), feet under the desk
function hmSitQ(F, place, chairX, z, o = {}) {   // pose keys for sitting on the chair at chairX (world), hands on the desk top
  const seat = hmLocal(F, place, chairX, z, 806), top = hmLocal(F, place, chairX - 72, z, CLS.desk.top - 6);
  const q = Object.assign({ hx: seat.x, hy: seat.y - 0.035, lean: 0.08, fFx: seat.x + 0.22, fFy: 0, fBx: seat.x + 0.17, fBy: 0, hFx: top.x + 0.02, hFy: top.y, hBx: top.x + 0.07, hBy: top.y + 0.005, tilt: 0.05, dy: 0 }, o);
  if (o.lap) Object.assign(q, { hFx: seat.x + 0.16, hFy: seat.y - 0.03, hBx: seat.x + 0.2, hBy: seat.y - 0.025 }); delete q.lap; return q;
}
// classroom kids: explicit sweater colours (never Kirito's purple), hair from the seed
const HM_PAL = { green: ['#2f6a52', '#1e4535'], navy: ['#34477e', '#212d52'], mustard: ['#a8782a', '#6e4e18'], grey: ['#8a8a92', '#5a5a62'], teal: ['#2a7a86', '#1a4e56'], red: ['#8a2f3a', '#5a1e26'], white: ['#d8d8dc', '#a0a0aa'], orange: ['#b0602a', '#743e1a'] };
function hmPal(F, c) { if (c) F.pal = TPAL(HM_PAL[c][0], HM_PAL[c][1]); return F; }
function hmPupil(seed, chairX, z, o = {}) {
  const p = clsPlace(chairX, z), F = townFig('passer:' + seed, p.x, p.y, SA * p.k, {}, { mir: true, kid: true, yaw: 0.3, emo: o.emo || 'look', armFOver: true, armBOver: false }); F.par = p.par;
  const q = hmSitQ(F, clsPlace, chairX, z, o.q || {}); const F2 = townFig('passer:' + seed, p.x, p.y, SA * p.k, q, { mir: true, kid: true, yaw: o.yaw ?? 0.3, emo: o.emo || 'look', armFOver: true, armBOver: false }); F2.par = p.par; F2.noFoot = true; hmPal(F2, o.col); return F2;
}
// depth-sorted drawing: furniture items and people (consecutive people go into one lit pass)
function hmClsDraw(items) {
  items.sort((a, b) => b.z - a.z); let batch = [];
  const flush = () => { if (!batch.length) return; for (const F of batch) { F.shadow = false; const fp = F.foot0 || (F.noFoot ? null : worldToScreen(F.x, F.y, F.par ?? 1)); if (!fp) continue; const k = CAM.z * F.s / 400;
      g.setTransform(1, 0, 0, 1, 0, 0); const sg = g.createRadialGradient(fp.x, fp.y, 0, fp.x, fp.y, 70 * k); sg.addColorStop(0, 'rgba(20,22,30,.45)'); sg.addColorStop(1, 'rgba(20,22,30,0)'); g.save(); g.translate(fp.x, fp.y); g.scale(1, 0.18); g.translate(-fp.x, -fp.y); g.fillStyle = sg; g.fillRect(fp.x - 80 * k, fp.y - 80 * k, 160 * k, 160 * k); g.restore(); }
    drawFigs(g, batch, batch.T); batch = []; };
  for (const it of items) { if (it.fig) { batch.push(it.fig); batch.T = it.T; } else { flush(); it.draw(); } }
  flush();
}
// s023: three classmates drag their chairs away from the empty desk (it stands a little off the door); scraping
SHOT.c03_s023 = (tl, sh, T) => {
  const dX = 520;   // the lone desk before the teacher slides it to the wall (s024)
  // each kid has turned his chair away (back toward the lone desk) and walks upright beside it, pushing it off by the backrest with
  // the far hand at hip height; then sits on it facing away. Different timing per kid; the last one is still moving at the cut.
  const kids = [{ seed: 31, col: 'white', cx0: 650, cz: 610, dx: 230, a: 0.0, b: 0.75, n: 3, sit: [0.78, 1.15] },
                { seed: 37, col: 'orange', cx0: 850, cz: 470, dx: 250, a: 0.2, b: 1.0, n: 3, sit: [1.02, 1.38] },
                { seed: 43, col: 'teal', cx0: 560, cz: 330, dx: 240, a: 0.45, b: 1.4, n: 3, sit: null }];
  const figs = [], chairs = [];
  for (const k of kids) {
    const u = seg(tl, k.a, k.b), gt = hmGait(u, k.cx0 - 40, k.cx0 - 40 + k.dx, k.n, 11), cx = gt.hip + 40;   // hip level with the backrest: the arm hangs straight down to it
    const sd = k.sit ? hmSmooth(tl, k.sit[0], k.sit[1]) : 0, moving = u > 0 && u < 1, tilt = moving ? 0.06 * Math.sin(Math.PI * u) : 0;
    const hx = lerp(gt.hip, cx, sd), hz = lerp(k.cz + 50, k.cz, sd), pw = clsPlace(hx, hz);   // he walks just behind his chair (the chair is on the camera side)
    const F0 = townFig('passer:' + k.seed, pw.x, pw.y, SA * pw.k, {}, { kid: true }); F0.par = pw.par;
    const rail = hmLocal(F0, clsPlace, cx - 43, k.cz + 30, 800 - tilt * 60 - 106), swing = moving ? Math.sin(u * Math.PI * k.n) * 0.05 : 0;
    const stand = { hx: 0, hy: -0.435, lean: 0.03, ...hmFeet(F0, gt, clsPlace, k.cz + 50), hFx: rail.x, hFy: rail.y, hBx: -0.02 + swing, hBy: -0.43, tilt: 0.02 };
    const q = sd > 0 ? mixQ(stand, hmSitQ(F0, clsPlace, cx, k.cz, { lap: true, lean: 0.06, tilt: 0.05 }), sd) : stand;
    const F = hmPal(townFig('passer:' + k.seed, pw.x, pw.y, SA * pw.k, q, { kid: true, yaw: 0.3, emo: k.seed === 37 ? 'hmSide' : 'hmAvert', armFOver: true, armBOver: false }), k.col);
    F.par = pw.par; F.wz = hz; F.noFoot = sd > 0.3; F.snap = sd > 0 && sd < 1; F.noBalance = sd > 0; hmReach(F);
    figs.push(F); chairs.push({ x: cx, z: k.cz, tilt, id: 'drag' + k.seed });
  }
  camTo({ x: 760, y: 570, z: lerp(1.5, 1.55, tl / sh.dur) });
  if (reg('s023', figs.map((F, i) => ['kid' + i, Object.assign({}, F, { who: 'passer' + i })]), w => ({ noBalance: figs[+w.slice(3)].noBalance, snap: figs[+w.slice(3)].snap }))) return;
  clsLight(); clsBG(g, T, {});
  const items = clsItems(g, T, { skipChair: ['d01', 'd02'] });
  items.push({ z: 611, draw: () => clsDesk(g, T, dX, 610, { id: 'lone', items: false }) });
  kids.forEach((k, i) => { const c = chairs[i]; items.push({ z: c.z + 1, draw: () => clsChair(g, T, c.x, c.z, { col: i, tilt: c.tilt, id: c.id, flip: true }) }, { z: figs[i].wz - 1, fig: figs[i], T }); });
  hmClsDraw(items);
  clsFG(g, T, {});
  finish(tl, T, { flash: false });
};
// s024: the teacher slides the desk (and its chair) up against the wall by the door; Kirito, bandaged, feels his way to it and sits
// | s025 (1.56): pull out wide - a band of empty desks between him and the class, who whisper on the far side
const HM_CUT24 = 1.56;
function hmClassKids(T, whisper) {   // the class on the far side: columns x 1560 and 1960, three rows; whispering pairs lean together
  const L = [], seeds = [[51, 52, 53], [54, 55, 56]];
  // two whispering pairs (same row, across the aisle) + one turned round in the middle row; no two heads stacked on screen
  // each kid different: colour, hair (seed), pose. j0/j1 whisper across the aisle, j2 turns to stare at Kirito, j3 slumps back, hands in lap
  [[1560, 40, 45, 0, 'green'], [1960, 40, 33, 1, 'mustard'], [1560, 540, 39, 2, 'navy'], [1960, 290, 40, 3, 'grey']].forEach(([x, z, sd, j, col]) => { const ph = j * 1.3, w = whisper ? Math.max(0, Math.sin(T * 1.3 + ph)) : 0;
    const talk = w > 0.3 && Math.floor(T * 7 + sd) % 2 === 0;
    const q = j === 0 ? { lean: 0.06, tilt: -0.1 - 0.08 * w }                       // turned back toward the kid behind
            : j === 1 ? { lean: 0.22 + 0.06 * w, tilt: 0.14 + 0.04 * w }           // leaning far over the desk to whisper
            : j === 2 ? { lean: 0.04, tilt: 0.02, lap: true }                        // sits back, stares at him
            : { lean: -0.02, tilt: 0.1 + 0.02 * Math.sin(T * 0.9), lap: true };      // slumped, half listening
    const F = hmPupil(sd, x + 105, z, { col, emo: j === 2 ? 'hmSide' : j === 3 ? 'hmAvert' : talk ? 'hmWhisA' : 'hmWhisB', yaw: j === 0 ? 0.42 : 0.3, q }); F.wz = z; hmReach(F); L.push(F); });
  return L;
}
SHOT.c03_s024 = (tl, sh, T) => {
  const lt = tl < HM_CUT24 ? tl : tl - HM_CUT24, wide = tl >= HM_CUT24;
  const slide = EASE.io(seg(tl, 0, 0.5)), dX = wide ? 330 : lerp(520, 330, slide), dz = 610, chairX = dX + 130;
  // teacher (adult): hands on the desk's right end and on the chair's back rail, side-steps left with it, then steps back
  const figs = [];
  let Te = null;
  if (!wide) {   // the teacher stands at the desk's door end (left), facing +x, and walks backwards pulling it; lets go, steps back toward the door
    const tx0 = 520 - 150, tx1 = 330 - 150, away = seg(tl, 0.62, 1.0), tz = 600;
    const gt = away <= 0 ? hmGait(seg(tl, 0, 0.5), tx0, tx1, 4, 12) : hmGait(away, tx1, tx1 - 90, 2, 12), pt = clsPlace(gt.hip, tz), s = SA * pt.k;
    const T0 = townFig('teacher', pt.x, pt.y, s, {}, {}); T0.par = pt.par;
    const endA = hmLocal(T0, clsPlace, dX - 78, 590, CLS.desk.top - 2);
    const reachOut = 1 - EASE.io(away);
    const q = { hx: 0, hy: -0.44, lean: 0.03 + 0.03 * reachOut, ...hmFeet(T0, gt, clsPlace, tz),
      hFx: lerp(0.0, endA.x, reachOut), hFy: lerp(-0.43, endA.y, reachOut), hBx: -0.05, hBy: -0.43, tilt: 0.04 * reachOut };
    Te = townFig('teacher', pt.x, pt.y, s, q, { yaw: 0.3, emo: 'hmAvert', armFOver: true, armBOver: false }); Te.par = pt.par; hmReach(Te); figs.push(['teacher', Te]);
  }
  // Kirito: stands at the right (x 760), hand out; 0.5-1.0 two careful steps to the chair, the near hand slides along the desk top; 1.05-1.45 sits
  let K;
  { const z = dz, walk = seg(tl, 0.4, 1.08), sit = wide ? 1 : EASE.io(seg(tl, 1.1, 1.48)), pk = clsPlace(chairX, z), s = SA * pk.k * 0.82;
    const gt = hmGait(walk, 770, chairX + 6, 3, 10), pw = clsPlace(gt.hip, z);
    const K0 = hmKid(pw.x, pw.y, SA * pw.k, {}, { mir: true }); K0.par = pw.par;
    const stand = { hx: 0, hy: -0.42, lean: 0.06, ...hmFeet(K0, gt, clsPlace, z), tilt: -0.08 };
    const edge = hmLocal(K0, clsPlace, lerp(dX + 70, dX + 40, seg(tl, 0.85, 1.2)), 560, CLS.desk.top - 4);
    const feel = seg(tl, 0.82, 1.0), hand = { hFx: lerp(0.22, edge.x, feel), hFy: lerp(-0.5, edge.y, feel), hBx: 0.06, hBy: -0.42 };
    const sitQ = hmSitQ(K0, clsPlace, chairX, z, { tilt: 0.12, lean: 0.12 });
    const q = mixQ(Object.assign({}, stand, hand), sitQ, sit);
    if (sit > 0 && sit < 1) { q.fFy = 0; q.fBy = 0; }
    K = hmKid(pw.x, pw.y, SA * pw.k, q, { mir: true, yaw: 0.25, face: tl < 0.8 ? 'hmLevel' : wide ? 'hmSad' : 'hmLevel', armFOver: true, armBOver: false }); K.par = pw.par; K.noFoot = sit > 0.3; K.snap = sit > 0 && sit < 1; hmReach(K);
    if (wide) { K.pose.headTilt = 0.16 + Math.sin(T * 1.8) * 0.01; }
    figs.push(['kirito', K]); }
  const kids = wide ? hmClassKids(T, true) : [];
  if (wide) { const u = EASE.io(seg(lt, 0, 1.3)); camTo({ x: lerp(560, 1060, u), y: lerp(600, 540, u), z: lerp(1.75, 0.86, u) }); }
  else camTo({ x: 470, y: 600, z: lerp(1.85, 1.92, tl / HM_CUT24) });
  if (reg('s024', figs.concat(kids.map((F, i) => ['pupil' + i, Object.assign({}, F, { who: 'pupil' + i })])), w => ({ snap: wide || (w === 'kirito' && K.snap), noBalance: w.startsWith('pupil') || (w === 'kirito' && K.noFoot) }))) return;
  clsLight(); clsBG(g, T, {});
  const items = clsItems(g, T, {});
  items.push({ z: dz + 2, draw: () => { clsChair(g, T, chairX, dz, { col: 1, id: 'lone' }); clsDesk(g, T, dX, dz, { id: 'lone', items: false }); } }, { z: dz - 1, fig: K, T });
  if (Te) items.push({ z: 599, fig: Te, T });
  kids.forEach(F => items.push({ z: F.wz - 1, fig: F, T }));
  hmClsDraw(items);
  clsFG(g, T, { fg: !wide });   // the blurred near-desk corner would read as a glow on the floor in the wide
  finish(tl, T, { flash: false });
};
