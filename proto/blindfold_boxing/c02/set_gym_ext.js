// =================== c02 set: gym_exterior (a narrow brick building: laundromat below, NANA'S BOXING upstairs), blue hour ===================
// Clutter list (from how a real corner-street laundromat with a walk-up gym above is built):
//  sky: blue-hour gradient (deep blue top, lilac, a last warm band at the horizon), first stars, a thin moon;
//  far skyline (par 0.25, hazy, low contrast): office towers with window grids, aircraft warning lights, a crane;
//  mid block (par 0.55): 3-5 storey roofs, water tank on legs, chimneys, AC units, antennas, the back of a billboard, lit windows,
//    a traffic signal at the junction with soft bokeh, distant car lights crossing, warm street haze;
//  wires: a timber utility pole far left, sagging wires (par 0.7) and close wires overhead (par 1.35, out of focus);
//  main building (par 1): weathered red brick in running bond with mortar, burnt and pale bricks, soot under the cornice, rain streaks
//    under every sill, efflorescence near the pavement; corbelled cornice with dentils; 3rd floor: two sash windows (one lit with
//    curtains, one dark with blinds and a plant), stone sills and lintels, a window AC unit; 2nd floor: the gym's steel loft window
//    (3 bays, small panes, one hopper open) with a warm bare bulb inside, heavy bag, posters, speed-bag platform, skipping rope;
//    the hand-painted wooden board "NANA'S BOXING" with two gooseneck lamps; shopfront: green-painted cornice, backlit fascia box
//    "LAUNDROMAT", aluminium storefront, tiled stall riser, glass door with push bar and hours decal, the green wooden stair door to
//    the gym with house number, mail slot and buzzer, the dryer vent hood with steam;
//  laundromat interior (par 0.97): cream tile wall, fluorescent tubes (one flickers), two stacked rows of front-loading dryers
//    with round glass doors and tumbling laundry, coin panels with red LEDs, price board, wall clock, notice board, folding table
//    with folded stacks and a basket, orange plastic chair, a lit detergent vending machine, a wire laundry cart;
//  neighbours: left a 1-storey dry cleaner with a striped awning and a roll-down shutter (corrugated, padlock, scratches), drainpipe;
//    right a 4-storey apartment building: stoop with steps and railing, lit transom, windows with curtains and one TV flicker, AC units,
//    a black fire escape with ladders;
//  pavement: concrete slabs in perspective, cracks, gum, stains, leaves, a drain grate, granite kerb, gutter, asphalt with grain;
//    a bin with bags against the wall; the warm light pool from the laundromat with mullion shadows; the cool pool of the street lamp;
//  foreground (par 1.15): street lamp post (LED head, stickers, a locked bicycle) and a fire hydrant, both out of focus.
// Live: steam from the vent (lit orange from below), tumbling laundry, a flickering tube, the bag swaying, a passing car's headlight
//  sweep, traffic light bokeh cycling, distant cars, aircraft lights, a TV flicker upstairs next door.
// Light: key = warm laundromat glow (pool on the pavement, uplight on the facade); cool blue-hour sky fill from above; a cool LED
//  street lamp front-left (cast shadows of sills, sign, fascia down-right on the brick); AO in every recess and corner.
//
// API (prefix gymExt):
//  gymExtBG(ctx, t, o)   o.top = view from the gym window down onto the pavement (s031); o.noWinFrame = skip the gym window frame
//                        (draw your figure, then gymExtWindowFrame); o.carT = time of the passing car sweep (default 1.2, every 7 s);
//                        o.dof = override background blur px; o.flicker = 0..1 strength of the tube flicker (default 1)
//  gymExtFG(ctx, t, o)   lamp post + hydrant + close wires (street), or the window sill, sign edge and steam (o.top);
//                        o.noWires, o.noLamp, o.noHydrant; o.signTop (top view: the sign edge enters from the top instead of the bottom)
//  gymExtLight(o)        sets LIT for the street (default), o.top, or o.inside (figure inside the gym window, under the bulb)
//  gymExtWindow()        gym window interior: world rect, par of the interior, floor line, screen rect for clipping
//  gymExtWindowFrame(ctx, t)  the gym window reveal, steel frame, glass reflections (draw after the figure inside)
// Volume: one vanishing point at eye level, GXVP = (100, 560) in world px; every box (sills, sign, fascia, AC units, fire escape,
//  steps, bin, vent) shows its underside/top and left end toward it, openings show their soffit + right reveal, the right neighbour
//  stands 50 px proud (its side wall shows), our building's deep left side wall recedes above the low neighbour, pavement joints converge.
// World (street views): pavement where feet stand y = 900; facade base y = 860; kerb y = 1010; laundromat window x 470..1250,
//  y 305..815; laundromat door x 1280..1430; gym stair door x 1480..1640; sign board x 540..1540, y -60..120; gym window
//  x 560..1520, y -560..-110 (frame 30 px back in the opening; interior floor y = -10, par 0.95); vent (425, 250).

const GX = { L: {}, built: false, topBuilt: false };
const GXD = '#0b0912';
function gxOp(x, op, a, fn) { x.save(); x.globalCompositeOperation = op; x.globalAlpha = a; fn(); x.restore(); }
function gxRad(x, cx, cy, r, stops, sy = 1) { x.save(); x.translate(cx, cy); x.scale(1, sy); const rg = x.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([o, c]) => rg.addColorStop(o, c)); x.fillStyle = rg; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); }
function gxRect(x, x0, y0, x1, y1, fill, line = 0) { x.beginPath(); x.rect(x0, y0, x1 - x0, y1 - y0); if (fill) { x.fillStyle = fill; x.fill(); } if (line) { wl(x, line, GXD); x.stroke(); } }
function gxRR(x, x0, y0, x1, y1, r, fill, line = 0) { x.beginPath(); x.roundRect(x0, y0, x1 - x0, y1 - y0, r); if (fill) { x.fillStyle = fill; x.fill(); } if (line) { wl(x, line, GXD); x.stroke(); } }
// soft box shadow (multiply-ish) cast by an object onto the wall
function gxShadow(x, x0, y0, x1, y1, dx, dy, blur, a) { x.save(); x.filter = `blur(${blur}px)`; x.fillStyle = `rgba(8,6,22,${a})`; x.fillRect(x0 + dx, y0 + dy, x1 - x0, y1 - y0); x.restore(); }
// ambient occlusion along the inside of a rectangle (recess)
function gxAO(x, x0, y0, x1, y1, d, a) {
  const s = [[x0, y0, x1, y0 + d, 0, y0, 0, y0 + d], [x0, y1 - d, x1, y1, 0, y1, 0, y1 - d], [x0, y0, x0 + d, y1, x0, 0, x0 + d, 0], [x1 - d, y0, x1, y1, x1, 0, x1 - d, 0]];
  for (const [a0, b0, a1, b1, gx0, gy0, gx1, gy1] of s) { x.fillStyle = grad(x, gx0, gy0, gx1, gy1, [[0, `rgba(8,5,20,${a})`], [1, 'rgba(8,5,20,0)']]); x.fillRect(a0, b0, a1 - a0, b1 - b0); }
}
// running-bond brick with mortar, per-brick tone, bevel, chips, burnt headers
function gxBrick(x, x0, y0, x1, y1, seed, pal) {
  const r = rng(seed), ch = pal.ch || 18, bw = pal.bw || 48;
  x.fillStyle = pal.mortar; x.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let y = y0, row = 0; y < y1; y += ch, row++) {
    for (let bx = x0 - (row % 2) * bw / 2; bx < x1; bx += bw) {
      const v = r(), c = pal.cols[Math.floor(r() * pal.cols.length)], k = 0.86 + r() * 0.22;
      x.fillStyle = c; x.globalAlpha = 1; x.fillRect(bx + 1.5, y + 1.5, bw - 3, ch - 3);
      x.fillStyle = v < 0.5 ? `rgba(255,240,220,${(k - 0.86) * 0.5})` : `rgba(10,5,10,${(1.08 - k) * 0.6})`; x.fillRect(bx + 1.5, y + 1.5, bw - 3, ch - 3);
      x.fillStyle = 'rgba(255,230,210,.16)'; x.fillRect(bx + 1.5, y + 1.5, bw - 3, 1.5);   // bevel: top lit, bottom dark
      x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(bx + 1.5, y + ch - 3, bw - 3, 1.5);
      if (r() < 0.08) { x.fillStyle = 'rgba(30,10,10,.35)'; x.fillRect(bx + 1.5, y + 1.5, bw - 3, ch - 3); }   // burnt brick
      if (r() < 0.06) { x.fillStyle = pal.mortar; x.beginPath(); x.arc(bx + r() * bw, y + (r() < 0.5 ? 2 : ch - 2), 3 + r() * 4, 0, 7); x.fill(); }   // chip
      if (r() < 0.25) { x.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.08})`; for (let i = 0; i < 3; i++) x.fillRect(bx + r() * bw, y + 2 + r() * (ch - 4), 2, 1.5); }   // pores
    }
  }
}
// grime streak below a ledge
function gxStreaks(x, x0, x1, y, len, seed, a = 0.22) { const r = rng(seed); for (let i = 0; i < (x1 - x0) / 14; i++) { const sx = x0 + r() * (x1 - x0), L = len * (0.3 + r() * 0.9), w = 4 + r() * 14;
  x.fillStyle = grad(x, 0, y, 0, y + L, [[0, `rgba(20,14,22,${a * (0.5 + r())})`], [1, 'rgba(20,14,22,0)']]); x.fillRect(sx, y, w, L); } }
// ---- imitation volume: one vanishing point at eye level, depth d (px toward the camera) scales a point away from it
const GXVP = { x: 100, y: 560 }, GXK = 1400;
const gxF = d => 1 + d / GXK;
const gxPt = (x, y, d) => { const f = gxF(d); return P(GXVP.x + (x - GXVP.x) * f, GXVP.y + (y - GXVP.y) * f); };
function gxPlane(c, d) { const f = gxF(d); c.translate(GXVP.x, GXVP.y); c.scale(f, f); c.translate(-GXVP.x, -GXVP.y); }   // paint into the plane at depth d
function gxQuad(x, a, b, c2, d2, fill) { x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.lineTo(c2.x, c2.y); x.lineTo(d2.x, d2.y); x.closePath(); x.fillStyle = fill; x.fill(); wl(x, 2.5, GXD); x.stroke(); }
// the side faces between a rect at depth d0 and the same rect at depth d1 (hidden faces end up under the front face)
function gxSides(x, x0, y0, x1, y1, d0, d1, col) {
  const A = (xx, yy) => gxPt(xx, yy, d0), B = (xx, yy) => gxPt(xx, yy, d1);
  gxQuad(x, A(x0, y0), A(x1, y0), B(x1, y0), B(x0, y0), col.top || col.side);
  gxQuad(x, A(x0, y1), A(x1, y1), B(x1, y1), B(x0, y1), col.bottom || col.side);
  gxQuad(x, A(x0, y0), A(x0, y1), B(x0, y1), B(x0, y0), col.left || col.side);
  gxQuad(x, A(x1, y0), A(x1, y1), B(x1, y1), B(x1, y0), col.right || col.side);
}
// a box standing out of the wall: sides, then the front painted in its own plane by front(x) (default flat fill)
function gxBox(x, x0, y0, x1, y1, d, col, front, d0 = 0) {
  gxSides(x, x0, y0, x1, y1, d0, d, col);
  x.save(); gxPlane(x, d); if (front) front(x); else gxRect(x, x0, y0, x1, y1, col.front, 3); x.restore();
}
// a recess (window, door): reveal faces inside the opening; content(x) is painted in the back plane, clipped to the opening
function gxRecess(x, x0, y0, x1, y1, d, col, content) {
  x.save(); x.beginPath(); x.rect(x0, y0, x1 - x0, y1 - y0); x.clip();
  if (content) { x.save(); gxPlane(x, -d); content(x); x.restore(); }
  gxSides(x, x0, y0, x1, y1, 0, -d, col);
  // AO where the reveal meets the back plane
  const i0 = gxPt(x0, y0, -d), i1 = gxPt(x1, y1, -d); x.save(); x.beginPath(); x.rect(i0.x, i0.y, i1.x - i0.x, i1.y - i0.y); x.clip(); gxAO(x, i0.x, i0.y, i1.x, i1.y, 16, 0.4); x.restore();
  x.restore(); wl(x, 3, GXD); x.strokeRect(x0, y0, x1 - x0, y1 - y0);
}
// stone sill / lintel: a real block (underside or top face + left end by perspective), drip shadow, pitting
function gxStone(x, x0, x1, y, h, top = 7, lit = 'rgba(200,215,255,.5)', d = 20) {
  gxShadow(x, x0 + 10, y + h - 2, x1 + 10, y + h + 12, 8, 8, 7, 0.6);
  gxBox(x, x0, y, x1, y + h, d, { top: '#cdbb9a', bottom: '#5a4a3e', left: '#8a7660', right: '#8a7660' }, c => {
    gxRect(c, x0, y, x1, y + h, grad(c, 0, y, 0, y + h, [[0, '#d8c6a6'], [1, '#9a8468']]), 3.5);
    c.fillStyle = lit; c.fillRect(x0 + 2, y + 2, x1 - x0 - 4, Math.max(2, top * 0.4));
    const r = rng(Math.floor(x0 + y)); for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(40,30,30,${0.08 + r() * 0.12})`; c.fillRect(x0 + r() * (x1 - x0), y + r() * h, 2 + r() * 6, 1.5); } });
}
// a sash window painted on the wall (not a hole): reveal, frame, glass, content
function gxSash(x, x0, y0, x1, y1, kind, seed) {
  const r = rng(seed);
  gxRecess(x, x0, y0, x1, y1, 26, { top: '#1c1418', bottom: '#5a4a44', left: '#2a2026', right: '#3a2c2e' }, c => {
    gxRect(c, x0, y0, x1, y1, kind === 'lit' ? grad(c, 0, y0, 0, y1, [[0, '#f2c27a'], [1, '#c0743a']]) : grad(c, 0, y0, 0, y1, [[0, '#2b3657'], [1, '#141725']]));
    if (kind === 'lit') { for (let i = 0; i < 9; i++) { const cx = x0 + (i + 0.5) * (x1 - x0) / 9; c.fillStyle = `rgba(150,60,40,${0.25 + (i % 2) * 0.18})`; c.fillRect(cx - 7, y0, 14, y1 - y0); }
      gxRad(c, (x0 + x1) / 2, y0 + 60, 140, [[0, 'rgba(255,240,200,.6)'], [1, 'rgba(255,240,200,0)']]);
      c.fillStyle = 'rgba(40,20,25,.55)'; c.beginPath(); c.ellipse(x0 + 70, y1 - 40, 26, 40, 0, 0, 7); c.fill(); }
    else if (kind === 'blind') { for (let y = y0 + 4; y < y0 + (y1 - y0) * 0.55; y += 12) { c.fillStyle = 'rgba(200,205,220,.55)'; c.fillRect(x0, y, x1 - x0, 7); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x0, y + 7, x1 - x0, 2); }
      c.fillStyle = '#1b2a1e'; for (let i = 0; i < 9; i++) { c.save(); c.translate(x1 - 70, y1 - 20); c.rotate(-1.6 + (r() - 0.5) * 1.8); c.beginPath(); c.ellipse(30, 0, 34, 9, 0, 0, 7); c.fill(); c.restore(); }
      gxRect(c, x1 - 92, y1 - 24, x1 - 48, y1, '#6a3a26'); }
    c.fillStyle = grad(c, x0, y0, x1, y1, [[0, 'rgba(150,170,230,.28)'], [0.45, 'rgba(150,170,230,.05)'], [0.5, 'rgba(200,210,255,.18)'], [0.6, 'rgba(150,170,230,.02)'], [1, 'rgba(150,170,230,.1)']]); c.fillRect(x0, y0, x1 - x0, y1 - y0);
    const my = (y0 + y1) / 2;
    wl(c, 12, '#d8d2c6'); c.strokeRect(x0 + 6, y0 + 6, x1 - x0 - 12, y1 - y0 - 12); line2(c, x0, my, x1, my); line2(c, (x0 + x1) / 2, y0, (x0 + x1) / 2, y1);
    wl(c, 3, 'rgba(0,0,0,.35)'); line2(c, x0 + 6, my + 7, x1 - 6, my + 7);
  });
  gxStone(x, x0 - 26, x1 + 26, y1 + 2, 22); gxStone(x, x0 - 14, x1 + 14, y0 - 32, 26, 0, 'rgba(0,0,0,0)', 14);
  gxStreaks(x, x0 - 20, x1 + 20, y1 + 30, 160, seed + 3);
}
// ---------------------------------------------------------------- street-view caches
function gxBuild() {
  if (GX.built) return; GX.built = true;
  // far skyline (par 0.25)
  GX.L.sky1 = cacheLayer(3400, 1400, -800, -500, 0.5, 2.5, x => {
    const r = rng(311);
    for (let i = 0; i < 40; i++) { const w = 70 + r() * 170, bx = -800 + i * 85 + r() * 40, top = 90 + r() * 220;
      x.fillStyle = grad(x, 0, top, 0, 900, [[0, '#46548a'], [1, '#5d6290']]); x.fillRect(bx, top, w, 1000);
      x.fillStyle = 'rgba(160,180,240,.25)'; x.fillRect(bx, top, 4, 1000);
      for (let yy = top + 16; yy < 700; yy += 18) for (let xx = bx + 8; xx < bx + w - 8; xx += 14) if (r() < 0.22) { x.fillStyle = r() < 0.7 ? 'rgba(255,215,150,.75)' : 'rgba(190,215,255,.7)'; x.fillRect(xx, yy, 6, 7); }
      if (r() < 0.25) { wl(x, 3, '#3a4676'); line2(x, bx + w / 2, top, bx + w / 2, top - 60 - r() * 60); } }
    wl(x, 5, '#3e4a7a'); line2(x, 300, 60, 300, 500); line2(x, 300, 60, 660, 60); line2(x, 300, 60, 160, 60); for (let i = 0; i < 14; i++) line2(x, 300 + i * 26, 60, 300 + i * 26 + 26, 70);   // tower crane
    x.fillStyle = grad(x, 0, 200, 0, 900, [[0, 'rgba(120,120,170,0)'], [1, 'rgba(170,140,160,.6)']]); x.fillRect(-800, 200, 3400, 700);   // haze
  });
  // mid block (par 0.55)
  GX.L.mid = cacheLayer(3600, 1500, -900, -350, 0.75, 1.6, x => {
    const r = rng(77);
    for (let i = 0, bx = -900; bx < 2700; i++) { const w = 160 + r() * 200, top = 130 + r() * 150, col = ['#272a44', '#2e2b40', '#24283c', '#302a3a'][i % 4];
      x.fillStyle = grad(x, 0, top, 0, 1100, [[0, col], [1, '#1a1a2a']]); x.fillRect(bx, top, w - 4, 1300);
      x.fillStyle = 'rgba(150,160,220,.2)'; x.fillRect(bx, top, w - 4, 6);   // sky-lit coping
      for (let yy = top + 26; yy < 1000; yy += 52) for (let xx = bx + 16; xx < bx + w - 30; xx += 38) { const l = r(); x.fillStyle = l < 0.3 ? 'rgba(255,200,130,.8)' : l < 0.36 ? 'rgba(140,180,255,.75)' : 'rgba(10,10,20,.5)'; x.fillRect(xx, yy, 15, 24); if (l < 0.3) { x.fillStyle = 'rgba(120,60,40,.4)'; x.fillRect(xx, yy, 5, 24); } }
      if (r() < 0.4) { gxRect(x, bx + 30, top - 30, bx + 70, top, '#22243a'); }   // AC / chimney
      if (i === 3) { const cx = bx + w / 2; wl(x, 6, '#1a1b2c'); for (const d of [-40, 40]) line2(x, cx + d, top, cx + d * 0.8, top - 90);
        x.fillStyle = '#3a3040'; x.fillRect(cx - 55, top - 200, 110, 115); x.beginPath(); x.moveTo(cx - 60, top - 200); x.lineTo(cx, top - 250); x.lineTo(cx + 60, top - 200); x.fill();
        for (let k = 0; k < 6; k++) { x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(cx - 55, top - 190 + k * 18, 110, 3); } }   // water tank
      if (i === 6) { wl(x, 5, '#1a1b2c'); x.strokeRect(bx + 20, top - 160, 260, 120); for (let k = 0; k < 6; k++) line2(x, bx + 20 + k * 52, top - 160, bx + 20 + k * 52, top); }   // billboard back
      bx += w; }
    x.fillStyle = grad(x, 0, 100, 0, 1100, [[0, 'rgba(255,170,110,0)'], [1, 'rgba(255,170,110,.35)']]); x.fillRect(-900, 100, 3600, 1000);   // street-glow haze
    x.fillStyle = 'rgba(70,80,140,.14)'; x.fillRect(-900, -350, 3600, 1500);   // atmospheric perspective
    // traffic signals at the junction
    for (const [tx, ty] of [[110, 300], [-260, 320]]) { wl(x, 7, '#141420'); line2(x, tx, ty, tx, ty + 600); gxRR(x, tx - 14, ty - 70, tx + 14, ty, 5, '#141420'); }
  });
  // facade (par 1): main + neighbours, lit, holes cut for glass
  GX.L.fac = cacheLayer(3800, 2700, -900, -1800, 1, 0, x => {
    const BR = { mortar: '#8f8580', cols: ['#9a4a3a', '#8a3f33', '#a65640', '#7d3a30', '#b0604a', '#93463a'] };
    const BR2 = { mortar: '#6f6b70', cols: ['#5a4d58', '#4d4450', '#62525a', '#554a55'], ch: 18, bw: 50 };
    // ---- right neighbour: stands 50 px proud of our facade, so its left side wall shows, receding to the vanishing point
    const DR = 50;
    gxQuad(x, P(1700, -1800), gxPt(1700, -1800, DR), gxPt(1700, 860, DR), P(1700, 860), '#3c323a');
    for (let y = -1800; y < 860; y += 18) { const q = gxPt(1700, y, DR); wl(x, 1.4, 'rgba(20,14,22,.55)'); line2(x, 1700, y, q.x, q.y); }
    { const q0 = gxPt(1700, -1800, DR), q1 = gxPt(1700, 860, DR); x.fillStyle = grad(x, 1700, 0, q0.x, 0, [[0, 'rgba(5,3,12,.55)'], [1, 'rgba(5,3,12,.1)']]); x.beginPath(); x.moveTo(1700, -1800); x.lineTo(q0.x, q0.y); x.lineTo(q1.x, q1.y); x.lineTo(1700, 860); x.fill(); }
    x.save(); gxPlane(x, DR);
    gxBrick(x, 1700, -1800, 2900, 860, 5, BR2);
    for (const wy of [[-1680, -1340], [-1000, -660], [-320, 20]]) [[1800, 2000], [2150, 2350], [2500, 2700]].forEach(([a, b], i) => gxSash(x, a, wy[0], b, wy[1], (i + wy[0]) % 3 === 0 ? 'lit' : (i === 1 ? 'blind' : 'dark'), a + wy[0]));
    gxShadow(x, 2160, 40, 2260, 100, 16, 30, 8, 0.5);
    gxBox(x, 2160, 40, 2260, 100, 60, { side: '#8a8680', bottom: '#4a4644', top: '#b8b4ac' }, c => { gxRect(c, 2160, 40, 2260, 100, '#c9c6c0', 3); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(2166, 48 + k * 8, 88, 3); } });
    // stoop: recessed door with a lit transom, three steps (top faces visible: below eye level), railings
    gxRecess(x, 1820, 300, 2060, 800, 60, { top: '#140e10', bottom: '#6a6260', left: '#241c20', right: '#3a2e30' }, c => {
      gxRect(c, 1820, 300, 2060, 800, '#2a2226');
      gxRect(c, 1850, 380, 2030, 800, grad(c, 0, 380, 0, 800, [[0, '#3a2018'], [1, '#22130e']]), 4); gxRect(c, 1870, 400, 2010, 580, '#1c0f0c', 3); gxRect(c, 1870, 600, 2010, 780, '#1c0f0c', 3);
      c.fillStyle = '#d8b060'; c.beginPath(); c.arc(2000, 600, 7, 0, 7); c.fill(); });
    for (let k = 0; k < 3; k++) { const y = 800 + k * 20; gxBox(x, 1800 - k * 14, y, 2080 + k * 14, y + 20, 30 + k * 30, { top: '#b8b0ae', side: '#6a6264' }, c => gxRect(c, 1800 - k * 14, y, 2080 + k * 14, y + 20, grad(c, 0, y, 0, y + 20, [[0, '#9a9090'], [1, '#5e5658']]), 3), k * 30); }
    x.save(); gxPlane(x, 90); wl(x, 6, GXD); for (const sx of [1780, 2100]) { line2(x, sx, 860, sx, 700); line2(x, sx, 700, sx + (sx < 1900 ? 40 : -40), 640); } wl(x, 2, 'rgba(255,190,130,.4)'); line2(x, 1778, 860, 1778, 702); x.restore();
    // fire escape: platforms stand 120 px out (their grated undersides show), railings and ladders in the front plane, shadows on the brick
    for (const py of [40, -640, -1320]) {
      gxShadow(x, 2100, py + 10, 2740, py + 40, 30, 60, 10, 0.55);
      wl(x, 4, '#141218'); for (let k = 0; k <= 8; k++) { const a = P(2100 + k * 80, py + 14), b = gxPt(2100 + k * 80, py + 14, 120); line2(x, a.x, a.y, b.x, b.y); }   // brackets
      gxBox(x, 2100, py, 2740, py + 14, 120, { bottom: '#1a181e', side: '#141218', top: '#2a2830' }, c => { gxRect(c, 2100, py, 2740, py + 14, '#1c1a20', 3); });
      { const a = gxPt(2100, py + 14, 0), b = gxPt(2740, py + 14, 120); x.save(); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(gxPt(2740, py + 14, 0).x, a.y); x.lineTo(b.x, b.y); x.lineTo(gxPt(2100, py + 14, 120).x, b.y); x.closePath(); x.clip();
        wl(x, 1.2, 'rgba(90,90,110,.5)'); for (let k = 2000; k < 3000; k += 9) line2(x, k, a.y, k + 40, b.y); x.restore(); }   // grating
      x.save(); gxPlane(x, 120); wl(x, 5, '#141218'); for (let k = 0; k <= 16; k++) line2(x, 2100 + k * 40, py, 2100 + k * 40, py - 100); line2(x, 2100, py - 100, 2740, py - 100); line2(x, 2100, py - 50, 2740, py - 50);
      line2(x, 2290, py, 2500, py - 330); line2(x, 2330, py, 2540, py - 330); for (let k = 0; k < 14; k++) { const u = k / 14; line2(x, lerp(2290, 2500, u), lerp(py, py - 330, u), lerp(2330, 2540, u), lerp(py, py - 330, u)); }
      wl(x, 1.5, 'rgba(160,180,255,.35)'); line2(x, 2100, py - 102, 2740, py - 102); x.restore(); }
    x.restore();
    // ---- left neighbour (1-storey dry cleaner), flush with our facade
    gxRect(x, -900, 90, 380, 860, grad(x, 0, 90, 0, 860, [[0, '#8d8a86'], [1, '#6f6a68']]));
    { const r = rng(3); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '20,15,25'},${0.03 + r() * 0.05})`; x.beginPath(); x.ellipse(-900 + r() * 1280, 90 + r() * 770, 10 + r() * 40, 5 + r() * 20, 0, 0, 7); x.fill(); } }
    gxBox(x, -920, 70, 380, 100, 24, { bottom: '#4a4644', side: '#6a6664' }, c => gxRect(c, -920, 70, 380, 100, grad(c, 0, 70, 0, 100, [[0, '#a9a6a2'], [1, '#6a6664']]), 3));
    gxStreaks(x, -900, 370, 104, 120, 9, 0.18);
    gxShadow(x, -620, 160, 330, 250, 10, 14, 8, 0.5);
    gxBox(x, -620, 160, 330, 250, 16, { bottom: '#16201c', side: '#1e2a26' }, c => { gxRect(c, -620, 160, 330, 250, '#2a3a32', 3); c.font = 'bold 46px "Liberation Sans"'; c.textAlign = 'center'; c.fillStyle = '#d9cfb0'; c.fillText('ONE HOUR CLEANERS', -145, 222); });
    gxRecess(x, -580, 330, 300, 860, 30, { top: '#141216', bottom: '#2a2628', left: '#1c1a1e', right: '#3a383e' }, c => {
      for (let y = 330; y < 860; y += 14) { c.fillStyle = grad(c, 0, y, 0, y + 14, [[0, '#9a9ca2'], [0.5, '#6e7078'], [1, '#45464c']]); c.fillRect(-580, y, 880, 14); }
      const r = rng(21); for (let i = 0; i < 50; i++) { wl(c, 1.5, `rgba(${r() < 0.5 ? '230,230,240' : '20,20,25'},.35)`); const sx = -560 + r() * 840, sy = 360 + r() * 490; line2(c, sx, sy, sx + (r() - 0.5) * 60, sy + (r() - 0.5) * 10); }
      for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(120,60,30,.25)'; c.fillRect(-560 + r() * 840, 700 + r() * 140, 30 + r() * 60, 10 + r() * 30); }
      gxRect(c, -580, 840, 300, 860, '#3a3a40', 3); gxRR(c, -150, 830, -126, 856, 4, '#8a7a4a', 3); });
    // awning: a sloped canvas plane, seen from below (underside shows, darker toward the wall)
    { const A = P(-620, 255), B = P(340, 255), Cc = gxPt(340, 330, 150), D = gxPt(-620, 330, 150);
      x.save(); x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.lineTo(Cc.x, Cc.y); x.lineTo(D.x, D.y); x.closePath(); x.clip();
      for (let i = 0; i < 30; i++) { const u0 = i / 30, u1 = (i + 1) / 30; x.fillStyle = i % 2 ? '#e8e2d4' : '#2f5a4a'; x.beginPath(); x.moveTo(lerp(A.x, B.x, u0), A.y); x.lineTo(lerp(A.x, B.x, u1), A.y); x.lineTo(lerp(D.x, Cc.x, u1), lerp(D.y, Cc.y, u1)); x.lineTo(lerp(D.x, Cc.x, u0), lerp(D.y, Cc.y, u0)); x.fill(); }
      x.fillStyle = grad(x, 0, 255, 0, Cc.y, [[0, 'rgba(0,0,0,.5)'], [1, 'rgba(255,200,150,.1)']]); x.fillRect(-900, 200, 1400, 300); x.restore();
      wl(x, 4, GXD); x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.lineTo(Cc.x, Cc.y); x.lineTo(D.x, D.y); x.closePath(); x.stroke();
      for (let i = 0; i < 30; i++) { const u0 = i / 30, u1 = (i + 1) / 30, p0 = P(lerp(D.x, Cc.x, u0), lerp(D.y, Cc.y, u0)), p1 = P(lerp(D.x, Cc.x, u1), lerp(D.y, Cc.y, u1)); x.beginPath(); x.moveTo(p0.x, p0.y); x.quadraticCurveTo((p0.x + p1.x) / 2, p0.y + 22, p1.x, p1.y); x.fillStyle = i % 2 ? '#d8d2c4' : '#244a3c'; x.fill(); }
      gxShadow(x, -650, 330, 370, 360, 0, 8, 16, 0.6); }
    // drainpipe: a cylinder (cool reflected light, core shadow, warm rim toward the laundromat) on brackets standing off the wall
    gxShadow(x, 352, 90, 372, 860, 8, 4, 4, 0.45);
    gxRect(x, 352, 90, 372, 860, grad(x, 352, 0, 372, 0, [[0, '#7a86a0'], [0.2, '#3a3b42'], [0.55, '#5a5c62'], [0.85, '#c8a890'], [1, '#3a3b40']]), 3);
    for (const y of [200, 420, 640]) gxBox(x, 348, y, 376, y + 10, 6, { side: '#2a2c30' }, c => gxRect(c, 348, y, 376, y + 10, '#44464c', 2));
    // ---- main building
    gxBrick(x, 380, -1300, 1700, 860, 11, BR);
    x.fillStyle = grad(x, 0, -1200, 0, -900, [[0, 'rgba(20,10,20,.5)'], [1, 'rgba(20,10,20,0)']]); x.fillRect(380, -1200, 1320, 300);
    { const r = rng(5); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(230,225,215,${0.05 + r() * 0.08})`; x.beginPath(); x.ellipse(380 + r() * 1320, 840 - r() * 60, 20 + r() * 50, 8 + r() * 20, 0, 0, 7); x.fill(); } }
    gxStreaks(x, 380, 1700, -1200, 500, 41, 0.12);
    // quoins: stone blocks proud of the brick (left ends visible, shadow to the right)
    for (let y = -1290; y < 140; y += 72) { const odd = Math.floor((y + 1290) / 72) % 2, w = odd ? 60 : 90;
      for (const qx of [380, 1700 - w]) { gxShadow(x, qx, y + 3, qx + w, y + 68, 6, 6, 4, 0.4); gxBox(x, qx, y + 3, qx + w, y + 68, 8, { side: '#6a625c', bottom: '#4a443e' }, c => { gxRect(c, qx, y + 3, qx + w, y + 68, grad(c, 0, y, 0, y + 70, [[0, '#a79e96'], [1, '#7f7670']]), 3); }); } }
    // cornice: a deep projecting moulding (underside and dentils seen from below)
    gxShadow(x, 380, -1220, 1700, -1180, 0, 30, 16, 0.75);
    gxBox(x, 370, -1262, 1710, -1215, 34, { bottom: '#2a2226', side: '#3a3236' }, c => { gxRect(c, 370, -1262, 1710, -1215, '#4a4246', 3); for (let dx = 384; dx < 1700; dx += 30) { gxRect(c, dx, -1250, dx + 16, -1222, '#8a8080'); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(dx + 16, -1250, 6, 28); } });
    gxBox(x, 360, -1340, 1720, -1262, 60, { bottom: '#221c20', side: '#3a3236' }, c => { gxRect(c, 360, -1340, 1720, -1262, grad(c, 0, -1340, 0, -1262, [[0, '#7a7276'], [0.5, '#5a5256'], [1, '#3c3438']]), 3); c.fillStyle = 'rgba(170,190,255,.45)'; c.fillRect(360, -1340, 1360, 5); });
    // 3rd floor
    gxSash(x, 560, -1080, 880, -740, 'lit', 90); gxSash(x, 1200, -1080, 1520, -740, 'blind', 91);
    gxShadow(x, 1260, -716, 1390, -656, 26, 40, 9, 0.5); gxStreaks(x, 1270, 1380, -650, 200, 7, 0.3);
    gxBox(x, 1260, -716, 1390, -656, 70, { side: '#8a8680', bottom: '#4a4644', left: '#9a968e' }, c => { gxRect(c, 1260, -716, 1390, -656, '#c8c4bc', 3); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(1268, -708 + k * 10, 114, 3); } });
    // gym window opening: stone lintel + sill (the reveal + frame live in the frame layer)
    gxStone(x, 520, 1560, -600, 36, 0, 'rgba(0,0,0,0)', 16);
    gxStreaks(x, 540, 1540, -84, 80, 17, 0.3);
    x.save(); x.globalAlpha = 0.08; x.font = 'bold 70px "DejaVu Serif"'; x.textAlign = 'center'; x.fillStyle = '#f0e6d0'; x.fillText('ICE  ·  COAL  ·  WOOD', 1040, -640); x.restore();
    // sign board NANA'S BOXING: planks on battens, 26 px off the wall (underside + left end show), shadow on the brick
    gxShadow(x, 540, -60, 1540, 120, 34, 38, 14, 0.75);
    gxBox(x, 540, -60, 1540, 120, 26, { bottom: '#0e1a14', left: '#1a3428', side: '#1a3428', top: '#3a6a56' }, x => {
      x.save(); x.beginPath(); x.rect(540, -60, 1000, 180); x.clip();
      for (let k = 0; k < 4; k++) { const y = -60 + k * 45; x.fillStyle = grad(x, 0, y, 0, y + 45, [[0, '#2e5a48'], [1, '#22463a']]); x.fillRect(540, y, 1000, 45); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(540, y + 43, 1000, 3);
        const r = rng(k + 50); for (let i = 0; i < 30; i++) { wl(x, 1.2, `rgba(${r() < 0.5 ? '120,160,130' : '10,30,20'},.3)`); const sx = 540 + r() * 1000; x.beginPath(); x.moveTo(sx, y + 6 + r() * 34); x.quadraticCurveTo(sx + 60, y + r() * 45, sx + 160, y + 6 + r() * 34); x.stroke(); }
        for (const nx of [560, 1520]) { x.fillStyle = '#6a5a50'; x.beginPath(); x.arc(nx, y + 22, 3.5, 0, 7); x.fill(); } }
      const word = "NANA'S BOXING"; x.font = 'bold 92px "DejaVu Serif"'; x.textAlign = 'left'; let wsum = 0; const ws = [...word].map(c => { const w = x.measureText(c).width * 0.92; wsum += w; return w; });
      { let cx = 1040 - wsum / 2; const r = rng(8); [...word].forEach((c, i) => { const by = 60 + (r() - 0.5) * 6, rot = (r() - 0.5) * 0.06; x.save(); x.translate(cx, by); x.rotate(rot);
        x.fillStyle = '#9a2a22'; x.fillText(c, 6, 6); x.lineWidth = 3; x.strokeStyle = '#1a1410'; x.strokeText(c, 0, 0); x.fillStyle = '#efe1bf'; x.fillText(c, 0, 0); x.restore(); cx += ws[i]; }); }
      x.font = 'bold 24px "DejaVu Sans"'; x.textAlign = 'center'; x.fillStyle = '#e8d6a8'; x.fillText('GYM  ·  UPSTAIRS  ·  ALL AGES  ·  EST. 1979', 1040, 106);
      { const r = rng(12); for (let i = 0; i < 160; i++) { x.fillStyle = r() < 0.6 ? 'rgba(34,62,50,.9)' : 'rgba(120,90,60,.6)'; x.beginPath(); x.ellipse(560 + r() * 960, -50 + r() * 160, 1 + r() * 4, 0.6 + r() * 2, r() * 3, 0, 7); x.fill(); } }
      for (const [gx2, s] of [[592, 1], [1488, -1]]) { x.save(); x.translate(gx2, 30); x.scale(s, 1); x.fillStyle = '#c03028'; x.beginPath(); x.ellipse(0, 0, 20, 24, -0.3, 0, 7); x.fill(); x.fillStyle = '#efe1bf'; x.fillRect(-11, 19, 19, 13); wl(x, 3, '#1a1410'); x.beginPath(); x.ellipse(0, 0, 20, 24, -0.3, 0, 7); x.stroke(); x.restore(); }
      x.restore();
      wl(x, 5, GXD); x.strokeRect(540, -60, 1000, 180); x.fillStyle = 'rgba(200,220,255,.25)'; x.fillRect(542, -58, 996, 3); });
    // shopfront: green cornice + fascia housing, both proud of the wall (undersides seen from below)
    gxShadow(x, 380, 150, 1700, 180, 10, 22, 12, 0.6);
    gxBox(x, 400, 172, 1680, 292, 30, { bottom: '#0e1612', side: '#16201c' }, c => gxRect(c, 400, 172, 1680, 292, '#1d2a24', 3));
    gxBox(x, 370, 135, 1710, 172, 44, { bottom: '#0c1a14', side: '#1a3228' }, c => { gxRect(c, 370, 135, 1710, 172, grad(c, 0, 135, 0, 172, [[0, '#3c6a56'], [1, '#1e3a2e']]), 3); c.fillStyle = 'rgba(180,210,255,.35)'; c.fillRect(372, 137, 1336, 4); });
    // stall riser (tiled), below the window
    gxRect(x, 470, 815, 1250, 860, grad(x, 0, 815, 0, 860, [[0, '#2e4a40'], [1, '#1c2e28']]), 3);
    for (let tx = 470; tx < 1250; tx += 26) { x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(tx, 815, 2, 45); }
    // laundromat window: the aluminium frame sits 18 px back in the opening (sill top + right jamb show)
    const fr = '#b8bcc4';
    gxRecess(x, 462, 298, 1258, 822, 18, { top: '#2a2a30', bottom: '#c8c0b0', left: '#3a3a42', right: '#5a5a64' }, c => {
      gxRect(c, 462, 298, 1258, 822, '#1a1a20');
      gxRect(c, 470, 305, 1250, 322, fr, 3); gxRect(c, 470, 798, 1250, 815, fr, 3); gxRect(c, 470, 305, 486, 815, fr, 3); gxRect(c, 1234, 305, 1250, 815, fr, 3);
      for (const mx of [722, 982]) { gxRect(c, mx, 305, mx + 16, 815, fr, 3); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(mx + 11, 322, 5, 476); }
      gxRect(c, 470, 380, 1250, 392, fr, 3); });
    // laundromat door: recessed 44 px (threshold top + right reveal show)
    gxRecess(x, 1268, 322, 1442, 860, 26, { top: '#16161c', bottom: '#9a948a', left: '#22222a', right: '#4a4a54' }, c => {
      gxRect(c, 1268, 322, 1442, 860, '#16161c'); gxRect(c, 1280, 332, 1430, 858, fr, 4); gxRect(c, 1310, 600, 1400, 612, '#dcdfe6', 3); });
    // gym stair door: green wood, recessed 44 px
    gxRecess(x, 1470, 340, 1650, 860, 26, { top: '#140f12', bottom: '#8a847a', left: '#1e1a1c', right: '#3e3436' }, c => {
      gxRect(c, 1470, 340, 1650, 860, '#140f12');
      gxRect(c, 1482, 360, 1638, 860, grad(c, 1482, 0, 1638, 0, [[0, '#2f5a48'], [1, '#1f3e32']]), 4);
      for (const [y0, y1] of [[550, 690], [710, 840]]) { gxRect(c, 1500, y0, 1620, y1, null, 3); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(1500, y1 - 8, 120, 8); c.fillStyle = 'rgba(170,220,190,.12)'; c.fillRect(1500, y0, 120, 4); }
      gxRect(c, 1530, 700, 1590, 712, '#b8a060', 2); c.fillStyle = '#c8b070'; c.beginPath(); c.arc(1608, 620, 7, 0, 7); c.fill(); });
    gxBox(x, 1652, 520, 1682, 572, 10, { side: '#22222a' }, c => { gxRR(c, 1652, 520, 1682, 572, 4, '#3a3a40', 3); for (let k = 0; k < 3; k++) { c.fillStyle = '#c0b890'; c.beginPath(); c.arc(1667, 534 + k * 13, 3.5, 0, 7); c.fill(); } });
    x.font = 'bold 34px "DejaVu Serif"'; x.textAlign = 'center'; x.fillStyle = '#e8d8a8'; x.fillText('214', 1560, 334);
    // dryer vent hood (a sheet-metal box 34 px out of the wall), soot above
    x.fillStyle = grad(x, 0, 150, 0, 228, [[0, 'rgba(10,8,12,0)'], [1, 'rgba(10,8,12,.45)']]); x.fillRect(392, 140, 70, 88);
    gxShadow(x, 395, 228, 458, 272, 12, 16, 5, 0.6);
    gxBox(x, 395, 228, 458, 272, 34, { side: '#5a5e68', bottom: '#2a2c32', left: '#8a8e98' }, c => { gxRect(c, 395, 228, 458, 272, grad(c, 0, 228, 0, 272, [[0, '#c8ccd4'], [1, '#6a6e78']]), 3); for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(400, 236 + k * 9, 52, 3); } });
    // ---- lighting passes
    gxOp(x, 'multiply', 1, () => { x.fillStyle = grad(x, 0, -1800, 0, 860, [[0, 'rgb(52,62,118)'], [0.45, 'rgb(78,86,145)'], [0.66, 'rgb(118,110,150)'], [0.8, 'rgb(160,128,140)'], [1, 'rgb(175,135,130)']]); x.fillRect(-900, -1800, 3800, 2700); });
    gxOp(x, 'multiply', 1, () => { x.fillStyle = grad(x, 1700, 0, 2950, 0, [[0, 'rgb(200,200,220)'], [1, 'rgb(130,130,160)']]); x.fillRect(1700, -1800, 1250, 2700); });
    gxOp(x, 'lighter', 1, () => {
      gxRad(x, 860, 560, 760, [[0, 'rgba(255,170,90,.26)'], [0.6, 'rgba(255,140,70,.08)'], [1, 'rgba(255,140,70,0)']], 0.9);
      gxRad(x, 1040, 230, 900, [[0, 'rgba(255,200,130,.16)'], [1, 'rgba(255,200,130,0)']], 0.5);
      gxRad(x, 230, -420, 1100, [[0, 'rgba(150,185,255,.16)'], [1, 'rgba(150,185,255,0)']]);
      for (const lx of [790, 1350]) { x.save(); x.beginPath(); x.rect(536, -74, 1036, 200); x.clip(); gxRad(x, lx, -80, 330, [[0, 'rgba(255,220,150,.5)'], [0.5, 'rgba(255,205,130,.18)'], [1, 'rgba(255,200,120,0)']], 0.75); x.restore(); gxRad(x, lx, -50, 220, [[0, 'rgba(255,210,140,.12)'], [1, 'rgba(255,210,140,0)']], 0.6); }
      gxRad(x, 1560, 450, 120, [[0, 'rgba(255,190,110,.25)'], [1, 'rgba(255,190,110,0)']]);
      gxRad(x, 1990, 340, 200, [[0, 'rgba(255,200,120,.3)'], [1, 'rgba(255,200,120,0)']]);
    });
    x.fillStyle = grad(x, 340, 0, 420, 0, [[0, 'rgba(5,3,12,0)'], [0.5, 'rgba(5,3,12,.4)'], [1, 'rgba(5,3,12,0)']]); x.fillRect(340, -1300, 80, 2160);
    x.fillStyle = grad(x, 1640, 0, 1702, 0, [[0, 'rgba(5,3,12,0)'], [1, 'rgba(5,3,12,.6)']]); x.fillRect(1640, -1800, 62, 2660);   // inside corner against the proud neighbour
    x.fillStyle = grad(x, 0, 800, 0, 860, [[0, 'rgba(5,3,12,0)'], [1, 'rgba(5,3,12,.5)']]); x.fillRect(-900, 800, 3800, 60);
    // ---- emissive parts after the light passes: backlit fascia panel, stairwell window, transom next door
    x.save(); gxPlane(x, 30);
    gxRect(x, 420, 184, 1660, 280, grad(x, 0, 184, 0, 280, [[0, '#fff1d2'], [0.5, '#ffe2aa'], [1, '#f0c27a']]));
    for (let i = 0; i < 4; i++) gxRad(x, 560 + i * 360, 232, 200, [[0, 'rgba(255,255,240,.45)'], [1, 'rgba(255,255,240,0)']], 0.35);
    x.font = 'bold 72px "Liberation Sans"'; x.textAlign = 'center'; x.fillStyle = '#9a1e1a'; x.fillText('LAUNDROMAT', 960, 254); x.font = 'bold 26px "Liberation Sans"'; x.fillStyle = '#2a4a3c'; x.fillText('WASH  ·  DRY  ·  FOLD', 1480, 244); x.fillText('SELF SERVICE', 1480, 270);
    x.fillStyle = grad(x, 0, 184, 0, 280, [[0, 'rgba(90,60,40,.18)'], [0.2, 'rgba(90,60,40,0)'], [0.85, 'rgba(90,60,40,0)'], [1, 'rgba(90,60,40,.22)']]); x.fillRect(420, 184, 1240, 96);
    { const r = rng(14); for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(60,40,30,.12)'; x.beginPath(); x.ellipse(440 + r() * 1200, 272, 20 + r() * 40, 6, 0, 0, 7); x.fill(); } }
    x.restore();
    x.save(); x.beginPath(); x.rect(1470, 340, 180, 520); x.clip(); gxPlane(x, -26);
    gxRect(x, 1500, 380, 1620, 520, grad(x, 0, 380, 0, 520, [[0, '#ffd08a'], [1, '#c8783a']]), 3);
    x.fillStyle = 'rgba(60,30,10,.35)'; x.fillRect(1500, 470, 120, 50);
    x.font = 'bold 12px "DejaVu Sans"'; x.textAlign = 'center'; x.fillStyle = 'rgba(40,20,10,.85)'; x.fillText("NANA'S BOXING", 1560, 430); x.fillText('2ND FLOOR ↑', 1560, 450);
    x.restore();
    x.save(); gxPlane(x, DR); x.save(); gxPlane(x, -60); gxRect(x, 1850, 310, 2030, 370, grad(x, 0, 310, 0, 370, [[0, '#ffd89a'], [1, '#f0a050']]), 4); x.font = 'bold 30px "DejaVu Serif"'; x.textAlign = 'center'; x.fillStyle = '#6a3a1a'; x.fillText('218', 1940, 352); x.restore(); x.restore();
    // cut the empty sky so the light passes do not paint it
    x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(-900, -1800, 1260, 1870); x.fillRect(360, -1800, 1340, 458); x.restore();
    // our building's left side wall, seen above the low neighbour: deep, in shade, courses running to the vanishing point
    { const D = -700, f0 = P(380, -1340), b0 = gxPt(380, -1340, D), b1 = gxPt(380, 70, D), f1 = P(380, 70);
      x.save(); x.beginPath(); x.moveTo(f0.x, f0.y); x.lineTo(b0.x, b0.y); x.lineTo(b1.x, b1.y); x.lineTo(f1.x, f1.y); x.closePath(); x.clip();
      x.fillStyle = grad(x, f0.x, 0, b0.x, 0, [[0, '#4a3036'], [1, '#2a2030']]); x.fillRect(b0.x - 10, -1400, 300, 1500);
      for (let y = -1340; y < 80; y += 18) { const q = gxPt(380, y, D); wl(x, 1.2, 'rgba(15,10,20,.6)'); line2(x, 380, y, q.x, q.y); }
      for (let k = 0; k < 30; k++) { const u = k / 30, xa = lerp(380, b0.x, u); wl(x, 0.8, 'rgba(15,10,20,.35)'); line2(x, xa, lerp(-1340, b0.y, u), xa, 80); }
      // faded ghost sign painted on the side wall, in perspective
      x.globalAlpha = 0.16; for (let k = 0; k < 3; k++) { const y0 = -900 + k * 90, a = P(372, y0), b = gxPt(380, y0, D * 0.75), c = gxPt(380, y0 + 60, D * 0.75), d = P(372, y0 + 60); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.lineTo(c.x, c.y); x.lineTo(d.x, d.y); x.closePath(); x.fillStyle = '#e8dcc0'; x.fill(); }
      x.globalAlpha = 1; x.fillStyle = 'rgba(120,140,220,.12)'; x.fillRect(b0.x - 10, -1400, 300, 1500);   // sky fill
      x.restore();
      wl(x, 3, GXD); x.beginPath(); x.moveTo(f0.x, f0.y); x.lineTo(b0.x, b0.y); x.stroke(); wl(x, 2, 'rgba(170,190,255,.4)'); line2(x, f0.x - 1, f0.y + 3, b0.x - 1, b0.y + 3);
      x.fillStyle = grad(x, 360, 0, 395, 0, [[0, 'rgba(5,3,12,0)'], [1, 'rgba(5,3,12,.5)']]); x.fillRect(340, -1340, 45, 1410); }
    // gooseneck lamps over the sign: arms from the wall out to shades 70 px in front
    for (const lx of [760, 1320]) { const a = gxPt(lx, -76, 0), m = gxPt(lx, -112, 40), b = gxPt(lx + 30, -84, 60);
      wl(x, 9, GXD); x.beginPath(); x.moveTo(a.x, a.y); x.quadraticCurveTo(m.x, m.y, b.x, b.y); x.stroke(); wl(x, 5, '#2e4a3e'); x.stroke();
      x.save(); gxPlane(x, 60); x.beginPath(); x.moveTo(lx + 6, -84); x.lineTo(lx + 54, -84); x.lineTo(lx + 44, -58); x.lineTo(lx + 16, -58); x.closePath(); x.fillStyle = '#25443a'; x.fill(); wl(x, 3.5, GXD); x.stroke();
      x.fillStyle = 'rgba(255,240,200,.95)'; x.beginPath(); x.ellipse(lx + 30, -58, 14, 4, 0, 0, 7); x.fill(); x.restore(); }
    // cut the glass (in each frame's own plane)
    x.save(); x.globalCompositeOperation = 'destination-out';
    x.save(); x.beginPath(); x.rect(462, 298, 796, 524); x.clip(); gxPlane(x, -18); for (const [a, b] of [[486, 722], [738, 982], [998, 1234]]) { x.fillRect(a, 322, b - a, 58); x.fillRect(a, 392, b - a, 406); } x.restore();
    x.save(); x.beginPath(); x.rect(1268, 322, 174, 538); x.clip(); gxPlane(x, -26); x.fillRect(1296, 350, 118, 440); x.restore();
    x.fillRect(560, -560, 960, 450);
    x.restore();
  });
  // laundromat interior (par 0.97)
  GX.L.lin = cacheLayer(1140, 640, 400, 260, 1, 0.6, x => {
    x.fillStyle = grad(x, 0, 280, 0, 880, [[0, '#efe6cc'], [1, '#d9cba4']]); x.fillRect(400, 260, 1140, 640);
    for (let yy = 300; yy < 880; yy += 30) { x.fillStyle = 'rgba(120,100,70,.18)'; x.fillRect(400, yy, 1140, 2); } for (let xx = 400; xx < 1540; xx += 30) { x.fillStyle = 'rgba(120,100,70,.12)'; x.fillRect(xx, 260, 2, 640); }
    x.fillStyle = '#e9e4da'; x.fillRect(400, 260, 1140, 50); for (const tx of [540, 860, 1180]) { gxRR(x, tx - 120, 300, tx + 120, 314, 4, '#fffef6'); }
    // price board + clock + notices
    gxRect(x, 520, 330, 700, 400, '#22302a', 3); x.font = 'bold 15px "Liberation Sans"'; x.fillStyle = '#f0e6c8'; x.textAlign = 'left'; x.fillText('WASH  3.50', 534, 354); x.fillText('DRY  .25 / 8 MIN', 534, 376); x.fillText('FOLD  1.40 / LB', 534, 396);
    x.fillStyle = '#f6f3ec'; x.beginPath(); x.arc(1080, 360, 30, 0, 7); x.fill(); wl(x, 4, GXD); x.stroke(); wl(x, 3, '#222'); line2(x, 1080, 360, 1080, 340); line2(x, 1080, 360, 1095, 368);
    gxRect(x, 1140, 330, 1230, 410, '#b88a5a', 2); for (let i = 0; i < 5; i++) gxRect(x, 1146 + (i % 3) * 28, 336 + Math.floor(i / 3) * 34, 1168 + (i % 3) * 28, 364 + Math.floor(i / 3) * 34, ['#fff7a8', '#fff', '#ffd1dc'][i % 3]);
    // dryers: 5 columns x 2 rows
    for (let c = 0; c < 5; c++) for (let rr = 0; rr < 2; rr++) { const dx = 490 + c * 150, dy = 430 + rr * 155;
      gxRect(x, dx, dy, dx + 146, dy + 152, grad(x, dx, 0, dx + 146, 0, [[0, '#d6d8dc'], [0.5, '#f2f3f5'], [1, '#b8bbc2']]), 3);
      gxRect(x, dx + 8, dy + 6, dx + 138, dy + 24, '#3a3d44'); x.fillStyle = '#ff3a2a'; x.fillRect(dx + 20, dy + 11, 22, 8); x.fillStyle = '#c8ccd4'; x.fillRect(dx + 100, dy + 10, 26, 10);
      x.beginPath(); x.arc(dx + 73, dy + 88, 54, 0, 7); x.fillStyle = grad(x, dx, dy, dx + 146, dy + 152, [[0, '#f8f9fb'], [1, '#8a8e98']]); x.fill(); wl(x, 3, GXD); x.stroke(); }
    gxRect(x, 486, 740, 1244, 770, '#9aa0a8', 3);
    // vending machine + cart behind the door
    gxRect(x, 1300, 420, 1440, 800, '#2a4a8a', 3); gxRect(x, 1312, 440, 1428, 640, grad(x, 0, 440, 0, 640, [[0, '#e8f0ff'], [1, '#a0c0f0']]));
    for (let i = 0; i < 12; i++) gxRect(x, 1318 + (i % 4) * 28, 448 + Math.floor(i / 4) * 64, 1340 + (i % 4) * 28, 498 + Math.floor(i / 4) * 64, ['#e83a3a', '#f0c030', '#3ab0e0', '#40c060'][i % 4]);
    x.font = 'bold 14px "Liberation Sans"'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('SOAP', 1370, 668);
    // folding table with stacks and a basket, orange chair
    gxRect(x, 540, 738, 900, 752, '#e6e2da', 3); wl(x, 5, '#555'); line2(x, 560, 752, 560, 820); line2(x, 880, 752, 880, 820);
    const st = (sx, n, cols) => { for (let i = 0; i < n; i++) gxRR(x, sx, 732 - i * 12, sx + 80, 738 - i * 12 + 6, 3, cols[i % cols.length], 1.5); };
    st(560, 4, ['#f4f4f4', '#8ab0d8', '#e8c8c8']); st(660, 3, ['#3a4a6a', '#e0dcd0', '#b04040']);
    x.beginPath(); x.moveTo(770, 700); x.lineTo(880, 700); x.lineTo(870, 738); x.lineTo(780, 738); x.closePath(); x.fillStyle = '#5aa0c8'; x.fill(); wl(x, 3, GXD); x.stroke(); for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(785 + i * 15, 708, 6, 24); }
    x.fillStyle = '#e8e0d0'; x.beginPath(); x.ellipse(825, 700, 50, 12, 0, 0, 7); x.fill();
    x.beginPath(); x.moveTo(1090, 680); x.quadraticCurveTo(1110, 660, 1160, 668); x.lineTo(1160, 760); x.lineTo(1100, 760); x.closePath(); x.fillStyle = '#e8702a'; x.fill(); wl(x, 3, GXD); x.stroke(); gxRect(x, 1090, 756, 1190, 770, '#d8601e', 3);
    // ceiling light falloff + floor bounce
    gxOp(x, 'multiply', 1, () => { x.fillStyle = grad(x, 0, 300, 0, 880, [[0, 'rgb(245,242,232)'], [0.6, 'rgb(220,205,185)'], [1, 'rgb(150,130,115)']]); x.fillRect(400, 260, 1140, 640);
      x.fillStyle = grad(x, 400, 0, 1540, 0, [[0, 'rgb(170,160,160)'], [0.15, 'rgb(255,255,255)'], [0.85, 'rgb(255,255,255)'], [1, 'rgb(170,160,160)']]); x.fillRect(400, 260, 1140, 640); });
    gxAO(x, 486, 428, 1240, 742, 14, 0.25);
    for (let c = 0; c < 5; c++) { x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(494 + c * 150, 432, 138, 3); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(634 + c * 150, 430, 4, 310); }   // tube highlight on the tops, seams
  });
  // laundromat glass: reflections, decals, grime
  GX.L.lglass = cacheLayer(1000, 560, 470, 300, 1, 0, x => {
    for (const [a, b] of [[486, 722], [738, 982], [998, 1234], [1296, 1414]]) { x.save(); x.beginPath(); x.rect(a, 322, b - a, 480); x.clip();
      x.fillStyle = grad(x, a, 322, b, 800, [[0, 'rgba(170,190,255,.28)'], [0.3, 'rgba(170,190,255,.04)'], [0.34, 'rgba(230,240,255,.2)'], [0.42, 'rgba(170,190,255,.02)'], [0.7, 'rgba(170,190,255,.0)'], [0.74, 'rgba(230,240,255,.12)'], [0.8, 'rgba(170,190,255,0)']]); x.fillRect(a, 322, b - a, 480);
      x.fillStyle = grad(x, 0, 700, 0, 800, [[0, 'rgba(60,50,40,0)'], [1, 'rgba(60,50,40,.25)']]); x.fillRect(a, 700, b - a, 100);
      const r = rng(a); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(255,255,255,.05)'; x.beginPath(); x.ellipse(a + r() * (b - a), 500 + r() * 280, 10 + r() * 20, 8 + r() * 14, 0, 0, 7); x.fill(); }   // smudges
      x.restore(); }
    x.font = 'bold 24px "Liberation Sans"'; x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText('SELF SERVICE · WASH & FOLD · OPEN 7 DAYS', 860, 786);
    x.font = 'bold 13px "Liberation Sans"'; x.fillText('OPEN 6AM – 11PM', 1355, 520); x.fillText('PUSH', 1355, 596);
  });
  // gym interior (par 0.95)
  GX.L.gin = cacheLayer(1160, 620, 500, -640, 1, 0.8, x => {
    gxBrick(x, 500, -640, 1660, -20, 77, { mortar: '#6a4a3a', cols: ['#7a4030', '#6a3628', '#84482f'], ch: 16, bw: 44 });
    gxRect(x, 500, -640, 1660, -575, '#2a2224'); wl(x, 14, '#3a3236'); line2(x, 500, -582, 1660, -582); wl(x, 6, '#5a5054'); line2(x, 500, -600, 1660, -600);
    // posters (fictional)
    const post = (px, py, w, h, c1, c2, t1) => { x.save(); x.translate(px, py); x.rotate((px % 7 - 3) * 0.01); gxRect(x, 0, 0, w, h, c1, 3); gxRect(x, 8, 8, w - 8, h * 0.5, c2); x.font = `bold ${w * 0.16}px "Liberation Sans"`; x.textAlign = 'center'; x.fillStyle = '#f6eed8'; x.fillText(t1, w / 2, h * 0.68); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(10, h * 0.76, w - 20, 5); x.fillRect(10, h * 0.84, w * 0.6, 5); x.restore(); };
    post(640, -500, 130, 180, '#c83a2a', '#2a2a30', 'FIGHT'); post(1000, -480, 110, 150, '#e0b030', '#8a2a2a', 'SAT 8'); post(1220, -520, 140, 190, '#2a4a8a', '#d8d0c0', 'GOLDEN');
    gxRect(x, 860, -470, 960, -390, '#d8ccb0', 3); x.fillStyle = '#5a4a3a'; x.fillRect(872, -460, 76, 50);   // an old photo (small, unreadable)
    // speed bag platform + rope on a hook
    gxRect(x, 1400, -380, 1560, -360, '#5a3a24', 3); wl(x, 6, '#2a2a30'); line2(x, 1420, -360, 1420, -300);
    x.fillStyle = '#8a2a22'; x.beginPath(); x.ellipse(1480, -335, 14, 22, 0, 0, 7); x.fill(); wl(x, 2.5, GXD); x.stroke();
    wl(x, 4, '#c8a050'); x.beginPath(); x.moveTo(1590, -420); x.quadraticCurveTo(1570, -250, 1600, -160); x.moveTo(1594, -420); x.quadraticCurveTo(1620, -260, 1612, -160); x.stroke();
    // light falloff from the bulb
    gxOp(x, 'multiply', 1, () => { gxRad(x, 1150, -470, 800, [[0, 'rgb(255,240,210)'], [0.5, 'rgb(170,120,90)'], [1, 'rgb(60,40,40)']]); });
  });
  // gym window frame + glass + soffit
  GX.L.gfr = cacheLayer(1040, 520, 520, -600, 1, 0, x => {
    // reveal of the opening (soffit + right jamb visible from the street), then the steel window in the plane 30 px back
    x.save(); x.beginPath(); x.rect(560, -560, 960, 450); x.clip(); gxSides(x, 560, -560, 1520, -110, 0, -30, { top: '#1a1014', bottom: '#5a4a40', left: '#2a1c1e', right: '#4a3030' });
    { const i0 = gxPt(560, -560, -30); x.fillStyle = grad(x, 0, i0.y, 0, i0.y + 40, [[0, 'rgba(5,3,10,.6)'], [1, 'rgba(5,3,10,0)']]); x.fillRect(560, i0.y, 960, 40); }
    x.restore(); wl(x, 3, GXD); x.strokeRect(560, -560, 960, 450);
    x.save(); x.beginPath(); x.rect(560, -560, 960, 450); x.clip(); gxPlane(x, -30);
    const strip = (x0, y0, x1, y1) => { gxRect(x, x0, y0, x1, y1, '#203a30'); x.fillStyle = 'rgba(170,215,190,.35)'; x.fillRect(x0, y0, x1 - x0, 2); x.fillRect(x0, y0, 2, y1 - y0); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(x0, y1 - 2, x1 - x0, 2); x.fillRect(x1 - 2, y0, 2, y1 - y0); wl(x, 2.5, GXD); x.strokeRect(x0, y0, x1 - x0, y1 - y0); };
    const bays = [[580, 868], [884, 1196], [1212, 1500]], r = rng(66);
    // glass per pane: old glass, uneven sheen, a cool reflection of the street lamp, grime at the bottom
    for (const [a0, a1] of bays) { const mx = (a0 + a1) / 2;
      for (const [p0, p1, q0, q1] of [[a0, a1, -540, -476], [a0, mx - 3, -464, -296], [mx + 3, a1, -464, -296], [a0, mx - 3, -290, -130], [mx + 3, a1, -290, -130]]) {
        const k = 0.6 + r() * 0.8; x.fillStyle = grad(x, p0, q0, p1, q1, [[0, `rgba(160,180,240,${0.2 * k})`], [0.4, 'rgba(160,180,240,.02)'], [0.47, `rgba(225,235,255,${0.12 * k})`], [0.56, 'rgba(160,180,240,0)'], [1, `rgba(120,140,200,${0.08 * k})`]]); x.fillRect(p0, q0, p1 - p0, q1 - q0); } }
    gxRad(x, 700, -420, 70, [[0, 'rgba(200,220,255,.35)'], [1, 'rgba(200,220,255,0)']], 0.7);
    x.fillStyle = grad(x, 0, -190, 0, -116, [[0, 'rgba(50,40,40,0)'], [1, 'rgba(50,40,40,.35)']]); x.fillRect(566, -190, 948, 74);
    wl(x, 1.5, 'rgba(230,240,255,.55)'); x.beginPath(); x.moveTo(1240, -282); x.lineTo(1275, -250); x.lineTo(1268, -214); x.moveTo(1275, -250); x.lineTo(1310, -262); x.stroke();   // a cracked pane
    gxRect(x, 1262, -262, 1290, -240, 'rgba(220,210,170,.6)');   // tape over the crack
    // steel sash: outer frame, mullions, transom, muntins
    strip(566, -556, 1514, -540); strip(566, -130, 1514, -114); strip(566, -556, 580, -114); strip(1500, -556, 1514, -114);
    strip(868, -556, 884, -114); strip(1196, -556, 1212, -114); strip(566, -476, 1514, -464);
    for (const [a0, a1] of bays) { const mx = (a0 + a1) / 2; strip(mx - 3, -464, mx + 3, -130); strip(a0, -296, a1, -290); for (const k of [1, 2]) strip(a0 + (a1 - a0) * k / 3 - 2, -540, a0 + (a1 - a0) * k / 3 + 2, -476); }
    // frame shadow onto the interior side + putty lines
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(580, -540, 920, 6);
    x.restore();
  });
  // pavement + road (par 1)
  GX.L.pave = cacheLayer(3800, 600, -900, 840, 1, 0, x => {
    const r = rng(19);
    x.fillStyle = grad(x, 0, 860, 0, 1010, [[0, '#6c6a74'], [1, '#8a8690']]); x.fillRect(-900, 860, 3800, 150);
    for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '10,10,20'},${0.03 + r() * 0.06})`; x.fillRect(-900 + r() * 3800, 860 + r() * 150, 1 + r() * 3, 1 + r() * 2); }
    const VP = GXVP;
    for (const y of [884, 922, 965]) { wl(x, 2.5, 'rgba(30,25,40,.55)'); line2(x, -900, y, 2900, y); wl(x, 1, 'rgba(255,255,255,.1)'); line2(x, -900, y + 2, 2900, y + 2); }
    for (let k = -30; k < 30; k++) { const xb = 100 + k * 150, u0 = (860 - VP.y) / (1010 - VP.y), xt = VP.x + (xb - VP.x) * u0; wl(x, 2.5, 'rgba(30,25,40,.5)'); line2(x, xt, 860, xb, 1010); }
    for (let i = 0; i < 14; i++) { wl(x, 1.5, 'rgba(20,15,25,.45)'); let px = -800 + r() * 3600, py = 870 + r() * 130; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += 10 + r() * 30; py += (r() - 0.5) * 12; x.lineTo(px, py); } x.stroke(); }
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(30,25,35,${0.15 + r() * 0.2})`; x.beginPath(); x.ellipse(-800 + r() * 3600, 880 + r() * 120, 3 + r() * 5, 1.5 + r() * 2, 0, 0, 7); x.fill(); }   // gum
    for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(20,15,30,.18)'; x.beginPath(); x.ellipse(-600 + r() * 3200, 900 + r() * 90, 40 + r() * 90, 8 + r() * 12, 0, 0, 7); x.fill(); }   // stains
    for (let i = 0; i < 25; i++) { x.fillStyle = ['#8a5a2a', '#6a4a20', '#a0702a'][i % 3]; x.save(); x.translate(-700 + r() * 3400, 900 + r() * 110); x.rotate(r() * 3); x.beginPath(); x.ellipse(0, 0, 7, 3, 0, 0, 7); x.fill(); x.restore(); }   // leaves
    // kerb + gutter + road
    x.fillStyle = grad(x, 0, 1010, 0, 1022, [[0, '#b4b0b8'], [1, '#8e8a94']]); x.fillRect(-900, 1010, 3800, 12);
    x.fillStyle = grad(x, 0, 1022, 0, 1046, [[0, '#5e5a64'], [1, '#3a3640']]); x.fillRect(-900, 1022, 3800, 24);
    for (let k = -900; k < 2900; k += 130) { const q = P(GXVP.x + (k - GXVP.x) * (1010 - GXVP.y) / (1022 - GXVP.y), 1010); wl(x, 2, 'rgba(20,15,25,.6)'); line2(x, q.x, 1010, k, 1022); line2(x, k, 1022, k, 1046); }
    x.fillStyle = '#2e2c36'; x.fillRect(-900, 1046, 3800, 20);
    x.fillStyle = grad(x, 0, 1066, 0, 1440, [[0, '#2a2a36'], [1, '#1c1c26']]); x.fillRect(-900, 1066, 3800, 380);
    for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '200,200,220' : '0,0,0'},${0.04 + r() * 0.08})`; x.fillRect(-900 + r() * 3800, 1066 + r() * 380, 2, 2); }
    gxRect(x, 880, 1046, 1000, 1064, '#14141a'); for (let k = 0; k < 8; k++) { x.fillStyle = '#3a3a44'; x.fillRect(884 + k * 15, 1048, 6, 14); }   // drain grate
    // bin + bags against the wall
    x.fillStyle = 'rgba(8,5,15,.5)'; x.beginPath(); x.ellipse(1760, 905, 110, 14, 0, 0, 7); x.fill();
    // light pools (baked): laundromat pool with mullion shadows, door pool, street-lamp pool
    gxOp(x, 'multiply', 1, () => { x.fillStyle = 'rgb(130,135,175)'; x.fillRect(-900, 840, 3800, 600); });
    gxOp(x, 'lighter', 1, () => {
      x.save(); x.beginPath(); x.moveTo(470, 860); x.lineTo(1250, 860); x.lineTo(1520, 1046); x.lineTo(240, 1046); x.closePath(); x.clip();
      x.fillStyle = grad(x, 0, 860, 0, 1046, [[0, 'rgba(255,190,110,.55)'], [1, 'rgba(255,170,90,.18)']]); x.fillRect(200, 860, 1400, 190); x.restore();
      x.save(); x.beginPath(); x.moveTo(1296, 860); x.lineTo(1414, 860); x.lineTo(1500, 1010); x.lineTo(1320, 1010); x.closePath(); x.fillStyle = 'rgba(255,200,130,.3)'; x.fill(); x.restore();
      gxRad(x, 860, 900, 900, [[0, 'rgba(255,170,90,.18)'], [1, 'rgba(255,170,90,0)']], 0.25);
      gxRad(x, 180, 990, 420, [[0, 'rgba(160,190,255,.28)'], [1, 'rgba(160,190,255,0)']], 0.3);
      gxRad(x, 860, 1080, 700, [[0, 'rgba(255,160,90,.08)'], [1, 'rgba(255,160,90,0)']], 0.15);   // spill reaches the road
    });
    for (const mx of [730, 990]) { x.save(); x.filter = 'blur(4px)'; x.fillStyle = 'rgba(10,8,20,.35)'; x.beginPath(); x.moveTo(mx - 4, 860); x.lineTo(mx + 12, 860); x.lineTo(mx + 8 + (mx - 860) * 0.38, 1046); x.lineTo(mx - 16 + (mx - 860) * 0.38, 1046); x.closePath(); x.fill(); x.restore(); }
    // lamp post + hydrant shadows thrown toward the camera by the laundromat light
    x.save(); x.filter = 'blur(6px)'; x.fillStyle = 'rgba(8,5,18,.45)'; x.beginPath(); x.moveTo(150, 1032); x.lineTo(176, 1032); x.lineTo(40, 1440); x.lineTo(-10, 1440); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(1640, 1032); x.lineTo(1710, 1032); x.lineTo(1900, 1300); x.lineTo(1800, 1300); x.closePath(); x.fill(); x.restore();
    x.fillStyle = 'rgba(255,220,180,.25)'; x.fillRect(240, 1010, 1280, 2);   // kerb edge catches the glow
  });
  // bin (par 1, drawn in BG after the pavement): cached sprite
  GX.L.bin = cacheLayer(260, 200, 1640, 720, 1, 0, x => {
    x.beginPath(); x.moveTo(1690, 760); x.lineTo(1810, 760); x.lineTo(1800, 900); x.lineTo(1700, 900); x.closePath(); x.fillStyle = grad(x, 1690, 0, 1810, 0, [[0, '#3a5a7a'], [0.4, '#4e74a0'], [1, '#22384e']]); x.fill(); wl(x, 4, GXD); x.stroke();
    gxBox(x, 1682, 744, 1818, 764, 40, { top: '#3a5878', side: '#1e3248' }, c => { gxRR(c, 1682, 744, 1818, 764, 5, '#2a4058', 3); c.fillStyle = 'rgba(255,190,120,.35)'; c.fillRect(1690, 746, 50, 4); });
    for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(1712 + k * 22, 780, 6, 100); }
    x.beginPath(); x.ellipse(1855, 870, 50, 34, 0.1, 0, 7); x.fillStyle = grad(x, 1820, 840, 1890, 900, [[0, '#4a4a54'], [1, '#121218']]); x.fill(); wl(x, 3.5, GXD); x.stroke();
    x.fillStyle = 'rgba(200,210,255,.35)'; x.beginPath(); x.ellipse(1840, 852, 14, 5, -0.4, 0, 7); x.fill();
    x.fillStyle = 'rgba(8,5,15,.45)'; x.fillRect(1690, 893, 210, 8);
  });
  // foreground: lamp post + hydrant (par 1.15, out of focus)
  GX.L.fg = cacheLayer(2400, 2000, -300, -900, 0.6, 3, x => {
    // lamp post at x 160
    gxRect(x, 120, 940, 200, 1036, grad(x, 120, 0, 200, 0, [[0, '#14141a'], [0.7, '#2a2a34'], [1, '#c08a5a']]), 5);
    x.fillStyle = grad(x, 138, 0, 182, 0, [[0, '#2a3450'], [0.12, '#5a6a90'], [0.3, '#121218'], [0.62, '#262832'], [0.84, '#e0a070'], [0.94, '#ffd0a0'], [1, '#3a2a2a']]); x.fillRect(138, -620, 44, 1580); wl(x, 5, GXD); x.strokeRect(138, -620, 44, 1580);
    gxRect(x, 132, 600, 188, 640, '#2a2a32', 4); gxRect(x, 142, 380, 178, 470, '#e8e0c8', 2); gxRect(x, 146, 500, 176, 540, '#d84a3a', 2);   // collar, flyer, sticker
    wl(x, 16, GXD); x.beginPath(); x.moveTo(160, -600); x.quadraticCurveTo(170, -700, 330, -690); x.stroke(); wl(x, 10, '#262830'); x.stroke();
    gxRR(x, 300, -712, 470, -676, 14, '#2a2c36', 5); x.fillStyle = 'rgba(230,240,255,1)'; x.fillRect(320, -680, 130, 8);
    gxRad(x, 385, -676, 170, [[0, 'rgba(220,235,255,.8)'], [1, 'rgba(220,235,255,0)']], 0.35);
    // a locked bicycle leaning on it
    wl(x, 6, '#1a1a22'); for (const cx of [60, 270]) { x.beginPath(); x.arc(cx, 960, 66, 0, 7); x.stroke(); }
    wl(x, 7, '#7a2a2a'); x.beginPath(); x.moveTo(60, 960); x.lineTo(140, 900); x.lineTo(230, 900); x.lineTo(270, 960); x.moveTo(140, 900); x.lineTo(165, 960); x.lineTo(230, 900); x.moveTo(140, 900); x.lineTo(130, 870); x.stroke();
    wl(x, 4, 'rgba(255,170,110,.6)'); line2(x, 143, 898, 230, 898);
    // hydrant at x 1680
    x.fillStyle = 'rgba(8,5,18,.5)'; x.beginPath(); x.ellipse(1690, 1036, 80, 12, 0, 0, 7); x.fill();
    gxRR(x, 1636, 1010, 1744, 1036, 6, '#8a2a24', 4);
    x.beginPath(); x.moveTo(1650, 1012); x.lineTo(1652, 900); x.quadraticCurveTo(1690, 850, 1728, 900); x.lineTo(1730, 1012); x.closePath();
    x.fillStyle = grad(x, 1650, 0, 1730, 0, [[0, '#ffb070'], [0.12, '#d8442e'], [0.55, '#a02a22'], [1, '#4a1210']]); x.fill(); wl(x, 5, GXD); x.stroke();
    gxRR(x, 1620, 930, 1650, 960, 5, '#b03024', 4); gxRR(x, 1730, 930, 1760, 960, 5, '#6a1a16', 4); gxRR(x, 1676, 838, 1704, 862, 6, '#e8c040', 4);
    gxRR(x, 1644, 892, 1736, 906, 4, '#e8c040', 4);
  });
}
// ---------------------------------------------------------------- live parts
function gxFlick(t, o) { const k = o.flicker ?? 1; const n = Math.sin(t * 37) * Math.sin(t * 13.7 + 1) + Math.sin(t * 3.1); const off = (n > 1.1 || ((t * 1.3) % 4) < 0.08) ? 1 : 0; return 1 - off * k; }
function gxDrums(ctx, t) {
  for (let c = 0; c < 5; c++) for (let rr = 0; rr < 2; rr++) { const id = c * 2 + rr, run = (id * 7) % 10 < 6, cx = 490 + c * 150 + 73, cy = 430 + rr * 155 + 88, R = 40;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    ctx.fillStyle = run ? '#2a2420' : '#1c1a1e'; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    gxRad(ctx, cx, cy - 10, R, [[0, run ? 'rgba(255,200,130,.5)' : 'rgba(120,120,140,.25)'], [1, 'rgba(0,0,0,0)']]);
    const r = rng(id + 9), cols = ['#e8e4dc', '#4a6aa8', '#c84a4a', '#e8c040', '#3a3a44', '#8ad0c0', '#f0a0b0'];
    for (let i = 0; i < 9; i++) { const ph = r() * 7, a = run ? Math.PI / 2 + Math.sin(t * (4 + id % 3) + ph) * 1.4 + t * 0.6 : Math.PI / 2 + (r() - 0.5) * 1.6, rad = R * (0.35 + r() * 0.5);
      ctx.fillStyle = cols[Math.floor(r() * cols.length)]; ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 13 + r() * 9, 8 + r() * 6, a + t * (run ? 2 : 0), 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); wl(ctx, 6, '#e8eaee'); ctx.stroke(); wl(ctx, 2, GXD); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); ctx.ellipse(cx - 14, cy - 18, 16, 7, -0.6, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); ctx.restore();
    if (run) { ctx.fillStyle = (Math.floor(t * 2 + id) % 2) ? '#ff5a3a' : '#ff2a1a'; ctx.fillRect(cx - 53, cy - 77, 22, 8); } }
}
function gxSteam(ctx, t, x0, y0, sc = 1, up = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const N = 22, L = 3.6;
  for (let i = 0; i < N; i++) { const age = ((t + i * L / N) % L + L) % L, u = age / L, r = rng(i + 3), sw = Math.sin(t * 0.9 + i) * 10 * u;
    const x = x0 + (8 - r() * 22) * age * sc + sw * sc, y = y0 - (34 * age + 6 * age * age) * sc * up, rad = (10 + age * 20 + r() * 8) * sc;
    const a = Math.min(1, age * 3) * (1 - u) ** 1.6 * 0.3, warm = clamp(1 - age / 1.8, 0, 1);
    const col = `${Math.round(lerp(150, 255, warm))},${Math.round(lerp(160, 170, warm))},${Math.round(lerp(200, 110, warm))}`;
    const rg = ctx.createRadialGradient(x, y + rad * 0.25, 0, x, y, rad); rg.addColorStop(0, `rgba(${col},${a})`); rg.addColorStop(0.6, `rgba(${col},${a * 0.45})`); rg.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = rg; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  ctx.restore();
}
function gxCar(t, o) { const T = o.carT ?? 1.2, k = ((t - T) % 7 + 7) % 7; return k < 1.5 ? k / 1.5 : -1; }
// ---------------------------------------------------------------- street view
function gymExtBG(ctx, t, o = {}) {
  if (o.top) return gxTopBG(ctx, t, o);
  gxBuild();
  // sky (screen space, follows the tilt a little)
  const hz = worldToScreen(0, 260, 0.12).y;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = grad(ctx, 0, hz - 1300, 0, hz, [[0, '#0e1430'], [0.45, '#22336a'], [0.75, '#4e5a96'], [0.92, '#9a86a8'], [1, '#d89a80']]); ctx.fillRect(0, 0, W, H);
  { const r = rng(4); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 60; i++) { const s = worldToScreen(-400 + r() * 2800, -900 + r() * 900, 0.08); ctx.fillStyle = `rgba(220,230,255,${(0.2 + r() * 0.5) * (0.7 + 0.3 * Math.sin(t * 2 + i))})`; ctx.fillRect(s.x, s.y, 2, 2); } ctx.restore(); }
  { const m = worldToScreen(120, -120, 0.08); gxRad(ctx, m.x, m.y, 70, [[0, 'rgba(220,230,255,.35)'], [1, 'rgba(220,230,255,0)']]); ctx.beginPath(); ctx.arc(m.x, m.y, 16, 0, 7); ctx.fillStyle = '#eef0ff'; ctx.fill(); ctx.beginPath(); ctx.arc(m.x + 7, m.y - 4, 15, 0, 7); ctx.fillStyle = '#2a3a70'; ctx.fill(); }
  camSet(ctx, 0.25); putLayer(ctx, GX.L.sky1);
  { const r = rng(6); for (let i = 0; i < 8; i++) { const x = -600 + r() * 2800, y = 100 + r() * 200; if (Math.sin(t * 3 + i * 2) > 0.6) gxRad(ctx, x, y, 10, [[0, 'rgba(255,60,50,.95)'], [1, 'rgba(255,60,50,0)']]); } }
  camSet(ctx, 0.55); putLayer(ctx, GX.L.mid);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  { const cyc = t % 9, c = cyc < 4 ? '90,255,170' : cyc < 5 ? '255,190,60' : '255,70,60', yy = cyc < 4 ? -14 : cyc < 5 ? -36 : -58;
    for (const [tx, ty] of [[110, 300], [-260, 320]]) { gxRad(ctx, tx, ty + yy, 34, [[0, `rgba(${c},.9)`], [0.35, `rgba(${c},.35)`], [1, `rgba(${c},0)`]]); } }
  for (let i = 0; i < 4; i++) { const k = ((t * 0.18 + i * 0.27) % 1), dir = i % 2 ? 1 : -1, x = dir > 0 ? lerp(-800, 600, k) : lerp(600, -800, k);
    gxRad(ctx, x, 380, 16, [[0, dir > 0 ? 'rgba(255,245,220,.8)' : 'rgba(255,60,50,.8)'], [1, 'rgba(255,60,50,0)']]); }
  ctx.restore();
  // far wires + utility pole (par 0.7)
  camSet(ctx, 0.7); wl(ctx, 10, '#141420'); line2(ctx, -380, -700, -380, 600); wl(ctx, 6, '#141420'); line2(ctx, -460, -640, -300, -640); line2(ctx, -450, -590, -310, -590);
  wl(ctx, 2.2, 'rgba(15,15,25,.85)'); for (const [y0, sag] of [[-640, 90], [-590, 110], [-592, 130]]) { ctx.beginPath(); ctx.moveTo(-380, y0); ctx.quadraticCurveTo(900, y0 + sag * 2, 2600, y0 - 80); ctx.stroke(); }
  // depth of field on everything behind the building
  const bl = o.dof ?? (0.4 + Math.max(0, CAM.z - 1) * 4.5);
  if (bl > 0.6) { if (!GX.half) { GX.half = document.createElement('canvas'); GX.half.width = W / 2; GX.half.height = H / 2; }
    const hg = GX.half.getContext('2d'); hg.setTransform(1, 0, 0, 1, 0, 0); hg.filter = `blur(${bl / 2}px)`; hg.drawImage(ctx.canvas, 0, 0, W / 2, H / 2); hg.filter = 'none'; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(GX.half, 0, 0, W, H); }
  // interiors
  const fl = gxFlick(t, o);
  camSet(ctx, 0.97); putLayer(ctx, GX.L.lin); gxDrums(ctx, t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [i, tx] of [[0, 540], [1, 860], [2, 1180]]) { const a = i === 1 ? fl : 1; gxRad(ctx, tx, 307, 200, [[0, `rgba(255,250,225,${0.5 * a})`], [1, 'rgba(255,250,225,0)']], 0.4); } ctx.restore();
  if (fl < 1) { ctx.fillStyle = `rgba(20,15,30,${0.16 * (1 - fl)})`; ctx.fillRect(400, 260, 1140, 640); ctx.fillStyle = '#9a9890'; ctx.fillRect(742, 300, 236, 14); }
  camSet(ctx, 0.95); putLayer(ctx, GX.L.gin);
  { const sw = Math.sin(t * 1.3) * 0.035, bx = 760, by = -575; ctx.save(); ctx.translate(bx, by); ctx.rotate(sw); wl(ctx, 4, '#2a2a30'); line2(ctx, 0, 0, 0, 90);
    gxRR(ctx, -48, 90, 48, 380, 18, null); ctx.fillStyle = grad(ctx, -48, 0, 48, 0, [[0, '#1c0c0a'], [0.65, '#5a2018'], [0.85, '#c06a3a'], [1, '#3a1410']]); ctx.fill(); wl(ctx, 4, GXD); ctx.stroke();
    for (const yy of [150, 330]) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-48, yy, 96, 8); } ctx.restore();
    const bp = Math.sin(t * 7) * 0.04 + 0.96; wl(ctx, 3, '#222'); line2(ctx, 1150, -575, 1150, -505); ctx.beginPath(); ctx.moveTo(1120, -480); ctx.lineTo(1180, -480); ctx.lineTo(1165, -505); ctx.lineTo(1135, -505); ctx.closePath(); ctx.fillStyle = '#2a3a34'; ctx.fill(); wl(ctx, 3, GXD); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; gxRad(ctx, 1150, -472, 260 * bp, [[0, 'rgba(255,220,150,.55)'], [0.2, 'rgba(255,190,110,.2)'], [1, 'rgba(255,170,90,0)']]); ctx.restore();
    ctx.beginPath(); ctx.ellipse(1150, -474, 11, 9, 0, 0, 7); ctx.fillStyle = '#fff8e0'; ctx.fill(); }
  // facade + glass
  camSet(ctx, 1); putLayer(ctx, GX.L.fac);
  for (const [r, d] of [[[462, 298, 796, 524], -18], [[1268, 322, 174, 538], -26]]) { ctx.save(); ctx.beginPath(); ctx.rect(...r); ctx.clip(); gxPlane(ctx, d); putLayer(ctx, GX.L.lglass); ctx.restore(); }
  if (!o.noWinFrame) putLayer(ctx, GX.L.gfr);
  // TV flicker next door, lit-window flicker of the stairwell
  { const k = 0.5 + 0.5 * Math.sin(t * 11) * Math.sin(t * 3.7); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(110,160,255,${0.1 + 0.18 * k})`; ctx.fillRect(2150, -320, 200, 340); ctx.restore(); }
  // pavement, bin, light pools live
  putLayer(ctx, GX.L.pave); putLayer(ctx, GX.L.bin);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  { const a = 0.06 + 0.04 * fl; ctx.beginPath(); ctx.moveTo(470, 860); ctx.lineTo(1250, 860); ctx.lineTo(1520, 1046); ctx.lineTo(240, 1046); ctx.closePath(); ctx.fillStyle = `rgba(255,200,130,${a})`; ctx.fill(); }
  const cu = gxCar(t, o); if (cu >= 0) { const cx = lerp(-1000, 3000, cu), a = Math.sin(cu * Math.PI);
    gxRad(ctx, cx, 960, 520, [[0, `rgba(255,245,225,${0.32 * a})`], [1, 'rgba(255,245,225,0)']], 0.16);
    gxRad(ctx, cx + 120, 520, 560, [[0, `rgba(255,245,225,${0.12 * a})`], [1, 'rgba(255,245,225,0)']], 0.7); }
  ctx.restore();
  // steam from the vent
  gxSteam(ctx, t, 426, 236, 1, 1);
}
function gymExtFG(ctx, t, o = {}) {
  if (o.top) return gxTopFG(ctx, t, o);
  gxBuild();
  camSet(ctx, 1.15);
  if (!o.noLamp || !o.noHydrant) { ctx.save(); ctx.beginPath(); if (!o.noLamp) ctx.rect(-300, -900, 700, 2000); if (!o.noHydrant) ctx.rect(1500, 700, 400, 500); ctx.clip(); putLayer(ctx, GX.L.fg); ctx.restore(); }
  if (!o.noWires) { if (!GX.L.wires) GX.L.wires = cacheLayer(3800, 600, -900, -800, 0.5, 3, x => { wl(x, 7, 'rgba(8,8,14,.9)');
      for (const [y0, y1, sag] of [[-660, -560, 120], [-620, -600, 150], [-700, -520, 90]]) { x.beginPath(); x.moveTo(-900, y0); x.quadraticCurveTo(900, Math.max(y0, y1) + sag, 2800, y1); x.stroke(); } });
    camSet(ctx, 1.35); putLayer(ctx, GX.L.wires); }
}
function gymExtLight(o = {}) {
  if (o.top) Object.assign(LIT, { lamp: { x: 960, y: 1500 }, rays: 0, key: [255, 185, 120], rim: [255, 210, 160], backL: [255, 150, 80], backR: [110, 150, 255], backK: 0.8, falloff: 0.6 });
  else if (o.inside) Object.assign(LIT, { lamp: { x: 1150, y: -470 }, rays: 0.3, key: [255, 190, 120], rim: [255, 214, 160], backL: [255, 150, 80], backR: [120, 150, 255], backK: 0.6, falloff: 0.8 });
  else Object.assign(LIT, { lamp: { x: 860, y: 560 }, rays: 0.35, key: [255, 185, 115], rim: [255, 205, 150], backL: [255, 150, 80], backR: [110, 150, 255], backK: 1, falloff: 1 });
}
function gymExtWindow() {   // the part of the interior seen through the opening (behind the reveal), at par 1
  const i0 = gxPt(560, -560, -30), i1 = gxPt(1520, -110, -30), x0 = 560, y0 = i0.y, x1 = i1.x, y1 = -110;
  const a = worldToScreen(x0, y0, 1), b = worldToScreen(x1, y1, 1);
  return { world: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, sill: -110, floorY: -10, par: 0.95, screen: { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y },
    clip(ctx) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a.x, a.y, b.x - a.x, b.y - a.y); ctx.clip(); } };
}
function gymExtWindowFrame(ctx, t) { gxBuild(); camSet(ctx, 1); putLayer(ctx, GX.L.gfr); }
// ---------------------------------------------------------------- top view (s031): from the gym window down onto the pavement
// World (CAM default 960,540,1): building wall foot just below the frame (y ~ 1180), pavement y 300..1180 (suggested man's feet
// at (960, 700), s ~ 300, drawn by the shot for this angle), kerb y 250..300, road y < 250, hydrant (380, 360), lamp post base
// (1560, 285), bin (1720, 900). The laundromat light pool fans out from the bottom edge.
function gxTopBuild() {
  if (GX.topBuilt) return; GX.topBuilt = true;
  GX.T = {};
  GX.T.ground = cacheLayer(2900, 1900, -500, -400, 0.75, 0.8, x => {
    const r = rng(101);
    x.fillStyle = grad(x, 0, -400, 0, 250, [[0, '#1e1e2a'], [1, '#2c2c38']]); x.fillRect(-500, -400, 2900, 650);
    for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '200,200,220' : '0,0,0'},${0.04 + r() * 0.08})`; x.fillRect(-500 + r() * 2900, -400 + r() * 650, 2, 2); }
    for (let k = -500; k < 2400; k += 180) { x.fillStyle = 'rgba(230,225,200,.5)'; x.fillRect(k, -60, 100, 10); }   // centre dashes
    x.beginPath(); x.ellipse(700, 80, 70, 38, 0, 0, 7); x.fillStyle = '#26262e'; x.fill(); wl(x, 4, GXD); x.stroke(); for (let k = -3; k <= 3; k++) { wl(x, 2, 'rgba(255,255,255,.08)'); line2(x, 640, 80 + k * 9, 760, 80 + k * 9); }
    for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(-500, 150 + i * 22, 2900, 6); }   // tyre polish
    x.fillStyle = '#28262e'; x.fillRect(-500, 230, 2900, 22); gxRect(x, 860, 232, 990, 250, '#121218'); for (let k = 0; k < 8; k++) { x.fillStyle = '#3a3a44'; x.fillRect(866 + k * 15, 234, 6, 14); }
    x.fillStyle = grad(x, 0, 252, 0, 300, [[0, '#4a4650'], [0.4, '#a8a4ae'], [1, '#8a8690']]); x.fillRect(-500, 252, 2900, 48);
    for (let k = -500; k < 2400; k += 160) { wl(x, 2, 'rgba(20,15,25,.6)'); line2(x, k, 252, k, 300); }
    // pavement slabs in perspective (rows widen toward the camera)
    x.fillStyle = grad(x, 0, 300, 0, 1500, [[0, '#7a7782'], [1, '#8c8994']]); x.fillRect(-500, 300, 2900, 1200);
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '10,10,20'},${0.03 + r() * 0.06})`; x.fillRect(-500 + r() * 2900, 300 + r() * 1200, 1 + r() * 3, 1 + r() * 3); }
    const VP = P(960, -1800); let y = 300, h = 120; while (y < 1500) { wl(x, 3, 'rgba(30,25,40,.5)'); line2(x, -500, y, 2400, y); y += h; h *= 1.12; }
    for (let k = -14; k <= 14; k++) { const xb = 960 + k * 190, u = (300 - VP.y) / (1500 - VP.y); wl(x, 3, 'rgba(30,25,40,.45)'); line2(x, VP.x + (xb - VP.x) * u, 300, xb, 1500); }
    for (let i = 0; i < 20; i++) { wl(x, 2, 'rgba(20,15,25,.45)'); let px = -400 + r() * 2700, py = 320 + r() * 1100; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += 12 + r() * 30; py += (r() - 0.5) * 16; x.lineTo(px, py); } x.stroke(); }
    for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(30,25,35,${0.15 + r() * 0.2})`; x.beginPath(); x.ellipse(-400 + r() * 2700, 320 + r() * 1150, 4 + r() * 6, 3 + r() * 4, 0, 0, 7); x.fill(); }
    for (let i = 0; i < 40; i++) { x.fillStyle = ['#8a5a2a', '#6a4a20', '#a0702a'][i % 3]; x.save(); x.translate(-400 + r() * 2700, 320 + r() * 1100); x.rotate(r() * 3); x.beginPath(); x.ellipse(0, 0, 10, 4, 0, 0, 7); x.fill(); x.restore(); }
    // puddle by the kerb
    x.beginPath(); x.ellipse(1250, 340, 150, 36, 0.05, 0, 7); x.fillStyle = grad(x, 1100, 300, 1400, 380, [[0, '#30406a'], [0.5, '#5a5a8a'], [1, '#2a2a44']]); x.fill();
    gxRad(x, 1220, 338, 60, [[0, 'rgba(255,200,130,.5)'], [1, 'rgba(255,200,130,0)']], 0.4);
    // hopscotch in chalk (kids)
    x.save(); x.globalAlpha = 0.16; wl(x, 4, '#f0ece0'); [[300, 820], [300, 740], [260, 660], [340, 660], [300, 580]].forEach(([a, b]) => x.strokeRect(a - 40, b - 36, 80, 72)); x.restore();
    // base AO along the building foot
    x.fillStyle = grad(x, 0, 1120, 0, 1500, [[0, 'rgba(5,3,12,0)'], [1, 'rgba(5,3,12,.6)']]); x.fillRect(-500, 1120, 2900, 380);
    // lighting: cool base, warm pool from the window below, cool lamp pool
    gxOp(x, 'multiply', 1, () => { x.fillStyle = 'rgb(120,125,170)'; x.fillRect(-500, -400, 2900, 1900); });
    gxOp(x, 'lighter', 1, () => {
      x.save(); x.filter = 'blur(40px)'; x.beginPath(); x.moveTo(380, 1500); x.lineTo(1540, 1500); x.lineTo(1900, 250); x.lineTo(-40, 250); x.closePath();
      x.fillStyle = grad(x, 0, 1500, 0, 250, [[0, 'rgba(255,190,110,.5)'], [0.6, 'rgba(255,175,95,.24)'], [1, 'rgba(255,160,90,.07)']]); x.fill(); x.restore();
      gxRad(x, 1560, 280, 520, [[0, 'rgba(170,200,255,.3)'], [1, 'rgba(170,200,255,0)']], 0.55);
      gxRad(x, 1500, 1500, 300, [[0, 'rgba(255,200,130,.25)'], [1, 'rgba(255,200,130,0)']], 0.8);
    });
    for (const mx of [760, 1150]) { x.save(); x.filter = 'blur(6px)'; x.fillStyle = 'rgba(10,8,20,.45)'; x.beginPath(); x.moveTo(mx - 10, 1500); x.lineTo(mx + 10, 1500); x.lineTo(mx + (mx - 960) * 0.5 + 26, 250); x.lineTo(mx + (mx - 960) * 0.5 - 26, 250); x.closePath(); x.fill(); x.restore(); }
    // hydrant (seen from above: base, body, cap disc) + its shadow away from the window
    x.save(); x.filter = 'blur(5px)'; x.fillStyle = 'rgba(8,5,18,.5)'; x.beginPath(); x.moveTo(350, 370); x.lineTo(410, 370); x.lineTo(330, 120); x.lineTo(270, 120); x.closePath(); x.fill(); x.restore();
    x.beginPath(); x.ellipse(380, 372, 52, 26, 0, 0, 7); x.fillStyle = '#6a1a16'; x.fill(); wl(x, 4, GXD); x.stroke();
    x.beginPath(); x.ellipse(380, 340, 40, 34, 0, 0, 7); x.fillStyle = grad(x, 340, 300, 420, 380, [[0, '#a83026'], [1, '#ff9a6a']]); x.fill(); wl(x, 4, GXD); x.stroke();
    x.beginPath(); x.ellipse(380, 330, 24, 18, 0, 0, 7); x.fillStyle = '#e8c040'; x.fill(); wl(x, 3, GXD); x.stroke();
    // bin
    x.save(); x.filter = 'blur(5px)'; x.fillStyle = 'rgba(8,5,18,.5)'; x.beginPath(); x.ellipse(1760, 880, 90, 40, 0, 0, 7); x.fill(); x.restore();
    gxRR(x, 1660, 830, 1800, 930, 12, grad(x, 1660, 830, 1800, 930, [[0, '#22384e'], [1, '#5a84b0']]), 4); gxRR(x, 1676, 842, 1784, 918, 8, '#2a4058', 3);
    x.beginPath(); x.ellipse(1860, 960, 56, 40, 0.3, 0, 7); x.fillStyle = '#2a2a32'; x.fill(); wl(x, 3.5, GXD); x.stroke(); x.fillStyle = 'rgba(255,200,140,.35)'; x.beginPath(); x.ellipse(1845, 985, 20, 7, 0.3, 0, 7); x.fill();
    // parked car on the road (seen from above): shadow, body, glass with reflections, roof
    x.save(); x.translate(420, 110);
    x.save(); x.filter = 'blur(10px)'; x.fillStyle = 'rgba(5,3,12,.6)'; x.beginPath(); x.roundRect(-150, -170, 640, 300, 60); x.fill(); x.restore();
    gxRR(x, -140, -190, 470, 110, 70, grad(x, 0, -190, 0, 110, [[0, '#2a3046'], [0.5, '#4a5670'], [1, '#1c2030']]), 5);
    gxRR(x, 20, -160, 330, 80, 40, grad(x, 20, 0, 330, 0, [[0, '#1a1c2a'], [0.3, '#6a7aa0'], [0.36, '#c8d4ee'], [0.45, '#3a4466'], [1, '#141624']]), 4);
    gxRR(x, 90, -150, 260, 70, 22, grad(x, 0, -150, 0, 70, [[0, '#5a6680'], [0.5, '#3e4860'], [1, '#262c3e']]), 3);
    x.fillStyle = 'rgba(255,200,150,.35)'; x.fillRect(100, 60, 150, 4); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(110, -140, 120, 6);
    for (const [wx, wy] of [[-60, -200], [360, -200], [-60, 100], [360, 100]]) gxRR(x, wx, wy, wx + 70, wy + 22, 8, '#121218');
    x.restore();
    // cigarette butts, a bottle cap
    for (let i = 0; i < 8; i++) { x.fillStyle = '#e8d8b0'; x.save(); x.translate(200 + r() * 1500, 600 + r() * 600); x.rotate(r() * 3); x.fillRect(-6, -2, 12, 4); x.fillStyle = '#c08040'; x.fillRect(3, -2, 3, 4); x.restore(); }
  });
  // lamp post from above (par rises with height): base disc, pole foreshortened toward the camera, head
  GX.T.post = cacheLayer(700, 900, 1250, -500, 0.75, 1.2, x => {
    x.save(); x.filter = 'blur(6px)'; x.fillStyle = 'rgba(8,5,18,.45)'; x.beginPath(); x.moveTo(1540, 290); x.lineTo(1580, 290); x.lineTo(1660, -300); x.lineTo(1600, -300); x.closePath(); x.fill(); x.restore();
    x.beginPath(); x.ellipse(1560, 288, 46, 22, 0, 0, 7); x.fillStyle = '#1c1c24'; x.fill(); wl(x, 4, GXD); x.stroke();
    x.beginPath(); x.moveTo(1538, 288); x.lineTo(1582, 288); x.lineTo(1630, 20); x.lineTo(1570, 20); x.closePath(); x.fillStyle = grad(x, 1540, 0, 1630, 0, [[0, '#d09060'], [0.3, '#2a2c36'], [1, '#121218']]); x.fill(); wl(x, 4, GXD); x.stroke();
    // bike locked to it (from above)
    wl(x, 5, '#1a1a22'); for (const [bx, by] of [[1440, 240], [1700, 250]]) { x.beginPath(); x.ellipse(bx, by, 60, 14, 0, 0, 7); x.stroke(); }
    wl(x, 6, '#7a2a2a'); line2(x, 1440, 240, 1700, 250); wl(x, 5, '#2a2a30'); line2(x, 1680, 248, 1700, 222); line2(x, 1665, 225, 1735, 222);
  });
  // foreground: sill + sign top edge + gooseneck heads (heavily out of focus)
  GX.T.fg = cacheLayer(2400, 600, -240, 760, 0.5, 9, x => {
    x.fillStyle = grad(x, 0, 880, 0, 1080, [[0, '#1e3a2e'], [1, '#0c1612']]); x.fillRect(-240, 885, 2400, 480);   // sign board top
    x.fillStyle = 'rgba(160,210,180,.45)'; x.fillRect(-240, 880, 2400, 10);
    x.fillStyle = '#100c10'; x.fillRect(-240, 985, 2400, 380);   // window sill
    x.fillStyle = 'rgba(190,200,230,.35)'; x.fillRect(-240, 981, 2400, 8);
    for (const lx of [560, 1360]) { x.beginPath(); x.ellipse(lx, 905, 70, 40, 0, 0, 7); x.fillStyle = '#25443a'; x.fill(); gxRad(x, lx, 925, 140, [[0, 'rgba(255,230,170,.8)'], [1, 'rgba(255,230,170,0)']], 0.5); }
    x.fillStyle = '#0c0a0e'; x.fillRect(-240, 760, 170, 600); x.fillRect(1990, 760, 170, 600);   // window jambs
  });
}
function gxTopBG(ctx, t, o) {
  gxTopBuild();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#14141e'; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 0.92); putLayer(ctx, GX.T.ground);
  // car headlights sweeping along the road (a car passes under the window)
  const cu = gxCar(t, o); camSet(ctx, 0.92);
  if (cu >= 0) { const cx = lerp(-900, 2900, cu), a = Math.sin(cu * Math.PI); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const dy of [40, 150]) { ctx.save(); ctx.translate(cx + 200, dy); const rg = ctx.createLinearGradient(-200, 0, 500, 0); rg.addColorStop(0, `rgba(255,245,220,${0.5 * a})`); rg.addColorStop(1, 'rgba(255,245,220,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-200, -10); ctx.lineTo(500, -90); ctx.lineTo(500, 90); ctx.lineTo(-200, 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore();
    ctx.save(); ctx.filter = 'blur(2px)'; gxRR(ctx, cx - 300, 20, cx + 180, 180, 40, grad(ctx, 0, 20, 0, 180, [[0, '#3a4a6a'], [0.5, '#6a7aa0'], [1, '#22283a']]), 5);
    gxRR(ctx, cx - 170, 45, cx + 40, 155, 26, grad(ctx, cx - 170, 0, cx + 40, 0, [[0, '#1a2030'], [0.5, '#8aa0c8'], [1, '#2a3248']]), 3); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; gxRad(ctx, cx - 300, 40, 24, [[0, 'rgba(255,40,30,.9)'], [1, 'rgba(255,40,30,0)']]); gxRad(ctx, cx - 300, 160, 24, [[0, 'rgba(255,40,30,.9)'], [1, 'rgba(255,40,30,0)']]); ctx.restore(); }
  // flicker of the tube reaches the pool
  const fl = gxFlick(t, o); if (fl < 1) { camSet(ctx, 0.92); ctx.fillStyle = `rgba(10,8,20,${0.12 * (1 - fl)})`; ctx.beginPath(); ctx.moveTo(380, 1500); ctx.lineTo(1540, 1500); ctx.lineTo(1900, 250); ctx.lineTo(-40, 250); ctx.closePath(); ctx.fill(); }
  camSet(ctx, 1.05); putLayer(ctx, GX.T.post);
  camSet(ctx, 1.2); ctx.save(); ctx.globalCompositeOperation = 'lighter'; gxRad(ctx, 1600, -40, 180, [[0, 'rgba(220,235,255,.7)'], [1, 'rgba(220,235,255,0)']]); ctx.restore();
  // street tree in a pit at the kerb: canopy seen from above, out of focus, lit cool by the lamp and warm underneath
  camSet(ctx, 1.3); if (!GX.T.tree) GX.T.tree = cacheLayer(700, 600, -260, -260, 0.5, 6, x => { const r = rng(9); for (let i = 0; i < 70; i++) { const a = r() * 7, d = r() * 220, cx = 80 + Math.cos(a) * d, cy = 40 + Math.sin(a) * d * 0.8;
    x.fillStyle = `rgb(${14 + r() * 14},${28 + r() * 26},${28 + r() * 18})`; x.beginPath(); x.ellipse(cx, cy, 40 + r() * 50, 30 + r() * 40, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 10; i++) { const a = r() * 7, d = r() * 200; x.fillStyle = 'rgba(160,200,255,.14)'; x.beginPath(); x.ellipse(80 + Math.cos(a) * d, 40 + Math.sin(a) * d * 0.8 - 10, 20, 12, 0, 0, 7); x.fill(); } });
  ctx.translate(-120, 200); putLayer(ctx, GX.T.tree);
  camSet(ctx, 1.2); gxRR(ctx, 1540, -120, 1720, -40, 30, '#22242c', 4); ctx.fillStyle = 'rgba(230,240,255,.9)'; ctx.fillRect(1560, -60, 140, 10);
}
function gxTopFG(ctx, t, o) {
  gxTopBuild();
  // steam rising from the vent below the window toward the camera
  camSet(ctx, 1.4); gxSteam(ctx, t * 0.8, 260, 1180, 2.4, 1);
  // sill, sign edge, lamp heads: painted in screen space, drift with the camera at par ~1.8
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (o.signTop) { ctx.translate(0, H); ctx.scale(1, -1); }
  ctx.translate(-(CAM.x - 960) * 1.8 + (CAM.sx || 0) * 1.8, -(CAM.y - 540) * 1.8 + (CAM.sy || 0) * 1.8);
  putLayer(ctx, GX.T.fg); ctx.restore();
}
