// =================== c02 set: school_field (the grass field behind the school, late afternoon, being lined for a track meet) ===================
// Clutter list (from how a real school sports field looks on a meet-prep afternoon):
//  sky: clear, deep blue overhead to a warm haze at the horizon, a low sun just above the far tree line, a few small lit clouds, birds;
//  far: low hills, roofs of houses, a water tower, power poles and sagging lines, all lost in warm haze;
//  tree line: big deciduous trees behind the fence, backlit (dark crowns, glowing edges, sun breaking through a gap);
//  school (back wall): two storeys of brick with mortar, soldier-course lintels, concrete sills with drip stains, aluminium windows
//    (sky reflections, blinds, ceiling tubes, paper art), a steel fire door with push-bar plate, EXIT box light and wall-pack lamp,
//    concrete stoop, downspouts, a condenser unit, a dumpster, rooftop HVAC boxes, vent stacks, a roof ladder, a faded painted owl sign;
//  flagpole with a school pennant (live), halyard slapping the pole;
//  chain-link fence: galvanised posts, top rail, tension wire, mesh glinting against the sun, an open double gate, weeds at the base,
//    a bent patch, a small sign;
//  meet prep: pop-up canopy with a table (clipboards, stopwatch, starter's box, water jug), stacked hurdles, cones,
//    aluminium bleachers (5 rows, A-frames, guard rails as pipes, backpacks/jacket/clipboard left on them);
//  field: mown grass with blade variation and mowing stripes, old faded lane lines, fresh bright lines, a start line with painted
//    lane numbers, a long-jump pit with raked sand, take-off board and a rake; a string line on pegs guiding the line marker;
//  near: the wheeled line-marker cart (hopper of white lime powder, brush chute, long handle), a torn paper sack marked LIME with a
//    hand-drawn hazard sign, spilled powder, a water bottle, a backpack; powder dust hanging in the sun near the cart.
// Time: golden hour sliding into dusk (crickets): sun on the horizon, first classroom lights on, floodlights warming up.
// Light: low warm sun behind the field, slightly left of centre (backlight): long soft cool shadows toward the camera, rim light on every
//  edge facing the sun, cool sky fill on faces toward the camera, warm haze with distance (atmospheric perspective).
//
// World / depth model (true ground perspective): a ground point at distance d metres has parallax f = 12/d, sits at layer y = 450 + 450 f
//  (horizon 450, figure plane f = 1 at FL = 900), 230 f px per metre. Lateral metres X map to layer x = 960 + 230 f X.
//
// API
//  fieldBG(ctx, t, o)  everything behind the figures. Options:
//     o.lineTo   figure-plane x up to which the fresh lane line (y 905) is painted (default 1250; the cart stands there)
//     o.cart     false = no cart drawn by the set; or {x, s, mir} (default {x: o.lineTo})
//     o.sack     false = no sack; or {x, y, s} (default x = cart x + 230, y 918)
//     o.dust     0..1 powder dust motes near the cart (default 1)
//     o.dusk     0..1 late afternoon -> grey/blue dusk (sun sinks, light cools; c02_s028/s029)
//     o.hopper   true = insert: the cart's hopper and powder fill the frame, the sack beside it (screen space; CAM ignored except CAM.sx/sy)
//     o.dof      override depth-of-field blur px
//     o.floods   0..1 floodlights over the track (default 0.7, flickering as they warm up)
//  fieldFG(ctx, t, o)  out-of-focus grass tufts at the bottom edge (live sway) and the hopper's near lip for o.hopper.
//  fieldLight(o)       sets LIT for the low warm backlight (o.dusk supported).
//  fieldCart(ctx, x, y, s, t, o)  the line-marker cart, a 3D object projected through the field perspective (screen space, uses CAM);
//                                 x, y = world chute contact (y sets the distance), s size, o.mir (travel -x), o.fill 0..1; returns {hopper}
//  fieldSack(ctx, x, y, s, o)      the torn LIME sack lying at world (x, y); o.noCam
//  fieldLine(ctx, x0, x1)          paints the fresh lime lane line (y ~905) between figure-plane x0..x1
//  FIELD: coordinates for shots (see the bottom of this header and FIELD below).
//  FIELD.hop (after fieldBG with o.hopper): {x, y, rx, ry} screen ellipse of the powder surface (for Dex's hand).
// Coordinates (figure plane / default CAM {x:960, y:540, z:1}):
//  floor FL 900; fresh line y 905 (x -600..2600); start line at x 1750 (perpendicular, lanes numbered 1 nearest .. 5);
//  cart parking spot x 1250 (o.lineTo), sack x 1480 y 918. Bleachers (true 3D, FLD_BL): lateral X 4.0..7.9 m, 17..34 m from camera
//  (at the default camera on screen x ~1290..1920, y 330..700; nearest corner = figure-plane x ~1640 behind the figures);
//  canopy + table (FLD_TENT): X 0.3..3.3, 22.5..25.5 m (screen x ~990..1360, y 360..690); hurdles X -2.6, 22 m (screen x ~630..800);
//  school fire door x ~545 (layer f 0.3) behind the open gate (fence f 0.42, x 470..640); sun on screen x ~905, y ~438 (LIT.lamp).
const FIELD = { built: false, L: {}, FL: 900, LINE_Y: 905, START_X: 1750, CART_X: 1250, SACK: { x: 1480, y: 918 },
DOOR: { f: 0.3, x: 545 }, GATE: { f: 0.42, x0: 470, x1: 640 }, hop: null };
const fldF = d => 12 / d, fldY = f => 450 + 450 * f, fldXl = (X, f) => 960 + X * 230 * f;
const fldS = (X, d, h = 0) => { const f = 12 / d; return worldToScreen(fldXl(X, f), fldY(f) - h * 230 * f, f); };
const fldZ = f => (1 + (CAM.z - 1) * f) * 230 * f;   // on-screen px per metre at parallax f
const fieldX = x => (x - 960) / 230;               // figure-plane x -> lateral metres
const FLD_SUN = { x: 905, y: 438, f: 0.02 };          // the sun disc (layer coords at parallax 0.02)
const FLD_COT = 3.6, FLD_SDX = 0.07;                     // shadow length per metre of height, lateral drift per metre toward camera
function fldMix(a, b, k) { return a.map((v, i) => Math.round(v + (b[i] - v) * k)); }
const fldRGB = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function fldCan(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
// a pipe drawn as a lit cylinder (dark edge, body, sunlit top highlight)
function fldPipe(x, x0, y0, x1, y1, w, body, hi, dark = 'rgba(10,10,16,.85)', e = Math.min(1.4, w * 0.5)) {
  const n = Math.hypot(x1 - x0, y1 - y0) || 1; let nx = (y1 - y0) / n, ny = -(x1 - x0) / n; if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }   // normal toward the light (up / left)
  const st = (k, ww, col) => { wl(x, ww, col); line2(x, x0 + nx * w * k, y0 + ny * w * k, x1 + nx * w * k, y1 + ny * w * k); };
  st(0, w + e, dark); st(0, w, body);
  st(-0.24, w * 0.34, 'rgba(0,0,10,.38)');                 // core shadow
  st(-0.42, Math.max(0.4, w * 0.1), 'rgba(150,170,220,.35)'); // reflected sky light on the shadow edge
  st(0.2, w * 0.3, 'rgba(255,255,255,.16)');                // lit side
  st(0.3, Math.max(Math.min(0.6, w * 0.3), w * 0.12), hi);  // specular / sun rim
}

// ---------------------------------------------------------------- textures
function fieldBuildTex() {
  // grass tile: 512 x 256 px = 1 m x 0.5 m of mown grass seen from a low eye (blades standing up), backlit
  const [c, x] = fldCan(512, 256), r = rng(901);
  x.fillStyle = '#4c6326'; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${30 + r() * 40},${50 + r() * 40},${10 + r() * 20},.35)`; x.beginPath(); x.ellipse(r() * 512, r() * 256, 6 + r() * 18, 2 + r() * 5, 0, 0, 7); x.fill(); }
  for (let i = 0; i < 5200; i++) {
    const bx = r() * 512, by = r() * 270, L = 8 + r() * 22, lean = (r() - 0.5) * 9, k = r();
    const col = k < 0.55 ? [70 + r() * 40, 100 + r() * 40, 30 + r() * 20] : k < 0.8 ? [110 + r() * 40, 130 + r() * 30, 40 + r() * 20] : k < 0.93 ? [150 + r() * 40, 140 + r() * 30, 60 + r() * 20] : [40, 58, 22];
    x.strokeStyle = fldRGB(col.map(Math.round), 0.9); x.lineWidth = 1 + r() * 1.6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + lean * 0.3, by - L * 0.6, bx + lean, by - L); x.stroke();
    if (r() < 0.35) { x.strokeStyle = `rgba(255,${215 + r() * 30},${130 + r() * 50},${0.35 + r() * 0.4})`; x.lineWidth = 0.9; x.beginPath(); x.moveTo(bx + lean * 0.6, by - L * 0.75); x.lineTo(bx + lean, by - L); x.stroke(); }
  }
  for (let i = 0; i < 26; i++) { const bx = r() * 512, by = r() * 256; if (r() < 0.5) { x.fillStyle = 'rgba(245,215,70,.9)'; x.beginPath(); x.arc(bx, by, 2.2, 0, 7); x.fill(); } else { x.fillStyle = 'rgba(240,236,220,.75)'; x.beginPath(); x.arc(bx, by, 1.6, 0, 7); x.fill(); } }
  // wrap the tile edges by copying (cheap seam hiding)
  x.globalAlpha = 0.5; x.drawImage(c, 256, 0, 256, 256, 0, 0, 256, 256); x.globalAlpha = 1;
  FIELD.grass = c;
  // brick wall tile for the school (layer px at f 0.3: 69 px/m; course 5.3 px, brick 14 px)
  FIELD.cloud = [0, 1, 2, 3].map(i => { const [cc, cx] = fldCan(420, 160), rr = rng(70 + i);
    cx.filter = 'blur(6px)';
    for (let k = 0; k < 26; k++) { const px = 60 + rr() * 300, py = 70 + rr() * 50 - Math.sin((px - 60) / 300 * Math.PI) * 30, rad = 18 + rr() * 30;
      const gg = cx.createRadialGradient(px - rad * 0.3, py + rad * 0.4, 2, px, py, rad); gg.addColorStop(0, 'rgba(255,214,170,.95)'); gg.addColorStop(0.6, 'rgba(250,236,226,.75)'); gg.addColorStop(1, 'rgba(240,240,250,0)');
      cx.fillStyle = gg; cx.beginPath(); cx.arc(px, py, rad, 0, 7); cx.fill(); }
    cx.filter = 'none'; return cc; });
}

// ---------------------------------------------------------------- far: hills, houses, water tower, poles (f 0.06)
function fieldPaintFar(x) {
  const r = rng(31), base = fldY(0.06);   // 477
  x.fillStyle = grad(x, 0, 380, 0, base + 40, [[0, 'rgb(186,170,160)'], [1, 'rgb(196,178,150)']]);
  x.beginPath(); x.moveTo(-400, base + 60); for (let i = 0; i <= 60; i++) { const px = -400 + i * 50; x.lineTo(px, base - (34 + 22 * Math.sin(i * 0.31) + 12 * Math.sin(i * 0.9 + 1)) * (0.35 + 0.65 * clamp(Math.abs(px - FLD_SUN.x) / 500, 0, 1))); } x.lineTo(2400, base + 60); x.fill();
  // roofs
  for (let i = 0; i < 46; i++) { const px = -380 + i * 60 + r() * 30, w = 30 + r() * 40, h = 10 + r() * 12, y0 = base - 4 - r() * 8;
    x.fillStyle = `rgb(${150 + r() * 25},${135 + r() * 20},${130 + r() * 20})`; x.fillRect(px, y0 - h, w, h + 8);
    x.fillStyle = `rgb(${120 + r() * 30},${110 + r() * 20},${115 + r() * 20})`; x.beginPath(); x.moveTo(px - 3, y0 - h); x.lineTo(px + w / 2, y0 - h - 8 - r() * 6); x.lineTo(px + w + 3, y0 - h); x.fill();
    if (r() < 0.4) { x.fillStyle = 'rgba(255,220,160,.5)'; x.fillRect(px + w * 0.3, y0 - h * 0.6, 3, 3); } }
  // water tower (generic) and power poles with sagging lines
  const tx = 1540; x.strokeStyle = 'rgb(150,138,136)'; x.lineWidth = 2; for (const dx of [-12, -4, 4, 12]) line2(x, tx + dx * 0.6, base - 70, tx + dx, base);
  x.fillStyle = 'rgb(158,146,144)'; x.beginPath(); x.ellipse(tx, base - 78, 20, 12, 0, 0, 7); x.fill(); x.fillRect(tx - 20, base - 84, 40, 8);
  x.fillStyle = 'rgba(255,220,170,.5)'; x.fillRect(tx + 8, base - 86, 10, 10);
  x.strokeStyle = 'rgba(120,108,110,.8)'; x.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) { const px = -300 + i * 190; line2(x, px, base - 40, px, base); line2(x, px - 6, base - 37, px + 6, base - 37); }
  x.lineWidth = 0.7; for (let k = 0; k < 2; k++) for (let i = 0; i < 13; i++) { const px = -300 + i * 190; x.beginPath(); x.moveTo(px - 5 + k * 10, base - 37); x.quadraticCurveTo(px + 95, base - 30, px + 185 + k * 10, base - 37); x.stroke(); }
  // atmospheric haze over the whole layer
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(236,206,165,.38)'; x.fillRect(-500, 0, 3000, 900); x.globalCompositeOperation = 'source-over';
}
// ---------------------------------------------------------------- trees (f 0.12 row and a few nearer ones at f 0.2)
function fieldTree(x, cx, base, m, h, wid, r, hz) {
  // trunk + limbs
  const trunk = `rgb(${38 + hz * 90},${30 + hz * 75},${28 + hz * 70})`;
  x.fillStyle = trunk; x.beginPath(); x.moveTo(cx - 0.25 * m, base); x.lineTo(cx - 0.12 * m, base - h * 0.45 * m); x.lineTo(cx + 0.12 * m, base - h * 0.45 * m); x.lineTo(cx + 0.28 * m, base); x.fill();
  wl(x, 0.12 * m, trunk); for (let k = 0; k < 4; k++) { const a = -Math.PI / 2 + (k - 1.5) * 0.45; line2(x, cx, base - h * 0.35 * m, cx + Math.cos(a) * wid * 0.3 * m, base - h * 0.35 * m + Math.sin(a) * h * 0.3 * m); }
  // crown: several lumpy sub-clumps of small leaf clusters; backlit silhouette with glowing sun-side rims and sky holes
  const cy = base - h * 0.62 * m, rx = wid * 0.5 * m, ry = h * 0.42 * m, sunX = FLD_SUN.x, dark = [30, 40, 26], hzc = [150, 130, 130];
  const clumps = Array.from({ length: 6 }, () => [cx + (r() - 0.5) * rx * 1.1, cy + (r() - 0.5) * ry * 0.9, (0.45 + r() * 0.3) * Math.min(rx, ry)]);
  const blobs = [];
  for (const [kx, ky, kr] of clumps) for (let i = 0; i < 110; i++) { const a = r() * 7, q = Math.sqrt(r()); blobs.push([kx + Math.cos(a) * kr * q, ky + Math.sin(a) * kr * q * 0.85, kr * (0.12 + r() * 0.12), q, a, ky, kr]); }
  for (const [bx, by, br, q, a, ky, kr] of blobs) { const v = (0.75 + r() * 0.3) * (1.1 - 0.35 * clamp((by - ky) / kr + 0.5, 0, 1)); x.fillStyle = fldRGB(fldMix(dark.map(c => c * v), hzc, hz)); x.beginPath(); x.arc(bx, by, br, 0, 7); x.fill(); }
  for (const [bx, by, br, q, a] of blobs) { if (((bx - cx) / rx) ** 2 + ((by - cy) / ry) ** 2 < 0.8) continue; const sunSide = Math.cos(a) * Math.sign(sunX - bx) > 0.2 || Math.sin(a) < -0.5; if (!sunSide) continue;
    x.fillStyle = `rgba(255,${160 + r() * 50},${80 + r() * 40},${0.18 + r() * 0.2})`; x.beginPath(); x.arc(bx + Math.cos(a) * br * 0.55, by + Math.sin(a) * br * 0.55, br * 0.5, 0, 7); x.fill(); }
  for (let i = 0; i < 14; i++) { const [kx, ky, kr] = clumps[i % 6], a = r() * 7; x.fillStyle = 'rgba(200,170,170,.45)'; x.beginPath(); x.arc(kx + Math.cos(a) * kr * 0.9, ky + Math.sin(a) * kr * 0.8, 0.5 + r() * 1.0, 0, 7); x.fill(); }
}
function fieldPaintTrees(x, f, seedK, xs) {
  const m = 230 * f, base = fldY(f), r = rng(seedK), hz = f < 0.15 ? 0.32 : 0.14;
  for (const [cx, h, wid] of xs) fieldTree(x, cx, base + 2, m, h, wid, r, hz);
  // undergrowth strip along the base
  if (f < 0.15) { x.fillStyle = `rgb(${70 + hz * 100},${78 + hz * 90},${40 + hz * 80})`; x.beginPath(); x.moveTo(-600, base + 4); for (let i = 0; i <= 120; i++) x.lineTo(-600 + i * 30, base - 6 - r() * 14); x.lineTo(3000, base + 4); x.fill(); }
}
// ---------------------------------------------------------------- the school's back wall (f 0.3)
function fieldPaintSchool(x) {
  const f = 0.3, m = 230 * f, base = fldY(f), L = -1500, R = 815, top = base - 7.4 * m, r = rng(77);
  // brick: mortar ground, then each brick with its own tone, slight soot and wear
  x.save(); x.beginPath(); x.rect(L, top - 2, R - L, base - top + 4); x.clip();
  x.fillStyle = '#8f8576'; x.fillRect(L, top, R - L, base - top);
  const ch = 0.077 * m, bw = 0.215 * m;
  for (let row = 0, y = base - ch; y > top - ch; row++, y -= ch) for (let bx = L - (row % 2) * bw / 2; bx < R; bx += bw) {
    const v = r(), tone = v < 0.08 ? [96, 52, 40] : v < 0.2 ? [140, 74, 52] : [118 + r() * 18, 60 + r() * 12, 44 + r() * 10];
    x.fillStyle = fldRGB(tone.map(Math.round)); x.fillRect(bx + 0.6, y + 0.6, bw - 1.2, ch - 1.1);
    if (r() < 0.1) { x.fillStyle = 'rgba(30,20,20,.25)'; x.fillRect(bx + 0.6, y + 0.6, bw - 1.2, ch - 1.1); } }
  x.restore();
  // big-scale tonal variation and soot / rain streaks from the coping
  for (let i = 0; i < 60; i++) { const px = L + r() * (R - L); x.fillStyle = grad(x, 0, top, 0, top + 60 + r() * 160, [[0, 'rgba(40,30,30,.22)'], [1, 'rgba(40,30,30,0)']]); x.fillRect(px, top, 4 + r() * 14, 220); }
  // soldier-course band between floors and a concrete plinth
  const fl2 = base - 3.6 * m; x.fillStyle = '#7a3f30'; x.fillRect(L, fl2 - 0.22 * m, R - L, 0.22 * m); x.fillStyle = 'rgba(0,0,0,.25)'; for (let px = L; px < R; px += 0.075 * m) x.fillRect(px, fl2 - 0.22 * m, 0.6, 0.22 * m);
  x.fillStyle = '#a09a8e'; x.fillRect(L, base - 0.35 * m, R - L, 0.35 * m); x.fillStyle = 'rgba(40,40,40,.35)'; x.fillRect(L, base - 0.06 * m, R - L, 0.06 * m);
  // windows: aluminium frames, glass reflecting the warm sky, blinds, tubes, paper art
  const win = (wx, wy, ww, wh, i) => {
    x.fillStyle = '#6c6f74'; x.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);   // reveal
    const lit = (i * 7) % 5 < 2; if (lit) (FIELD.litWins ||= []).push([wx, wy, ww, wh]);
    const gl = lit ? grad(x, wx, wy, wx, wy + wh, [[0, '#ffe2a8'], [0.5, '#f0b870'], [1, '#b8703a']]) : grad(x, wx, wy, wx + ww * 0.4, wy + wh, [[0, '#6f86b8'], [0.45, '#d8a070'], [0.55, '#2c3040'], [1, '#1e2230']]); x.fillStyle = gl; x.fillRect(wx, wy, ww, wh);
    if (lit) { x.fillStyle = 'rgba(255,250,230,.95)'; for (let k = 0; k < 3; k++) x.fillRect(wx + 8 + k * ww / 3.2, wy + 5, ww / 5, 2.2); x.fillStyle = 'rgba(90,60,40,.55)'; x.fillRect(wx + ww * 0.1, wy + wh * 0.7, ww * 0.8, wh * 0.3); for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(60,40,30,.6)'; x.fillRect(wx + 10 + k * ww / 4.4, wy + wh * 0.55, ww / 8, wh * 0.2); } }
    if (i % 3 !== 1) { x.fillStyle = 'rgba(230,226,214,.85)'; const bh = wh * (0.25 + (i * 37 % 50) / 100); x.fillRect(wx, wy, ww, bh); x.fillStyle = 'rgba(120,110,100,.35)'; for (let y = wy + 2; y < wy + bh; y += 2.2) x.fillRect(wx, y, ww, 0.7); }
    else { x.fillStyle = 'rgba(255,255,240,.55)'; x.fillRect(wx + ww * 0.15, wy + 4, ww * 0.7, 2); }
    if (i % 4 === 2) for (let k = 0; k < 4; k++) { x.fillStyle = ['#e8c23a', '#d8513c', '#4a8ad8', '#5ab35a'][k]; x.fillRect(wx + 6 + k * ww / 4.6, wy + wh * 0.55, ww / 6, wh / 5); }
    x.fillStyle = 'rgba(255,240,215,.35)'; x.beginPath(); x.moveTo(wx + ww * 0.1, wy); x.lineTo(wx + ww * 0.32, wy); x.lineTo(wx + ww * 0.12, wy + wh); x.lineTo(wx - ww * 0.1, wy + wh); x.closePath(); x.save(); x.clip(); x.fill(); x.restore();
    x.fillStyle = '#8a8d92'; x.fillRect(wx + ww / 2 - 1.2, wy, 2.4, wh); x.fillRect(wx, wy + wh * 0.62, ww, 2.2);
    x.strokeStyle = '#9ea2a8'; x.lineWidth = 2; x.strokeRect(wx, wy, ww, wh);
    x.fillStyle = '#b3ada0'; x.fillRect(wx - 6, wy + wh + 2, ww + 12, 4); x.fillStyle = 'rgba(40,30,30,.25)'; x.fillRect(wx - 4, wy + wh + 6, ww + 8, 2);
    for (let k = 0; k < 3; k++) { x.fillStyle = grad(x, 0, wy + wh + 6, 0, wy + wh + 40, [[0, 'rgba(50,40,40,.3)'], [1, 'rgba(50,40,40,0)']]); x.fillRect(wx + 8 + k * ww * 0.4 + r() * 6, wy + wh + 6, 3, 40); }
    x.fillStyle = '#6a3528'; x.fillRect(wx - 4, wy - 0.16 * m, ww + 8, 0.16 * m); x.fillStyle = 'rgba(0,0,0,.25)'; for (let px = wx - 4; px < wx + ww + 4; px += 0.075 * m) x.fillRect(px, wy - 0.16 * m, 0.6, 0.16 * m);
  };
  let i = 0; for (let wx = L + 40; wx < R - 160; wx += 3.6 * m, i++) { if (Math.abs(wx - 470) < 120) { win(wx, base - 5.9 * m, 2.4 * m, 1.6 * m, i); continue; } win(wx, base - 2.5 * m, 2.4 * m, 1.5 * m, i); win(wx, base - 5.9 * m, 2.4 * m, 1.6 * m, i + 1); }
  // fire door (steel, painted teal-grey) with frame, push plate, wired glass, EXIT box and wall pack
  const dx = 545 - 0.5 * m, dw = 1.0 * m, dh = 2.15 * m;
  x.fillStyle = '#4a4e52'; x.fillRect(dx - 4, base - dh - 4, dw + 8, dh + 4);
  x.fillStyle = grad(x, dx, 0, dx + dw, 0, [[0, '#3d5a5c'], [1, '#2f4547']]); x.fillRect(dx, base - dh, dw, dh);
  x.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < 7; k++) x.fillRect(dx + r() * dw, base - dh + r() * dh, 2 + r() * 5, 1);
  x.fillStyle = '#26343a'; x.fillRect(dx + dw * 0.3, base - dh + 0.3 * m, dw * 0.35, 0.5 * m); x.strokeStyle = 'rgba(160,170,170,.4)'; x.lineWidth = 0.5;
  for (let k = 1; k < 6; k++) { line2(x, dx + dw * 0.3, base - dh + 0.3 * m + k * 0.08 * m, dx + dw * 0.65, base - dh + 0.3 * m + k * 0.08 * m); }
  x.fillStyle = '#9ca2a6'; x.fillRect(dx + 4, base - 1.0 * m, dw - 8, 3); x.fillRect(dx + dw - 10, base - 1.1 * m, 5, 10);
  x.fillStyle = '#e8e4da'; x.fillRect(dx + dw * 0.2, base - dh - 0.42 * m, dw * 0.6, 0.22 * m); x.fillStyle = '#b5281f'; x.font = `bold ${0.16 * m}px Helvetica`; x.textAlign = 'center'; x.fillText('EXIT', dx + dw / 2, base - dh - 0.25 * m);
  x.fillStyle = '#3a3c40'; x.fillRect(dx + dw + 0.3 * m, base - 3.0 * m, 0.3 * m, 0.22 * m); x.fillStyle = 'rgba(255,235,190,.7)'; x.fillRect(dx + dw + 0.32 * m, base - 2.8 * m, 0.26 * m, 0.04 * m);
  x.fillStyle = '#9b968b'; x.fillRect(dx - 0.4 * m, base - 0.12 * m, dw + 0.8 * m, 0.12 * m);   // stoop
  x.fillStyle = '#7a3f30'; x.fillRect(dx + dw + 0.1 * m, base - 0.2 * m, 0.22 * m, 0.1 * m);   // a brick propping nothing
  // painted owl sign (faded, invented)
  x.save(); x.globalAlpha = 0.55; x.fillStyle = '#ece6d6'; x.font = `bold ${0.55 * m}px Helvetica`; x.textAlign = 'left'; x.fillText('HOME OF THE OWLS', -900, fl2 - 0.6 * m);
  x.beginPath(); x.arc(-985, fl2 - 0.85 * m, 0.42 * m, 0, 7); x.fill(); x.fillStyle = '#7a3f30'; x.beginPath(); x.arc(-1000, fl2 - 0.9 * m, 0.12 * m, 0, 7); x.arc(-970, fl2 - 0.9 * m, 0.12 * m, 0, 7); x.fill(); x.restore();
  // downspouts (cylinders) with brackets
  for (const px of [-620, 140, R - 18]) { fldPipe(x, px, top + 8, px, base - 6, 0.12 * m, '#8b8f92', 'rgba(255,228,190,.6)'); x.fillStyle = '#5e6266'; for (let y = top + 40; y < base; y += 1.4 * m) x.fillRect(px - 0.1 * m, y, 0.2 * m, 2); }
  // coping (sunlit top edge), rooftop units, vents, ladder
  x.fillStyle = '#b3ab9c'; x.fillRect(L, top - 0.25 * m, R - L + 6, 0.25 * m); x.fillStyle = 'rgba(255,214,160,.85)'; x.fillRect(L, top - 0.25 * m, R - L + 6, 1.6);
  for (const [px, w, h] of [[-1200, 2.6, 1.3], [-300, 3.2, 1.6], [300, 1.6, 1.0]]) { x.fillStyle = '#6e6c68'; x.fillRect(px, top - 0.25 * m - h * m, w * m, h * m); x.fillStyle = 'rgba(0,0,0,.2)'; for (let k = 0; k < 9; k++) x.fillRect(px + 4 + k * w * m / 9, top - 0.25 * m - h * m + 4, 1.2, h * m - 8); x.fillStyle = 'rgba(255,214,160,.75)'; x.fillRect(px, top - 0.25 * m - h * m, w * m, 1.4); }
  for (const px of [-760, -40, 560]) { fldPipe(x, px, top - 0.25 * m, px, top - 1.1 * m, 0.14 * m, '#7a7c80', 'rgba(255,220,180,.7)'); }
  x.strokeStyle = '#5b5f63'; x.lineWidth = 1.6; line2(x, R - 60, top - 0.9 * m, R - 60, base - 3.0 * m); line2(x, R - 40, top - 0.9 * m, R - 40, base - 3.0 * m); for (let y = top - 0.8 * m; y < base - 3.0 * m; y += 0.3 * m) line2(x, R - 60, y, R - 40, y);
  // condenser unit and dumpster against the wall
  x.fillStyle = '#9c9a92'; x.fillRect(620, base - 0.9 * m, 1.0 * m, 0.9 * m); x.fillStyle = '#4e4e4c'; x.beginPath(); x.arc(620 + 0.5 * m, base - 0.48 * m, 0.32 * m, 0, 7); x.fill(); x.strokeStyle = 'rgba(160,160,160,.5)'; x.lineWidth = 0.6; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(620 + 0.5 * m, base - 0.48 * m, k * 0.055 * m, 0, 7); x.stroke(); }
  x.fillStyle = '#2f5d52'; x.fillRect(-420, base - 1.25 * m, 2.0 * m, 1.25 * m); x.fillStyle = '#244a41'; x.beginPath(); x.moveTo(-424, base - 1.25 * m); x.lineTo(-420 + 2.0 * m + 4, base - 1.25 * m); x.lineTo(-420 + 2.0 * m, base - 1.45 * m); x.lineTo(-420, base - 1.45 * m); x.fill();
  x.fillStyle = 'rgba(255,255,255,.1)'; for (let k = 0; k < 5; k++) x.fillRect(-410 + k * 0.38 * m, base - 1.2 * m, 2, 1.1 * m);
  // light: facade in shade (sun behind the building), cool sky fill on top, warm grass bounce near the ground, sun rim on the right edge
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(46,54,96,.52)'; x.fillRect(L, top - 200, R - L + 20, base - top + 220);
  x.fillStyle = grad(x, 0, base - 2.5 * m, 0, base, [[0, 'rgba(200,160,80,0)'], [1, 'rgba(210,170,90,.22)']]); x.fillRect(L, base - 3 * m, R - L, 3 * m);
  x.fillStyle = grad(x, R - 60, 0, R + 4, 0, [[0, 'rgba(255,190,110,0)'], [1, 'rgba(255,200,130,.55)']]); x.fillRect(R - 60, top - 200, 70, base - top + 200);
  x.fillStyle = 'rgba(225,196,160,.08)'; x.fillRect(L, top - 200, R - L + 20, base - top + 220);   // a little haze at 40 m
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = 'rgba(255,210,150,.95)'; x.fillRect(R + 2, top - 0.25 * m, 2, base - top + 0.25 * m);
  fieldPaintLot(x);
}
// staff car park beside the school (same distance, 40 m): asphalt, hedge, a street lamp, parked cars backlit by the low sun
function fieldPaintLot(x) {
  const f = 0.3, m = 230 * f, base = fldY(f), r = rng(818);
  x.fillStyle = '#5a5560'; x.fillRect(815, base - 0.05 * m, 1900, 0.05 * m + 30);
  // hedge behind the cars
  for (let px = 830; px < 2700; px += 5) { const hh = (1.1 + Math.sin(px * 0.05) * 0.1 + r() * 0.15) * m; x.fillStyle = `rgb(${34 + r() * 14},${46 + r() * 14},${30 + r() * 8})`; x.beginPath(); x.arc(px, base - 0.4 * m - hh * 0.5, 7 + r() * 6, 0, 7); x.fill(); }
  x.fillStyle = 'rgba(255,190,110,.35)'; for (let px = 830; px < 2700; px += 7) { x.beginPath(); x.arc(px, base - 0.4 * m - (1.1 + Math.sin(px * 0.05) * 0.1) * m * 0.95, 2 + r() * 2, 0, 7); x.fill(); }
  // street lamp (just on)
  const lx = 1560; fldPipe(x, lx, base - 6.5 * m, lx, base, 0.12 * m, '#5a5e64', 'rgba(255,210,160,.8)'); fldPipe(x, lx, base - 6.5 * m, lx + 0.9 * m, base - 6.6 * m, 0.08 * m, '#5a5e64', 'rgba(255,210,160,.8)');
  x.fillStyle = '#3a3c40'; x.fillRect(lx + 0.6 * m, base - 6.7 * m, 0.6 * m, 0.16 * m); x.fillStyle = 'rgba(255,226,170,.95)'; x.fillRect(lx + 0.65 * m, base - 6.55 * m, 0.5 * m, 0.04 * m);
  // cars: body with form gradient, glass reflecting the warm sky, wheels, sunlit roof rim, ground occlusion
  const car = (cx, w, col, kind) => { const hb = 0.75 * m, hr = (kind ? 1.75 : 1.42) * m, L = cx - w / 2, Rr = cx + w / 2;
    x.fillStyle = 'rgba(10,8,16,.55)'; x.beginPath(); x.ellipse(cx, base, w * 0.55, 0.12 * m, 0, 0, 7); x.fill();
    x.fillStyle = grad(x, 0, base - hr, 0, base, [[0, col[0]], [0.45, col[1]], [1, col[2]]]);
    x.beginPath(); x.moveTo(L, base - 0.25 * m); x.lineTo(L + 0.05 * w, base - hb); x.lineTo(L + (kind ? 0.12 : 0.22) * w, base - hb - 0.05 * m); x.lineTo(L + (kind ? 0.2 : 0.32) * w, base - hr);
    x.lineTo(Rr - (kind ? 0.06 : 0.25) * w, base - hr); x.lineTo(Rr - (kind ? 0.02 : 0.12) * w, base - hb); x.lineTo(Rr, base - hb + 0.1 * m); x.lineTo(Rr, base - 0.25 * m); x.closePath(); x.fill();
    x.fillStyle = grad(x, 0, base - hr, 0, base - hb, [[0, '#d8a07a'], [1, '#30364a']]); x.beginPath(); x.moveTo(L + (kind ? 0.22 : 0.33) * w, base - hr + 0.08 * m); x.lineTo(Rr - (kind ? 0.08 : 0.27) * w, base - hr + 0.08 * m); x.lineTo(Rr - (kind ? 0.05 : 0.15) * w, base - hb - 0.04 * m); x.lineTo(L + (kind ? 0.14 : 0.24) * w, base - hb - 0.04 * m); x.closePath(); x.fill();
    x.fillStyle = col[0]; x.fillRect(cx - 0.02 * w, base - hr + 0.08 * m, 0.04 * w, hr - hb - 0.1 * m);
    x.fillStyle = 'rgba(255,214,160,.9)'; x.fillRect(L + (kind ? 0.2 : 0.32) * w, base - hr - 1, w * (kind ? 0.74 : 0.43), 1.6);
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(L, base - 0.45 * m, w, 0.04 * m);
    for (const wx of [L + 0.2 * w, Rr - 0.2 * w]) { x.fillStyle = '#121216'; x.beginPath(); x.arc(wx, base - 0.33 * m, 0.33 * m, 0, 7); x.fill(); x.fillStyle = '#7a7e86'; x.beginPath(); x.arc(wx, base - 0.33 * m, 0.17 * m, 0, 7); x.fill(); }
    x.fillStyle = 'rgba(255,90,60,.8)'; x.fillRect(Rr - 3, base - hb + 0.1 * m, 3, 0.15 * m); };
  car(1010, 4.4 * m, ['#8a8f98', '#5c616c', '#2c3038'], 0); car(1340, 4.8 * m, ['#6a2a2e', '#4a1c20', '#241014'], 1); car(1860, 4.3 * m, ['#e2e0da', '#aeb0b0', '#5a5c60'], 0); car(2200, 4.6 * m, ['#2e3e5c', '#1e2a40', '#10141e'], 1);
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(225,180,150,.14)'; x.fillRect(815, 0, 1900, 700); x.globalCompositeOperation = 'source-over';
}
// floodlight poles (80 m, f 0.15) over the track, lamps just switching on (live: warm-up flicker)
function fieldFloods(ctx, t, o, dk) {
  const f = 0.15, m = 230 * f, base = fldY(f), on = o.floods ?? 0.7; camSet(ctx, f);
  for (const [px, ph] of [[140, 0], [1700, 1.7]]) { const top = base - 10 * m;
    ctx.fillStyle = '#4a4650'; ctx.beginPath(); ctx.moveTo(px - 0.35 * m, base); ctx.lineTo(px - 0.12 * m, top); ctx.lineTo(px + 0.12 * m, top); ctx.lineTo(px + 0.35 * m, base); ctx.fill();
    ctx.fillStyle = 'rgba(255,190,120,.6)'; ctx.fillRect(px + 0.08 * m, top, 1, base - top);
    ctx.fillStyle = '#3a3840'; ctx.fillRect(px - 1.4 * m, top - 1.3 * m, 2.8 * m, 1.3 * m);
    const fl = on * (0.82 + 0.18 * Math.sin(t * 23 + ph) * Math.sin(t * 7.3 + ph * 2));
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const lx = px - 1.2 * m + i * 0.72 * m, ly = top - 1.15 * m + j * 0.62 * m;
      ctx.fillStyle = `rgba(${Math.round(150 + 105 * fl)},${Math.round(150 + 100 * fl)},${Math.round(150 + 80 * fl)},1)`; ctx.fillRect(lx, ly, 0.5 * m, 0.45 * m); }
    if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(px, top - 0.6 * m, 2, px, top - 0.6 * m, 4 * m); gg.addColorStop(0, `rgba(255,246,220,${0.55 * fl})`); gg.addColorStop(1, 'rgba(255,240,210,0)'); ctx.fillStyle = gg; ctx.fillRect(px - 4 * m, top - 4.6 * m, 8 * m, 8 * m);
      ctx.fillStyle = grad(ctx, 0, top, 0, base + 300, [[0, `rgba(255,246,225,${0.07 * fl})`], [1, 'rgba(255,246,225,0)']]); ctx.beginPath(); ctx.moveTo(px - 1.3 * m, top); ctx.lineTo(px + 1.3 * m, top); ctx.lineTo(px + 26 * m * Math.sign(960 - px), base + 300); ctx.lineTo(px + 8 * m * Math.sign(960 - px), base + 300); ctx.closePath(); ctx.fill(); ctx.restore(); } }
}
// ---------------------------------------------------------------- chain-link fence with an open gate (f 0.42)
function fieldPaintFence(x) {
  const f = 0.42, m = 230 * f, base = fldY(f), h = 2.4 * m, top = base - h, r = rng(55), G0 = FIELD.GATE.x0, G1 = FIELD.GATE.x1, L = -1400, R = 3200;
  // weeds at the base
  for (let px = L; px < R; px += 3) { if (px > G0 && px < G1) continue; const hh = 4 + r() * 16; x.strokeStyle = `rgba(${60 + r() * 60},${80 + r() * 50},${30 + r() * 20},.9)`; x.lineWidth = 1.2; line2(x, px, base + 1, px + (r() - 0.5) * 6, base - hh); }
  // mesh: two diagonal wire sets, sagging slightly between posts; darker against bright sky, glinting near the sun
  x.save(); x.beginPath(); x.rect(L, top, G0 - L, h); x.rect(G1, top, R - G1, h); x.clip();
  const sp = 0.055 * m * 1.25; for (let pass = 0; pass < 2; pass++) { const sgn = pass ? 1 : -1;
    for (let k = -60; k < (R - L) / sp + 60; k++) { const x0 = L + k * sp; const nearSun = Math.max(0, 1 - Math.abs(x0 - FLD_SUN.x) / 600);
      x.strokeStyle = `rgba(${70 + nearSun * 170},${72 + nearSun * 140},${78 + nearSun * 90},${0.33 + nearSun * 0.25})`; x.lineWidth = 0.7;
      x.beginPath(); x.moveTo(x0, top); x.lineTo(x0 + sgn * h, base); x.stroke(); } }
  // a bent patch
  x.fillStyle = 'rgba(255,255,255,.06)'; x.beginPath(); x.ellipse(1900, base - 0.6 * m, 0.5 * m, 0.3 * m, 0, 0, 7); x.fill();
  x.restore();
  // posts (cylinders), top rail, tension wire, gate leaves
  const posts = []; for (let px = L; px < R; px += 3 * m) posts.push(px); posts.push(G0, G1);
  for (const px of posts) { fldPipe(x, px, top - 4, px, base, 0.065 * m * (px === G0 || px === G1 ? 1.5 : 1), '#8d9196', 'rgba(255,226,180,.85)'); x.fillStyle = '#7d8186'; x.beginPath(); x.arc(px, top - 4, 0.06 * m, Math.PI, 0); x.fill(); }
  fldPipe(x, L, top + 2, G0, top + 2, 0.045 * m, '#9a9ea3', 'rgba(255,230,190,.9)'); fldPipe(x, G1, top + 2, R, top + 2, 0.045 * m, '#9a9ea3', 'rgba(255,230,190,.9)');
  wl(x, 0.8, 'rgba(90,92,98,.8)'); line2(x, L, base - 3, G0, base - 3); line2(x, G1, base - 3, R, base - 3);
  // open gate leaves swung outward toward the field (foreshortened)
  for (const [hx, dir] of [[G0, 1], [G1, -1]]) { const w = 0.55 * m * dir; x.fillStyle = 'rgba(90,92,98,.25)'; x.beginPath(); x.moveTo(hx, top + 8); x.lineTo(hx + w, top + 20); x.lineTo(hx + w, base + 18); x.lineTo(hx, base - 2); x.fill();
    fldPipe(x, hx, top + 8, hx + w, top + 20, 0.04 * m, '#9a9ea3', 'rgba(255,230,190,.8)'); fldPipe(x, hx + w, top + 20, hx + w, base + 18, 0.045 * m, '#9a9ea3', 'rgba(255,230,190,.8)'); fldPipe(x, hx, base - 4, hx + w, base + 14, 0.035 * m, '#9a9ea3', 'rgba(255,230,190,.6)'); }
  // small sign
  x.fillStyle = '#e8e2d2'; x.fillRect(2300, top + 0.8 * m, 0.6 * m, 0.4 * m); x.fillStyle = '#2a2a2a'; x.font = `bold ${0.09 * m}px Helvetica`; x.textAlign = 'center'; x.fillText('NO DOGS', 2300 + 0.3 * m, top + 0.95 * m); x.fillText('ON FIELD', 2300 + 0.3 * m, top + 1.07 * m);
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(225,196,160,.12)'; x.fillRect(L, top - 20, R - L, h + 60); x.globalCompositeOperation = 'source-over';
}
// ---------------------------------------------------------------- 3D helpers (projected through the ground perspective, drawn in screen space)
// world: X lateral metres, h height metres, d distance metres; camera at (Xc, hc, 0); faces are culled by their outward normal
function fldCamP() { return { X: (CAM.x - 960) / 230, h: 1.96 - (CAM.y - 540) / 230 }; }
const fldP3 = (X, h, d) => fldS(X, d, h);
function fldFace(ctx, pts3, n, fill, stroke) {   // pts3: [[X,h,d]...], n: outward normal [nX,nh,nd]
  const c = fldCamP(), m = pts3.reduce((a, p) => [a[0] + p[0] / pts3.length, a[1] + p[1] / pts3.length, a[2] + p[2] / pts3.length], [0, 0, 0]);
  if (n && (c.X - m[0]) * n[0] + (c.h - m[1]) * n[1] + (0 - m[2]) * n[2] <= 0) return false;
  const pts = pts3.map(p => fldP3(...p)); fldPoly(ctx, pts); if (fill) { ctx.fillStyle = typeof fill === 'function' ? fill(pts) : fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke[0]; ctx.lineWidth = stroke[1]; ctx.stroke(); } return true;
}
const fldLin = (ctx, a, b, stops) => grad(ctx, a.x, a.y, b.x, b.y, stops);
function fldTube(ctx, A, B, r, body = '#a7adb5', hi = 'rgba(255,236,205,.95)') { const a = fldP3(...A), b = fldP3(...B), d = (A[2] + B[2]) / 2; fldPipe(ctx, a.x, a.y, b.x, b.y, Math.max(0.8, r * 2 * fldZ(12 / d)), body, hi, 'rgba(20,20,26,.9)'); }
// ---- aluminium bleachers along the right side of the field: 5 stepped rows rising toward +X, running away from the camera (d)
const FLD_BL = { X0: 4.0, X1: 7.9, d0: 17, d1: 34, rows: 5, run: 0.78, rise: 0.42 };
function fieldBleachers(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = 'round'; const B = FLD_BL, rX = k => B.X0 + k * B.run, rH = k => (k + 1) * B.rise, c = fldCamP();
  // dark understructure volume (seen through the open risers and at the near end)
  fldFace(ctx, [[B.X0, 0, B.d0], [B.X1, 0, B.d0], [B.X1, rH(4), B.d0], [B.X1, rH(4), B.d1], [B.X0, 0, B.d1]].slice(0, 0), null);
  for (let k = B.rows - 1; k >= 0; k--) {
    const x0 = rX(k), x1 = k === B.rows - 1 ? B.X1 : rX(k + 1), h1 = rH(k), h0 = k ? rH(k - 1) : 0;
    // riser (facing -X): open: shadowed interior with the footboard and the seat-front plank as bright aluminium bars
    fldFace(ctx, [[x0, h0, B.d0], [x0, h0, B.d1], [x0, h1, B.d1], [x0, h1, B.d0]], [-1, 0, 0], p => fldLin(ctx, p[0], p[1], [[0, 'rgba(22,24,34,.92)'], [1, 'rgba(40,40,52,.9)']]));
    const plank = (h, th, col0, col1) => fldFace(ctx, [[x0 - 0.01, h - th, B.d0], [x0 - 0.01, h - th, B.d1], [x0 - 0.01, h, B.d1], [x0 - 0.01, h, B.d0]], [-1, 0, 0], p => fldLin(ctx, p[0], p[1], [[0, col0], [1, col1]]));
    plank(h1, 0.07, '#9aa2ae', '#c9b8a2'); plank(h0 + 0.16, 0.05, '#6c7480', '#9c9488');
    // top (seat + foot level): planks along d converging to the vanishing point, glare toward the sun (far end)
    fldFace(ctx, [[x0, h1, B.d0], [x1, h1, B.d0], [x1, h1, B.d1], [x0, h1, B.d1]], [0, 1, 0], p => fldLin(ctx, p[0], p[3], [[0, '#b9bec6'], [0.6, '#e4dccd'], [1, '#fff0d6']]));
    if (c.h > h1) { ctx.strokeStyle = 'rgba(40,44,54,.55)'; ctx.lineWidth = 1; for (let j = 1; j < 4; j++) { const xx = x0 + (x1 - x0) * j / 4, a = fldP3(xx, h1, B.d0), b = fldP3(xx, h1, B.d1); line2(ctx, a.x, a.y, b.x, b.y); }
      const a = fldP3(x0, h1, B.d0), b = fldP3(x0, h1, B.d1); ctx.strokeStyle = 'rgba(255,238,210,.95)'; ctx.lineWidth = 1.4; line2(ctx, a.x, a.y, b.x, b.y); }
    // AO where the step meets the riser above
    if (k < B.rows - 1) { const a = fldP3(x1, h1, B.d0), b = fldP3(x1, h1, B.d1); ctx.strokeStyle = 'rgba(10,10,20,.45)'; ctx.lineWidth = 3; line2(ctx, a.x, a.y, b.x, b.y); }
  }
  // back wall (facing +X: away from camera) and the near end profile (facing -d): stepped silhouette, open frame inside
  const prof = [[B.X0, 0]]; for (let k = 0; k < B.rows; k++) { prof.push([rX(k), rH(k)]); prof.push([k === B.rows - 1 ? B.X1 : rX(k + 1), rH(k)]); } prof.push([B.X1, 0]);
  if (fldFace(ctx, prof.map(([X, h]) => [X, h, B.d0]), [0, 0, -1], null)) {
    for (const d of [B.d0, B.d0 + 0.6]) { for (let k = 0; k < B.rows; k++) fldTube(ctx, [rX(k) + 0.15, 0, d], [rX(k) + 0.15, rH(k) - 0.07, d], 0.025, '#5a5e66'); fldTube(ctx, [B.X1 - 0.05, 0, d], [B.X1 - 0.05, rH(B.rows - 1), d], 0.03, '#5a5e66'); fldTube(ctx, [B.X0 + 0.15, 0.05, d], [B.X1 - 0.05, rH(B.rows - 1) * 0.7, d], 0.02, '#4a4e56'); }
    for (let k = 0; k < B.rows; k++) { const x0 = rX(k), h1 = rH(k);   // cut ends of the seat and foot planks (extrusion profiles)
      fldPoly(ctx, [[x0, h1 - 0.07], [x0 + 0.3, h1 - 0.07], [x0 + 0.3, h1], [x0, h1]].map(([X, h]) => fldP3(X, h, B.d0))); ctx.fillStyle = '#c8ccd2'; ctx.fill();
      fldPoly(ctx, [[x0, (k ? rH(k - 1) : 0) + 0.11], [x0 + 0.25, (k ? rH(k - 1) : 0) + 0.11], [x0 + 0.25, (k ? rH(k - 1) : 0) + 0.16], [x0, (k ? rH(k - 1) : 0) + 0.16]].map(([X, h]) => fldP3(X, h, B.d0))); ctx.fillStyle = '#9aa0a8'; ctx.fill(); }
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(255,214,160,.8)'; ctx.beginPath(); prof.slice(1, -1).forEach(([X, h], i) => { const p = fldP3(X, h, B.d0); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }); ctx.stroke(); }
  // guard rails: back rail along d, end rails following the steps, posts; centre aisle handrail up the steps
  const top = rH(B.rows - 1), hr = top + 0.9;
  for (let d = B.d1; d >= B.d0 - 0.01; d -= 2.125) fldTube(ctx, [B.X1, top, d], [B.X1, hr, d], 0.025);
  fldTube(ctx, [B.X1, hr, B.d1], [B.X1, hr, B.d0], 0.03); fldTube(ctx, [B.X1, hr - 0.45, B.d1], [B.X1, hr - 0.45, B.d0], 0.022);
  for (const d of [B.d1, B.d0]) { fldTube(ctx, [B.X0 + 0.1, rH(0) + 0.9, d], [B.X1, hr, d], 0.03); for (let k = 0; k < B.rows; k++) fldTube(ctx, [rX(k) + 0.3, rH(k), d], [rX(k) + 0.3, rH(k) + 0.9, d], 0.02); }
  const ad = (B.d0 + B.d1) / 2; fldTube(ctx, [B.X0 - 0.2, 0.95, ad], [B.X1 - 0.3, top + 0.95, ad], 0.025); fldTube(ctx, [B.X0 - 0.2, 0, ad], [B.X0 - 0.2, 0.95, ad], 0.025);
  // left behind on the rows: backpacks, a jacket, a bottle; a cooler on the grass in front
  fldBag(ctx, rX(1) + 0.3, 21, 0.42, ['#2e4b7a', '#1c2c4c'], rH(1)); fldBag(ctx, rX(3) + 0.3, 27, 0.4, ['#7a2e36', '#4a1a20'], rH(3)); fldBottle(ctx, rX(2) + 0.2, 19.5, rH(2));
  fldBox(ctx, 3.2, 3.75, 18.0, 18.45, 0.4, '#c23c32', '#ece8dc');
}
// a lit box (cooler, table): top face lit, front face (facing camera) in cool shade, side face toward the sun warmer
function fldBox(ctx, X0, X1, d0, d1, h, col, lid, hb = 0) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sh = fldP3(X0, hb, d0), sh2 = fldP3(X1, hb, d0); ctx.fillStyle = 'rgba(12,10,24,.5)'; ctx.beginPath(); ctx.ellipse((sh.x + sh2.x) / 2, sh.y, Math.abs(sh2.x - sh.x) * 0.62, Math.max(2, Math.abs(sh2.x - sh.x) * 0.07), 0, 0, 7); ctx.fill();
  fldFace(ctx, [[X0, hb, d0], [X0, hb, d1], [X0, h, d1], [X0, h, d0]], [-1, 0, 0], col);
  fldFace(ctx, [[X1, hb, d0], [X1, hb, d1], [X1, h, d1], [X1, h, d0]], [1, 0, 0], col);
  fldFace(ctx, [[X0, hb, d0], [X1, hb, d0], [X1, h, d0], [X0, h, d0]], [0, 0, -1], p => fldLin(ctx, p[3], p[0], [[0, col], [1, 'rgba(30,20,40,1)']]));
  ctx.save(); ctx.globalAlpha = 0.35; fldFace(ctx, [[X0, hb, d0], [X1, hb, d0], [X1, h, d0], [X0, h, d0]], [0, 0, -1], 'rgb(40,50,100)'); ctx.restore();
  fldFace(ctx, [[X0, h, d0], [X1, h, d0], [X1, h, d1], [X0, h, d1]], [0, 1, 0], lid || col);
  const a = fldP3(X0, h, d0), b = fldP3(X1, h, d0); ctx.strokeStyle = 'rgba(255,224,180,.9)'; ctx.lineWidth = 1.2; line2(ctx, a.x, a.y, b.x, b.y);
}
// ---- pop-up canopy (3x3 m) with the meet table, 3D: legs, eave frame, roof faces, underside, valance; backlit fabric
const FLD_TENT = { X0: 0.3, X1: 3.3, d0: 22.5, d1: 25.5, eave: 2.1, apex: 2.75 };
function fieldTent(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const T = FLD_TENT, cx = (T.X0 + T.X1) / 2, cd = (T.d0 + T.d1) / 2, A = [cx, T.apex, cd];
  const leg = (X, d) => fldTube(ctx, [X, 0, d], [X, T.eave, d], 0.022, '#a8acb2');
  leg(T.X0, T.d1); leg(T.X1, T.d1);
  // table (box) with cloth, clipboards, jug, starter's box
  fldBox(ctx, T.X0 + 0.4, T.X1 - 0.4, cd - 0.35, cd + 0.35, 0.76, '#d8d4c8', '#efece4');
  fldBox(ctx, T.X1 - 0.95, T.X1 - 0.7, cd - 0.15, cd + 0.1, 0.76 + 0.42, '#d8582c', '#f2efe6', 0.76);
  fldBox(ctx, cx - 0.4, cx - 0.1, cd - 0.1, cd + 0.1, 0.76 + 0.1, '#2a2a30', '#3a3a44', 0.76);
  { const p = fldP3(T.X0 + 0.8, 0.77, cd - 0.1), q = fldP3(T.X0 + 1.05, 0.77, cd - 0.1); ctx.fillStyle = '#7a5a36'; ctx.fillRect(p.x, p.y - 3, q.x - p.x, 3); ctx.fillStyle = '#f4f2ea'; ctx.fillRect(p.x + 1, p.y - 4, q.x - p.x - 2, 1.5); }
  // underside of the canopy (eye 1.96 m < eave 2.1 m: we look up into it): dark fabric, frame struts, light glowing through
  const E = [[T.X0, T.eave, T.d0], [T.X1, T.eave, T.d0], [T.X1, T.eave, T.d1], [T.X0, T.eave, T.d1]];
  const ap = fldP3(...A); fldPoly(ctx, E.map(p => fldP3(...p))); ctx.fillStyle = grad(ctx, ap.x, ap.y - 60, ap.x, ap.y + 60, [[0, '#7088c0'], [1, '#2a3a66']]); ctx.fill();
  for (const p of E) { const q = fldP3(...p); wl(ctx, 1.6, 'rgba(40,40,50,.9)'); line2(ctx, q.x, q.y, ap.x, ap.y); }
  // roof faces seen from outside (if any face is turned to the camera), translucent glow
  const faces = [[E[0], E[1], [0, 0.4, -1]], [E[1], E[2], [1, 0.4, 0]], [E[2], E[3], [0, 0.4, 1]], [E[3], E[0], [-1, 0.4, 0]]];
  for (const [a, b, n] of faces) fldFace(ctx, [a, b, A], n, p => fldLin(ctx, p[2], p[0], [[0, '#8ea6d8'], [1, '#3a5a9a']]));
  // valance (vertical 0.25 m band) on the visible sides, scalloped; sunlit hem
  for (const [a, b, n] of faces) { const lo = h => [[a[0], h, a[2]], [b[0], h, b[2]]];
    if (fldFace(ctx, [lo(T.eave)[0], lo(T.eave)[1], lo(T.eave - 0.25)[1], lo(T.eave - 0.25)[0]], n, n[2] === -1 ? '#2c4a86' : '#355596')) {
      const p = fldP3(...lo(T.eave)[0]), q = fldP3(...lo(T.eave)[1]); wl(ctx, 1.4, 'rgba(255,214,150,.9)'); line2(ctx, p.x, p.y, q.x, q.y); } }
  leg(T.X0, T.d0); leg(T.X1, T.d0);
  for (const [X, d] of [[T.X0, T.d0], [T.X1, T.d0], [T.X0, T.d1], [T.X1, T.d1]]) { const p = fldP3(X, 0, d); ctx.fillStyle = 'rgba(12,10,24,.45)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 6, 2, 0, 0, 7); ctx.fill(); }
  // hurdles stacked to the left of the tent
  const f = 12 / 22, m = 230 * f, hx = fldXl(-2.6, f), hb = fldY(f); camSet(ctx, f);
  for (let k = 0; k < 6; k++) { const ox = k * 0.05 * m, oy = -k * 0.03 * m;
    fldPipe(ctx, hx + ox, hb + oy, hx + ox, hb + oy - 0.76 * m, 0.03 * m, '#3a3a40', 'rgba(255,220,170,.5)'); fldPipe(ctx, hx + ox + 1.1 * m, hb + oy, hx + ox + 1.1 * m, hb + oy - 0.76 * m, 0.03 * m, '#3a3a40', 'rgba(255,220,170,.5)');
    ctx.fillStyle = '#f2f0ea'; ctx.fillRect(hx + ox, hb + oy - 0.76 * m, 1.1 * m, 0.07 * m); ctx.fillStyle = '#1e1e22'; for (let s2 = 0; s2 < 5; s2++) ctx.fillRect(hx + ox + s2 * 0.22 * m, hb + oy - 0.76 * m, 0.11 * m, 0.07 * m);
    ctx.fillStyle = 'rgba(255,220,170,.8)'; ctx.fillRect(hx + ox, hb + oy - 0.76 * m, 1.1 * m, 1); }
}
// ---- the school's receding side wall (faces +X, catches the low sun) and parapet thickness
function fieldSchoolSide(ctx, dk) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const X = fieldXL(815, 0.3), d0 = 40, d1 = 62, H2 = 7.4;
  if (!fldFace(ctx, [[X, 0, d0], [X, 0, d1], [X, H2, d1], [X, H2, d0]], [1, 0, 0], p => fldLin(ctx, p[0], p[1], [[0, fldRGB(fldMix([196, 112, 74], [90, 70, 80], dk))], [1, fldRGB(fldMix([170, 110, 86], [80, 66, 80], dk))]]))) return;
  ctx.save(); fldPoly(ctx, [[X, 0, d0], [X, 0, d1], [X, H2, d1], [X, H2, d0]].map(p => fldP3(...p))); ctx.clip();
  ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(70,40,30,.45)'; for (let h = 0.077; h < H2; h += 0.077) { const a = fldP3(X, h, d0), b = fldP3(X, h, d1); line2(ctx, a.x, a.y, b.x, b.y); }
  for (const [da, db, h0, h1] of [[44, 47, 0.9, 2.4], [52, 55, 0.9, 2.4], [44, 47, 4.3, 5.9], [52, 55, 4.3, 5.9]]) {
    fldPoly(ctx, [[X, h0, da], [X, h0, db], [X, h1, db], [X, h1, da]].map(p => fldP3(...p))); ctx.fillStyle = '#2a2e3c'; ctx.fill();
    fldPoly(ctx, [[X, h1 - 0.12, da], [X, h1 - 0.12, db], [X, h1, db], [X, h1, da]].map(p => fldP3(...p))); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill();
    fldPoly(ctx, [[X, h0, da + 0.15], [X, h0, db - 0.15], [X, h1 - 0.15, db - 0.15], [X, h1 - 0.15, da + 0.15]].map(p => fldP3(...p))); ctx.fillStyle = 'rgba(255,190,120,.35)'; ctx.fill(); }
  ctx.fillStyle = grad(ctx, 0, fldP3(X, 2, d0).y, 0, fldP3(X, 0, d0).y, [[0, 'rgba(40,20,20,0)'], [1, 'rgba(40,20,20,.35)']]); ctx.fillRect(0, 0, W, H);
  ctx.restore();
  fldFace(ctx, [[X, H2, d0], [X, H2 + 0.25, d0], [X, H2 + 0.25, d1], [X, H2, d1]], [1, 0, 0], '#d8c0a0');
  const a = fldP3(X, 0, d0), b = fldP3(X, H2 + 0.25, d0); wl(ctx, 1.5, 'rgba(255,214,160,.95)'); line2(ctx, a.x, a.y, b.x, b.y);
}
const FLD_TREES2 = [[-520, 11, 9], [2420, 12, 10]];
function fieldBuild() {
  if (FIELD.built) return; FIELD.built = true; fieldBuildTex();
  FIELD.L.far = cacheLayer(2900, 360, -450, 300, 0.75, 1.2, fieldPaintFar);
  FIELD.L.trees = cacheLayer(3200, 560, -600, 0, 0.75, 1.0, x => fieldPaintTrees(x, 0.12, 12, Array.from({ length: 30 }, (_, i) => { const r = rng(300 + i); const cx = -560 + i * 108 + r() * 50; const wd = 7 + r() * 6; return Math.abs(cx - FLD_SUN.x) < 50 + wd * 0.5 * 27.6 ? [cx - 400 * Math.sign(FLD_SUN.x - cx), 9, 7] : [cx, 9 + r() * 7, wd]; })));
  FIELD.L.trees2 = cacheLayer(3300, 760, -700, -100, 0.85, 0.6, x => fieldPaintTrees(x, 0.17, 22, FLD_TREES2.map(([cx, h, w]) => [cx, h, w])));
  FIELD.L.school = cacheLayer(4300, 700, -1600, 0, 1, 0.35, fieldPaintSchool);
  FIELD.L.fence = cacheLayer(4700, 330, -1450, 380, 1, 0, fieldPaintFence);
  const [GN] = fldCan(W, H); FIELD.GND = GN; const [FX] = fldCan(W, H); FIELD.FXC = FX;
  // foreground tuft sprites (blurred, out of focus)
  FIELD.tufts = [0, 1, 2].map(i => { const [c, x] = fldCan(360, 300), r = rng(600 + i); x.filter = 'blur(5px)';
    for (let k = 0; k < 70; k++) { const bx = 60 + r() * 240, L = 80 + r() * 190, lean = (r() - 0.5) * 120; x.strokeStyle = r() < 0.2 ? 'rgba(190,170,70,.95)' : `rgba(${40 + r() * 40},${66 + r() * 40},${22 + r() * 16},.95)`; x.lineWidth = 5 + r() * 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(bx, 300); x.quadraticCurveTo(bx + lean * 0.3, 300 - L * 0.6, bx + lean, 300 - L); x.stroke();
      if (r() < 0.3) { x.strokeStyle = 'rgba(255,220,140,.7)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(bx + lean * 0.7, 300 - L * 0.8); x.lineTo(bx + lean, 300 - L); x.stroke(); } }
    if (i === 1) { x.fillStyle = 'rgba(250,215,70,.95)'; x.beginPath(); x.arc(200, 120, 14, 0, 7); x.fill(); }
    x.filter = 'none'; return c; });
}

// ---------------------------------------------------------------- the ground (true perspective, rendered per frame to FIELD.GND)
function fieldDusk(o) { return clamp(o.dusk ?? 0, 0, 1); }
function fieldGroundCol(d, dk) {
  const near = [92, 118, 42], mid = [128, 138, 58], haze = [214, 190, 140];
  let c = fldMix(near, mid, clamp((d - 10) / 25, 0, 1)); c = fldMix(c, haze, 1 - Math.exp(-d / 95));
  if (Math.floor(d / 2.3) % 2) c = c.map(v => v * 1.09); else c = c.map(v => v * 0.93);   // mowing stripes
  return fldMix(c.map(Math.round), [70, 80, 96], dk * 0.55);
}
function fldPoly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); }
// a ground-plane strip along X at distance d, width wd metres, X from a..b, edge jitter (painted lime)
function fldLimeStrip(ctx, d, wd, a, b, seed, alpha = 0.92, col = '245,243,234') {
  if (b <= a) return; const r = rng(seed), n = Math.max(2, Math.ceil((b - a) / 0.35)), top = [], bot = [];
  for (let i = 0; i <= n; i++) { const X = a + (b - a) * i / n; top.push(fldS(X, d + wd / 2 + (r() - 0.5) * wd * 0.35)); bot.push(fldS(X, d - wd / 2 + (r() - 0.5) * wd * 0.35)); }
  ctx.fillStyle = `rgba(${col},${alpha})`; fldPoly(ctx, top.concat(bot.reverse())); ctx.fill();
}
function fieldLineXs(o) { return [-60, fieldX(o.lineTo ?? FIELD.CART_X)]; }
const FLD_LANES = [10.65, 11.868, 13.09, 14.31, 15.53, 16.75];   // lane lines (metres from camera); 11.868 is the fresh one at y 905
// casters for long shadows: boxes (X0, X1 at d, height h), poles, tree crowns
function fieldShadows(ctx, o) {
  const dir = (X, d, h) => [X + h * FLD_COT * FLD_SDX, d - h * FLD_COT];
  const box = (X0, X1, d, h, a = 1) => { const p = [fldS(X0, d), fldS(X1, d), fldS(...dir(X1, d, h)), fldS(...dir(X0, d, h))]; ctx.globalAlpha = a; fldPoly(ctx, p); ctx.fill(); ctx.globalAlpha = 1; };
  const pole = (X, d, h, w, a = 1) => box(X - w / 2, X + w / 2, d, h, a);
  ctx.fillStyle = '#000';
  // school (40 m), its rooftop units; fence (28.6 m): posts, rail, faint mesh band; tent; hurdles; bleachers rows
  box(-60, fieldXL(815, 0.3), 40, 7.4); box(fieldXL(-300, 0.3), fieldXL(-300 + 3.2 * 69, 0.3), 40, 9.0);
  for (const [cx, w] of [[1010, 4.4], [1340, 4.8], [1860, 4.3], [2200, 4.6]]) box(fieldXL(cx - w * 34.5, 0.3), fieldXL(cx + w * 34.5, 0.3), 39.5, 1.5, 0.9);
  box(fieldXL(830, 0.3), fieldXL(2700, 0.3), 40.5, 1.5, 0.9);
  const fd = 12 / 0.42; for (let px = -1400; px < 3200; px += 3 * 96.6) pole(fieldXL(px, 0.42), fd, 2.4, 0.07, 0.9);
  for (const px of [FIELD.GATE.x0, FIELD.GATE.x1]) pole(fieldXL(px, 0.42), fd, 2.4, 0.1);
  { const [a, b] = [fieldXL(-1400, 0.42), fieldXL(3200, 0.42)], q = [fldS(...dir(a, fd, 2.4)), fldS(...dir(b, fd, 2.4)), fldS(...dir(b, fd, 2.34)), fldS(...dir(a, fd, 2.34))]; fldPoly(ctx, q); ctx.fill();
    box(a, b, fd, 2.36, 0.22); }
  { const T = FLD_TENT; ctx.globalAlpha = 0.55; fldPoly(ctx, [fldS(T.X0, T.d1), fldS(T.X1, T.d1), fldS(...dir(T.X1, T.d0, T.eave)), fldS(...dir(T.X0, T.d0, T.eave))]); ctx.fill(); ctx.globalAlpha = 1;
    for (const [X, d] of [[T.X0, T.d0], [T.X1, T.d0], [T.X0, T.d1], [T.X1, T.d1]]) pole(X, d, T.eave, 0.05); }
  box(-2.6, -1.3, 22, 0.8, 0.6);
  { const B = FLD_BL, top = (B.rows) * B.rise; ctx.globalAlpha = 0.92; fldPoly(ctx, [fldS(B.X0, B.d1), fldS(B.X0, B.d0), fldS(...dir(B.X0, B.d0, B.rise)), fldS(...dir(B.X1, B.d0, top + 0.9)), fldS(...dir(B.X1, B.d1, top + 0.9)), fldS(B.X1, B.d1)]); ctx.fill(); ctx.globalAlpha = 1; }
  // flagpole and trees (crowns as soft ellipses) far back
  pole(fieldXL(700, 0.35), 12 / 0.35, 7.0, 0.1);
  for (const [cx, h, wid] of FLD_TREES2) { const f = 0.17;
    const X = fieldXL(cx, f), d = 12 / f; pole(X, d, h * 0.45, 0.5);
    const c = dir(X, d, h * 0.62), pts = []; for (let i = 0; i < 20; i++) { const a = i / 20 * 7; pts.push(fldS(c[0] + Math.cos(a) * wid * 0.5, c[1] + Math.sin(a) * h * 0.42 * FLD_COT * 0.8)); } fldPoly(ctx, pts); ctx.fill(); }
  // cones, backpacks, near props
  for (const [X, d, h] of fieldProps()) pole(X, d, h, h * 0.9, 0.85);
  if (o.cart !== false) { const cx = fieldX((o.cart && o.cart.x) ?? (o.lineTo ?? FIELD.CART_X)); pole(cx - 0.05, 11.95, 0.75, 0.55, 0.9); box(cx - 0.9, cx - 0.2, 11.95, 0.95, 0.35); }
  if (o.sack !== false) { const s = o.sack || {}; pole(fieldX(s.x ?? FIELD.SACK.x), 12 * 900 / (s.y ?? FIELD.SACK.y), 0.32, 0.6, 0.85); }
}
const fieldXL = (x, f) => (x - 960) / (230 * f);   // layer x at parallax f -> lateral metres
function fieldProps() { return [[-1.2, 15.0, 0.3], [1.6, 15.2, 0.3], [4.2, 15.4, 0.3], [6.8, 15.0, 0.3], [-4.5, 13.6, 0.3], [2.2, 16.0, 0.45], [2.9, 16.3, 0.4], [-2.9, 10.9, 0.4], [2.6, 11.4, 0.25]]; }
function fieldGround(o, t) {
  const c = FIELD.GND.getContext('2d'), dk = fieldDusk(o);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, W, H);
  const N = 90, dFar = 600, dNear = 3.2, pat = c.createPattern(FIELD.grass, 'repeat');
  for (let i = 0; i < N; i++) {
    const dA = dFar * Math.pow(dNear / dFar, i / N), dB = dFar * Math.pow(dNear / dFar, (i + 1) / N), yA = fldS(0, dA).y, yB = fldS(0, dB).y;
    if (yB < -2 || yA > H + 2) continue; const dm = Math.sqrt(dA * dB);
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = fldRGB(fieldGroundCol(dm, dk)); c.fillRect(-10, yA - 0.5, W + 20, yB - yA + 1.5);
    const f = 12 / dm, sc = fldZ(f) / 512, x0 = fldS(0, dm).x; if (sc < 0.02) continue;
    c.save(); c.beginPath(); c.rect(-10, yA - 0.5, W + 20, yB - yA + 1.5); c.clip(); c.globalAlpha = clamp((sc - 0.02) * 6, 0, 1) * (0.85 - (1 - Math.exp(-dm / 95)) * 0.6);
    c.setTransform(sc, 0, 0, sc, x0, yA + ((i * 97) % 256) * sc * 0); c.fillStyle = pat; c.fillRect(-x0 / sc - 10, -260, W / sc + 20, (yB - yA) / sc + 520); c.restore();
  }
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  // mowing stripes along the depth (alternate passes of the mower): bands 2.5 m wide converging to the vanishing point
  c.save(); c.globalCompositeOperation = 'soft-light';
  for (let k = -24; k < 24; k++) { const X0 = k * 2.5, X1 = X0 + 2.5; c.fillStyle = k % 2 ? 'rgba(255,250,210,.22)' : 'rgba(20,40,10,.22)'; fldPoly(c, [fldS(X0, 400), fldS(X1, 400), fldS(X1, 3.2), fldS(X0, 3.2)]); c.fill(); }
  c.restore();
  // long-jump pit (in the school's shadow): sand with rake lines, a timber take-off board, a rake lying in it
  { const a = -9.2, b = -4.0, d0 = 15.6, d1 = 18.4; c.fillStyle = '#bba57c'; fldPoly(c, [fldS(a, d1), fldS(b, d1), fldS(b, d0), fldS(a, d0)]); c.fill();
    c.strokeStyle = 'rgba(120,96,60,.5)'; c.lineWidth = 1; for (let k = 1; k < 14; k++) { const d = d0 + (d1 - d0) * k / 14; const p = fldS(a + 0.2, d), q = fldS(b - 0.2, d); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); }
    c.fillStyle = 'rgba(60,40,20,.5)'; fldPoly(c, [fldS(a, d1), fldS(b, d1), fldS(b, d1 - 0.12), fldS(a, d1 - 0.12)]); c.fill();
    c.fillStyle = '#d8cfb8'; fldPoly(c, [fldS(b + 1.0, d1 - 0.4), fldS(b + 1.2, d1 - 0.4), fldS(b + 1.2, d0 + 0.4), fldS(b + 1.0, d0 + 0.4)]); c.fill();
    wl(c, Math.max(1, fldZ(0.75) * 0.03), '#6e5232'); { const p = fldS(a + 1.2, 16.2), q = fldS(a + 3.0, 17.2); line2(c, p.x, p.y, q.x, q.y); } }
  // lane lines: far ones fresh, the near one old and worn, the fresh one painted up to o.lineTo
  FLD_LANES.forEach((d, i) => { if (i === 1) return; if (i === 0) { fldLimeStrip(c, d, 0.05, -60, 60, 11, 0.32, '230,232,214'); return; } fldLimeStrip(c, d, 0.05, -60, 60, 20 + i, 0.9); });
  { const [a, b] = fieldLineXs(o); fldLimeStrip(c, FLD_LANES[1], 0.055, a, b, 7, 0.95); fldLimeStrip(c, FLD_LANES[1], 0.05, b, 60, 8, 0.18, '230,232,214'); }
  // start line + lane numbers (painted, lanes 1 nearest .. 5)
  { const X = fieldX(FIELD.START_X); fldPoly(c, [fldS(X, FLD_LANES[5] + 0.03), fldS(X + 0.1, FLD_LANES[5] + 0.03), fldS(X + 0.1, FLD_LANES[0] - 0.03), fldS(X, FLD_LANES[0] - 0.03)]); c.fillStyle = 'rgba(245,243,234,.92)'; c.fill();
    for (let k = 0; k < 5; k++) { const dm = (FLD_LANES[k] + FLD_LANES[k + 1]) / 2, o0 = fldS(X - 0.55, dm), ox = fldS(X - 0.05, dm), oy = fldS(X - 0.55, dm - 0.5);
      c.save(); c.setTransform((ox.x - o0.x) / 0.5, (ox.y - o0.y) / 0.5, (oy.x - o0.x) / 0.5, (oy.y - o0.y) / 0.5, o0.x, o0.y); c.rotate(-Math.PI / 2); c.font = 'bold 0.62px Helvetica'; c.textAlign = 'center'; c.fillStyle = 'rgba(245,243,234,.9)'; c.fillText(String(k + 1), 0, 0.22); c.restore(); } }
  // string line on pegs guiding the marker (ahead of the cart)
  { const cx = fieldX(o.lineTo ?? FIELD.CART_X), d = FLD_LANES[1]; const p0 = fldS(cx, d, 0.04), p1 = fldS(fieldX(2700), d, 0.04); wl(c, 1, 'rgba(255,240,200,.7)'); line2(c, p0.x, p0.y, p1.x, p1.y);
    const pg = fldS(fieldX(2700), d); wl(c, Math.max(2, fldZ(1) * 0.025), '#7a5a32'); line2(c, pg.x, pg.y + 2, pg.x, pg.y - fldZ(1) * 0.22); }
  // shadows: cool, soft (penumbra), multiplied; plus contact occlusion
  const fc = FIELD.FXC.getContext('2d'); fc.setTransform(1, 0, 0, 1, 0, 0); fc.globalCompositeOperation = 'source-over'; fc.globalAlpha = 1; fc.filter = 'none'; fc.clearRect(0, 0, W, H);
  fieldShadows(fc, o);
  c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalAlpha = 0.78 * (1 - dk * 0.8);
  if (!FIELD.shh) FIELD.shh = fldCan(W / 2, H / 2); { const [hc, hx] = FIELD.shh; hx.clearRect(0, 0, W / 2, H / 2); hx.filter = `blur(${(3 + CAM.z * 2) / 2}px)`; hx.drawImage(FIELD.FXC, 0, 0, W / 2, H / 2); hx.filter = 'none'; fc.setTransform(1, 0, 0, 1, 0, 0); fc.clearRect(0, 0, W, H); fc.drawImage(hc, 0, 0, W, H); }
  // tint the shadow mask cool blue and multiply it in
  fc.globalCompositeOperation = 'source-in'; fc.fillStyle = 'rgb(52,58,110)'; fc.fillRect(0, 0, W, H); fc.globalCompositeOperation = 'source-over';
  c.globalCompositeOperation = 'multiply'; c.drawImage(FIELD.FXC, 0, 0); c.restore();
  // sunlit grass glow: warm additive sheen in the light, strongest toward the sun (backlit blades)
  if (dk < 1) { const sp = worldToScreen(FLD_SUN.x, FLD_SUN.y, FLD_SUN.f); c.save(); c.globalCompositeOperation = 'source-atop';
    const gg = c.createRadialGradient(sp.x, sp.y + 120, 40, sp.x, sp.y + 300, 1300); gg.addColorStop(0, `rgba(255,214,140,${0.32 * (1 - dk)})`); gg.addColorStop(1, 'rgba(255,190,120,0)'); c.fillStyle = gg; c.globalCompositeOperation = 'soft-light'; c.fillRect(0, 0, W, H); c.restore(); }
}

// ---------------------------------------------------------------- props on the ground
function fldCone(ctx, X, d) { const f = 12 / d, m = 230 * f, p = P(fldXl(X, f), fldY(f)); camSet(ctx, f);
  ctx.fillStyle = 'rgba(20,20,30,.45)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.2 * m, 0.04 * m, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c84e1e'; ctx.fillRect(p.x - 0.16 * m, p.y - 0.03 * m, 0.32 * m, 0.03 * m);
  ctx.fillStyle = grad(ctx, p.x - 0.1 * m, 0, p.x + 0.1 * m, 0, [[0, '#ff8a3a'], [0.6, '#e2601e'], [1, '#a8400e']]); ctx.beginPath(); ctx.moveTo(p.x - 0.11 * m, p.y - 0.03 * m); ctx.lineTo(p.x - 0.025 * m, p.y - 0.3 * m); ctx.lineTo(p.x + 0.025 * m, p.y - 0.3 * m); ctx.lineTo(p.x + 0.11 * m, p.y - 0.03 * m); ctx.fill();
  ctx.fillStyle = 'rgba(245,245,240,.9)'; ctx.fillRect(p.x - 0.065 * m, p.y - 0.19 * m, 0.13 * m, 0.04 * m);
  wl(ctx, Math.max(0.8, 0.012 * m), 'rgba(255,224,170,.95)'); line2(ctx, p.x - 0.02 * m, p.y - 0.29 * m, p.x - 0.09 * m, p.y - 0.05 * m); }
function fldBag(ctx, X, d, h, col, ho = 0) { const f = 12 / d, m = 230 * f, p = P(fldXl(X, f), fldY(f) - ho * m); camSet(ctx, f); const w = h * 0.78, lw = Math.max(1, 0.014 * m);
  ctx.fillStyle = 'rgba(15,10,30,.55)'; ctx.beginPath(); ctx.ellipse(p.x + 0.04 * m, p.y, w * 0.75 * m, 0.045 * m, 0, 0, 7); ctx.fill();
  const shape = c => { c.beginPath(); c.moveTo(p.x - w * 0.5 * m, p.y); c.quadraticCurveTo(p.x - w * 0.56 * m, p.y - h * 0.55 * m, p.x - w * 0.36 * m, p.y - h * 0.92 * m); c.quadraticCurveTo(p.x, p.y - h * 1.04 * m, p.x + w * 0.36 * m, p.y - h * 0.9 * m); c.quadraticCurveTo(p.x + w * 0.58 * m, p.y - h * 0.5 * m, p.x + w * 0.5 * m, p.y); c.closePath(); };
  shape(ctx); ctx.fillStyle = grad(ctx, p.x - w * 0.5 * m, p.y - h * m, p.x + w * 0.5 * m, p.y, [[0, col[0]], [1, col[1]]]); ctx.fill();
  // front pocket, zip, lumpy fold, haul loop; sunlit top rim, contact darkening at the base
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.roundRect(p.x - w * 0.36 * m, p.y - h * 0.5 * m, w * 0.72 * m, h * 0.42 * m, 0.05 * m); ctx.fill();
  wl(ctx, Math.max(0.8, 0.008 * m), 'rgba(220,220,230,.55)'); ctx.beginPath(); ctx.moveTo(p.x - w * 0.3 * m, p.y - h * 0.45 * m); ctx.quadraticCurveTo(p.x, p.y - h * 0.5 * m, p.x + w * 0.3 * m, p.y - h * 0.45 * m); ctx.stroke();
  wl(ctx, Math.max(0.8, 0.01 * m), 'rgba(0,0,0,.3)'); ctx.beginPath(); ctx.moveTo(p.x - w * 0.2 * m, p.y - h * 0.8 * m); ctx.quadraticCurveTo(p.x - w * 0.05 * m, p.y - h * 0.65 * m, p.x + w * 0.15 * m, p.y - h * 0.75 * m); ctx.stroke();
  wl(ctx, Math.max(1, 0.018 * m), col[1]); ctx.beginPath(); ctx.arc(p.x, p.y - h * 0.98 * m, 0.05 * m, Math.PI, 0); ctx.stroke();
  wl(ctx, Math.max(1, 0.03 * m), col[1]); ctx.beginPath(); ctx.moveTo(p.x + w * 0.45 * m, p.y - h * 0.8 * m); ctx.quadraticCurveTo(p.x + w * 0.85 * m, p.y - h * 0.3 * m, p.x + w * 0.7 * m, p.y + 0.01 * m); ctx.stroke();
  ctx.save(); shape(ctx); ctx.clip(); ctx.fillStyle = grad(ctx, 0, p.y - h * 0.25 * m, 0, p.y, [[0, 'rgba(10,8,20,0)'], [1, 'rgba(10,8,20,.45)']]); ctx.fillRect(p.x - m, p.y - h * m, 2 * m, h * m);
  wl(ctx, Math.max(1, 0.02 * m), 'rgba(255,210,150,.85)'); ctx.translate(0, 0.012 * m); shape(ctx); ctx.restore(); ctx.save(); shape(ctx); ctx.clip(); ctx.translate(-0.01 * m, 0.014 * m); wl(ctx, Math.max(1, 0.016 * m), 'rgba(255,214,160,.7)'); ctx.beginPath(); ctx.moveTo(p.x - w * 0.4 * m, p.y - h * 0.9 * m); ctx.quadraticCurveTo(p.x, p.y - h * 1.04 * m, p.x + w * 0.36 * m, p.y - h * 0.9 * m); ctx.stroke(); ctx.restore();
  wl(ctx, lw, C.line); shape(ctx); ctx.stroke(); }
function fldBottle(ctx, X, d, ho = 0) { const f = 12 / d, m = 230 * f, p = P(fldXl(X, f), fldY(f) - ho * m); camSet(ctx, f);
  ctx.fillStyle = 'rgba(15,15,25,.45)'; ctx.beginPath(); ctx.ellipse(p.x + 0.04 * m, p.y, 0.08 * m, 0.02 * m, 0, 0, 7); ctx.fill();
  ctx.fillStyle = grad(ctx, p.x - 0.035 * m, 0, p.x + 0.035 * m, 0, [[0, 'rgba(120,180,230,.85)'], [0.5, 'rgba(200,230,250,.8)'], [1, 'rgba(70,120,180,.9)']]); ctx.beginPath(); ctx.roundRect(p.x - 0.035 * m, p.y - 0.22 * m, 0.07 * m, 0.22 * m, 0.02 * m); ctx.fill();
  ctx.fillStyle = '#2f6fd0'; ctx.fillRect(p.x - 0.02 * m, p.y - 0.26 * m, 0.04 * m, 0.04 * m); ctx.fillStyle = 'rgba(255,240,210,.95)'; ctx.fillRect(p.x - 0.03 * m, p.y - 0.2 * m, 1.2, 0.18 * m);
  wl(ctx, Math.max(0.8, 0.01 * m), C.line); ctx.beginPath(); ctx.roundRect(p.x - 0.035 * m, p.y - 0.22 * m, 0.07 * m, 0.22 * m, 0.02 * m); ctx.stroke(); }

// ---------------------------------------------------------------- the line-marker cart and the sack (public)
// The cart is a real 3D object projected through the field's perspective (so its top, near face and the end facing the camera show
// thickness and turn correctly as it moves across the frame). Drawn in screen space with the current CAM (works in figure layers too).
// x, y: world position of the chute contact on the ground (y sets the distance: y 905 = the fresh line); s: size; o.mir: travel -x;
// o.fill 0..1 powder level. Returns { hopper: screen point of the powder surface centre }.
function fieldCart(ctx, x, y, s = 1, t = 0, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const d0 = 12 / ((y - 450) / 450), X0 = fieldX(x), sg = o.mir ? -1 : 1, fill = o.fill ?? 0.85, ink = C.line, mz = fldZ(12 / d0) * s;
  const Q = (lx, h, lz) => [X0 + sg * lx * s, h * s, d0 + lz * s];       // local metres -> world
  const F = (pts, n, fillC, st = true) => { const nn = n ? [n[0] * sg, n[1], n[2]] : null; const ok = fldFace(ctx, pts.map(p => Q(...p)), nn, fillC); if (ok && st) { ctx.lineWidth = Math.max(1, 0.01 * mz); ctx.strokeStyle = ink; ctx.stroke(); } return ok; };
  const S = (lx, h, lz) => fldP3(...Q(lx, h, lz));
  // contact shadow / AO under the cart and a short cast shadow toward the camera
  { const a = S(-0.45, 0, 0), b = S(0.35, 0, 0); ctx.fillStyle = 'rgba(14,10,30,.5)'; ctx.beginPath(); ctx.ellipse((a.x + b.x) / 2, a.y + 2, Math.abs(b.x - a.x) * 0.62, 0.05 * mz, 0, 0, 7); ctx.fill(); }
  // wheels: discs in the planes lz = +-0.24 (far one first), tyre thickness, hub
  const wheel = (lz, near) => { const c = S(-0.25, 0.17, lz), c2 = S(-0.25, 0.17, lz + (near ? 0.05 : -0.05)), R = 0.17 * fldZ(12 / (d0 + lz * s)) * s;
    ctx.beginPath(); ctx.arc(c2.x, c2.y, R, 0, 7); ctx.fillStyle = '#0e0d12'; ctx.fill();
    ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 7); ctx.fillStyle = near ? '#26252c' : '#141318'; ctx.fill(); ctx.lineWidth = Math.max(1, 0.01 * mz); ctx.strokeStyle = ink; ctx.stroke();
    ctx.beginPath(); ctx.arc(c.x, c.y, R * 0.93, -2.7, -0.5); ctx.lineWidth = Math.max(1, 0.012 * mz); ctx.strokeStyle = near ? 'rgba(255,214,160,.75)' : 'rgba(255,214,160,.25)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(c.x, c.y, R * 0.55, 0, 7); ctx.fillStyle = grad(ctx, c.x - R * 0.5, c.y - R * 0.5, c.x + R * 0.5, c.y + R * 0.5, near ? [[0, '#e6e8ec'], [0.45, '#a3a8b0'], [0.7, '#5e636c'], [1, '#8a90a0']] : [[0, '#6a6c72'], [1, '#2a2c32']]); ctx.fill(); ctx.lineWidth = Math.max(0.8, 0.007 * mz); ctx.strokeStyle = ink; ctx.stroke();
    ctx.fillStyle = '#2a2a2e'; ctx.beginPath(); ctx.arc(c.x, c.y, R * 0.14, 0, 7); ctx.fill();
    if (near) { ctx.lineWidth = Math.max(0.6, 0.005 * mz); ctx.strokeStyle = 'rgba(40,40,46,.6)'; for (let k = 0; k < 20; k++) { const a = k / 20 * 7; line2(ctx, c.x + Math.cos(a) * R * 0.98, c.y + Math.sin(a) * R * 0.98, c.x + Math.cos(a) * R * 0.86, c.y + Math.sin(a) * R * 0.86); } } };
  wheel(0.24, false);
  // far handle tube
  const hx = -0.92, hh = 0.98; fldTube(ctx, Q(-0.3, 0.66, 0.2), Q(hx, hh, 0.2), 0.014 * s, '#4a4d55', 'rgba(255,220,170,.5)');
  // hopper: tapered box (bottom 0.46 x 0.36 at h 0.2; top 0.66 x 0.5 at h 0.74); red steel, faded, lime crust
  const b0 = [-0.26, 0.2, -0.18], b1 = [0.2, 0.2, -0.18], b2 = [0.2, 0.2, 0.18], b3 = [-0.26, 0.2, 0.18];
  const t0 = [-0.36, 0.74, -0.25], t1 = [0.3, 0.74, -0.25], t2 = [0.3, 0.74, 0.25], t3 = [-0.36, 0.74, 0.25];
  const paint = (p, k) => fldLin(ctx, p[3], p[0], [[0, fldRGB(fldMix([196, 82, 54], [90, 40, 30], k))], [0.7, fldRGB(fldMix([150, 56, 36], [60, 26, 20], k))], [1, fldRGB(fldMix([110, 40, 28], [40, 18, 14], k))]]);
  F([b1, b2, t2, t1], [1, -0.2, 0], p => paint(p, 0.45));      // end facing +x (away from the sun: darker)
  F([b3, b0, t0, t3], [-1, -0.2, 0], p => paint(p, 0.05));     // end facing -x (toward the sun side: warmer)
  if (F([b0, b1, t1, t0], [0, -0.25, -1], p => paint(p, 0.25))) {   // near face: speckles of lime crust, rust chips, a weld seam, powder caked low
    const r = rng(808); for (let k = 0; k < 34; k++) { const u = r(), v = r(), p = S(lerp(-0.3, 0.25, u), lerp(0.24, 0.7, v), lerp(-0.19, -0.24, v)); ctx.fillStyle = r() < 0.6 ? 'rgba(238,234,224,.6)' : 'rgba(60,40,34,.55)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, (0.004 + r() * 0.02) * mz, (0.003 + r() * 0.008) * mz, r() * 3, 0, 7); ctx.fill(); }
    const a = S(-0.31, 0.47, -0.215), c = S(0.25, 0.47, -0.215); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = Math.max(1, 0.008 * mz); line2(ctx, a.x, a.y, c.x, c.y);
    ctx.save(); fldPoly(ctx, [b0, b1, t1, t0].map(p => S(...p))); ctx.clip(); const lo = S(0, 0.2, -0.18), hi2 = S(0, 0.36, -0.2); ctx.fillStyle = grad(ctx, 0, hi2.y, 0, lo.y, [[0, 'rgba(240,238,228,0)'], [1, 'rgba(240,238,228,.6)']]); ctx.fillRect(0, hi2.y, W, lo.y - hi2.y + 2);
    ctx.fillStyle = 'rgba(40,50,100,.22)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  // the opening seen from above: inner walls, then the powder surface, rim with thickness and a sunlit far lip
  const tops = [t0, t1, t2, t3];
  fldPoly(ctx, tops.map(p => S(...p))); ctx.fillStyle = '#4a3a34'; ctx.fill();
  const pl = 0.74 - 0.3 * (1 - fill), inset = 0.04, pw = [[-0.36 + inset, pl, -0.25 + inset], [0.3 - inset, pl, -0.25 + inset], [0.3 - inset, pl, 0.25 - inset], [-0.36 + inset, pl, 0.25 - inset]];
  if (fill > 0.03) { fldPoly(ctx, pw.map(p => S(...p))); const pa = S(0, pl, 0.2), pb = S(0, pl, -0.2); ctx.fillStyle = grad(ctx, pa.x, pa.y, pb.x, pb.y, [[0, '#d6d6de'], [0.5, '#f4f1e8'], [1, '#fffaf0']]); ctx.fill();
    const mnd = S(-0.03, pl + 0.02, 0.02), top2 = S(-0.03, pl + 0.06 * fill, 0.02); ctx.fillStyle = grad(ctx, 0, top2.y, 0, mnd.y + 0.02 * mz, [[0, '#fffbf2'], [1, '#d8d8e0']]); ctx.beginPath(); ctx.moveTo(mnd.x - 0.24 * mz, mnd.y + 0.01 * mz); ctx.quadraticCurveTo(top2.x - 0.05 * mz, top2.y - 0.03 * mz, mnd.x + 0.22 * mz, mnd.y + 0.01 * mz); ctx.closePath(); ctx.fill();
    ctx.save(); fldPoly(ctx, pw.map(p => S(...p))); ctx.clip(); const far = S(0, pl, 0.25); ctx.fillStyle = grad(ctx, 0, far.y, 0, far.y + 0.05 * mz, [[0, 'rgba(60,60,100,.35)'], [1, 'rgba(60,60,100,0)']]); ctx.fillRect(0, far.y - 2, W, 0.05 * mz + 2); ctx.restore(); }
  ctx.lineWidth = Math.max(2, 0.024 * mz); ctx.strokeStyle = '#b8bcc4'; fldPoly(ctx, tops.map(p => S(...p))); ctx.stroke();
  { const a = S(-0.36, 0.745, 0.25), b = S(0.3, 0.745, 0.25); ctx.lineWidth = Math.max(1, 0.008 * mz); ctx.strokeStyle = 'rgba(255,236,200,.95)'; line2(ctx, a.x, a.y, b.x, b.y); }
  ctx.lineWidth = Math.max(1, 0.01 * mz); ctx.strokeStyle = ink; fldPoly(ctx, tops.map(p => S(...p))); ctx.stroke();
  // chute + brush housing; powder trickling to the line
  F([[-0.06, 0.04, -0.06], [0.08, 0.04, -0.06], [0.08, 0.2, -0.08], [-0.06, 0.2, -0.08]], [0, 0, -1], '#3c3e44');
  { const r = rng(3); ctx.fillStyle = 'rgba(245,243,234,.75)'; for (let k = 0; k < 8; k++) { const p = S(0.01 + (r() - 0.5) * 0.06, 0.04 - ((t * 0.9 + k / 8) % 1) * 0.04, -0.07); ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.8, 0.005 * mz), 0, 7); ctx.fill(); } }
  // frame / axle, near wheel, front caster
  fldTube(ctx, Q(-0.25, 0.17, -0.26), Q(-0.25, 0.17, 0.26), 0.012 * s, '#5a5d66');
  fldTube(ctx, Q(-0.3, 0.24, -0.2), Q(0.24, 0.24, -0.2), 0.012 * s, '#5a5d66');
  wheel(-0.24, true);
  { const c = S(0.28, 0.06, -0.05), R = 0.06 * mz; ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 7); ctx.fillStyle = '#2a2a30'; ctx.fill(); ctx.lineWidth = Math.max(1, 0.008 * mz); ctx.strokeStyle = ink; ctx.stroke(); fldTube(ctx, Q(0.28, 0.06, -0.05), Q(0.22, 0.24, -0.1), 0.01 * s, '#5a5d66'); }
  // near handle tube, foam grip (cylinder across lz), flow lever and cable
  fldTube(ctx, Q(-0.3, 0.66, -0.2), Q(hx, hh, -0.2), 0.015 * s, '#5d616a', 'rgba(255,224,180,.85)');
  fldTube(ctx, Q(hx - 0.02, hh, -0.27), Q(hx - 0.02, hh, 0.27), 0.024 * s, '#1c1c20', 'rgba(255,210,160,.45)');
  fldTube(ctx, Q(hx + 0.12, hh + 0.02, -0.22), Q(hx + 0.24, hh - 0.04, -0.22), 0.008 * s, '#c7ccd2', 'rgba(255,240,210,.8)');
  { const a = S(hx + 0.2, hh - 0.02, -0.22), m2 = S(-0.5, 0.5, -0.22), b = S(0.02, 0.22, -0.1); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(m2.x, m2.y, b.x, b.y); ctx.lineWidth = Math.max(0.8, 0.006 * mz); ctx.strokeStyle = '#1c1c22'; ctx.stroke(); }
  // fresh powder dusting right at the chute
  { const p = S(0.01, 0, -0.02); ctx.fillStyle = 'rgba(246,244,236,.85)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.09 * mz, 0.014 * mz, 0, 0, 7); ctx.fill(); }
  ctx.restore();
  return { hopper: S(-0.03, pl, 0) };
}
function fieldSack(ctx, x, y, s = 1, o = {}) {
  if (!o.noCam) camSet(ctx, 1);
  const m = 230 * s; ctx.save(); ctx.translate(x, y); ctx.scale(m, m); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; const ink = C.line, LW = 0.011;
  // spilled lime fanning out of the torn corner, contact shadow
  ctx.fillStyle = 'rgba(15,10,30,.5)'; ctx.beginPath(); ctx.ellipse(0.02, 0.005, 0.42, 0.04, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f3f0e8'; ctx.beginPath(); ctx.moveTo(0.22, -0.02); ctx.quadraticCurveTo(0.42, -0.06, 0.55, 0.012); ctx.quadraticCurveTo(0.4, 0.03, 0.2, 0.02); ctx.fill();
  const r = rng(515); ctx.fillStyle = 'rgba(246,244,236,.85)'; for (let k = 0; k < 40; k++) { ctx.beginPath(); ctx.arc(0.2 + r() * 0.45, -0.005 + r() * 0.03, 0.003 + r() * 0.006, 0, 7); ctx.fill(); }
  // the sack: kraft paper, slumped, folded bottom, torn open top-right; sunlit top edge
  const body = c => { c.beginPath(); c.moveTo(-0.34, 0); c.quadraticCurveTo(-0.38, -0.16, -0.3, -0.27); c.lineTo(0.12, -0.3); c.lineTo(0.17, -0.24); c.lineTo(0.2, -0.27); c.lineTo(0.24, -0.18); c.lineTo(0.22, -0.13); c.quadraticCurveTo(0.3, -0.06, 0.26, 0); c.closePath(); };
  body(ctx); ctx.fillStyle = grad(ctx, 0, -0.3, 0, 0, [[0, '#c9a874'], [0.6, '#a88655'], [1, '#7e6240']]); ctx.fill();
  ctx.save(); body(ctx); ctx.clip();
  ctx.strokeStyle = 'rgba(80,58,34,.45)'; ctx.lineWidth = 0.006; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-0.34 + r() * 0.5, -0.29); ctx.quadraticCurveTo(-0.2 + r() * 0.4, -0.15, -0.3 + r() * 0.55, 0); ctx.stroke(); }
  ctx.fillStyle = 'rgba(240,236,226,.5)'; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.ellipse(-0.3 + r() * 0.55, -0.28 + r() * 0.28, 0.01 + r() * 0.03, 0.006 + r() * 0.01, 0, 0, 7); ctx.fill(); }
  // stencilled LIME and a marker-drawn hazard diamond (invented)
  ctx.save(); ctx.translate(-0.08, -0.12); ctx.rotate(-0.04); ctx.fillStyle = 'rgba(30,24,20,.85)'; ctx.font = 'bold 0.1px Helvetica'; ctx.textAlign = 'center'; ctx.fillText('LIME', 0, 0.02);
  ctx.font = 'bold 0.026px Helvetica'; ctx.fillText('HYDRATED  25 KG', 0, 0.055); ctx.restore();
  ctx.save(); ctx.translate(0.13, -0.16); ctx.rotate(0.12); ctx.strokeStyle = '#b8201a'; ctx.lineWidth = 0.009; ctx.beginPath(); ctx.moveTo(0, -0.06); ctx.lineTo(0.06, 0); ctx.lineTo(0, 0.06); ctx.lineTo(-0.06, 0); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -0.032); ctx.lineTo(0.002, 0.012); ctx.stroke(); ctx.beginPath(); ctx.arc(0.001, 0.028, 0.006, 0, 7); ctx.fillStyle = '#b8201a'; ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(30,20,60,.25)'; ctx.fillRect(-0.4, -0.08, 0.7, 0.1);
  ctx.restore();
  body(ctx); ctx.lineWidth = LW; ctx.strokeStyle = ink; ctx.stroke();
  // torn mouth showing powder; rim light along the top
  ctx.fillStyle = '#f4f1e9'; ctx.beginPath(); ctx.moveTo(0.12, -0.3); ctx.lineTo(0.17, -0.24); ctx.lineTo(0.2, -0.27); ctx.lineTo(0.24, -0.18); ctx.quadraticCurveTo(0.17, -0.22, 0.12, -0.3); ctx.fill();
  ctx.lineWidth = 0.007; ctx.strokeStyle = 'rgba(255,226,170,.9)'; ctx.beginPath(); ctx.moveTo(-0.3, -0.272); ctx.lineTo(0.11, -0.302); ctx.stroke();
  ctx.restore();
}
function fieldLine(ctx, x0, x1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); fldLimeStrip(ctx, FLD_LANES[1], 0.055, fieldX(x0), fieldX(x1), 7, 0.95); ctx.restore(); }

// ---------------------------------------------------------------- live details
function fieldFlag(ctx, t) {
  const f = 0.35, m = 230 * f, bx = 700, by = fldY(f), top = by - 7.0 * m; camSet(ctx, f);
  fldPipe(ctx, bx, top, bx, by, 0.07 * m, '#a9adb3', 'rgba(255,230,190,.95)'); ctx.fillStyle = '#c9b06a'; ctx.beginPath(); ctx.arc(bx, top - 3, 0.1 * m, 0, 7); ctx.fill();
  const fw = 1.5 * m, fh = 0.9 * m, wave = (u, v) => P(bx + u * fw, top + 6 + v * fh + Math.sin(t * 5.2 - u * 5) * 0.12 * m * u + Math.sin(t * 8.1 - u * 9) * 0.03 * m * u);
  const quad = (u0, u1, v0, v1) => { const a = wave(u0, v0), b = wave(u1, v0), c = wave(u1, v1), d = wave(u0, v1); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath(); };
  for (let i = 0; i < 12; i++) { const u0 = i / 12, u1 = (i + 1) / 12, sh = 0.75 + 0.35 * Math.cos(t * 5.2 - (u0 + u1) * 2.5);
    quad(u0, u1, 0, 1); ctx.fillStyle = `rgb(${Math.round(40 * sh)},${Math.round(70 * sh)},${Math.round(55 * sh)})`; ctx.fill();
    quad(u0, u1, 0.38, 0.62); ctx.fillStyle = `rgb(${Math.round(220 * sh)},${Math.round(180 * sh)},${Math.round(70 * sh)})`; ctx.fill(); }
  ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const u0 = i / 12, u1 = (i + 1) / 12, k = Math.max(0, Math.cos(t * 5.2 - (u0 + u1) * 2.5)); quad(u0, u1, 0, 1); ctx.fillStyle = `rgba(255,170,90,${0.22 * k})`; ctx.fill(); } ctx.globalCompositeOperation = 'source-over';
  wl(ctx, 0.8, 'rgba(230,230,230,.7)'); ctx.beginPath(); ctx.moveTo(bx + 2, top + 4); ctx.quadraticCurveTo(bx + 6 + Math.sin(t * 3) * 3, by - 3 * m, bx + 2, by - 1.2 * m); ctx.stroke();
}
function fieldBirds(ctx, t) {
  camSet(ctx, 0.08); const r = rng(9);
  for (let i = 0; i < 5; i++) { const sp = 18 + r() * 10, x = -200 + ((r() * 2400 + t * sp) % 2400), y = 160 + r() * 140 + Math.sin(t * 0.7 + i) * 6, w = 6 + r() * 3, fl = Math.sin(t * (7 + r() * 3) + i * 2);
    wl(ctx, 1.6, 'rgba(40,36,44,.85)'); ctx.beginPath(); ctx.moveTo(x - w, y - fl * w * 0.6); ctx.quadraticCurveTo(x - w * 0.4, y - 2, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 2, x + w, y - fl * w * 0.6); ctx.stroke(); }
}
function fieldDust(ctx, t, cx, amt) {
  if (amt <= 0) return; camSet(ctx, 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(77);
  for (let i = 0; i < 45; i++) { const ph = r() * 20, life = (t * (0.12 + r() * 0.1) + ph) % 1, x = cx - 220 + r() * 300 + Math.sin(t * 0.6 + i) * 30 + life * 120, y = 905 - 20 - r() * 220 - life * 90, a = Math.sin(life * Math.PI) * (0.18 + r() * 0.3) * amt;
    const rad = 0.8 + r() * 2.2; ctx.fillStyle = `rgba(255,236,200,${a})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); }
  ctx.restore();
}
function fieldGrassBlades(ctx, t, dk) {   // live swaying blades along the near ground (figure plane and in front)
  const r = rng(4242), wind = t * 1.6;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 520; i++) { const X = -14 + r() * 28, d = 7.5 + r() * 6.5, p = fldS(X, d); if (p.x < -20 || p.x > W + 20 || p.y > H + 20) { r(); r(); r(); continue; }
    const mz = fldZ(12 / d), L = (0.05 + r() * 0.07) * mz, sw = Math.sin(wind + X * 0.7 + d) * 0.22 + 0.15, k = r();
    ctx.strokeStyle = k < 0.7 ? `rgba(${70 + r() * 40},${100 + r() * 40},${32 + r() * 18},.9)` : `rgba(${150 + r() * 50},${140 + r() * 30},${60},.9)`; ctx.lineWidth = Math.max(0.8, 0.006 * mz); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(p.x + sw * L * 0.3, p.y - L * 0.6, p.x + sw * L, p.y - L); ctx.stroke();
    if (k > 0.55 && dk < 0.8) { ctx.strokeStyle = 'rgba(255,224,150,.55)'; ctx.lineWidth = Math.max(0.6, 0.003 * mz); ctx.beginPath(); ctx.moveTo(p.x + sw * L * 0.7, p.y - L * 0.8); ctx.lineTo(p.x + sw * L, p.y - L); ctx.stroke(); } }
}

// ---------------------------------------------------------------- the full set behind the figures
function fieldSky(ctx, t, dk) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const hz = worldToScreen(0, 450, 0.01).y;
  ctx.fillStyle = grad(ctx, 0, hz - 700, 0, hz + 20, [[0, fldRGB(fldMix([28, 52, 116], [16, 24, 58], dk))], [0.45, fldRGB(fldMix([74, 112, 180], [40, 54, 100], dk))], [0.74, fldRGB(fldMix([196, 168, 170], [96, 92, 126], dk))], [0.9, fldRGB(fldMix([255, 178, 112], [170, 118, 112], dk))], [1, fldRGB(fldMix([255, 150, 80], [180, 110, 90], dk))]]);
  ctx.fillRect(0, 0, W, H);
  const sp = worldToScreen(FLD_SUN.x, FLD_SUN.y + dk * 70, FLD_SUN.f);
  // clouds (drifting, lit warm from below)
  for (let i = 0; i < 5; i++) { camSet(ctx, 0.03); const r = rng(150 + i), cx = ((-300 + r() * 2600 + t * (3 + r() * 3)) % 2800) - 300, cy = 120 + r() * 170, sc = 0.5 + r() * 0.7;
    ctx.globalAlpha = (0.55 + r() * 0.3) * (1 - dk * 0.4); ctx.drawImage(FIELD.cloud[i % 4], cx, cy, 420 * sc, 160 * sc * 0.7); }
  ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0);
  // sun disc + glow
  if (dk < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = 1 - dk;
    for (const [rad, a] of [[900, 0.22], [380, 0.35], [120, 0.55]]) { const gg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, rad); gg.addColorStop(0, `rgba(255,214,150,${a * k})`); gg.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = gg; ctx.fillRect(sp.x - rad, sp.y - rad, rad * 2, rad * 2); }
    ctx.fillStyle = `rgba(255,248,226,${k})`; ctx.beginPath(); ctx.arc(sp.x, sp.y, 24, 0, 7); ctx.fill(); ctx.restore(); }
  return sp;
}
// depth-of-field blur of everything drawn so far: small radii at full size, larger ones through a half-size buffer (4x cheaper)
function fieldBlur(ctx, b) {
  if (b < 0.7) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (b < 2.2) { tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.filter = `blur(${b}px)`; tg.drawImage(ctx.canvas, 0, 0); tg.filter = 'none'; ctx.drawImage(tmpC, 0, 0); ctx.restore(); return; }
  if (!FIELD.half) { FIELD.half = fldCan(W / 2, H / 2); FIELD.half2 = fldCan(W / 2, H / 2); }
  const [hc, hx] = FIELD.half, [hc2, hx2] = FIELD.half2; hx.clearRect(0, 0, W / 2, H / 2); hx.drawImage(ctx.canvas, 0, 0, W / 2, H / 2);
  hx2.clearRect(0, 0, W / 2, H / 2); hx2.filter = `blur(${b / 2}px)`; hx2.drawImage(hc, 0, 0); hx2.filter = 'none';
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(hc2, 0, 0, W, H); ctx.restore();
}
function fieldBG(ctx, t, o = {}) {
  fieldBuild(); const dk = fieldDusk(o);
  if (o.hopper) return fieldHopperBG(ctx, t, o);
  const sp = fieldSky(ctx, t, dk); fieldBirds(ctx, t);
  camSet(ctx, 0.06); putLayer(ctx, FIELD.L.far);
  fieldGround(o, t);
  // ground pieces appear between the object layers they belong to (clip by screen y of their distance band)
  const band = (dA, dB) => { const yA = dA > 900 ? -50 : fldS(0, dA).y, yB = dB < 1 ? H + 50 : fldS(0, dB).y; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, yA - 1, W, yB - yA + 1); ctx.clip(); ctx.drawImage(FIELD.GND, 0, 0); ctx.restore(); };
  band(1000, 100); camSet(ctx, 0.12); putLayer(ctx, FIELD.L.trees);
  // sun bleeding through the tree crowns (veiling glare) + shafts
  if (dk < 1) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, 260); gg.addColorStop(0, `rgba(255,236,190,${0.6 * (1 - dk)})`); gg.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = gg; ctx.fillRect(sp.x - 300, sp.y - 300, 600, 600);
    for (const [a, w, al] of [[0.5, 0.05, 0.07], [0.9, 0.035, 0.05], [1.6, 0.06, 0.06], [2.3, 0.04, 0.05], [2.7, 0.05, 0.04]]) { ctx.fillStyle = grad(ctx, sp.x, sp.y, sp.x + Math.cos(a) * 1200, sp.y + Math.sin(a) * 1200, [[0, `rgba(255,220,160,${al * (1 - dk)})`], [1, 'rgba(255,220,160,0)']]);
      ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x + Math.cos(a - w) * 1600, sp.y + Math.sin(a - w) * 1600); ctx.lineTo(sp.x + Math.cos(a + w) * 1600, sp.y + Math.sin(a + w) * 1600); ctx.closePath(); ctx.fill(); }
    ctx.restore(); }
  band(100, 12 / 0.17); camSet(ctx, 0.17); putLayer(ctx, FIELD.L.trees2); fieldFloods(ctx, t, o, dk);
  band(12 / 0.17, 60);
  band(60, 40); fieldSchoolSide(ctx, dk); camSet(ctx, 0.3); putLayer(ctx, FIELD.L.school);
  band(40, 12 / 0.35); fieldFlag(ctx, t);
  band(12 / 0.35, 12 / 0.42); camSet(ctx, 0.42); putLayer(ctx, FIELD.L.fence);
  // depth of field, far pass
  const bl = o.dof ?? (0.6 + Math.max(0, CAM.z - 1) * 4.5);
  const blurAll = b => fieldBlur(ctx, b);
  blurAll(bl * 0.8);
  band(12 / 0.42, 22); fieldTent(ctx, t); fieldBleachers(ctx, t);
  band(22, 13.5);
  const pr = fieldProps(); fldBag(ctx, pr[5][0], pr[5][1], 0.45, ['#3a5a8a', '#22385e']); fldBag(ctx, pr[6][0], pr[6][1], 0.4, ['#8a3a3a', '#5a2222']); fldBottle(ctx, 3.4, 16.6);
  for (const [X, d] of pr.slice(0, 5)) if (d > 13.5) fldCone(ctx, X, d);
  blurAll(bl * 0.45);
  band(13.5, 0); fldCone(ctx, pr[4][0], pr[4][1]);
  fldBag(ctx, pr[7][0], pr[7][1], 0.42, ['#3c7a5a', '#1e4232']); fldBottle(ctx, pr[8][0], pr[8][1]);
  // atmospheric veil over the far field (warm haze toward the horizon)
  ctx.setTransform(1, 0, 0, 1, 0, 0); { const hz = fldS(0, 300).y, y2 = fldS(0, 20).y; ctx.fillStyle = grad(ctx, 0, hz - 200, 0, y2, [[0, `rgba(255,214,160,${0.08 * (1 - dk)})`], [0.6, `rgba(255,214,160,${0.03 * (1 - dk)})`], [1, 'rgba(255,214,160,0)']]); ctx.fillRect(0, 0, W, y2); }
  fieldGrassBlades(ctx, t, dk);
  const cx = (o.cart && o.cart.x) ?? (o.lineTo ?? FIELD.CART_X);
  if (o.sack !== false) { const s = o.sack || {}; fieldSack(ctx, s.x ?? FIELD.SACK.x, s.y ?? FIELD.SACK.y, s.s ?? 1); }
  if (o.cart !== false) { const c = o.cart || {}; fieldCart(ctx, cx, FIELD.LINE_Y, c.s ?? 1, t, { mir: c.mir }); }
  fieldDust(ctx, t, cx, o.dust ?? 1);
  if (dk > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = fldRGB(fldMix([255, 255, 255], [120, 130, 170], dk)); ctx.fillRect(0, 0, W, H); ctx.restore();
    // lit classroom windows keep their glow as the light goes
    camSet(ctx, 0.3); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.filter = `blur(${2 + CAM.z}px)`; ctx.fillStyle = `rgba(255,170,80,${0.45 * dk})`; for (const [wx, wy, ww, wh] of FIELD.litWins || []) ctx.fillRect(wx, wy, ww, wh); ctx.restore(); }
}
// ---------------------------------------------------------------- insert: looking down into the hopper (screen space)
function fieldHopperBG(ctx, t, o) {
  const dk = fieldDusk(o), sx = CAM.sx || 0, sy = CAM.sy || 0;
  // the field behind, far out of focus: render the wide set at a push-in, then blur hard
  const save = Object.assign({}, CAM); Object.assign(CAM, { x: 1180, y: 760, z: 1.9, sx: 0, sy: 0 });
  fieldBG(ctx, t, Object.assign({}, o, { hopper: false, cart: false, sack: false, dust: 0, dof: 0 })); Object.assign(CAM, save);
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.filter = 'blur(18px)'; tg.drawImage(ctx.canvas, 0, 0); tg.filter = 'none'; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(tmpC, 0, 0);
  ctx.save(); ctx.translate(sx, sy);
  // hopper seen from above at ~45 deg: outer near wall, rim with thickness, inner walls converging down to the powder surface
  const OR = [[330, 250], [1590, 250], [1800, 975], [120, 975]], IR = [[365, 280], [1555, 280], [1745, 945], [175, 945]], PS = [[520, 440], [1400, 440], [1560, 900], [340, 900]];
  const Pp = a => a.map(p => P(...p)), r = rng(66);
  // outer near wall below the rim (painted steel, chipped, caked with lime toward the bottom)
  fldPoly(ctx, Pp([[120, 975], [1800, 975], [1760, 1120], [160, 1120]])); ctx.fillStyle = grad(ctx, 0, 975, 0, 1100, [[0, '#9a3a26'], [1, '#5a2014']]); ctx.fill();
  // rim (top face of the folded steel lip), lit from the far side
  fldPoly(ctx, Pp(OR)); ctx.fillStyle = grad(ctx, 0, 250, 0, 975, [[0, '#d8dadf'], [1, '#8d9098']]); ctx.fill();
  // inner walls: far (lit by the low sun over the far rim? no: in its own shade), left (catches the sun), right (shade)
  fldPoly(ctx, Pp([IR[0], IR[1], PS[1], PS[0]])); ctx.fillStyle = grad(ctx, 0, 280, 0, 410, [[0, '#6b2a1c'], [1, '#3e1a14']]); ctx.fill();
  fldPoly(ctx, Pp([IR[0], PS[0], PS[3], IR[3]])); ctx.fillStyle = grad(ctx, 175, 0, 480, 0, [[0, '#c4583a'], [1, '#8a3624']]); ctx.fill();
  fldPoly(ctx, Pp([IR[1], IR[2], PS[2], PS[1]])); ctx.fillStyle = grad(ctx, 1745, 0, 1440, 0, [[0, '#5a2016'], [1, '#3a1610']]); ctx.fill();
  // lime crust on the inner walls: streaks running down to the powder line
  for (let k = 0; k < 40; k++) { const side = r() < 0.5, u = r(); const a0 = side ? lerpP(P(...IR[0]), P(...IR[3]), u) : lerpP(P(...IR[1]), P(...IR[2]), u), a1 = side ? lerpP(P(...PS[0]), P(...PS[3]), u) : lerpP(P(...PS[1]), P(...PS[2]), u);
    const v = 0.15 + r() * 0.4; ctx.fillStyle = `rgba(238,234,224,${0.1 + r() * 0.25})`; ctx.beginPath(); ctx.ellipse(lerp(a0.x, a1.x, 1 - v * 0.5), lerp(a0.y, a1.y, 1 - v * 0.5), 3 + r() * 6, 8 + r() * 22, 0, 0, 7); ctx.fill(); }
  for (let k = 0; k < 26; k++) { const u = r(); const p = lerpP(lerpP(P(...IR[0]), P(...IR[1]), u), lerpP(P(...PS[0]), P(...PS[1]), u), 0.55 + r() * 0.45); ctx.fillStyle = `rgba(238,234,224,${0.08 + r() * 0.18})`; ctx.beginPath(); ctx.ellipse(p.x, p.y, 10 + r() * 40, 2 + r() * 5, (r() - 0.5) * 0.2, 0, 7); ctx.fill(); }
  // the powder: a heaped surface (bright crest, cool falloff), fine grain, soft clumps lit from the far left, a trowel scrape, the far wall's shadow band
  ctx.save(); fldPoly(ctx, Pp(PS)); ctx.clip();
  { ctx.save(); ctx.translate(900, 650); ctx.scale(1, 0.42); const gg = ctx.createRadialGradient(-120, -160, 20, 0, 0, 760); gg.addColorStop(0, '#fffcf4'); gg.addColorStop(0.35, '#f3efe6'); gg.addColorStop(0.7, '#d4d4de'); gg.addColorStop(1, '#a9adc2'); ctx.fillStyle = gg; ctx.fillRect(-800, -700, 1600, 1400); ctx.restore();
    // powder banked up against the walls (brighter ridge) and a crater where something was scooped
    wl(ctx, 26, 'rgba(255,252,244,.5)'); fldPoly(ctx, Pp(PS)); ctx.stroke();
    ctx.fillStyle = 'rgba(120,124,150,.28)'; ctx.beginPath(); ctx.ellipse(1180, 640, 120, 44, -0.08, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(1170, 652, 100, 30, -0.08, 0, Math.PI); ctx.fill(); }
  for (let k = 0; k < 5200; k++) { const x = 280 + r() * 1340, y = 405 + r() * 505, s2 = 0.8 + r() * 1.8; ctx.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.75)' : `rgba(120,120,145,${0.12 + r() * 0.18})`; ctx.fillRect(x, y, s2, s2 * 0.7); }
  for (let k = 0; k < 90; k++) { const x = 300 + r() * 1300, y = 420 + r() * 480, rr = 3 + r() * 13 * (0.5 + (y - 400) / 500);
    ctx.fillStyle = 'rgba(110,110,140,.22)'; ctx.beginPath(); ctx.ellipse(x + rr * 0.35, y + rr * 0.3, rr, rr * 0.55, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(252,250,244,.9)'; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * 0.55, 0, 0, 7); ctx.fill(); }
  for (let k = 0; k < 0; k++) { const y0 = 640 + k * 22; ctx.strokeStyle = 'rgba(130,130,160,.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1000, y0); ctx.quadraticCurveTo(1180, y0 - 30, 1380, y0 - 10); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1000, y0 - 5); ctx.quadraticCurveTo(1180, y0 - 35, 1380, y0 - 15); ctx.stroke(); }
  ctx.fillStyle = grad(ctx, 0, 405, 0, 520, [[0, 'rgba(50,60,120,.45)'], [1, 'rgba(50,60,120,0)']]); ctx.fillRect(250, 400, 1400, 130);
  ctx.fillStyle = grad(ctx, 1600, 0, 1250, 0, [[0, 'rgba(50,60,120,.35)'], [1, 'rgba(50,60,120,0)']]); ctx.fillRect(1200, 400, 450, 520);
  ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(255,180,100,${0.55 * (1 - dk)})`; ctx.fillRect(250, 380, 1400, 560); ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  // contact occlusion where powder meets the walls; rim edges, chips, inner lip line, sunlit far edge
  wl(ctx, 10, 'rgba(60,40,50,.35)'); fldPoly(ctx, Pp(PS)); ctx.stroke();
  wl(ctx, 3, 'rgba(30,20,20,.6)'); fldPoly(ctx, Pp(IR)); ctx.stroke();
  for (let k = 0; k < 26; k++) { const u = r(), e = Math.floor(r() * 4), p = lerpP(P(...OR[e]), P(...OR[(e + 1) % 4]), u); ctx.fillStyle = 'rgba(120,60,40,.55)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 3 + r() * 10, 2 + r() * 3, 0, 0, 7); ctx.fill(); }
  wl(ctx, 4, 'rgba(255,232,190,.95)'); line2(ctx, 332, 249, 1588, 249);
  wl(ctx, 5, C.line); fldPoly(ctx, Pp(OR)); ctx.stroke(); line2(ctx, 160, 1120, 120, 975); line2(ctx, 1760, 1120, 1800, 975);
  // the sack standing at the right edge: paper cylinder with folds, torn top spilling powder, printed LIME and a marker hazard diamond
  ctx.save(); ctx.translate(1790, 700); ctx.rotate(0.05);
  const sk = c => { c.beginPath(); c.moveTo(-150, 420); c.quadraticCurveTo(-175, 100, -140, -250); c.lineTo(-90, -300); c.lineTo(-40, -262); c.lineTo(10, -320); c.lineTo(70, -270); c.lineTo(140, -310); c.lineTo(190, -255); c.quadraticCurveTo(215, 100, 200, 420); c.closePath(); };
  ctx.fillStyle = 'rgba(10,8,20,.45)'; ctx.beginPath(); ctx.ellipse(20, 300, 220, 40, 0, 0, 7); ctx.fill();
  sk(ctx); ctx.fillStyle = grad(ctx, -170, 0, 210, 0, [[0, '#f0cf98'], [0.25, '#d2ae78'], [0.7, '#a8834e'], [1, '#6e5232']]); ctx.fill();
  ctx.save(); sk(ctx); ctx.clip();
  ctx.strokeStyle = 'rgba(90,64,36,.45)'; ctx.lineWidth = 3; for (const [x0, x1] of [[-100, -60], [-20, 30], [90, 60], [150, 170]]) { ctx.beginPath(); ctx.moveTo(x0, -280); ctx.quadraticCurveTo((x0 + x1) / 2 + 30, 0, x1, 420); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,240,210,.18)'; ctx.beginPath(); ctx.moveTo(-60, -280); ctx.quadraticCurveTo(-30, 0, -50, 420); ctx.lineTo(-20, 420); ctx.quadraticCurveTo(0, 0, -30, -280); ctx.fill();
  for (let k = 0; k < 30; k++) { ctx.fillStyle = `rgba(245,242,232,${0.2 + r() * 0.4})`; ctx.beginPath(); ctx.ellipse(-150 + r() * 340, -260 + r() * 660, 4 + r() * 14, 2 + r() * 6, r() * 3, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(244,240,226,.85)'; ctx.fillRect(-170, -40, 400, 150);
  ctx.fillStyle = 'rgba(28,22,18,.9)'; ctx.font = 'bold 120px Helvetica'; ctx.fillText('LIM', -150, 80);
  ctx.strokeStyle = '#b8201a'; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(30, 160); ctx.lineTo(102, 232); ctx.lineTo(28, 302); ctx.lineTo(-40, 228); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(32, 190); ctx.lineTo(34, 248); ctx.stroke(); ctx.beginPath(); ctx.arc(34, 272, 7, 0, 7); ctx.fillStyle = '#b8201a'; ctx.fill();
  ctx.fillStyle = grad(ctx, 0, 250, 0, 420, [[0, 'rgba(20,14,30,0)'], [1, 'rgba(20,14,30,.5)']]); ctx.fillRect(-200, 250, 420, 180);
  ctx.restore(); sk(ctx); wl(ctx, 5, C.line); ctx.stroke();
  ctx.fillStyle = '#f6f3ea'; ctx.beginPath(); ctx.moveTo(-140, -250); ctx.lineTo(-90, -300); ctx.lineTo(-40, -262); ctx.lineTo(10, -320); ctx.lineTo(70, -270); ctx.lineTo(140, -310); ctx.lineTo(190, -255); ctx.quadraticCurveTo(30, -200, -140, -250); ctx.fill();
  wl(ctx, 3, 'rgba(255,226,170,.9)'); ctx.beginPath(); ctx.moveTo(-160, 400); ctx.quadraticCurveTo(-178, 100, -142, -246); ctx.stroke();
  ctx.restore();
  // warm sun wash from the far left, a few lit motes
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(200, 0, 50, 200, 0, 1400); gg.addColorStop(0, `rgba(255,200,130,${0.22 * (1 - dk)})`); gg.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
  const r2 = rng(5); for (let i = 0; i < 24; i++) { const x = r2() * W + Math.sin(t * 0.5 + i) * 30, y = (r2() * H - t * (10 + r2() * 15)) % H; ctx.fillStyle = `rgba(255,236,200,${0.1 + r2() * 0.2})`; ctx.beginPath(); ctx.arc(x, (y + H) % H, 1 + r2() * 2.5, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.restore();
  FIELD.hop = { x: 950 + sx, y: 650 + sy, rx: 560, ry: 220 };
  if (dk > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = fldRGB(fldMix([255, 255, 255], [120, 130, 170], dk)); ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
// ---------------------------------------------------------------- foreground
function fieldFG(ctx, t, o = {}) {
  fieldBuild();
  if (o.hopper) {   // the hopper's near lip, drawn over a hand that sinks into the powder
    const sx = CAM.sx || 0, sy = CAM.sy || 0; ctx.setTransform(1, 0, 0, 1, sx, sy);
    fldPoly(ctx, [P(120, 975), P(1800, 975), P(1745, 945), P(175, 945)]); ctx.fillStyle = grad(ctx, 0, 945, 0, 975, [[0, '#a4a7ae'], [1, '#7c7f88']]); ctx.fill();
    fldPoly(ctx, [P(120, 975), P(1800, 975), P(1760, 1120), P(160, 1120)]); ctx.fillStyle = grad(ctx, 0, 975, 0, 1100, [[0, '#9a3a26'], [1, '#5a2014']]); ctx.fill();
    wl(ctx, 2, 'rgba(255,232,190,.7)'); line2(ctx, 175, 946, 1745, 946); wl(ctx, 5, C.line); line2(ctx, 120, 975, 1800, 975); line2(ctx, 175, 945, 1745, 945);
    return;
  }
  const dk = fieldDusk(o);
  // out-of-focus tufts at the bottom edge (parallax 1.45, swaying)
  const r = rng(321);
  for (let i = 0; i < 9; i++) { const X = -12 + i * 3.1 + r() * 1.6, f = 1.45 + r() * 0.2; if (r() < 0.35) continue; camSet(ctx, f);
    const p = P(fldXl(X, f), fldY(f) + 60), sc = (0.7 + r() * 0.6) * f, sw = Math.sin(t * 1.4 + i) * 0.04;
    ctx.save(); ctx.translate(p.x, p.y); ctx.transform(1, 0, sw, 1, 0, 0); ctx.globalAlpha = 1 - dk * 0.3; ctx.drawImage(FIELD.tufts[i % 3], -180 * sc, -300 * sc, 360 * sc, 300 * sc); ctx.restore(); }
  // a few powder motes drifting close to the lens
  if ((o.dust ?? 1) > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r2 = rng(12);
    for (let i = 0; i < 8; i++) { const x = (r2() * W + t * 14) % W, y = 300 + r2() * 600 + Math.sin(t * 0.8 + i) * 20; const rr = 6 + r2() * 8, gg = ctx.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, `rgba(255,236,200,${0.06 + r2() * 0.06})`); gg.addColorStop(1, 'rgba(255,236,200,0)'); ctx.fillStyle = gg; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); } ctx.restore(); }
}
function fieldLight(o = {}) {
  const dk = fieldDusk(o);
  Object.assign(LIT, { on: true, lamp: { x: FLD_SUN.x, y: FLD_SUN.y - 40 }, rays: 0.5 * (1 - dk), key: fldMix([255, 176, 110], [150, 160, 200], dk), rim: fldMix([255, 222, 170], [180, 190, 220], dk),
    backL: fldMix([255, 170, 80], [120, 130, 190], dk), backR: fldMix([120, 170, 255], [90, 120, 200], dk), backK: 0.9 - dk * 0.4, falloff: 0.7 });
}
