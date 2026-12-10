// =================== c02 set gym_nana: Nana's small old boxing gym above a laundromat (prefix gymIn) ===================
// Clutter list (how a real old neighbourhood gym above a shop is built):
//  room: one long second-floor room, ~12 m x 5.5 m, 3 m ceiling with exposed wooden joists, a painted steam pipe, cable runs to
//    enamel pendant shades with bare tungsten bulbs; walls: old plaster painted cream, fallen in patches to the brick, cracks,
//    a water stain under the roof, nail holes and clean rectangles where frames used to hang; a dark-green enamel dado with a
//    wooden chair rail and skirting, chipped and scuffed; oak floorboards running toward the windows, varnish worn to bare wood
//    on the paths (door -> ring steps, around the heavy bag, in front of the bench), black rubber scuffs, nail heads, knots,
//    dust along the skirting; interlocking rubber mat tiles in the skipping area.
//  back wall, left to right: door to the stairs (wire-glass panel, push plate, "STAIRS" plaque, light switch, conduit), mop
//    bucket with wringer, skipping ropes on hooks, sash window 1 with a cast-iron radiator, a speed-bag platform on brackets,
//    a wooden bench (towel, duffel bag, shoes under it), old gloves hanging on nails, sash window 2 with radiator and a radio on
//    the sill (telescopic antenna, cord to the outlet), a wall clock, faded fight posters (fictional names, taped, torn), a
//    small dusty framed photo of a young woman boxer, a chalkboard with the schedule, a round timer with LED digits, a water
//    cooler with paper cups.
//  left wall: coat rail with hoodies, fuse box, extinguisher, hand-painted rules sign. right wall: a long shadow-boxing mirror.
//  ring: small, low platform (0.4 m) with a faded patched canvas (duct tape, sewn patches, stains), a maroon skirt, 3 wooden
//    steps on the left side, padded corner posts (faded red / blue / white, taped), 3 ropes wrapped in cloth tape, rope ties;
//    a wooden stool by the front-left corner; a leather heavy bag on a chain over the open floor.
//  outside the windows: the brick building across the street (lit windows, fire escape, a neon "DINER" sign), a skyline behind.
// Light: baked per mood into light maps (inverse-square falloff and cosine from every bulb, the shades cut the light above,
//  ray-traced cast shadows of the ring, posts, ropes, bench, radiators, steps, stool and cooler, low sun shafts through the
//  windows, ambient occlusion in corners and under objects). Live: bag sway + its shadow, bulb flicker, volumetric cones with
//  dust, window shafts with dust, radio dial glow, clock hands, round timer, speed bag, city lights and neon, cooler bubbles, door.
//
// WORLD (page convention: floor FL = 900 at the figure plane z = 0; 1 m ~ 230 px; z = depth into the room, + = away from camera)
//  A point (x, y, z) is drawn at design coords gymInP(x,y,z) with parallax s = 900 / (900 + z). gymInPlace(x, z, onRing) gives
//  {x, y, k, par} to place a figure there: F = { x, y, s: 400 * k, par } (drawFigs uses camSet(F.par)).
//  back wall z = 736 (s 0.55), left wall x = -700, right wall x = 2750, ceiling y = 210, nearest floor drawn z = -520.
//  open floor (sweeping, skipping): x -300..1100 at z 0 (feet y 900). Rubber mat x -260..420, z 90..390.
//  ring: ropes square x 1150..2350, z -150..560; platform (apron) x 1115..2385, z -185..595; canvas y = 810 (RH = 90).
//    a figure in the ring at z 0 stands at y 810 with normal size. Steps: left side x 1010..1115, z 150..290 (treads y 877/854/831).
//  heavy bag: chain from (250, 210, 0), bag y 440..735, r 52 (gymInBag / GYM_IN.bagAt(t, o)). Stool: x 1070, z 0, seat y 762.
//  door: back wall x -690..-460, y 420..900 (hinge left, swings into the room). radio on window-2 sill (930, 700, z 736).
//  bulbs: GYM_IN.bulbs (x, shade-bottom y, z).
// API
//  gymInBG(ctx, t, o)  everything behind the figures (DOF blur grows with CAM.z). gymInFG(ctx, t, o) front ropes + posts,
//  out-of-focus near props and bulb, near dust. gymInLight(o) sets LIT. gymInDoor(ctx, t, open01) (also via o.door).
//  options o: mood 'evening' (default) | 'day' | 'night'; door 0..1; bagHit = time of a punch (bag swings, damped);
//   bagAmp extra sway; bag false = don't draw the bag in BG (draw it yourself with gymInBag after a far figure);
//   ropesFG false = front ropes go to BG; fgProps false; dof = fixed blur px; low true = knee-high camera, horizon at screen
//   y 900 (camera height = CAM.y + 360: use CAM.y ~ 480..520); horizon = custom horizon y; top true = top-down plan view
//   (world X = x, Y = 900 - z; back wall at Y 164, radio at (930, 150), ring corner at (1115, 1085), bag at (250, 900)).
const GYM_IN = {
  Dc: 900, zW: 736, FL: 900, CEIL: 210, RH: 90, xL: -700, xR: 2750, zN: -520, Ey: 540,
  ring: { x0: 1150, x1: 2350, z0: -150, z1: 560, ap: 35, post: 260, ropes: [75, 150, 225] },
  door: { x0: -640, x1: -410, y0: 420, y1: 900 },
  bag: { x: 250, z: 0, top: 440, bot: 735, r: 52 },
  stool: { x: 1070, z: 0, seat: 762 },
  steps: { x0: 1010, x1: 1115, z0: 150, z1: 290 },
  win: [{ x0: -170, x1: 170, y0: 430, y1: 700 }, { x0: 860, x1: 1220, y0: 430, y1: 700 }],
  radio: { x: 930, y: 700 },
  bulbs: [{ x: -430, y: 430, z: 520 }, { x: 300, y: 440, z: 260 }, { x: 860, y: 420, z: 60 }, { x: 1480, y: 330, z: 260 }, { x: 2080, y: 330, z: 260 }, { x: 560, y: 360, z: -330, fg: true }],
  M: {}, mood: null,
};
const GYMIN_MOOD = {
  evening: { amb: [0.16, 0.115, 0.125], bulbs: [1, 1, 1, 1, 1, 1], bulbC: [1.0, 0.7, 0.42], sun: { D: [0.3, 0.42, -1], c: [1.0, 0.56, 0.4], I: 0.5 },
    sky: [[0, '#2a2350'], [0.45, '#8a4a6a'], [0.8, '#f08a5a'], [1, '#ffc27a']], cityLit: 0.8 },
  day: { amb: [0.42, 0.44, 0.5], bulbs: [0, 0, 0, 0, 0, 0], bulbC: [1, 0.7, 0.42], sun: { D: [0.2, 0.75, -1], c: [0.95, 0.98, 1.05], I: 0.95 },
    sky: [[0, '#6f9fd8'], [0.6, '#a9c8ea'], [1, '#dfe9f2']], cityLit: 0.05 },
  night: { amb: [0.05, 0.05, 0.085], bulbs: [0, 0, 1, 0, 0, 0], bulbC: [1, 0.68, 0.4], sun: { D: [-0.25, 0.5, -1], c: [0.45, 0.55, 0.85], I: 0.45 },
    sky: [[0, '#05060f'], [0.7, '#141a33'], [1, '#2a2a44']], cityLit: 1 },
};
const gymS = z => GYM_IN.Dc / (GYM_IN.Dc + z), gymZ = s => GYM_IN.Dc / s - GYM_IN.Dc;
function gymInP(x, y, z) { const s = gymS(z); return { x: 960 + (x - 960) * s, y: GYM_IN.Ey + (y - GYM_IN.Ey) * s, s }; }
function gymInPlace(x, z, onRing) { const p = gymInP(x, onRing ? GYM_IN.FL - GYM_IN.RH : GYM_IN.FL, z); return { x: p.x, y: p.y, k: p.s, par: p.s }; }
function gymInScr(x, y, z) { const s = gymS(z), zf = 1 + (CAM.z - 1) * s, d = gymInP(x, y, z);
  return { x: 960 + (CAM.sx || 0) * s + (d.x - 960 - (CAM.x - 960) * s) * zf, y: 540 + (CAM.sy || 0) * s + (d.y - 540 - (CAM.y - 540) * s) * zf, k: s * zf }; }
function gymInRot(ctx) { const b = GYM_IN.base || 1; ctx.setTransform(b, 0, 0, b, 0, 0); if (CAM.rot) { ctx.translate(960, 540); ctx.rotate(CAM.rot); ctx.translate(-960, -540); } }
// soft layer: draw at quarter resolution, blur there (cheap), composite back upscaled
function gymInSoft(ctx, blur, mode, fn) {
  const mk = () => { const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; return c; };
  const A = GYM_IN.qa ||= mk(), B = GYM_IN.qb ||= mk(), a = A.getContext('2d'), b = B.getContext('2d');
  a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'source-over'; a.filter = 'none'; a.clearRect(0, 0, A.width, A.height);
  GYM_IN.base = 0.25; try { fn(a); } finally { GYM_IN.base = 1; }
  b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, B.width, B.height); b.filter = `blur(${Math.max(0.3, blur / 4)}px)`; b.drawImage(A, 0, 0); b.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = mode; ctx.drawImage(B, 0, 0, W, H); ctx.restore();
}
function gymInAt(ctx, x, y, z) { const p = gymInP(x, y, z); camSet(ctx, p.s); ctx.translate(p.x, p.y); ctx.scale(p.s, p.s); return p.s; }
const gymCamY = () => CAM.y + GYM_IN.Ey - 540;   // camera height in world y
const gymRGB = (a, L, m = 1) => `rgb(${Math.min(255, a[0] * L[0] * m) | 0},${Math.min(255, a[1] * L[1] * m) | 0},${Math.min(255, a[2] * L[2] * m) | 0})`;
const gymRGBA = (a, L, al) => `rgba(${Math.min(255, a[0] * L[0]) | 0},${Math.min(255, a[1] * L[1]) | 0},${Math.min(255, a[2] * L[2]) | 0},${al})`;
const gymSm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- light transport (baked)
function gymInOcc() {   // boxes [x0,x1,y0,y1,z0,z1] (y down) that cast shadows
  const R = GYM_IN.ring, cy = GYM_IN.FL - GYM_IN.RH, B = [[1115, 2385, cy, 900, -185, 595]];
  for (const [x, z] of [[R.x0, R.z0], [R.x1, R.z0], [R.x0, R.z1], [R.x1, R.z1]]) B.push([x - 17, x + 17, cy - R.post, cy, z - 17, z + 17]);
  for (const h of R.ropes) { const y = cy - h; B.push([R.x0, R.x1, y - 6, y + 6, R.z1 - 6, R.z1 + 6], [R.x0, R.x1, y - 6, y + 6, R.z0 - 6, R.z0 + 6], [R.x0 - 6, R.x0 + 6, y - 6, y + 6, R.z0, R.z1], [R.x1 - 6, R.x1 + 6, y - 6, y + 6, R.z0, R.z1]); }
  const S = GYM_IN.steps; [[1010, 877, 1036], [1036, 854, 1062], [1062, 831, 1115]].forEach(([x, y, e]) => B.push([x, e, y, 900, S.z0, S.z1]));
  B.push([440, 820, 798, 814, 650, 720], [452, 470, 814, 900, 655, 672], [790, 808, 814, 900, 655, 672]);   // bench seat + legs
  B.push([-150, 150, 740, 862, 712, 736], [880, 1200, 740, 862, 712, 736]);   // radiators
  B.push([2440, 2560, 600, 900, 650, 736], [-385, -300, 835, 900, 640, 720], [230, 430, 538, 556, 650, 736]);   // cooler, bucket, speed-bag board
  B.push([1036, 1104, 756, 770, -34, 34], [1040, 1046, 770, 900, -30, -24], [1094, 1100, 770, 900, 24, 30]);   // stool
  B.push([-140, 280, 812, 830, 640, 700]);   // duffel on the bench
  return B;
}
function gymInSeg(px, py, pz, qx, qy, qz, B) {   // does segment P->Q hit any box?
  const dx = qx - px, dy = qy - py, dz = qz - pz;
  for (const b of B) { let t0 = 0, t1 = 1;
    if (Math.abs(dx) < 1e-9) { if (px < b[0] || px > b[1]) continue; } else { let a = (b[0] - px) / dx, c = (b[1] - px) / dx; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) continue; }
    if (Math.abs(dy) < 1e-9) { if (py < b[2] || py > b[3]) continue; } else { let a = (b[2] - py) / dy, c = (b[3] - py) / dy; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (pz < b[4] || pz > b[5]) continue; } else { let a = (b[4] - pz) / dz, c = (b[5] - pz) / dz; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) continue; }
    return true; }
  return false;
}
function gymInWinHit(qx, qy) {   // a ray through the back wall at (qx, qy): open glass? (frame and bars block)
  for (const w of GYM_IN.win) { if (qx < w.x0 + 10 || qx > w.x1 - 10 || qy < w.y0 + 10 || qy > w.y1 - 10) continue;
    const wd = w.x1 - w.x0; if (Math.abs(qy - (w.y0 + w.y1) / 2) < 9) return 0;
    for (const f of [1 / 3, 2 / 3]) if (Math.abs(qx - (w.x0 + wd * f)) < 4) return 0.25;
    return 1; }
  return 0;
}
// radiance arriving at P (normal n), optional ao (ambient only)
function gymInLightAt(x, y, z, n, M, ao = 1) {
  const B = GYM_IN.occ, px = x + n[0] * 2.5, py = y + n[1] * 2.5, pz = z + n[2] * 2.5;
  let r = M.amb[0] * ao, g = M.amb[1] * ao, b = M.amb[2] * ao;
  GYM_IN.bulbs.forEach((L, i) => { if (!M.bulbs[i]) return;
    let acc = 0;
    for (const [ox, oz] of [[-16, -10], [16, 10]]) {
      const bx = L.x + ox, by = L.y - 14, bz = L.z + oz, lx = bx - px, ly = by - py, lz = bz - pz, d2 = lx * lx + ly * ly + lz * lz, d = Math.sqrt(d2);
      const cs = (n[0] * lx + n[1] * ly + n[2] * lz) / d; if (cs <= 0) continue;
      const down = -ly / d, mask = gymSm(0.22, 0.55, down) + 0.07 * gymSm(0.55, 0.95, -down); if (mask <= 0) continue;
      if (gymInSeg(px, py, pz, bx, by, bz, B)) continue;
      acc += 0.5 * 230400 * cs / (d2 + 9000) * mask; }
    acc *= M.bulbs[i]; r += acc * M.bulbC[0]; g += acc * M.bulbC[1]; b += acc * M.bulbC[2]; });
  const S = M.sun; if (S && pz < GYM_IN.zW - 1) {
    const D = S.D, dl = Math.hypot(D[0], D[1], D[2]), dx = D[0] / dl, dy = D[1] / dl, dz = D[2] / dl, cs = -(n[0] * dx + n[1] * dy + n[2] * dz);
    if (cs > 0) { const t = (pz - GYM_IN.zW) / dz, qx = px - dx * t, qy = py - dy * t, h = gymInWinHit(qx, qy);
      if (h > 0 && !gymInSeg(px, py, pz, qx, qy, GYM_IN.zW - 1, B)) { const a = h * S.I * cs; r += a * S.c[0]; g += a * S.c[1]; b += a * S.c[2]; } } }
  return [r, g, b];
}
// ambient occlusion by distance to walls, floor, ceiling and the footprints of standing boxes
function gymInAO(x, y, z, kind) {
  let ao = 1; const e = (d, w, a) => { ao *= 1 - a * Math.exp(-Math.max(0, d) / w); };
  if (kind !== 'back') e(GYM_IN.zW - z, 70, 0.55);
  if (kind !== 'left') e(x - GYM_IN.xL, 70, 0.55);
  if (kind !== 'right') e(GYM_IN.xR - x, 70, 0.55);
  if (kind !== 'floor') e(GYM_IN.FL - y, 60, 0.5);
  if (kind !== 'ceil') e(y - GYM_IN.CEIL, 60, 0.45);
  for (const b of GYM_IN.occ) {
    if (kind === 'floor' || kind === 'canvas') { const lvl = kind === 'floor' ? 900 : GYM_IN.FL - GYM_IN.RH; if (Math.abs(b[3] - lvl) > 3) continue;
      const dx = Math.max(b[0] - x, 0, x - b[1]), dz = Math.max(b[4] - z, 0, z - b[5]); e(Math.hypot(dx, dz), 34, 0.6); }
    else if (kind === 'back' && b[5] > GYM_IN.zW - 40) { const dx = Math.max(b[0] - x, 0, x - b[1]), dy = Math.max(b[2] - y, 0, y - b[3]); e(Math.hypot(dx, dy), 28, 0.45); }
  }
  return ao;
}
// a lit surface texture: albedo painted in surface units (u, v), times a light map sampled every res units
// kind 'H' (y = c, u = x, v = z, normal up or down), 'Z' (z = c, u = x, v = y), 'X' (x = c, u = z, v = y)
function gymInBake(sp, M, paint) {
  const w = sp.u1 - sp.u0, h = sp.v1 - sp.v0, k = sp.k;
  const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d');
  x.scale(k, k); x.translate(-sp.u0, -sp.v0); paint(x, sp);
  const a = document.createElement('canvas'); a.width = c.width; a.height = c.height; a.getContext('2d').drawImage(c, 0, 0);
  const nu = Math.ceil(w / sp.res) + 1, nv = Math.ceil(h / sp.res) + 1;
  const L = document.createElement('canvas'); L.width = nu; L.height = nv; const lx = L.getContext('2d'), id = lx.createImageData(nu, nv);
  const Hh = document.createElement('canvas'); Hh.width = nu; Hh.height = nv; const hx = Hh.getContext('2d'), hd = hx.createImageData(nu, nv);
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const u = sp.u0 + i * sp.res, v = sp.v0 + j * sp.res;
    const P = sp.kind === 'H' ? [u, sp.c, v] : sp.kind === 'Z' ? [u, v, sp.c] : [sp.c, v, u];
    const ao = gymInAO(P[0], P[1], P[2], sp.ao), l = gymInLightAt(P[0], P[1], P[2], sp.n, M, ao), o = (j * nu + i) * 4;
    for (let q = 0; q < 3; q++) { id.data[o + q] = Math.min(255, l[q] * 255); hd.data[o + q] = Math.min(255, Math.max(0, l[q] - 1) * 140); }
    id.data[o + 3] = hd.data[o + 3] = 255; }
  lx.putImageData(id, 0, 0); hx.putImageData(hd, 0, 0);
  x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingQuality = 'high';
  const sw = (nu - 1) * sp.res * k, sh = (nv - 1) * sp.res * k, half = 0.5 * c.width / (nu - 1) * 0;
  x.globalCompositeOperation = 'multiply'; x.drawImage(L, 0.5, 0.5, nu - 1, nv - 1, half, half, sw, sh);
  x.globalCompositeOperation = 'lighter'; x.drawImage(Hh, 0.5, 0.5, nu - 1, nv - 1, 0, 0, sw, sh);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(a, 0, 0); x.globalCompositeOperation = 'source-over';
  if (sp.after) { x.scale(k, k); x.translate(-sp.u0, -sp.v0); sp.after(x, sp); }
  return Object.assign({}, sp, { img: c });
}
// textured quad: source rect (su0,sv0)-(su1,sv1) onto screen points A (u0,v0) B (u1,v0) C (u1,v1) D (u0,v1); two affine triangles
function gymInTri(ctx, img, s0, s1, s2, p0, p1, p2, su0, sv0, sw, sh) {
  const den = (s1[0] - s0[0]) * (s2[1] - s0[1]) - (s2[0] - s0[0]) * (s1[1] - s0[1]); if (Math.abs(den) < 1e-9) return;
  const a = ((p1.x - p0.x) * (s2[1] - s0[1]) - (p2.x - p0.x) * (s1[1] - s0[1])) / den, c = ((p2.x - p0.x) * (s1[0] - s0[0]) - (p1.x - p0.x) * (s2[0] - s0[0])) / den;
  const b = ((p1.y - p0.y) * (s2[1] - s0[1]) - (p2.y - p0.y) * (s1[1] - s0[1])) / den, d = ((p2.y - p0.y) * (s1[0] - s0[0]) - (p1.y - p0.y) * (s2[0] - s0[0])) / den;
  const cx = (p0.x + p1.x + p2.x) / 3, cy = (p0.y + p1.y + p2.y) / 3, ex = q => { const dx = q.x - cx, dy = q.y - cy, l = Math.hypot(dx, dy) || 1; return [q.x + dx / l * 0.9, q.y + dy / l * 0.9]; };
  ctx.save(); ctx.beginPath(); for (const q of [p0, p1, p2]) ctx.lineTo(...ex(q)); ctx.closePath(); ctx.clip();
  ctx.transform(a, b, c, d, p0.x - a * s0[0] - c * s0[1], p0.y - b * s0[0] - d * s0[1]); ctx.drawImage(img, su0, sv0, sw, sh, su0, sv0, sw, sh); ctx.restore();
}
function gymInTexQuad(ctx, img, su0, sv0, su1, sv1, A, B, C, D) {
  const sw = Math.max(1, Math.abs(su1 - su0)), sh = Math.max(1, Math.abs(sv1 - sv0)), mn = Math.min(A.y, B.y, C.y, D.y), mx = Math.max(A.y, B.y, C.y, D.y), mnx = Math.min(A.x, B.x, C.x, D.x), mxx = Math.max(A.x, B.x, C.x, D.x);
  if (mn > H + 50 || mx < -50 || mnx > W + 50 || mxx < -50) return;
  const iu0 = Math.max(0, Math.floor(Math.min(su0, su1))), iv0 = Math.max(0, Math.floor(Math.min(sv0, sv1))), iw = Math.min(img.width - iu0, Math.ceil(sw) + 1), ih = Math.min(img.height - iv0, Math.ceil(sh) + 1);
  gymInTri(ctx, img, [su0, sv0], [su1, sv0], [su0, sv1], A, B, D, iu0, iv0, iw, ih);
  gymInTri(ctx, img, [su1, sv0], [su1, sv1], [su0, sv1], B, C, D, iu0, iv0, iw, ih);
}
// draw a baked surface in perspective: thin strips (~1.6 px on screen) along depth, each a plain rectangle slice
function gymInSurf(ctx, S, o = {}) {
  if (S.kind === 'Z') { gymInAt(ctx, S.u0, S.v0, S.c); if (o.alpha != null) ctx.globalAlpha = o.alpha; ctx.drawImage(S.img, 0, 0, S.u1 - S.u0, S.v1 - S.v0); ctx.globalAlpha = 1; return; }
  const a0 = o.a0 ?? -1e9, a1 = o.a1 ?? 1e9, H_ = S.kind === 'H';
  let zA = Math.max(H_ ? S.v0 : S.u0, a0), zB = Math.min(H_ ? S.v1 : S.u1, a1); if (zB <= zA) return;
  gymInRot(ctx);
  // keep only the depth range that lands on screen
  const scr = z => H_ ? gymInScr((S.u0 + S.u1) / 2, S.c, z).y : gymInScr(S.c, (S.v0 + S.v1) / 2, z).x, lim = H_ ? H : W;
  const sF = gymS(zB), sN = gymS(zA), pF = scr(zB), pN = scr(zA), dir = Math.sign(pN - pF) || 1;
  const toS = p => { let a = sF, b = sN; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; ((scr(gymZ(m)) - p) * dir < 0) ? (a = m) : (b = m); } return (a + b) / 2; };   // screen pos is monotonic in s
  let s0 = sF, s1 = sN; const e0 = dir > 0 ? -2 : lim + 2, e1 = dir > 0 ? lim + 2 : -2;
  if ((pF - e0) * dir < 0) s0 = toS(e0); if ((pN - e1) * dir > 0) s1 = toS(e1); if (s1 <= s0) return;
  const span = Math.abs(scr(gymZ(s1)) - scr(gymZ(s0))), n = Math.min(900, Math.max(3, Math.ceil(span / 1.6)));
  for (let i = 0; i < n; i++) {
    const za = gymZ(s0 + (s1 - s0) * i / n), zb = gymZ(s0 + (s1 - s0) * (i + 1) / n), zm = gymZ(s0 + (s1 - s0) * (i + 0.5) / n);
    if (H_) { const A = gymInScr(S.u0, S.c, za), B = gymInScr(S.u0, S.c, zb), Mm = gymInScr(S.u0, S.c, zm);
      const y0 = Math.min(A.y, B.y), hh = Math.abs(B.y - A.y) + 0.7, v0 = (Math.min(za, zb) - S.v0) * S.k, vh = Math.max(0.5, Math.abs(za - zb) * S.k);
      ctx.drawImage(S.img, 0, Math.max(0, v0), S.img.width, Math.min(vh, S.img.height - Math.max(0, v0)), Mm.x, y0, S.img.width / S.k * Mm.k, hh);
    } else { const A = gymInScr(S.c, S.v0, za), B = gymInScr(S.c, S.v0, zb), T = gymInScr(S.c, S.v0, zm), Bt = gymInScr(S.c, S.v1, zm);
      const x0 = Math.min(A.x, B.x), ww = Math.abs(B.x - A.x) + 0.7, u0 = (Math.min(za, zb) - S.u0) * S.k, uw = Math.max(0.5, Math.abs(za - zb) * S.k);
      ctx.drawImage(S.img, Math.max(0, u0), 0, Math.min(uw, S.img.width - Math.max(0, u0)), S.img.height, x0, T.y, ww, Bt.y - T.y); }
  }
}
function gymInTriPair(ctx, img, ua, ub, hgt, A, B, C, D) {   // X walls: u along depth (ua at A/D, ub at B/C), v = 0 at A/B .. hgt at D/C
  const iu0 = Math.max(0, Math.floor(Math.min(ua, ub))), iw = Math.min(img.width - iu0, Math.ceil(Math.abs(ub - ua)) + 2);
  if (Math.max(A.x, B.x) < -50 || Math.min(A.x, B.x) > W + 50) return;
  gymInTri(ctx, img, [ua, 0], [ub, 0], [ua, hgt], A, B, D, iu0, 0, iw, hgt);
  gymInTri(ctx, img, [ub, 0], [ub, hgt], [ua, hgt], B, C, D, iu0, 0, iw, hgt);
}
function gymInQuad(ctx, pts) { gymInRot(ctx); ctx.beginPath(); pts.forEach(([x, y, z], i) => { const p = gymInScr(x, y, z); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.closePath(); }

// ---------------------------------------------------------------- painting helpers (albedo, world units)
const GL = '#1a1214';   // set outline: dark warm, thinner than the figures' ink
function gymBricks(x, x0, y0, x1, y1, seed) {
  const r = rng(seed); x.fillStyle = '#8a8076'; x.fillRect(x0, y0, x1 - x0, y1 - y0);   // mortar
  for (let y = y0, row = 0; y < y1; y += 17, row++) for (let bx = x0 - (row % 2) * 25; bx < x1; bx += 50) {
    const l = 30 + r() * 14; x.fillStyle = `hsl(${8 + r() * 14},${38 + r() * 18}%,${l}%)`; x.fillRect(bx + 1.5, y + 1.5, 47, 14);
    x.fillStyle = `rgba(255,220,190,${0.05 + r() * 0.08})`; x.fillRect(bx + 1.5, y + 1.5, 47, 3);
    x.fillStyle = `rgba(30,10,5,${0.08 + r() * 0.15})`; x.fillRect(bx + 1.5, y + 12, 47, 3.5);
    if (r() < 0.25) { x.fillStyle = 'rgba(40,20,15,.25)'; x.beginPath(); x.arc(bx + 5 + r() * 40, y + 4 + r() * 9, 1 + r() * 3, 0, 7); x.fill(); } }
}
function gymCrack(x, sx, sy, len, ang, r, w = 1.4) {
  let px = sx, py = sy, a = ang; x.strokeStyle = 'rgba(50,32,24,.7)'; x.lineCap = 'round';
  for (let i = 0; i < len; i++) { const nx = px + Math.cos(a) * 9, ny = py + Math.sin(a) * 9; x.lineWidth = w * (1 - i / len) + 0.4; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
    if (r() < 0.12) gymCrack(x, nx, ny, Math.floor(len / 3), a + (r() - 0.5) * 1.6, r, w * 0.6); px = nx; py = ny; a += (r() - 0.5) * 0.7; }
}
function gymPlaster(x, x0, y0, x1, y1, seed, base) {
  const r = rng(seed); x.fillStyle = base; x.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let i = 0; i < 260; i++) { const px = x0 + r() * (x1 - x0), py = y0 + r() * (y1 - y0), rr = 10 + r() * 70; const g = x.createRadialGradient(px, py, 0, px, py, rr);
    g.addColorStop(0, r() < 0.5 ? 'rgba(255,240,215,.10)' : 'rgba(90,65,45,.08)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '60,40,30' : '255,245,225'},${0.05 + r() * 0.1})`; x.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 1 + r() * 2, 1 + r() * 2); }
}
function gymFallen(x, cx, cy, rw, rh, seed) {   // plaster fallen off: brick shows, broken edge with a lit lip
  const r = rng(seed), pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, k = 0.65 + r() * 0.45; pts.push([cx + Math.cos(a) * rw * k, cy + Math.sin(a) * rh * k]); }
  x.save(); x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.clip();
  gymBricks(x, cx - rw * 1.2, cy - rh * 1.2, cx + rw * 1.2, cy + rh * 1.2, seed + 1);
  x.fillStyle = 'rgba(40,25,20,.25)'; x.fillRect(cx - rw * 1.2, cy - rh * 1.2, rw * 2.4, rh * 2.4); x.restore();
  x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath();
  x.lineWidth = 4; x.strokeStyle = 'rgba(40,25,18,.55)'; x.stroke(); x.save(); x.translate(-1.5, -2); x.lineWidth = 2; x.strokeStyle = 'rgba(255,240,215,.45)'; x.stroke(); x.restore();
}
function gymTextBlock(x, lines, cx, y, font, col, lh) { x.textAlign = 'center'; x.fillStyle = col; lines.forEach((s, i) => { x.font = font[i] || font[font.length - 1]; x.fillText(s, cx, y + i * lh); }); }
function gymPoster(x, x0, y0, w, h, seed, top, names, sub, bg, acc) {
  const r = rng(seed); x.save(); x.translate(x0 + w / 2, y0 + h / 2); x.rotate((r() - 0.5) * 0.04); x.translate(-w / 2, -h / 2);
  x.fillStyle = 'rgba(20,10,5,.35)'; x.fillRect(5, 7, w, h);   // contact shadow
  x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, h - 22); x.lineTo(w - 26, h); x.lineTo(0, h); x.closePath();   // torn corner
  x.fillStyle = bg; x.fill(); x.save(); x.clip();
  x.fillStyle = acc; x.fillRect(0, h * 0.18, w, h * 0.34);
  x.fillStyle = 'rgba(20,14,12,.85)'; [[0.3, 0.46], [0.7, 0.46]].forEach(([u, v], i) => { x.beginPath(); x.arc(w * u, h * v - 34, 15, 0, 7); x.fill(); x.fillRect(w * u - 12, h * v - 18, 24, 46);
    x.beginPath(); x.arc(w * u + (i ? -20 : 20), h * v - 18, 10, 0, 7); x.fill(); });
  const fit = (txt, px, wt, fam, maxW) => { let f = px; do { x.font = `${wt} ${f}px ${fam}`; if (x.measureText(txt).width <= maxW) break; f -= 0.5; } while (f > 6); return f; };
  const line = (txt, cy, px, wt, fam, col) => { const f = fit(txt, px, wt, fam, w - 16); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.font = `${wt} ${f}px ${fam}`; x.fillText(txt, w / 2, cy); x.textBaseline = 'alphabetic'; };
  line(top, h * 0.09, 19, 'bold', 'Helvetica', '#2a1a12');
  const n0 = h * 0.58, n1 = h * 0.86, lh = (n1 - n0) / names.length;   // names block between the picture band and the footer
  names.forEach((nm, i) => line(nm, n0 + lh * (i + 0.5), Math.min(i === 1 && names.length === 3 && nm.length < 4 ? 14 : 21, lh * 0.9), i === 1 && nm.length < 4 ? '' : 'bold', i === 1 && nm.length < 4 ? 'Helvetica' : 'Impact, Helvetica', '#1a1210'));
  line(sub, h * 0.93, Math.min(13, h * 0.07), '', 'Helvetica', '#3a2a20');
  const fade = x.createLinearGradient(0, 0, w, h); fade.addColorStop(0, 'rgba(255,245,220,.35)'); fade.addColorStop(1, 'rgba(255,235,200,.15)'); x.fillStyle = fade; x.fillRect(0, 0, w, h);   // sun-bleached
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(120,90,50,${r() * 0.12})`; x.beginPath(); x.arc(r() * w, r() * h, 2 + r() * 10, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(255,250,235,.4)'; x.lineWidth = 1; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(r() * w, 0); x.lineTo(r() * w, h); x.stroke(); }   // fold creases
  x.restore();
  x.fillStyle = 'rgba(225,215,170,.75)'; [[-6, -4, 0.6], [w - 30, -5, -0.5]].forEach(([a, b, rot]) => { x.save(); x.translate(a + 18, b + 6); x.rotate(rot); x.fillRect(-18, -6, 36, 12); x.restore(); });   // tape
  x.restore();
}

// ---------------------------------------------------------------- albedo paints
function gymPaintFloor(x) {
  const r = rng(901); x.fillStyle = '#9a6a42'; x.fillRect(-700, -700, 3450, 1436);
  const BW = 26;
  for (let bx = -700; bx < 2750; bx += BW) {
    let z = -700 - r() * 420;
    while (z < 736) { const L = 260 + r() * 560, za = Math.max(z, -700), z1 = Math.min(736, z + L);
      x.fillStyle = `hsl(${24 + r() * 9},${40 + r() * 16}%,${44 + r() * 13}%)`; x.fillRect(bx, za, BW, z1 - za);
      for (let i = 0; i < 6; i++) { const gx = bx + 2 + r() * (BW - 4); x.beginPath(); x.moveTo(gx, za); x.bezierCurveTo(gx + (r() - 0.5) * 7, za + (z1 - za) * 0.33, gx + (r() - 0.5) * 7, za + (z1 - za) * 0.66, gx + (r() - 0.5) * 4, z1);
        x.lineWidth = 0.6 + r() * 1.5; x.strokeStyle = r() < 0.55 ? `rgba(70,35,15,${0.14 + r() * 0.24})` : `rgba(255,225,180,${0.06 + r() * 0.1})`; x.stroke(); }
      if (r() < 0.2) { const kx = bx + 6 + r() * (BW - 12), kz = za + r() * (z1 - za); for (let j = 3; j > 0; j--) { x.beginPath(); x.ellipse(kx, kz, j * 2.3, j * 5.5, 0, 0, 7); x.strokeStyle = 'rgba(70,30,12,.35)'; x.lineWidth = 1; x.stroke(); } x.beginPath(); x.ellipse(kx, kz, 2, 4.5, 0, 0, 7); x.fillStyle = 'rgba(55,24,10,.65)'; x.fill(); }
      x.fillStyle = 'rgba(30,14,6,.9)'; x.fillRect(bx, z1 - 1.5, BW, 2.5); z = z1; }
    x.fillStyle = 'rgba(22,10,5,.92)'; x.fillRect(bx, -700, 2, 1436); x.fillStyle = 'rgba(255,225,180,.12)'; x.fillRect(bx + 2, -700, 1.5, 1436);
  }
  for (let z = -690; z < 736; z += 92) for (let bx = -700; bx < 2750; bx += BW) { x.fillStyle = 'rgba(25,20,18,.55)'; x.fillRect(bx + 5, z, 2.2, 2.2); x.fillRect(bx + BW - 7, z, 2.2, 2.2); }
  // worn varnish: bare dull wood on the traffic paths
  const wear = (cx, cz, rx, rz, a) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(176,150,120,${a})`); g.addColorStop(0.6, `rgba(170,140,110,${a * 0.5})`); g.addColorStop(1, 'rgba(170,140,110,0)');
    x.save(); x.translate(cx, cz); x.scale(rx, rz); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); };
  for (let i = 0; i <= 20; i++) { const u = i / 20; wear(lerp(-575, 1000, u), lerp(690, 220, u) + Math.sin(u * 5) * 30, 120, 90, 0.32); }
  wear(250, 0, 230, 170, 0.42); wear(1070, 20, 150, 110, 0.3); wear(630, 560, 240, 120, 0.3); wear(1800, -330, 600, 160, 0.2); wear(80, 240, 420, 220, 0.18);
  // scuffs, scratches, rosin, water rings
  for (let i = 0; i < 260; i++) { const cx = r() < 0.5 ? 250 + (r() - 0.5) * 420 : -300 + r() * 1400, cz = -300 + r() * 900; x.beginPath(); x.moveTo(cx, cz); x.quadraticCurveTo(cx + (r() - 0.5) * 30, cz + (r() - 0.5) * 10, cx + (r() - 0.5) * 50, cz + (r() - 0.5) * 16);
    x.lineWidth = 1.2 + r() * 3; x.strokeStyle = `rgba(20,14,14,${0.12 + r() * 0.25})`; x.stroke(); }
  for (let i = 0; i < 1400; i++) { const cx = -700 + r() * 3450, cz = -520 + r() * 1256; x.strokeStyle = `rgba(255,235,200,${0.05 + r() * 0.1})`; x.lineWidth = 0.7; x.beginPath(); x.moveTo(cx, cz); x.lineTo(cx + (r() - 0.5) * 22, cz + (r() - 0.5) * 6); x.stroke(); }
  for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(240,235,225,${0.05 + r() * 0.12})`; x.beginPath(); x.ellipse(990 + r() * 140, 140 + r() * 180, 2 + r() * 9, 1 + r() * 4, 0, 0, 7); x.fill(); }   // rosin by the steps
  for (const [cx, cz] of [[2420, 560], [2470, 610], [700, 610]]) { x.strokeStyle = 'rgba(60,35,20,.3)'; x.lineWidth = 2.5; x.beginPath(); x.ellipse(cx, cz, 22, 18, 0, 0, 7); x.stroke(); }
  // dust and grime along the walls, dust bunnies
  x.fillStyle = grad(x, 0, 736, 0, 640, [[0, 'rgba(70,60,55,.55)'], [1, 'rgba(70,60,55,0)']]); x.fillRect(-700, 640, 3450, 96);
  x.fillStyle = grad(x, -700, 0, -620, 0, [[0, 'rgba(70,60,55,.5)'], [1, 'rgba(70,60,55,0)']]); x.fillRect(-700, -700, 80, 1436);
  for (let i = 0; i < 26; i++) { const cx = r() < 0.7 ? -700 + r() * 3450 : -690 + r() * 40, cz = r() < 0.7 ? 700 + r() * 30 : -400 + r() * 1100; x.fillStyle = 'rgba(150,140,130,.35)'; x.beginPath(); x.ellipse(cx, cz, 5 + r() * 9, 3 + r() * 4, 0, 0, 7); x.fill(); }
  // rubber mat tiles in the skipping area (interlocking edges, granules, worn centre)
  x.save(); x.beginPath(); x.rect(-260, 90, 680, 300); x.clip(); x.fillStyle = '#2a2729'; x.fillRect(-260, 90, 680, 300);
  for (let i = 0; i < 5000; i++) { const c = r(); x.fillStyle = c < 0.06 ? 'rgba(200,60,50,.5)' : c < 0.11 ? 'rgba(60,90,200,.45)' : `rgba(${r() < 0.5 ? '90,88,92' : '15,14,16'},.6)`; x.fillRect(-260 + r() * 680, 90 + r() * 300, 1.6, 1.6); }
  const g = x.createRadialGradient(80, 240, 10, 80, 240, 330); g.addColorStop(0, 'rgba(150,145,140,.35)'); g.addColorStop(1, 'rgba(150,145,140,0)'); x.fillStyle = g; x.fillRect(-260, 90, 680, 300);
  x.strokeStyle = 'rgba(8,8,10,.9)'; x.lineWidth = 2.5; for (const sx of [-30, 200]) { x.beginPath(); for (let z = 90; z <= 390; z += 12) x.lineTo(sx + ((z / 12) % 2 ? 7 : -7), z); x.stroke(); }
  x.beginPath(); for (let px = -260; px <= 420; px += 12) x.lineTo(px, 240 + ((px / 12) % 2 ? 7 : -7)); x.stroke(); x.restore();
  x.strokeStyle = 'rgba(160,150,150,.5)'; x.lineWidth = 3; x.strokeRect(-260, 90, 680, 300);
}
function gymPaintCeil(x) {
  const r = rng(77); gymPlaster(x, -700, -760, 2750, 736, 78, '#b8ab98');
  for (let i = 0; i < 4; i++) { const cx = -300 + r() * 2800, cz = -200 + r() * 800, rr = 90 + r() * 120; x.strokeStyle = 'rgba(120,80,40,.3)'; x.lineWidth = 6; x.beginPath(); x.ellipse(cx, cz, rr, rr * 0.7, r(), 0, 7); x.stroke();
    x.fillStyle = 'rgba(140,100,60,.14)'; x.fill(); }
  for (let jx = -600; jx < 2750; jx += 280) { x.fillStyle = grad(x, jx - 22, 0, jx + 22, 0, [[0, '#3a2818'], [0.4, '#6a4a30'], [1, '#2a1c10']]); x.fillRect(jx - 22, -760, 44, 1500);
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(jx + 22, -760, 14, 1500); }
  x.fillStyle = grad(x, 0, 395, 0, 445, [[0, '#4a4f55'], [0.45, '#9aa2aa'], [1, '#2e3238']]); x.fillRect(-700, 400, 3450, 40);   // steam pipe
  for (let px = -650; px < 2750; px += 380) { x.fillStyle = '#2a2d31'; x.fillRect(px, 396, 14, 48); }
  for (const b of GYM_IN.bulbs) { x.strokeStyle = 'rgba(15,12,12,.8)'; x.lineWidth = 3; x.beginPath(); x.moveTo(b.x, 736); x.bezierCurveTo(b.x + 20, 600, b.x - 10, b.z + 120, b.x, b.z); x.stroke(); x.fillStyle = '#e8e0d0'; x.beginPath(); x.arc(b.x, b.z, 9, 0, 7); x.fill(); }
}
function gymPaintBackWall(x) {
  const r = rng(441), Y1 = 900;
  gymPlaster(x, -700, 200, 2750, 905, 442, '#d6c19a');
  for (const [cx, cy, rw, rh, sd] of [[-90, 300, 120, 60, 1], [700, 350, 90, 70, 2], [1380, 270, 160, 55, 3], [2200, 640, 70, 40, 4], [2600, 300, 110, 80, 5], [-560, 300, 70, 50, 6]]) gymFallen(x, cx, cy, rw, rh, sd);
  for (let i = 0; i < 14; i++) gymCrack(x, -650 + r() * 3350, 220 + r() * 400, 8 + r() * 18, Math.PI / 2 + (r() - 0.5) * 1.5, r);
  const st = x.createRadialGradient(1700, 205, 10, 1700, 205, 170); st.addColorStop(0, 'rgba(120,80,30,.35)'); st.addColorStop(0.7, 'rgba(120,80,30,.12)'); st.addColorStop(1, 'rgba(120,80,30,0)'); x.fillStyle = st; x.fillRect(1500, 200, 400, 200);   // water stain
  // dado: dark green enamel, chair rail, skirting
  x.fillStyle = grad(x, 0, 680, 0, 900, [[0, '#2f4a3e'], [1, '#263b32']]); x.fillRect(-700, 680, 3450, 220);
  for (let i = 0; i < 160; i++) { const px = -700 + r() * 3450, py = 700 + r() * 170; if (r() < 0.4) { x.fillStyle = 'rgba(214,193,154,.8)'; x.beginPath(); x.ellipse(px, py, 2 + r() * 9, 1.5 + r() * 5, r(), 0, 7); x.fill(); }
    else { x.strokeStyle = 'rgba(10,15,12,.35)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 40, py + (r() - 0.5) * 6); x.stroke(); } }
  x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(-700, 690, 3450, 8);
  x.fillStyle = grad(x, 0, 672, 0, 690, [[0, '#7a5434'], [0.4, '#a0744a'], [1, '#4a301c']]); x.fillRect(-700, 672, 3450, 18);
  x.fillStyle = grad(x, 0, 868, 0, 900, [[0, '#5a3a22'], [0.2, '#7a5232'], [1, '#2a1a0e']]); x.fillRect(-700, 868, 3450, 32);
  // conduit and outlets
  x.fillStyle = grad(x, 0, 236, 0, 248, [[0, '#9a9a96'], [1, '#55524e']]); x.fillRect(-700, 236, 3450, 12);
  for (const px of [-380, 1260, 2400]) { x.fillStyle = grad(x, px - 6, 0, px + 6, 0, [[0, '#8a8a86'], [1, '#55524e']]); x.fillRect(px - 6, 242, 12, px === -380 ? 380 : px === 1260 ? 450 : 380);
    x.fillStyle = '#d8d2c4'; x.fillRect(px - 16, px === -380 ? 620 : px === 1260 ? 690 : 620, 32, 46); x.strokeStyle = GL; x.lineWidth = 1.5; x.strokeRect(px - 16, px === -380 ? 620 : px === 1260 ? 690 : 620, 32, 46); }
  // ---- door frame (doorway itself is cut out, the leaf is live)
  const D = GYM_IN.door; x.fillStyle = 'rgba(20,10,5,.45)'; x.fillRect(D.x0 - 26, D.y0 - 22, D.x1 - D.x0 + 60, Y1 - D.y0 + 22);
  x.fillStyle = grad(x, 0, D.y0 - 28, 0, D.y0, [[0, '#e6dcc6'], [1, '#9a8c72']]); x.fillRect(D.x0 - 26, D.y0 - 28, D.x1 - D.x0 + 52, 28);
  for (const [a, b] of [[D.x0 - 26, D.x0], [D.x1, D.x1 + 26]]) { x.fillStyle = grad(x, a, 0, b, 0, [[0, '#cfc4ac'], [0.5, '#efe6d2'], [1, '#9a8c72']]); x.fillRect(a, D.y0 - 28, 26, Y1 - D.y0 + 28); }
  x.fillStyle = '#efe7d2'; x.fillRect(D.x0 + 50, D.y0 - 70, 130, 32); x.strokeStyle = GL; x.lineWidth = 2; x.strokeRect(D.x0 + 50, D.y0 - 70, 130, 32); gymTextBlock(x, ['STAIRS'], D.x0 + 115, D.y0 - 47, ['bold 20px Helvetica'], '#2a2622', 20);
  x.strokeStyle = grad(x, -6, 0, 6, 0, [[0, '#8a6a3a'], [1, '#c09a5a']]); x.lineWidth = 9; x.beginPath(); x.moveTo(-318, 850); x.lineTo(-290, 560); x.stroke();   // mop handle against the wall
  for (const bx of [260, 400]) { x.strokeStyle = '#2a2a2c'; x.lineWidth = 7; x.beginPath(); x.moveTo(bx, 556); x.lineTo(bx, 620); x.lineTo(bx + 30, 556); x.stroke(); }   // speed-bag brackets
  // ---- skipping ropes on hooks
  [[-262, '#c0392b'], [-232, '#2a2a2e'], [-202, '#3a6ab0']].forEach(([hx, col], i) => { x.fillStyle = '#5a5a5a'; x.fillRect(hx - 3, 548, 6, 14);
    x.strokeStyle = col; x.lineWidth = 4; for (const k of [0, 1]) { x.beginPath(); x.moveTo(hx, 560); x.bezierCurveTo(hx - 30 + k * 12, 700 + i * 10, hx + 24 - k * 10, 720 + i * 8, hx + 4, 560); x.stroke(); }
    x.fillStyle = grad(x, hx - 4, 0, hx + 4, 0, [[0, '#2a1a10'], [1, '#7a5a3a']]); x.fillRect(hx - 12, 562, 7, 34); x.fillRect(hx + 6, 562, 7, 34); });
  // ---- windows (cut out later), radiators
  for (const w of GYM_IN.win) {
    x.fillStyle = 'rgba(20,10,5,.4)'; x.fillRect(w.x0 - 26, w.y0 - 26, w.x1 - w.x0 + 58, w.y1 - w.y0 + 50);
    x.fillStyle = grad(x, 0, w.y0 - 24, 0, w.y1 + 30, [[0, '#e8dcc2'], [1, '#b8a888']]); x.fillRect(w.x0 - 22, w.y0 - 24, w.x1 - w.x0 + 44, w.y1 - w.y0 + 34);
  }
  // ---- old gloves hanging on nails
  [[650, '#7a2a24'], [720, '#5a3a22'], [790, '#2a2426']].forEach(([gx, col], i) => { x.fillStyle = '#6a6a6a'; x.fillRect(gx - 2, 512, 4, 8);
    x.strokeStyle = '#d8d0c0'; x.lineWidth = 2; x.beginPath(); x.moveTo(gx, 516); x.lineTo(gx - 14, 556); x.moveTo(gx, 516); x.lineTo(gx + 14, 560); x.stroke();
    for (const [dx, dy] of [[-16, 578], [16, 584]]) { x.fillStyle = 'rgba(15,8,5,.35)'; x.beginPath(); x.ellipse(gx + dx + 5, dy + 6, 20, 26, 0, 0, 7); x.fill();
      x.fillStyle = grad(x, gx + dx - 20, 0, gx + dx + 20, 0, [[0, col], [0.4, '#c8a088'], [1, col]]); x.globalAlpha = 1; x.beginPath(); x.ellipse(gx + dx, dy, 19, 25, 0.1 * (dx > 0 ? 1 : -1), 0, 7); x.fill();
      x.fillStyle = col; x.globalAlpha = 0.65; x.fill(); x.globalAlpha = 1; x.strokeStyle = GL; x.lineWidth = 1.5; x.stroke();
      x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.ellipse(gx + dx - 6, dy - 10, 5, 8, 0.3, 0, 7); x.fill();
      x.fillStyle = 'rgba(230,220,200,.35)'; x.beginPath(); x.ellipse(gx + dx + 4, dy + 6, 6, 4, 0, 0, 7); x.fill(); } });
  // ---- radio on window-2 sill (dial glow is live), cord to the outlet
  x.save(); x.translate(GYM_IN.radio.x, GYM_IN.radio.y);
  x.fillStyle = 'rgba(15,8,5,.5)'; x.beginPath(); x.ellipse(5, 2, 70, 8, 0, 0, 7); x.fill();
  x.strokeStyle = '#c8c8c8'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(40, -60); x.lineTo(110, -190); x.stroke(); x.fillStyle = '#ddd'; x.beginPath(); x.arc(110, -190, 3, 0, 7); x.fill();
  x.fillStyle = grad(x, 0, -66, 0, 0, [[0, '#8a5a32'], [0.15, '#6a4022'], [1, '#3a2210']]); x.beginPath(); x.roundRect(-60, -66, 120, 66, 10); x.fill(); x.strokeStyle = GL; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#c8b48a'; x.beginPath(); x.roundRect(-52, -56, 58, 46, 6); x.fill(); x.strokeStyle = 'rgba(90,70,40,.6)'; x.lineWidth = 1; for (let gx = -50; gx < 6; gx += 4) { x.beginPath(); x.moveTo(gx, -54); x.lineTo(gx, -12); x.stroke(); }
  x.fillStyle = '#1a1410'; x.beginPath(); x.roundRect(12, -56, 40, 18, 3); x.fill();
  for (const kx of [20, 44]) { x.fillStyle = grad(x, kx - 7, 0, kx + 7, 0, [[0, '#d8d0c0'], [1, '#6a6050']]); x.beginPath(); x.arc(kx, -20, 7, 0, 7); x.fill(); x.strokeStyle = GL; x.lineWidth = 1; x.stroke(); }
  x.restore();
  x.strokeStyle = '#151210'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(GYM_IN.radio.x + 58, 705); x.bezierCurveTo(GYM_IN.radio.x + 120, 760, 1200, 700, 1260, 708); x.stroke();
  // ---- wall clock (hands live)
  x.save(); x.translate(1040, 330); x.fillStyle = 'rgba(15,8,5,.4)'; x.beginPath(); x.arc(5, 6, 40, 0, 7); x.fill();
  x.fillStyle = grad(x, -38, -38, 38, 38, [[0, '#4a4a4c'], [1, '#18181a']]); x.beginPath(); x.arc(0, 0, 38, 0, 7); x.fill();
  x.fillStyle = grad(x, 0, -32, 0, 32, [[0, '#f4ecd8'], [1, '#cfc4aa']]); x.beginPath(); x.arc(0, 0, 32, 0, 7); x.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.strokeStyle = '#1a1a1a'; x.lineWidth = i % 3 ? 1.5 : 3; x.beginPath(); x.moveTo(Math.sin(a) * 25, -Math.cos(a) * 25); x.lineTo(Math.sin(a) * 30, -Math.cos(a) * 30); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(-10, -14, 16, 8, -0.6, 0, 7); x.fill(); x.restore();
  // ---- posters, dusty photo, chalkboard, round timer
  gymPoster(x, 1250, 360, 170, 240, 11, 'HARBOR HALL', ['KID VARGO', 'vs', 'IRONSIDE PELL'], 'SAT  8 PM  10 ROUNDS', '#e8d8b0', '#b84a32');
  gymPoster(x, 1460, 330, 180, 260, 12, 'FRIDAY FIGHTS', ['LOTTIE CRANE', 'vs', 'MAE DORSEY'], 'CITY ARMORY  ADM 2', '#e0d6c0', '#3a5a8a');
  gymPoster(x, 1790, 450, 150, 200, 13, 'GOLDEN GLOVES', ['NOVICE', 'OPEN BOUTS'], 'SIGN UP INSIDE', '#efe2c0', '#c89a30');
  x.save(); x.translate(1690, 420); x.rotate(0.02); x.fillStyle = 'rgba(15,8,5,.4)'; x.fillRect(4, 6, 80, 100);
  x.fillStyle = grad(x, 0, 0, 80, 100, [[0, '#4a3020'], [1, '#2a1a10']]); x.fillRect(0, 0, 80, 100); x.fillStyle = '#d8c8a8'; x.fillRect(8, 8, 64, 84);
  x.fillStyle = grad(x, 0, 12, 0, 88, [[0, '#a89070'], [1, '#6a5640']]); x.fillRect(12, 12, 56, 76);
  x.fillStyle = '#2a2018'; x.beginPath(); x.arc(40, 36, 8, 0, 7); x.fill(); x.beginPath(); x.ellipse(47, 38, 3, 7, 0.5, 0, 7); x.fill(); x.fillRect(35, 43, 10, 26);
  x.beginPath(); x.arc(30, 42, 6, 0, 7); x.arc(50, 40, 6, 0, 7); x.fill(); x.fillRect(34, 68, 4, 18); x.fillRect(43, 68, 4, 18);
  x.fillStyle = 'rgba(200,190,175,.38)'; x.fillRect(8, 8, 64, 84); x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.moveTo(8, 8); x.lineTo(40, 8); x.lineTo(8, 50); x.fill();   // dust + glass
  x.strokeStyle = 'rgba(230,230,230,.35)'; x.lineWidth = 0.6; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(80, 0); x.lineTo(80 - 18 + i * 4, 0 + i * 5); x.stroke(); }   // cobweb
  x.restore();
  x.save(); x.translate(1980, 330); x.fillStyle = 'rgba(15,8,5,.45)'; x.fillRect(6, 8, 360, 250);
  x.fillStyle = grad(x, 0, 0, 0, 250, [[0, '#8a6038'], [1, '#4a3018']]); x.fillRect(0, 0, 360, 250); x.fillStyle = '#20302a'; x.fillRect(12, 12, 336, 214);
  for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(220,225,220,${0.03 + Math.random() * 0.05})`; x.beginPath(); x.ellipse(20 + i * 11, 30 + (i * 37) % 180, 30, 12, 0.3, 0, 7); x.fill(); }
  x.textAlign = 'left'; x.fillStyle = 'rgba(235,235,225,.85)'; x.font = '22px "Marker Felt", "Comic Sans MS", cursive';
  ['MON  WED  FRI   6:00', 'KIDS   TUE THU   4:30', 'SAT   SPARRING   10:00', 'DUES DUE 1st !!', '- no gloves no ring -'].forEach((s, i) => x.fillText(s, 26, 50 + i * 38));
  x.fillStyle = '#4a3018'; x.fillRect(0, 226, 360, 14); x.fillStyle = '#f0f0e8'; x.fillRect(60, 220, 26, 6); x.fillStyle = '#5a4a3a'; x.fillRect(250, 216, 50, 10); x.restore();
  x.save(); x.translate(2380, 300); x.fillStyle = 'rgba(15,8,5,.45)'; x.fillRect(6, 8, 150, 80); x.fillStyle = grad(x, 0, 0, 0, 80, [[0, '#3a3a3e'], [1, '#141416']]); x.beginPath(); x.roundRect(0, 0, 150, 80, 8); x.fill(); x.strokeStyle = GL; x.lineWidth = 2; x.stroke();
  x.fillStyle = '#100606'; x.fillRect(12, 12, 100, 56); x.restore();
  // nail holes, clean rectangles where frames used to hang
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(30,20,15,.6)'; x.beginPath(); x.arc(-650 + r() * 3350, 260 + r() * 380, 1.5, 0, 7); x.fill(); }
  for (const [a, b, w, h] of [[2120, 610, 90, 60], [400, 340, 110, 80]]) { x.strokeStyle = 'rgba(255,245,220,.25)'; x.lineWidth = 3; x.strokeRect(a, b, w, h); x.fillStyle = 'rgba(255,245,220,.08)'; x.fillRect(a, b, w, h); }
  // top: a darker band under the ceiling (light falls off up there)
}
function gymWallCut(x) {   // after light: cut windows and the doorway, dirty glass on top
  x.globalCompositeOperation = 'destination-out'; const D = GYM_IN.door; x.fillRect(D.x0, D.y0, D.x1 - D.x0, D.y1 - D.y0);
  for (const w of GYM_IN.win) x.fillRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0);
  x.globalCompositeOperation = 'source-over';
  const r = rng(5);
  for (const w of GYM_IN.win) { const ww = w.x1 - w.x0, ym = (w.y0 + w.y1) / 2;
    const glass = x.createLinearGradient(w.x0, w.y0, w.x1, w.y1); glass.addColorStop(0, 'rgba(255,240,220,.10)'); glass.addColorStop(0.45, 'rgba(255,255,255,.03)'); glass.addColorStop(1, 'rgba(90,70,60,.22)'); x.fillStyle = glass; x.fillRect(w.x0, w.y0, ww, w.y1 - w.y0);
    x.fillStyle = 'rgba(255,250,235,.12)'; x.beginPath(); x.moveTo(w.x0 + ww * 0.15, w.y0); x.lineTo(w.x0 + ww * 0.3, w.y0); x.lineTo(w.x0 + ww * 0.05, w.y1); x.lineTo(w.x0 - ww * 0.1, w.y1); x.closePath(); x.save(); x.clip(); x.fillRect(w.x0, w.y0, ww, w.y1 - w.y0); x.restore();   // reflection streak
    for (let i = 0; i < 4; i++) { const g = x.createRadialGradient(w.x0 + (i % 2) * ww, w.y0 + (i > 1) * (w.y1 - w.y0), 0, w.x0 + (i % 2) * ww, w.y0 + (i > 1) * (w.y1 - w.y0), 70); g.addColorStop(0, 'rgba(70,55,40,.45)'); g.addColorStop(1, 'rgba(70,55,40,0)'); x.fillStyle = g; x.fillRect(w.x0, w.y0, ww, w.y1 - w.y0); }
    // sash frames and bars (painted wood, chipped)
    const bar = (a, b, c, d) => { x.fillStyle = grad(x, a, b, a + (c < d ? c : 0), b + (c < d ? 0 : d), [[0, '#efe6d2'], [1, '#a89a80']]); x.fillRect(a, b, c, d); x.strokeStyle = GL; x.lineWidth = 1.2; x.strokeRect(a, b, c, d); };
    bar(w.x0, w.y0, ww, 12); bar(w.x0, w.y1 - 12, ww, 12); bar(w.x0, w.y0, 12, w.y1 - w.y0); bar(w.x1 - 12, w.y0, 12, w.y1 - w.y0); bar(w.x0, ym - 9, ww, 18);
    for (const f of [1 / 3, 2 / 3]) bar(w.x0 + ww * f - 4, w.y0, 8, w.y1 - w.y0);
    for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(120,95,70,.7)'; x.fillRect(w.x0 + r() * ww, w.y0 + r() * (w.y1 - w.y0), 2 + r() * 4, 1.5 + r() * 3); }
  }
  x.fillStyle = 'rgba(200,200,190,.35)'; x.fillRect(GYM_IN.win[0].x0 + 120, GYM_IN.win[0].y0 + 40, 4, 60); x.fillRect(GYM_IN.win[0].x0 + 100, GYM_IN.win[0].y0 + 60, 44, 4);   // a taped crack
}
function gymPaintLeft(x) {   // u = z, v = y
  const r = rng(61); gymPlaster(x, -760, 200, 736, 905, 62, '#d2bc96'); gymFallen(x, 100, 300, 90, 60, 9);
  for (let i = 0; i < 6; i++) gymCrack(x, -500 + r() * 1200, 230 + r() * 300, 10 + r() * 14, Math.PI / 2 + (r() - 0.5), r);
  x.fillStyle = '#2b453a'; x.fillRect(-760, 680, 1496, 220); x.fillStyle = grad(x, 0, 672, 0, 690, [[0, '#7a5434'], [1, '#4a301c']]); x.fillRect(-760, 672, 1496, 18);
  x.fillStyle = grad(x, 0, 868, 0, 900, [[0, '#6a4528'], [1, '#2a1a0e']]); x.fillRect(-760, 868, 1496, 32);
  x.fillStyle = '#4a3220'; x.fillRect(260, 462, 300, 14);   // coat rail + hoodies
  [[300, '#5a2a3a'], [370, '#2a3a5a'], [450, '#4a4a40'], [510, '#7a5a2a']].forEach(([u, col]) => { x.fillStyle = '#888'; x.fillRect(u - 2, 470, 4, 12);
    x.fillStyle = grad(x, u - 34, 0, u + 34, 0, [[0, col], [0.5, '#a08878'], [1, col]]); x.beginPath(); x.moveTo(u - 14, 482); x.quadraticCurveTo(u - 36, 500, u - 34, 600); x.lineTo(u + 34, 600); x.quadraticCurveTo(u + 36, 500, u + 14, 482); x.closePath(); x.fill();
    x.fillStyle = col; x.globalAlpha = 0.7; x.fill(); x.globalAlpha = 1; x.strokeStyle = GL; x.lineWidth = 1.5; x.stroke(); });
  x.fillStyle = grad(x, 40, 0, 140, 0, [[0, '#7a7a76'], [1, '#4a4a46']]); x.fillRect(40, 400, 100, 140); x.strokeStyle = GL; x.lineWidth = 2; x.strokeRect(40, 400, 100, 140); x.fillStyle = '#ffd040'; x.fillRect(80, 420, 20, 14);   // fuse box
  x.fillStyle = grad(x, 0, 0, 0, 0, [[0, '#000'], [1, '#000']]);
  x.fillStyle = grad(x, -90, 0, -50, 0, [[0, '#8a1a14'], [0.4, '#e04030'], [1, '#6a120e']]); x.beginPath(); x.roundRect(-90, 700, 40, 110, 12); x.fill(); x.strokeStyle = GL; x.lineWidth = 1.5; x.stroke(); x.fillStyle = '#222'; x.fillRect(-80, 686, 20, 16);
  x.fillStyle = '#efe6cc'; x.fillRect(-380, 380, 260, 180); x.strokeStyle = '#3a2a1a'; x.lineWidth = 6; x.strokeRect(-380, 380, 260, 180);
  x.textAlign = 'center'; x.fillStyle = '#7a1a14'; x.font = 'bold 26px Helvetica'; x.fillText('GYM RULES', -250, 420); x.fillStyle = '#2a2420'; x.font = '17px Helvetica';
  ['1. Wipe the bag', '2. No shoes in the ring', '3. Respect the old-timers', '4. Pay Nana on time'].forEach((s, i) => x.fillText(s, -250, 452 + i * 26));
}
function gymPaintRight(x) {
  gymPlaster(x, -760, 200, 736, 905, 63, '#cfb994');
  x.fillStyle = '#2b453a'; x.fillRect(-760, 680, 1496, 220); x.fillStyle = grad(x, 0, 672, 0, 690, [[0, '#7a5434'], [1, '#4a301c']]); x.fillRect(-760, 672, 1496, 18);
  x.fillStyle = grad(x, 0, 868, 0, 900, [[0, '#6a4528'], [1, '#2a1a0e']]); x.fillRect(-760, 868, 1496, 32);
  x.fillStyle = '#3a2a1a'; x.fillRect(90, 420, 480, 420); const m = x.createLinearGradient(100, 430, 560, 830); m.addColorStop(0, '#9aa6b0'); m.addColorStop(0.4, '#d8dee2'); m.addColorStop(0.7, '#7a8690'); m.addColorStop(1, '#5a646c'); x.fillStyle = m; x.fillRect(104, 434, 452, 392);
  x.fillStyle = 'rgba(255,255,255,.25)'; for (const a of [180, 300]) { x.beginPath(); x.moveTo(a, 434); x.lineTo(a + 60, 434); x.lineTo(a - 40, 826); x.lineTo(a - 100, 826); x.closePath(); x.fill(); }
  x.fillStyle = 'rgba(80,70,60,.35)'; x.fillRect(104, 790, 452, 36);
}
function gymPaintCanvas(x) {   // ring top: u = x, v = z
  const r = rng(303), R = GYM_IN.ring; x.fillStyle = '#c9bfa8'; x.fillRect(1115, -185, 1270, 780);
  for (let i = 0; i < 600; i++) { const cx = 1115 + r() * 1270, cz = -185 + r() * 780, rr = 10 + r() * 60; const g = x.createRadialGradient(cx, cz, 0, cx, cz, rr); g.addColorStop(0, r() < 0.5 ? 'rgba(255,248,230,.12)' : 'rgba(110,95,75,.1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx - rr, cz - rr, rr * 2, rr * 2); }
  for (let i = -185; i < 595; i += 4) { x.fillStyle = `rgba(90,80,60,${0.05 + r() * 0.05})`; x.fillRect(1115, i, 1270, 1.2); }
  for (let i = 1115; i < 2385; i += 4) { x.fillStyle = `rgba(255,250,235,${0.04 + r() * 0.04})`; x.fillRect(i, -185, 1.2, 780); }
  x.fillStyle = 'rgba(70,55,40,.18)'; x.fillRect(1115, -185, 1270, 35); x.fillRect(1115, 560, 1270, 35); x.fillRect(1115, -185, 35, 780); x.fillRect(2350, -185, 35, 780);   // apron outside the ropes
  const g = x.createRadialGradient(1750, 200, 40, 1750, 200, 520); g.addColorStop(0, 'rgba(255,250,235,.22)'); g.addColorStop(1, 'rgba(255,250,235,0)'); x.fillStyle = g; x.fillRect(1115, -185, 1270, 780);
  [[1400, 20, 160, 110, '#b8ae94'], [1980, 300, 120, 90, '#c2b69a'], [2150, -60, 140, 70, '#aea48a'], [1600, 380, 90, 120, '#bfb59c']].forEach(([px, pz, w, h, c]) => { x.save(); x.translate(px, pz); x.rotate((r() - 0.5) * 0.1);
    x.fillStyle = c; x.fillRect(0, 0, w, h); x.setLineDash([5, 4]); x.strokeStyle = 'rgba(60,45,30,.6)'; x.lineWidth = 1.5; x.strokeRect(4, 4, w - 8, h - 8); x.setLineDash([]); x.strokeStyle = 'rgba(60,45,30,.35)'; x.strokeRect(0, 0, w, h); x.restore(); });
  [[1300, 300, 0.4, 180], [1850, -100, -0.3, 160], [2200, 450, 0.1, 140], [1700, 120, 1.2, 120], [1700, 120, -0.4, 120]].forEach(([px, pz, a, L]) => { x.save(); x.translate(px, pz); x.rotate(a);
    x.fillStyle = '#8e9092'; x.fillRect(-L / 2, -12, L, 24); x.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 8; i++) x.fillRect(-L / 2 + r() * L, -12, 1.5, 24); x.fillStyle = 'rgba(40,40,40,.3)'; x.fillRect(-L / 2, 9, L, 3); x.restore(); });
  for (let i = 0; i < 40; i++) { const cx = 1200 + r() * 1100, cz = -100 + r() * 620; x.fillStyle = `rgba(${r() < 0.3 ? '120,70,50' : '110,95,70'},${0.08 + r() * 0.14})`; x.beginPath(); x.ellipse(cx, cz, 4 + r() * 30, 3 + r() * 20, r(), 0, 7); x.fill(); }
  for (let i = 0; i < 30; i++) { const cx = 1250 + r() * 1000, cz = -80 + r() * 560; x.save(); x.translate(cx, cz); x.rotate(r() * 7); x.strokeStyle = 'rgba(60,50,40,.18)'; x.lineWidth = 3; x.beginPath(); x.ellipse(0, 0, 24, 10, 0, 0, 7); x.stroke(); x.restore(); }
}
function gymPaintSkirt(x, u0, u1, seed) {   // apron skirt: faded maroon with folds, padded lip on top
  const r = rng(seed), y0 = GYM_IN.FL - GYM_IN.RH; x.fillStyle = '#6a2a30'; x.fillRect(u0, y0, u1 - u0, 92);
  for (let u = u0; u < u1; u += 34 + r() * 14) { x.fillStyle = grad(x, u, 0, u + 30, 0, [[0, 'rgba(30,8,12,.35)'], [0.5, 'rgba(255,200,190,.12)'], [1, 'rgba(30,8,12,.3)']]); x.fillRect(u, y0 + 12, 30, 80); }
  x.fillStyle = grad(x, 0, y0 + 40, 0, 900, [[0, 'rgba(160,140,120,0)'], [1, 'rgba(160,140,120,.35)']]); x.fillRect(u0, y0 + 40, u1 - u0, 52);
  x.fillStyle = grad(x, 0, y0 - 2, 0, y0 + 14, [[0, '#e8dcc4'], [0.5, '#b8aa90'], [1, '#5a4a3a']]); x.fillRect(u0, y0 - 2, u1 - u0, 16);
  for (let i = 0; i < 3; i++) { const px = u0 + r() * (u1 - u0 - 80); x.fillStyle = '#5a2228'; x.fillRect(px, y0 + 30, 60, 40); x.setLineDash([4, 3]); x.strokeStyle = 'rgba(230,200,180,.5)'; x.lineWidth = 1.2; x.strokeRect(px + 3, y0 + 33, 54, 34); x.setLineDash([]); }
}
function gymPaintCorr(x) {   // the stairwell behind the door (world coords at its depth)
  x.fillStyle = grad(x, 0, 250, 0, 900, [[0, '#8a9a90'], [1, '#4a5650']]); x.fillRect(-1200, 200, 1000, 720);
  x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(-900, 330, 200, 14); const g = x.createRadialGradient(-800, 340, 10, -800, 340, 400); g.addColorStop(0, 'rgba(230,245,255,.45)'); g.addColorStop(1, 'rgba(230,245,255,0)'); x.fillStyle = g; x.fillRect(-1200, 200, 1000, 700);
  x.fillStyle = '#3a3a36'; x.fillRect(-1200, 860, 1000, 60);
  for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#4a4a44' : '#5a5a52'; x.fillRect(-1200 + i * 60, 860 + i * 10, 60, 60); }
  x.strokeStyle = '#2a2a2a'; x.lineWidth = 8; x.beginPath(); x.moveTo(-1150, 720); x.lineTo(-700, 640); x.stroke(); for (let i = 0; i < 6; i++) { x.lineWidth = 4; x.beginPath(); x.moveTo(-1110 + i * 80, 713 - i * 14); x.lineTo(-1110 + i * 80, 880); x.stroke(); }
}
// ---------------------------------------------------------------- city outside (two parallax layers, painted once)
function gymPaintFacade(x) {   // the building across the street, world coords at z 1912
  const r = rng(808); gymBricks(x, -3600, 380, 5100, 1300, 809);
  x.fillStyle = 'rgba(30,15,20,.35)'; x.fillRect(-3600, 380, 8700, 920);
  for (let bx = -3600; bx < 5100; bx += 900) { x.fillStyle = '#4a2a24'; x.fillRect(bx, 380, 22, 920); x.fillStyle = '#2a1a1a'; x.fillRect(bx, 380, 900, 26); }
  GYM_IN.facadeWins = [];
  for (let wx = -3540; wx < 5040; wx += 150) for (const wy of [470, 760, 1050]) { if (r() < 0.12) continue; GYM_IN.facadeWins.push([wx, wy, r()]);
    x.fillStyle = '#d8c8b0'; x.fillRect(wx - 6, wy - 6, 92, 152); x.fillStyle = '#1a1620'; x.fillRect(wx, wy, 80, 140); x.fillStyle = '#e0d4c0'; x.fillRect(wx - 10, wy + 140, 100, 10); x.fillRect(wx + 38, wy, 4, 140); }
  for (let fx = -3200; fx < 5000; fx += 1700) { x.strokeStyle = '#141014'; x.lineWidth = 5; for (const fy of [620, 910]) { x.strokeRect(fx, fy, 320, 12); for (let k = 0; k < 9; k++) { x.beginPath(); x.moveTo(fx + k * 40, fy); x.lineTo(fx + k * 40, fy - 70); x.stroke(); } x.beginPath(); x.moveTo(fx, fy - 70); x.lineTo(fx + 320, fy - 70); x.stroke(); }
    x.lineWidth = 3; x.beginPath(); x.moveTo(fx + 40, 910); x.lineTo(fx + 280, 632); x.stroke(); }
  x.fillStyle = '#2a1c1e'; x.fillRect(-3600, 360, 8700, 24); for (let bx = -3500; bx < 5000; bx += 600) { x.fillStyle = '#3a3a3e'; x.fillRect(bx, 330, 60, 34); }
  x.strokeStyle = '#151216'; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-3600, 300 + i * 26); x.quadraticCurveTo(700, 360 + i * 26, 5100, 300 + i * 26); x.stroke(); }
}
function gymPaintSkyline(x) {   // far skyline at z 4100
  const r = rng(909); let bx = -7200;
  while (bx < 8300) { const w = 200 + r() * 600, top = -300 + r() * 450; x.fillStyle = `hsl(${270 + r() * 30},${18 + r() * 10}%,${16 + r() * 10}%)`; x.fillRect(bx, top, w, 900 - top);
    if (r() < 0.3) { x.fillStyle = '#2a2236'; x.fillRect(bx + w * 0.3, top - 90, 40, 90); x.beginPath(); x.ellipse(bx + w * 0.3 + 20, top - 90, 34, 14, 0, 0, 7); x.fill(); }   // water tower
    for (let wy = top + 30; wy < 800; wy += 46) for (let wx = bx + 20; wx < bx + w - 30; wx += 40) if (r() < 0.35) { x.fillStyle = `rgba(255,${190 + r() * 50},${110 + r() * 60},${0.5 + r() * 0.4})`; x.fillRect(wx, wy, 18, 24); }
    bx += w + r() * 40; }
}

// ---------------------------------------------------------------- build (per mood)
function gymInBuild(mood) {
  if (!GYM_IN.occ) GYM_IN.occ = gymInOcc();
  if (GYM_IN.M[mood]) return GYM_IN.M[mood];
  const M = GYMIN_MOOD[mood], S = {};
  const R = GYM_IN.ring, cy = GYM_IN.FL - GYM_IN.RH;
  S.floor = gymInBake({ kind: 'H', c: 900, n: [0, -1, 0], ao: 'floor', u0: -700, u1: 2750, v0: -700, v1: 736, k: 1, res: 8, strips: 70 }, M, gymPaintFloor);
  S.ceil = gymInBake({ kind: 'H', c: 210, n: [0, 1, 0], ao: 'ceil', u0: -700, u1: 2750, v0: -760, v1: 736, k: 0.5, res: 12, strips: 40 }, M, gymPaintCeil);
  S.back = gymInBake({ kind: 'Z', c: 736, n: [0, 0, -1], ao: 'back', u0: -700, u1: 2750, v0: 200, v1: 905, k: 0.8, res: 6, after: gymWallCut }, M, gymPaintBackWall);
  S.left = gymInBake({ kind: 'X', c: -700, n: [1, 0, 0], ao: 'left', u0: -760, u1: 736, v0: 200, v1: 905, k: 0.7, res: 10, strips: 50 }, M, gymPaintLeft);
  S.right = gymInBake({ kind: 'X', c: 2750, n: [-1, 0, 0], ao: 'right', u0: -760, u1: 736, v0: 200, v1: 905, k: 0.7, res: 10, strips: 50 }, M, gymPaintRight);
  S.canvas = gymInBake({ kind: 'H', c: cy, n: [0, -1, 0], ao: 'canvas', u0: 1115, u1: 2385, v0: -185, v1: 595, k: 0.9, res: 4, strips: 70 }, M, gymPaintCanvas);
  S.apF = gymInBake({ kind: 'Z', c: -185, n: [0, 0, -1], ao: 'x', u0: 1115, u1: 2385, v0: cy - 2, v1: 900, k: 0.9, res: 8 }, M, x => gymPaintSkirt(x, 1115, 2385, 31));
  S.apL = gymInBake({ kind: 'X', c: 1115, n: [-1, 0, 0], ao: 'x', u0: -185, u1: 595, v0: cy - 2, v1: 900, k: 0.9, res: 8, strips: 30 }, M, x => gymPaintSkirt(x, -185, 595, 32));
  S.apR = gymInBake({ kind: 'X', c: 2385, n: [1, 0, 0], ao: 'x', u0: -185, u1: 595, v0: cy - 2, v1: 900, k: 0.9, res: 8, strips: 30 }, M, x => gymPaintSkirt(x, -185, 595, 33));
  // live-object shading probes (light arriving from the room at their positions)
  const probe = (x, y, z) => ({ f: gymInLightAt(x, y, z - 30, [0, 0, -1], M), l: gymInLightAt(x - 30, y, z, [-1, 0, 0], M), r: gymInLightAt(x + 30, y, z, [1, 0, 0], M), u: gymInLightAt(x, y - 30, z, [0, -1, 0], M), d: gymInLightAt(x, y + 30, z, [0, 1, 0], M) });
  S.pr = { bag: probe(GYM_IN.bag.x, 600, GYM_IN.bag.z), stool: probe(1070, 800, 0) };
  for (const [k, x, z] of [['pFL', R.x0, R.z0], ['pFR', R.x1, R.z0], ['pBL', R.x0, R.z1], ['pBR', R.x1, R.z1]]) S.pr[k] = probe(x, cy - 130, z);
  for (const [k, z] of [['ropeF', R.z0], ['ropeB', R.z1]]) S.pr[k] = probe(1750, cy - 150, z);
  S.pr.ropeL = probe(R.x0, cy - 150, 200); S.pr.ropeR = probe(R.x1, cy - 150, 200);
  S.pr.fg = probe(600, 850, -420); S.pr.door = probe(-575, 650, 700);
  // corridor + city
  S.corr = cacheLayer(1000, 720, -1200, 200, 0.6, 0, gymPaintCorr);
  S.facade = cacheLayer(8700, 1000, -3600, 300, 0.4, 0.8, gymPaintFacade);
  S.sky = cacheLayer(15500, 1300, -7200, -400, 0.22, 1.2, gymPaintSkyline);
  // foreground props (out of focus), painted once with baked blur: medicine ball, gloves on the floor, a bucket with a towel
  S.fgProps = cacheLayer(1200, 360, -600, -320, 0.5, 9, x => { const L = S.pr.fg, col = a => gymRGB(a, L.u);
    x.fillStyle = 'rgba(10,5,5,.6)'; x.beginPath(); x.ellipse(0, 10, 150, 28, 0, 0, 7); x.fill();
    const mb = x.createRadialGradient(-40, -120, 10, 0, -80, 100); mb.addColorStop(0, gymRGB([200, 120, 90], L.u)); mb.addColorStop(0.6, gymRGB([120, 50, 40], L.f)); mb.addColorStop(1, '#1a0c0a'); x.fillStyle = mb; x.beginPath(); x.arc(0, -80, 90, 0, 7); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 5; x.beginPath(); x.ellipse(0, -80, 90, 30, 0.3, 0, 7); x.stroke();
    x.fillStyle = col([150, 40, 40]); x.beginPath(); x.ellipse(170, -30, 70, 44, 0.3, 0, 7); x.fill(); x.fillStyle = col([200, 190, 170]); x.fillRect(120, -20, 60, 18);
    x.fillStyle = 'rgba(10,5,5,.6)'; x.beginPath(); x.ellipse(-430, 10, 120, 22, 0, 0, 7); x.fill();
    x.fillStyle = col([60, 90, 140]); x.beginPath(); x.moveTo(-520, -150); x.lineTo(-340, -150); x.lineTo(-360, 0); x.lineTo(-500, 0); x.closePath(); x.fill();
    x.fillStyle = col([230, 220, 200]); x.beginPath(); x.moveTo(-520, -150); x.quadraticCurveTo(-430, -190, -340, -150); x.lineTo(-330, -90); x.quadraticCurveTo(-430, -60, -530, -100); x.closePath(); x.fill(); });
  S.fl = {}; S.mood = mood; GYM_IN.M[mood] = S; return S;
}

// ---------------------------------------------------------------- live pieces
function gymInBagAngle(t, o = {}) {
  let a = 0.025 * Math.sin(t * 1.25) + 0.012 * Math.sin(t * 2.9 + 1) + (o.bagAmp || 0) * Math.sin(t * 2.1);
  if (o.bagHit != null && t >= o.bagHit) { const u = t - o.bagHit; a += 0.16 * Math.exp(-u * 1.1) * Math.sin(u * 2.6) * (o.bagDir ?? 1); }
  return a;
}
GYM_IN.bagAt = (t, o = {}) => { const a = gymInBagAngle(t, o), B = GYM_IN.bag, L = (B.top + B.bot) / 2 - GYM_IN.CEIL; return { x: B.x + Math.sin(a) * L, y: GYM_IN.CEIL + Math.cos(a) * L, z: B.z, r: B.r, a }; };
function gymInBagShadow(ctx, t, o, S) {   // the bag's shadow on the floor from the two nearest bulbs (projected, soft)
  const a = gymInBagAngle(t, o), B = GYM_IN.bag, M = GYMIN_MOOD[S.mood];
  gymInSoft(ctx, 6 * gymInScr(B.x, 900, 0).k, 'source-over', ctx => { gymInRot(ctx);
  for (const i of [1, 2, 0]) { if (!M.bulbs[i]) continue; const Lb = GYM_IN.bulbs[i];
    const pt = y => { const L = y - GYM_IN.CEIL, px = B.x + Math.sin(a) * L, py = GYM_IN.CEIL + Math.cos(a) * L, k = (900 - (Lb.y - 14)) / (py - (Lb.y - 14)); return [Lb.x + (px - Lb.x) * k, Lb.z + (B.z - Lb.z) * k]; };
    const p0 = pt(B.top), p1 = pt(B.bot), d = Math.hypot(Lb.x - B.x, Lb.z - B.z), al = (i === 0 ? 0.18 : 0.42) * clamp(320 / d, 0.3, 1);
    ctx.beginPath(); const nx = -(p1[1] - p0[1]), nz = p1[0] - p0[0], nl = Math.hypot(nx, nz) || 1, w = B.r * 1.05;
    for (const [xx, zz] of [[p0[0] + nx / nl * w, p0[1] + nz / nl * w], [p1[0] + nx / nl * w * 1.3, p1[1] + nz / nl * w * 1.3], [p1[0] - nx / nl * w * 1.3, p1[1] - nz / nl * w * 1.3], [p0[0] - nx / nl * w, p0[1] - nz / nl * w]]) { const s = gymInScr(xx, 900, zz); ctx.lineTo(s.x, s.y); }
    ctx.closePath(); ctx.fillStyle = `rgba(20,8,10,${al})`; ctx.fill(); }
  const c = gymInScr(B.x + Math.sin(a) * 300, 900, B.z), cr = gymInScr(B.x, 900, B.z + 40); ctx.beginPath(); ctx.ellipse(c.x, c.y, 70 * c.k, Math.abs(cr.y - c.y) * 1.2 + 2, 0, 0, 7); ctx.fillStyle = 'rgba(20,8,10,.25)'; ctx.fill();
  });
}
function gymInBag(ctx, t, o = {}) {   // leather heavy bag on a chain: form shading, worn leather, duct tape, rim from the bulbs
  const S = gymInBuild(o.mood || GYM_IN.mood || 'evening'), P = S.pr.bag, B = GYM_IN.bag, a = gymInBagAngle(t, o), top = B.top - GYM_IN.CEIL, h = B.bot - B.top, r = B.r;
  gymInAt(ctx, B.x, GYM_IN.CEIL, B.z); ctx.rotate(-a);
  // chain + swivel + straps
  for (let y = 0; y < top - 60; y += 14) { ctx.save(); ctx.translate(0, y + 7); ctx.beginPath(); ctx.ellipse(0, 0, (y / 14) % 2 ? 2.5 : 5, 8, 0, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = gymRGB([150, 150, 150], P.f); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = gymRGB([140, 140, 140], P.f); ctx.beginPath(); ctx.arc(0, top - 56, 8, 0, 7); ctx.fill();
  ctx.strokeStyle = gymRGB([90, 90, 90], P.f); ctx.lineWidth = 3; for (const sx of [-0.8, -0.3, 0.3, 0.8]) { ctx.beginPath(); ctx.moveTo(0, top - 50); ctx.lineTo(sx * r, top + 6); ctx.stroke(); }
  // body
  ctx.save(); ctx.beginPath(); ctx.roundRect(-r, top, 2 * r, h, [18, 18, 26, 26]); ctx.clip();
  const al = [120, 38, 34], gb = ctx.createLinearGradient(-r, 0, r, 0);
  gb.addColorStop(0, gymRGB(al, P.l, 0.9)); gb.addColorStop(0.3, gymRGB(al, P.f, 0.75)); gb.addColorStop(0.72, gymRGB(al, P.r, 1.0)); gb.addColorStop(0.9, gymRGB(al, P.r, 1.25)); gb.addColorStop(1, gymRGB(al, P.r, 0.6));
  ctx.fillStyle = gb; ctx.fillRect(-r, top, 2 * r, h);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-r, top + h - 40, 2 * r, 40); ctx.fillStyle = grad(ctx, 0, top, 0, top + 40, [[0, 'rgba(255,220,180,.25)'], [1, 'rgba(255,220,180,0)']]); ctx.fillRect(-r, top, 2 * r, 40);
  const rr = rng(17); for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(230,190,160,${0.06 + rr() * 0.12})`; ctx.beginPath(); ctx.ellipse(-r * 0.6 + rr() * r * 1.2, top + 80 + rr() * 140, 3 + rr() * 12, 2 + rr() * 6, rr(), 0, 7); ctx.fill(); }   // scuffed leather where it gets hit
  for (let i = 0; i < 14; i++) { ctx.strokeStyle = 'rgba(40,10,10,.4)'; ctx.lineWidth = 1; ctx.beginPath(); const yy = top + 60 + rr() * 180, xx = -r * 0.7 + rr() * r * 1.4; ctx.moveTo(xx, yy); ctx.lineTo(xx + (rr() - 0.5) * 14, yy + rr() * 8); ctx.stroke(); }
  for (const ty of [top + 70, top + 205]) { ctx.fillStyle = grad(ctx, -r, 0, r, 0, [[0, gymRGB([110, 112, 115], P.l)], [0.7, gymRGB([170, 172, 175], P.r)], [0.85, gymRGB([230, 230, 230], P.r)], [1, gymRGB([90, 90, 90], P.r)]]); ctx.fillRect(-r, ty, 2 * r, 22);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 5; k++) ctx.fillRect(-r + rr() * 2 * r, ty, 1.5, 22); }
  ctx.strokeStyle = 'rgba(30,10,8,.5)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(r * 0.35, top + 6); ctx.lineTo(r * 0.35, top + h - 6); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(-r, top, 2 * r, h, [18, 18, 26, 26]); ctx.lineWidth = 3; ctx.strokeStyle = GL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(r - 4, top + 14); ctx.lineTo(r - 4, top + h - 20); ctx.lineWidth = 3; ctx.strokeStyle = gymRGBA([255, 210, 160], P.r, 0.55); ctx.stroke();   // rim from the bulb on the right
  ctx.beginPath(); ctx.ellipse(0, top + 2, r - 3, 6, 0, Math.PI, 0); ctx.strokeStyle = gymRGBA([255, 220, 180], P.u, 0.7); ctx.lineWidth = 2.5; ctx.stroke();
}
function gymInPost(ctx, x, z, pad, P, front) {   // thin steel post; a short rectangular turnbuckle pad at each rope, the ropes run into them
  const R = GYM_IN.ring, cy = GYM_IN.FL - GYM_IN.RH; gymInAt(ctx, x, cy, z);
  const cyl = (al, w, k = 1) => { const g = ctx.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, gymRGB(al, P.l, 0.8 * k)); g.addColorStop(0.45, gymRGB(al, P.f, k)); g.addColorStop(0.8, gymRGB(al, P.r, 1.2 * k)); g.addColorStop(1, gymRGB(al, P.r, 0.55 * k)); return g; };
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = cyl([170, 172, 178], 8); ctx.fillRect(-8, -R.post, 16, R.post); ctx.strokeStyle = GL; ctx.lineWidth = 2; ctx.strokeRect(-8, -R.post, 16, R.post);   // steel post
  ctx.fillStyle = gymRGB([150, 150, 155], P.u); ctx.beginPath(); ctx.ellipse(0, -R.post, 8, 3, 0, 0, 7); ctx.fill(); ctx.stroke();   // cap
  ctx.fillStyle = 'rgba(110,60,30,.45)'; ctx.fillRect(-8, -20, 16, 8);   // rust at the base clamp
  for (const h of R.ropes) {   // turnbuckle cover: a padded box wrapped round the post at the rope
    const y0 = -h - 22, ph = 44, pw = 40;
    ctx.fillStyle = cyl([60, 55, 55], 5); ctx.fillRect(-pw / 2 - 10, -h - 4, 10, 8); ctx.fillRect(pw / 2, -h - 4, 10, 8);   // eye bolts where the ropes attach
    ctx.beginPath(); ctx.roundRect(-pw / 2, y0, pw, ph, 7); ctx.fillStyle = cyl(pad, pw / 2); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = GL; ctx.stroke();
    ctx.fillStyle = gymRGBA([255, 235, 210], P.u, 0.35); ctx.fillRect(-pw / 2 + 3, y0 + 2, pw - 6, 6);   // top catches the bulb
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(-pw / 2 + 2, y0 + ph - 9, pw - 4, 7);
    ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.strokeRect(-pw / 2 + 4, y0 + 4, pw - 8, ph - 8); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(15,10,10,.7)'; ctx.fillRect(-pw / 2, -h - 3, pw, 6);   // velcro strap
  }
  ctx.fillStyle = gymRGB([140, 142, 145], P.f); ctx.fillRect(-pw0(), -R.ropes[1] - 14, 2 * pw0(), 9);   // duct tape on the middle pad
}
const pw0 = () => 20;
function gymInRope(ctx, pts, w, P, seed) {   // taped rope through projected screen points
  gymInRot(ctx); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = (dy = 0) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y + dy * p.k) : ctx.moveTo(p.x, p.y + dy * p.k)); };
  const k = pts[Math.floor(pts.length / 2)].k;
  path(); ctx.lineWidth = (w + 5) * k; ctx.strokeStyle = GL; ctx.stroke();
  path(); ctx.lineWidth = w * k; ctx.strokeStyle = gymRGB([205, 198, 182], P.f); ctx.stroke();
  path(w * 0.3); ctx.lineWidth = w * 0.4 * k; ctx.strokeStyle = gymRGBA([60, 50, 45], P.f, 0.45); ctx.stroke();
  path(-w * 0.28); ctx.lineWidth = w * 0.25 * k; ctx.strokeStyle = gymRGBA([255, 235, 205], P.u, 0.8); ctx.stroke();
  const r = rng(seed); for (let i = 1; i < pts.length - 1; i++) { if (r() < 0.45) continue; const p = pts[i], q = pts[i + 1], dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.atan2(dy, dx)); ctx.fillStyle = `rgba(${r() < 0.5 ? '120,110,95' : '240,235,220'},.5)`; ctx.fillRect(0, -w * 0.5 * p.k, Math.min(l, 3 * p.k), w * p.k); ctx.restore(); }
}
function gymInRopeLine(ctx, ax, az, bx, bz, h, P, seed, w = 11) {
  const cy = GYM_IN.FL - GYM_IN.RH, pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, sag = Math.sin(u * Math.PI) * 9; pts.push(gymInScr(lerp(ax, bx, u), cy - h + sag, lerp(az, bz, u))); }
  gymInRope(ctx, pts, w, P, seed);
}
function gymInRingSide(ctx, which, S) {   // posts + ropes along one side: 'back', 'left', 'right', 'front'
  const R = GYM_IN.ring, pr = S.pr;
  if (which === 'back') R.ropes.forEach((h, i) => gymInRopeLine(ctx, R.x0, R.z1, R.x1, R.z1, h, pr.ropeB, 10 + i));
  if (which === 'backPosts') { gymInPost(ctx, R.x0, R.z1, [60, 80, 170], pr.pBL); gymInPost(ctx, R.x1, R.z1, [230, 225, 215], pr.pBR); }
  if (which === 'left') R.ropes.forEach((h, i) => gymInRopeLine(ctx, R.x0, R.z1, R.x0, R.z0, h, pr.ropeL, 20 + i));
  if (which === 'right') R.ropes.forEach((h, i) => gymInRopeLine(ctx, R.x1, R.z1, R.x1, R.z0, h, pr.ropeR, 30 + i));
  if (which === 'sides') { const near = CAM.x < (R.x0 + R.x1) / 2 ? 'left' : 'right'; gymInRingSide(ctx, near === 'left' ? 'right' : 'left', S); gymInRingSide(ctx, near, S); }
  if (which === 'front') { R.ropes.forEach((h, i) => gymInRopeLine(ctx, R.x0, R.z0, R.x1, R.z0, h, pr.ropeF, 40 + i, 12));
    for (const tx of [1550, 1950]) { const a = gymInScr(tx, GYM_IN.FL - GYM_IN.RH - R.ropes[2] - 4, R.z0), b = gymInScr(tx, GYM_IN.FL - GYM_IN.RH - R.ropes[0] + 14, R.z0);
      gymInRot(ctx); ctx.lineCap = 'butt'; ctx.lineWidth = 8 * a.k; ctx.strokeStyle = GL; line2(ctx, a.x, a.y, b.x, b.y); ctx.lineWidth = 5 * a.k; ctx.strokeStyle = gymRGB([225, 220, 205], pr.ropeF.f); line2(ctx, a.x, a.y, b.x, b.y); }
    gymInPost(ctx, R.x0, R.z0, [190, 50, 45], pr.pFL); gymInPost(ctx, R.x1, R.z0, [230, 225, 215], pr.pFR); }
}
function gymInStool(ctx, S) {
  const P = S.pr.stool, s = GYM_IN.stool; gymInAt(ctx, s.x, 900, s.z);
  ctx.fillStyle = 'rgba(15,6,6,.45)'; ctx.beginPath(); ctx.ellipse(0, 0, 46, 8, 0, 0, 7); ctx.fill();
  const leg = (x0, x1) => { ctx.strokeStyle = GL; ctx.lineWidth = 9; line2(ctx, x0, -130, x1, 0); ctx.strokeStyle = gymRGB([140, 95, 60], P.f); ctx.lineWidth = 6; line2(ctx, x0, -130, x1, 0); };
  leg(-14, -34); leg(14, 34); leg(-4, -10); leg(4, 12);
  ctx.strokeStyle = gymRGB([110, 75, 45], P.f); ctx.lineWidth = 5; line2(ctx, -26, -46, 26, -46);
  ctx.beginPath(); ctx.ellipse(0, -138, 34, 9, 0, 0, 7); ctx.fillStyle = grad(ctx, -34, 0, 34, 0, [[0, gymRGB([150, 105, 65], P.l)], [0.6, gymRGB([170, 120, 75], P.u)], [1, gymRGB([120, 80, 50], P.r)]]); ctx.fill();
  ctx.fillStyle = gymRGB([90, 60, 35], P.f); ctx.fillRect(-34, -138, 68, 8); ctx.beginPath(); ctx.ellipse(0, -130, 34, 9, 0, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -138, 34, 9, 0, 0, 7); ctx.lineWidth = 2; ctx.strokeStyle = GL; ctx.stroke();
}
function gymInBulbFlicker(i, t) { let f = 1 + 0.025 * Math.sin(t * 17 + i * 3) + 0.02 * Math.sin(t * 31 + i);
  if (i === 0) { const u = (t * 0.37 + 0.2) % 1; if (u < 0.05) f *= 0.45 + 0.3 * Math.abs(Math.sin(t * 60)); } return f; }
function gymInBulb(ctx, t, i, S, part) {   // part 'shade' | 'light'
  const L = GYM_IN.bulbs[i], on = GYMIN_MOOD[S.mood].bulbs[i] * gymInBulbFlicker(i, t), Yc = gymCamY(), up = clamp((Yc - L.y) / (GYM_IN.Dc + L.z) * 1.3, -0.5, 0.6);
  gymInAt(ctx, L.x, L.y, L.z);
  if (part === 'shade') {
    ctx.strokeStyle = '#100c0c'; ctx.lineWidth = 3; line2(ctx, 0, GYM_IN.CEIL - L.y, 0, -50);
    ctx.beginPath(); ctx.moveTo(-10, -52); ctx.quadraticCurveTo(-14, -30, -48, 0); ctx.lineTo(48, 0); ctx.quadraticCurveTo(14, -30, 10, -52); ctx.closePath();
    ctx.fillStyle = grad(ctx, -48, 0, 48, 0, [[0, '#1a2a22'], [0.35, '#3a5a48'], [0.55, '#5a7a66'], [1, '#14201a']]); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = GL; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, -48); ctx.quadraticCurveTo(-12, -28, -40, -4); ctx.lineWidth = 2; ctx.strokeStyle = `rgba(255,220,170,${0.25 + 0.3 * on})`; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 48, Math.max(2, 48 * Math.max(0, up)), 0, 0, 7); ctx.fillStyle = on > 0.05 ? `rgba(255,${235 * Math.min(1, on) | 0},${190 * Math.min(1, on) | 0},1)` : '#d8d4c8'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -4 + 10 * Math.max(0, up), 15, 15, 0, 0, 7); ctx.fillStyle = on > 0.05 ? '#fffdf4' : '#bcb8a8'; ctx.fill();
    return;
  }
  if (on <= 0.05) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, -2, 4, 0, -2, 170); g.addColorStop(0, `rgba(255,230,180,${0.75 * on})`); g.addColorStop(0.25, `rgba(255,190,120,${0.22 * on})`); g.addColorStop(1, 'rgba(255,170,100,0)'); ctx.fillStyle = g; ctx.fillRect(-170, -172, 340, 340);
  const h = 900 - L.y; ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.lineTo(330, h); ctx.lineTo(-330, h); ctx.closePath();
  const cg = ctx.createLinearGradient(0, 0, 0, h); cg.addColorStop(0, `rgba(255,215,160,${0.16 * on})`); cg.addColorStop(0.5, `rgba(255,200,140,${0.05 * on})`); cg.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = cg; ctx.fill();
  const lg = ctx.createLinearGradient(-330, 0, 330, 0); lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.5, `rgba(255,220,170,${0.05 * on})`); lg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = lg; ctx.fill();
  const r = rng(100 + i);   // dust motes drifting in the cone
  for (let k = 0; k < 46; k++) { const v = (r() + t * (0.006 + r() * 0.01) * (r() < 0.5 ? 1 : -1) + 10) % 1, u = (r() * 2 - 1) + Math.sin(t * 0.4 + k) * 0.05, px = u * (44 + v * 286) * 0.85, py = v * h, a = (1 - Math.abs(u)) * (1 - v) * (0.35 + 0.5 * Math.sin(t * 1.3 + k * 2) ** 2) * on;
    ctx.beginPath(); ctx.arc(px, py, 0.8 + r() * 1.8, 0, 7); ctx.fillStyle = `rgba(255,235,200,${a})`; ctx.fill(); }
  ctx.restore();
}
function gymInDoor(ctx, t, open01 = 0, S = null) {   // door leaf (hinge left), stair light spilling in when open
  S = S || gymInBuild(GYM_IN.mood || 'evening'); const D = GYM_IN.door, zW = GYM_IN.zW, w = D.x1 - D.x0, a = clamp(open01, 0, 1) * 1.45, P = S.pr.door;
  const E = (u, y) => [D.x0 + w * u * Math.cos(a), y, zW - w * u * Math.sin(a)];
  if (open01 > 0.01) {   // cool spill on the floor through the opening
    gymInSoft(ctx, 10, 'lighter', ctx => { const k = Math.sin(a) ** 0.7;
    gymInQuad(ctx, [[D.x0 + 10, 900, zW], [D.x1, 900, zW], [D.x1 + 160, 900, zW - 520 * k], [D.x0 + 60, 900, zW - 520 * k]]);
    const p0 = gymInScr(D.x0, 900, zW), p1 = gymInScr(D.x0, 900, zW - 520); const g = ctx.createLinearGradient(0, p0.y, 0, p1.y); g.addColorStop(0, `rgba(150,190,230,${0.35 * k})`); g.addColorStop(1, 'rgba(150,190,230,0)'); ctx.fillStyle = g; ctx.fill(); });
  }
  const quad = (pts, fill) => { gymInQuad(ctx, pts); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 2 * gymInScr(D.x0, 600, zW).k; ctx.strokeStyle = GL; ctx.stroke(); };
  const shade = 0.75 + 0.35 * Math.sin(a);   // the leaf turns toward the room light as it opens
  quad([E(0, D.y0), E(1, D.y0), E(1, 900), E(0, 900)], gymRGB([70, 100, 80], P.f, shade));
  if (a > 0.05) quad([E(1, D.y0), E(1.04, D.y0), E(1.04, 900), E(1, 900)], gymRGB([50, 70, 58], P.f, 0.8));
  quad([E(0.18, 470), E(0.82, 470), E(0.82, 620), E(0.18, 620)], `rgba(${open01 > 0.01 ? '180,200,210' : '130,150,160'},.85)`);
  gymInQuad(ctx, [E(0.18, 470), E(0.82, 470), E(0.82, 620), E(0.18, 620)]); ctx.save(); ctx.clip(); const q0 = gymInScr(...E(0.18, 470)), q1 = gymInScr(...E(0.82, 620));
  ctx.strokeStyle = 'rgba(60,70,70,.5)'; ctx.lineWidth = 1; for (let k = -10; k < 20; k++) { const xx = q0.x + k * 6 * q0.k; line2(ctx, xx, q0.y, xx + 60 * q0.k, q1.y); line2(ctx, xx + 60 * q0.k, q0.y, xx, q1.y); } ctx.restore();   // wire glass
  quad([E(0.15, 690), E(0.85, 690), E(0.85, 720), E(0.15, 720)], gymRGB([190, 190, 180], P.f));
  const kn = gymInScr(...E(0.9, 670)); gymInRot(ctx); ctx.beginPath(); ctx.arc(kn.x, kn.y, 7 * kn.k, 0, 7); ctx.fillStyle = gymRGB([220, 190, 120], P.f); ctx.fill(); ctx.strokeStyle = GL; ctx.lineWidth = 1.5 * kn.k; ctx.stroke();
  const sh = gymInScr(...E(0.5, 860)); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(sh.x - 60 * sh.k, sh.y, 120 * sh.k, 30 * sh.k);
}

// ---------------------------------------------------------------- 3D furniture (drawn live in perspective, lit from the light maps' light)
function gymInFaceL(S, key, pts, n, M) { const c = S.fl[key] || (S.fl[key] = pts.map(([x, y, z]) => gymInLightAt(x, y, z, n, M))); return c; }
// box [x0,x1,y0,y1,z0,z1]: front (z0), top (y0) / bottom (y1), left (x0) / right (x1) faces as visible from the camera
function gymInBox(ctx, b, al, S, key, o = {}) {
  const [x0, x1, y0, y1, z0, z1] = b, M = GYMIN_MOOD[S.mood], Yc = gymCamY(), cx = CAM.x, A = Array.isArray(al) ? { f: al, t: al, s: al } : al;
  const xc = (x0 + x1) / 2, yc = (y0 + y1) / 2, zc = (z0 + z1) / 2, k = gymInScr(xc, yc, z0).k, lw = (o.lw ?? 1.6) * k;
  const face = (pts, col, L, P0, P1) => { gymInQuad(ctx, pts); const a = gymInScr(...P0), c = gymInScr(...P1), g = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
    g.addColorStop(0, gymRGB(col, L[0])); g.addColorStop(1, gymRGB(col, L[1])); ctx.fillStyle = g; ctx.fill(); if (lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = GL; ctx.stroke(); } };
  if (cx < x0) face([[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], A.s, gymInFaceL(S, key + 'l', [[x0, y0 + 1, zc], [x0, y1 - 1, zc]], [-1, 0, 0], M), [x0, y0, zc], [x0, y1, zc]);
  if (cx > x1) face([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], A.s, gymInFaceL(S, key + 'r', [[x1, y0 + 1, zc], [x1, y1 - 1, zc]], [1, 0, 0], M), [x1, y0, zc], [x1, y1, zc]);
  if (Yc < y0) face([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], A.t, gymInFaceL(S, key + 't', [[xc, y0, z1 - 1], [xc, y0, z0 + 1]], [0, -1, 0], M), [xc, y0, z1], [xc, y0, z0]);
  if (Yc > y1) face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], A.s, gymInFaceL(S, key + 'b', [[xc, y1, z0 + 1], [xc, y1, z1 - 1]], [0, 1, 0], M), [xc, y1, z0], [xc, y1, z1]);
  face([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], A.f, gymInFaceL(S, key + 'f', [[xc, y0 + 1, z0], [xc, y1 - 1, z0]], [0, 0, -1], M), [xc, y0, z0], [xc, y1, z0]);
  if (o.edge !== false && Yc < y0) { const p = gymInScr(x0, y0, z0), q = gymInScr(x1, y0, z0), L = gymInFaceL(S, key + 't', [], [0, -1, 0], M)[1];   // lit front edge (bevel catch-light)
    gymInRot(ctx); ctx.strokeStyle = gymRGBA([255, 235, 205], L, 0.6); ctx.lineWidth = 1.5 * k; line2(ctx, p.x, p.y + 1.5 * k, q.x, q.y + 1.5 * k); }
}
function gymInReveals(ctx, S) {   // window and door reveals: the wall's thickness inside each opening (drawn before the wall)
  const zW = GYM_IN.zW, T = 34, M = GYMIN_MOOD[S.mood], cx = CAM.x, Yc = gymCamY();
  const rv = (pts, al, key, n) => { const L = gymInFaceL(S, key, [pts[0], pts[2]], n, M); gymInQuad(ctx, pts); const a = gymInScr(...pts[0]), c = gymInScr(...pts[2]), g = ctx.createLinearGradient(a.x, a.y, c.x, c.y); g.addColorStop(0, gymRGB(al, L[0])); g.addColorStop(1, gymRGB(al, L[1])); ctx.fillStyle = g; ctx.fill(); };
  const ops = GYM_IN.win.map((w, i) => ({ ...w, k: 'w' + i })).concat([{ ...GYM_IN.door, k: 'd' }]);
  for (const w of ops) { const pl = [215, 195, 160];
    if (cx > w.x0) rv([[w.x0, w.y0, zW], [w.x0, w.y0, zW + T], [w.x0, w.y1, zW + T], [w.x0, w.y1, zW]], pl, w.k + 'L', [1, 0, 0]);
    if (cx < w.x1) rv([[w.x1, w.y0, zW], [w.x1, w.y0, zW + T], [w.x1, w.y1, zW + T], [w.x1, w.y1, zW]], pl, w.k + 'R', [-1, 0, 0]);
    if (Yc > w.y0) rv([[w.x0, w.y0, zW], [w.x1, w.y0, zW], [w.x1, w.y0, zW + T], [w.x0, w.y0, zW + T]], [150, 135, 115], w.k + 'T', [0, 1, 0]);
    if (Yc < w.y1 && w.k !== 'd') rv([[w.x0, w.y1, zW], [w.x1, w.y1, zW], [w.x1, w.y1, zW + T], [w.x0, w.y1, zW + T]], [235, 225, 205], w.k + 'B', [0, -1, 0]); }
}
function gymInFurniture(ctx, t, S) {   // things standing against the back wall, as real boxes
  const zW = GYM_IN.zW;
  // window sills and cast-iron radiators
  GYM_IN.win.forEach((w, i) => {
    gymInBox(ctx, [w.x0 - 34, w.x1 + 34, w.y1, w.y1 + 20, zW - 36, zW], { f: [225, 212, 185], t: [240, 230, 210], s: [190, 175, 150] }, S, 'sill' + i);
    const rx0 = w.x0 + 10, rx1 = w.x1 - 10; gymInBox(ctx, [rx0, rx1, 742, 862, zW - 24, zW - 2], { f: [120, 116, 108], t: [150, 145, 135], s: [100, 96, 90] }, S, 'rad' + i, { edge: false });
    gymInAt(ctx, 0, 0, zW - 24); const L = gymInFaceL(S, 'rad' + i + 'f', [], [0, 0, -1], GYMIN_MOOD[S.mood]);
    for (let fx = rx0 + 4; fx < rx1 - 16; fx += 22) { ctx.fillStyle = grad(ctx, fx, 0, fx + 18, 0, [[0, gymRGB([60, 58, 55], L[0])], [0.45, gymRGB([215, 205, 190], L[0])], [1, gymRGB([50, 48, 45], L[1])]]); ctx.beginPath(); ctx.roundRect(fx, 746, 18, 112, 7); ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = GL; ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(rx0, 856, rx1 - rx0, 6);
    for (const lx of [rx0 + 6, rx1 - 18]) { ctx.fillStyle = gymRGB([70, 68, 64], L[1]); ctx.fillRect(lx, 858, 12, 42); } });
  // speed-bag board
  gymInBox(ctx, [230, 430, 538, 556, 650, zW], { f: [150, 100, 60], t: [190, 140, 90], s: [110, 70, 40] }, S, 'sbb');
  // bench: seat, legs, stretcher; duffel, towel over the edge, shoes under
  gymInBox(ctx, [790, 808, 814, 900, 655, 672], [80, 50, 28], S, 'bl2', { edge: false });
  gymInBox(ctx, [470, 790, 856, 866, 655, 672], [70, 45, 25], S, 'bst', { edge: false });
  gymInAt(ctx, 0, 0, 700); const sh = gymInFaceL(S, 'shoes', [[600, 880, 690]], [0, 0, -1], GYMIN_MOOD[S.mood])[0];
  for (const sx of [560, 602]) { ctx.fillStyle = gymRGB([228, 224, 216], sh); ctx.beginPath(); ctx.roundRect(sx, 878, 38, 18, 8); ctx.fill(); ctx.fillStyle = gymRGB([60, 60, 70], sh); ctx.fillRect(sx, 890, 38, 6); ctx.strokeStyle = GL; ctx.lineWidth = 1.2; ctx.strokeRect(sx, 878, 38, 18); }
  gymInBox(ctx, [452, 470, 814, 900, 655, 672], [80, 50, 28], S, 'bl1', { edge: false });
  gymInBox(ctx, [440, 820, 798, 814, 650, 720], { f: [165, 115, 70], t: [200, 150, 100], s: [120, 80, 45] }, S, 'bench');
  { const L = gymInFaceL(S, 'duf', [[530, 760, 660], [530, 800, 660], [470, 780, 660], [600, 780, 660]], [0, 0, -1], GYMIN_MOOD[S.mood]); gymInAt(ctx, 0, 0, 662);
    ctx.fillStyle = 'rgba(10,5,5,.45)'; ctx.beginPath(); ctx.ellipse(540, 800, 90, 8, 0, 0, 7); ctx.fill();
    const g = ctx.createLinearGradient(460, 730, 610, 800); g.addColorStop(0, gymRGB([60, 80, 120], L[0], 1.2)); g.addColorStop(0.5, gymRGB([45, 62, 100], L[2])); g.addColorStop(1, gymRGB([20, 28, 48], L[1])); ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(462, 738, 156, 62, 26); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = GL; ctx.stroke();
    ctx.strokeStyle = '#121620'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(492, 746); ctx.quadraticCurveTo(540, 700, 588, 746); ctx.stroke();
    ctx.fillStyle = 'rgba(230,230,230,.6)'; ctx.fillRect(470, 760, 140, 3); ctx.fillStyle = gymRGBA([255, 220, 180], L[0], 0.35); ctx.beginPath(); ctx.ellipse(510, 748, 30, 6, -0.1, 0, 7); ctx.fill(); }
  { const L = gymInFaceL(S, 'towel', [[700, 800, 648], [700, 860, 648]], [0, 0, -1], GYMIN_MOOD[S.mood]); gymInAt(ctx, 0, 0, 648);
    ctx.fillStyle = grad(ctx, 0, 796, 0, 860, [[0, gymRGB([235, 228, 214], L[0])], [1, gymRGB([200, 190, 175], L[1])]]);
    ctx.beginPath(); ctx.moveTo(670, 797); ctx.lineTo(750, 797); ctx.lineTo(756, 858); ctx.lineTo(742, 852); ctx.lineTo(730, 860); ctx.lineTo(716, 850); ctx.lineTo(700, 858); ctx.lineTo(686, 850); ctx.lineTo(672, 856); ctx.closePath(); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = GL; ctx.stroke();
    ctx.strokeStyle = 'rgba(180,40,40,.65)'; ctx.lineWidth = 3; line2(ctx, 672, 838, 754, 838); }
  // mop bucket (box, yellow plastic) + wringer
  gymInBox(ctx, [-385, -300, 835, 900, 640, 720], { f: [235, 190, 40], t: [40, 70, 90], s: [190, 150, 30] }, S, 'buck');
  gymInBox(ctx, [-370, -325, 805, 835, 660, 700], [70, 70, 75], S, 'wring');
  // water cooler: cabinet + bottle cylinder + cups
  gymInBox(ctx, [2450, 2550, 700, 900, 662, 736], { f: [225, 222, 214], t: [240, 238, 230], s: [180, 176, 168] }, S, 'cool');
  { const L = gymInFaceL(S, 'bottle', [[2470, 640, 690], [2530, 640, 690], [2500, 600, 690]], [0, 0, -1], GYMIN_MOOD[S.mood]); gymInAt(ctx, 0, 0, 699);
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(2476, 740, 48, 22); ctx.fillStyle = '#c03030'; ctx.fillRect(2482, 748, 10, 8); ctx.fillStyle = '#3060c0'; ctx.fillRect(2508, 748, 10, 8);
    ctx.beginPath(); ctx.moveTo(2486, 700); ctx.lineTo(2486, 688); ctx.quadraticCurveTo(2456, 684, 2456, 654); ctx.lineTo(2456, 600); ctx.quadraticCurveTo(2500, 584, 2544, 600); ctx.lineTo(2544, 654); ctx.quadraticCurveTo(2544, 684, 2514, 688); ctx.lineTo(2514, 700); ctx.closePath();
    const g = ctx.createLinearGradient(2456, 0, 2544, 0); g.addColorStop(0, gymRGBA([60, 120, 190], L[0], 0.85)); g.addColorStop(0.3, gymRGBA([150, 200, 245], L[2], 0.8)); g.addColorStop(0.7, gymRGBA([70, 130, 200], L[1], 0.85)); g.addColorStop(1, gymRGBA([30, 70, 130], L[1], 0.9)); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(15,30,55,.9)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(2468, 604, 6, 64); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(2456, 640, 88, 3);
    const bu = (t * 0.5) % 3; if (bu < 0.7) { ctx.beginPath(); ctx.arc(2500 + Math.sin(bu * 9) * 4, 690 - bu * 120, 3 + bu * 3, 0, 7); ctx.strokeStyle = 'rgba(220,240,255,.7)'; ctx.lineWidth = 1.2; ctx.stroke(); } }
  gymInBox(ctx, [2556, 2580, 720, 800, 690, 710], [235, 232, 225], S, 'cups');
}
function gymInWallLive(ctx, t, S, o) {
  const M = GYMIN_MOOD[S.mood];
  gymInAt(ctx, 0, 0, GYM_IN.zW);
  // radio dial glow
  const rx = GYM_IN.radio.x + 32, ry = GYM_IN.radio.y - 47, gl = 0.75 + 0.15 * Math.sin(t * 3.1) + 0.1 * Math.sin(t * 7.7);
  ctx.fillStyle = `rgba(255,${170 + 30 * gl | 0},80,${0.9})`; ctx.fillRect(rx - 18, ry - 7, 36, 14); ctx.fillStyle = '#300'; ctx.fillRect(rx - 4 + Math.sin(t * 0.2) * 2, ry - 7, 2, 14);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, 70); g.addColorStop(0, `rgba(255,170,80,${0.45 * gl})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(rx - 70, ry - 70, 140, 140); ctx.restore();
  // clock: evening ~6:40 pm, ticking second hand
  const T = 18 * 3600 + 40 * 60 + (o.clock0 ?? 0) + t, sec = Math.floor(T) % 60 + Math.min(1, (T % 1) * 8) - 1, mn = (T / 60) % 60, hr = (T / 3600) % 12;
  ctx.save(); ctx.translate(1040, 330); ctx.lineCap = 'round';
  for (const [ang, L, w, c] of [[hr / 12, 17, 4, '#141414'], [mn / 60, 25, 3, '#141414'], [sec / 60, 27, 1.3, '#b02020']]) { ctx.save(); ctx.rotate(ang * Math.PI * 2); ctx.strokeStyle = c; ctx.lineWidth = w; line2(ctx, 0, 5, 0, -L); ctx.restore(); }
  ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, 7); ctx.fill(); ctx.restore();
  // round timer: red LED countdown, green/red lamp
  const left = 180 - ((t + (o.timer0 ?? 13)) % 210), rest = left < 0; ctx.font = 'bold 38px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = rest ? '#3aff6a' : '#ff3a2a';
  const v = rest ? 30 + left : left; ctx.fillText(`${Math.floor(Math.max(0, v) / 60)}:${String(Math.floor(Math.max(0, v) % 60)).padStart(2, '0')}`, 2442, 354);
  ctx.beginPath(); ctx.arc(2510, 340, 9, 0, 7); ctx.fillStyle = rest ? '#ff3a2a' : '#3aff6a'; ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const tg2 = ctx.createRadialGradient(2440, 340, 5, 2440, 340, 110); tg2.addColorStop(0, rest ? 'rgba(60,255,100,.25)' : 'rgba(255,60,40,.25)'); tg2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = tg2; ctx.fillRect(2330, 230, 220, 220); ctx.restore();
  // speed bag on its platform (bobs a little)
  const sb = Math.sin(t * 1.7) * 0.05; ctx.save(); ctx.translate(330, 556); ctx.rotate(sb); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(-3, 0, 6, 10);
  ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-26, 20, -26, 60, 0, 66); ctx.bezierCurveTo(26, 60, 26, 20, 0, 8); ctx.fillStyle = grad(ctx, -24, 0, 24, 0, [[0, '#4a1410'], [0.6, '#b04030'], [1, '#3a100c']]); ctx.fill(); ctx.strokeStyle = GL; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function gymInCity(ctx, t, S) {
  const M = GYMIN_MOOD[S.mood]; gymInRot(ctx); ctx.fillStyle = grad(ctx, 0, gymInScr(0, -400, 4100).y, 0, gymInScr(0, 700, 4100).y, M.sky); ctx.fillRect(-200, -200, W + 400, H + 400);
  if (S.mood === 'evening') { const p = gymInScr(2600, 620, 4100); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, 700); g.addColorStop(0, 'rgba(255,200,120,.6)'); g.addColorStop(1, 'rgba(255,150,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  gymInAt(ctx, 0, 0, 4100); ctx.drawImage(S.sky.c, -7200, -400, 15500, 1300);
  if (S.mood !== 'day') { const b = Math.sin(t * 3) > 0.6; if (b) { ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(1400, -380, 14, 0, 7); ctx.fill(); } }
  gymInAt(ctx, 0, 0, 1912); ctx.drawImage(S.facade.c, -3600, 300, 8700, 1000);
  const lit = M.cityLit, r = rng(4);
  for (const [wx, wy, q] of GYM_IN.facadeWins) { if (q > lit * 0.6) continue; const tv = q < 0.06; const fl = tv ? 0.6 + 0.4 * Math.sin(t * 9 + wx) * Math.sin(t * 3.3) : 1;
    ctx.fillStyle = tv ? `rgba(120,160,255,${0.55 * fl})` : `rgba(255,${180 + (q * 300) % 60 | 0},${100 + (q * 900) % 60 | 0},${0.75})`; ctx.fillRect(wx, wy, 80, 140);
    ctx.fillStyle = 'rgba(40,20,20,.5)'; ctx.fillRect(wx, wy, 80, 30 + (q * 1000) % 50); ctx.fillStyle = '#e0d4c0'; ctx.fillRect(wx + 38, wy, 4, 140); }
  if (S.mood !== 'day') { const on = (Math.sin(t * 2.3) > -0.85) && !(t % 4 > 3.1 && t % 4 < 3.25);   // neon diner sign
    ctx.save(); ctx.font = 'bold 120px Helvetica'; ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = on ? '#ff5aa0' : '#5a2a3a'; if (on) { ctx.shadowColor = '#ff3a8a'; ctx.shadowBlur = 40; } ctx.strokeText('DINER', 1250, 700); ctx.restore(); }
  if (S.mood === 'evening') { gymInRot(ctx); ctx.fillStyle = 'rgba(255,140,90,.12)'; ctx.fillRect(0, 0, W, H); }
}
function gymInShafts(ctx, t, S) {   // volumetric sun / street-light shafts through the windows, with dust
  const M = GYMIN_MOOD[S.mood], Sn = M.sun; if (!Sn) return; const D = Sn.D, dl = Math.hypot(...D), d = D.map(v => v / dl), zW = GYM_IN.zW;
  const col = Sn.c.map(v => Math.min(255, v * 255) | 0), a = 0.05 * Sn.I, hit = (x, y) => { const tt = (900 - y) / d[1]; return [x + d[0] * tt, 900, zW + d[2] * tt]; };
  gymInSoft(ctx, 8, 'lighter', c => { for (const w of GYM_IN.win) { const q = [[w.x0, w.y0], [w.x1, w.y0], [w.x1, w.y1], [w.x0, w.y1]].map(([x, y]) => [x, y, zW]), f = q.map(([x, y]) => hit(x, y));
    for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { gymInQuad(c, [q[i], q[j], f[j], f[i]]); c.fillStyle = `rgba(${col},${a})`; c.fill(); } } });
  gymInRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const w of GYM_IN.win) { const r = rng(7 + w.x0);
    for (let k = 0; k < 60; k++) { const u = r(), v = (r() + t * 0.01 * (0.5 + r())) % 1, x = lerp(w.x0, w.x1, u), y = lerp(w.y0, w.y1, r()), p = [x + d[0] * v * 700, y + d[1] * v * 700, zW + d[2] * v * 700]; if (p[1] > 900) continue;
      const sc = gymInScr(...p); ctx.beginPath(); ctx.arc(sc.x, sc.y, (1 + r() * 1.5) * sc.k, 0, 7); ctx.fillStyle = `rgba(${col},${0.4 * (0.4 + 0.6 * Math.sin(t + k) ** 2)})`; ctx.fill(); } }
  ctx.restore();
}

// ---------------------------------------------------------------- the set
function gymInBG(ctx, t, o = {}) {
  const mood = o.mood || 'evening'; GYM_IN.mood = mood; const S = gymInBuild(mood);
  if (o.top) return gymInTopBG(ctx, t, o, S);
  GYM_IN.Ey = o.horizon ?? (o.low ? 1000 : 540);
  const Yc = gymCamY(), cy = GYM_IN.FL - GYM_IN.RH, camX = CAM.x;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0e0a0c'; ctx.fillRect(0, 0, W, H);
  // far group: city, stairwell, ceiling, walls, far floor, the back of the ring
  gymInCity(ctx, t, S);
  gymInAt(ctx, 0, 0, GYM_IN.zW + 260); ctx.drawImage(S.corr.c, -1200, 200, 1000, 720);
  if (Yc > GYM_IN.CEIL) gymInSurf(ctx, S.ceil);
  const zSplit = 260;
  if (Yc < 900) gymInSurf(ctx, S.floor, { a0: zSplit });
  gymInReveals(ctx, S);
  gymInSurf(ctx, S.back);
  if (camX > GYM_IN.xL) gymInSurf(ctx, S.left);
  if (camX < GYM_IN.xR) gymInSurf(ctx, S.right);
  gymInWallLive(ctx, t, S, o);
  gymInDoor(ctx, t, o.door ?? 0, S);
  gymInFurniture(ctx, t, S);
  if (Yc < cy) gymInSurf(ctx, S.canvas, { a0: 545, n: 2 });
  gymInRingSide(ctx, 'back', S);
  for (const i of [0]) { gymInBulb(ctx, t, i, S, 'shade'); }
  gymInRot(ctx); ctx.fillStyle = GYMIN_MOOD[mood].haze || 'rgba(120,80,60,.07)'; ctx.fillRect(-100, -100, W + 200, H + 200);   // air between us and the far wall
  // depth of field: the closer the shot, the softer the room behind the figures
  const bl = o.dof ?? (0.8 + Math.max(0, CAM.z - 1) * 4.5);
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.filter = `blur(${bl}px)`; tg.drawImage(ctx.canvas, 0, 0); tg.filter = 'none';
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(tmpC, 0, 0);
  // near group (sharp)
  if (Yc < 900) gymInSurf(ctx, S.floor, { a1: zSplit + 2, n: 36 });
  // flicker: the door bulb dims its pool
  const f0 = gymInBulbFlicker(0, t); if (f0 < 0.98 && GYMIN_MOOD[mood].bulbs[0]) { const b = GYM_IN.bulbs[0], c = gymInScr(b.x, 900, b.z), e = gymInScr(b.x, 900, b.z - 300); gymInRot(ctx);
    ctx.save(); ctx.translate(c.x, c.y); ctx.scale(1, Math.max(0.05, Math.abs(e.y - c.y) / (300 * c.k))); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 420 * c.k); g.addColorStop(0, `rgba(8,4,4,${(1 - f0) * 0.7})`); g.addColorStop(1, 'rgba(8,4,4,0)'); ctx.fillStyle = g; ctx.fillRect(-420 * c.k, -420 * c.k, 840 * c.k, 840 * c.k); ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(8,4,4,${(1 - f0) * 0.12})`; ctx.fillRect(0, 0, W, H); }
  if (o.bag !== false) gymInBagShadow(ctx, t, o, S);
  // ring: skirts, canvas, steps
  if (camX < 1115) gymInSurf(ctx, S.apL);
  if (camX > 2385) gymInSurf(ctx, S.apR);
  gymInSurf(ctx, S.apF);
  if (Yc < cy) gymInSurf(ctx, S.canvas, { a1: 547, n: 24 });
  gymInRingSide(ctx, 'sides', S);
  gymInRingSide(ctx, 'backPosts', S);   // side ropes run into the back posts' pads
  { const St = GYM_IN.steps; [[1062, 831, 1115], [1036, 854, 1062], [1010, 877, 1036]].forEach(([sx, sy, ex], i) => gymInBox(ctx, [sx, ex, sy, 900, St.z0, St.z1], { f: [95, 62, 36], t: [175, 125, 80], s: [120, 80, 48] }, S, 'step' + i, { lw: 1.4 })); }
  { const St = GYM_IN.steps; for (const [sx, sy] of [[1010, 877], [1036, 854], [1062, 831]]) { const a = gymInScr(sx + 6, sy, St.z0 + 20), b = gymInScr(sx + 6, sy, St.z1 - 20);   // worn tread centres
    gymInRot(ctx); ctx.strokeStyle = 'rgba(255,225,185,.18)'; ctx.lineWidth = 10 * a.k; line2(ctx, a.x + 8 * a.k, a.y, b.x + 8 * b.k, b.y); } }
  gymInStool(ctx, S);
  gymInShafts(ctx, t, S);
  for (const i of [1, 3, 4, 2]) gymInBulb(ctx, t, i, S, 'shade');
  if (o.bag !== false) gymInBag(ctx, t, o);
  for (const i of [0, 1, 3, 4, 2]) gymInBulb(ctx, t, i, S, 'light');
  if (!(o.ropesFG ?? true)) gymInRingSide(ctx, 'front', S);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function gymInFG(ctx, t, o = {}) {
  const S = gymInBuild(o.mood || GYM_IN.mood || 'evening');
  if (o.top) return gymInTopFG(ctx, t, o, S);
  if (o.ropesFG ?? true) gymInRingSide(ctx, 'front', S);
  if (o.fgProps !== false) { gymInAt(ctx, 650, 900, -430); ctx.drawImage(S.fgProps.c, -600, -320, 1200, 360); gymInAt(ctx, -1500, 900, -470); ctx.drawImage(S.fgProps.c, -600, -320, 1200, 360); }
  // the near bulb, out of focus, with its glow
  const i = 5, L = GYM_IN.bulbs[i], on = GYMIN_MOOD[S.mood].bulbs[i] * gymInBulbFlicker(i, t), p = gymInScr(L.x, L.y, L.z);
  if (p.y > -250 && p.x > -400 && p.x < W + 400) { gymInSoft(ctx, 7 * p.k, 'source-over', ctx => { gymInRot(ctx); const b = GYM_IN.base; ctx.beginPath(); ctx.moveTo(p.x - 12 * p.k, p.y - 60 * p.k); ctx.quadraticCurveTo(p.x - 16 * p.k, p.y - 32 * p.k, p.x - 54 * p.k, p.y); ctx.lineTo(p.x + 54 * p.k, p.y); ctx.quadraticCurveTo(p.x + 16 * p.k, p.y - 32 * p.k, p.x + 12 * p.k, p.y - 60 * p.k); ctx.closePath(); ctx.fillStyle = '#1e2a24'; ctx.fill();
    ctx.fillRect(p.x - 2 * p.k, p.y - 600 * p.k, 4 * p.k, 545 * p.k); });
    if (on > 0.05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p.x, p.y + 6 * p.k, 4, p.x, p.y + 6 * p.k, 260 * p.k); g.addColorStop(0, `rgba(255,235,190,${0.8 * on})`); g.addColorStop(0.2, `rgba(255,190,120,${0.25 * on})`); g.addColorStop(1, 'rgba(255,170,100,0)'); ctx.fillStyle = g; ctx.fillRect(p.x - 300 * p.k, p.y - 300 * p.k, 600 * p.k, 600 * p.k); ctx.restore(); } }
  // near dust, big and soft
  gymInRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(66);
  for (let k = 0; k < 16; k++) { const x = (r() * W * 1.4 + t * (6 + r() * 10) - (CAM.x - 960) * 1.4) % (W * 1.4), y = (r() * H + Math.sin(t * 0.5 + k) * 30 + t * 4) % H, rr = 3 + r() * 6;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(255,225,185,${0.12 + 0.1 * Math.sin(t + k) ** 2})`); g.addColorStop(1, 'rgba(255,225,185,0)'); ctx.fillStyle = g; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------------------------------------------------------------- top-down plan view (o.top): X = world x, Y = 900 - z
function gymInTopBuild(S) {
  if (S.top) return S.top;
  S.top = cacheLayer(3500, 1400, -720, 60, 0.9, 0, x => {
    x.fillStyle = '#16100e'; x.fillRect(-720, 60, 3500, 1400);
    x.save(); x.translate(-700, 900 + 700); x.scale(1, -1); x.drawImage(S.floor.img, 0, 0, 3450, 1436); x.restore();   // baked lit floor, z flipped
    x.save(); x.translate(1115, 900 + 185); x.scale(1, -1); x.fillStyle = 'rgba(10,5,5,.55)'; x.filter = 'blur(14px)'; x.fillRect(-12, -14, 1294, 810); x.filter = 'none'; x.drawImage(S.canvas.img, 0, 0, 1270, 780); x.restore();
    x.strokeStyle = GL; x.lineWidth = 3; x.strokeRect(1115, 305, 1270, 780);
    // ropes from above: three ropes stack into one taped line per side, posts with pads
    const R = GYM_IN.ring, Y = z => 900 - z;
    for (const [ax, az, bx, bz] of [[R.x0, R.z0, R.x1, R.z0], [R.x0, R.z1, R.x1, R.z1], [R.x0, R.z0, R.x0, R.z1], [R.x1, R.z0, R.x1, R.z1]]) {
      x.strokeStyle = 'rgba(10,5,5,.35)'; x.lineWidth = 22; x.filter = 'blur(6px)'; line2(x, ax + 14, Y(az) + 10, bx + 14, Y(bz) + 10); x.filter = 'none';
      for (const [w, c] of [[16, GL], [12, '#cfc6b0'], [4, 'rgba(255,245,225,.7)']]) { x.strokeStyle = c; x.lineWidth = w; line2(x, ax, Y(az), bx, Y(bz)); } }
    for (const [px, pz, c] of [[R.x0, R.z0, '#b84038'], [R.x1, R.z0, '#ddd8cc'], [R.x0, R.z1, '#3a50a8'], [R.x1, R.z1, '#ddd8cc']]) { x.fillStyle = 'rgba(10,5,5,.5)'; x.beginPath(); x.roundRect(px - 22, Y(pz) - 18, 52, 52, 12); x.fill();
      x.fillStyle = grad(x, px - 26, Y(pz) - 26, px + 26, Y(pz) + 26, [[0, '#fff'], [0.3, c], [1, '#1a1010']]); x.beginPath(); x.roundRect(px - 26, Y(pz) - 26, 52, 52, 12); x.fill(); x.strokeStyle = GL; x.lineWidth = 2.5; x.stroke(); }
    const St = GYM_IN.steps; [[1010, 0.75], [1036, 0.85], [1062, 0.95]].forEach(([sx, l]) => { x.fillStyle = `rgba(${160 * l | 0},${110 * l | 0},${70 * l | 0},1)`; x.fillRect(sx, Y(St.z1), St.x1 - sx, St.z1 - St.z0); x.strokeStyle = GL; x.lineWidth = 2; x.strokeRect(sx, Y(St.z1), St.x1 - sx, St.z1 - St.z0); });
    // back wall band: wall top in shadow, window reveals, sills, radiators below the sills
    x.fillStyle = grad(x, 0, 70, 0, 164, [[0, '#2a2220'], [1, '#4a3a30']]); x.fillRect(-720, 60, 3500, 104);
    x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(-720, 158, 3500, 10);
    for (const w of GYM_IN.win) { x.fillStyle = '#7a8aa0'; x.fillRect(w.x0, 90, w.x1 - w.x0, 50); x.fillStyle = grad(x, 0, 130, 0, 180, [[0, '#efe6d0'], [1, '#a89878']]); x.fillRect(w.x0 - 34, 138, w.x1 - w.x0 + 68, 36); x.strokeStyle = GL; x.lineWidth = 2; x.strokeRect(w.x0 - 34, 138, w.x1 - w.x0 + 68, 36);
      x.fillStyle = '#8a8682'; x.fillRect(w.x0 + 10, 174, w.x1 - w.x0 - 20, 18); for (let fx = w.x0 + 10; fx < w.x1 - 10; fx += 22) { x.fillStyle = '#5a5652'; x.fillRect(fx, 174, 3, 18); } }
    // radio on the sill (the dial glows live)
    const rx = GYM_IN.radio.x; x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(rx - 56, 146, 124, 40); x.fillStyle = grad(x, 0, 140, 0, 176, [[0, '#8a5a32'], [1, '#4a2a14']]); x.beginPath(); x.roundRect(rx - 60, 140, 120, 34, 8); x.fill(); x.strokeStyle = GL; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#c8b48a'; x.fillRect(rx - 52, 146, 50, 20); x.strokeStyle = '#ccc'; x.lineWidth = 2.5; line2(x, rx + 40, 150, rx + 140, 120);
    // bench, duffel, towel, mop bucket, cooler, speed-bag board, door
    x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(452, 172, 390, 60); x.fillStyle = grad(x, 0, 164, 0, 234, [[0, '#7a5030'], [0.5, '#b08050'], [1, '#6a4428']]); x.fillRect(440, 164, 380, 66); x.strokeStyle = GL; x.lineWidth = 2; x.strokeRect(440, 164, 380, 66);
    x.fillStyle = '#2a3a5a'; x.beginPath(); x.roundRect(460, 170, 150, 56, 22); x.fill(); x.stroke(); x.fillStyle = '#e8e2d6'; x.fillRect(670, 168, 80, 62); x.strokeRect(670, 168, 80, 62);
    x.fillStyle = '#e0b020'; x.beginPath(); x.roundRect(-440, 180, 90, 80, 10); x.fill(); x.stroke(); x.fillStyle = '#5a5a5a'; x.fillRect(-430, 190, 40, 30);
    x.fillStyle = '#d8d4cc'; x.fillRect(2440, 164, 120, 86); x.strokeRect(2440, 164, 120, 86); x.fillStyle = '#5a90d0'; x.beginPath(); x.arc(2500, 207, 34, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#6a4428'; x.fillRect(230, 164, 200, 86); x.strokeRect(230, 164, 200, 86);
    x.fillStyle = '#3a2a1e'; x.fillRect(-720, 60, 20, 1400); x.fillRect(2750, 60, 30, 1400);
    // the stool
    x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.arc(GYM_IN.stool.x + 10, 908, 40, 0, 7); x.fill();
    x.fillStyle = grad(x, 1036, 866, 1104, 934, [[0, '#d8a070'], [1, '#6a4428']]); x.beginPath(); x.arc(GYM_IN.stool.x, 900, 34, 0, 7); x.fill(); x.strokeStyle = GL; x.lineWidth = 2; x.stroke();
  });
  return S.top;
}
function gymInTopBG(ctx, t, o, S) {
  const T = gymInTopBuild(S); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#100a0a'; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 1); putLayer(ctx, T);
  // door from above: leaf swings into the room
  const D = GYM_IN.door, a = clamp(o.door ?? 0, 0, 1) * 1.45, w = D.x1 - D.x0; ctx.save(); ctx.translate(D.x0, 164); ctx.rotate(a);
  ctx.fillStyle = '#3a5a46'; ctx.fillRect(0, -10, w, 12); ctx.strokeStyle = GL; ctx.lineWidth = 2; ctx.strokeRect(0, -10, w, 12); ctx.restore();
  // radio dial glow
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rx = GYM_IN.radio.x + 20, gl = 0.8 + 0.2 * Math.sin(t * 3.1); const g = ctx.createRadialGradient(rx, 158, 2, rx, 158, 60); g.addColorStop(0, `rgba(255,170,80,${0.5 * gl})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(rx - 60, 98, 120, 120); ctx.restore();
  // bag from above: swings, its shadow under it
  const B = GYM_IN.bagAt(t, o), bx = B.x, by = 900 - Math.sin(gymInBagAngle(t * 0.83 + 1, o)) * 120;
  ctx.save(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(10,4,4,.55)'; ctx.beginPath(); ctx.ellipse(bx + 30, by + 26, 62, 58, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.arc(bx, by, 54, 0, 7); ctx.fillStyle = grad(ctx, bx - 54, by - 54, bx + 54, by + 54, [[0, '#d07060'], [0.4, '#8a2a24'], [1, '#2a0a08']]); ctx.fill(); ctx.strokeStyle = GL; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(bx, by, 40, 0, 7); ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(40,10,10,.6)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#9a9a9a'; ctx.beginPath(); ctx.arc(bx, by, 9, 0, 7); ctx.fill(); ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.stroke();
  // light pools flicker
  const f0 = gymInBulbFlicker(0, t); if (f0 < 0.98) { const b = GYM_IN.bulbs[0]; const g2 = ctx.createRadialGradient(b.x, 900 - b.z, 0, b.x, 900 - b.z, 400); g2.addColorStop(0, `rgba(8,4,4,${(1 - f0) * 0.7})`); g2.addColorStop(1, 'rgba(8,4,4,0)'); ctx.fillStyle = g2; ctx.fillRect(b.x - 400, 500 - b.z, 800, 800); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function gymInTopFG(ctx, t, o, S) {   // pendant shades between the camera and the floor: out of focus, glowing at the rim
  const M = GYMIN_MOOD[S.mood], P = i => { const L = GYM_IN.bulbs[i]; return worldToScreen(L.x, 900 - L.z, 1.45); }, k = 1 + (CAM.z - 1) * 1.45;
  gymInSoft(ctx, 12 * k, 'source-over', c => { for (let i = 0; i < 5; i++) { const p = P(i), on = M.bulbs[i] * gymInBulbFlicker(i, t); c.setTransform(0.25, 0, 0, 0.25, 0, 0);
    c.beginPath(); c.arc(p.x, p.y, 58 * k, 0, 7); c.fillStyle = on > 0.05 ? `rgba(255,205,140,${0.8 * on})` : '#3a3a36'; c.fill();
    c.beginPath(); c.arc(p.x, p.y, 50 * k, 0, 7); c.fillStyle = grad(c, p.x - 50 * k, p.y - 50 * k, p.x + 50 * k, p.y + 50 * k, [[0, '#5a7a66'], [0.5, '#2c4236'], [1, '#121c16']]); c.fill();
    c.beginPath(); c.arc(p.x, p.y, 11 * k, 0, 7); c.fillStyle = '#1a1a1a'; c.fill(); } });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const p = P(i), on = M.bulbs[i] * gymInBulbFlicker(i, t); if (on <= 0.05) continue; const g = ctx.createRadialGradient(p.x, p.y, 45 * k, p.x, p.y, 140 * k);
    g.addColorStop(0, `rgba(255,200,130,${0.3 * on})`); g.addColorStop(1, 'rgba(255,170,100,0)'); ctx.fillStyle = g; ctx.fillRect(p.x - 140 * k, p.y - 140 * k, 280 * k, 280 * k); }
  ctx.restore();
}
function gymInLight(o = {}) {
  const mood = o.mood || 'evening';
  if (mood === 'day') Object.assign(LIT, { lamp: { x: 600, y: 300 }, rays: 0.35, key: [200, 215, 245], rim: [235, 240, 255], backL: [255, 190, 140], backR: [140, 180, 255], backK: 0.5, falloff: 0.7 });
  else if (mood === 'night') Object.assign(LIT, { lamp: { x: 860, y: 420 }, rays: 0.6, key: [255, 170, 100], rim: [255, 205, 150], backL: [255, 120, 80], backR: [110, 150, 255], backK: 0.8, falloff: 1.2 });
  else Object.assign(LIT, { lamp: { x: 860, y: 420 }, rays: 0.55, key: [255, 180, 110], rim: [255, 214, 160], backL: [255, 130, 90], backR: [150, 140, 255], backK: 0.6, falloff: 1 });
  if (o.top) LIT.rays = 0;
}
