// =================== c03 set classroom: a school classroom in daylight (prefix cls) ===================
// NEEDS set_home.js loaded before it (the shared perspective-room toolkit homeR*).
// Clutter list (an ordinary state-school classroom, from how real ones look):
//  room: ~10 m x 6.5 m, 3 m ceiling, suspended ceiling tiles with fluorescent tube fittings in rows (one tube over the door
//    flickers), walls painted two-tone (pale sage above, a darker washable green band below a wooden dado rail), scuffed
//    skirting; grey-green linoleum tiles in a checker, chair-leg scrapes, a dropped pencil, paper bits, a wet-wipe.
//  back wall (corridor side), left to right: the door (wire-glass panel, a kick plate, a fire-door sign, a light-switch panel
//    and a fire-alarm call point), a waste bin, a cork notice board (timetable, a lunch menu, a fire-drill map, kids' drawings),
//    a wall clock, coat hooks with jackets and backpacks, grey steel lockers with stickers, a periodic table and a "READING
//    CORNER" banner, a bookshelf with a globe and a plant.
//  left wall (front of the class): the green chalkboard with a ledge, chalk and a duster, today's date and a sum, a projector
//    screen rolled up above it, the teacher's desk with papers, a mug and a laptop.
//  right wall: tall windows (aluminium frames, opening top lights, blinds rolled up), radiators under them, a plant and a
//    paper model on the sill; outside: a tree in leaf, the brick school wing across the yard, sky.
//  furniture: pupils' desks (beech-laminate top on a grey steel frame, a book shelf under the top) with plastic shell chairs
//    (orange, blue, green) in a grid facing the chalkboard (pupils face -x); bags hang on the chairs, books, pencil cases and
//    water bottles on the desks. ONE desk stands alone against the back wall next to the door.
// Light: daylight from the right windows (sun shafts across the floor and desks, baked with the shadows of every desk and chair
//  of the default layout), cool fluorescent fill from the ceiling, AO under desks and along walls. Live: the tube over the door
//  flickers, dust in the shafts, the tree outside sways, the clock's second hand, a paper on the notice board flutters.
// WORLD (1 m = 230 px, the film's own scale; F = townFig(..., p.x, p.y, SA * p.k), F.par = p.par with p = clsPlace(x, z)):
//  floor y 900, ceiling y 210, back wall z 760 (s 0.54), left wall x -200 (chalkboard z 80..560, y 420..680), right wall x 2150
//  (windows z 30..300 and 360..640, y 300..690), nearest floor z -520. Door on the back wall: x -40..180, y 420..900.
//  LONE desk (Kirito's): CLS.lone = { x: 330, z: 610 } (desk top x 250..410, z 560..670, top y 728); his chair at x ~460 facing -x.
//  class grid CLS.desks: x 760, 1160, 1560, 1960 (desk centre) by z 40, 290, 540; a chair stands at x + 105 (the pupil sits
//  there facing -x, seat y 800 = 0.43 m). Desk: 160 wide (x), 110 deep (z), top y 728 (0.75 m).
// API
//  clsBG(ctx, t, o)   room, windows, walls, ceiling (NO desks: draw them with clsDesk / clsChair in depth order with the people).
//  clsFG(ctx, t, o)   blurred near desk corner + chair back, dust in the shafts.
//  clsLight(o) sets LIT. clsPlace(x, z, y = 900). clsDesk(ctx, t, x, z, o) (o.items false = bare top; o.id for the light cache).
//  clsChair(ctx, t, x, z, o) (o.col 0..2, o.tilt = drag tilt 0..0.2 lifts the front legs; back rail top y 702 = 0.86 m).
//  clsFurniture(ctx, t, zMin, zMax, o) draws the default grid desks + chairs whose depth is in [zMin, zMax) back to front
//    (o.skip = desk ids to leave out, o.skipChair = ids whose chair is left out, o.chairs = { id: {dx, dz, tilt, bag} } overrides).
//  clsItems(ctx, t, o) -> the same furniture as depth items [{ z, draw }] to merge with people (see shots_home.js hmClsDraw).  options o: flick (tube flicker, default 1), dof px.
const CLS = {
  room: { Dc: 900, Ey: 540, FL: 900, CEIL: 210, xL: -200, xR: 2150, zW: 760, zN: -520, U: 1 },
  door: { x0: -40, x1: 180, y0: 420 },
  lone: { x: 330, z: 610 },
  desk: { w: 160, d: 110, top: 728 },
  desks: [], S: null,
};
for (const [i, x] of [760, 1160, 1560, 1960].entries()) for (const [j, z] of [40, 290, 540].entries()) CLS.desks.push({ id: `d${i}${j}`, x, z, col: (i * 3 + j) % 3 });
const clsPlace = (x, z, y) => homeRPlace(CLS.room, x, z, y);
const clsWinRects = [[30, 300, 300, 690], [360, 640, 300, 690]];
function clsOcc() {
  const B = [], D = CLS.desk;
  const desk = (x, z) => { B.push([x - D.w / 2, x + D.w / 2, D.top, D.top + 12, z - D.d / 2, z + D.d / 2], [x - D.w / 2 + 6, x + D.w / 2 - 6, D.top + 12, D.top + 50, z - D.d / 2 + 10, z + D.d / 2 - 6]);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.push([x + a * (D.w / 2 - 8) - 4, x + a * (D.w / 2 - 8) + 4, D.top, 900, z + b * (D.d / 2 - 8) - 4, z + b * (D.d / 2 - 8) + 4]); };
  const chair = (x, z) => { B.push([x - 45, x + 45, 795, 805, z - 42, z + 42], [x + 40, x + 50, 702, 800, z - 38, z + 38]); };
  for (const d of CLS.desks) { desk(d.x, d.z); chair(d.x + 105, d.z); }
  desk(CLS.lone.x, CLS.lone.z); chair(CLS.lone.x + 130, CLS.lone.z);
  B.push([-200, 160, 690, 900, 160, 380]);   // teacher's desk
  B.push([1380, 1780, 380, 900, 700, 760]);  // lockers
  return B;
}
const CLS_M = { id: 'c', amb: [0.42, 0.44, 0.47],
  pts: [[300, 100], [300, 450], [1000, 100], [1000, 450], [1700, 100], [1700, 450], [60, 650]].map(([x, z]) => ({ x, y: 216, z, c: [0.92, 0.98, 1.05], I: 0.22, r: 300, r0: 40000, occ: false, mask: (dx, dy) => homeSm(0.1, 0.6, dy) })),
  win: [{ plane: 'x', c: 2150, rects: clsWinRects.map(r => [...r, 1]), D: [-1, 0.5, 0.18], col: [1.15, 1.0, 0.82], I: 0.85, soft: 10 }] };
function clsPaintFloor(x) {   // u = x, v = z: lino tiles in a checker, scuffs, chair-leg scrapes
  const r = rng(91);
  for (let u = -260; u < 2200; u += 76) for (let v = -560; v < 800; v += 76) { const k = ((u + v) / 76) % 2 ? 0 : 1, tone = 0.95 + r() * 0.08;
    x.fillStyle = k ? `rgb(${150 * tone | 0},${160 * tone | 0},${150 * tone | 0})` : `rgb(${128 * tone | 0},${140 * tone | 0},${132 * tone | 0})`; x.fillRect(u, v, 76, 76);
    x.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 6; i++) x.fillRect(u + r() * 70, v + r() * 70, 2 + r() * 6, 2); }
  x.strokeStyle = 'rgba(60,70,64,.35)'; x.lineWidth = 1.2; for (let u = -260; u < 2200; u += 76) line2(x, u, -560, u, 800); for (let v = -560; v < 800; v += 76) line2(x, -260, v, 2200, v);
  for (let i = 0; i < 160; i++) { x.strokeStyle = `rgba(40,40,40,${0.1 + r() * 0.2})`; x.lineWidth = 1 + r() * 2; const sx = -200 + r() * 2350, sz = -500 + r() * 1250, a = (r() - 0.5) * 0.6; x.beginPath(); x.moveTo(sx, sz); x.lineTo(sx + Math.cos(a) * (20 + r() * 60), sz + Math.sin(a) * 10); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.ellipse(900, 0, 900, 260, 0, 0, 7); x.fill();   // polish sheen down the aisle
  x.fillStyle = '#e8d84a'; x.save(); x.translate(560, -120); x.rotate(0.6); x.fillRect(-30, -3, 60, 6); x.fillStyle = '#e8a0a0'; x.fillRect(30, -3, 8, 6); x.restore();   // pencil
  x.fillStyle = 'rgba(240,240,236,.9)'; for (const [a, b, c] of [[1300, -260, 0.3], [380, 380, -0.5], [1820, 700, 0.1]]) { x.save(); x.translate(a, b); x.rotate(c); x.fillRect(-14, -10, 28, 20); x.restore(); }
}
function clsPaintBack(x) {   // u = x, v = y
  x.fillStyle = '#c9d6c0'; x.fillRect(-220, 200, 2400, 720); x.fillStyle = '#6f8f78'; x.fillRect(-220, 640, 2400, 260); x.fillStyle = '#8a6a48'; x.fillRect(-220, 630, 2400, 14); x.fillStyle = '#e8e4d8'; x.fillRect(-220, 870, 2400, 30);
  const r = rng(92); for (let i = 0; i < 260; i++) { x.fillStyle = r() < 0.5 ? 'rgba(60,70,60,.06)' : 'rgba(255,255,255,.08)'; x.fillRect(-200 + r() * 2350, 220 + r() * 660, 10 + r() * 40, 2 + r() * 4); }
  for (let i = 0; i < 30; i++) { x.fillStyle = 'rgba(40,40,40,.18)'; x.fillRect(-200 + r() * 2350, 660 + r() * 200, 8 + r() * 20, 2); }   // chair-back scuffs
  // notice board
  x.save(); x.translate(300, 380); x.fillStyle = '#b8895a'; x.fillRect(0, 0, 500, 230); x.strokeStyle = '#7a5a3a'; x.lineWidth = 10; x.strokeRect(0, 0, 500, 230);
  const pap = [[20, 20, 120, 90, '#f4f2ea', 'TIMETABLE'], [160, 14, 90, 120, '#fff6c8', 'MENU'], [270, 24, 110, 80, '#e8f0ff', 'FIRE DRILL'], [396, 20, 86, 100, '#ffe0e0', ''], [40, 130, 100, 80, '#f0fff0', ''], [170, 150, 90, 70, '#fff', ''], [290, 120, 180, 96, '#f4f2ea', 'CLASS 7B']];
  for (const [a, b, w, h, c, s] of pap) { x.save(); x.translate(a + w / 2, b + h / 2); x.rotate((r() - 0.5) * 0.12); x.fillStyle = c; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = 'rgba(40,50,90,.5)'; for (let k = 0; k < h / 14 - 2; k++) x.fillRect(-w / 2 + 8, -h / 2 + 22 + k * 12, w - 16 - (k % 3) * 10, 3);
    x.fillStyle = '#c03030'; x.font = '700 12px sans-serif'; x.textAlign = 'center'; if (s) x.fillText(s, 0, -h / 2 + 14); x.fillStyle = ['#e04040', '#4080e0', '#40a040'][Math.floor(r() * 3)]; x.beginPath(); x.arc(0, -h / 2 + 3, 5, 0, 7); x.fill(); x.restore(); }
  x.fillStyle = '#4a8ad0'; x.beginPath(); x.arc(70, 170, 18, 0, 7); x.fill(); x.fillStyle = '#e0c030'; x.beginPath(); x.arc(196, 186, 16, 0, 7); x.fill(); x.fillStyle = '#40a050'; x.fillRect(180, 196, 40, 14);   // kids' drawings
  x.restore();
  // fire-door sign, switch panel, alarm call point by the door
  x.fillStyle = '#2a8a4a'; x.fillRect(10, 370, 120, 36); x.fillStyle = '#fff'; x.font = '700 16px sans-serif'; x.textAlign = 'center'; x.fillText('FIRE DOOR', 70, 394);
  x.fillStyle = '#eeeae0'; x.fillRect(200, 560, 40, 60); x.fillStyle = '#ccc'; x.fillRect(208, 570, 10, 18); x.fillRect(222, 570, 10, 18); x.fillStyle = '#d03030'; x.fillRect(200, 500, 36, 36); x.fillStyle = '#fff'; x.fillRect(208, 508, 20, 20);
  // coat hooks with jackets + backpacks
  x.fillStyle = '#5a4a3a'; x.fillRect(860, 470, 420, 18); const jc = ['#3a5a8a', '#8a3a3a', '#3a6a4a', '#d0a040', '#5a3a7a', '#2a2a32'];
  for (let i = 0; i < 6; i++) { const cx = 890 + i * 68; x.fillStyle = '#888'; x.beginPath(); x.arc(cx, 486, 5, 0, 7); x.fill(); x.fillStyle = jc[i]; x.beginPath(); x.moveTo(cx - 6, 488); x.quadraticCurveTo(cx - 36, 520, cx - 30, 620); x.lineTo(cx + 30, 620); x.quadraticCurveTo(cx + 34, 520, cx + 6, 488); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,.4)'; x.lineWidth = 2; x.stroke(); }
  // periodic table + banner
  x.save(); x.translate(1830, 300); x.fillStyle = '#f4f2ea'; x.fillRect(0, 0, 280, 170); const pc = ['#e0a0a0', '#a0c0e0', '#a0e0b0', '#f0e0a0', '#d0b0e0']; for (let a = 0; a < 18; a++) for (let b = 0; b < 7; b++) { if (b < 3 && a > 1 && a < 12) continue; x.fillStyle = pc[(a + b) % 5]; x.fillRect(8 + a * 14.5, 16 + b * 20, 12, 17); } x.restore();
  x.fillStyle = '#e8c040'; x.fillRect(1320, 250, 420, 50); x.fillStyle = '#7a3a1a'; x.font = '900 30px "Marker Felt", "Comic Sans MS", sans-serif'; x.fillText('READING CORNER', 1530, 286);
  // clock (the hands are live)
  x.fillStyle = '#fafaf6'; x.beginPath(); x.arc(1000, 330, 44, 0, 7); x.fill(); x.strokeStyle = '#222'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.fillRect(1000 + Math.cos(a) * 34 - 2, 330 + Math.sin(a) * 34 - 2, 4, 4); }
}
function clsPaintLeft(x) {   // u = z, v = y: chalkboard, screen, dado
  x.fillStyle = '#c9d6c0'; x.fillRect(-560, 200, 1360, 720); x.fillStyle = '#6f8f78'; x.fillRect(-560, 640, 1360, 260); x.fillStyle = '#8a6a48'; x.fillRect(-560, 630, 1360, 14); x.fillStyle = '#e8e4d8'; x.fillRect(-560, 870, 1360, 30);
  x.fillStyle = '#5a4030'; x.fillRect(64, 404, 512, 292); x.fillStyle = '#2f4a3a'; x.fillRect(76, 416, 488, 268);
  x.fillStyle = 'rgba(255,255,255,.08)'; const r = rng(93); for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(90 + r() * 460, 430 + r() * 240, 30 + r() * 50, 8 + r() * 10, r() * 3, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(240,240,230,.85)'; x.lineWidth = 3; x.font = '24px "Marker Felt", "Comic Sans MS", sans-serif'; x.fillStyle = 'rgba(240,240,230,.85)'; x.fillText('Tuesday 14th', 100, 450); x.fillText('3x + 5 = 20', 120, 520); x.fillText('x = ?', 150, 560);
  x.fillStyle = '#7a5a3a'; x.fillRect(64, 690, 512, 12); x.fillStyle = '#fff'; x.fillRect(200, 684, 24, 6); x.fillStyle = '#e8c0c0'; x.fillRect(240, 684, 18, 6); x.fillStyle = '#4a4a5a'; x.fillRect(400, 680, 50, 10);
  x.fillStyle = '#e8e8e8'; x.fillRect(80, 360, 480, 26); x.fillStyle = '#9a9a9a'; x.fillRect(80, 380, 480, 6);
}
function clsPaintRight(x) {   // u = z, v = y: window wall (glass is cut and drawn live), radiators painted
  x.fillStyle = '#c9d6c0'; x.fillRect(-560, 200, 1360, 720); x.fillStyle = '#6f8f78'; x.fillRect(-560, 640, 1360, 260); x.fillStyle = '#e8e4d8'; x.fillRect(-560, 870, 1360, 30);
  for (const [a, b] of clsWinRects) { x.fillStyle = '#e8ece8'; x.fillRect(a - 14, 286, b - a + 28, 418);
    x.fillStyle = '#d8d8d0'; x.fillRect(a, 740, b - a, 100); x.fillStyle = 'rgba(0,0,0,.18)'; for (let u = a + 8; u < b - 8; u += 16) x.fillRect(u, 744, 5, 92); }
}
function clsWallCut(x) { x.globalCompositeOperation = 'destination-out'; for (const [a, b, c, d] of clsWinRects) x.fillRect(a, c, b - a, d - c); x.globalCompositeOperation = 'source-over'; }
function clsPaintCeil(x) {   // u = x, v = z: suspended tiles, light fittings
  x.fillStyle = '#e4e6e0'; x.fillRect(-220, -560, 2400, 1360); x.strokeStyle = 'rgba(120,124,118,.6)'; x.lineWidth = 3;
  for (let u = -200; u < 2200; u += 120) line2(x, u, -560, u, 800); for (let v = -520; v < 800; v += 120) line2(x, -220, v, 2200, v);
  const r = rng(94); for (let i = 0; i < 400; i++) { x.fillStyle = 'rgba(100,100,90,.15)'; x.fillRect(-200 + r() * 2350, -540 + r() * 1300, 2, 2); }
  x.fillStyle = 'rgba(150,140,110,.25)'; x.beginPath(); x.ellipse(1400, 600, 60, 40, 0, 0, 7); x.fill();   // a water stain
}
function clsPaintOutside(x) {   // world coords on a plane at x = 2600 (u = z, v = y): sky, the school wing across the yard, a tree
  x.fillStyle = grad(x, 0, -200, 0, 900, [[0, '#8ab8e8'], [0.6, '#c4dcf0'], [1, '#e8eef0']]); x.fillRect(-900, -300, 2400, 1300);
  x.fillStyle = 'rgba(255,255,255,.85)'; for (const [a, b, w] of [[-300, 0, 200], [300, -60, 260], [900, 40, 180]]) { x.beginPath(); x.ellipse(a, b, w, w * 0.3, 0, 0, 7); x.ellipse(a + w * 0.4, b - w * 0.12, w * 0.6, w * 0.3, 0, 0, 7); x.fill(); }
  x.fillStyle = '#b8684a'; x.fillRect(-900, 330, 2400, 600); const r = rng(95);
  for (let v = 330; v < 930; v += 14) for (let u = -900 + ((v / 14) % 2) * 20; u < 1500; u += 40) { x.fillStyle = `rgba(${90 + r() * 40},${40 + r() * 20},${30},.25)`; x.fillRect(u, v, 38, 12); }
  for (let i = 0; i < 9; i++) { const u = -800 + i * 260; x.fillStyle = '#e8ece8'; x.fillRect(u, 420, 140, 180); x.fillStyle = '#5a7a9a'; x.fillRect(u + 8, 428, 124, 164); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(u + 8, 428, 50, 164); x.fillStyle = '#e8ece8'; x.fillRect(u + 66, 428, 6, 164); }
  x.fillStyle = '#7a8a7a'; x.fillRect(-900, 860, 2400, 80);
}
function clsBuild() {
  if (CLS.S) return CLS.S;
  const R = CLS.room; R.occ = clsOcc(); const M = CLS_M, S = { M, fl: {} };
  S.floor = homeRBake(R, { kind: 'H', c: 900, n: [0, -1, 0], ao: 'floor', u0: -200, u1: 2150, v0: -520, v1: 760, k: 0.55, res: 9 }, M, clsPaintFloor);
  S.back = homeRBake(R, { kind: 'Z', c: 760, n: [0, 0, -1], ao: 'back', u0: -200, u1: 2150, v0: 210, v1: 900, k: 0.7, res: 9 }, M, clsPaintBack);
  S.left = homeRBake(R, { kind: 'X', c: -200, n: [1, 0, 0], ao: 'left', u0: -520, u1: 760, v0: 210, v1: 900, k: 0.6, res: 10 }, M, clsPaintLeft);
  S.right = homeRBake(R, { kind: 'X', c: 2150, n: [-1, 0, 0], ao: 'right', u0: -520, u1: 760, v0: 210, v1: 900, k: 0.6, res: 10, after: clsWallCut }, M, clsPaintRight);
  S.ceil = homeRBake(R, { kind: 'H', c: 210, n: [0, 1, 0], ao: 'ceil', u0: -200, u1: 2150, v0: -520, v1: 760, k: 0.4, res: 14 }, M, clsPaintCeil);
  S.out = cacheLayer(2400, 1300, -900, -300, 0.35, 2.5, clsPaintOutside);
  CLS.S = S; return S;
}
// ---- live pieces ----
function clsOutside(ctx, t, R, S) {   // through the window wall: the outside plane at x 2600 + a tree swaying, glass, frames
  const Xo = 2600, fx = 2150;
  homeRRot(ctx); ctx.save();
  ctx.beginPath(); for (const [a, b, c, d] of clsWinRects) { const p = [[fx, c, a], [fx, c, b], [fx, d, b], [fx, d, a]].map(q => homeRScr(R, ...q)); ctx.moveTo(p[0].x, p[0].y); p.slice(1).forEach(q => ctx.lineTo(q.x, q.y)); ctx.closePath(); } ctx.clip();
  // the outside plane drawn with strips along z (it is an X-plane)
  const img = S.out.c, kk = S.out.k; for (let z = -300; z < 1500; z += 14) { const A = homeRScr(R, Xo, -300, z), B = homeRScr(R, Xo, -300, z + 14), Bt = homeRScr(R, Xo, 1000, z);
    ctx.drawImage(img, (z - S.out.ox) * kk, 0, 14 * kk, img.height, Math.min(A.x, B.x), A.y, Math.abs(B.x - A.x) + 0.8, Bt.y - A.y); }
  // tree in leaf, close outside the window (x 2350), sways
  const sw = Math.sin(t * 0.9) * 10 + Math.sin(t * 2.3) * 4;
  const tr = homeRScr(R, 2350, 900, 300), tt = homeRScr(R, 2350 + sw * 0.2, 200, 300), k = tr.k; ctx.strokeStyle = '#4a3624'; ctx.lineWidth = 34 * k; line2(ctx, tr.x, tr.y, tt.x, tt.y + 100 * k);
  const r = rng(96); for (let i = 0; i < 26; i++) { const z = 80 + r() * 520, y = 160 + r() * 360, p = homeRScr(R, 2350 + sw * (1 - y / 900), y, z), rr = (40 + r() * 70) * p.k;
    ctx.fillStyle = `rgb(${70 + r() * 40 | 0},${120 + r() * 50 | 0},${50 + r() * 30 | 0})`; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,200,.18)'; ctx.beginPath(); ctx.arc(p.x - rr * 0.3, p.y - rr * 0.3, rr * 0.6, 0, 7); ctx.fill(); }
  // glass: a pale sheen
  ctx.fillStyle = 'rgba(230,240,255,.12)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  // frames: mullions + transoms + sill (as thin boxes)
  for (const [a, b, c, d] of clsWinRects) { const fr = (pts) => { homeRQuad(ctx, R, pts); ctx.fillStyle = '#e8ecea'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = HOME_LINE; ctx.stroke(); };
    for (const z of [a, (a + b) / 2, b]) fr([[fx, c, z - 6], [fx, c, z + 6], [fx, d, z + 6], [fx, d, z - 6]]);
    for (const y of [c, 420, d]) fr([[fx, y - 6, a], [fx, y - 6, b], [fx, y + 6, b], [fx, y + 6, a]]);
    homeRBox(ctx, R, CLS.S, [fx - 40, fx, d, d + 12, a - 14, b + 14], { f: [220, 220, 214], t: [235, 235, 230], s: [190, 190, 184] }, 'sill' + a, { lw: 1 });
    if (a < 100) { const p = homeRScr(R, fx - 22, d, a + 60), q = p.k; homeRRot(ctx); ctx.fillStyle = '#b05a3a'; ctx.fillRect(p.x - 16 * q, p.y - 30 * q, 32 * q, 30 * q); ctx.fillStyle = '#3a8a4a'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(p.x + (i - 2.5) * 9 * q, p.y - 50 * q - (i % 2) * 14 * q, 9 * q, 22 * q, (i - 2.5) * 0.3, 0, 7); ctx.fill(); } } }
}
function clsShafts(ctx, t, R) {   // sun shafts through the windows: soft quads from the window into the room, dust in them
  homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const D = [-1, 0.5, 0.18];
  const hit = (y, z) => { const L = (900 - y) / D[1]; return [2150 + D[0] * L, 900, z + D[2] * L]; };
  for (const [a, b, c, d] of clsWinRects) { const pts = [[2150, c, a], [2150, c, b], hit(c, b), hit(c, a)].map(q => homeRScr(R, ...q));
    const g2 = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[3].x, pts[3].y); g2.addColorStop(0, 'rgba(255,240,200,.13)'); g2.addColorStop(1, 'rgba(255,240,200,.02)'); ctx.fillStyle = g2; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.filter = 'blur(6px)'; ctx.fill(); ctx.filter = 'none'; }
  const r = rng(97); for (let i = 0; i < 90; i++) { const v = (r() + t * (0.006 + r() * 0.01)) % 1, z = 30 + r() * 600, x = 2100 - v * 1300, y = 320 + v * 500 + Math.sin(t * 0.7 + i) * 10, p = homeRScr(R, x, y, z);
    ctx.fillStyle = `rgba(255,240,210,${0.25 + r() * 0.4})`; ctx.beginPath(); ctx.arc(p.x, p.y, (0.8 + r() * 1.4) * p.k, 0, 7); ctx.fill(); }
  ctx.restore();
}
function clsCeilLive(ctx, t, R, S, o) {   // fluorescent fittings: diffusers, the tube over the door flickers
  for (const [x, z] of [[300, 100], [300, 450], [1000, 100], [1000, 450], [1700, 100], [1700, 450], [60, 650]]) {
    const door = x === 60, fl = door ? clsFlick(t, o) : 1;
    homeRBox(ctx, R, S, [x - 150, x + 150, 210, 226, z - 40, z + 40], { f: [200, 204, 206], t: [220, 224, 226], s: [180, 184, 186] }, 'lf' + x + z, { lw: 1, t: false, edge: false });
    homeRQuad(ctx, R, [[x - 140, 226, z - 32], [x + 140, 226, z - 32], [x + 140, 226, z + 32], [x - 140, 226, z + 32]]); ctx.fillStyle = `rgba(${235 + 20 * fl | 0},${240 + 15 * fl | 0},255,1)`; ctx.fill();
    if (fl > 0.2) { const p = homeRScr(R, x, 228, z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; homeRad(ctx, p.x, p.y, 220 * p.k, [[0, `rgba(230,240,255,${0.3 * fl})`], [1, 'rgba(230,240,255,0)']], 0.35); ctx.restore(); }
    else { homeRQuad(ctx, R, [[x - 140, 226, z - 32], [x + 140, 226, z - 32], [x + 140, 226, z + 32], [x - 140, 226, z + 32]]); ctx.fillStyle = 'rgba(90,96,104,.75)'; ctx.fill(); }
  }
}
function clsFlick(t, o) { if ((o.flick ?? 1) <= 0) return 1; const f = Math.floor(t * 30), r = rng(f * 7 + 3)(); const burst = (t % 2.7) < 0.5; return burst ? (r < 0.45 ? 0.1 : 1) : (r < 0.03 ? 0.4 : 1); }
function clsDoor(ctx, t, R, S, o) {   // classroom door on the back wall: wire-glass panel, kick plate, handle; frame
  const D = CLS.door, zW = R.zW;
  for (const [a, b, c, d] of [[D.x0 - 20, D.x0, D.y0 - 20, 900], [D.x1, D.x1 + 20, D.y0 - 20, 900], [D.x0 - 20, D.x1 + 20, D.y0 - 20, D.y0]]) homeRBox(ctx, R, S, [a, b, c, d, zW - 6, zW], { f: [120, 130, 140], t: [140, 150, 160], s: [90, 100, 110] }, 'cdf' + a + c, { lw: 1 });
  const L = homeRFaceL(R, S, 'cdl', [[70, 450, zW - 4], [70, 880, zW - 4]], [0, 0, -1], S.M);
  homeRQuad(ctx, R, [[D.x0, D.y0, zW - 3], [D.x1, D.y0, zW - 3], [D.x1, 900, zW - 3], [D.x0, 900, zW - 3]]); { const a = homeRScr(R, 70, D.y0, zW), b = homeRScr(R, 70, 900, zW); ctx.fillStyle = grad(ctx, 0, a.y, 0, b.y, [[0, homeRGB([96, 130, 170], L[0])], [1, homeRGB([96, 130, 170], L[1])]]); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = HOME_LINE; ctx.stroke(); }
  homeRQuad(ctx, R, [[D.x0 + 40, 470, zW - 4], [D.x1 - 40, 470, zW - 4], [D.x1 - 40, 640, zW - 4], [D.x0 + 40, 640, zW - 4]]); ctx.fillStyle = '#c8d8e0'; ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.stroke();
  { const a = homeRScr(R, D.x0 + 40, 470, zW - 4), b = homeRScr(R, D.x1 - 40, 640, zW - 4); homeRRot(ctx); ctx.save(); ctx.beginPath(); ctx.rect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.clip(); ctx.strokeStyle = 'rgba(80,90,100,.5)'; ctx.lineWidth = 1; const st = 7 * a.k; for (let x = a.x - 200; x < b.x; x += st) { line2(ctx, x, a.y, x + 200, b.y); } ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(a.x, a.y, (b.x - a.x) * 0.3, b.y - a.y); ctx.restore(); }
  homeRQuad(ctx, R, [[D.x0 + 4, 820, zW - 4], [D.x1 - 4, 820, zW - 4], [D.x1 - 4, 896, zW - 4], [D.x0 + 4, 896, zW - 4]]); ctx.fillStyle = '#a8acae'; ctx.fill();
  { const h = homeRScr(R, D.x1 - 30, 690, zW - 10), k = h.k; homeRRot(ctx); ctx.fillStyle = '#c8c8c8'; ctx.beginPath(); ctx.roundRect(h.x - 30 * k, h.y - 5 * k, 36 * k, 10 * k, 4 * k); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 1.2; ctx.stroke(); }
  // waste bin next to the door
  homeRBox(ctx, R, S, [196, 246, 820, 900, 700, 748], { f: [60, 90, 150], t: [40, 50, 60], s: [44, 70, 120] }, 'bin', { lw: 1.2 });
  // the clock's hands (painted face on the wall)
  { const p = homeRScr(R, 1000, 330, zW - 1), k = p.k; homeRRot(ctx); const sec = t * Math.PI / 30 + 1.1, mn = 0.9, hr = 2.7; wl(ctx, 4 * k, '#222'); line2(ctx, p.x, p.y, p.x + Math.cos(hr) * 22 * k, p.y + Math.sin(hr) * 22 * k); wl(ctx, 3 * k, '#222'); line2(ctx, p.x, p.y, p.x + Math.cos(mn) * 32 * k, p.y + Math.sin(mn) * 32 * k); wl(ctx, 1.4 * k, '#c03030'); line2(ctx, p.x, p.y, p.x + Math.cos(sec) * 36 * k, p.y + Math.sin(sec) * 36 * k); }
  // a sheet on the notice board flutters (draught from the door)
  { const p = homeRScr(R, 696, 600, zW - 2), k = p.k, f = Math.sin(t * 3.1) * 0.5 + 0.5; homeRRot(ctx); ctx.fillStyle = '#f8f6ee'; ctx.beginPath(); ctx.moveTo(p.x, p.y - 60 * k); ctx.lineTo(p.x + 70 * k, p.y - 60 * k); ctx.lineTo(p.x + 70 * k + f * 6 * k, p.y - 4 * k * f); ctx.lineTo(p.x + f * 4 * k, p.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.stroke(); }
}
function clsBackFurniture(ctx, t, R, S) {   // lockers, bookshelf with globe + plant, teacher's desk at the board
  homeRBox(ctx, R, S, [1380, 1780, 380, 900, 700, 760], { f: [140, 150, 160], t: [160, 170, 180], s: [110, 120, 130] }, 'lock');
  for (let i = 0; i < 5; i++) { const a = homeRScr(R, 1380 + i * 80, 380, 700), b = homeRScr(R, 1380 + i * 80 + 80, 900, 700); homeRRot(ctx); ctx.strokeStyle = 'rgba(30,30,40,.6)'; ctx.lineWidth = 1.5 * a.k; ctx.strokeRect(a.x + 2, a.y + 2, b.x - a.x - 4, b.y - a.y - 4);
    for (const y of [420, 432, 444]) { const p = homeRScr(R, 1380 + i * 80 + 20, y, 699), q = homeRScr(R, 1380 + i * 80 + 60, y, 699); line2(ctx, p.x, p.y, q.x, q.y); }
    ctx.fillStyle = ['#e04a4a', '#4a8ae0', '#e0c040', '#40b060', '#b060c0'][i]; const s2 = homeRScr(R, 1380 + i * 80 + 40, 560 + (i % 2) * 60, 699); ctx.beginPath(); ctx.arc(s2.x, s2.y, 9 * a.k, 0, 7); ctx.fill(); }
  homeRBox(ctx, R, S, [1820, 2100, 640, 900, 680, 760], { f: [150, 110, 70], t: [170, 130, 90], s: [120, 86, 54] }, 'shelf');
  { homeRRot(ctx); const bc = ['#c04040', '#3a6ab0', '#e0b040', '#4a9a5a', '#e06a30', '#8a5ab0', '#2a2a3a']; for (let i = 0; i < 14; i++) { const a = homeRScr(R, 1830 + i * 18, 700 + (i % 3) * 4, 682), b = homeRScr(R, 1846 + i * 18, 760, 682); ctx.fillStyle = bc[i % 7]; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); }
    for (let i = 0; i < 12; i++) { const a = homeRScr(R, 1836 + i * 20, 790 + (i % 2) * 6, 682), b = homeRScr(R, 1852 + i * 20, 850, 682); ctx.fillStyle = bc[(i + 3) % 7]; ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); }
    const gp = homeRScr(R, 1900, 590, 720), k = gp.k; ctx.fillStyle = '#4a8ad0'; ctx.beginPath(); ctx.arc(gp.x, gp.y, 40 * k, 0, 7); ctx.fill(); ctx.fillStyle = '#5ab060'; ctx.beginPath(); ctx.ellipse(gp.x - 10 * k, gp.y - 8 * k, 16 * k, 22 * k, 0.4, 0, 7); ctx.ellipse(gp.x + 18 * k, gp.y + 12 * k, 12 * k, 10 * k, 0, 0, 7); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 2 * k; ctx.beginPath(); ctx.arc(gp.x, gp.y, 40 * k, 0, 7); ctx.stroke(); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 4 * k; ctx.beginPath(); ctx.arc(gp.x, gp.y, 48 * k, -2.2, 1.2); ctx.stroke(); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(gp.x - 4 * k, gp.y + 46 * k, 8 * k, 14 * k); ctx.fillRect(gp.x - 20 * k, gp.y + 58 * k, 40 * k, 6 * k);
    const pp = homeRScr(R, 2040, 640, 720); ctx.fillStyle = '#b05a3a'; ctx.fillRect(pp.x - 18 * k, pp.y - 34 * k, 36 * k, 34 * k); ctx.fillStyle = '#3a8a4a'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(pp.x + (i - 3) * 10 * k, pp.y - 56 * k - (i % 2) * 16 * k, 9 * k, 24 * k, (i - 3) * 0.35, 0, 7); ctx.fill(); } }
  // teacher's desk by the board (left, near the camera side)
  homeRBox(ctx, R, S, [-200, 160, 690, 712, 160, 380], { f: [150, 110, 70], t: [176, 134, 92], s: [120, 86, 54] }, 'tdt');
  homeRBox(ctx, R, S, [-60, 160, 712, 900, 170, 380], { f: [130, 96, 60], t: [150, 110, 70], s: [104, 74, 46] }, 'tdp');
  homeRBox(ctx, R, S, [-150, -30, 650, 690, 240, 330], { f: [240, 240, 236], t: [250, 250, 248], s: [210, 210, 206] }, 'tpap', { lw: 1 });
  homeRBox(ctx, R, S, [40, 120, 650, 690, 220, 290], { f: [50, 50, 56], t: [70, 70, 80], s: [40, 40, 44] }, 'tlap', { lw: 1 });
}
// pupils' furniture: a desk (top, frame, shelf, items) and a plastic shell chair
const CLS_CHAIR = [[[230, 110, 50], [250, 130, 70], [190, 86, 36]], [[60, 110, 190], [80, 130, 210], [44, 86, 150]], [[70, 150, 90], [90, 170, 110], [50, 120, 70]]];
function clsDesk(ctx, t, x, z, o = {}) {
  const R = CLS.room, S = clsBuild(), D = CLS.desk, w = D.w / 2, d = D.d / 2, id = o.id || 'dk', metal = { f: [110, 116, 124], t: [130, 136, 144], s: [90, 96, 104] };
  for (const [a, b] of [[-1, 1], [1, 1]]) homeRBox(ctx, R, S, [x + a * (w - 8) - 4, x + a * (w - 8) + 4, D.top + 12, 900, z + b * (d - 8) - 4, z + b * (d - 8) + 4], metal, id + 'dlb', { lw: 1, edge: false });
  homeRBox(ctx, R, S, [x - w + 6, x + w - 6, D.top + 30, D.top + 54, z - d + 10, z + d - 6], { f: [100, 106, 114], t: [120, 126, 134], s: [80, 86, 94] }, id + 'dsh', { lw: 1, edge: false });
  for (const [a, b] of [[-1, -1], [1, -1]]) homeRBox(ctx, R, S, [x + a * (w - 8) - 4, x + a * (w - 8) + 4, D.top + 12, 900, z + b * (d - 8) - 4, z + b * (d - 8) + 4], metal, id + 'dlf', { lw: 1, edge: false });
  homeRBox(ctx, R, S, [x - w, x + w, D.top, D.top + 12, z - d, z + d], { f: [196, 160, 112], t: [222, 192, 146], s: [170, 136, 92] }, id + 'dtop', { lw: 1.3 });
  if (o.items === false) return;
  const r = rng((x * 7 + z * 13) | 0), kind = Math.floor(r() * 4);
  if (kind !== 3) homeRBox(ctx, R, S, [x - 50, x + 30, D.top - 10, D.top, z - 30, z + 34], { f: [r() * 200 | 0, 80, 140], t: [220, 220, 210], s: [120, 60, 90] }, id + 'book', { lw: 0.8 });
  if (kind === 1 || kind === 2) homeRBox(ctx, R, S, [x + 30, x + 66, D.top - 12, D.top, z - 10, z + 6], { f: [60, 60, 140], t: [80, 80, 160], s: [40, 40, 100] }, id + 'pcase', { lw: 0.8 });
  if (kind === 2 || kind === 0) { const p = homeRScr(R, x - 66, D.top, z + 20), b = homeRScr(R, x - 66, D.top - 46, z + 20), k = p.k; homeRRot(ctx); ctx.fillStyle = 'rgba(120,180,230,.75)'; ctx.fillRect(p.x - 7 * k, b.y, 14 * k, p.y - b.y); ctx.fillStyle = '#2a6ab0'; ctx.fillRect(p.x - 6 * k, b.y - 6 * k, 12 * k, 7 * k); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 1; ctx.strokeRect(p.x - 7 * k, b.y, 14 * k, p.y - b.y); }
}
function clsChair(ctx, t, x, z, o = {}) {   // shell chair; the back is on the +x side (the pupil faces -x; o.flip: back on -x, faces +x); o.tilt lifts the front (-x) legs when dragged
  const R = CLS.room, S = clsBuild(), C = CLS_CHAIR[o.col ?? 0], tl = o.tilt || 0, lift = tl * 120, metal = [100, 104, 110], id = o.id || 'ch';
  const yS = 800 - lift * 0.5;
  for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const xx = x + a * 36, zz = z + b * 34, top = yS + 6, bot = 900 - ((o.flip ? a > 0 : a < 0) ? lift : 0); homeRBox(ctx, R, S, [xx - 3, xx + 3, top, bot, zz - 3, zz + 3], metal, id + 'cl', { lw: 0.8, edge: false }); }
  homeRBox(ctx, R, S, [x - 44, x + 44, yS - 2, yS + 8, z - 40, z + 40], { f: C[0], t: C[1], s: C[2] }, id + 'cs' + (o.col ?? 0), { lw: 1.2 });
  const fx = o.flip ? -1 : 1, bx0 = o.flip ? x - 48 : x + 38;
  homeRBox(ctx, R, S, [bx0, bx0 + 10, yS - 98, yS - 34, z - 36, z + 36], { f: C[0], t: C[1], s: C[2] }, id + 'cb' + (o.col ?? 0), { lw: 1.2 });
  for (const zz of [z - 26, z + 26]) homeRBox(ctx, R, S, [x + 43 * fx - 3, x + 43 * fx + 3, yS - 34, yS, zz - 3, zz + 3], metal, id + 'cbp', { lw: 0.8, edge: false });
    if (o.bag) { const p = homeRScr(R, x + 52, yS - 90, z), k = p.k; homeRRot(ctx); ctx.fillStyle = o.bag; ctx.beginPath(); ctx.roundRect(p.x - 4 * k, p.y, 34 * k, 90 * k, 10 * k); ctx.fill(); ctx.strokeStyle = HOME_LINE; ctx.lineWidth = 1.6 * k; ctx.stroke(); }
}
function clsFurniture(ctx, t, zMin, zMax, o = {}) {
  const L = CLS.desks.filter(d => d.z >= zMin && d.z < zMax && !(o.skip || []).includes(d.id)).sort((a, b) => b.z - a.z || a.x - b.x);
  for (const d of L) { const c = (o.chairs || {})[d.id] || {}; if (!(o.skipChair || []).includes(d.id)) clsChair(ctx, t, d.x + 105 + (c.dx || 0), d.z + (c.dz || 0), { col: d.col, tilt: c.tilt, bag: c.bag, id: 'c' + d.id }); clsDesk(ctx, t, d.x, d.z, { id: d.id }); }
}
function clsItems(ctx, t, o = {}) {   // default grid as depth-sorted items: each desk with its chair (chair first, the pupil faces -x away from the back)
  return CLS.desks.filter(d => !(o.skip || []).includes(d.id)).map(d => ({ z: d.z, draw: () => { const c = (o.chairs || {})[d.id] || {};
    if (!(o.skipChair || []).includes(d.id)) clsChair(ctx, t, d.x + 105 + (c.dx || 0), d.z + (c.dz || 0), { col: d.col, tilt: c.tilt, bag: c.bag, id: 'c' + d.id }); clsDesk(ctx, t, d.x, d.z, { id: d.id }); } }));
}
function clsBG(ctx, t, o = {}) {
  const R = CLS.room, S = clsBuild(); R.Ey = o.horizon ?? 540; const Yc = homeRCamY(R);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#7a8a80'; ctx.fillRect(0, 0, W, H);
  if (CAM.x < R.xR) clsOutside(ctx, t, R, S);
  if (Yc > R.CEIL) homeRSurf(ctx, R, S.ceil);
  if (Yc < 900) homeRSurf(ctx, R, S.floor, { a0: 400 });
  homeRSurf(ctx, R, S.back);
  if (CAM.x > R.xL) homeRSurf(ctx, R, S.left);
  if (CAM.x < R.xR) homeRSurf(ctx, R, S.right);
  clsCeilLive(ctx, t, R, S, o);
  clsDoor(ctx, t, R, S, o);
  clsBackFurniture(ctx, t, R, S);
  homeRDOF(ctx, o.dof ?? (0.7 + Math.max(0, CAM.z - 1) * 4));
  if (Yc < 900) homeRSurf(ctx, R, S.floor, { a1: 402 });
  // the flickering tube over the door: its pool on the floor and wall dims with it
  const f = clsFlick(t, o); if (f < 0.98) { const c = homeRScr(R, 60, 900, 650); homeRRot(ctx); ctx.save(); ctx.translate(c.x, c.y); ctx.scale(1, 0.3); const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, 420 * c.k); g2.addColorStop(0, `rgba(10,16,24,${(1 - f) * 0.35})`); g2.addColorStop(1, 'rgba(10,16,24,0)'); ctx.fillStyle = g2; ctx.fillRect(-420 * c.k, -420 * c.k, 840 * c.k, 840 * c.k); ctx.restore(); }
  clsShafts(ctx, t, R);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function clsFG(ctx, t, o = {}) {
  const R = CLS.room;
  if (o.fg !== false) { const a = homeRScr(R, 1250, 728, -470), b = homeRScr(R, 300, 800, -500);   // near desk corner (right) and a chair back (left), out of focus
    homeRSoft(ctx, 14 * a.k, 'source-over', c => { homeRRot(c); const k = a.k; c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(a.x - 60 * k, a.y); c.lineTo(a.x + 400 * k, a.y - 10 * k); c.lineTo(a.x + 420 * k, a.y + 20 * k); c.lineTo(a.x - 50 * k, a.y + 24 * k); c.closePath(); c.fill(); c.fillStyle = '#707680'; c.fillRect(a.x - 40 * k, a.y + 24 * k, 12 * k, 400 * k);
      const kb = b.k; c.fillStyle = '#3a6ab4'; c.beginPath(); c.roundRect(b.x - 120 * kb, b.y - 170 * kb, 120 * kb, 150 * kb, 18 * kb); c.fill(); c.fillStyle = '#606670'; c.fillRect(b.x - 70 * kb, b.y - 20 * kb, 10 * kb, 300 * kb); });
  }
  homeRRot(ctx); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(98);
  for (let k = 0; k < 12; k++) { const x = (r() * W * 1.4 - t * (4 + r() * 6) + W * 2) % (W * 1.4), y = (r() * H + Math.sin(t * 0.5 + k) * 30 + t * 3) % H, rr = 3 + r() * 6;
    const g2 = ctx.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(255,245,220,${0.1 + 0.08 * Math.sin(t + k) ** 2})`); g2.addColorStop(1, 'rgba(255,245,220,0)'); ctx.fillStyle = g2; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function clsLight(o = {}) {   // daylight key from the right windows, cool fluorescent top, warm bounce
  Object.assign(LIT, { lamp: { x: 2300, y: 200 }, rays: 0, key: [255, 236, 200], rim: [255, 246, 225], backL: [190, 215, 255], backR: [255, 225, 180], backK: 0.45, falloff: 0.5 });
}
