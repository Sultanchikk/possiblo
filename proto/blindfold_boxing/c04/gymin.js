// =================== c04..c09 on the lead's gym_nana set (proto/blindfold_boxing/c02/set_gym_in.js, approved by the user) ===================
// The chunk shots keep their own small API (gymMood / gymLight / gymBG / gymFore / camOn); this file maps it onto gymIn*.
// Places (world x, z; GYM_IN convention: floor y 900 at z 0, 1 m ~ 230 px, par = 900 / (900 + z)):
//   apron front edge z -185 (seat y 810), ring x 1150..2350; open floor x -300..1100 at z 0; radio on window-2 sill (930, 700, z 736);
//   the dusty photo on the back wall at (1690..1770, 420..520, z 736).
const G4 = { mood: 'night', SEAT_Z: -185, KSEAT: 1260, NSEAT: 1620, RADIO: { x: 930, y: 700, z: 736 }, PHOTO: { x: 1730, y: 470, z: 736, w: 80, h: 100 } };
function gymMood(m) { G4.mood = m; }
function gymLight() { gymInLight({ mood: G4.mood }); }
// a seated or standing spot: figure origin at the seat / feet, scale and parallax from the depth
function spot(x, z, y = null, onRing = false) { const p = gymInPlace(x, z, onRing); const q = y == null ? p : Object.assign(p, { y: gymInP(x, y, z).y }); return q; }
function placeFig(F, x, z, y = null, base = 400) { const p = spot(x, z, y); return Object.assign(F, { x: p.x, y: p.y, s: base * p.k * (F.kScale ?? 1), par: p.par, footY: p.y }); }
// the background: everything behind the figures; o.radioSharp draws the vector radio over the painted one (for close-ups)
function gymBG(ctx, t, o = {}) {
  const mood = G4.mood;
  gymInBG(ctx, t, Object.assign({ mood, ropesFG: o.ropesFG ?? false, bag: o.bag === undefined ? undefined : o.bag }, o.dof != null ? { dof: o.dof } : {}, o.gin || {}));
  const r = gymInScr(G4.RADIO.x, G4.RADIO.y, G4.RADIO.z);
  if (o.radioSharp) radioVec(ctx, r.x, r.y, r.k, Object.assign({ t }, o.radio || {}));
  return { radio: P(r.x - 23 * r.k, r.y - 33 * r.k), knob: P(r.x + 44 * r.k, r.y - 20 * r.k), k: r.k };
}
function gymFore(ctx, t, o = {}) { gymInFG(ctx, t, Object.assign({ mood: G4.mood }, o)); }
// the radio as vectors (same design as the painted one: wooden case, cloth grille, dial, two knobs, antenna), sharp at any zoom.
// x, y = bottom centre on screen, k = screen px per world unit. o.vol turns the right knob clockwise; o.shake buzzes it; o.glint lights the grille
function radioVec(ctx, x, y, k, o = {}) {
  const t = o.t ?? 0, sh = o.shake ? Math.sin(t * 90) * o.shake * 1.5 : 0, vol = o.vol ?? 0.6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x + sh * k, y); ctx.scale(k, k);
  ctx.fillStyle = 'rgba(15,8,5,.55)'; ctx.beginPath(); ctx.ellipse(5, 2, 72, 8, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#c8c8c8'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(40, -60); ctx.lineTo(110, -190); ctx.stroke(); ctx.fillStyle = '#ddd'; ctx.beginPath(); ctx.arc(110, -190, 3, 0, 7); ctx.fill();
  const body = c => c.roundRect(-60, -66, 120, 66, 10);
  ctx.fillStyle = grad(ctx, 0, -66, 0, 0, [[0, '#8a5a32'], [0.15, '#6a4022'], [1, '#3a2210']]); ctx.beginPath(); body(ctx); ctx.fill(); ctx.strokeStyle = '#1a1214'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip(); ctx.strokeStyle = 'rgba(40,20,8,.35)'; ctx.lineWidth = 0.7; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-60, -60 + i * 7); ctx.bezierCurveTo(-20, -63 + i * 7, 20, -57 + i * 7, 60, -61 + i * 7); ctx.stroke(); }   // wood grain
  ctx.fillStyle = 'rgba(255,220,170,.22)'; ctx.fillRect(-56, -64, 112, 3); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-60, -6, 120, 6); ctx.restore();
  ctx.fillStyle = '#c8b48a'; ctx.beginPath(); ctx.roundRect(-52, -56, 58, 46, 6); ctx.fill(); ctx.strokeStyle = 'rgba(90,70,40,.6)'; ctx.lineWidth = 1; for (let gx = -50; gx < 6; gx += 4) { ctx.beginPath(); ctx.moveTo(gx, -54); ctx.lineTo(gx, -12); ctx.stroke(); }
  if (o.glint) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(${o.glint},.35)`; ctx.beginPath(); ctx.roundRect(-52, -56, 58, 46, 6); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#1a1410'; ctx.beginPath(); ctx.roundRect(12, -56, 40, 18, 3); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gl = 0.75 + 0.15 * Math.sin(t * 3.1); ctx.fillStyle = `rgba(255,190,110,${0.55 * gl})`; ctx.beginPath(); ctx.roundRect(14, -54, 36, 14, 2); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(40,20,8,.8)'; ctx.lineWidth = 0.8; for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(16 + i * 4, -53); ctx.lineTo(16 + i * 4, i % 4 ? -50 : -48); ctx.stroke(); }
  ctx.fillStyle = '#c4202e'; ctx.fillRect(16 + 32 * (o.needle ?? 0.55), -55, 1.4, 14);
  for (const [kx, a] of [[20, 0.6], [44, -Math.PI * 0.75 + vol * Math.PI * 1.5]]) { ctx.fillStyle = grad(ctx, kx - 7, 0, kx + 7, 0, [[0, '#d8d0c0'], [1, '#6a6050']]); ctx.beginPath(); ctx.arc(kx, -20, 7, 0, 7); ctx.fill(); ctx.strokeStyle = '#1a1214'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(kx, -20); ctx.lineTo(kx + Math.cos(a) * 6, -20 + Math.sin(a) * 6); ctx.stroke(); }
  ctx.restore();
}
// the dusty photo as vectors over the painted one (sharp in the push-in); glare + dust keep her face unreadable until c13
function photoVec(ctx, t, o = {}) {
  const P0 = G4.PHOTO, c = gymInScr(P0.x, P0.y, P0.z), k = c.k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(c.x, c.y); ctx.scale(k, k); ctx.translate(-40, -50);
  ctx.fillStyle = 'rgba(15,8,5,.4)'; ctx.fillRect(4, 6, 80, 100); ctx.fillStyle = grad(ctx, 0, 0, 80, 100, [[0, '#4a3020'], [1, '#2a1a10']]); ctx.fillRect(0, 0, 80, 100); ctx.fillStyle = '#d8c8a8'; ctx.fillRect(8, 8, 64, 84);
  ctx.save(); ctx.beginPath(); ctx.rect(12, 12, 56, 76); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, 12, 0, 88, [[0, '#b8a888'], [1, '#6a5a48']]); ctx.fillRect(12, 12, 56, 76);
  ctx.strokeStyle = 'rgba(60,50,40,.4)'; ctx.lineWidth = 0.8; for (const yy of [52, 60, 68]) { ctx.beginPath(); ctx.moveTo(12, yy); ctx.lineTo(68, yy + 2); ctx.stroke(); }   // ropes behind her
  ctx.fillStyle = '#2a2018'; ctx.beginPath(); ctx.arc(40, 36, 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(35, 33); ctx.quadraticCurveTo(28, 40, 30, 50); ctx.quadraticCurveTo(33, 42, 37, 38); ctx.fill();   // head + ponytail
  ctx.fillStyle = '#e0d8c8'; ctx.beginPath(); ctx.moveTo(33, 44); ctx.lineTo(47, 44); ctx.lineTo(46, 66); ctx.lineTo(34, 66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2a2018'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(34, 46); ctx.lineTo(26, 30); ctx.moveTo(46, 46); ctx.lineTo(54, 30); ctx.stroke();
  ctx.strokeStyle = '#3a3028'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(25, 30); ctx.quadraticCurveTo(40, 20, 55, 30); ctx.stroke(); ctx.fillStyle = '#c8b890'; ctx.beginPath(); ctx.ellipse(40, 24, 7, 5, 0, 0, 7); ctx.fill();   // the belt over her head
  ctx.fillStyle = '#3a3430'; ctx.fillRect(35, 66, 4, 18); ctx.fillRect(42, 66, 4, 18);
  const r = rng(13); for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(${r() < 0.5 ? '255,255,250' : '40,36,30'},${r() * 0.14})`; ctx.fillRect(12 + r() * 56, 12 + r() * 76, 0.8, 0.8); }
  ctx.fillStyle = 'rgba(200,190,175,.4)'; ctx.fillRect(12, 12, 56, 76);
  const gl = o.glare ?? 0.7; ctx.fillStyle = `rgba(255,252,240,${0.5 * gl})`; ctx.beginPath(); ctx.ellipse(41, 36, 11, 9, -0.5, 0, 7); ctx.fill();   // glare over the face
  ctx.fillStyle = `rgba(255,255,255,${0.2 * gl})`; ctx.beginPath(); ctx.moveTo(8, 8); ctx.lineTo(40, 8); ctx.lineTo(8, 50); ctx.fill();
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(230,226,215,${0.2 + r() * 0.3})`; ctx.beginPath(); ctx.arc(12 + r() * 56, 12 + r() * 76, 0.3 + r() * 0.8, 0, 7); ctx.fill(); }
  if (o.reflect) o.reflect(ctx);
  ctx.restore(); ctx.restore();
  return c;
}
// camera aim: put the world point p (design coords on parallax layer f) at screen (sx, sy) with that layer zoomed to zr
function camOn(p, f, zr, sx = 960, sy = 540, rot = 0) { const z = 1 + (zr - 1) / f; const cx = p.x - (sx - 960) / zr, cy = p.y - (sy - 540) / zr; camTo({ x: 960 + (cx - 960) / f, y: 540 + (cy - 540) / f, z, rot }); }
// a figure's head in design coords and the camera framing on it (zr = zoom of the figure's own layer)
const headOf = F => figWorld(F, rigHead(F.pose));
function camHead(F, zr, sx = 960, sy = 480, rot = 0) { camOn(headOf(F), F.par ?? 1, zr, sx, sy, rot); }
