// =================== gym_nana: Nana's old gym (shared by c04..c09) ===================
// Clutter list (a small boxing gym on the first floor over a laundromat, built from how real old club gyms look):
//  back wall: exposed brick (each brick its own tone, crumbling mortar, a painted-over patch, damp stain at the floor), a timber
//    ceiling beam with a conduit pipe and a junction box, the bulb cord; old fight posters (fictional names, torn corners, staple
//    holes, sun-faded), a small framed photo (dusty glass, unreadable until c13), a round wall clock, a round-timer box with
//    red/green lamps, a cork board of handwritten notes, a mirror strip with a chipped corner, a fire extinguisher on a bracket,
//    a light switch with a dirty halo, peg rail with skipping ropes and old gloves hanging by their laces, a radiator under the window.
//  window: a sash window with peeling frame, wavy old glass, a street lamp + the building across outside, the laundromat's glow
//    from below; the RADIO on the sill (cream bakelite case, chrome grille, a tuning dial with a red needle, two knobs).
//  ring: low platform, faded blue canvas with duct-tape patches and rosin, three ropes with tape wraps, padded corner posts with
//    cracked vinyl and gaffer, a stained apron skirt; a stool and a bucket in the corner.
//  floor: old pine boards in perspective with scuffs, a rubber mat, a bench with a towel, a broom against the wall.
//  heavy bag on a chain from the beam (cracked leather, tape at the seam), a speed-bag platform on the right wall.
//  light: NIGHT = one bare bulb over the ring (warm cone, dust) + cold street light through the window on the radio;
//         EVENING = warm bulbs + amber window; DAY = cool window light.
// Depth layers (parallax): wall 0.55 · wall props 0.6 · heavy bag 0.72 · ring back ropes 0.86 · canvas/apron 1.0 · foreground 1.3
const GY = { FL: 1010, AP: 880, CB: 760, WIN: { x0: 1180, x1: 1440, y0: 170, y1: 500 }, BULB: { x: 960, y: 250 } };
// GY.FL floor line under the apron (layer 1), GY.AP apron top / front canvas edge, GY.CB back canvas edge (layer 0.86)
const GYM = { built: {}, mood: 'night' };
function gymMood(m, over = null) { GYM.mood = m; GYM.over = over; }
const GYM_MOODS = {
  night:   { dark: 0.72, bulb: 1, win: [120, 165, 230], winA: 0.9, warm: [255, 196, 130], wallTint: 'rgba(30,22,48,', amb: 0.0 },
  evening: { dark: 0.45, bulb: 1, win: [255, 170, 110], winA: 0.7, warm: [255, 214, 170], wallTint: 'rgba(40,30,40,', amb: 0.1 },
  day:     { dark: 0.25, bulb: 0.2, win: [210, 226, 245], winA: 1.0, warm: [240, 236, 228], wallTint: 'rgba(40,50,70,', amb: 0.45 },
};
// ---------------------------------------------------------------- static painted layers (built once per mood)
function gymBrick(x, r) {
  const BW = 66, BH = 24;
  for (let row = 0; row < 60; row++) { const y = -560 + row * (BH + 4), off = row % 2 ? BW / 2 : 0;
    for (let col = -1; col < 50; col++) { const bx = -700 + col * (BW + 4) + off, k = r();
      const L = 22 + k * 12 - (y > 600 ? (y - 600) * 0.01 : 0), hue = 8 + r() * 14;
      x.fillStyle = `hsl(${hue},${32 + r() * 18}%,${L}%)`; x.fillRect(bx, y, BW, BH);
      if (r() < 0.35) { x.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.12})`; x.fillRect(bx + r() * BW * 0.6, y + r() * BH * 0.5, 6 + r() * 20, 3 + r() * 8); }   // pits
      if (r() < 0.25) { x.fillStyle = `rgba(255,220,190,${0.05 + r() * 0.06})`; x.fillRect(bx + 2, y + 2, BW - 4, 3); }   // worn top edge
      if (r() < 0.06) { const cx0 = bx + r() * BW; wl(x, 1.2, 'rgba(20,10,8,.45)'); line2(x, cx0, y, cx0 + (r() - 0.5) * 10, y + BH); }   // crack
    } }
}
function gymBuildWall(mood) {
  const M = GYM_MOODS[mood], r = rng(4040), DK = { night: 0.25, evening: 0.15, day: 0.05 }[mood];
  return cacheLayer(3400, 1900, -760, -620, 1, 0, x => {
    x.fillStyle = '#5a4a46'; x.fillRect(-760, -620, 3400, 1900);   // mortar
    gymBrick(x, r);
    // painted-over patch (old sign ghost) + damp stain along the floor
    x.fillStyle = 'rgba(210,200,185,.28)'; x.fillRect(120, -160, 560, 230); x.font = 'bold 64px Helvetica'; x.fillStyle = 'rgba(120,40,30,.16)'; x.fillText('BOXING  CLUB', 150, -60);
    x.fillStyle = grad(x, 0, 560, 0, 700, [[0, 'rgba(20,14,10,0)'], [1, 'rgba(20,14,10,.55)']]); x.fillRect(-760, 560, 3400, 140);
    // ceiling: timber beam, conduit pipe, junction box
    x.fillStyle = '#2a1e18'; x.fillRect(-760, -620, 3400, 110); x.fillStyle = '#3a2a20'; x.fillRect(-760, -510, 3400, 26); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(-760, -484, 3400, 18);
    wl(x, 10, '#55555c'); line2(x, -760, -455, 2640, -455); wl(x, 3, 'rgba(255,255,255,.18)'); line2(x, -760, -459, 2640, -459);
    for (let k = 0; k < 9; k++) { x.fillStyle = '#3a3a40'; x.fillRect(-600 + k * 400, -466, 10, 22); }
    x.fillStyle = '#4a4a52'; x.fillRect(930, -470, 60, 40); wl(x, 2, '#222'); x.strokeRect(930, -470, 60, 40);
    // floor junction: skirting board
    x.fillStyle = '#231a16'; x.fillRect(-760, 680, 3400, 26); x.fillStyle = 'rgba(255,210,170,.12)'; x.fillRect(-760, 680, 3400, 3);
    // window opening (the glass + outside is drawn live); frame, sill, radiator
    const Wd = GY.WIN; x.fillStyle = '#1a1412'; x.fillRect(Wd.x0 - 34, Wd.y0 - 34, Wd.x1 - Wd.x0 + 68, Wd.y1 - Wd.y0 + 68);
    x.fillStyle = '#6a5e52'; x.fillRect(Wd.x0 - 54, Wd.y1 + 10, Wd.x1 - Wd.x0 + 108, 22); x.fillStyle = '#857766'; x.fillRect(Wd.x0 - 54, Wd.y1 + 10, Wd.x1 - Wd.x0 + 108, 5);   // sill
    x.fillStyle = '#4a4440'; x.fillRect(Wd.x0 - 10, Wd.y1 + 70, Wd.x1 - Wd.x0 + 20, 100); for (let k = 0; k < 16; k++) { x.fillStyle = k % 2 ? '#5a534e' : '#3a3532'; x.fillRect(Wd.x0 - 6 + k * 18, Wd.y1 + 74, 12, 92); }   // radiator
    wl(x, 6, '#3a3532'); line2(x, Wd.x1 + 10, Wd.y1 + 150, Wd.x1 + 10, 690);
    // posters (fictional bills), torn corners, staples
    const poster = (px, py, w, h, ang, cols, lines) => { x.save(); x.translate(px, py); x.rotate(ang);
      x.fillStyle = cols[0]; x.fillRect(0, 0, w, h); x.fillStyle = cols[1]; x.fillRect(0, 0, w, h * 0.32); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(0, h * 0.32, w, 4);
      x.textAlign = 'center'; lines.forEach(([t, s, c, yy]) => { x.font = `bold ${s}px Helvetica`; x.fillStyle = c; x.fillText(t, w / 2, yy); });
      for (const sd of [-1, 1]) { const cx = w * (0.5 + sd * 0.2), cy = h * 0.52, rr = w * 0.085; x.fillStyle = 'rgba(30,20,20,.62)';   // two fighters squaring up (halftone photo)
        x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill(); x.beginPath(); x.moveTo(cx - rr * 1.9, cy + rr * 3.4); x.quadraticCurveTo(cx - rr * 1.6, cy + rr * 1.1, cx, cy + rr * 1.15); x.quadraticCurveTo(cx + rr * 1.6, cy + rr * 1.1, cx + rr * 1.9, cy + rr * 3.4); x.fill();
        x.beginPath(); x.ellipse(cx - sd * rr * 1.5, cy + rr * 0.8, rr * 0.6, rr * 0.5, 0, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(255,240,200,.18)'; x.fillRect(0, 0, w, h);   // sun fade
      x.fillStyle = '#4a3c38'; x.beginPath(); x.moveTo(w, h); x.lineTo(w - 30, h); x.lineTo(w, h - 40); x.fill();   // torn corner
      x.fillStyle = '#ccc'; for (const [sx, sy] of [[6, 6], [w - 10, 6], [6, h - 10]]) x.fillRect(sx, sy, 4, 3);
      x.restore(); };
    poster(170, 150, 190, 270, -0.03, ['#d9cdb0', '#a8302a'], [['FRIDAY', 26, '#fff', 40], ['FIGHT NIGHT', 22, '#f4e9d0', 72], ['ROWE  vs  KANE', 20, '#2a1a1a', 250]]);
    poster(400, 120, 170, 240, 0.02, ['#c9d0d6', '#203a6a'], [['CITY', 28, '#fff', 42], ['GOLDEN GLOVES', 16, '#e8eef4', 70], ['1984', 30, '#203a6a', 222]]);
    poster(1540, 140, 180, 250, 0.03, ['#e0d4b8', '#2a2a2a'], [['TITLE', 30, '#f0c040', 44], ['BOUT', 30, '#f0c040', 78], ['12 ROUNDS', 18, '#2a1a1a', 232]]);
    poster(1760, 190, 150, 210, -0.02, ['#d4c8a8', '#7a2a4a'], [['AMATEUR', 18, '#fff', 40], ['NIGHT', 26, '#fff', 70], ['8 PM', 22, '#3a1a2a', 190]]);
    // small framed photo (dusty, unreadable: a figure with a belt is just a pale smudge)
    x.fillStyle = '#3a2a1a'; x.fillRect(640, 230, 120, 150); x.fillStyle = '#b9b2a2'; x.fillRect(654, 244, 92, 122); x.fillStyle = 'rgba(70,64,60,.6)'; x.beginPath(); x.ellipse(700, 290, 14, 18, 0, 0, 7); x.fill(); x.fillRect(684, 306, 32, 50); x.fillStyle = 'rgba(200,170,90,.5)'; x.fillRect(680, 330, 40, 8);
    x.fillStyle = 'rgba(200,196,186,.55)'; x.fillRect(654, 244, 92, 122); x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(654, 244); x.lineTo(700, 244); x.lineTo(654, 300); x.fill();
    // wall clock + round timer
    x.beginPath(); x.arc(1760, 0, 56, 0, 7); x.fillStyle = '#e8e2d4'; x.fill(); wl(x, 8, '#2a2622'); x.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; wl(x, 3, '#333'); line2(x, 1760 + Math.cos(a) * 44, Math.sin(a) * 44, 1760 + Math.cos(a) * 50, Math.sin(a) * 50); }
    x.fillStyle = '#1a1a1e'; x.fillRect(-200, -40, 150, 70); x.fillStyle = '#330a0a'; x.beginPath(); x.arc(-160, -5, 16, 0, 7); x.fill(); x.fillStyle = '#0a2a10'; x.beginPath(); x.arc(-90, -5, 16, 0, 7); x.fill();
    // cork board with notes
    x.fillStyle = '#9a7048'; x.fillRect(1980, 160, 240, 170); for (let i = 0; i < 8; i++) { x.save(); x.translate(1996 + (i % 4) * 56, 176 + Math.floor(i / 4) * 76); x.rotate((r() - 0.5) * 0.2); x.fillStyle = ['#f4eeb0', '#ffffff', '#f6d0d8'][i % 3]; x.fillRect(0, 0, 44, 58); wl(x, 1.4, 'rgba(40,40,80,.5)'); for (let k = 0; k < 4; k++) line2(x, 5, 12 + k * 11, 38 - r() * 10, 12 + k * 11); x.restore(); }
    // mirror strip (dark reflection, chipped corner)
    x.fillStyle = '#2a3036'; x.fillRect(-640, 130, 560, 360); x.fillStyle = 'rgba(160,180,200,.18)'; x.beginPath(); x.moveTo(-640, 130); x.lineTo(-420, 130); x.lineTo(-640, 400); x.fill(); x.fillStyle = '#5a4a46'; x.beginPath(); x.moveTo(-80, 130); x.lineTo(-80, 175); x.lineTo(-118, 130); x.fill(); wl(x, 6, '#151515'); x.strokeRect(-640, 130, 560, 360);
    // extinguisher on a bracket, light switch with a dirty halo
    x.fillStyle = '#a8261e'; x.beginPath(); x.roundRect(2090, 470, 52, 150, 16); x.fill(); x.fillStyle = '#1a1a1a'; x.fillRect(2104, 450, 24, 24); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(2098, 490, 8, 110); x.fillStyle = '#e8d850'; x.fillRect(2090, 530, 52, 14);
    x.fillStyle = 'rgba(40,30,20,.35)'; x.beginPath(); x.ellipse(820, 360, 26, 34, 0, 0, 7); x.fill(); x.fillStyle = '#d8d2c4'; x.fillRect(808, 342, 24, 36);
    // peg rail: skipping ropes and old gloves hanging by their laces
    x.fillStyle = '#3a2a20'; x.fillRect(-640, 540, 560, 16); for (let k = 0; k < 6; k++) { x.fillStyle = '#c9b48a'; x.fillRect(-620 + k * 96, 548, 8, 16); }
    for (let k = 0; k < 3; k++) { const px = -616 + k * 96; wl(x, 4, ['#d84a2a', '#2a6ad8', '#e8e0d0'][k]); x.beginPath(); x.moveTo(px, 560); x.quadraticCurveTo(px - 30, 660, px + 4, 680); x.quadraticCurveTo(px + 40, 660, px + 8, 560); x.stroke(); }
    for (let k = 3; k < 6; k++) { const px = -616 + k * 96; wl(x, 2, '#ddd'); line2(x, px + 4, 560, px - 6, 600); line2(x, px + 4, 560, px + 16, 604);
      for (const dx of [-14, 18]) { x.beginPath(); x.ellipse(px + dx, 625, 22, 30, dx * 0.01, 0, 7); x.fillStyle = ['#7a2a22', '#3a2a22', '#6a5a2a'][k - 3]; x.fill(); wl(x, 3, '#120c0c'); x.stroke(); x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(px + dx - 6, 612, 8, 10, 0, 0, 7); x.fill(); } }
    // speed-bag platform on the right
    x.fillStyle = '#3a2a1e'; x.fillRect(2200, 180, 240, 30); x.fillStyle = '#251a14'; x.fillRect(2230, 210, 20, 120); x.fillStyle = '#6a3a22'; x.beginPath(); x.ellipse(2320, 250, 26, 36, 0, 0, 7); x.fill(); wl(x, 3, '#120c0c'); x.stroke();
    // mood: darken the whole wall (the bulb and window light it live)
    x.fillStyle = M.wallTint + DK + ')'; x.fillRect(-760, -620, 3400, 1900);
  });
}
function gymBuildFloor(mood) {   // the gym floor in front of the ring (pine boards in perspective), layer 1
  const M = GYM_MOODS[mood], r = rng(77);
  return cacheLayer(3600, 700, -840, GY.FL - 290, 1, 0, x => {
    const y0 = GY.FL - 290, y1 = y0 + 700;
    x.fillStyle = '#4a3424'; x.fillRect(-840, y0, 3600, 700);
    for (let i = -60; i < 60; i++) { const xb = 960 + i * 60, xt = 960 + i * 40; x.beginPath(); x.moveTo(xt, y0); x.lineTo(xt + 40, y0); x.lineTo(xb + 60, y1); x.lineTo(xb, y1); x.closePath(); x.fillStyle = `hsl(${24 + r() * 8},${30 + r() * 12}%,${20 + r() * 9}%)`; x.fill(); wl(x, 2, 'rgba(10,6,4,.7)'); x.stroke(); }
    for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(0,0,0,${0.1 + r() * 0.2})`; x.fillRect(-800 + r() * 3500, y0 + r() * 700, 2, 2 + r() * 4); }
    for (let k = 0; k < 18; k++) { x.save(); x.translate(-600 + r() * 3000, y0 + 120 + r() * 500); x.rotate(r() * 3); x.fillStyle = 'rgba(20,12,8,.22)'; x.beginPath(); x.ellipse(0, 0, 40 + r() * 60, 4 + r() * 6, 0, 0, 7); x.fill(); x.restore(); }   // scuffs
    x.fillStyle = 'rgba(255,220,180,.05)'; for (let k = 0; k < 6; k++) x.fillRect(-840, y0 + k * 110, 3600, 2);
    
  });
}
function gymBuild() { const m = GYM.mood; if (GYM.built[m]) return GYM.built[m]; GYM.built[m] = { wall: gymBuildWall(m), floor: gymBuildFloor(m) }; return GYM.built[m]; }
// ---------------------------------------------------------------- live pieces
// the window: wavy glass, outside a cold street lamp, the house across with a lit window, the laundromat glow from below
function gymWindow(ctx, t, M) {
  const Wd = GY.WIN, w = Wd.x1 - Wd.x0, h = Wd.y1 - Wd.y0;
  ctx.save(); ctx.beginPath(); ctx.rect(Wd.x0, Wd.y0, w, h); ctx.clip();
  const mood = GYM.mood;
  ctx.fillStyle = M.sky ? grad(ctx, 0, Wd.y0, 0, Wd.y1, [[0, M.sky[0]], [1, M.sky[1]]]) : mood === 'day' ? grad(ctx, 0, Wd.y0, 0, Wd.y1, [[0, '#a9c4e0'], [1, '#d8e4f0']]) : mood === 'evening' ? grad(ctx, 0, Wd.y0, 0, Wd.y1, [[0, '#3a3a6a'], [1, '#e08a5a']]) : grad(ctx, 0, Wd.y0, 0, Wd.y1, [[0, '#070a18'], [1, '#18203a']]);
  ctx.fillRect(Wd.x0, Wd.y0, w, h);
  // house across the street: dark brick facade, one lit window, gutter
  ctx.fillStyle = mood === 'day' ? '#7a6a62' : '#0e0c14'; ctx.fillRect(Wd.x0 - 10, Wd.y0 + 70, w + 20, h);
  ctx.fillStyle = mood === 'day' ? '#4a4248' : 'rgba(255,200,120,.75)'; ctx.fillRect(Wd.x0 + 150, Wd.y0 + 120, 60, 80); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(Wd.x0 + 178, Wd.y0 + 120, 4, 80);
  // street lamp head + its glow
  if (mood !== 'day') { const lx = Wd.x0 + 60, ly = Wd.y0 + 60; wl(ctx, 6, '#05060a'); line2(ctx, lx - 50, ly - 10, lx - 50, Wd.y1); line2(ctx, lx - 50, ly - 6, lx, ly - 6);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 140); rg.addColorStop(0, `rgba(${M.win},.95)`); rg.addColorStop(0.2, `rgba(${M.win},.35)`); rg.addColorStop(1, `rgba(${M.win},0)`); ctx.fillStyle = rg; ctx.fillRect(lx - 150, ly - 150, 300, 300); ctx.restore(); }
  // laundromat glow from below + drifting vent steam
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, 0, Wd.y1 - 120, 0, Wd.y1, [[0, 'rgba(120,200,190,0)'], [1, `rgba(120,200,190,${mood === 'day' ? 0.05 : 0.22})`]]); ctx.fillRect(Wd.x0, Wd.y1 - 120, w, 120);
  for (let k = 0; k < 5; k++) { const u = ((t * 0.05 + k * 0.2) % 1), sx = Wd.x0 + 220 + Math.sin(t * 0.4 + k) * 20, sy = Wd.y1 - u * 260; const rg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 40 + u * 50); rg.addColorStop(0, `rgba(200,210,230,${0.12 * (1 - u)})`); rg.addColorStop(1, 'rgba(200,210,230,0)'); ctx.fillStyle = rg; ctx.fillRect(sx - 100, sy - 100, 200, 200); }
  ctx.restore();
  // wavy old glass: faint diagonal sheen + grime at the corners
  ctx.fillStyle = 'rgba(200,220,255,.06)'; ctx.beginPath(); ctx.moveTo(Wd.x0, Wd.y0); ctx.lineTo(Wd.x0 + 90, Wd.y0); ctx.lineTo(Wd.x0 + 260, Wd.y1); ctx.lineTo(Wd.x0 + 170, Wd.y1); ctx.fill();
  const gr = ctx.createRadialGradient(Wd.x0 + w / 2, Wd.y0 + h / 2, h * 0.3, Wd.x0 + w / 2, Wd.y0 + h / 2, h * 0.8); gr.addColorStop(0, 'rgba(40,34,30,0)'); gr.addColorStop(1, 'rgba(40,34,30,.5)'); ctx.fillStyle = gr; ctx.fillRect(Wd.x0, Wd.y0, w, h);
  ctx.restore();
  // sash frame: peeling cream paint over dark wood, the meeting rail, glazing bars
  const bar = (x0, y0, x1, y1, wd) => { wl(ctx, wd + 4, '#1a1412'); line2(ctx, x0, y0, x1, y1); wl(ctx, wd, '#b8ac94'); line2(ctx, x0, y0, x1, y1); wl(ctx, 2, 'rgba(255,250,235,.4)'); line2(ctx, x0, y0 - wd * 0.3, x1, y1 - wd * 0.3); };
  bar(Wd.x0, Wd.y0 + h * 0.5, Wd.x1, Wd.y0 + h * 0.5, 16); bar(Wd.x0 + w / 2, Wd.y0, Wd.x0 + w / 2, Wd.y1, 9); bar(Wd.x0, Wd.y0 + h * 0.25, Wd.x1, Wd.y0 + h * 0.25, 7); bar(Wd.x0, Wd.y0 + h * 0.75, Wd.x1, Wd.y0 + h * 0.75, 7);
  ctx.save(); ctx.strokeStyle = '#1a1412'; ctx.lineWidth = 22; ctx.strokeRect(Wd.x0 - 6, Wd.y0 - 6, w + 12, h + 12); ctx.strokeStyle = '#a89c84'; ctx.lineWidth = 14; ctx.strokeRect(Wd.x0 - 6, Wd.y0 - 6, w + 12, h + 12);
  const rr = rng(9); ctx.fillStyle = '#3a2a1e'; for (let k = 0; k < 14; k++) ctx.fillRect(Wd.x0 - 12 + rr() * (w + 12), (rr() < 0.5 ? Wd.y0 - 12 : Wd.y1 - 2) + rr() * 8, 6 + rr() * 16, 3 + rr() * 4);   // peeling flecks
  ctx.restore();
}
// the radio (cream bakelite, chrome grille, tuning dial with a red needle, two knobs). Local units: px at scale 1, origin = bottom centre.
// vol 0..1 turns the knob and moves the needle to the red stop; shake = grille buzz; glow = dial lamp
function gymRadio(ctx, x, y, s, o = {}) {
  const vol = o.vol ?? 1, t = o.t ?? 0, shake = o.shake ?? 0;
  ctx.save(); ctx.translate(x + (shake ? Math.sin(t * 90) * shake : 0), y); ctx.scale(s, s);
  // shadow on the sill
  ctx.save(); ctx.filter = 'blur(4px)'; ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.ellipse(6, 0, 108, 9, 0, 0, 7); ctx.fill(); ctx.restore();
  // case: rounded box with a domed top
  const body = c => { c.moveTo(-100, 0); c.lineTo(-100, -70); c.quadraticCurveTo(-100, -118, -52, -122); c.lineTo(52, -122); c.quadraticCurveTo(100, -118, 100, -70); c.lineTo(100, 0); c.closePath(); };
  ctx.beginPath(); body(ctx); ctx.fillStyle = grad(ctx, -100, -122, 100, 0, [[0, '#efe4cc'], [0.5, '#d6c6a4'], [1, '#a8946e']]); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.line; ctx.stroke();
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-92, -116, 184, 6); ctx.fillStyle = 'rgba(60,40,20,.25)'; ctx.fillRect(-100, -8, 200, 8);
  ctx.fillStyle = 'rgba(90,70,40,.18)'; const rr = rng(31); for (let k = 0; k < 30; k++) ctx.fillRect(-96 + rr() * 190, -118 + rr() * 116, 2, 2); ctx.restore();   // worn bakelite specks
  // chrome grille (left): horizontal slats
  ctx.save(); ctx.beginPath(); ctx.roundRect(-86, -104, 98, 90, 10); ctx.fillStyle = '#2a2420'; ctx.fill(); ctx.clip();
  for (let k = 0; k < 11; k++) { const yy = -100 + k * 8.4; ctx.fillStyle = grad(ctx, 0, yy, 0, yy + 5, [[0, '#f4f4f8'], [0.5, '#8a8c96'], [1, '#3a3a40']]); ctx.fillRect(-86, yy, 98, 5); }
  if (o.glint) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(${o.glint},.5)`; ctx.fillRect(-86, -104, 98, 30); }
  ctx.restore(); ctx.beginPath(); ctx.roundRect(-86, -104, 98, 90, 10); ctx.lineWidth = 4; ctx.strokeStyle = C.line; ctx.stroke();
  // tuning dial (right top): cream face, scale ticks, numbers, red stop, needle
  ctx.beginPath(); ctx.roundRect(22, -104, 66, 40, 6); ctx.fillStyle = o.lamp ? '#fff1c8' : '#e9dcb8'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = C.line; ctx.stroke();
  if (o.lamp) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(55, -84, 2, 55, -84, 50); rg.addColorStop(0, `rgba(255,210,130,${0.5 * o.lamp})`); rg.addColorStop(1, 'rgba(255,210,130,0)'); ctx.fillStyle = rg; ctx.fillRect(0, -140, 110, 110); ctx.restore(); }
  ctx.lineWidth = 1.4; ctx.strokeStyle = '#3a3020'; for (let k = 0; k <= 10; k++) line2(ctx, 28 + k * 5.4, -100, 28 + k * 5.4, k % 5 ? -95 : -92);
  ctx.fillStyle = '#c4202e'; ctx.fillRect(80, -101, 6, 10);
  ctx.save(); ctx.translate(28 + (o.needle ?? 0.62) * 54, -98); ctx.rotate(Math.sin(t * 40) * 0.03 * shake); ctx.fillStyle = '#c4202e'; ctx.fillRect(-1.2, -2, 2.4, 30); ctx.restore();
  // knobs (bottom right): volume (turns) + tuning
  const knob = (kx, ky, a, R) => { ctx.beginPath(); ctx.arc(kx, ky, R, 0, 7); ctx.fillStyle = grad(ctx, kx - R, ky - R, kx + R, ky + R, [[0, '#5a4a3a'], [1, '#1e1610']]); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.line; ctx.stroke();
    for (let k = 0; k < 14; k++) { const b = a + k / 14 * Math.PI * 2; ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,240,220,.25)'; line2(ctx, kx + Math.cos(b) * R * 0.75, ky + Math.sin(b) * R * 0.75, kx + Math.cos(b) * R * 0.95, ky + Math.sin(b) * R * 0.95); }
    ctx.lineWidth = 3; ctx.strokeStyle = '#f0e6d0'; line2(ctx, kx, ky, kx + Math.cos(a) * R * 0.8, ky + Math.sin(a) * R * 0.8); };
  knob(38, -32, -Math.PI * 0.75 + vol * Math.PI * 1.5, 16); knob(76, -32, 0.6, 13);
  ctx.restore();
  return { grille: P(x - 37 * s, y - 59 * s), knob: P(x + 38 * s, y - 32 * s), s };
}
const RADIO = { x: 1300, y: GY.WIN.y1 + 10 };   // on the sill (wall layer 0.55)
// the bare bulb on its cord (layer 0.86): returns the screen point of the filament
function gymBulb(ctx, t, on = 1) {
  const b = GY.BULB, sw = Math.sin(t * 0.7) * 3;
  wl(ctx, 3, '#0c0a0a'); ctx.beginPath(); ctx.moveTo(b.x, -600); ctx.quadraticCurveTo(b.x + sw * 0.5, (b.y - 600) / 2, b.x + sw, b.y - 26); ctx.stroke();
  ctx.fillStyle = '#2a2622'; ctx.fillRect(b.x + sw - 9, b.y - 30, 18, 14);
  ctx.beginPath(); ctx.ellipse(b.x + sw, b.y, 17, 21, 0, 0, 7); ctx.fillStyle = on > 0.5 ? '#fff6dc' : '#6a6460'; ctx.fill(); wl(ctx, 2, 'rgba(40,30,20,.8)'); ctx.stroke();
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const rg = ctx.createRadialGradient(b.x + sw, b.y, 4, b.x + sw, b.y, 220); rg.addColorStop(0, `rgba(255,236,190,${0.95 * on})`); rg.addColorStop(0.15, `rgba(255,210,150,${0.45 * on})`); rg.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = rg; ctx.fillRect(b.x - 240, b.y - 240, 480, 480);
    wl(ctx, 1.6, 'rgba(255,255,240,.95)'); ctx.beginPath(); ctx.moveTo(b.x + sw - 5, b.y + 4); ctx.lineTo(b.x + sw - 2, b.y - 4); ctx.lineTo(b.x + sw + 2, b.y + 4); ctx.lineTo(b.x + sw + 5, b.y - 4); ctx.stroke(); ctx.restore(); }
  return P(b.x + sw, b.y);
}
// heavy bag on a chain (layer 0.72), swing angle a (rad), spin = twist 0..1 (tape seam slides round)
function gymBag(ctx, x, top, a = 0, spin = 0, scale = 1) {
  ctx.save(); ctx.translate(x, top); ctx.rotate(a); ctx.scale(scale, scale);
  wl(ctx, 5, '#2a2a2e'); for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(0, 12 + k * 15, k % 2 ? 3 : 6, 8, 0, 0, 7); ctx.stroke(); }
  for (const s of [-1, 1]) { wl(ctx, 3, '#2a2a2e'); line2(ctx, 0, 140, s * 40, 175); }
  ctx.beginPath(); ctx.ellipse(0, 175, 46, 10, 0, 0, 7); ctx.fillStyle = '#2a1a14'; ctx.fill();
  const body = c => { c.moveTo(-50, 178); c.lineTo(50, 178); c.quadraticCurveTo(56, 360, 50, 520); c.quadraticCurveTo(0, 548, -50, 520); c.quadraticCurveTo(-56, 360, -50, 178); c.closePath(); };
  ctx.beginPath(); body(ctx); ctx.fillStyle = grad(ctx, -50, 0, 50, 0, [[0, '#3a1a14'], [0.4, '#7a3a28'], [0.7, '#5a2a1c'], [1, '#24100c']]); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.line; ctx.stroke();
  ctx.save(); ctx.beginPath(); body(ctx); ctx.clip();
  const sx = Math.sin(spin * Math.PI * 2) * 44; ctx.fillStyle = 'rgba(190,190,190,.75)'; ctx.fillRect(sx - 7, 178, 14, 350); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(sx + 5, 178, 3, 350);   // tape seam
  wl(ctx, 2, 'rgba(20,6,4,.6)'); const r = rng(61); for (let k = 0; k < 14; k++) { const yy = 200 + r() * 300, xx = -40 + r() * 80; line2(ctx, xx, yy, xx + 8 + r() * 14, yy + 2 + r() * 6); }   // cracks
  ctx.fillStyle = 'rgba(255,200,160,.18)'; ctx.fillRect(-30, 178, 14, 340);
  ctx.restore(); ctx.restore();
}
// ring pieces. Back (layer 0.86): two posts + back ropes + far side ropes. Front (layer 1): canvas edge, apron, skirt, front posts + ropes.
const GY_RING = { bx0: 420, bx1: 1500, fx0: 250, fx1: 1670 };
function gymPost(ctx, x, yb, h, pad, w = 22) {
  ctx.fillStyle = '#6a6c74'; ctx.fillRect(x - w * 0.35, yb - h, w * 0.7, h); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x - w * 0.3, yb - h, 3, h);
  ctx.beginPath(); ctx.roundRect(x - w, yb - h * 0.92, w * 2, h * 0.72, w * 0.5); ctx.fillStyle = pad; ctx.fill(); wl(ctx, 4, C.line); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x - w * 0.7, yb - h * 0.9, w * 0.4, h * 0.7); ctx.fillStyle = 'rgba(40,40,40,.65)'; ctx.fillRect(x - w, yb - h * 0.55, w * 2, h * 0.08);   // gaffer band
  wl(ctx, 1.5, 'rgba(0,0,0,.4)'); line2(ctx, x - w * 0.2, yb - h * 0.8, x + w * 0.3, yb - h * 0.7); line2(ctx, x + w * 0.1, yb - h * 0.4, x + w * 0.6, yb - h * 0.45); ctx.restore();   // cracks in the vinyl
}
function gymRope(ctx, x0, y0, x1, y1, col, w = 9, sag = 8) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1); wl(ctx, w + 5, C.line); ctx.stroke(); wl(ctx, w, col); ctx.stroke();
  ctx.save(); ctx.translate(0, -w * 0.28); wl(ctx, w * 0.25, 'rgba(255,245,235,.4)'); ctx.stroke(); ctx.restore();
  for (let k = 1; k < 5; k++) { const u = k / 5, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + sag * 4 * u * (1 - u) * 0.5; ctx.fillStyle = '#d8d2c4'; ctx.fillRect(x - 6, y - w / 2 - 1, 12, w + 2); wl(ctx, 1.5, C.line); ctx.strokeRect(x - 6, y - w / 2 - 1, 12, w + 2); }   // tape wraps
}
const GY_ROPES = ['#b8303a', '#e8e2d6', '#3a58b8'];
function gymRingBack(ctx, t) {
  const yb = GY.CB, H0 = 250, ys = [0.36, 0.64, 0.92].map(k => yb - H0 * k);
  gymPost(ctx, GY_RING.bx0, yb, H0 + 20, '#2f5ad8'); gymPost(ctx, GY_RING.bx1, yb, H0 + 20, '#b8303a');
  ys.forEach((y, i) => gymRope(ctx, GY_RING.bx0, y, GY_RING.bx1, y, GY_ROPES[i], 7, 6));
}
function gymCanvas(ctx, t) {   // layer 1: canvas trapezoid from the back edge (projected) to the apron front
  const yb = GY.CB + (GY.AP - GY.CB) * 0.1, ya = GY.AP;
  ctx.beginPath(); ctx.moveTo(GY_RING.bx0 - 40, yb); ctx.lineTo(GY_RING.bx1 + 40, yb); ctx.lineTo(GY_RING.fx1 + 60, ya); ctx.lineTo(GY_RING.fx0 - 60, ya); ctx.closePath();
  ctx.fillStyle = grad(ctx, 0, yb, 0, ya, [[0, '#4a5a7a'], [1, '#6a7a98']]); ctx.fill();
  ctx.save(); ctx.clip(); const r = rng(303);
  for (let k = 0; k < 26; k++) { ctx.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.08)' : 'rgba(20,20,40,.12)'; ctx.beginPath(); ctx.ellipse(400 + r() * 1100, yb + r() * (ya - yb), 20 + r() * 60, 3 + r() * 5, 0, 0, 7); ctx.fill(); }   // rosin + sweat stains
  for (const [px, py, pw, pa] of [[620, 0.55, 90, 0.1], [1240, 0.3, 70, -0.05], [980, 0.8, 120, 0.02]]) { ctx.save(); ctx.translate(px, lerp(yb, ya, py)); ctx.rotate(pa); ctx.fillStyle = 'rgba(150,150,160,.7)'; ctx.fillRect(-pw / 2, -7, pw, 14); wl(ctx, 1.2, 'rgba(0,0,0,.3)'); ctx.strokeRect(-pw / 2, -7, pw, 14); ctx.restore(); }   // duct-tape patches
  ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let k = 0; k < 8; k++) ctx.fillRect(0, lerp(yb, ya, k / 8), W * 2, 1);
  ctx.restore();
}
function gymApron(ctx, t) {   // layer 1: apron lip + skirt down to the floor + front posts + front ropes (the ropes behind people sitting on the edge)
  const ya = GY.AP, yf = GY.FL;
  ctx.fillStyle = '#2a3040'; ctx.fillRect(GY_RING.fx0 - 80, ya, GY_RING.fx1 - GY_RING.fx0 + 160, 16);
  ctx.fillStyle = grad(ctx, 0, ya + 16, 0, yf, [[0, '#26324a'], [1, '#141a26']]); ctx.fillRect(GY_RING.fx0 - 76, ya + 16, GY_RING.fx1 - GY_RING.fx0 + 152, yf - ya - 16);
  const r = rng(808); ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 9; k++) ctx.fillRect(GY_RING.fx0 - 60 + k * 175 + r() * 30, ya + 16, 3, yf - ya - 16);   // skirt folds
  for (let k = 0; k < 5; k++) { ctx.fillStyle = `rgba(150,130,100,${0.08 + r() * 0.08})`; ctx.beginPath(); ctx.ellipse(GY_RING.fx0 + r() * 1400, yf - 20 - r() * 40, 60 + r() * 80, 14, 0, 0, 7); ctx.fill(); }   // scuffs, stains
  ctx.font = 'bold 34px Helvetica'; ctx.fillStyle = 'rgba(230,220,200,.22)'; ctx.textAlign = 'center'; ctx.fillText('NANA\'S', 960, ya + 82);
  wl(ctx, 4, C.line); line2(ctx, GY_RING.fx0 - 80, ya, GY_RING.fx1 + 80, ya); wl(ctx, 2, 'rgba(255,240,220,.25)'); line2(ctx, GY_RING.fx0 - 80, ya + 2, GY_RING.fx1 + 80, ya + 2);
}
const GY_FRONT_ROPES = k => [0.3, 0.55, 0.8].map(u => GY.AP - 300 * u);
function gymFrontRopes(ctx, t, o = {}) {
  gymPost(ctx, GY_RING.fx0, GY.AP, 300, '#2f5ad8', 26); gymPost(ctx, GY_RING.fx1, GY.AP, 300, '#b8303a', 26);
  GY_FRONT_ROPES().forEach((y, i) => gymRope(ctx, GY_RING.fx0, y, GY_RING.fx1, y, GY_ROPES[i], 10, 10));
  // side ropes running back to the back posts
  for (const [fx, bx] of [[GY_RING.fx0, GY_RING.bx0], [GY_RING.fx1, GY_RING.bx1]]) GY_FRONT_ROPES().forEach((y, i) => { const yb = GY.CB - 250 * [0.36, 0.64, 0.92][i] - (GY.AP - GY.CB) * 0; gymRope(ctx, fx, y, bx, yb + (GY.AP - GY.CB) * 0.05, GY_ROPES[i], 8, 4); });
}
// stool + bucket in the blue corner, towel on the bench (layer 1, outside the ropes, on the floor)
function gymCornerKit(ctx, t) {
  const x = 120, y = GY.FL + 20;
  ctx.fillStyle = '#1e1a18'; ctx.beginPath(); ctx.ellipse(x, y - 110, 44, 12, 0, 0, 7); ctx.fill(); wl(ctx, 6, '#3a3430'); line2(ctx, x - 30, y - 106, x - 38, y); line2(ctx, x + 30, y - 106, x + 38, y); line2(ctx, x, y - 104, x, y - 4);
  ctx.beginPath(); ctx.moveTo(x + 70, y - 70); ctx.lineTo(x + 130, y - 70); ctx.lineTo(x + 122, y); ctx.lineTo(x + 78, y); ctx.closePath(); ctx.fillStyle = '#2a5ab8'; ctx.fill(); wl(ctx, 4, C.line); ctx.stroke(); wl(ctx, 3, '#999'); ctx.beginPath(); ctx.arc(x + 100, y - 70, 32, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#e8e2d8'; ctx.beginPath(); ctx.moveTo(x - 40, y - 114); ctx.quadraticCurveTo(x, y - 128, x + 30, y - 112); ctx.lineTo(x + 26, y - 60); ctx.quadraticCurveTo(x + 10, y - 70, x - 4, y - 58); ctx.closePath(); ctx.fill(); wl(ctx, 3, C.line); ctx.stroke();
  // broom against the apron
  wl(ctx, 7, '#6a4a2a'); line2(ctx, 1820, GY.AP - 60, 1760, GY.FL + 10); ctx.save(); ctx.translate(1760, GY.FL + 10); ctx.rotate(0.6); ctx.fillStyle = '#c8a860'; ctx.fillRect(-36, -14, 72, 24); wl(ctx, 3, C.line); ctx.strokeRect(-36, -14, 72, 24); ctx.restore();
}
// ---------------------------------------------------------------- the whole set, back to front, up to the figures
// o.dof: background blur px (default from the camera zoom); o.noRing; o.bag {x, a, spin}; o.radio {vol, shake, glint, lamp}; returns screen points
const [LMC, lmg] = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; })();
// light map (screen space): the room's ambient times the motivated sources, multiplied over the painted set
function gymLightMap(ctx, M, o) {
  lmg.setTransform(1, 0, 0, 1, 0, 0); lmg.globalCompositeOperation = 'source-over'; lmg.filter = 'none';
  const amb = GYM.mood === 'night' ? [30, 26, 48] : GYM.mood === 'evening' ? [74, 64, 76] : [150, 160, 175];
  lmg.fillStyle = `rgb(${amb})`; lmg.fillRect(0, 0, W, H); lmg.globalCompositeOperation = 'lighter';
  const rad = (p, f, rx, ry, col, a) => { const c = W2S(p, f), z = 1 + (CAM.z - 1) * f; lmg.save(); lmg.translate(c.x, c.y); lmg.scale(1, ry / rx); const r = rx * z, gr = lmg.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.45, `rgba(${col},${a * 0.55})`); gr.addColorStop(1, `rgba(${col},0)`); lmg.fillStyle = gr; lmg.beginPath(); lmg.arc(0, 0, r, 0, 7); lmg.fill(); lmg.restore(); };
  const b = GY.BULB, w = GY.WIN, wx = (w.x0 + w.x1) / 2;
  if (M.bulb > 0) { rad(P(b.x, GY.AP - 30), 1, 760, 150, M.warm, 0.95 * M.bulb); rad(P(b.x, b.y + 120), 0.86, 820, 620, M.warm, 0.6 * M.bulb); rad(P(b.x, b.y + 260), 0.55, 900, 700, M.warm, 0.35 * M.bulb); }
  rad(P(wx, w.y1 - 40), 0.55, 420, 380, M.win, 0.7 * M.winA); rad(P(wx + 160, GY.FL + 40), 1, 520, 90, M.win, 0.35 * M.winA);
  if (o.extraLight) o.extraLight(lmg, rad);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(LMC, 0, 0); ctx.restore();
}
// o.dof: background blur px (default from the camera zoom); o.noRing; o.bag {x, a, spin}; o.radio {vol, shake, glint, lamp}; returns screen points
function gymBG(ctx, t, o = {}) {
  const M = Object.assign({}, GYM_MOODS[GYM.mood], GYM.over || {}), L = gymBuild();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#060508'; ctx.fillRect(0, 0, W, H);
  camSet(ctx, 0.55); putLayer(ctx, L.wall);
  camSet(ctx, 0.72); const bg = o.bag || {}; if (bg.x !== null) gymBag(ctx, bg.x ?? 1880, -520, bg.a ?? 0, bg.spin ?? 0);
  if (!o.noRing) { camSet(ctx, 0.86); gymRingBack(ctx, t); }
  camSet(ctx, 1); putLayer(ctx, L.floor);
  if (!o.noRing) { gymCanvas(ctx, t); gymApron(ctx, t); }
  if (o.kit !== false) gymCornerKit(ctx, t);
  if (!o.noRing && o.frontRopes !== false) gymFrontRopes(ctx, t);
  gymLightMap(ctx, M, o);
  // emitters and the things they light, after the multiply: the window, the radio in its light, the bulb, the cones
  camSet(ctx, 0.55); gymWindow(ctx, t, M);
  let rad = { grille: P(RADIO.x - 23, RADIO.y - 37), knob: P(RADIO.x + 24, RADIO.y - 20) };
  if (!o.radioSharp) rad = gymRadioLit(ctx, t, M, o.radio || {});
  const radioS = W2S(rad.grille, 0.55), knobS = W2S(rad.knob, 0.55);
  camSet(ctx, 0.86); const bulbW = gymBulb(ctx, t, M.bulb), bulbS = W2S(bulbW, 0.86);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const b = GY.BULB;
  ctx.fillStyle = grad(ctx, 0, b.y, 0, GY.AP + 40, [[0, `rgba(${M.warm},${0.13 * M.bulb})`], [1, `rgba(${M.warm},0)`]]); ctx.beginPath(); ctx.moveTo(b.x - 14, b.y); ctx.lineTo(b.x + 14, b.y); ctx.lineTo(b.x + 560, GY.AP + 40); ctx.lineTo(b.x - 560, GY.AP + 40); ctx.closePath(); ctx.fill();
  camSet(ctx, 0.55); const w = GY.WIN; ctx.fillStyle = grad(ctx, 0, w.y0, 0, GY.FL + 300, [[0, `rgba(${M.win},${0.08 * M.winA})`], [1, `rgba(${M.win},0)`]]); ctx.beginPath(); ctx.moveTo(w.x0, w.y0); ctx.lineTo(w.x1, w.y0); ctx.lineTo(w.x1 + 300, GY.FL + 300); ctx.lineTo(w.x0 + 150, GY.FL + 300); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (o.motes !== false) { const a = W2S(P(b.x, b.y + 30), 0.86), z = 1 + (CAM.z - 1) * 0.86; motes(ctx, t, a, 520 * z, (GY.AP - b.y) * z, 110, 5, 0.9 * M.bulb); }
  const bl = o.dof ?? (0.4 + Math.max(0, CAM.z - 1) * 3.2);
  if (bl > 0.5) blurCopy(Math.min(bl, 24));
  if (o.radioSharp) gymRadioLit(ctx, t, M, o.radio || {});
  return { radio: radioS, knob: knobS, bulb: bulbS };
}
// the radio drawn on its own layer, then lit by the window: cool shadow over it, a cold rim from the street lamp, a warm kiss from the bulb
const [RDC, rdg] = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; })();
function gymRadioLit(ctx, t, M, ro) {
  rdg.setTransform(1, 0, 0, 1, 0, 0); rdg.globalCompositeOperation = 'source-over'; rdg.clearRect(0, 0, W, H); camSet(rdg, 0.55);
  const rad = gymRadio(rdg, RADIO.x, RADIO.y, 0.62, Object.assign({ t, lamp: GYM.mood === 'day' ? 0 : 1 }, ro));
  rdg.setTransform(1, 0, 0, 1, 0, 0); rdg.globalCompositeOperation = 'source-atop';
  const c = W2S(P(RADIO.x, RADIO.y - 60), 0.55), z = 1 + (CAM.z - 1) * 0.55;
  rdg.fillStyle = GYM.mood === 'night' ? 'rgba(14,16,34,.5)' : 'rgba(30,20,20,.25)'; rdg.fillRect(0, 0, W, H);
  const gr = rdg.createLinearGradient(c.x - 120 * z, c.y - 130 * z, c.x + 60 * z, c.y + 40 * z); gr.addColorStop(0, `rgba(${M.win},.45)`); gr.addColorStop(1, `rgba(${M.win},0)`); rdg.globalCompositeOperation = 'lighter'; rdg.fillStyle = gr; rdg.fillRect(0, 0, W, H);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(RDC, 0, 0); return rad;
}
// after the figures: the front ropes stay behind people sitting on the edge, so they go in gymBG via o.front=false;
// foreground pieces (layer 1.3, out of focus) are drawn by the shot when the framing needs them.
function gymFore(ctx, t, items) {
  for (const it of items) { camSet(ctx, it.par ?? 1.3); ctx.save(); if (it.blur) ctx.filter = `blur(${it.blur}px)`; it.draw(ctx); ctx.restore(); }
}
function gymLight() {   // light3d for this set: the bulb as the lamp, warm key; back lights = cold window (right) + dim warm (left)
  const M = GYM_MOODS[GYM.mood];
  Object.assign(LIT, { lamp: { x: GY.BULB.x, y: GY.BULB.y - 200 }, rays: GYM.mood === 'night' ? 0.7 : 0.4, key: M.warm, rim: [255, 228, 190], backL: [255, 150, 90], backR: M.win, backK: 0.8, falloff: 0.8 });
}

// aim the camera so the world point p (on parallax layer f) lands at screen (sx, sy) with that layer zoomed to zr
function camOn(p, f, zr, sx = 960, sy = 540, rot = 0) { const z = 1 + (zr - 1) / f; const cx = p.x - (sx - 960) / zr, cy = p.y - (sy - 540) / zr; camTo({ x: 960 + (cx - 960) / f, y: 540 + (cy - 540) / f, z, rot }); }

// the framed photo on the wall (layer 0.55, over the cached copy, sharp at any zoom): a young woman holding a title belt,
// black-and-white, behind dusty glass; her face stays unreadable until chunk 13 (dust + glare). o.glare 0..1, o.reflect(ctx) draws a reflection
const PHOTO = { x: 700, y: 305, w: 120, h: 150 };
function gymPhoto(ctx, t, o = {}) {
  const { x, y, w, h } = PHOTO; ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#2a1c12'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = grad(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#5a3e26'], [1, '#2a1c12']]); ctx.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6);
  const iw = w - 28, ih = h - 28; ctx.save(); ctx.beginPath(); ctx.rect(-iw / 2, -ih / 2, iw, ih); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, -ih / 2, 0, ih / 2, [[0, '#cfcac0'], [1, '#9a958c']]); ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  // the woman: a dark stickman head, short dark hair, a light top, both arms up holding a belt over her head; ropes behind
  ctx.strokeStyle = 'rgba(60,56,52,.35)'; ctx.lineWidth = 1.2; for (const yy of [-8, 4, 16]) { ctx.beginPath(); ctx.moveTo(-iw / 2, yy); ctx.lineTo(iw / 2, yy + 3); ctx.stroke(); }
  ctx.fillStyle = '#3a3632'; ctx.beginPath(); ctx.arc(0, -12, 10, 0, 7); ctx.fill(); ctx.fillStyle = '#26221f'; ctx.beginPath(); ctx.arc(0, -15, 10.5, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
  ctx.fillStyle = '#e8e4dc'; ctx.beginPath(); ctx.moveTo(-12, -1); ctx.lineTo(12, -1); ctx.lineTo(10, 30); ctx.lineTo(-10, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a4642'; ctx.fillRect(-10, 30, 20, 30); ctx.strokeStyle = '#3a3632'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, 2); ctx.lineTo(-22, -22); ctx.moveTo(10, 2); ctx.lineTo(22, -22); ctx.stroke();
  ctx.strokeStyle = '#3a3430'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.quadraticCurveTo(0, -40, 26, -24); ctx.stroke(); ctx.fillStyle = '#c8c0a8'; ctx.beginPath(); ctx.ellipse(0, -33, 13, 10, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8a826c'; ctx.beginPath(); ctx.ellipse(0, -33, 7, 5, 0, 0, 7); ctx.fill();   // the belt: centre plate + side panels
  ctx.fillStyle = '#26221f'; ctx.beginPath(); ctx.moveTo(-8, -18); ctx.quadraticCurveTo(-20, -8, -16, 8); ctx.quadraticCurveTo(-11, -4, -5, -12); ctx.closePath(); ctx.fill();   // ponytail
  // grain, dust, a fingerprint smear, glare: the face is unreadable
  const r = rng(13); for (let i = 0; i < 400; i++) { ctx.fillStyle = `rgba(${r() < 0.5 ? '255,255,250' : '40,36,30'},${r() * 0.12})`; ctx.fillRect(-iw / 2 + r() * iw, -ih / 2 + r() * ih, 1, 1); }
  ctx.fillStyle = 'rgba(210,205,195,.42)'; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(230,226,215,${0.2 + r() * 0.3})`; ctx.beginPath(); ctx.arc(-iw / 2 + r() * iw, -ih / 2 + r() * ih, 0.4 + r() * 1.3, 0, 7); ctx.fill(); }
  const gl = o.glare ?? 0.6; ctx.fillStyle = `rgba(255,255,255,${0.35 * gl})`; ctx.beginPath(); ctx.moveTo(-iw / 2 - 10, -24); ctx.lineTo(-iw / 2 + 30, -ih / 2); ctx.lineTo(-iw / 2 + 62, -ih / 2); ctx.lineTo(-iw / 2 + 4, 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(255,252,240,${0.55 * gl})`; ctx.beginPath(); ctx.ellipse(-2, -13, 16, 12, -0.5, 0, 7); ctx.fill();   // glare blob right over the face
  if (o.reflect) o.reflect(ctx, iw, ih);
  ctx.restore();
  ctx.lineWidth = 2; ctx.strokeStyle = '#120c08'; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.strokeRect(-iw / 2, -ih / 2, iw, ih);
  ctx.restore();
}
