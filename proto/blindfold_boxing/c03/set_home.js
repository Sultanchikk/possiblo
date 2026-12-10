// =================== c03 set home_bedroom: Kirito's small bedroom at NIGHT in a modest flat (prefix home) ===================
// Clutter list (how a 13-year-old's small room in an old block of flats is really furnished):
//  room: ~4.2 m x 3 m, 2.6 m ceiling, cheap patterned wallpaper (faded teal stripes with a small diamond motif, a seam that lifts,
//    a scuffed band where the bed rubs, Blu-Tack stains and torn corners where posters were moved), white-painted skirting with
//    dents, a plastic light switch by the door, a socket with a phone charger (tiny green LED), a ceiling rose with a cheap
//    paper pendant shade (off), a cobweb in the corner; laminate floor (boards toward the window wall, worn paths, a sock).
//  back wall, left to right: a desk in the corner (schoolbooks in a stack, exercise books, a pencil mug, a desk lamp - off, an
//    alarm clock with red LED digits, a glass of water, eye drops and a pill bottle from the hospital), a cork board with photos
//    and a timetable over the desk; the bed along the wall under the window (pine frame, headboard, mattress, a creased sheet,
//    a pillow with a dent, a dark-blue quilt with a faded star pattern, a hoodie at the foot); the window with drawn curtains
//    (thin fabric glowing cold from the streetlamp outside, a gap in the middle, the rod, a radiator pipe); a fictional boxing
//    poster ("KID ROCKET vs THE MILLER"), the door (panelled, painted, a brass handle, old boxing gloves hanging from a hook by
//    their laces, a dressing gown on a second hook), the STRIP OF WARM LIGHT under the door, a keyhole glint.
//  left wall: a wardrobe, a shelf with a small trophy and comics, a world map; right wall: a laundry basket, a coat of paint.
//  floor: a small worn rug by the bed, sneakers by the door, a school backpack, a pile of clothes, a chair at the desk with a
//    hoodie and jeans thrown over it.
// Light: almost black. The warm light from the hall under the door is THE motif: a bright slit and a fan on the floor (baked
//  light map with the shadows of the sneakers and the bed foot), the TV next door makes it flicker blue; the cold streetlamp leaks
//  through the curtains (a thin cold stripe across the quilt and floor), a car's headlights sweep the ceiling now and then.
//  Static light is baked (inverse-square + cosine + box shadows + AO); the door light is a second baked layer added live with a
//  flicker, so o.door can grow it (the strip "reaches the bed").
//
// ROOM TOOLKIT (homeR*): a perspective room as in c02's gym (z = depth, s = Dc / (Dc + z), design point = 960 + (x - 960) s,
//  Ey + (y - Ey) s, drawn with parallax s). Also used by set_class.js (it needs this file loaded first).
// WORLD of the bedroom (1 m = 460 px: the room is small, so its unit is double the film's; figures: F.s = 400 * place.k)
//  floor y 900, ceiling y -296, left wall x 0, right wall x 1960, back wall z 600 (s 0.6), nearest floor z -400.
//  bed: x 520..1440, z 186..600, mattress top y 670 (lying figure: hips about (1000, 655, 380)), headboard at x 520 (head left),
//    the bed's front edge (sitting) at z 190, seat y 676. desk: x 40..470, z 324..600, top y 555. chair: x 190..410, z 200..320.
//  window x 640..1180, y -60..463 (curtains closed, gap at x ~905). door: x 1500..1900, y -20..900 on the back wall; the
//    slit under it y 892..900. sneakers x 1380..1480, z 430..520. gloves on the door at (1610, 240).
// API
//  homeBG(ctx, t, o)  everything behind the figures (DOF grows with CAM.z). homeFG(ctx, t, o) blurred near clutter + dust.
//  homeLight(o) sets LIT. homePlace(x, z, y = 900) -> { x, y, k, par } (F = townFig(..., p.x, p.y, SA * p.k); F.par = p.par).
//  homeQuilt(ctx, t, o) the quilt drawn OVER a lying figure: o.x0..o.x1 covered span, o.top (y of the quilt surface), o.edge (x of
//    the turned-down edge), o.head (0..1 pulled over the head), o.headAt {x,y} (world point of the head), o.door (light).
//  homeHall... see below: o.hall = true draws the hallway OUTSIDE his door (insert for Nana's plates).
//  options o: door 0..1.4 (strength of the hall light under the door; default 1), tv (default 1: blue flicker), car (headlight
//   sweeps, default on), low true = floor-level camera (horizon y 880), dof = fixed blur px, fg false = no foreground props,
//   dust (default 1), quilt: false = no quilt in BG (default: the quilt is NOT in BG; draw homeQuilt after the figure),
//   bedMade true = a flat quilt on the empty bed in BG.

// ---------------------------------------------------------------- generic perspective room toolkit
const homeRs = (R, z) => R.Dc / (R.Dc + z);
function homeRP(R, x, y, z) { const s = homeRs(R, z); return { x: 960 + (x - 960) * s, y: R.Ey + (y - R.Ey) * s, s }; }
function homeRScr(R, x, y, z) { const s = homeRs(R, z), zf = 1 + (CAM.z - 1) * s, d = homeRP(R, x, y, z);   // unrotated screen point
  return { x: 960 + (CAM.sx || 0) * s + (d.x - 960 - (CAM.x - 960) * s) * zf, y: 540 + (CAM.sy || 0) * s + (d.y - 540 - (CAM.y - 540) * s) * zf, k: s * zf }; }
function homeRRot(ctx) { const b = HOME_T.base || 1; ctx.setTransform(b, 0, 0, b, 0, 0); if (CAM.rot) { ctx.translate(960, 540); ctx.rotate(CAM.rot); ctx.translate(-960, -540); } }
function homeRAt(ctx, R, x, y, z) { const p = homeRP(R, x, y, z); camSet(ctx, p.s); if (HOME_T.base && HOME_T.base !== 1) { const m = ctx.getTransform(); ctx.setTransform(m.a * HOME_T.base, m.b * HOME_T.base, m.c * HOME_T.base, m.d * HOME_T.base, m.e * HOME_T.base, m.f * HOME_T.base); } ctx.translate(p.x, p.y); ctx.scale(p.s, p.s); return p.s; }
function homeRPlace(R, x, z, y) { const p = homeRP(R, x, y ?? R.FL, z); return { x: p.x, y: p.y, k: p.s * R.U, par: p.s }; }
const homeRCamY = R => CAM.y + R.Ey - 540;
const homeSm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const homeRGB = (a, L, m = 1) => `rgb(${Math.min(255, a[0] * L[0] * m) | 0},${Math.min(255, a[1] * L[1] * m) | 0},${Math.min(255, a[2] * L[2] * m) | 0})`;
const homeRGBA = (a, L, al) => `rgba(${Math.min(255, a[0] * L[0]) | 0},${Math.min(255, a[1] * L[1]) | 0},${Math.min(255, a[2] * L[2]) | 0},${al})`;
const HOME_T = { base: 1 };
function homeRSeg(px, py, pz, qx, qy, qz, B) {   // does segment P->Q hit any box [x0,x1,y0,y1,z0,z1]?
  const dx = qx - px, dy = qy - py, dz = qz - pz;
  for (const b of B) { let t0 = 0, t1 = 1;
    if (Math.abs(dx) < 1e-9) { if (px < b[0] || px > b[1]) continue; } else { let a = (b[0] - px) / dx, c = (b[1] - px) / dx; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) continue; }
    if (Math.abs(dy) < 1e-9) { if (py < b[2] || py > b[3]) continue; } else { let a = (b[2] - py) / dy, c = (b[3] - py) / dy; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (pz < b[4] || pz > b[5]) continue; } else { let a = (b[4] - pz) / dz, c = (b[5] - pz) / dz; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) continue; }
    if (t1 < 0.002 || t0 > 0.998) continue; return true; }
  return false;
}
// radiance at P with normal n. M = { amb, pts: [{x,y,z,c,I,r?,mask?(dx,dy,dz), occ?, hemi?}], win: [{plane:'x'|'z', c, rects:[[a0,a1,y0,y1,k]], D, col, I}] }
function homeRLight(R, x, y, z, n, M, ao = 1) {
  const B = R.occ, px = x + n[0] * 2.5, py = y + n[1] * 2.5, pz = z + n[2] * 2.5;
  let r = M.amb[0] * ao, g = M.amb[1] * ao, b = M.amb[2] * ao;
  for (const L of M.pts || []) {
    const lx = L.x - px, ly = L.y - py, lz = L.z - pz, d2 = lx * lx + ly * ly + lz * lz, d = Math.sqrt(d2) || 1;
    let cs = (n[0] * lx + n[1] * ly + n[2] * lz) / d; if (L.wrap) cs = (cs + L.wrap) / (1 + L.wrap); if (cs <= 0) continue;
    const m = L.mask ? L.mask(-lx / d, -ly / d, -lz / d, d) : 1; if (m <= 0) continue;
    if (L.occ !== false && homeRSeg(px, py, pz, L.x, L.y, L.z, B)) continue;
    const a = L.I * cs * m * (L.r || 230) ** 2 / (d2 + (L.r0 || 4000)); r += a * L.c[0]; g += a * L.c[1]; b += a * L.c[2]; }
  for (const Wn of M.win || []) {
    const D = Wn.D, dl = Math.hypot(D[0], D[1], D[2]), dx = D[0] / dl, dy = D[1] / dl, dz = D[2] / dl, cs = -(n[0] * dx + n[1] * dy + n[2] * dz); if (cs <= 0) continue;
    const pc = Wn.plane === 'z' ? pz : px, dc = Wn.plane === 'z' ? dz : dx; if (Math.abs(dc) < 1e-6) continue;
    const t = (pc - Wn.c) / dc; if (t > 0) continue;   // the window must be up-stream of P
    const qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t, qa = Wn.plane === 'z' ? qx : qz;
    let h = 0; for (const q of Wn.rects) if (qa > q[0] && qa < q[1] && qy > q[2] && qy < q[3]) { const e = Math.min(qa - q[0], q[1] - qa, qy - q[2], q[3] - qy); h = Math.max(h, (q[4] ?? 1) * homeSm(0, Wn.soft || 6, e)); }
    if (h <= 0) continue;
    if (homeRSeg(px, py, pz, Wn.plane === 'x' ? Wn.c : qx, qy, Wn.plane === 'z' ? Wn.c : qz, B)) continue;
    const a = h * Wn.I * cs; r += a * Wn.col[0]; g += a * Wn.col[1]; b += a * Wn.col[2]; }
  return [r, g, b];
}
function homeRAO(R, x, y, z, kind) {   // ambient occlusion: walls, floor, ceiling and box footprints
  let ao = 1; const e = (d, w, a) => { ao *= 1 - a * Math.exp(-Math.max(0, d) / w); }, u = R.U || 1;
  if (kind !== 'back') e(R.zW - z, 60 * u, 0.55);
  if (kind !== 'left') e(x - R.xL, 60 * u, 0.5);
  if (kind !== 'right') e(R.xR - x, 60 * u, 0.5);
  if (kind !== 'floor') e(R.FL - y, 50 * u, 0.5);
  if (kind !== 'ceil') e(y - R.CEIL, 50 * u, 0.4);
  for (const b of R.occ) {
    if (kind === 'floor') { if (b[3] < R.FL - 3) { const dx = Math.max(b[0] - x, 0, x - b[1]), dz = Math.max(b[4] - z, 0, z - b[5]); e(Math.hypot(dx, dz) + (R.FL - b[3]) * 0.6, 40 * u, 0.5); continue; }
      const dx = Math.max(b[0] - x, 0, x - b[1]), dz = Math.max(b[4] - z, 0, z - b[5]); e(Math.hypot(dx, dz), 26 * u, 0.62); }
    else if (kind === 'back' && b[5] > R.zW - 40) { const dx = Math.max(b[0] - x, 0, x - b[1]), dy = Math.max(b[2] - y, 0, y - b[3]); e(Math.hypot(dx, dy), 22 * u, 0.5); }
  }
  return ao;
}
// a lit surface texture: albedo painted in surface units (u, v), times a light map sampled every res units
// kind 'H' (y = c, u = x, v = z), 'Z' (z = c, u = x, v = y), 'X' (x = c, u = z, v = y)
function homeRBake(R, sp, M, paint) {
  const w = sp.u1 - sp.u0, h = sp.v1 - sp.v0, k = sp.k;
  const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d');
  if (sp.albedo) x.drawImage(sp.albedo, 0, 0); else { x.scale(k, k); x.translate(-sp.u0, -sp.v0); paint(x, sp); }
  const alb = document.createElement('canvas'); alb.width = c.width; alb.height = c.height; alb.getContext('2d').drawImage(c, 0, 0);
  const nu = Math.ceil(w / sp.res) + 1, nv = Math.ceil(h / sp.res) + 1;
  const L = document.createElement('canvas'); L.width = nu; L.height = nv; const lx = L.getContext('2d'), id = lx.createImageData(nu, nv);
  const Hh = document.createElement('canvas'); Hh.width = nu; Hh.height = nv; const hx = Hh.getContext('2d'), hd = hx.createImageData(nu, nv);
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const u = sp.u0 + i * sp.res, v = sp.v0 + j * sp.res;
    const Pp = sp.kind === 'H' ? [u, sp.c, v] : sp.kind === 'Z' ? [u, v, sp.c] : [sp.c, v, u];
    const ao = M.noAO ? 1 : homeRAO(R, Pp[0], Pp[1], Pp[2], sp.ao), l = homeRLight(R, Pp[0], Pp[1], Pp[2], sp.n, M, ao), o = (j * nu + i) * 4;
    for (let q = 0; q < 3; q++) { id.data[o + q] = Math.min(255, l[q] * 255); hd.data[o + q] = Math.min(255, Math.max(0, l[q] - 1) * 140); }
    id.data[o + 3] = hd.data[o + 3] = 255; }
  lx.putImageData(id, 0, 0); hx.putImageData(hd, 0, 0);
  x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingQuality = 'high';
  const sw = (nu - 1) * sp.res * k, sh = (nv - 1) * sp.res * k;
  x.globalCompositeOperation = 'multiply'; x.drawImage(L, 0.5, 0.5, nu - 1, nv - 1, 0, 0, sw, sh);
  x.globalCompositeOperation = 'lighter'; x.drawImage(Hh, 0.5, 0.5, nu - 1, nv - 1, 0, 0, sw, sh);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(alb, 0, 0); x.globalCompositeOperation = 'source-over';
  if (sp.after) { x.scale(k, k); x.translate(-sp.u0, -sp.v0); sp.after(x, sp); }
  return Object.assign({}, sp, { img: c, alb });
}
// draw a baked surface in perspective (thin strips along depth)
function homeRSurf(ctx, R, S, o = {}) {
  if (!S) return;
  if (o.alpha != null) ctx.globalAlpha = o.alpha; if (o.mode) ctx.globalCompositeOperation = o.mode;
  try {
    if (S.kind === 'Z') { homeRAt(ctx, R, S.u0, S.v0, S.c); ctx.drawImage(S.img, 0, 0, S.u1 - S.u0, S.v1 - S.v0); return; }
    const a0 = o.a0 ?? -1e9, a1 = o.a1 ?? 1e9, H_ = S.kind === 'H';
    let zA = Math.max(H_ ? S.v0 : S.u0, a0), zB = Math.min(H_ ? S.v1 : S.u1, a1); if (zB <= zA) return;
    zA = Math.max(zA, -R.Dc * 0.8);
    homeRRot(ctx);
    const sZ = s => R.Dc / s - R.Dc;
    const scr = z => H_ ? homeRScr(R, (S.u0 + S.u1) / 2, S.c, z).y : homeRScr(R, S.c, (S.v0 + S.v1) / 2, z).x, lim = H_ ? H : W;
    const sF = homeRs(R, zB), sN = homeRs(R, zA), pF = scr(zB), pN = scr(zA), dir = Math.sign(pN - pF) || 1;
    const toS = p => { let a = sF, b = sN; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; ((scr(sZ(m)) - p) * dir < 0) ? (a = m) : (b = m); } return (a + b) / 2; };
    let s0 = sF, s1 = sN; const e0 = dir > 0 ? -2 : lim + 2, e1 = dir > 0 ? lim + 2 : -2;
    if ((pF - e0) * dir < 0) s0 = toS(e0); if ((pN - e1) * dir > 0) s1 = toS(e1); if (s1 <= s0) return;
    const span = Math.abs(scr(sZ(s1)) - scr(sZ(s0))), n = Math.min(900, Math.max(3, Math.ceil(span / 1.6))), ov = o.mode === 'lighter' ? 0 : 0.7;
    for (let i = 0; i < n; i++) {
      const za = sZ(s0 + (s1 - s0) * i / n), zb = sZ(s0 + (s1 - s0) * (i + 1) / n), zm = sZ(s0 + (s1 - s0) * (i + 0.5) / n);
      if (H_) { const A = homeRScr(R, S.u0, S.c, za), Bq = homeRScr(R, S.u0, S.c, zb), Mm = homeRScr(R, S.u0, S.c, zm);
        const y0 = Math.min(A.y, Bq.y), hh = Math.abs(Bq.y - A.y) + ov, v0 = (Math.min(za, zb) - S.v0) * S.k, vh = Math.max(0.5, Math.abs(za - zb) * S.k);
        ctx.drawImage(S.img, 0, Math.max(0, v0), S.img.width, Math.min(vh, S.img.height - Math.max(0, v0)), Mm.x, y0, S.img.width / S.k * Mm.k, hh);
      } else { const A = homeRScr(R, S.c, S.v0, za), Bq = homeRScr(R, S.c, S.v0, zb), T = homeRScr(R, S.c, S.v0, zm), Bt = homeRScr(R, S.c, S.v1, zm);
        const x0 = Math.min(A.x, Bq.x), ww = Math.abs(Bq.x - A.x) + ov, u0 = (Math.min(za, zb) - S.u0) * S.k, uw = Math.max(0.5, Math.abs(za - zb) * S.k);
        ctx.drawImage(S.img, Math.max(0, u0), 0, Math.min(uw, S.img.width - Math.max(0, u0)), S.img.height, x0, T.y, ww, Bt.y - T.y); }
    }
  } finally { ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
}
function homeRQuad(ctx, R, pts) { homeRRot(ctx); ctx.beginPath(); pts.forEach(([x, y, z], i) => { const p = homeRScr(R, x, y, z); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.closePath(); }
// light probes for a face: average radiance at two points (cached per key and light set)
function homeRFaceL(R, S, key, pts, n, M) { const c = S.fl[key] || (S.fl[key] = pts.map(([x, y, z]) => homeRLight(R, x, y, z, n, M))); return c; }
// box [x0,x1,y0,y1,z0,z1]: visible faces lit by the static set + extra live light sets (o.extra = [[Mextra, intensity], ...])
function homeRBox(ctx, R, S, b, al, key, o = {}) {
  const [x0, x1, y0, y1, z0, z1] = b, Yc = homeRCamY(R), cx = CAM.x, A = Array.isArray(al) ? { f: al, t: al, s: al } : al;
  const xc = (x0 + x1) / 2, zc = (z0 + z1) / 2, k = homeRScr(R, xc, (y0 + y1) / 2, z0).k, lw = (o.lw ?? 1.4) * k * (R.U || 1);
  const sum = (key2, pts, n) => { const Ls = homeRFaceL(R, S, key2, pts, n, S.M); if (!o.extra) return Ls; return Ls.map((L, i) => { const q = [...L]; for (const [Mx, I] of o.extra) { const Lx = homeRFaceL(R, S, key2 + Mx.id, pts, n, Mx)[i]; for (let c = 0; c < 3; c++) q[c] += Lx[c] * I; } return q; }); };
  const face = (pts, col, L, P0, P1) => { homeRQuad(ctx, R, pts); const a = homeRScr(R, ...P0), c = homeRScr(R, ...P1), g2 = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
    g2.addColorStop(0, homeRGB(col, L[0])); g2.addColorStop(1, homeRGB(col, L[1])); ctx.fillStyle = g2; ctx.fill(); if (lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = o.line || HOME_LINE; ctx.stroke(); } };
  if (cx < x0 && o.l !== false) face([[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], A.s, sum(key + 'l', [[x0, y0 + 1, zc], [x0, y1 - 1, zc]], [-1, 0, 0]), [x0, y0, zc], [x0, y1, zc]);
  if (cx > x1 && o.r !== false) face([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], A.s, sum(key + 'r', [[x1, y0 + 1, zc], [x1, y1 - 1, zc]], [1, 0, 0]), [x1, y0, zc], [x1, y1, zc]);
  if (Yc < y0 && o.t !== false) face([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], A.t, sum(key + 't', [[xc, y0, z1 - 1], [xc, y0, z0 + 1]], [0, -1, 0]), [xc, y0, z1], [xc, y0, z0]);
  if (Yc > y1 && o.b !== false) face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], A.s, sum(key + 'b', [[xc, y1, z0 + 1], [xc, y1, z1 - 1]], [0, 1, 0]), [xc, y1, z0], [xc, y1, z1]);
  if (o.f !== false) face([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], A.f, sum(key + 'f', [[xc, y0 + 1, z0], [xc, y1 - 1, z0]], [0, 0, -1]), [xc, y0, z0], [xc, y1, z0]);
  if (o.edge !== false && Yc < y0) { const p = homeRScr(R, x0, y0, z0), q = homeRScr(R, x1, y0, z0), L = sum(key + 't', [[xc, y0, z1 - 1], [xc, y0, z0 + 1]], [0, -1, 0])[1];
    homeRRot(ctx); ctx.strokeStyle = homeRGBA([255, 235, 205], L, 0.55); ctx.lineWidth = 1.3 * k * (R.U || 1); line2(ctx, p.x, p.y + 1.3 * k, q.x, q.y + 1.3 * k); }
}
// soft layer: quarter resolution, blurred there, composited back
function homeRSoft(ctx, blur, mode, fn) {
  const mk = () => { const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; return c; };
  const A = HOME_T.qa ||= mk(), Bc = HOME_T.qb ||= mk(), a = A.getContext('2d'), b = Bc.getContext('2d');
  a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'source-over'; a.filter = 'none'; a.clearRect(0, 0, A.width, A.height);
  HOME_T.base = 0.25; try { fn(a); } finally { HOME_T.base = 1; }
  b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, Bc.width, Bc.height); b.filter = `blur(${Math.max(0.3, blur / 4)}px)`; b.drawImage(A, 0, 0); b.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = mode; ctx.drawImage(Bc, 0, 0, W, H); ctx.restore();
}
function homeRDOF(ctx, bl) {   // blur everything drawn so far (the room behind the figures)
  if (bl < 0.4) return;
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.filter = `blur(${bl}px)`; tg.drawImage(ctx.canvas, 0, 0); tg.filter = 'none';
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(tmpC, 0, 0);
}
function homeRad(x, cx, cy, r, stops, sy = 1) { x.save(); x.translate(cx, cy); x.scale(1, sy); const rg = x.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([o, c]) => rg.addColorStop(o, c)); x.fillStyle = rg; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); }
const HOME_LINE = '#120d12';

// ---------------------------------------------------------------- the bedroom
const HOME = {
  room: { Dc: 900, Ey: 540, FL: 900, CEIL: -296, xL: 0, xR: 1960, zW: 600, zN: -400, U: 2 },
  bed: { x0: 520, x1: 1440, z0: 186, z1: 600, frame: 762, top: 670, head: 463 },
  desk: { x0: 40, x1: 470, z0: 324, z1: 600, top: 555 },
  chair: { x0: 190, x1: 410, z0: 200, z1: 320, seat: 693, back: 470 },
  win: { x0: 640, x1: 1180, y0: -60, y1: 463, gap: 905 },
  door: { x0: 1500, x1: 1900, y0: -20 },
  shoes: { x0: 1380, x1: 1480, z0: 430, z1: 520 },
  S: null,
};
const homePlace = (x, z, y) => homeRPlace(HOME.room, x, z, y);
function homeOcc() {
  const B = HOME.bed, D = HOME.desk, C = HOME.chair, Sh = HOME.shoes;
  return [
    [B.x0, B.x1, B.top, B.frame + 20, B.z0, B.z1],            // mattress + frame
    [B.x0 - 30, B.x0, B.head, 900, B.z0, B.z1],                // headboard
    [B.x1, B.x1 + 26, 715, 900, B.z0, B.z1],                   // footboard
    [D.x0, D.x1, D.top, D.top + 20, D.z0, D.z1], [D.x0, D.x0 + 20, D.top, 900, D.z0, D.z0 + 20], [D.x1 - 20, D.x1, D.top, 900, D.z0, D.z0 + 20], [D.x1 - 200, D.x1, D.top + 20, 900, D.z0 + 10, D.z1],   // desk + drawers
    [C.x0, C.x1, C.seat, C.seat + 16, C.z0, C.z1], [C.x0, C.x1, C.back, C.seat, C.z0, C.z0 + 14],   // chair seat + back (with the hoodie)
    [Sh.x0, Sh.x0 + 44, 856, 900, Sh.z0, Sh.z1], [Sh.x0 + 54, Sh.x1, 860, 900, Sh.z0 + 10, Sh.z1 + 6],   // two sneakers
    [330, 450, 790, 900, 150, 230],                            // backpack
    [100, 300, 800, 900, -60, 120],                            // laundry basket
    [0, 90, -200, 900, -400, 140],                             // wardrobe
  ];
}
// light sets: static night (streetlamp through the curtains), the hall light under the door (live strength), the window glow
const HOME_M = {
  night: { id: 'n', amb: [0.04, 0.045, 0.07],
    pts: [{ x: 905, y: 180, z: 640, c: [0.42, 0.55, 0.9], I: 0.55, r: 320, r0: 30000, occ: true, mask: (dx, dy, dz) => dz < 0 ? 1 : 0 },   // the curtains glow (soft area)
          { x: 905, y: -120, z: 640, c: [0.3, 0.4, 0.7], I: 0.25, r: 320, r0: 60000, occ: false, mask: (dx, dy, dz) => dz < 0 ? 1 : 0 }],
    win: [{ plane: 'z', c: 600, rects: [[895, 918, -40, 470, 1], [640, 1180, -60, -30, 0.35], [640, 1180, 440, 470, 0.5]], D: [0.32, 0.62, -1], col: [0.55, 0.72, 1.05], I: 0.95, soft: 5 }] },
  door: { id: 'd', amb: [0, 0, 0], noAO: true,
    pts: Array.from({ length: 9 }, (_, i) => ({ x: 1520 + i * 45, y: 886, z: 612, c: [1.0, 0.62, 0.3], I: 0.9, r: 190, r0: 1600, occ: true, wrap: 0.35,
      mask: (dx, dy, dz, d) => dz < -0.02 ? Math.max(0, Math.min(1, (-dz) * 1.4)) * (dy < 0.2 ? 1 : 0.5) * Math.exp(-d / 1100) : 0 })) },
};
// ---- albedo painting (surface units) ----
function homePaintFloor(x) {   // u = x, v = z: laminate boards running toward the window wall
  x.fillStyle = '#8a6a4c'; x.fillRect(-100, -800, 2200, 1500);
  const r = rng(11);
  for (let bx = -100; bx < 2100; bx += 64) { let z = -800 - r() * 300;
    while (z < 700) { const L = 260 + r() * 360, tone = 0.82 + r() * 0.3;
      x.fillStyle = `rgb(${138 * tone | 0},${104 * tone | 0},${74 * tone | 0})`; x.fillRect(bx + 1, z + 1, 62, L - 2);
      x.strokeStyle = 'rgba(70,45,28,.18)'; x.lineWidth = 1.2; for (let k = 0; k < 4; k++) { const xx = bx + 8 + r() * 48; x.beginPath(); x.moveTo(xx, z + 6); x.bezierCurveTo(xx + 6, z + L * 0.3, xx - 6, z + L * 0.6, xx + 2, z + L - 6); x.stroke(); }
      x.fillStyle = 'rgba(40,24,14,.7)'; x.fillRect(bx, z, 64, 2.2);
      z += L; }
    x.fillStyle = 'rgba(40,24,14,.55)'; x.fillRect(bx, -800, 2, 1500); }
  // worn path door -> bed -> desk, scuffs, dust along the skirting
  x.save(); x.globalCompositeOperation = 'soft-light'; homeRad(x, 1200, 360, 520, [[0, 'rgba(255,230,190,.35)'], [1, 'rgba(255,230,190,0)']], 0.45); x.restore();
  for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(30,18,10,${0.08 + r() * 0.14})`; x.lineWidth = 1 + r() * 2; const sx = r() * 1900, sz = -380 + r() * 950; x.beginPath(); x.moveTo(sx, sz); x.lineTo(sx + 10 + r() * 30, sz + (r() - 0.5) * 8); x.stroke(); }
  x.fillStyle = 'rgba(200,190,170,.12)'; x.fillRect(0, 560, 1960, 40);
  // small worn rug by the bed (faded red with a border)
  x.save(); x.translate(980, 100); x.fillStyle = '#6a2a2a'; x.beginPath(); x.roundRect(-330, -80, 660, 160, 6); x.fill();
  x.strokeStyle = '#c8a070'; x.lineWidth = 7; x.beginPath(); x.roundRect(-300, -60, 600, 120, 4); x.stroke(); x.strokeStyle = 'rgba(30,10,10,.5)'; x.lineWidth = 3; x.beginPath(); x.roundRect(-280, -45, 560, 90, 3); x.stroke();
  for (let i = 0; i < 26; i++) { x.fillStyle = 'rgba(220,180,130,.25)'; x.beginPath(); x.ellipse(-250 + i * 20, 0, 6, 16, 0, 0, 7); x.fill(); }
  for (let i = -330; i < 330; i += 9) { x.strokeStyle = 'rgba(200,170,130,.5)'; x.lineWidth = 2; line2(x, i, -80, i + 2, -94); line2(x, i, 80, i - 2, 94); }
  x.restore();
  // a lost sock, a paper, a phone cable
  x.fillStyle = '#d8d4cc'; x.beginPath(); x.ellipse(430, -40, 34, 14, 0.4, 0, 7); x.fill(); x.fillStyle = '#efeae0'; x.save(); x.translate(1300, -160); x.rotate(0.3); x.fillRect(-50, -36, 100, 72); x.fillStyle = 'rgba(60,60,90,.4)'; for (let k = 0; k < 6; k++) x.fillRect(-40, -26 + k * 9, 70, 2.5); x.restore();
  x.strokeStyle = '#e8e8e8'; x.lineWidth = 3; x.beginPath(); x.moveTo(480, 590); x.bezierCurveTo(470, 480, 380, 520, 360, 420); x.stroke();
}
function homePaintBackWall(x) {   // u = x, v = y
  x.fillStyle = '#3e6c70'; x.fillRect(-20, -320, 2000, 1240);
  for (let u = -20; u < 1980; u += 46) { x.fillStyle = (u / 46) % 2 ? 'rgba(220,240,230,.08)' : 'rgba(0,30,40,.06)'; x.fillRect(u, -320, 23, 1240); }
  x.fillStyle = 'rgba(230,245,235,.16)'; for (let u = 0; u < 1980; u += 46) for (let v = -300; v < 900; v += 60) { x.save(); x.translate(u + ((v / 60) % 2 ? 23 : 0), v); x.rotate(Math.PI / 4); x.fillRect(-4, -4, 8, 8); x.restore(); }
  const r = rng(21); for (let i = 0; i < 300; i++) { x.fillStyle = r() < 0.5 ? 'rgba(10,20,25,.08)' : 'rgba(255,255,240,.05)'; x.fillRect(r() * 1960, -300 + r() * 1200, 10 + r() * 50, 2 + r() * 4); }
  x.strokeStyle = 'rgba(10,30,30,.4)'; x.lineWidth = 2; line2(x, 478, -296, 478, 880); x.fillStyle = 'rgba(255,255,240,.08)'; x.fillRect(479, 120, 6, 160);   // seam that lifts
  // scuffed band where the bed rubs, damp patch in the corner
  x.fillStyle = 'rgba(20,30,30,.22)'; x.fillRect(520, 610, 920, 40);
  homeRad(x, 1950, -260, 260, [[0, 'rgba(60,70,50,.35)'], [1, 'rgba(60,70,50,0)']], 0.8);
  // skirting
  x.fillStyle = '#d8d4c4'; x.fillRect(-20, 852, 2000, 48); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(-20, 852, 2000, 4); for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(40,30,20,.25)'; x.fillRect(r() * 1960, 860 + r() * 30, 6 + r() * 10, 3); }
  // cork board over the desk: photos, timetable, a medal ribbon
  x.save(); x.translate(80, 150); x.fillStyle = '#a7774a'; x.fillRect(0, 0, 360, 250); x.strokeStyle = '#5a3a20'; x.lineWidth = 10; x.strokeRect(0, 0, 360, 250);
  for (let i = 0; i < 90; i++) { x.fillStyle = 'rgba(80,50,25,.35)'; x.fillRect(r() * 350, r() * 240, 3, 3); }
  const pin = (px, py, c) => { x.fillStyle = c; x.beginPath(); x.arc(px, py, 6, 0, 7); x.fill(); };
  x.save(); x.translate(30, 26); x.rotate(-0.05); x.fillStyle = '#f2efe4'; x.fillRect(0, 0, 150, 110); x.fillStyle = 'rgba(40,40,80,.55)'; for (let a = 0; a < 5; a++) for (let b = 0; b < 6; b++) x.fillRect(6 + a * 28, 14 + b * 15, 24, 3); x.fillStyle = '#c0392b'; x.font = '700 14px sans-serif'; x.fillText('TIMETABLE', 8, 12); x.restore(); pin(104, 28, '#e04040');
  for (const [px, py, a, c] of [[200, 30, 0.08, '#7a9ab8'], [262, 50, -0.1, '#b89a6a'], [210, 140, 0.05, '#6a8a6a']]) { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = '#f4f2ea'; x.fillRect(0, 0, 86, 98); x.fillStyle = c; x.fillRect(6, 6, 74, 66); x.fillStyle = '#20202a'; x.beginPath(); x.arc(30, 44, 12, 0, 7); x.arc(54, 40, 12, 0, 7); x.fill(); x.fillRect(22, 54, 16, 18); x.fillRect(46, 50, 16, 22); x.restore(); pin(px + 42, py + 4, '#40a0e0'); }
  x.fillStyle = '#2a4aa0'; x.beginPath(); x.moveTo(60, 150); x.lineTo(80, 150); x.lineTo(76, 215); x.lineTo(64, 215); x.closePath(); x.fill(); x.fillStyle = '#d0a030'; x.beginPath(); x.arc(70, 222, 14, 0, 7); x.fill(); pin(70, 152, '#e0c040');
  x.restore();
  // boxing poster between the window and the door (fictional names), taped, one corner curled
  x.save(); x.translate(1215, 80); x.rotate(0.015); x.fillStyle = '#e8d6a8'; x.fillRect(0, 0, 230, 320);
  x.fillStyle = '#b8281e'; x.fillRect(0, 0, 230, 70); x.fillStyle = '#f4e6c0'; x.font = '900 30px Impact, sans-serif'; x.textAlign = 'center'; x.fillText('FIGHT', 115, 32); x.font = '700 15px sans-serif'; x.fillText('NIGHT', 115, 58);
  x.fillStyle = '#1a1416'; x.beginPath(); x.arc(70, 140, 34, 0, 7); x.arc(160, 140, 34, 0, 7); x.fill(); x.fillRect(48, 172, 44, 70); x.fillRect(138, 172, 44, 70);
  x.fillStyle = '#c03028'; x.beginPath(); x.ellipse(100, 190, 18, 14, 0.3, 0, 7); x.ellipse(130, 190, 18, 14, -0.3, 0, 7); x.fill();
  x.fillStyle = '#1a1416'; x.font = '900 19px Impact, sans-serif'; x.fillText('KID ROCKET', 115, 270); x.font = '700 12px sans-serif'; x.fillText('vs  THE MILLER', 115, 288); x.fillStyle = '#b8281e'; x.fillText('SAT 8PM · CITY HALL', 115, 308);
  x.fillStyle = 'rgba(255,255,230,.55)'; for (const [a, b] of [[-8, -6], [214, -6], [-8, 306]]) x.fillRect(a, b, 26, 14);
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.moveTo(230, 290); x.lineTo(230, 320); x.lineTo(200, 320); x.closePath(); x.fill(); x.fillStyle = '#cbb88a'; x.beginPath(); x.moveTo(200, 320); x.quadraticCurveTo(214, 300, 230, 290); x.lineTo(214, 318); x.closePath(); x.fill();
  x.restore();
  // light switch and a socket with a charger by the door; blu-tack stains of old posters
  x.fillStyle = '#e8e4d8'; x.fillRect(1448, 380, 34, 50); x.fillStyle = '#c8c4b8'; x.fillRect(1456, 392, 18, 26);
  x.fillStyle = '#e8e4d8'; x.fillRect(1460, 800, 34, 30); x.fillStyle = '#222'; x.fillRect(1466, 808, 22, 16);
  for (const [a, b] of [[560, 160], [620, 300], [560, 300], [1250, 440], [1400, 60]]) { x.fillStyle = 'rgba(150,200,210,.3)'; x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); }
}
function homeWallCut(x) {   // after light: the window and door openings stay painted by their own pieces (curtain, door), nothing to cut
}
function homePaintSide(x, right) {   // u = z, v = y
  x.fillStyle = '#3a6468'; x.fillRect(-420, -320, 1040, 1240);
  for (let u = -420; u < 620; u += 46) { x.fillStyle = (u / 46) % 2 ? 'rgba(220,240,230,.035)' : 'rgba(0,30,40,.03)'; x.fillRect(u, -320, 23, 1240); }
  const r = rng(right ? 33 : 34); for (let i = 0; i < 160; i++) { x.fillStyle = r() < 0.5 ? 'rgba(10,20,25,.08)' : 'rgba(255,255,240,.05)'; x.fillRect(-400 + r() * 1000, -300 + r() * 1200, 10 + r() * 40, 2 + r() * 4); }
  x.fillStyle = '#d8d4c4'; x.fillRect(-420, 852, 1040, 48);
  if (!right) {   // world map and a shelf with comics + a small trophy
    x.save(); x.translate(160, 80); x.fillStyle = '#d8cfa8'; x.fillRect(0, 0, 360, 230); x.fillStyle = '#7aa0b8'; x.fillRect(8, 8, 344, 214); x.fillStyle = '#c8b878';
    for (const [a, b, c, d] of [[30, 40, 80, 60], [60, 110, 50, 80], [150, 30, 70, 70], [170, 100, 60, 90], [240, 40, 90, 60], [280, 140, 40, 40]]) { x.beginPath(); x.ellipse(a + c / 2, b + d / 2, c / 2, d / 2, 0.3, 0, 7); x.fill(); } x.restore();
    x.fillStyle = '#6a4a30'; x.fillRect(150, 370, 360, 16);
    const cols = ['#c04040', '#3a6ab0', '#e0b040', '#4a9a5a', '#e06a30', '#8a5ab0']; for (let i = 0; i < 12; i++) { x.fillStyle = cols[i % 6]; x.fillRect(160 + i * 18, 300 - (i % 3) * 6, 15, 70 + (i % 3) * 6); }
    x.fillStyle = '#d8a830'; x.fillRect(420, 350, 40, 20); x.fillRect(432, 320, 16, 30); x.beginPath(); x.arc(440, 305, 22, 0, Math.PI); x.fill();
  } else {
    x.save(); x.translate(120, 120); x.fillStyle = '#e6dcc0'; x.fillRect(0, 0, 200, 270); x.fillStyle = '#2a3a6a'; x.fillRect(10, 10, 180, 180); x.fillStyle = '#e0c040'; x.font = '900 34px Impact, sans-serif'; x.textAlign = 'center'; x.fillText('ROCK', 100, 240); x.restore();
  }
}
function homePaintCeil(x) {   // u = x, v = z
  x.fillStyle = '#c8ccc4'; x.fillRect(-20, -420, 2000, 1040);
  const r = rng(51); for (let i = 0; i < 120; i++) { x.fillStyle = 'rgba(80,80,70,.06)'; x.beginPath(); x.arc(r() * 1960, -400 + r() * 1000, 20 + r() * 60, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(60,60,50,.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(300, 100); x.lineTo(520, 160); x.lineTo(700, 120); x.stroke();   // crack
  x.fillStyle = '#e4e4dc'; x.beginPath(); x.arc(980, 250, 40, 0, 7); x.fill();   // ceiling rose
}
function homePaintCurtain(x, w, h, seed) {   // thin curtain fabric seen from inside, lit from behind (glow painted in)
  const r = rng(seed); x.fillStyle = '#1a2440'; x.fillRect(0, 0, w, h);
  for (let u = 0; u < w; u += 18 + r() * 10) { const g2 = x.createLinearGradient(u, 0, u + 26, 0); g2.addColorStop(0, 'rgba(0,0,10,.35)'); g2.addColorStop(0.5, 'rgba(160,190,255,.16)'); g2.addColorStop(1, 'rgba(0,0,10,.3)'); x.fillStyle = g2; x.fillRect(u, 0, 26, h); }
  x.fillStyle = 'rgba(200,210,255,.12)'; for (let v = 20; v < h; v += 70) for (let u = 10; u < w; u += 60) { x.beginPath(); x.arc(u + ((v / 70) % 2) * 30, v, 6, 0, 7); x.fill(); }
}
function homeBuild() {
  if (HOME.S) return HOME.S;
  const R = HOME.room; R.occ = homeOcc(); const M = HOME_M.night, Md = HOME_M.door, S = { M, fl: {} };
  const sp = (o) => Object.assign({ k: 0.6 }, o);
  S.floor = homeRBake(R, sp({ kind: 'H', c: 900, n: [0, -1, 0], ao: 'floor', u0: 0, u1: 1960, v0: -720, v1: 600, k: 0.7, res: 7 }), M, homePaintFloor);
  S.back = homeRBake(R, sp({ kind: 'Z', c: 600, n: [0, 0, -1], ao: 'back', u0: 0, u1: 1960, v0: -296, v1: 900, k: 0.8, res: 6 }), M, homePaintBackWall);
  S.left = homeRBake(R, sp({ kind: 'X', c: 0, n: [1, 0, 0], ao: 'left', u0: -400, u1: 600, v0: -296, v1: 900, k: 0.6, res: 9 }), M, x => homePaintSide(x, false));
  S.right = homeRBake(R, sp({ kind: 'X', c: 1960, n: [-1, 0, 0], ao: 'right', u0: -400, u1: 600, v0: -296, v1: 900, k: 0.6, res: 9 }), M, x => homePaintSide(x, true));
  S.ceil = homeRBake(R, sp({ kind: 'H', c: -296, n: [0, 1, 0], ao: 'ceil', u0: 0, u1: 1960, v0: -400, v1: 600, k: 0.4, res: 12 }), M, homePaintCeil);
  // the hall light under the door: the same albedo times the door's light only (added live, flickering)
  S.floorD = homeRBake(R, Object.assign({}, S.floor, { albedo: S.floor.alb, res: 5, after: null }), Md);
  S.backD = homeRBake(R, Object.assign({}, S.back, { albedo: S.back.alb, res: 8, after: null }), Md);
  S.rightD = homeRBake(R, Object.assign({}, S.right, { albedo: S.right.alb, res: 10, after: null }), Md);
  S.curtain = [0, 1].map(i => { const c = document.createElement('canvas'); c.width = 280; c.height = 560; homePaintCurtain(c.getContext('2d'), 280, 560, 70 + i); return c; });
  HOME.S = S; return S;
}

// ---- live pieces ----
function homeDoorI(t, o) {   // strength of the hall light + the TV's blue flicker
  const base = o.door ?? 1, tv = o.tv ?? 1;
  const f = 0.5 + 0.5 * Math.sin(t * 7.3) * Math.sin(t * 2.9 + 1) + 0.25 * Math.sin(t * 23.1);
  const cut = Math.floor(t * 2.2) % 5 === 3 ? 0.55 : 1;   // the TV cuts to a darker scene now and then
  return { warm: base, blue: tv * clamp(0.35 + 0.45 * f, 0, 1) * cut };
}
function homeWindow(ctx, t, R, S, o) {   // window recess, rod, curtains (glowing cold), the gap and the streetlamp's sliver
  const Wn = HOME.win, zW = R.zW, sway = Math.sin(t * 0.7) * 3 + Math.sin(t * 1.9) * 1.2;
  // recess (dark glass seen only through the gap)
  homeRQuad(ctx, R, [[Wn.x0, Wn.y0, zW], [Wn.x1, Wn.y0, zW], [Wn.x1, Wn.y1, zW], [Wn.x0, Wn.y1, zW]]); ctx.fillStyle = '#0a1020'; ctx.fill();
  // sill
  homeRBox(ctx, R, S, [Wn.x0 - 30, Wn.x1 + 30, Wn.y1, Wn.y1 + 18, zW - 36, zW], { f: [190, 186, 176], t: [220, 216, 206], s: [150, 146, 136] }, 'sill', { lw: 1 });
  // two curtains from the rod, closed, a gap of ~20 px at x 905; folds sway a little
  const panel = (xa, xb, img, side) => { const top = homeRScr(R, xa, Wn.y0 - 30, zW - 30), tr = homeRScr(R, xb, Wn.y0 - 30, zW - 30), bl = homeRScr(R, xa + side * sway, Wn.y1 + 30, zW - 34), br = homeRScr(R, xb + side * sway * 0.4, Wn.y1 + 30, zW - 34);
    homeRRot(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(tr.x, tr.y); ctx.lineTo(br.x, br.y); ctx.lineTo(bl.x, bl.y); ctx.closePath(); ctx.clip();
    ctx.drawImage(img, Math.min(top.x, bl.x) - 4, top.y, Math.max(tr.x, br.x) - Math.min(top.x, bl.x) + 8, bl.y - top.y);
    // glow from the streetlamp behind: brighter toward the gap and the top
    const gx = homeRScr(R, Wn.gap, 140, zW).x, g2 = ctx.createRadialGradient(gx, top.y + (bl.y - top.y) * 0.3, 10, gx, top.y + (bl.y - top.y) * 0.3, (bl.y - top.y) * 0.9);
    g2.addColorStop(0, 'rgba(120,150,240,.2)'); g2.addColorStop(1, 'rgba(60,80,140,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g2; ctx.fillRect(top.x - 400, top.y, 1200, bl.y - top.y); ctx.restore();
    ctx.lineWidth = 1.6 * top.k * 2; ctx.strokeStyle = HOME_LINE; ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(tr.x, tr.y); ctx.lineTo(br.x, br.y); ctx.lineTo(bl.x, bl.y); ctx.closePath(); ctx.stroke(); };
  panel(Wn.x0 - 50, Wn.gap - 6, S.curtain[0], -1); panel(Wn.gap + 12, Wn.x1 + 50, S.curtain[1], 1);
  // the gap: a sliver of cold street light
  { const a = homeRScr(R, Wn.gap - 6, Wn.y0 - 20, zW - 31), b = homeRScr(R, Wn.gap + 12, Wn.y1 + 20, zW - 31); homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = grad(ctx, 0, a.y, 0, b.y, [[0, 'rgba(170,200,255,.6)'], [0.5, 'rgba(120,160,255,.35)'], [1, 'rgba(90,120,220,.22)']]); ctx.fillRect(a.x + 2, a.y, Math.max(2, b.x - a.x - 4 + sway * 0.3), b.y - a.y); ctx.restore(); }
  // rod + rings
  { const a = homeRScr(R, Wn.x0 - 80, Wn.y0 - 36, zW - 32), b = homeRScr(R, Wn.x1 + 80, Wn.y0 - 36, zW - 32); homeRRot(ctx); wl(ctx, 7 * a.k * 2, HOME_LINE); line2(ctx, a.x, a.y, b.x, b.y); wl(ctx, 4 * a.k * 2, '#5a5048'); line2(ctx, a.x, a.y, b.x, b.y);
    for (const xx of [Wn.x0 - 80, Wn.x1 + 80]) { const p = homeRScr(R, xx, Wn.y0 - 36, zW - 32); ctx.fillStyle = '#4a4038'; ctx.beginPath(); ctx.arc(p.x, p.y, 7 * p.k * 2, 0, 7); ctx.fill(); } }
}
function homeDoor(ctx, t, R, S, o, I) {   // panelled door, casing, gloves on a hook, a dressing gown, the bright slit + keyhole
  const D = HOME.door, zW = R.zW;
  const L = homeRFaceL(R, S, 'doorF', [[1700, 100, zW - 6], [1700, 860, zW - 6]], [0, 0, -1], S.M), Ld = homeRFaceL(R, S, 'doorFd', [[1700, 100, zW - 6], [1700, 860, zW - 6]], [0, 0, -1], HOME_M.door);
  const lc = (al, i) => homeRGB(al, [L[i][0] + Ld[i][0] * I.warm * 0.6, L[i][1] + Ld[i][1] * I.warm * 0.6, L[i][2] + Ld[i][2] * I.warm * 0.6]);
  // casing
  for (const [a, b, c, d] of [[D.x0 - 34, D.x0, D.y0 - 34, 900], [D.x1, D.x1 + 34, D.y0 - 34, 900], [D.x0 - 34, D.x1 + 34, D.y0 - 34, D.y0]]) homeRBox(ctx, R, S, [a, b, c, d, zW - 8, zW], { f: [200, 196, 184], t: [220, 216, 206], s: [150, 146, 136] }, 'cas' + a + c, { lw: 1 });
  // leaf
  homeRQuad(ctx, R, [[D.x0, D.y0, zW - 4], [D.x1, D.y0, zW - 4], [D.x1, 892, zW - 4], [D.x0, 892, zW - 4]]);
  { const a = homeRScr(R, 1700, D.y0, zW), b = homeRScr(R, 1700, 892, zW); ctx.fillStyle = grad(ctx, 0, a.y, 0, b.y, [[0, lc([196, 186, 168], 0)], [1, lc([196, 186, 168], 1)]]); ctx.fill(); ctx.lineWidth = 2.6 * a.k; ctx.strokeStyle = HOME_LINE; ctx.stroke(); }
  for (const [ya, yb] of [[40, 400], [470, 830]]) { homeRQuad(ctx, R, [[D.x0 + 50, ya, zW - 6], [D.x1 - 50, ya, zW - 6], [D.x1 - 50, yb, zW - 6], [D.x0 + 50, yb, zW - 6]]); ctx.lineWidth = 2 * homeRScr(R, 1700, ya, zW).k; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.stroke();
    const p = homeRScr(R, D.x0 + 52, ya + 2, zW - 6), q = homeRScr(R, D.x1 - 52, ya + 2, zW - 6); ctx.strokeStyle = 'rgba(255,240,210,.08)'; line2(ctx, p.x, p.y, q.x, q.y); }
  // handle + keyhole (the hall light pokes through it)
  { const h = homeRScr(R, D.x0 + 50, 470, zW - 14), k = h.k * 2; homeRRot(ctx); ctx.fillStyle = '#2a2218'; ctx.fillRect(h.x - 9 * k, h.y - 30 * k, 18 * k, 70 * k); ctx.fillStyle = '#b8903a'; ctx.beginPath(); ctx.roundRect(h.x - 3 * k, h.y - 6 * k, 44 * k, 11 * k, 5 * k); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 1.5 * k; ctx.stroke();
    ctx.fillStyle = 'rgba(255,240,200,.85)'; ctx.fillRect(h.x - 2 * k, h.y + 18 * k, 4 * k, 9 * k);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; homeRad(ctx, h.x, h.y + 22 * k, 16 * k, [[0, `rgba(255,190,110,${0.5 * I.warm})`], [1, 'rgba(255,190,110,0)']]); ctx.restore(); }
  // dressing gown on a hook, old boxing gloves hanging by their laces from another hook
  { const p = homeRScr(R, 1800, 150, zW - 10), k = p.k * 2; homeRRot(ctx); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k);
    ctx.fillStyle = lc([90, 40, 50], 0); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-48, 40, -46, 300); ctx.lineTo(42, 300); ctx.quadraticCurveTo(46, 60, 8, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; for (const xx of [-24, 0, 20]) { ctx.beginPath(); ctx.moveTo(xx * 0.3, 20); ctx.quadraticCurveTo(xx, 150, xx * 1.1, 298); ctx.stroke(); }
    ctx.fillStyle = lc([110, 50, 60], 1); ctx.fillRect(-44, 150, 86, 14); ctx.restore(); }
  { const sw = Math.sin(t * 1.3) * 0.03, p = homeRScr(R, 1610, 230, zW - 10), k = p.k * 2; homeRRot(ctx); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k);
    ctx.fillStyle = '#888'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill();
    for (const [dx, len, a] of [[-14, 70, -0.12 + sw], [14, 86, 0.1 + sw]]) { ctx.save(); ctx.rotate(a); ctx.strokeStyle = '#d8d0bc'; ctx.lineWidth = 2; line2(ctx, 0, 0, dx * 0.3, len);
      ctx.translate(dx * 0.3, len); ctx.fillStyle = lc([150, 40, 34], 1); ctx.beginPath(); ctx.ellipse(0, 52, 34, 50, 0, 0, 7); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-20, 50, 13, 22, -0.3, 0, 7); ctx.fillStyle = lc([130, 32, 28], 1); ctx.fill(); ctx.stroke(); ctx.fillStyle = lc([220, 210, 190], 1); ctx.fillRect(-26, 0, 52, 16); ctx.strokeRect(-26, 0, 52, 16);
      ctx.strokeStyle = 'rgba(255,200,170,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(6, 40, 22, -1.4, -0.4); ctx.stroke(); ctx.restore(); }
    ctx.restore(); }
  // the slit under the door: the motif. warm core + blue TV flicker mixed in
  { const a = homeRScr(R, D.x0, 893, zW - 2), b = homeRScr(R, D.x1, 900, zW - 2), w = I.warm, bl = I.blue; homeRRot(ctx);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `rgba(${255 * Math.min(1, w) | 0},${(205 * w + 60 * bl) | 0},${(130 * w + 140 * bl) | 0},1)`; ctx.fillRect(a.x, a.y, b.x - a.x, Math.max(1.5, b.y - a.y));
    const gl = ctx.createLinearGradient(0, a.y - 30 * a.k, 0, b.y + 6 * a.k); gl.addColorStop(0, 'rgba(255,180,100,0)'); gl.addColorStop(0.75, `rgba(255,190,120,${0.35 * w})`); gl.addColorStop(1, `rgba(255,200,140,${0.5 * w})`); ctx.fillStyle = gl; ctx.fillRect(a.x - 20 * a.k, a.y - 30 * a.k, b.x - a.x + 40 * a.k, 36 * a.k);
    ctx.restore(); }
}
function homeBedBG(ctx, t, R, S, o, I) {   // frame, headboard, mattress, sheet, pillow (the quilt is drawn by homeQuilt over the sleeper)
  const B = HOME.bed, ex = [[HOME_M.door, I.warm]];
  homeRBox(ctx, R, S, [B.x0 - 30, B.x0, B.head, 900, B.z0, B.z1], { f: [150, 104, 64], t: [170, 122, 80], s: [120, 80, 48] }, 'hb', { extra: ex });
  homeRBox(ctx, R, S, [B.x0, B.x1, B.frame - 40, B.frame + 20, B.z0, B.z1], { f: [150, 104, 64], t: [170, 122, 80], s: [120, 80, 48] }, 'fr', { extra: ex });
  for (const xx of [B.x0 + 10, B.x1 - 30]) homeRBox(ctx, R, S, [xx, xx + 22, B.frame + 20, 900, B.z0, B.z0 + 22], [120, 80, 48], 'leg' + xx, { extra: ex });
  homeRBox(ctx, R, S, [B.x0, B.x1, B.top, B.frame - 40, B.z0 + 6, B.z1 - 4], { f: [200, 205, 215], t: [214, 218, 226], s: [160, 165, 180] }, 'mat', { extra: ex });
  // creased sheet on top
  { homeRRot(ctx); ctx.strokeStyle = 'rgba(60,70,100,.35)'; for (let i = 0; i < 6; i++) { const a = homeRScr(R, B.x0 + 80 + i * 140, B.top - 1, B.z0 + 30), b = homeRScr(R, B.x0 + 140 + i * 140, B.top - 1, B.z1 - 40); ctx.lineWidth = 1.5 * a.k * 2; line2(ctx, a.x, a.y, b.x, b.y); } }
  // pillow, with a dent
  { const L = homeRFaceL(R, S, 'pil', [[650, 620, 300], [650, 660, 300]], [0, -0.6, -0.8], S.M), Ld = homeRFaceL(R, S, 'pild', [[650, 620, 300], [650, 660, 300]], [0, -0.6, -0.8], HOME_M.door);
    const col = i => homeRGB([215, 220, 232], [0.08 + L[i][0] + Ld[i][0] * I.warm, 0.09 + L[i][1] + Ld[i][1] * I.warm, 0.13 + L[i][2] + Ld[i][2] * I.warm]);
    const c = homeRScr(R, 650, B.top - 34, 390), k = c.k * 2; homeRRot(ctx); ctx.save(); ctx.translate(c.x, c.y); ctx.scale(k, k);
    ctx.beginPath(); ctx.moveTo(-70, 20); ctx.bezierCurveTo(-82, -30, -60, -40, -20, -36); ctx.bezierCurveTo(20, -30, 60, -42, 78, -26); ctx.bezierCurveTo(92, 0, 84, 22, 66, 30); ctx.bezierCurveTo(20, 36, -30, 40, -70, 20); ctx.closePath();
    ctx.fillStyle = grad(ctx, 0, -40, 0, 34, [[0, col(0)], [1, col(1)]]); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.strokeStyle = 'rgba(40,50,80,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, -8); ctx.quadraticCurveTo(4, 6, 30, -6); ctx.stroke(); ctx.restore(); }
  // a hoodie at the foot of the bed
  { const c = homeRScr(R, 1360, B.top - 8, 420), k = c.k * 2; homeRRot(ctx); ctx.save(); ctx.translate(c.x, c.y); ctx.scale(k, k); ctx.fillStyle = '#3a2a52'; ctx.beginPath(); ctx.moveTo(-70, 10); ctx.quadraticCurveTo(-40, -26, 10, -20); ctx.quadraticCurveTo(60, -24, 76, 4); ctx.quadraticCurveTo(20, 22, -70, 10); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
}
function homeDesk(ctx, t, R, S, o, I) {
  const D = HOME.desk, C = HOME.chair, ex = [[HOME_M.door, I.warm]], wood = { f: [120, 84, 56], t: [150, 110, 76], s: [100, 70, 46] };
  for (const xx of [D.x0, D.x1 - 200]) homeRBox(ctx, R, S, [xx, xx + 20, D.top + 20, 900, D.z0, D.z0 + 20], wood, 'dl' + xx, { extra: ex });
  homeRBox(ctx, R, S, [D.x1 - 200, D.x1, D.top + 20, 900, D.z0 + 10, D.z1], wood, 'dd', { extra: ex });
  for (const yy of [610, 700, 790]) { const a = homeRScr(R, D.x1 - 190, yy, D.z0 + 9), b = homeRScr(R, D.x1 - 10, yy + 80, D.z0 + 9); homeRRot(ctx); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1.5 * a.k * 2; ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.fillStyle = '#9a8a6a'; ctx.fillRect((a.x + b.x) / 2 - 10 * a.k, a.y + 12 * a.k, 20 * a.k, 5 * a.k); }
  homeRBox(ctx, R, S, [D.x0, D.x1, D.top, D.top + 20, D.z0, D.z1], wood, 'dt', { extra: ex });
  // things on the desk: book stack, exercise books, pencil mug, lamp (off), alarm clock (red LED), glass of water, eye drops
  const bk = [[60, 230, 0, '#a03030'], [64, 226, 22, '#305a9a'], [58, 232, 40, '#d0a030'], [66, 222, 58, '#3a7a4a'], [62, 220, 74, '#e0e0d0']];
  for (const [a, b, h, c] of bk) { const cc = c.match(/\w\w/g).map(v => parseInt(v, 16)); homeRBox(ctx, R, S, [a, b, D.top - h - 20, D.top - h, D.z0 + 60, D.z0 + 200], { f: cc, t: cc.map(v => v * 1.1), s: cc.map(v => v * 0.7) }, 'bk' + h, { lw: 0.8, extra: ex }); }
  homeRBox(ctx, R, S, [250, 300, D.top - 46, D.top, D.z0 + 100, D.z0 + 150], { f: [60, 90, 130], t: [70, 100, 140], s: [40, 60, 90] }, 'mug', { lw: 0.8, extra: ex });
  { homeRRot(ctx); for (const [dx, c] of [[0, '#e0c040'], [10, '#d04040'], [20, '#4060c0']]) { const a = homeRScr(R, 262 + dx, D.top - 46, D.z0 + 125), b = homeRScr(R, 258 + dx * 1.5, D.top - 90, D.z0 + 125); wl(ctx, 4 * a.k * 2, c); line2(ctx, a.x, a.y, b.x, b.y); } }
  { const a = homeRScr(R, 140, D.top, D.z0 + 240), b = homeRScr(R, 180, D.top - 190, D.z0 + 230), c = homeRScr(R, 250, D.top - 170, D.z0 + 200); homeRRot(ctx); wl(ctx, 7 * a.k * 2, HOME_LINE); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.stroke(); wl(ctx, 4 * a.k * 2, '#4a4a52'); ctx.stroke();
    ctx.fillStyle = '#2a3a3a'; ctx.beginPath(); ctx.moveTo(c.x - 10 * a.k * 2, c.y - 8 * a.k * 2); ctx.lineTo(c.x + 40 * a.k * 2, c.y + 10 * a.k * 2); ctx.lineTo(c.x + 20 * a.k * 2, c.y + 40 * a.k * 2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2 * a.k; ctx.stroke();
    ctx.fillStyle = '#2a2a30'; ctx.beginPath(); ctx.ellipse(a.x, a.y, 34 * a.k * 2, 8 * a.k * 2, 0, 0, 7); ctx.fill(); }
  homeRBox(ctx, R, S, [370, 460, D.top - 50, D.top, D.z0 + 30, D.z0 + 70], { f: [30, 30, 34], t: [50, 50, 56], s: [20, 20, 24] }, 'clk', { lw: 0.8, extra: ex });
  { const a = homeRScr(R, 378, D.top - 44, D.z0 + 29), b = homeRScr(R, 452, D.top - 8, D.z0 + 29); homeRRot(ctx); ctx.fillStyle = '#100404'; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);
    ctx.fillStyle = '#ff2a1a'; ctx.font = `700 ${(b.y - a.y) * 0.8}px monospace`; ctx.textAlign = 'center'; ctx.fillText(Math.floor(t * 2) % 2 ? '2:47' : '2 47', (a.x + b.x) / 2, b.y - (b.y - a.y) * 0.14);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; homeRad(ctx, (a.x + b.x) / 2, (a.y + b.y) / 2, (b.x - a.x) * 1.4, [[0, 'rgba(255,40,20,.35)'], [1, 'rgba(255,40,20,0)']], 0.7); ctx.restore(); }
  { const a = homeRScr(R, 330, D.top - 70, D.z0 + 50), b = homeRScr(R, 352, D.top, D.z0 + 50); homeRRot(ctx); ctx.fillStyle = 'rgba(160,190,220,.35)'; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.strokeStyle = 'rgba(200,220,255,.6)'; ctx.lineWidth = 1.2; ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.fillStyle = 'rgba(120,150,200,.3)'; ctx.fillRect(a.x, a.y + (b.y - a.y) * 0.35, b.x - a.x, (b.y - a.y) * 0.65); }
  homeRBox(ctx, R, S, [300, 318, D.top - 36, D.top, D.z0 + 20, D.z0 + 36], { f: [235, 235, 240], t: [250, 250, 255], s: [190, 190, 200] }, 'drops', { lw: 0.7, extra: ex });
  homeRBox(ctx, R, S, [200, 226, D.top - 40, D.top, D.z0 + 20, D.z0 + 46], { f: [220, 140, 40], t: [240, 240, 240], s: [170, 100, 30] }, 'pills', { lw: 0.7, extra: ex });
  // chair with clothes thrown over it (its back faces us)
  for (const xx of [C.x0 + 4, C.x1 - 18]) homeRBox(ctx, R, S, [xx, xx + 14, C.seat + 16, 900, C.z0, C.z0 + 14], [60, 60, 66], 'cl' + xx, { lw: 1, extra: ex });
  homeRBox(ctx, R, S, [C.x0, C.x1, C.seat, C.seat + 16, C.z0, C.z1], { f: [70, 70, 78], t: [90, 90, 100], s: [50, 50, 56] }, 'cs', { extra: ex });
  homeRBox(ctx, R, S, [C.x0, C.x1, C.back, C.back + 60, C.z0, C.z0 + 12], { f: [70, 70, 78], t: [90, 90, 100], s: [50, 50, 56] }, 'cb', { extra: ex });
  for (const xx of [C.x0 + 4, C.x1 - 18]) homeRBox(ctx, R, S, [xx, xx + 14, C.back + 60, C.seat, C.z0, C.z0 + 12], [60, 60, 66], 'cbl' + xx, { lw: 1, extra: ex });
  { const a = homeRScr(R, C.x0 - 10, C.back - 6, C.z0 - 4), k = a.k; homeRRot(ctx); ctx.save(); ctx.translate(a.x, a.y); ctx.scale(k, k);   // grey school hoodie over the back, jeans on the seat hanging down
    const Lc = homeRFaceL(R, S, 'hood', [[300, 480, 190], [300, 620, 190]], [0, -0.3, -1], S.M), hc = (al, i) => homeRGB(al, [0.05 + Lc[i][0], 0.05 + Lc[i][1], 0.07 + Lc[i][2]]);
    ctx.fillStyle = grad(ctx, 0, 0, 0, 160, [[0, hc([120, 120, 130], 0)], [1, hc([90, 90, 100], 1)]]); ctx.beginPath(); ctx.moveTo(-4, 14); ctx.quadraticCurveTo(10, -14, 60, -10); ctx.quadraticCurveTo(140, -16, 226, -6); ctx.quadraticCurveTo(246, 4, 240, 30);
    ctx.quadraticCurveTo(236, 90, 222, 140); ctx.quadraticCurveTo(160, 156, 110, 146); ctx.quadraticCurveTo(50, 150, 8, 140); ctx.quadraticCurveTo(-8, 80, -4, 14); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2; for (const xx of [50, 110, 180]) { ctx.beginPath(); ctx.moveTo(xx, 0); ctx.quadraticCurveTo(xx + 12, 70, xx - 4, 140); ctx.stroke(); }
    ctx.fillStyle = hc([100, 100, 110], 1); ctx.beginPath(); ctx.moveTo(196, 120); ctx.quadraticCurveTo(222, 200, 214, 300); ctx.lineTo(186, 302); ctx.quadraticCurveTo(190, 210, 168, 140); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.fillStyle = hc([80, 80, 90], 1); ctx.fillRect(184, 288, 32, 18); ctx.strokeRect(184, 288, 32, 18);
    ctx.restore(); }
}
function homeFloorStuff(ctx, t, R, S, o, I) {   // sneakers by the door (dust in timelapse via o.dust01), backpack, laundry basket, wardrobe edge
  const ex = [[HOME_M.door, I.warm]], Sh = HOME.shoes;
  // wardrobe on the left wall (only its front edge shows)
  homeRBox(ctx, R, S, [0, 90, -200, 900, -400, 140], { f: [110, 80, 56], t: [130, 96, 66], s: [96, 68, 46] }, 'ward', { extra: ex });
  // backpack
  { const c = homeRScr(R, 390, 900, 190), k = c.k * 1.15; homeRRot(ctx); ctx.save(); ctx.translate(c.x, c.y); ctx.scale(k, k); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, -2, 70, 12, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a4a6a'; ctx.beginPath(); ctx.moveTo(-56, 0); ctx.quadraticCurveTo(-66, -90, -30, -110); ctx.quadraticCurveTo(10, -122, 46, -104); ctx.quadraticCurveTo(66, -70, 58, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#1e3a56'; ctx.beginPath(); ctx.roundRect(-36, -60, 76, 50, 10); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#c8c8c8'; ctx.lineWidth = 2; line2(ctx, -30, -60, 34, -60);
    const L = homeRFaceL(R, S, 'bpd', [[390, 820, 150]], [0.5, -0.3, -0.8], HOME_M.door)[0]; ctx.strokeStyle = `rgba(255,190,120,${Math.min(0.6, L[0] * I.warm * 0.6)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(50, -100); ctx.quadraticCurveTo(64, -60, 56, -4); ctx.stroke(); ctx.restore(); }
  // sneakers by the door: soles toward us, laces; dust (timelapse)
  for (const [x0, x1, z0, z1, a] of [[Sh.x0, Sh.x0 + 44, Sh.z0, Sh.z1, 0], [Sh.x0 + 54, Sh.x1, Sh.z0 + 10, Sh.z1 + 6, 1]]) {
    homeRBox(ctx, R, S, [x0, x1, 868, 900, z0, z1], { f: [235, 235, 230], t: [240, 240, 236], s: [200, 200, 196] }, 'so' + a, { lw: 1, extra: ex });
    homeRBox(ctx, R, S, [x0 + 3, x1 - 3, 850, 868, z0 + 20, z1], { f: [40, 40, 50], t: [60, 60, 72], s: [30, 30, 38] }, 'up' + a, { lw: 1, extra: ex });
    homeRBox(ctx, R, S, [x0 + 3, x1 - 3, 856, 868, z0, z0 + 22], { f: [40, 40, 50], t: [60, 60, 72], s: [30, 30, 38] }, 'toe' + a, { lw: 1, extra: ex });
    { const p = homeRScr(R, (x0 + x1) / 2, 851, z0 + 50), k = p.k; homeRRot(ctx); ctx.strokeStyle = 'rgba(220,220,220,.8)'; ctx.lineWidth = 1.6 * k; for (let i = 0; i < 3; i++) line2(ctx, p.x - 7 * k, p.y + i * 5 * k, p.x + 7 * k, p.y + i * 5 * k + 2 * k); } }
  if (o.dust01) { const a = homeRScr(R, Sh.x0 - 10, 848, Sh.z0), b = homeRScr(R, Sh.x1 + 10, 870, Sh.z1); homeRRot(ctx); const r = rng(9); ctx.fillStyle = `rgba(170,160,150,${0.5 * o.dust01})`; for (let i = 0; i < 120 * o.dust01; i++) ctx.fillRect(a.x + r() * (b.x - a.x), a.y + r() * (b.y - a.y), 1.5 + r() * 2, 1.2); }
  // laundry basket in the right front corner
  homeRBox(ctx, R, S, [100, 300, 800, 900, -60, 120], { f: [200, 200, 210], t: [210, 210, 220], s: [160, 160, 170] }, 'bask', { extra: ex });
  { const a = homeRScr(R, 100, 800, -60), b = homeRScr(R, 300, 800, -60); homeRRot(ctx); ctx.fillStyle = '#6a3a3a'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2, a.y - 50 * a.k, b.x, b.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2 * a.k; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; for (let i = 1; i < 8; i++) { const p = homeRScr(R, 100 + i * 25, 810, -60), q = homeRScr(R, 100 + i * 25, 890, -60); line2(ctx, p.x, p.y, q.x, q.y); } }
}
function homeCeilLive(ctx, t, R, S, o) {   // pendant (off), a car's headlights sweeping across the ceiling
  { const a = homeRScr(R, 980, -296, 250), b = homeRScr(R, 980, -150, 250), k = a.k * 1.2; homeRRot(ctx); wl(ctx, 2 * k, '#1a1a1a'); line2(ctx, a.x, a.y, b.x, b.y);
    ctx.fillStyle = '#c8c4b4'; ctx.beginPath(); ctx.ellipse(b.x, b.y + 40 * k, 70 * k, 50 * k, 0, 0, 7); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2 * k; ctx.stroke(); ctx.fillStyle = 'rgba(0,0,30,.4)'; ctx.beginPath(); ctx.ellipse(b.x, b.y + 40 * k, 70 * k, 50 * k, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(b.x, b.y + 40 * k, 70 * k * Math.cos(i * 0.3), 50 * k, 0, 0, 7); ctx.stroke(); } }
  if (o.car === false) return;
  const P = 7.5, u = ((t + (o.carPh ?? 1.2)) % P) / 2.2; if (u > 1) return;   // a sweep lasts 2.2 s
  const x = lerp(-300, 2300, u), al = Math.sin(u * Math.PI) * 0.16; homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const pts = [[x - 60, -295, -400], [x + 140, -295, -400], [x + 40, -295, 600], [x - 160, -295, 600]].map(p => homeRScr(R, ...p));
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.filter = 'blur(18px)'; ctx.fillStyle = `rgba(200,215,255,${al})`; ctx.fill(); ctx.filter = 'none';
  const q = [[x * 0.6 + 300, -296, 600], [x * 0.6 + 420, -296, 600], [x * 0.6 + 420, 400, 600], [x * 0.6 + 300, 400, 600]].map(p => homeRScr(R, ...p));   // and down the back wall
  ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.filter = 'blur(24px)'; ctx.fillStyle = `rgba(200,215,255,${al * 0.6})`; ctx.fill(); ctx.filter = 'none'; ctx.restore();
}
function homeDoorLightLive(ctx, t, R, S, o, I) {   // the fan of hall light on the floor (+ walls), and its blue TV flicker
  homeRSurf(ctx, R, S.floorD, { alpha: Math.min(1, I.warm), mode: 'lighter' }); if (I.warm > 1) homeRSurf(ctx, R, S.floorD, { alpha: I.warm - 1, mode: 'lighter' });
  homeRSurf(ctx, R, S.backD, { alpha: Math.min(1, I.warm * 0.8), mode: 'lighter' }); if (CAM.x < R.xR) homeRSurf(ctx, R, S.rightD, { alpha: Math.min(1, I.warm) * 0.55, mode: 'lighter' });
  // blue TV flicker: a cool tint over the brightest part of the fan
  const D = HOME.door, c = homeRScr(R, (D.x0 + D.x1) / 2, 900, R.zW - 20), e = homeRScr(R, (D.x0 + D.x1) / 2, 900, R.zW - 420); homeRRot(ctx);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c.x, c.y); ctx.scale(1, Math.max(0.05, Math.abs(e.y - c.y) / (400 * c.k)));
  const r = 480 * c.k, g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g2.addColorStop(0, `rgba(70,110,255,${0.22 * I.blue})`); g2.addColorStop(1, 'rgba(70,110,255,0)'); ctx.fillStyle = g2; ctx.fillRect(-r, -r, 2 * r, r); ctx.restore();
  homeSlit(ctx, t, R, I);
}
function homeSlit(ctx, t, R, I) {   // the slit itself, sharp and blooming, drawn after the DOF; a glossy reflection on the laminate below it
  const D = HOME.door, a = homeRScr(R, D.x0 + 4, 893, R.zW - 2), b = homeRScr(R, D.x1 - 4, 900, R.zW - 2), w = Math.min(1.3, I.warm), bl = I.blue, k = a.k, hh = Math.max(1.6, b.y - a.y);
  homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const cr = 255, cg = Math.min(255, 200 * w + 50 * bl) | 0, cb = Math.min(255, 120 * w + 150 * bl) | 0;
  // reflection: soft columns under the slit fading toward us
  { const cx = (a.x + b.x) / 2, rx = (b.x - a.x) * 0.55, ry = 150 * k; ctx.save(); ctx.translate(cx, b.y); ctx.scale(1, ry / rx); const rf = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); rf.addColorStop(0, `rgba(${cr},${cg},${cb},${0.3 * w})`); rf.addColorStop(0.4, `rgba(${cr},${cg},${cb},${0.1 * w})`); rf.addColorStop(1, `rgba(${cr},${cg},${cb},0)`); ctx.fillStyle = rf; ctx.fillRect(-rx, 0, 2 * rx, rx); ctx.restore(); }
  // bloom
  for (const [sp, al] of [[60, 0.18], [22, 0.35], [7, 0.6]]) { const gg = ctx.createLinearGradient(0, a.y - sp * k, 0, b.y + sp * k); gg.addColorStop(0, `rgba(${cr},${cg},${cb},0)`); gg.addColorStop(0.5, `rgba(${cr},${cg},${cb},${al * w})`); gg.addColorStop(1, `rgba(${cr},${cg},${cb},0)`); ctx.fillStyle = gg; ctx.fillRect(a.x - sp * k * 0.5, a.y - sp * k, b.x - a.x + sp * k, hh + 2 * sp * k); }
  ctx.fillStyle = `rgba(255,${Math.min(255, 235 * w + 20 * bl) | 0},${Math.min(255, 190 * w + 60 * bl) | 0},1)`; ctx.fillRect(a.x, a.y, b.x - a.x, hh);
  ctx.restore();
}
function homeDust(ctx, t, R, o) {   // dust in the cold sliver from the curtain gap and in the door light
  if ((o.dust ?? 1) <= 0) return; homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(31);
  for (let i = 0; i < 70; i++) { const v = (r() + t * (0.01 + r() * 0.015)) % 1, z = 560 - v * 420, x = 905 + 0.32 * (600 - z) * 0.62 + (r() - 0.5) * 40 + Math.sin(t * 0.5 + i) * 8, y = -40 + v * 860 + Math.sin(t + i) * 6;
    const p = homeRScr(R, x, y, z); ctx.fillStyle = `rgba(170,200,255,${0.25 + r() * 0.35})`; ctx.beginPath(); ctx.arc(p.x, p.y, (0.6 + r() * 1.4) * p.k * 2, 0, 7); ctx.fill(); }
  for (let i = 0; i < 40; i++) { const x = 1520 + r() * 360, z = 590 - r() * 260, y = 900 - (r() * 120 + t * (6 + r() * 6)) % 160;
    const p = homeRScr(R, x, y, z); ctx.fillStyle = `rgba(255,200,140,${(0.15 + r() * 0.3) * Math.min(1, o.door ?? 1)})`; ctx.beginPath(); ctx.arc(p.x, p.y, (0.6 + r() * 1.2) * p.k * 2, 0, 7); ctx.fill(); }
  ctx.restore();
}
// the quilt over the sleeper (or flat on an empty bed): dark blue with faded stars, soft folds, the turned-down edge, lit by the door
function homeQuilt(ctx, t, o = {}) {
  const R = HOME.room, S = homeBuild(), B = HOME.bed, I = homeDoorI(t, o), x0 = o.x0 ?? 600, x1 = o.x1 ?? B.x1 + 6, top = o.top ?? B.top - 30, edge = o.edge ?? 760, hd = o.head ?? 0;
  const zf = B.z0 - 8, zb = B.z1 - 10, L = homeRFaceL(R, S, 'qt', [[1000, top, 300], [1000, B.top + 40, B.z0]], [0, -0.7, -0.7], S.M), Ld = homeRFaceL(R, S, 'qtd', [[1000, top, 300], [1300, B.top + 40, B.z0]], [0.3, -0.5, -0.8], HOME_M.door);
  const col = (al, i) => homeRGB(al, [L[i][0] + Ld[i][0] * I.warm * 1.1, L[i][1] + Ld[i][1] * I.warm * 1.1, L[i][2] + Ld[i][2] * I.warm * 1.1]);
  const breath = Math.sin(t * 2.1) * 3 * (o.breath ?? 1);
  // the body lump: hips/shoulder mound along x; over the head when pulled
  const hx = o.headAt ? o.headAt.x : null, mound = x => { let y = top; y -= 22 * Math.exp(-(((x - (o.hip ?? 1000)) / 160) ** 2)) + (breath) * Math.exp(-(((x - (o.chest ?? 820)) / 120) ** 2));
    y -= 14 * Math.exp(-(((x - (o.knee ?? 1210)) / 90) ** 2)) + (o.toe ?? 0) * Math.exp(-(((x - (o.toeX ?? 1290)) / 45) ** 2)) + (o.shoulder ?? 0) * Math.exp(-(((x - (o.shoulderX ?? 720)) / 90) ** 2)); return y; };
  const eX = lerp(edge, x0, hd);
  const pts = []; for (let x = eX; x <= x1; x += 20) pts.push([x, mound(x)]);
  homeRRot(ctx);
  // top surface (front edge z0 -> back z1)
  ctx.beginPath(); pts.forEach(([x, y], i) => { const p = homeRScr(R, x, y, zf); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
  for (let i = pts.length - 1; i >= 0; i--) { const [x, y] = pts[i], p = homeRScr(R, x, y + 10, zb); ctx.lineTo(p.x, p.y); }
  ctx.closePath(); { const a = homeRScr(R, 1000, top, zb), b = homeRScr(R, 1000, top, zf); ctx.fillStyle = grad(ctx, 0, a.y, 0, b.y, [[0, col([46, 62, 120], 0)], [1, col([60, 80, 150], 0)]]); } ctx.fill(); ctx.lineWidth = 2.4 * homeRScr(R, 1000, top, zf).k * 2; ctx.strokeStyle = HOME_LINE; ctx.stroke();
  // front drop to below the mattress
  ctx.beginPath(); pts.forEach(([x, y], i) => { const p = homeRScr(R, x, y, zf); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
  { const pe = homeRScr(R, x1 + 8, B.top + 50, zf - 4), ps = homeRScr(R, eX - 6, B.top + 52 + 6 * Math.sin(t), zf - 4); ctx.lineTo(pe.x, pe.y); for (let x = x1; x >= eX; x -= 40) { const p = homeRScr(R, x, B.top + 50 + 8 * Math.sin(x * 0.03), zf - 4); ctx.lineTo(p.x, p.y); } ctx.lineTo(ps.x, ps.y); }
  ctx.closePath(); { const a = homeRScr(R, 1000, top, zf), b = homeRScr(R, 1000, B.top + 50, zf); ctx.fillStyle = grad(ctx, 0, a.y, 0, b.y, [[0, col([52, 70, 136], 1)], [1, col([30, 40, 80], 1)]]); } ctx.fill(); ctx.stroke();
  // faded stars + folds
  ctx.save(); ctx.clip(); const r = rng(5); ctx.fillStyle = 'rgba(230,210,140,.22)'; for (let i = 0; i < 30; i++) { const p = homeRScr(R, eX + r() * (x1 - eX), B.top + r() * 50, zf - 4); ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, rr = (k % 2 ? 4 : 9) * p.k * 2; ctx.lineTo(p.x + Math.cos(a) * rr, p.y + Math.sin(a) * rr); } ctx.fill(); }
  ctx.strokeStyle = 'rgba(0,0,20,.4)'; ctx.lineWidth = 3 * homeRScr(R, 1000, top, zf).k; for (let i = 0; i < 9; i++) { const xx = eX + 40 + i * (x1 - eX - 60) / 8, p = homeRScr(R, xx, mound(xx) + 4, zf), q = homeRScr(R, xx + 14, B.top + 48, zf - 4); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(p.x + 10, (p.y + q.y) / 2, q.x, q.y); ctx.stroke(); }
  ctx.restore();
  // the turned-down edge (a white sheet band) at eX: a lighter lip
  { const a = homeRScr(R, eX, mound(eX), zf), b = homeRScr(R, eX + 6, B.top + 52, zf - 4), c = homeRScr(R, eX + 4, mound(eX) + 8, zb); const bb = homeRScr(R, eX + 3, mound(eX) + 26, zf - 2); homeRRot(ctx); wl(ctx, 9 * a.k * 2, HOME_LINE); ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(a.x, a.y); ctx.lineTo(bb.x, bb.y); ctx.stroke(); wl(ctx, 6 * a.k * 2, col([170, 176, 196], 0)); ctx.stroke(); }
  if (hd > 0 && hx != null) {   // the quilt over the head: a rounded lump where the head is
    const c = homeRScr(R, hx, o.headAt.y, 380), k = c.k * 2 * (o.lumpK ?? 0.66), a = homeSm(0.15, 1, hd); ctx.save(); ctx.globalAlpha = a; ctx.translate(c.x, c.y); ctx.scale(k, k);
    ctx.beginPath(); ctx.moveTo(-90, 30); ctx.bezierCurveTo(-96, -40, -40, -70, 10, -62); ctx.bezierCurveTo(60, -56, 96, -20, 110, 30); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, -70, 0, 30, [[0, col([60, 80, 150], 0)], [1, col([40, 54, 104], 1)]]); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,20,.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-50, -30); ctx.quadraticCurveTo(-10, -10, 20, 24); ctx.moveTo(30, -50); ctx.quadraticCurveTo(50, -10, 60, 20); ctx.stroke(); ctx.restore(); }
}

function homeBG(ctx, t, o = {}) {
  if (o.hall) return homeHallBG(ctx, t, o);
  const R = HOME.room, S = homeBuild(), I = homeDoorI(t, o);
  R.Ey = o.horizon ?? 540;
  const Yc = homeRCamY(R);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, W, H);
  if (Yc > R.CEIL) homeRSurf(ctx, R, S.ceil);
  if (Yc < 900) homeRSurf(ctx, R, S.floor, { a0: 330 });
  homeRSurf(ctx, R, S.back);
  if (CAM.x > R.xL) homeRSurf(ctx, R, S.left);
  if (CAM.x < R.xR) homeRSurf(ctx, R, S.right);
  homeCeilLive(ctx, t, R, S, o);
  homeWindow(ctx, t, R, S, o);
  homeDoor(ctx, t, R, S, o, I);
  // depth of field for the far part (walls, ceiling): grows with CAM.z
  const bl = o.dof ?? (0.6 + Math.max(0, CAM.z - 1) * 3.2);
  homeRDOF(ctx, bl * 0.9);
  if (Yc < 900) homeRSurf(ctx, R, S.floor, { a1: 332 });
  homeDoorLightLive(ctx, t, R, S, o, I);
  homeDesk(ctx, t, R, S, o, I);
  homeBedBG(ctx, t, R, S, o, I);
  if (o.bedMade) homeQuilt(ctx, t, Object.assign({ edge: 600, breath: 0, hip: 2000, chest: 2000, knee: 2000 }, o));
  homeFloorStuff(ctx, t, R, S, o, I);
  homeDust(ctx, t, R, o);
  // the air: a very dark cool haze so far things sink
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(6,8,20,.12)'; ctx.fillRect(0, 0, W, H);
}
function homeFG(ctx, t, o = {}) {
  if (o.hall) return homeHallFG(ctx, t, o);
  const R = HOME.room, I = homeDoorI(t, o);
  if (o.fg !== false) {   // out-of-focus near clutter: a stack of comics (left) and a T-shirt over the bed post (right), deep shadow
    const a = homeRScr(R, 260, 900, -360), b = homeRScr(R, 1700, 900, -330);
    homeRSoft(ctx, 16 * a.k, 'source-over', c => { homeRRot(c); const k = a.k * 2;
      c.fillStyle = '#0c0b10'; for (let i = 0; i < 5; i++) { c.fillRect(a.x - 140 * k + i * 4 * k, a.y - (i + 1) * 22 * k, 280 * k, 20 * k); }
      c.fillStyle = 'rgba(120,60,60,.9)'; c.fillRect(a.x - 136 * k, a.y - 110 * k, 270 * k, 18 * k); c.fillStyle = 'rgba(60,80,140,.9)'; c.fillRect(a.x - 130 * k, a.y - 66 * k, 260 * k, 16 * k);
      const kb = b.k * 2; c.fillStyle = '#0d0c12'; c.beginPath(); c.moveTo(b.x - 120 * kb, b.y); c.quadraticCurveTo(b.x - 80 * kb, b.y - 160 * kb, b.x + 20 * kb, b.y - 180 * kb); c.quadraticCurveTo(b.x + 140 * kb, b.y - 140 * kb, b.x + 160 * kb, b.y); c.closePath(); c.fill();
      c.strokeStyle = `rgba(255,170,90,${0.5 * Math.min(1, I.warm)})`; c.lineWidth = 6 * kb; c.beginPath(); c.moveTo(b.x - 40 * kb, b.y - 170 * kb); c.quadraticCurveTo(b.x + 100 * kb, b.y - 150 * kb, b.x + 150 * kb, b.y - 20 * kb); c.stroke(); });
  }
  // near dust, big and soft, cold
  homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(66);
  for (let k = 0; k < 12; k++) { const x = (r() * W * 1.4 + t * (5 + r() * 8) - (CAM.x - 960) * 1.4) % (W * 1.4), y = (r() * H + Math.sin(t * 0.5 + k) * 30 + t * 3) % H, rr = 3 + r() * 6;
    const g2 = ctx.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(170,190,255,${0.08 + 0.08 * Math.sin(t + k) ** 2})`); g2.addColorStop(1, 'rgba(170,190,255,0)'); ctx.fillStyle = g2; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function homeLight(o = {}) {
  if (o.hall) return Object.assign(LIT, { lamp: { x: 760, y: -300 }, rays: 0.3, key: [255, 190, 120], rim: [255, 214, 160], backL: [255, 150, 90], backR: [110, 150, 255], backK: 0.6, falloff: 0.8 });
  // the door slit is the key (low, warm, from the right); the curtain is a cold back light from the left
  Object.assign(LIT, { lamp: { x: 1700, y: 900 }, rays: 0.25, key: [255, 170, 95], rim: [255, 196, 130], backL: [110, 150, 255], backR: [255, 150, 80], backK: 0.75, falloff: 1.2 });
}

// ---------------------------------------------------------------- the hallway outside his door (insert: Nana's plates)
// World (1 m = 460): floor y 900, door wall z 300 (his door x 770..1150, y 0..900, closed, dark gap), left wall x 260, right x 1700,
//  ceiling y -296. The hall lamp hangs at (700, -150, -20); the living-room doorway on the right wall (z -300..20) throws the TV's
//  blue flicker onto the floor. Plates go on the floor at about z 200..260 in front of the door (hallPlace(x, z)).
const HALL = { room: { Dc: 900, Ey: 540, FL: 900, CEIL: -296, xL: 260, xR: 1700, zW: 300, zN: -500, U: 2 }, door: { x0: 770, x1: 1150, y0: 0 }, S: null };
const hallPlace = (x, z, y) => homeRPlace(HALL.room, x, z, y);
const HALL_M = { id: 'h', amb: [0.05, 0.045, 0.05],
  pts: [{ x: 700, y: -150, z: -20, c: [1.0, 0.66, 0.36], I: 2.6, r: 520, r0: 20000, mask: (dx, dy) => 0.25 + 0.75 * homeSm(-0.2, 0.4, dy) },
        { x: 1690, y: 300, z: -150, c: [0.35, 0.5, 1.0], I: 0.3, r: 300, r0: 30000, occ: false }] };
function hallPaintFloor(x) {   // herringbone parquet, worn, a runner rug
  x.fillStyle = '#6a4a30'; x.fillRect(200, -560, 1600, 920); const r = rng(81);
  for (let i = -20; i < 40; i++) for (let j = -40; j < 30; j++) { const cx = 200 + i * 60, cz = -560 + j * 30 + (i % 2) * 15, tone = 0.8 + r() * 0.35; x.save(); x.translate(cx, cz); x.rotate((i + j) % 2 ? 0.785 : -0.785);
    x.fillStyle = `rgb(${130 * tone | 0},${92 * tone | 0},${58 * tone | 0})`; x.fillRect(-40, -10, 80, 20); x.strokeStyle = 'rgba(40,22,10,.6)'; x.lineWidth = 1.5; x.strokeRect(-40, -10, 80, 20); x.restore(); }
  x.fillStyle = '#7a2a24'; x.fillRect(200, -380, 1600, 300); x.strokeStyle = '#c8a060'; x.lineWidth = 10; x.strokeRect(190, -360, 1640, 260); x.fillStyle = 'rgba(30,10,10,.35)'; for (let i = 0; i < 40; i++) x.fillRect(220 + i * 40, -340, 16, 220); x.fillStyle = '#5a3c26'; x.fillRect(200, -760, 1600, 380);
}
function hallPaintWall(x) {   // u = x, v = y: old striped wallpaper, a dado rail, skirting, a framed photo, coat hooks
  x.fillStyle = '#a88f62'; x.fillRect(200, -320, 1600, 1240);
  for (let u = 200; u < 1800; u += 40) { x.fillStyle = (u / 40) % 2 ? 'rgba(90,60,30,.18)' : 'rgba(255,240,200,.08)'; x.fillRect(u, -320, 20, 820); }
  x.fillStyle = '#6a4a2c'; x.fillRect(200, 480, 1600, 420); x.fillStyle = '#4a3220'; x.fillRect(200, 470, 1600, 20); x.fillStyle = '#e0d4b8'; x.fillRect(200, 852, 1600, 48);
  x.save(); x.translate(1260, 120); x.fillStyle = '#3a2a1a'; x.fillRect(0, 0, 200, 150); x.fillStyle = '#c8b890'; x.fillRect(14, 14, 172, 122); x.fillStyle = '#5a6a7a'; x.fillRect(24, 24, 152, 102); x.fillStyle = '#20202a'; x.beginPath(); x.arc(80, 70, 16, 0, 7); x.arc(116, 66, 13, 0, 7); x.fill(); x.restore();
  x.fillStyle = '#c8a050'; for (const u of [380, 450, 520]) { x.beginPath(); x.arc(u, 150, 9, 0, 7); x.fill(); }
  x.fillStyle = '#4a5a6a'; x.beginPath(); x.moveTo(370, 156); x.lineTo(400, 156); x.lineTo(420, 520); x.lineTo(350, 520); x.closePath(); x.fill();
  x.fillStyle = '#7a3a3a'; x.beginPath(); x.moveTo(510, 156); x.lineTo(530, 156); x.lineTo(560, 420); x.lineTo(490, 420); x.closePath(); x.fill();
}
function homeHallBuild() {
  if (HALL.S) return HALL.S;
  const R = HALL.room; R.occ = [[260, 400, 700, 900, 100, 300]]; const S = { M: HALL_M, fl: {} };
  S.floor = homeRBake(R, { kind: 'H', c: 900, n: [0, -1, 0], ao: 'floor', u0: 260, u1: 1700, v0: -720, v1: 300, k: 0.7, res: 8 }, HALL_M, hallPaintFloor);
  S.back = homeRBake(R, { kind: 'Z', c: 300, n: [0, 0, -1], ao: 'back', u0: 260, u1: 1700, v0: -296, v1: 900, k: 0.8, res: 8 }, HALL_M, hallPaintWall);
  S.left = homeRBake(R, { kind: 'X', c: 260, n: [1, 0, 0], ao: 'left', u0: -500, u1: 300, v0: -296, v1: 900, k: 0.6, res: 10 }, HALL_M, x => { x.fillStyle = '#a88f62'; x.fillRect(-520, -320, 840, 1240); x.fillStyle = '#6a4a2c'; x.fillRect(-520, 480, 840, 420); x.fillStyle = '#e0d4b8'; x.fillRect(-520, 852, 840, 48); });
  S.right = homeRBake(R, { kind: 'X', c: 1700, n: [-1, 0, 0], ao: 'right', u0: -500, u1: 300, v0: -296, v1: 900, k: 0.6, res: 10 }, HALL_M, x => { x.fillStyle = '#a88f62'; x.fillRect(-520, -320, 840, 1240); x.fillStyle = '#6a4a2c'; x.fillRect(-520, 480, 840, 420); x.fillStyle = '#e0d4b8'; x.fillRect(-520, 852, 840, 48); x.fillStyle = '#0a0c18'; x.fillRect(-300, 0, 300, 900); });
  S.ceil = homeRBake(R, { kind: 'H', c: -296, n: [0, 1, 0], ao: 'ceil', u0: 260, u1: 1700, v0: -500, v1: 300, k: 0.4, res: 14 }, HALL_M, x => { x.fillStyle = '#d8d0bc'; x.fillRect(200, -560, 1600, 900); });
  HALL.S = S; return S;
}
function homeHallBG(ctx, t, o = {}) {
  const R = HALL.room, S = homeHallBuild(), D = HALL.door, I = homeDoorI(t, o); R.Ey = o.horizon ?? 540; const Yc = homeRCamY(R);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0a0806'; ctx.fillRect(0, 0, W, H);
  if (Yc > R.CEIL) homeRSurf(ctx, R, S.ceil);
  homeRSurf(ctx, R, S.back); if (CAM.x > R.xL) homeRSurf(ctx, R, S.left); if (CAM.x < R.xR) homeRSurf(ctx, R, S.right);
  // his door from the hall side: closed, a dark gap under it (his room is dark), a child's name plate, scuffs at kick height
  const zW = R.zW;
  for (const [a, b, c, d] of [[D.x0 - 34, D.x0, D.y0 - 34, 900], [D.x1, D.x1 + 34, D.y0 - 34, 900], [D.x0 - 34, D.x1 + 34, D.y0 - 34, D.y0]]) homeRBox(ctx, R, S, [a, b, c, d, zW - 8, zW], { f: [210, 200, 180], t: [225, 215, 195], s: [160, 150, 130] }, 'hc' + a + c, { lw: 1 });
  { const L = homeRFaceL(R, S, 'hd', [[960, 100, zW - 5], [960, 860, zW - 5]], [0, 0, -1], HALL_M); homeRQuad(ctx, R, [[D.x0, D.y0, zW - 4], [D.x1, D.y0, zW - 4], [D.x1, 893, zW - 4], [D.x0, 893, zW - 4]]);
    const a = homeRScr(R, 960, D.y0, zW), b = homeRScr(R, 960, 893, zW); ctx.fillStyle = grad(ctx, 0, a.y, 0, b.y, [[0, homeRGB([205, 196, 200], L[0])], [1, homeRGB([205, 196, 200], L[1])]]); ctx.fill(); ctx.lineWidth = 2.6 * a.k; ctx.strokeStyle = HOME_LINE; ctx.stroke();
    for (const [ya, yb] of [[60, 420], [490, 840]]) { homeRQuad(ctx, R, [[D.x0 + 50, ya, zW - 6], [D.x1 - 50, ya, zW - 6], [D.x1 - 50, yb, zW - 6], [D.x0 + 50, yb, zW - 6]]); ctx.lineWidth = 2 * a.k; ctx.strokeStyle = 'rgba(40,20,10,.45)'; ctx.stroke(); }
    const h = homeRScr(R, D.x1 - 50, 470, zW - 14), k = h.k * 2; homeRRot(ctx); ctx.fillStyle = '#2a2218'; ctx.fillRect(h.x - 9 * k, h.y - 30 * k, 18 * k, 70 * k); ctx.fillStyle = '#c8a04a'; ctx.beginPath(); ctx.roundRect(h.x - 41 * k, h.y - 6 * k, 44 * k, 11 * k, 5 * k); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 1.5 * k; ctx.stroke();
    const np = homeRScr(R, 880, 230, zW - 6), q = np.k * 2; ctx.save(); ctx.translate(np.x, np.y); ctx.scale(q, q); ctx.rotate(-0.03); ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.roundRect(0, 0, 160, 60, 8); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3a5aa0'; ctx.font = '700 28px "Marker Felt", "Comic Sans MS", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('KIRITO', 80, 40); ctx.fillStyle = '#e0a030'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a2 = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? 5 : 11; ctx.lineTo(140 + Math.cos(a2) * rr, 16 + Math.sin(a2) * rr); } ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(40,30,20,.35)'; for (let i = 0; i < 6; i++) { const p = homeRScr(R, 840 + i * 50, 820 + (i % 2) * 20, zW - 5); ctx.beginPath(); ctx.ellipse(p.x, p.y, 16 * p.k, 6 * p.k, 0.3, 0, 7); ctx.fill(); }
    const g0 = homeRScr(R, D.x0, 893, zW - 2), g1 = homeRScr(R, D.x1, 900, zW - 2); ctx.fillStyle = '#020204'; ctx.fillRect(g0.x, g0.y, g1.x - g0.x, Math.max(1.5, g1.y - g0.y)); }
  homeRDOF(ctx, o.dof ?? (0.6 + Math.max(0, CAM.z - 1) * 3));
  homeRSurf(ctx, R, S.floor);
  // the TV's blue flicker from the living-room doorway on the right
  { const c = homeRScr(R, 1600, 900, -120), e = homeRScr(R, 1600, 900, -420); homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c.x, c.y); ctx.scale(1, Math.max(0.05, Math.abs(e.y - c.y) / (300 * c.k)));
    const r = 700 * c.k, g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g2.addColorStop(0, `rgba(80,120,255,${0.28 * I.blue})`); g2.addColorStop(1, 'rgba(80,120,255,0)'); ctx.fillStyle = g2; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore(); }
  // a little shoe cabinet on the left with slippers
  homeRBox(ctx, R, S, [260, 400, 700, 900, 100, 300], { f: [120, 84, 56], t: [150, 110, 76], s: [100, 70, 46] }, 'cab');
  // hall lamp (warm shade) hanging into the top of the frame
  { const a = homeRScr(R, 700, -296, -20), b = homeRScr(R, 700, -150, -20), k = a.k * 2; homeRRot(ctx); wl(ctx, 2 * k, '#1a1a1a'); line2(ctx, a.x, a.y, b.x, b.y); ctx.fillStyle = '#e8b070'; ctx.beginPath(); ctx.moveTo(b.x - 20 * k, b.y); ctx.lineTo(b.x + 20 * k, b.y); ctx.lineTo(b.x + 70 * k, b.y + 60 * k); ctx.lineTo(b.x - 70 * k, b.y + 60 * k); ctx.closePath(); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2 * k; ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; homeRad(ctx, b.x, b.y + 60 * k, 260 * k, [[0, 'rgba(255,220,160,.55)'], [1, 'rgba(255,200,140,0)']]); ctx.restore(); }
}
function homeHallFG(ctx, t, o = {}) {
  const R = HALL.room; homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(67);
  for (let k = 0; k < 14; k++) { const x = (r() * W * 1.4 + t * (5 + r() * 8)) % (W * 1.4), y = (r() * H + Math.sin(t * 0.5 + k) * 30 + t * 3) % H, rr = 3 + r() * 6;
    const g2 = ctx.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(255,220,170,${0.1 + 0.08 * Math.sin(t + k) ** 2})`); g2.addColorStop(1, 'rgba(255,220,170,0)'); ctx.fillStyle = g2; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
}
