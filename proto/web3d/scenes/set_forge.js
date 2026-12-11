// set_forge: Bram's forge, interior (film absorb_touch, set `forge`; helper session bx-sets).
// Test scene: t = 0, 1, 2 ... picks a camera and a light variant from TESTS (bottom of the file).
// The set itself is FORGE (options), buildForge(), forgeLights(), forgeLive(t): self-contained, ready to move into a shared set
// library once the renderer can include one (request: docs/requests/bx-sets.md).
//
// Plan in metres (Z up). Room x -4..4, y 0..6, walls 3.6 high, plank ceiling on beams.
//   left wall (x = -4): the hearth (brick base, fire pot, iron hood, flue), bellows behind it, coal heap, tongs rack
//   back wall (y = 6): window (x -2.4..-1.2), the sky-iron hammer on a bent nail above the anvil, chalk tally (x 0.9..2.7)
//   right wall (x = 4): the orange door (y 1.2..2.4), workbench with vise and oil lamp, tool rack, apron hook
//   floor: flagstones; anvil on a stump at (0.2, 4.3); water barrel (-1.3, 3.9); trapdoor to the cellar at (1.7, 1.8)
// Light variants (FORGE.light): fire (evening, the film default), day (fire + cool window shaft with dust), night_rain (low fire,
//   rain-blue door), embers (embers + oil lamp + blue broken door), moon (fire dead, moonlight slab, red volcano throb), dawn (grey shaft).
scene.background = hex('#050307'); scene.fog = new THREE.FogExp2(hex('#120a08'), 0.03);
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;   // absorb_touch: no head band (lead 2026-12-11); guarded until the core flag reaches this branch
K_FACE = [[[0, 'calm']], [0.6, 2.4, 4.4, 6.4], []];
HOME.K = [V3(1.25, 2.55, 0), -0.75];
const KSTAND = P({ twist: 0.05, lean: 0.03, hz: 0.83, hp: -0.02, LF: [0.06, 0.12], RF: [-0.04, -0.12], LH: [0.04, 0.24, 0.79], RH: [0.06, -0.24, 0.8],
  poleL: [-0.3, 0.5, -1], poleR: [-0.3, -0.5, -1], idle: 1 });
KEYS = { K: [[0, KSTAND], [30, KSTAND]] };

const FORGE = { light: 'fire', door: 0.0, broken: false, season: 'autumn', tally: 147, word: '', fireK: 1, trap: 'closed' };
const FX0 = -4, FX1 = 4, FY0 = 0, FY1 = 6, FHT = 3.6;
const ANV = V3(0.2, 4.3, 0), HEARTH = V3(-3.35, 3.5, 0), BARREL = V3(-1.35, 3.85, 0), TRAP = V3(1.7, 1.8, 0);
const WIN = { x0: -2.4, x1: -1.2, z0: 1.15, z1: 2.35 }, DOOR = { y0: 1.2, y1: 2.4, h: 2.2 }, NAIL = V3(0.2, FY1 - 0.04, 2.25);
const LIVE = { coals: null, flames: [], sparks: null, dust: [], lamp: null, hammer: null, rain: null, leaves: null, steam: [], lights: {}, shafts: {}, doorG: null };

// ---------------------------------------------------------------- texture painters (all invented, no real names)
function stoneTex(wm, hm, seed, o = {}) {
  const PX = o.px || 150, w = Math.round(wm * PX), h = Math.round(hm * PX);
  return texCanvas(w, h, (c) => {
    const r = rng(seed);
    c.fillStyle = '#4a3e34'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 60; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,14,10' : '120,100,80'},${r() * 0.18})`; c.fillRect(r() * w, r() * h, 2, 2); }
    let y = h;
    while (y > 0) { const ch = (0.2 + r() * 0.16) * PX; let x = -r() * 0.4 * PX;
      while (x < w) { const cw = (0.28 + r() * 0.5) * PX, gap = 4 + r() * 4, k = r();
        const base = k < 0.15 ? [138, 120, 100] : k < 0.4 ? [118, 102, 88] : k < 0.7 ? [104, 92, 82] : k < 0.88 ? [126, 112, 92] : [96, 80, 70];
        const v = 0.85 + r() * 0.3, col = base.map(q => Math.round(q * v));
        c.save(); c.beginPath(); const x0 = x + gap / 2, y0 = y - ch + gap / 2, x1 = x + cw - gap / 2, y1 = y - gap / 2, j = () => (r() - 0.5) * 6;
        c.moveTo(x0 + 3 + j(), y0 + j()); c.lineTo(x1 - 3 + j(), y0 + j()); c.quadraticCurveTo(x1 + j(), y0, x1 + j(), y0 + 4); c.lineTo(x1 + j(), y1 - 3 + j()); c.quadraticCurveTo(x1, y1, x1 - 4, y1 + j());
        c.lineTo(x0 + 4 + j(), y1 + j()); c.quadraticCurveTo(x0, y1, x0 + j(), y1 - 4); c.lineTo(x0 + j(), y0 + 4); c.closePath();
        c.fillStyle = `rgb(${col})`; c.fill(); c.clip();
        const gg = c.createLinearGradient(0, y0, 0, y1); gg.addColorStop(0, 'rgba(255,240,220,.16)'); gg.addColorStop(0.35, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(10,6,4,.32)'); c.fillStyle = gg; c.fillRect(x0 - 4, y0 - 4, cw + 8, ch + 8);
        for (let q = 0; q < cw * ch / 40; q++) { c.fillStyle = `rgba(${r() < 0.5 ? '30,22,16' : '200,180,150'},${r() * 0.16})`; c.fillRect(x0 + r() * cw, y0 + r() * ch, 1 + r() * 3, 1 + r() * 2); }
        if (r() < 0.3) { c.strokeStyle = 'rgba(20,12,8,.45)'; c.lineWidth = 1.2; c.beginPath(); let px = x0 + r() * cw, py = y0 + 2; c.moveTo(px, py); for (let s = 0; s < 5; s++) { px += (r() - 0.5) * 14; py += ch / 5; c.lineTo(px, py); } c.stroke(); }
        c.restore(); x += cw; }
      y -= ch; }
    // soot from the top, a soot plume (hearth), grime and damp at the foot, scorch and hand marks
    let gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, `rgba(8,5,4,${o.sootTop ?? 0.75})`); gg.addColorStop(0.45, 'rgba(8,5,4,.18)'); gg.addColorStop(0.85, 'rgba(8,5,4,.05)'); gg.addColorStop(1, 'rgba(14,10,8,.5)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    for (const [u, rad, a] of o.plumes || []) { const g2 = c.createRadialGradient(u * PX, 0, 0, u * PX, 0, rad * PX); g2.addColorStop(0, `rgba(6,4,3,${a})`); g2.addColorStop(1, 'rgba(6,4,3,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    for (let i = 0; i < 26; i++) { const x = r() * w, L = (0.3 + r() * 1.2) * PX; const g3 = c.createLinearGradient(0, h - L, 0, h); g3.addColorStop(0, 'rgba(20,14,10,0)'); g3.addColorStop(1, `rgba(20,14,10,${0.2 + r() * 0.3})`); c.fillStyle = g3; c.fillRect(x, h - L, 3 + r() * 14, L); }
    for (let i = 0; i < 14; i++) { const x = r() * w, y2 = (0.2 + r() * 0.6) * h, L = (0.2 + r() * 0.6) * PX; c.fillStyle = `rgba(12,8,6,${0.12 + r() * 0.15})`; c.fillRect(x, y2, 2 + r() * 4, L); }
    (o.extra || (() => {}))(c, w, h, PX, r);
  });
}
function plankTex(wm, hm, seed, o = {}) {
  const PX = o.px || 160, w = Math.round(wm * PX), h = Math.round(hm * PX), vert = o.vert ?? true, pw = (o.pw || 0.18) * PX;
  return texCanvas(w, h, (c) => {
    const r = rng(seed); c.fillStyle = o.base || '#6a4a30'; c.fillRect(0, 0, w, h);
    const L = vert ? w : h;
    for (let p = 0; p * pw < L; p++) { const v = 0.8 + r() * 0.35; c.save();
      if (vert) c.translate(p * pw, 0); else { c.translate(0, p * pw); }
      const pl = vert ? [pw, h] : [w, pw];
      c.fillStyle = `rgba(${o.tint || '120,80,50'},${0.25 * v})`; c.fillRect(0, 0, ...pl);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(${r() < 0.5 ? '30,18,10' : '160,120,80'},${0.1 + r() * 0.18})`; c.lineWidth = 0.6 + r() * 1.6; c.beginPath();
        if (vert) { const x = r() * pw; c.moveTo(x, 0); for (let y = 0; y < h; y += 30) c.lineTo(x + Math.sin(y * 0.01 + k) * 3, y); }
        else { const y = r() * pw; c.moveTo(0, y); for (let x = 0; x < w; x += 30) c.lineTo(x, y + Math.sin(x * 0.01 + k) * 3); } c.stroke(); }
      for (let k = 0; k < 2; k++) if (r() < 0.6) { const kx = vert ? r() * pw : r() * w, ky = vert ? r() * h : r() * pw; c.fillStyle = 'rgba(40,22,12,.7)'; c.beginPath(); c.ellipse(kx, ky, 4 + r() * 5, 6 + r() * 8, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,22,12,.35)'; c.lineWidth = 1; c.beginPath(); c.ellipse(kx, ky, 9 + r() * 4, 14 + r() * 6, 0, 0, 7); c.stroke(); }
      c.fillStyle = 'rgba(12,6,2,.85)'; if (vert) c.fillRect(0, 0, 3, h); else c.fillRect(0, 0, w, 3);
      c.fillStyle = 'rgba(255,220,170,.10)'; if (vert) c.fillRect(3, 0, 2, h); else c.fillRect(0, 3, w, 2);
      c.restore(); }
    (o.extra || (() => {}))(c, w, h, PX, r);
  });
}
function floorTex() {
  const wm = FX1 - FX0, hm = FY1 - FY0, PX = 150, w = wm * PX, h = hm * PX;
  return texCanvas(w, h, (c) => {
    const r = rng(77); c.fillStyle = '#2a241f'; c.fillRect(0, 0, w, h);
    let y = 0; while (y < h) { const rh = (0.45 + r() * 0.35) * PX; let x = -r() * PX * 0.5;
      while (x < w) { const rw = (0.5 + r() * 0.55) * PX, v = 0.75 + r() * 0.4, k = r(), base = k < 0.5 ? [92, 86, 80] : k < 0.8 ? [84, 76, 68] : [104, 94, 80];
        c.fillStyle = `rgb(${base.map(q => Math.round(q * v))})`; const j = () => (r() - 0.5) * 5; c.beginPath(); c.moveTo(x + 4 + j(), y + 4 + j()); c.lineTo(x + rw - 4 + j(), y + 4 + j()); c.lineTo(x + rw - 4 + j(), y + rh - 4 + j()); c.lineTo(x + 4 + j(), y + rh - 4 + j()); c.closePath(); c.fill();
        for (let q = 0; q < rw * rh / 50; q++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,16,12' : '170,160,140'},${r() * 0.14})`; c.fillRect(x + r() * rw, y + r() * rh, 1 + r() * 3, 1 + r() * 2); }
        // wear: polished centre, chipped corner, a crack
        const g2 = c.createRadialGradient(x + rw / 2, y + rh / 2, 0, x + rw / 2, y + rh / 2, rw * 0.6); g2.addColorStop(0, 'rgba(255,240,220,.07)'); g2.addColorStop(1, 'rgba(0,0,0,.12)'); c.fillStyle = g2; c.fillRect(x, y, rw, rh);
        if (r() < 0.35) { c.strokeStyle = 'rgba(14,10,8,.7)'; c.lineWidth = 1.5; c.beginPath(); let px = x + r() * rw, py = y + 4; c.moveTo(px, py); for (let s = 0; s < 6; s++) { px += (r() - 0.5) * 22; py += rh / 6; c.lineTo(px, py); } c.stroke(); }
        x += rw; }
      y += rh; }
    const at = (p) => [(p.x - FX0) * PX, (FY1 - p.y) * PX];
    // ash and coal dust spilling from the hearth, black hammer scale around the anvil, a wet ring under the barrel, worn path to the door
    { const [hx, hy] = at(HEARTH); for (let i = 0; i < 2600; i++) { const a = r() * 6.28, d = Math.pow(r(), 1.6) * 1.5 * PX; c.fillStyle = r() < 0.6 ? `rgba(14,10,8,${0.2 + r() * 0.4})` : `rgba(130,124,116,${0.1 + r() * 0.25})`; c.fillRect(hx + 0.4 * PX + Math.cos(a) * d, hy + Math.sin(a) * d * 1.4, 1 + r() * 4, 1 + r() * 3); } }
    { const [ax, ay] = at(ANV); const g3 = c.createRadialGradient(ax, ay, 0, ax, ay, 1.1 * PX); g3.addColorStop(0, 'rgba(8,6,6,.55)'); g3.addColorStop(1, 'rgba(8,6,6,0)'); c.fillStyle = g3; c.fillRect(ax - 2 * PX, ay - 2 * PX, 4 * PX, 4 * PX);
      for (let i = 0; i < 1600; i++) { const a = r() * 6.28, d = Math.pow(r(), 0.8) * 1.0 * PX; c.fillStyle = `rgba(${r() < 0.85 ? '10,8,8' : '120,110,104'},${0.4 + r() * 0.5})`; c.save(); c.translate(ax + Math.cos(a) * d, ay + Math.sin(a) * d); c.rotate(r() * 3); c.fillRect(-2, -1, 2 + r() * 5, 1 + r() * 3); c.restore(); } }
    { const [bx, by] = at(BARREL); c.strokeStyle = 'rgba(10,8,8,.45)'; c.lineWidth = 10; c.beginPath(); c.arc(bx, by, 0.36 * PX, 0, 7); c.stroke(); const g4 = c.createRadialGradient(bx, by, 0, bx, by, 0.9 * PX); g4.addColorStop(0, 'rgba(10,8,8,.35)'); g4.addColorStop(1, 'rgba(10,8,8,0)'); c.fillStyle = g4; c.fillRect(bx - PX, by - PX, 2 * PX, 2 * PX); }
    { const g5 = c.createLinearGradient(w, (FY1 - 1.8) * PX, ANV.x * PX - FX0 * PX, (FY1 - ANV.y) * PX); g5.addColorStop(0, 'rgba(255,240,220,.06)'); g5.addColorStop(1, 'rgba(255,240,220,0)'); c.fillStyle = g5; c.fillRect(0, 0, w, h); }
    const gE = c.createLinearGradient(0, 0, 0, h); gE.addColorStop(0, 'rgba(6,4,3,.5)'); gE.addColorStop(0.08, 'rgba(6,4,3,0)'); gE.addColorStop(0.92, 'rgba(6,4,3,0)'); gE.addColorStop(1, 'rgba(6,4,3,.5)'); c.fillStyle = gE; c.fillRect(0, 0, w, h);
    const gL = c.createLinearGradient(0, 0, w, 0); gL.addColorStop(0, 'rgba(6,4,3,.55)'); gL.addColorStop(0.06, 'rgba(6,4,3,0)'); gL.addColorStop(0.94, 'rgba(6,4,3,0)'); gL.addColorStop(1, 'rgba(6,4,3,.5)'); c.fillStyle = gL; c.fillRect(0, 0, w, h);
  });
}
function chalkTex(count, word) {
  return texCanvas(900, 520, (c, w, h) => {
    const r = rng(9); c.clearRect(0, 0, w, h);
    // a soot-darkened board area where Bram writes
    const g2 = c.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.6); g2.addColorStop(0, 'rgba(14,10,8,.55)'); g2.addColorStop(1, 'rgba(14,10,8,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(236,232,222,.86)'; c.lineCap = 'round';
    let n = 0; const cols = 15, gw = 54, gh = 62;
    for (let gi = 0; n < count; gi++) { const gx = 40 + (gi % cols) * gw, gy = 30 + Math.floor(gi / cols) * (gh + 8);
      for (let k = 0; k < 4 && n < count; k++, n++) { c.lineWidth = 3 + r() * 1.5; c.beginPath(); const x = gx + k * 9 + (r() - 0.5) * 3; c.moveTo(x, gy + (r() - 0.5) * 4); c.lineTo(x + (r() - 0.5) * 5, gy + gh - 10 + (r() - 0.5) * 6); c.stroke(); }
      if (n < count) { c.lineWidth = 3.4; c.beginPath(); c.moveTo(gx - 6, gy + gh - 16); c.lineTo(gx + 40, gy + 8); c.stroke(); n++; } }
    // dust of rubbed-out chalk
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(230,226,216,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); }
    if (word) { c.save(); c.translate(w * 0.5, h - 70); c.rotate(-0.03); c.font = 'bold 96px "Comic Sans MS", "Chalkboard", cursive'; c.textAlign = 'center'; c.fillStyle = 'rgba(240,236,226,.92)'; c.fillText(word, 0, 0);
      c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.6})`; c.fillRect((r() - 0.5) * 520, -90 + r() * 100, 1 + r() * 3, 1 + r() * 2); } c.restore(); }
  });
}
function windowView(season) {
  return texCanvas(512, 512, (c, w, h) => {
    const r = rng(41), night = season === 'night' || season === 'red', dawn = season === 'dawn';
    let gg = c.createLinearGradient(0, 0, 0, h);
    if (season === 'red') { gg.addColorStop(0, '#1a0608'); gg.addColorStop(0.6, '#7a1a10'); gg.addColorStop(1, '#ff6a2a'); }
    else if (night) { gg.addColorStop(0, '#060a1a'); gg.addColorStop(1, '#1a2448'); }
    else if (dawn) { gg.addColorStop(0, '#5a6a7e'); gg.addColorStop(1, '#b8bcc0'); }
    else if (season === 'snow') { gg.addColorStop(0, '#8a96a8'); gg.addColorStop(1, '#d8dce4'); }
    else { gg.addColorStop(0, '#7aa8d8'); gg.addColorStop(1, '#e8e0c8'); }
    c.fillStyle = gg; c.fillRect(0, 0, w, h);
    // the house across the lane: wall, roof edge, a lit window at night
    const wallC = night ? '#141826' : dawn ? '#6a6e74' : season === 'snow' ? '#8a8a90' : '#a89880';
    c.fillStyle = wallC; c.fillRect(0, h * 0.42, w, h); c.fillStyle = night ? '#0a0c14' : '#4a3a30'; c.beginPath(); c.moveTo(-20, h * 0.44); c.lineTo(w * 0.5, h * 0.3); c.lineTo(w + 20, h * 0.44); c.fill();
    if (season === 'snow') { c.fillStyle = '#f4f6fa'; c.beginPath(); c.moveTo(-20, h * 0.42); c.lineTo(w * 0.5, h * 0.28); c.lineTo(w + 20, h * 0.42); c.lineTo(w + 20, h * 0.44); c.lineTo(w * 0.5, h * 0.31); c.lineTo(-20, h * 0.45); c.fill(); }
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.12})`; c.fillRect(r() * w, h * 0.45 + r() * h * 0.55, 4 + r() * 20, 2 + r() * 8); }
    c.fillStyle = night ? (season === 'red' ? '#ff9a4a' : '#ffc878') : '#3a3a48'; c.fillRect(w * 0.62, h * 0.55, w * 0.18, h * 0.22); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(w * 0.705, h * 0.55, 5, h * 0.22);
    // a branch of the tree in the lane, by season
    const leaf = { autumn: ['#e8a030', '#c85a20', '#f0c040'], spring: ['#ffd0e0', '#f4a8c8', '#ffffff'], summer: ['#3a8a3a', '#5aa848', '#2a6a2a'], snow: null, night: null, red: null, dawn: null }[season];
    c.strokeStyle = night ? '#05060a' : '#2a1e16'; c.lineCap = 'round';
    const br = (x, y, a, L, wd, d) => { if (d > 5 || L < 6) return; const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
      if (leaf && d > 1) for (let k = 0; k < 6; k++) { c.fillStyle = leaf[Math.floor(r() * 3)]; c.beginPath(); c.ellipse(x2 + (r() - 0.5) * 30, y2 + (r() - 0.5) * 30, 5 + r() * 5, 3 + r() * 3, r() * 3, 0, 7); c.fill(); }
      if (season === 'snow' && d > 0) { c.fillStyle = '#f4f6fa'; c.fillRect(Math.min(x, x2), Math.min(y, y2) - 3, Math.abs(x2 - x), 4); }
      br(x2, y2, a - 0.4 - r() * 0.3, L * 0.72, wd * 0.7, d + 1); br(x2, y2, a + 0.3 + r() * 0.3, L * 0.68, wd * 0.7, d + 1); };
    br(-10, h * 0.2, 0.25, 140, 16, 0);
    if (season === 'snow') for (let i = 0; i < 260; i++) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 2.5, 0, 7); c.fill(); }
  });
}

// ---------------------------------------------------------------- geometry helpers for the set
// a wall face with rectangular holes: local u along the wall, v up; uv in [0,1] over the whole wall
function wallFace(origin, normal, wm, hm, holes, mat) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(wm, 0); s.lineTo(wm, hm); s.lineTo(0, hm); s.closePath();
  for (const [u0, v0, u1, v1] of holes) { const hp = new THREE.Path(); hp.moveTo(u0, v0); hp.lineTo(u0, v1); hp.lineTo(u1, v1); hp.lineTo(u1, v0); hp.closePath(); s.holes.push(hp); }
  const g2 = new THREE.ShapeGeometry(s); const uv = g2.attributes.uv, p = g2.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / wm, p.getY(i) / hm);
  const m = new THREE.Mesh(g2, mat), uDir = V3(0, 0, 1).cross(normal).normalize();
  m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(uDir, V3(0, 0, 1), normal)); m.position.copy(origin);
  m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
}
const dark = (c1, c2, o = {}) => toon(c1, c2, Object.assign({ rim: '#ffb070', rimAmt: 0.5 }, o));
function rod(a, b, r0, mat, ol = 0.004) { const m = M(geo(...capsuleGeo(a.distanceTo(b), r0, r0, 10, 3)), mat, ol); segPlace(m, a, b); return m; }

// ---------------------------------------------------------------- the set
function buildForge() {
  const r = rng(5);
  // walls (thick boxes behind the painted faces so light leaks nowhere), floor, ceiling, beams
  const wallM = (tex) => { const m = toon('#a08a78', '#1c120c', { map: tex, rimAmt: 0, mid: '#4e382a', step: 0.42 }); m.shadowSide = THREE.DoubleSide; return m; };
  const backT = stoneTex(8, FHT, 11, { plumes: [[0.4, 1.6, 0.55]], extra: (c, w, h, PX) => { // pale ghost of a tool once hung, nail holes
    c.strokeStyle = 'rgba(160,150,130,.18)'; c.lineWidth = 6; c.strokeRect(5.6 * PX, h - 2.9 * PX, 0.5 * PX, 0.3 * PX); } });
  wallFace(V3(FX0, FY1, 0), V3(0, -1, 0), 8, FHT, [[WIN.x0 - FX0, WIN.z0, WIN.x1 - FX0, WIN.z1]], wallM(backT));
  const leftT = stoneTex(6, FHT, 12, { plumes: [[HEARTH.y, 2.2, 0.9]], sootTop: 0.85 });
  wallFace(V3(FX0, FY0, 0), V3(1, 0, 0), 6, FHT, [], wallM(leftT));
  const rightT = stoneTex(6, FHT, 13, { sootTop: 0.6 });
  wallFace(V3(FX1, FY1, 0), V3(-1, 0, 0), 6, FHT, [[FY1 - DOOR.y1, 0, FY1 - DOOR.y0, DOOR.h]], wallM(rightT));
  const frontT = stoneTex(8, FHT, 14, { sootTop: 0.6 });
  LIVE.front = wallFace(V3(FX1, FY0, 0), V3(0, 1, 0), 8, FHT, [[0.9, 1.2, 1.9, 2.3]], wallM(frontT));
  const thick = toon('#3a2a20', '#140c08', { rimAmt: 0 });
  for (const [sx, sy, sz, p] of [[8.6, 0.5, FHT, [0, FY1 + 0.25, FHT / 2]], [0.5, 6.6, FHT, [FX0 - 0.25, 3, FHT / 2]], [8.6, 0.5, FHT, [0, FY0 - 0.25, FHT / 2]]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), thick); b.position.set(...p); b.castShadow = true; scene.add(b); b.visible = false; b.material.colorWrite = false; }
  // window reveal + frame + mullions (cast the shaft's cross), door reveal
  const woodD = dark('#5a3c26', '#20120a', { mid: '#3e2818' });
  { const t = 0.45, cx = (WIN.x0 + WIN.x1) / 2, cz = (WIN.z0 + WIN.z1) / 2, ww = WIN.x1 - WIN.x0, wh = WIN.z1 - WIN.z0, sill = toon('#8a7a68', '#2e241c', { rim: '#ffd0a0', rimAmt: 0.5 });
    box(ww + 0.12, t + 0.1, 0.07, sill, [cx, FY1 + t / 2 - 0.08, WIN.z0 - 0.02], 0.006);
    box(ww, t, 0.05, sill, [cx, FY1 + t / 2, WIN.z1 + 0.025], 0.004);
    for (const s of [-1, 1]) box(0.05, t, wh, sill, [cx + s * (ww / 2 + 0.025), FY1 + t / 2, cz], 0.004);
    const fy = FY1 + 0.12;
    for (const s of [-1, 1]) box(0.06, 0.07, wh, woodD, [cx + s * (ww / 2 - 0.03), fy, cz], 0.005);
    box(ww, 0.07, 0.06, woodD, [cx, fy, WIN.z1 - 0.03], 0.005); box(ww, 0.07, 0.06, woodD, [cx, fy, WIN.z0 + 0.03], 0.005);
    box(0.04, 0.05, wh, woodD, [cx, fy, cz], 0.004); box(ww, 0.05, 0.04, woodD, [cx, fy, cz], 0.004);
    // dirty glass panes: one cracked, one missing
    const glT = texCanvas(256, 256, (c, w, h) => { const rr = rng(3); c.fillStyle = 'rgba(200,190,170,.10)'; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(60,50,40,${rr() * 0.18})`; c.beginPath(); c.arc(rr() * w, rr() * h, 1 + rr() * 6, 0, 7); c.fill(); }
      const g2 = c.createLinearGradient(0, h, 0, 0); g2.addColorStop(0, 'rgba(40,30,20,.45)'); g2.addColorStop(0.3, 'rgba(40,30,20,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(w * 0.62, h * 0.1); c.lineTo(w * 0.7, h * 0.3); c.lineTo(w * 0.66, h * 0.45); c.moveTo(w * 0.7, h * 0.3); c.lineTo(w * 0.86, h * 0.34); c.stroke(); });
    const glM = new THREE.MeshBasicMaterial({ map: glT, transparent: true, depthWrite: false });
    for (const [dx, dz] of [[-1, 1], [1, 1], [-1, -1]]) plane(ww / 2 - 0.04, wh / 2 - 0.04, glM, V3(cx + dx * ww / 4, fy + 0.01, cz + dz * wh / 4), V3(0, -1, 0));
    LIVE.view = new THREE.MeshBasicMaterial({ map: windowView(FORGE.season), fog: false });
    const vp = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), LIVE.view); vp.position.set(cx, FY1 + 1.4, cz + 0.2); vp.up.set(0, 0, 1); vp.lookAt(vp.position.clone().add(V3(0, -1, 0))); scene.add(vp);
    LIVE.views = {}; }
  { const t = 0.45, cy = (DOOR.y0 + DOOR.y1) / 2, dw = DOOR.y1 - DOOR.y0, st = toon('#7a6a58', '#261c14', { rim: '#ffd0a0', rimAmt: 0.5 });
    box(t, 0.12, DOOR.h + 0.06, woodD, [FX1 + 0.02, DOOR.y0 - 0.06, DOOR.h / 2], 0.006); box(t, 0.12, DOOR.h + 0.06, woodD, [FX1 + 0.02, DOOR.y1 + 0.06, DOOR.h / 2], 0.006);
    box(t, dw + 0.24, 0.16, woodD, [FX1 + 0.02, cy, DOOR.h + 0.06], 0.006);
    box(t + 0.2, dw + 0.1, 0.06, st, [FX1 + 0.05, cy, 0.03], 0.004);
    // the street outside the door: a backdrop with a wet lane, the house opposite, a lamp
    const outT = texCanvas(512, 512, (c, w, h) => { const rr = rng(8); let gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#0c1430'); gg.addColorStop(0.55, '#203060'); gg.addColorStop(0.56, '#141a30'); gg.addColorStop(1, '#2a3460'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
      c.fillStyle = '#0a0e1e'; c.fillRect(0, h * 0.1, w * 0.7, h * 0.46); c.fillStyle = '#ffb860'; c.fillRect(w * 0.2, h * 0.28, w * 0.1, w * 0.12); c.fillStyle = '#ffd890'; c.fillRect(w * 0.45, h * 0.3, w * 0.08, w * 0.1);
      const g3 = c.createRadialGradient(w * 0.82, h * 0.25, 0, w * 0.82, h * 0.25, w * 0.2); g3.addColorStop(0, 'rgba(200,220,255,.9)'); g3.addColorStop(1, 'rgba(200,220,255,0)'); c.fillStyle = g3; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(160,190,255,${rr() * 0.25})`; c.fillRect(rr() * w, h * 0.58 + rr() * h * 0.4, 20 + rr() * 80, 2); } });
    LIVE.outM = new THREE.MeshBasicMaterial({ map: outT, fog: false });
    const op = new THREE.Mesh(new THREE.PlaneGeometry(5, 4), LIVE.outM); op.position.set(FX1 + 3, cy, 1.6); op.up.set(0, 0, 1); op.lookAt(op.position.clone().add(V3(-1, 0, 0))); scene.add(op);
    const lane = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), toon('#2a3040', '#0c0e18', { rimAmt: 0 })); lane.position.set(FX1 + 1.5, cy, 0.0); lane.receiveShadow = true; scene.add(lane); }
  // the door leaf: orange-painted planks, Z brace, strap hinges, ring handle (group hinged at y0)
  { const dw = DOOR.y1 - DOOR.y0, G2 = new THREE.Group(); G2.position.set(FX1 - 0.03, DOOR.y0 + 0.02, 0); scene.add(G2); LIVE.doorG = G2;
    const dT = plankTex(dw, DOOR.h, 21, { base: '#c4581c', tint: '230,110,40', pw: 0.2, extra: (c, w, h, PX, rr) => { for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(90,56,30,${0.4 + rr() * 0.5})`; c.beginPath(); c.ellipse(rr() * w, (rr() < 0.5 ? rr() * 0.15 : 0.85 + rr() * 0.15) * h, 2 + rr() * 14, 1 + rr() * 5, rr() * 3, 0, 7); c.fill(); }
      const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(10,6,4,.35)'); g2.addColorStop(0.2, 'rgba(10,6,4,0)'); g2.addColorStop(0.9, 'rgba(10,6,4,0)'); g2.addColorStop(1, 'rgba(30,16,8,.45)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.05, dw - 0.04, DOOR.h - 0.04), [toon('#8a4a20', '#3a1a08'), toon('#8a4a20', '#3a1a08'), toon('#ffffff', '#5a2a10', { map: dT, rimAmt: 0, mid: '#a85a28' }), toon('#ffffff', '#5a2a10', { map: dT, rimAmt: 0 }), toon('#8a4a20', '#3a1a08'), toon('#8a4a20', '#3a1a08')]);
    leaf.material[2].map = dT; leaf.position.set(0, dw / 2, DOOR.h / 2); leaf.castShadow = true; leaf.receiveShadow = true; leaf.add(new THREE.Mesh(leaf.geometry, inkMat(0.008))); G2.add(leaf);
    const brace = dark('#a84a18', '#3a1406'), iron = dark('#2a2624', '#0a0908', { rim: '#ff9a50', rimAmt: 0.7 });
    for (const z of [0.35, DOOR.h - 0.4]) { const b = M(new THREE.BoxGeometry(0.03, dw - 0.12, 0.1), brace, 0.004); scene.remove(b); b.position.set(-0.04, dw / 2, z); G2.add(b);
      const hs = M(new THREE.BoxGeometry(0.012, 0.6, 0.045), iron, 0.003); scene.remove(hs); hs.position.set(-0.06, 0.32, z); G2.add(hs); }
    { const L = Math.hypot(dw - 0.2, DOOR.h - 0.85), b = M(new THREE.BoxGeometry(0.03, L, 0.1), brace, 0.004); scene.remove(b); b.position.set(-0.04, dw / 2, DOOR.h / 2); b.rotation.x = Math.atan2(DOOR.h - 0.85, dw - 0.2); G2.add(b); }
    const ringG = new THREE.TorusGeometry(0.055, 0.01, 6, 18); const ring = M(ringG, iron, 0.003); scene.remove(ring); ring.position.set(-0.07, dw - 0.16, 1.02); ring.rotation.y = Math.PI / 2; G2.add(ring); }
  // floor and ceiling
  { const ft = floorTex(); const fm = toon('#9a8a7c', '#1a120c', { map: ft, rimAmt: 0, mid: '#4a3a2e', step: 0.42 });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(FX1 - FX0, FY1 - FY0), fm); f.position.set(0, 3, 0); f.receiveShadow = true; scene.add(f);
    const ct = plankTex(8, 6, 31, { base: '#2a1c12', tint: '60,40,26', pw: 0.22, vert: false });
    const cm = toon('#ffffff', '#0a0604', { map: ct, rimAmt: 0 }); cm.side = THREE.BackSide; const ce = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), cm); ce.position.set(0, 3, FHT); scene.add(ce); LIVE.ceil = ce;
    const beamM = dark('#3a2618', '#0e0804', { mid: '#24160c', rimAmt: 0.6 });
    for (const y of [0.9, 2.6, 4.3]) box(8, 0.22, 0.26, beamM, [0, y, FHT - 0.13], 0.008);
    box(0.2, 6, 0.2, beamM, [-1.0, 3, FHT - 0.36], 0.006);
    // cobwebs in two corners
    const webT = texCanvas(128, 128, (c, w, h) => { c.strokeStyle = 'rgba(230,230,230,.5)'; c.lineWidth = 0.8; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * 0.19) * w, Math.sin(i * 0.19) * h); c.stroke(); } for (let k = 1; k < 7; k++) { c.beginPath(); for (let i = 0; i < 9; i++) { const rr = k * 18 + (i % 2) * 4; c.lineTo(Math.cos(i * 0.19) * rr, Math.sin(i * 0.19) * rr); } c.stroke(); } });
    const webM = new THREE.MeshBasicMaterial({ map: webT, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: hex('#ffb880') });
    for (const [x, y, rz] of [[FX0 + 0.01, FY1 - 0.01, 0], [FX1 - 0.01, FY1 - 0.01, Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), webM); m.position.set(x + (x < 0 ? 0.35 : -0.35) * 0.7, y - 0.25, FHT - 0.35); m.rotation.set(Math.PI / 2 + 0.6, 0, rz); scene.add(m); } }

  // ---- the hearth: brick base, fire pot with coals, iron hood, flue up through the ceiling
  { const hx = HEARTH.x, hy = HEARTH.y, bw = 1.2, bd = 1.7, bh = 0.78;
    const brT = texCanvas(512, 256, (c, w, h) => { const rr = rng(4); c.fillStyle = '#2a1a14'; c.fillRect(0, 0, w, h); const bh2 = 22, bw2 = 64;
      for (let row = 0; row * bh2 < h; row++) for (let x = -(row % 2) * bw2 / 2; x < w; x += bw2) { const v = 0.7 + rr() * 0.4; c.fillStyle = `rgb(${Math.round(120 * v)},${Math.round(56 * v)},${Math.round(40 * v)})`; c.fillRect(x + 2, row * bh2 + 2, bw2 - 4, bh2 - 4); c.fillStyle = `rgba(0,0,0,${rr() * 0.3})`; c.fillRect(x + 2, row * bh2 + bh2 - 7, bw2 - 4, 5); }
      const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(8,4,2,.75)'); g2.addColorStop(0.5, 'rgba(8,4,2,.1)'); g2.addColorStop(1, 'rgba(8,4,2,.35)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    brT.wrapS = brT.wrapT = THREE.RepeatWrapping; brT.repeat.set(1.4, 1);
    const brM = toon('#ffffff', '#241410', { map: brT, rimAmt: 0.3, rim: '#ffb070', mid: '#6a3a28' });
    const base = box(bw, bd, bh, brM, [hx, hy, bh / 2], 0.01);
    // cast-iron fire pot rim + the coal bed (instanced lumps, recoloured every frame for the flicker)
    const potM = dark('#2a2420', '#0a0806', { rim: '#ff8a3a', rimAmt: 1 });
    const pot = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 8, 28), potM); pot.position.set(hx + 0.05, hy, bh + 0.02); scene.add(pot); pot.add(new THREE.Mesh(pot.geometry, inkMat(0.006)));
    const N = 260, lump = new THREE.IcosahedronGeometry(0.055, 0), cm = new THREE.MeshBasicMaterial({ color: 0xffffff }), coals = new THREE.InstancedMesh(lump, cm, N);
    const dm = new THREE.Object3D(), info = [];
    for (let i = 0; i < N; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.62, x = hx + 0.05 + Math.cos(a) * d * 0.7, y = hy + Math.sin(a) * d * 1.15, inner = 1 - d / 0.62;
      dm.position.set(x, y, bh + 0.03 + inner * 0.12 + r() * 0.04); dm.rotation.set(r() * 3, r() * 3, r() * 3); const s = 0.6 + r() * 0.9; dm.scale.set(s, s * (0.7 + r() * 0.5), s * 0.8); dm.updateMatrix(); coals.setMatrixAt(i, dm.matrix);
      info.push([inner, r() * 6.28, 0.6 + r() * 1.8]); coals.setColorAt(i, hex('#000000')); }
    scene.add(coals); LIVE.coals = { mesh: coals, info };
    // the hood: a truncated iron pyramid, riveted, soot-black; the flue box up into the ceiling
    const hoodM = dark('#2c2622', '#0a0807', { rim: '#ff9a50', rimAmt: 0.9, mid: '#1a1614' });
    { const z0 = 1.75, z1 = 2.45, a0 = [bw * 0.62, bd * 0.6], a1 = [0.28, 0.36], vs = [], fs = [];
      for (const [z, [ax, ay]] of [[z0, a0], [z1, a1]]) for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) vs.push(V3(hx - 0.15 + sx * ax, hy + sy * ay, z));
      fs.push([0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]); const hg = geo(vs, fs); const hood = M(hg, hoodM, 0.012); hood.material.side = THREE.DoubleSide;
      box(0.62, 0.78, FHT - z1, hoodM, [hx - 0.15, hy, (FHT + z1) / 2], 0.01);
      box(bw * 1.3, bd * 1.24, 0.06, hoodM, [hx - 0.15, hy, z0 - 0.02], 0.006);
      const riv = flatM('#6a5a4a'); for (let k = 0; k < 14; k++) { const u = k / 13, m = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 4), riv); m.position.set(hx - 0.15 + bw * 0.62 + 0.01, hy - bd * 0.6 + u * bd * 1.2, z0 + 0.06); scene.add(m); } }
    // tuyere pipe from the bellows into the pot, the bellows (leather wedge between boards) on a frame, the lever pole and chain
    const leather = dark('#5a3424', '#1e0e08', { mid: '#3e2216', rimAmt: 0.7 });
    rod(V3(hx - 0.2, hy + 0.85, 0.62), V3(hx + 0.02, hy + 0.35, 0.72), 0.045, hoodM, 0.005);
    { const bx = hx - 0.05, by = hy + 1.45, bz = 0.85, G2 = new THREE.Group(); G2.position.set(bx, by, bz); scene.add(G2); LIVE.bellows = G2;
      const sh = new THREE.Shape(); sh.moveTo(-0.05, 0); sh.lineTo(0.95, -0.28); sh.quadraticCurveTo(1.12, 0, 0.95, 0.28); sh.lineTo(-0.05, 0); const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false });
      const brd = dark('#5e3e26', '#1c0e06', { mid: '#40281a' });
      const top = M(eg, brd, 0.006); scene.remove(top); top.rotation.x = 0; top.position.z = 0.16; G2.add(top);
      const bot = M(eg, brd, 0.006); scene.remove(bot); G2.add(bot);
      const bag = M(geo(...ellipGeo(0.48, 0.25, 0.09, 24, 10)), leather, 0.008); scene.remove(bag); bag.position.set(0.48, 0, 0.11); G2.add(bag);
      G2.rotation.z = -Math.PI / 2 - 0.15;
      for (const [x, y] of [[bx - 0.1, by - 0.2], [bx + 0.2, by - 0.25], [bx - 0.1, by + 0.85], [bx + 0.2, by + 0.85]]) rod(V3(x, y, 0), V3(x, y, bz), 0.03, brd, 0.004);
      rod(V3(bx + 0.05, by + 0.9, 1.9), V3(bx + 0.45, by - 0.4, 1.65), 0.025, brd, 0.004);
      rod(V3(bx + 0.4, by - 0.3, 1.66), V3(bx + 0.06, by + 0.5, bz + 0.2), 0.008, hoodM, 0.002); }
    // coal heap on the floor, a shovel and a poker leaning on the base, a slack tub, tongs rack on the wall
    const coalM = dark('#1a1716', '#050505', { rim: '#ff9a50', rimAmt: 0.9 });
    for (let k = 0; k < 90; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.5, m = M(new THREE.IcosahedronGeometry(0.04 + r() * 0.05, 0), coalM, 0.003); m.position.set(hx + 0.75 + Math.cos(a) * d * 0.7, hy - 1.15 + Math.sin(a) * d, 0.04 + (0.5 - d) * 0.35 * r()); m.rotation.set(r() * 3, r() * 3, r() * 3); }
    const steel = dark('#4a4440', '#141210', { rim: '#ffc080', rimAmt: 1 });
    rod(V3(hx + 0.62, hy - 0.62, 0.02), V3(hx + 0.64, hy - 0.45, 0.95), 0.014, steel); box(0.2, 0.03, 0.26, steel, [hx + 0.62, hy - 0.64, 0.1], 0.004);
    rod(V3(hx + 0.62, hy + 0.55, 0.02), V3(hx + 0.6, hy + 0.3, 1.05), 0.01, steel);
    const rackY = hy - 1.25; box(0.06, 1.0, 0.06, woodD, [FX0 + 0.05, rackY, 1.55], 0.004);
    for (let k = 0; k < 6; k++) { const y = rackY - 0.42 + k * 0.17, L = 0.7 + r() * 0.3; rod(V3(FX0 + 0.1, y, 1.6), V3(FX0 + 0.14, y + (r() - 0.5) * 0.04, 1.6 - L), 0.011, steel, 0.003); rod(V3(FX0 + 0.1, y + 0.03, 1.6), V3(FX0 + 0.12, y + 0.05, 1.6 - L * 0.9), 0.009, steel, 0.003); }
    // flames: additive billboards above the coals
    const flT = texCanvas(64, 128, (c, w, h) => { const g2 = c.createRadialGradient(w / 2, h * 0.75, 2, w / 2, h * 0.6, h * 0.6); g2.addColorStop(0, 'rgba(255,240,180,1)'); g2.addColorStop(0.3, 'rgba(255,160,50,.8)'); g2.addColorStop(0.7, 'rgba(220,60,10,.3)'); g2.addColorStop(1, 'rgba(120,20,0,0)'); c.fillStyle = g2; c.beginPath(); c.moveTo(w / 2, 0); c.quadraticCurveTo(w, h * 0.6, w / 2, h); c.quadraticCurveTo(0, h * 0.6, w / 2, 0); c.fill(); });
    for (let k = 0; k < 9; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); scene.add(sp); LIVE.flames.push([sp, r(), r(), hx + 0.05 + (r() - 0.5) * 0.45, hy + (r() - 0.5) * 0.7, bh + 0.15]); }
    LIVE.fireTop = V3(hx + 0.05, hy, bh + 0.12); }

  // ---- the anvil on its stump; a glowing bar optional (FORGE.bar)
  { const ax = ANV.x, ay = ANV.y, stump = dark('#6a4a30', '#22140a', { mid: '#4a3220' }), stT = plankTex(1.6, 0.55, 51, { base: '#5a3c26', pw: 0.06 });
    const sg = new THREE.CylinderGeometry(0.3, 0.34, 0.52, 20); sg.rotateX(Math.PI / 2); const st = M(sg, toon('#ffffff', '#1e1208', { map: stT, rimAmt: 0.4, rim: '#ffb070' }), 0.01); st.position.set(ax, ay, 0.26);
    const ringT = M(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 20).rotateX(Math.PI / 2), dark('#8a6a48', '#3a2414'), 0.004); ringT.position.set(ax, ay, 0.525);
    const anvM = toon('#3a3634', '#0c0b0b', { rim: '#ffb060', rimAmt: 1, mid: '#22201e', step: 0.34 });
    const prof = new THREE.Shape(); // side profile (x along the anvil, y = height above the stump)
    prof.moveTo(-0.2, 0); prof.lineTo(0.22, 0); prof.lineTo(0.2, 0.05); prof.quadraticCurveTo(0.12, 0.08, 0.11, 0.17); prof.lineTo(0.3, 0.2); prof.lineTo(0.31, 0.29); prof.lineTo(-0.24, 0.29);
    prof.quadraticCurveTo(-0.42, 0.28, -0.58, 0.25); prof.quadraticCurveTo(-0.42, 0.17, -0.26, 0.17); prof.lineTo(-0.12, 0.17); prof.quadraticCurveTo(-0.13, 0.08, -0.2, 0.05); prof.closePath();
    const ag = new THREE.ExtrudeGeometry(prof, { depth: 0.13, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 8 }); ag.translate(0, 0, -0.065); ag.rotateX(Math.PI / 2);
    const anv = M(ag, anvM, 0.012); anv.position.set(ax, ay, 0.535); anv.rotation.z = 0.12;
    const feet = M(new THREE.BoxGeometry(0.46, 0.26, 0.05).translate(0, 0, 0.025), anvM, 0.008); feet.position.set(ax, ay, 0.535); feet.rotation.z = 0.12;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.12), toon('#8a8682', '#2a2826', { rim: '#ffe0b0', rimAmt: 1 })); face.position.set(ax + 0.03, ay, 0.535 + 0.302); face.rotation.z = 0.12; scene.add(face);
    // tools on the anvil heel: a cross-pein hammer, tongs on the stump edge
    const hd = M(new THREE.BoxGeometry(0.12, 0.045, 0.045), anvM, 0.004); hd.position.set(ax + 0.22, ay - 0.04, 0.86); hd.rotation.z = 0.12 + 0.9;
    rod(V3(ax + 0.24, ay - 0.04, 0.86), V3(ax + 0.42, ay - 0.3, 0.86), 0.013, dark('#7a5a3a', '#2a1a0c'), 0.003);
    rod(V3(ax - 0.28, ay - 0.2, 0.5), V3(ax - 0.5, ay - 0.42, 0.04), 0.01, dark('#4a4440', '#141210', { rim: '#ffc080' }), 0.003);
    rod(V3(ax - 0.26, ay - 0.17, 0.5), V3(ax - 0.44, ay - 0.47, 0.04), 0.01, dark('#4a4440', '#141210', { rim: '#ffc080' }), 0.003);
    // the bar being worked: glowing at the tip
    const barT = texCanvas(256, 8, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#2a2422'); g2.addColorStop(0.5, '#3a2a22'); g2.addColorStop(0.7, '#c83a10'); g2.addColorStop(0.85, '#ff9a30'); g2.addColorStop(1, '#fff0a0'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.035, 0.035), new THREE.MeshBasicMaterial({ map: barT })); bar.position.set(ax - 0.05, ay - 0.04, 0.855); bar.rotation.z = 0.12 + Math.PI; scene.add(bar); LIVE.bar = bar; }

  // ---- the sky-iron hammer on a bent rusty nail above the anvil (swings a little on each strike)
  { const G2 = new THREE.Group(); G2.position.copy(NAIL); scene.add(G2); LIVE.hammer = G2;
    const rust = dark('#6a3a22', '#22100a', { rim: '#ffb070' });
    rod(V3(NAIL.x, FY1, NAIL.z + 0.02), V3(NAIL.x, FY1 - 0.08, NAIL.z + 0.01), 0.006, rust, 0.002); rod(V3(NAIL.x, FY1 - 0.08, NAIL.z + 0.01), V3(NAIL.x, FY1 - 0.1, NAIL.z + 0.05), 0.006, rust, 0.002);
    // meteorite iron: Widmanstaetten crosshatch, silvery
    const wT = texCanvas(256, 128, (c, w, h) => { const rr = rng(66); c.fillStyle = '#8a8c94'; c.fillRect(0, 0, w, h);
      for (const a of [0.5, -0.6, 1.57]) for (let i = 0; i < 70; i++) { c.save(); c.translate(rr() * w, rr() * h); c.rotate(a + (rr() - 0.5) * 0.08); c.fillStyle = rr() < 0.5 ? 'rgba(230,234,244,.55)' : 'rgba(40,42,50,.4)'; c.fillRect(-40, -1.5, 30 + rr() * 60, 2 + rr() * 3); c.restore(); }
      for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(20,20,24,${rr() * 0.3})`; c.fillRect(rr() * w, rr() * h, 2, 2); } });
    const sky = toon('#9a9eaa', '#22242c', { map: wT, rim: '#e8eeff', rimAmt: 0.55, mid: '#5a5c68', step: 0.4 });
    const head = M(new RoundedBoxGeometry(0.2, 0.07, 0.075, 2, 0.012), sky, 0.006); scene.remove(head); head.position.set(0, -0.06, -0.02); G2.add(head);
    const pein = M(new THREE.BoxGeometry(0.05, 0.06, 0.02), sky, 0.004); scene.remove(pein); pein.position.set(-0.115, -0.06, -0.02); G2.add(pein);
    // handle hanging down, leather wrap worn dark with finger grooves; the snapped piece is a later variant
    const hm = M(geo(...capsuleGeo(0.42, 0.016, 0.018, 12, 3)), dark('#8a6a44', '#2e1e10', { mid: '#5a4228' }), 0.004); scene.remove(hm); hm.position.set(0.0, -0.06, -0.05); hm.rotation.x = Math.PI; G2.add(hm);
    const wrap = M(geo(...capsuleGeo(0.15, 0.021, 0.021, 12, 3)), dark('#3a2216', '#100604', { rimAmt: 0.6 }), 0.004); scene.remove(wrap); wrap.position.set(0, -0.06, -0.3); wrap.rotation.x = Math.PI; G2.add(wrap);
    // spider web strand from the nail to the wall
    const strand = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.42), new THREE.MeshBasicMaterial({ color: hex('#fff0d8'), transparent: true, opacity: 0.55, side: THREE.DoubleSide })); strand.position.set(NAIL.x + 0.2, FY1 - 0.06, NAIL.z + 0.12); strand.rotation.set(Math.PI / 2, 0.9, 0); scene.add(strand); }

  // ---- the chalk tally on the back wall
  { LIVE.chalkM = new THREE.MeshBasicMaterial({ map: chalkTex(FORGE.tally, FORGE.word), transparent: true, depthWrite: false, color: hex('#b8a898') });
    const ch = plane(1.9, 1.1, LIVE.chalkM, V3(1.85, FY1 - 0.012, 1.75), V3(0, -1, 0)); LIVE.chalk = ch;
    const stub = M(new THREE.BoxGeometry(0.06, 0.012, 0.012), toon('#f0ece4', '#8a867e'), 0.002); stub.position.set(2.75, FY1 - 0.05, 1.12); }

  // ---- water barrel (quench): staves, iron hoops, dark water with a ring of scale
  { const bx = BARREL.x, by = BARREL.y, R = 0.34, Hh = 0.72, stv = plankTex(2.2, 0.75, 61, { base: '#4a3020', pw: 0.11 });
    const bg = new THREE.CylinderGeometry(R, R * 0.9, Hh, 24, 1, true); bg.rotateX(Math.PI / 2); const bm = toon('#ffffff', '#1a0e06', { map: stv, rimAmt: 0.5, rim: '#ffb070', mid: '#5a3c28' }); bm.side = THREE.DoubleSide;
    const b = M(bg, bm, 0.01); b.position.set(bx, by, Hh / 2);
    const hoopM = dark('#2a2420', '#0a0808', { rim: '#ff9a50', rimAmt: 1 });
    for (const z of [0.1, 0.36, 0.64]) { const tg = new THREE.TorusGeometry(R * (1 - 0.1 * (0.72 - z) / 0.72) + 0.006, 0.012, 6, 32); const h2 = M(tg, hoopM, 0.003); h2.position.set(bx, by, z); }
    const wM = toon('#1a1c20', '#040506', { rim: '#ffb070', rimAmt: 0.0 }); const wtr = new THREE.Mesh(new THREE.CircleGeometry(R - 0.02, 28), wM); wtr.position.set(bx, by, Hh - 0.06); scene.add(wtr);
    const glint = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.13, 24, 1, 0.3, 1.6), new THREE.MeshBasicMaterial({ color: hex('#ff9a40'), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); glint.position.set(bx, by, Hh - 0.055); scene.add(glint); LIVE.glint = glint;
    // steam wisps (sprites), only live when FORGE.steam
    const stT = texCanvas(64, 64, (c) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,255,255,.6)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); });
    for (let k = 0; k < 10; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, color: hex('#ffd8b8'), opacity: 0.25 })); scene.add(sp); LIVE.steam.push([sp, r(), r()]); } }

  // ---- workbench on the right wall: vise, oil lamp, jars, rags, files; tool rack above; apron on a hook by the door
  { const x = FX1 - 0.4, y0 = 3.4, y1 = 5.6, top = 0.9, benchT = plankTex(2.4, 0.7, 71, { base: '#5a3a24', pw: 0.14, vert: false });
    const bt = toon('#ffffff', '#1e1208', { map: benchT, rimAmt: 0.4, rim: '#ffb070', mid: '#5a3c26' });
    box(0.7, y1 - y0, 0.07, bt, [x, (y0 + y1) / 2, top], 0.008);
    for (const yy of [y0 + 0.08, y1 - 0.08]) for (const xx of [x - 0.3, x + 0.3]) box(0.07, 0.07, top, woodD, [xx, yy, top / 2], 0.005);
    box(0.6, y1 - y0 - 0.2, 0.03, woodD, [x, (y0 + y1) / 2, 0.22], 0.005);
    const iron = dark('#3a3632', '#0e0c0a', { rim: '#ffb070', rimAmt: 1 });
    { const vx = x - 0.28, vy = y0 + 0.45; box(0.16, 0.12, 0.14, iron, [vx, vy, top + 0.1], 0.006); box(0.04, 0.12, 0.12, iron, [vx - 0.1, vy, top + 0.12], 0.004); rod(V3(vx - 0.13, vy - 0.12, top + 0.1), V3(vx - 0.13, vy + 0.12, top + 0.1), 0.008, iron); }
    // the oil lamp: brass base, glass chimney, a small flame (lit in embers/night)
    { const lx = x - 0.1, ly = y1 - 0.45, brass = toon('#c89a40', '#4a3410', { rim: '#fff0c0', rimAmt: 1, mid: '#8a6a24' });
      const lb = new THREE.CylinderGeometry(0.06, 0.08, 0.1, 16).rotateX(Math.PI / 2); M(lb, brass, 0.004).position.set(lx, ly, top + 0.085);
      const ch = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 10), new THREE.MeshBasicMaterial({ color: hex('#ffe0a0'), transparent: true, opacity: 0.35, depthWrite: false })); ch.scale.set(1, 1, 1.5); ch.position.set(lx, ly, top + 0.2); scene.add(ch);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), flatM('#ffe8a0', 2.2)); fl.scale.set(1, 1, 2.2); fl.position.set(lx, ly, top + 0.19); scene.add(fl); LIVE.lampFlame = [fl, ch]; LIVE.lampPos = V3(lx, ly, top + 0.22); }
    const jarM = toon('#8aa0a0', '#2a3436', { rim: '#ffffff', rimAmt: 1 }); for (let k = 0; k < 4; k++) { const j = new THREE.CylinderGeometry(0.045, 0.045, 0.12 + r() * 0.06, 12).rotateX(Math.PI / 2); M(j, jarM, 0.003).position.set(x + 0.18, y0 + 0.9 + k * 0.13, top + 0.1); }
    const rag = M(geo(...ellipGeo(0.14, 0.1, 0.025, 14, 6, (a, b2, cz) => [a, b2, cz + 0.02 * Math.sin(a * 30)])), toon('#8a7a62', '#2e2618'), 0.004); rag.position.set(x + 0.05, y0 + 1.5, top + 0.05);
    box(0.06, 0.25, 0.015, iron, [x - 0.1, y0 + 1.1, top + 0.045], 0.003).rotation.z = 0.5;
    // pegboard rack with hanging tools
    box(0.04, 1.8, 0.9, dark('#4a3020', '#160c04'), [FX1 - 0.03, (y0 + y1) / 2, 1.85], 0.006);
    for (let k = 0; k < 9; k++) { const yy = y0 + 0.2 + k * 0.19, L = 0.3 + r() * 0.35; rod(V3(FX1 - 0.07, yy, 2.2), V3(FX1 - 0.08, yy + (r() - 0.5) * 0.06, 2.2 - L), 0.012, k % 3 ? iron : dark('#7a5a3a', '#2a1a0c'), 0.003);
      if (k % 3 === 0) box(0.05, 0.1, 0.05, iron, [FX1 - 0.08, yy, 2.2 - L], 0.003); }
    // horseshoes hung on nails along the wall
    for (let k = 0; k < 5; k++) { const hs = M(new THREE.TorusGeometry(0.065, 0.013, 6, 14, Math.PI * 1.5), iron, 0.003); hs.position.set(FX1 - 0.04, y0 + 0.1 + k * 0.3, 2.62); hs.rotation.set(0, Math.PI / 2, Math.PI * 0.25); }
    // apron on a hook between the door and the bench
    const apM = toon('#6a4228', '#241208', { rim: '#ffb070', rimAmt: 0.5, mid: '#4a2c18' }); LIVE.apron = M(geo(...ellipGeo(0.025, 0.24, 0.42, 16, 10, (a, b2, cz) => [a + 0.02 * Math.cos(b2 * 20), b2 * (1 - 0.3 * (cz + 0.42) / 0.84), cz])), apM, 0.006); LIVE.apron.position.set(FX1 - 0.05, 2.9, 1.45);
    rod(V3(FX1, 2.9, 1.92), V3(FX1 - 0.09, 2.9, 1.95), 0.008, iron); }

  // ---- grindstone (front left), scrap bucket with a split blade, a stool, chains on the wall, bar stock in the corner, the trapdoor
  { const gx = -2.6, gy = 1.3, frame = dark('#4a3020', '#160c04', { mid: '#32200f' });
    for (const s of [-1, 1]) { rod(V3(gx - 0.35, gy + s * 0.15, 0), V3(gx, gy + s * 0.15, 0.7), 0.03, frame); rod(V3(gx + 0.35, gy + s * 0.15, 0), V3(gx, gy + s * 0.15, 0.7), 0.03, frame); }
    const stoneM = toon('#9a948a', '#3a3632', { rim: '#ffd0a0', mid: '#6a665e' }); const gs = M(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 28), stoneM, 0.008); gs.position.set(gx, gy, 0.7); LIVE.grind = gs;
    rod(V3(gx, gy - 0.25, 0.7), V3(gx, gy + 0.25, 0.7), 0.015, dark('#3a3632', '#0e0c0a')); rod(V3(gx, gy - 0.25, 0.7), V3(gx, gy - 0.25, 0.48), 0.012, dark('#3a3632', '#0e0c0a'));
    const trough = box(0.5, 0.2, 0.12, frame, [gx, gy, 0.34], 0.005); }
  { const kx = 2.3, ky = 4.9, bk = new THREE.CylinderGeometry(0.2, 0.16, 0.36, 18, 1, true).rotateX(Math.PI / 2), bm = dark('#4a4642', '#121110', { rim: '#ffb070', rimAmt: 1 }); bm.side = THREE.DoubleSide;
    M(bk, bm, 0.006).position.set(kx, ky, 0.18);
    const blade = toon('#aab0b8', '#3a3e44', { rim: '#ffffff', rimAmt: 1 });
    for (const [dx, dy, rz, ry] of [[0.02, 0.03, 0.3, -0.25], [-0.05, -0.02, -0.4, 0.3]]) { const bb = M(new THREE.BoxGeometry(0.04, 0.008, 0.34), blade, 0.003); bb.position.set(kx + dx, ky + dy, 0.4); bb.rotation.set(0, ry, rz); }
    for (let k = 0; k < 6; k++) rod(V3(kx + (r() - 0.5) * 0.2, ky + (r() - 0.5) * 0.2, 0.2), V3(kx + (r() - 0.5) * 0.4, ky + (r() - 0.5) * 0.3, 0.45 + r() * 0.2), 0.008, dark('#5a3a2a', '#1a0e08'), 0.002); }
  { const sx = -0.7, sy = 3.3, stool = dark('#5a3a22', '#1c0e06', { mid: '#40281a' }); M(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18).rotateX(Math.PI / 2), stool, 0.006).position.set(sx, sy, 0.5);
    for (let k = 0; k < 3; k++) { const a = k * 2.09; rod(V3(sx + Math.cos(a) * 0.1, sy + Math.sin(a) * 0.1, 0.48), V3(sx + Math.cos(a) * 0.2, sy + Math.sin(a) * 0.2, 0), 0.018, stool); } }
  { const iron = dark('#3a3430', '#0c0a08', { rim: '#ffb070', rimAmt: 1 });
    for (const [x0, L] of [[-3.3, 1.2], [-3.05, 0.9]]) { for (let k = 0; k < Math.round(L / 0.06); k++) { const lk = M(new THREE.TorusGeometry(0.028, 0.007, 5, 10), iron, 0.002); lk.position.set(x0, FY1 - 0.05, 3.0 - k * 0.06); lk.rotation.set(0, (k % 2) * Math.PI / 2, 0); } }
    for (let k = 0; k < 9; k++) rod(V3(FX1 - 0.15 - k * 0.05, FY1 - 0.12 + (k % 2) * 0.05, 0.02), V3(FX1 - 0.08 - k * 0.04, FY1 - 0.06, 1.6 + r() * 0.5), 0.012, iron, 0.003);
    for (let k = 0; k < 6; k++) { const hp = M(new THREE.TorusGeometry(0.3, 0.012, 5, 28), iron, 0.003); hp.position.set(FX1 - 0.04, FY1 - 0.9 - k * 0.03, 0.32); hp.rotation.set(0, Math.PI / 2 + 0.15, 0); } }
  { const tw = 0.9, td = 0.8, hatch = plankTex(0.9, 0.8, 81, { base: '#3a2616', pw: 0.15 });
    const hm2 = toon('#ffffff', '#120a04', { map: hatch, rimAmt: 0.3, rim: '#ffb070' }); const hb = box(tw, td, 0.03, hm2, [TRAP.x, TRAP.y, 0.006], 0.004); LIVE.trap = hb;
    const ring = M(new THREE.TorusGeometry(0.05, 0.009, 6, 16), dark('#3a3430', '#0c0a08', { rim: '#ffb070' }), 0.002); ring.position.set(TRAP.x + 0.3, TRAP.y, 0.025);
    for (const s of [-1, 1]) box(0.05, td - 0.1, 0.01, dark('#2a2420', '#0a0808'), [TRAP.x + s * 0.3, TRAP.y, 0.026], 0.002); }

  // ---- back wall right: a plank shelf with jars, tins, a rope coil; sacks of charcoal under it; a quench bucket; scrap pile in the corner
  { const sh = dark('#5a3c24', '#1a0e06', { mid: '#3c2816' }), iron = dark('#3a3632', '#0e0c0a', { rim: '#ffb070', rimAmt: 1 });
    box(1.6, 0.26, 0.04, sh, [3.0, FY1 - 0.15, 2.55], 0.005); for (const x of [2.35, 3.65]) box(0.04, 0.22, 0.2, sh, [x, FY1 - 0.13, 2.43], 0.003);
    const jm = [toon('#7a8a6a', '#22281c', { rim: '#ffffff', rimAmt: 1 }), toon('#8a5a3a', '#2a160a', { rim: '#ffd0a0', rimAmt: 1 }), toon('#5a5e66', '#16181c', { rim: '#ffd0a0', rimAmt: 1 })];
    for (let k = 0; k < 9; k++) { const hh = 0.1 + r() * 0.14, rr = 0.04 + r() * 0.03; M(new THREE.CylinderGeometry(rr, rr, hh, 12).rotateX(Math.PI / 2), jm[k % 3], 0.003).position.set(2.3 + k * 0.15 + r() * 0.04, FY1 - 0.15, 2.57 + hh / 2); }
    const rope = toon('#a08a5a', '#3a2e18', { rim: '#ffe0b0' }); for (let k = 0; k < 4; k++) { const tr = M(new THREE.TorusGeometry(0.16 - k * 0.006, 0.014, 6, 24), rope, 0.003); tr.position.set(1.0, FY1 - 0.05, 2.1 - k * 0.02); tr.rotation.set(Math.PI / 2 + 0.1 * k, 0, 0); }
    rod(V3(1.0, FY1 - 0.01, 2.32), V3(1.0, FY1 - 0.08, 2.3), 0.008, iron);
    const sack = toon('#6a5a44', '#1e180e', { rim: '#ffd0a0', mid: '#4a3e2c' });
    for (const [x, y, sc, rz] of [[3.2, 5.5, 1, 0.2], [3.55, 5.35, 0.85, -0.3], [3.35, 5.0, 0.9, 0.9]]) { const m = M(geo(...ellipGeo(0.24 * sc, 0.2 * sc, 0.32 * sc, 18, 10, (x2, y2, z2) => [x2 * (1 - 0.2 * Math.max(0, z2) / 0.3), y2, z2])), sack, 0.007); m.position.set(x, y, 0.3 * sc); m.rotation.z = rz; }
    for (let k = 0; k < 14; k++) { const m = M(new THREE.BoxGeometry(0.05 + r() * 0.5, 0.03 + r() * 0.06, 0.02 + r() * 0.04), iron, 0.003); m.position.set(-3.5 + r() * 0.5, FY1 - 0.4 - r() * 0.4, 0.03 + r() * 0.2); m.rotation.set(r() * 0.5, r() * 0.5, r() * 3); }
    const bk = new THREE.CylinderGeometry(0.17, 0.14, 0.3, 16, 1, true).rotateX(Math.PI / 2); const bm2 = dark('#4a4642', '#121110', { rim: '#ffb070', rimAmt: 1 }); bm2.side = THREE.DoubleSide; M(bk, bm2, 0.005).position.set(-0.75, 4.75, 0.15); }
  // ---- the hanging lantern on a chain from the centre beam (swings a little so shadows breathe)
  { const G2 = new THREE.Group(); G2.position.set(-1.0, 2.6, FHT - 0.46); scene.add(G2); LIVE.lantern = G2;
    const iron = dark('#2a2624', '#0a0908', { rim: '#ffb070', rimAmt: 1 });
    for (let k = 0; k < 8; k++) { const lk = M(new THREE.TorusGeometry(0.02, 0.005, 5, 10), iron, 0.002); scene.remove(lk); lk.position.set(0, 0, -k * 0.04); lk.rotation.set(0, (k % 2) * Math.PI / 2, 0); G2.add(lk); }
    const cage = M(new THREE.CylinderGeometry(0.07, 0.09, 0.2, 8, 1, true).rotateX(Math.PI / 2), iron, 0.003); scene.remove(cage); cage.material = cage.material.clone(); cage.material.side = THREE.DoubleSide; cage.position.z = -0.44; G2.add(cage);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.18, 12).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex('#ffd890'), transparent: true, opacity: 0.4 })); glass.position.z = -0.44; G2.add(glass); LIVE.lanternGlass = glass;
    const capM = M(new THREE.ConeGeometry(0.11, 0.08, 8).rotateX(Math.PI / 2), iron, 0.003); scene.remove(capM); capM.position.z = -0.3; G2.add(capM); }

  // ---- sparks (streaks rising from the fire), dust in the shafts, rain outside the door, leaves/snow outside the window
  { const n = 90, pos = new Float32Array(n * 6), sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    LIVE.sparks = new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: hex('#ffc060'), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); LIVE.sparks.frustumCulled = false; scene.add(LIVE.sparks);
    LIVE.sparkSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]); }
  { const spr = texCanvas(32, 32, (c) => { const g2 = c.createRadialGradient(16, 16, 0, 16, 16, 16); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 32, 32); });
    const n = 900, p = new Float32Array(n * 3), dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(p, 3));
    LIVE.dustPts = new THREE.Points(dg, new THREE.PointsMaterial({ map: spr, size: 0.022, color: hex('#fff0d8'), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); LIVE.dustPts.frustumCulled = false; scene.add(LIVE.dustPts);
    LIVE.dustSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]);
    const m = 160, q = new Float32Array(m * 3), lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(q, 3));
    LIVE.leaves = new THREE.Points(lg, new THREE.PointsMaterial({ map: spr, size: 0.06, color: hex('#ffb040'), transparent: true, depthWrite: false, fog: false })); LIVE.leaves.frustumCulled = false; scene.add(LIVE.leaves);
    LIVE.leafSeeds = Array.from({ length: m }, () => [r(), r(), r()]); }
  { const n = 700, pos = new Float32Array(n * 6), rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    LIVE.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#a8c0ff'), transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); LIVE.rain.frustumCulled = false; scene.add(LIVE.rain);
    LIVE.rainSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]); }
}

// ---------------------------------------------------------------- forge_exterior: the street side of the forge (door wall at x = 4.45)
// Plan: the lane runs along y outside the door (x 4.45 .. 10), the house opposite at x = 10; the forge roof is a gable with the ridge
// along y; the chimney stack over the hearth; the sign BRAM. IRON. above the door. Variants ext_dusk, ext_night (rain), ext_sunrise.
function buildForgeExterior() {
  const r = rng(91), E = []; LIVE.ext = E; const reg = m => { E.push(m); return m; };
  const stM = toon('#a08a78', '#1c1418', { map: stoneTex(6.6, FHT, 15, { sootTop: 0.35 }), rimAmt: 0, mid: '#4e3a34', step: 0.4 }); stM.shadowSide = THREE.DoubleSide;
  reg(wallFace(V3(FX1 + 0.45, FY0 - 0.5, 0), V3(1, 0, 0), 7.0, FHT, [[DOOR.y0 + 0.5, 0, DOOR.y1 + 0.5, DOOR.h]], stM));
  const st2 = toon('#a08a78', '#1c1418', { map: stoneTex(9, FHT, 16, { sootTop: 0.35 }), rimAmt: 0, mid: '#4e3a34', step: 0.4 });
  reg(wallFace(V3(FX0 - 0.5, FY0 - 0.5, 0), V3(0, -1, 0), 8.95, FHT, [[2.4, 1.2, 3.4, 2.3]], st2));
  // the window in the front wall glows (warm square seen from the street at night)
  LIVE.extWin = reg(plane(1.0, 1.1, new THREE.MeshBasicMaterial({ color: hex('#ffb060') }), V3(FX0 - 0.5 + 8.95 - 2.9, FY0 - 0.52, 1.75), V3(0, -1, 0)));
  // reveal of the door opening (the wall's thickness), a step, the sign board
  const rev = toon('#6a5848', '#1a1210', { rimAmt: 0 }); for (const y of [DOOR.y0, DOOR.y1]) reg(box(0.48, 0.02, DOOR.h, rev, [FX1 + 0.22, y, DOOR.h / 2], 0));
  reg(box(0.48, DOOR.y1 - DOOR.y0, 0.02, rev, [FX1 + 0.22, (DOOR.y0 + DOOR.y1) / 2, DOOR.h], 0));
  reg(box(0.5, 1.6, 0.14, toon('#8a8478', '#2a2622', { rim: '#ffc8a0' }), [FX1 + 0.7, (DOOR.y0 + DOOR.y1) / 2, 0.07], 0.004));
  const sT = texCanvas(512, 128, (c, w, h) => { const rr = rng(4); c.fillStyle = '#2a1a10'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(90,60,30,${rr() * 0.5})`; c.beginPath(); c.moveTo(0, rr() * h); c.lineTo(w, rr() * h); c.stroke(); }
    c.fillStyle = '#e8c890'; c.font = 'bold 74px Georgia, serif'; c.textAlign = 'center'; c.fillText('BRAM. IRON.', w / 2, 92); c.strokeStyle = '#c8a060'; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, h - 16); });
  reg(box(0.05, 2.0, 0.5, dark('#3a2416', '#120804'), [FX1 + 0.48, (DOOR.y0 + DOOR.y1) / 2, DOOR.h + 0.55], 0.005));
  reg(plane(1.96, 0.47, toon('#ffffff', '#3a2a1a', { map: sT, rimAmt: 0.3, rim: '#ffd0a0', mid: '#8a6a4a' }), V3(FX1 + 0.51, (DOOR.y0 + DOOR.y1) / 2, DOOR.h + 0.55), V3(1, 0, 0)));
  // gable roof (ridge along y), slates; the chimney stack over the hearth with a cap
  const slT = texCanvas(256, 256, (c, w, h) => { const rr = rng(6); c.fillStyle = '#3a3a44'; c.fillRect(0, 0, w, h); for (let row = 0; row < 12; row++) for (let k = 0; k < 8; k++) { const v = 0.7 + rr() * 0.4; c.fillStyle = `rgb(${Math.round(80 * v)},${Math.round(82 * v)},${Math.round(96 * v)})`; c.fillRect(k * 32 + (row % 2) * 16 + 1, row * 22 + 1, 30, 20); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(k * 32 + (row % 2) * 16, row * 22 + 19, 32, 3); } });
  slT.wrapS = slT.wrapT = THREE.RepeatWrapping; slT.repeat.set(3, 2);
  const rm = toon('#ffffff', '#141418', { map: slT, rim: '#ffb080', rimAmt: 0.5, mid: '#4a4a56' }); rm.side = THREE.DoubleSide;
  const pitch = 0.5, half = 4.9, L = half / Math.cos(pitch), rh = Math.tan(pitch) * half;
  for (const s2 of [-1, 1]) { const n = V3(s2 * Math.sin(pitch), 0, Math.cos(pitch)), up = V3(-s2 * Math.cos(pitch), 0, Math.sin(pitch));
    const m = reg(plane(7.4, L, rm, V3(s2 * half / 2, 3, FHT + rh / 2 + 0.05), n, up)); m.castShadow = true; }
  for (const yy of [FY0 - 0.6, FY1 + 0.6]) { const g2 = geo([V3(-4.5, yy, FHT), V3(4.5, yy, FHT), V3(0, yy, FHT + rh * 4.5 / half)], [[0, 1, 2], [0, 2, 1]]); const m = new THREE.Mesh(g2, st2); scene.add(m); reg(m); }
  const chM = toon('#8a7a6a', '#1a1210', { rim: '#ff9a50', rimAmt: 0.6, mid: '#4a3a30' });
  reg(box(0.8, 0.9, 4.6, chM, [HEARTH.x - 0.15, HEARTH.y, FHT + 2.0], 0.01)); reg(box(1.0, 1.1, 0.12, chM, [HEARTH.x - 0.15, HEARTH.y, FHT + 4.3], 0.006));
  LIVE.chimTop = V3(HEARTH.x - 0.15, HEARTH.y, FHT + 4.4);
  // the lane: wet cobbles, a gutter channel; the house opposite with lit windows; a cart, a cat on the wall, a lamp on a bracket
  const cob = texCanvas(512, 512, (c, w, h) => { const rr = rng(12); c.fillStyle = '#2a2624'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = rr() * w, y = rr() * h, v = 0.6 + rr() * 0.5; c.fillStyle = `rgb(${Math.round(120 * v)},${Math.round(114 * v)},${Math.round(108 * v)})`; c.beginPath(); c.ellipse(x, y, 9 + rr() * 6, 7 + rr() * 4, rr() * 3, 0, 7); c.fill(); } });
  cob.wrapS = cob.wrapT = THREE.RepeatWrapping; cob.repeat.set(3, 12);
  LIVE.cobM = toon('#ffffff', '#1a1618', { map: cob, rimAmt: 0, mid: '#4a4446', step: 0.32 });
  { const gnd = reg(new THREE.Mesh(new THREE.PlaneGeometry(80, 80), toon('#3a3432', '#100c0c', { rimAmt: 0 }))); gnd.position.set(0, 3, -0.012); gnd.receiveShadow = true; scene.add(gnd);
    for (const yy of [-16, 22]) { const m = reg(plane(14, 9, toon('#ffffff', '#141014', { map: stoneTex(14, 9, 40 + yy, { px: 40, sootTop: 0.3 }), rimAmt: 0, mid: '#3a3030' }), V3(FX1 + 3.5, yy, 4.5), V3(0, yy < 0 ? 1 : -1, 0))); m.castShadow = true; } }
  { const gT = texCanvas(64, 128, (c, w, h) => { const g2 = c.createRadialGradient(w / 2, h * 0.7, 2, w / 2, h * 0.6, h * 0.7); g2.addColorStop(0, 'rgba(255,220,150,1)'); g2.addColorStop(0.5, 'rgba(255,150,50,.95)'); g2.addColorStop(1, 'rgba(160,50,10,.45)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    reg(plane(DOOR.y1 - DOOR.y0, DOOR.h, new THREE.MeshBasicMaterial({ map: gT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), V3(FX1 - 0.12, (DOOR.y0 + DOOR.y1) / 2, DOOR.h / 2), V3(1, 0, 0)));
    const spT = texCanvas(128, 128, (c, w, h) => { c.beginPath(); c.moveTo(0, h * 0.35); c.lineTo(w, h * 0.05); c.lineTo(w, h * 0.95); c.lineTo(0, h * 0.65); c.closePath(); const g3 = c.createLinearGradient(0, 0, w, 0); g3.addColorStop(0, 'rgba(255,170,80,.85)'); g3.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g3; c.fill(); });
    const sp = reg(new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.6), new THREE.MeshBasicMaterial({ map: spT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.position.set(FX1 + 2.3, (DOOR.y0 + DOOR.y1) / 2, 0.02); scene.add(sp); }   // the doorway glow: the brightest thing in the lane
  const lane = reg(new THREE.Mesh(new THREE.PlaneGeometry(6, 40), LIVE.cobM)); lane.position.set(FX1 + 3.45, 3, 0.003); lane.receiveShadow = true; scene.add(lane);
  { const hT = texCanvas(1024, 256, (c, w, h) => { const rr = rng(33); c.fillStyle = '#8a7a64'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '30,24,20' : '255,250,235'},${rr() * 0.08})`; c.fillRect(rr() * w, rr() * h, 3 + rr() * 12, 3 + rr() * 12); }
      for (let k = 0; k < 9; k++) { const x = 40 + k * 110, y = 60; c.fillStyle = '#1a1e28'; c.fillRect(x, y, 46, 70); c.fillStyle = '#3a4a3a'; c.fillRect(x - 24, y - 2, 22, 74); c.fillRect(x + 48, y - 2, 22, 74); c.fillStyle = 'rgba(240,232,215,.7)'; c.fillRect(x - 4, y + 72, 54, 5); }
      const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(10,8,8,.4)'); g2.addColorStop(0.2, 'rgba(0,0,0,0)'); g2.addColorStop(0.85, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(10,8,8,.5)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    reg(plane(40, 10, toon('#ffffff', '#1a1418', { map: hT, rimAmt: 0, mid: '#5a4a44' }), V3(FX1 + 6.5, 3, 5), V3(-1, 0, 0)));
    LIVE.oppWins = []; for (let k = 0; k < 9; k++) { const y = 3 + 20 - (40 + k * 110 + 23) / 1024 * 40, m = reg(plane(1.8, 2.7, new THREE.MeshBasicMaterial({ color: hex('#ffc070') }), V3(FX1 + 6.48, y, 10 - (60 + 35) / 256 * 10), V3(-1, 0, 0))); m.visible = k % 3 !== 1; LIVE.oppWins.push(m); } }
  { const cart = dark('#5a3e26', '#180c04', { mid: '#3e2818' }); reg(box(1.2, 2.2, 0.1, cart, [FX1 + 4.2, 8.5, 0.7], 0.006)); for (const s2 of [-1, 1]) { const w2 = reg(M(new THREE.TorusGeometry(0.42, 0.05, 6, 20), cart, 0.004)); w2.position.set(FX1 + 4.2 + s2 * 0.62, 8.5, 0.42); w2.rotation.y = Math.PI / 2; }
    reg(rod(V3(FX1 + 4.2, 7.4, 0.7), V3(FX1 + 4.2, 5.6, 0.05), 0.04, cart));
    const cat = toon('#1a1418', '#060406', { rim: '#ffb080', rimAmt: 1 }); const cb = reg(M(geo(...ellipGeo(0.18, 0.08, 0.1, 12, 8)), cat, 0.005)); cb.position.set(FX1 + 1.2, -0.7, 1.3); const ch2 = reg(M(geo(...ellipGeo(0.07, 0.07, 0.07, 10, 8)), cat, 0.004)); ch2.position.set(FX1 + 1.05, -0.7, 1.43);
    { const wl = toon('#ffffff', '#1c1418', { map: stoneTex(2.6, 1.2, 18, { sootTop: 0.1 }), rimAmt: 0.3, rim: '#ffb080', mid: '#4e3a34' }); reg(box(2.6, 0.4, 1.2, wl, [FX1 + 1.3, -0.75, 0.6], 0.006)); }
    const iron = dark('#2a2624', '#0a0908', { rim: '#ffb070', rimAmt: 1 }); reg(rod(V3(FX1 + 6.5, 9, 3.6), V3(FX1 + 5.6, 9, 3.6), 0.03, iron)); reg(box(0.3, 0.3, 0.4, iron, [FX1 + 5.55, 9, 3.35], 0.004));
    LIVE.laneBulb = reg(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.26), new THREE.MeshBasicMaterial({ color: hex('#ffe0b0') }))); LIVE.laneBulb.position.set(FX1 + 5.55, 9, 3.3); scene.add(LIVE.laneBulb); }
  // chimney sparks + smoke (streaks rising from the stack)
  { const n = 50, pos = new Float32Array(n * 6), sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    LIVE.chimSparks = reg(new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: hex('#ffb050'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))); LIVE.chimSparks.frustumCulled = false; scene.add(LIVE.chimSparks);
    LIVE.chimSeeds = Array.from({ length: n }, () => [r(), r(), r()]); }
  for (const m of E) m.visible = false;
}
// ---------------------------------------------------------------- forge_cellar: the stone cellar under the trapdoor (pickle jars, a ladder)
function buildForgeCellar() {
  const r = rng(93), C = []; LIVE.cellar = C; const reg = m => { C.push(m); return m; };
  const x0 = TRAP.x - 1.6, x1 = TRAP.x + 1.6, y0 = TRAP.y - 1.4, y1 = TRAP.y + 1.8, z0 = -2.6;
  const wm = toon('#9a8a7a', '#140e0c', { map: stoneTex(3.2, 2.6, 17, { sootTop: 0.2 }), rimAmt: 0, mid: '#4a3a30', step: 0.4 });
  for (const [o, n, w2] of [[V3(x0, y0, z0), V3(1, 0, 0), y1 - y0], [V3(x1, y1, z0), V3(-1, 0, 0), y1 - y0], [V3(x1, y0, z0), V3(0, 1, 0), x1 - x0], [V3(x0, y1, z0), V3(0, -1, 0), x1 - x0]]) reg(wallFace(o, n, w2, 2.6, [], wm));
  const fT = texCanvas(512, 512, (c, w, h) => { const rr = rng(2); c.fillStyle = '#4a3e34'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '20,14,10' : '140,120,100'},${rr() * 0.2})`; c.beginPath(); c.arc(rr() * w, rr() * h, 1 + rr() * 5, 0, 7); c.fill(); } });
  const fl = reg(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), toon('#ffffff', '#140e0a', { map: fT, rimAmt: 0, mid: '#4a3a2c' }))); fl.position.set(TRAP.x, (y0 + y1) / 2, z0); fl.receiveShadow = true; scene.add(fl);
  // the ceiling = the underside of the forge floor, planks on joists, with the hole where Kirito crashed through (around the trapdoor)
  { const s2 = new THREE.Shape(); s2.moveTo(x0, y0); s2.lineTo(x1, y0); s2.lineTo(x1, y1); s2.lineTo(x0, y1); s2.closePath();
    const hole = new THREE.Path(); const hp = [[-0.55, -0.5], [0.1, -0.62], [0.6, -0.35], [0.5, 0.2], [0.62, 0.55], [-0.1, 0.48], [-0.6, 0.3]]; hp.forEach(([a, b], i) => i ? hole.lineTo(TRAP.x + a, TRAP.y + b) : hole.moveTo(TRAP.x + a, TRAP.y + b)); hole.closePath(); s2.holes.push(hole);
    const cg = new THREE.ShapeGeometry(s2); const ct = plankTex(3.2, 3.2, 95, { base: '#3a2618', pw: 0.2, vert: false }); const uv = cg.attributes.uv, pp = cg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pp.getX(i) - x0) / (x1 - x0), (pp.getY(i) - y0) / (y1 - y0));
    const cm = toon('#ffffff', '#0c0804', { map: ct, rimAmt: 0, mid: '#3a2618' }); cm.side = THREE.BackSide; const ce = reg(new THREE.Mesh(cg, cm)); ce.position.z = -0.03; ce.castShadow = true; scene.add(ce);
    for (let k = 0; k < 4; k++) reg(box(0.12, y1 - y0, 0.18, dark('#3a2618', '#0c0604'), [x0 + 0.4 + k * 0.8, (y0 + y1) / 2, -0.12], 0.004));
    // splintered plank ends hanging down from the hole edge
    const spl = dark('#6a4a30', '#1a0e06'); for (let k = 0; k < 7; k++) { const a = r() * 6.28, b = reg(box(0.14, 0.03, 0.5 + r() * 0.4, spl, [TRAP.x + Math.cos(a) * 0.55, TRAP.y + Math.sin(a) * 0.5, -0.3], 0.003)); b.rotation.set((r() - 0.5) * 0.8, (r() - 0.5) * 0.8, a); } }
  // shelves of pickle jars along the back wall, a broken ladder under the hole, barrels, a sack, debris on the floor
  const sh = dark('#5a3c24', '#160c04', { mid: '#3c2816' }), jarG = toon('#c8d8c8', '#3a4a44', { rim: '#ffffff', rimAmt: 1 });
  const fill = ['#c8a030', '#8a3a2a', '#6a8a3a', '#d0b060', '#a85a2a', '#5a7a2a'].map(c2 => toon(c2, hex(c2).multiplyScalar(0.3).getStyle(), { rim: '#ffe8c0', rimAmt: 0.8 }));
  for (const z of [-2.1, -1.5, -0.9]) { reg(box(x1 - x0 - 0.2, 0.32, 0.04, sh, [TRAP.x, y1 - 0.18, z], 0.004));
    for (let k = 0; k < 9; k++) { if (r() < 0.15) continue; const jx = x0 + 0.3 + k * 0.32 + r() * 0.05, hh = 0.18 + r() * 0.08; const j = reg(M(new THREE.CylinderGeometry(0.07, 0.07, hh, 14).rotateX(Math.PI / 2), fill[Math.floor(r() * 6)], 0.003)); j.position.set(jx, y1 - 0.2, z + 0.02 + hh / 2);
      const lid = reg(M(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 14).rotateX(Math.PI / 2), dark('#8a6a3a', '#2a1a0a'), 0.002)); lid.position.set(jx, y1 - 0.2, z + 0.035 + hh); } }
  for (const yy of [y0 + 0.4, y1 - 0.5]) reg(box(0.05, 0.05, 2.6, sh, [x0 + 0.15, yy, z0 + 1.3], 0.003));
  { const lx = TRAP.x - 0.3, ly = TRAP.y - 0.2; reg(rod(V3(lx - 0.22, ly + 0.5, z0), V3(lx - 0.22, ly - 0.1, -0.1), 0.03, sh)); reg(rod(V3(lx + 0.22, ly + 0.5, z0), V3(lx + 0.22, ly - 0.1, -0.1), 0.03, sh));
    for (let k = 0; k < 7; k++) { if (k === 4) continue; const u = (k + 0.5) / 7; reg(rod(V3(lx - 0.22, ly + 0.5 - 0.6 * u, z0 + 2.5 * u), V3(lx + 0.22, ly + 0.5 - 0.6 * u, z0 + 2.5 * u), 0.018, sh)); }
    reg(rod(V3(lx - 0.22, ly + 0.5 - 0.6 * 0.64, z0 + 2.5 * 0.64), V3(lx + 0.05, ly + 0.2, z0 + 1.3), 0.018, sh)); }
  const stv = plankTex(2.2, 0.75, 61, { base: '#4a3020', pw: 0.11 });
  for (const [bx, by] of [[x1 - 0.45, y0 + 0.5], [x1 - 0.45, y0 + 1.25]]) { const bg = new THREE.CylinderGeometry(0.32, 0.32, 0.8, 20).rotateX(Math.PI / 2); const b = reg(M(bg, toon('#ffffff', '#1a0e06', { map: stv, rimAmt: 0.5, rim: '#ffb070' }), 0.008)); b.position.set(bx, by, z0 + 0.4); }
  for (let k = 0; k < 24; k++) { const d = reg(box(0.04 + r() * 0.3, 0.02 + r() * 0.1, 0.02, r() < 0.5 ? sh : dark('#6a4a30', '#1a0e06'), [TRAP.x + (r() - 0.5) * 1.4, TRAP.y + (r() - 0.5) * 1.2, z0 + 0.02], 0.002)); d.rotation.z = r() * 3; }
  const brine = reg(new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), toon('#6a6a3a', '#1a1a0a', { rim: '#ffffff', rimAmt: 0 }))); brine.position.set(x0 + 0.8, y1 - 0.6, z0 + 0.005); brine.scale.y = 0.6; scene.add(brine);
  LIVE.cellarBox = [x0, x1, y0, y1, z0];
  for (const m of C) m.visible = false;
}
// ---------------------------------------------------------------- light rigs (no ambient: spot/point lights only)
function shaftMesh(from, to, r0, r1, col, op) {
  const dir = from.clone().sub(to), L = dir.length(); dir.normalize();
  const cg = new THREE.CylinderGeometry(r0, r1, L, 4, 1, true); cg.rotateY(Math.PI / 4);
  const mat = new THREE.ShaderMaterial({ uniforms: { col: { value: hex(col) }, op: { value: op } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float a = pow(f, 2.0) * mix(0.25, 1.0, vY) * op; gl_FragColor = vec4(col * a, 1.0); }' });
  const m = new THREE.Mesh(cg, mat); m.position.copy(from).add(to).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); scene.add(m); return m;
}
function forgeLights() {
  const L = LIVE.lights, add = (k, l, tgt) => { scene.add(l); if (tgt) { l.target.position.copy(tgt); scene.add(l.target); } L[k] = l; return l; };
  const ft = LIVE.fireTop;
  // fire: a shadow-casting spot from the hearth across the room + a soft point for the hearth corner
  const fs = add('fire', new THREE.SpotLight(hex('#ff8a3a'), 60, 16, 1.25, 0.8, 1.3), ANV.clone().add(V3(1.5, 0, 0.6))); fs.position.copy(ft).add(V3(0.15, 0, 0.35));
  fs.castShadow = true; fs.shadow.mapSize.set(2048, 2048); fs.shadow.bias = -0.0006; fs.shadow.camera.near = 0.3; fs.shadow.camera.far = 14;
  add('fireP', new THREE.PointLight(hex('#ff7a2a'), 9, 5, 1.4)).position.copy(ft).add(V3(0.4, 0, 0.5));
  add('fireUp', new THREE.PointLight(hex('#ff5a1a'), 4, 3, 1.6)).position.copy(ft).add(V3(0.2, 0, 1.0));
  // window: cool daylight through the back window (with shadow: the mullion cross on the floor)
  const wc = V3((WIN.x0 + WIN.x1) / 2, FY1, (WIN.z0 + WIN.z1) / 2), wsrc = wc.clone().add(V3(0.6, 5.5, 4.0)), wtgt = V3(wc.x - 0.25, FY1 - 2.6, 0);
  const ws = add('win', new THREE.SpotLight(hex('#c8dcff'), 140, 20, 0.12, 0.25, 1), wtgt); ws.position.copy(wsrc);
  ws.castShadow = true; ws.shadow.mapSize.set(2048, 2048); ws.shadow.bias = -0.0004; ws.shadow.camera.near = 3; ws.shadow.camera.far = 16;
  LIVE.shafts.win = shaftMesh(wc.clone().add(V3(0, -0.05, 0)), wtgt.clone().add(V3(0, 0, 0.02)), 0.5, 0.95, '#bcd0ff', 0.22);
  LIVE.winTgt = [wc, wtgt];
  // door: cool rain/street light (night), moonlight slab, dawn grey
  const dc = V3(FX1, (DOOR.y0 + DOOR.y1) / 2, 1.1);
  const ds = add('door', new THREE.SpotLight(hex('#6a8aff'), 50, 14, 0.5, 0.7, 1.2), V3(1.6, 1.9, 0)); ds.position.copy(dc).add(V3(2.6, 0.6, 1.6));
  ds.castShadow = true; ds.shadow.mapSize.set(1024, 1024); ds.shadow.bias = -0.0004; ds.shadow.camera.near = 1; ds.shadow.camera.far = 14;
  const ms = add('moon', new THREE.SpotLight(hex('#9ab4ff'), 160, 22, 0.2, 0.3, 1), V3(-1.4, 2.4, 0)); ms.position.copy(dc).add(V3(6.0, -0.6, 3.4));
  ms.castShadow = true; ms.shadow.mapSize.set(2048, 2048); ms.shadow.bias = -0.0004; ms.shadow.camera.near = 3; ms.shadow.camera.far = 20;
  LIVE.shafts.door = shaftMesh(V3(FX1 + 0.05, dc.y, 1.25), V3(-0.6, 2.2, 0.05), 0.7, 1.2, '#a8c0ff', 0.16);
  // the oil lamp on the bench, the hanging lantern, the red volcano throb through the window
  add('lamp', new THREE.PointLight(hex('#ffb860'), 5, 4.5, 1.5)).position.copy(LIVE.lampPos);
  add('lantern', new THREE.PointLight(hex('#ffc070'), 3, 4, 1.6));
  add('red', new THREE.PointLight(hex('#ff3a1a'), 0, 3.2, 1.4)).position.set((WIN.x0 + WIN.x1) / 2, FY1 - 0.4, 1.8);
  // exterior: dusk sky key, the warm door glow spilling into the lane, the lane lamp; cellar: the firelight shaft down through the broken floor
  const sk = add('sky', new THREE.DirectionalLight(hex('#5a6ac8'), 0)); sk.position.set(30, -20, 25); sk.castShadow = true; sk.shadow.mapSize.set(2048, 2048); Object.assign(sk.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 5, far: 80 }); sk.shadow.bias = -0.0005;
  const dg = add('doorGlow', new THREE.SpotLight(hex('#ff9a40'), 0, 12, 0.7, 0.6, 1.2), V3(FX1 + 4, (DOOR.y0 + DOOR.y1) / 2, 0)); dg.position.set(FX1 - 0.4, (DOOR.y0 + DOOR.y1) / 2, 1.9); dg.target.position.set(FX1 + 2.2, (DOOR.y0 + DOOR.y1) / 2, 0);
  add('laneLamp', new THREE.PointLight(hex('#ffd8a0'), 0, 8, 1.4)).position.set(FX1 + 5.55, 9, 3.1);
  const cs = add('cellar', new THREE.SpotLight(hex('#ff9a50'), 0, 6, 0.38, 0.5, 1.2), V3(TRAP.x + 0.2, TRAP.y + 0.3, -2.6)); cs.position.set(TRAP.x - 0.4, TRAP.y - 0.3, 1.6); cs.castShadow = true; cs.shadow.mapSize.set(1024, 1024); cs.shadow.camera.near = 0.5; cs.shadow.camera.far = 6;
  LIVE.shafts.cellar = shaftMesh(V3(TRAP.x - 0.05, TRAP.y, -0.05), V3(TRAP.x + 0.25, TRAP.y + 0.35, -2.58), 0.45, 0.8, '#ffb070', 0.3);
  // bar glow on the anvil
  add('bar', new THREE.PointLight(hex('#ff9a40'), 2.5, 1.6, 1.6)).position.set(ANV.x - 0.25, ANV.y - 0.1, 0.98);
}
// per variant: light levels, which live details run, the window view, the grade
const VARIANTS = {
  fire:       { fire: 1.0, win: 0, door: 0, moon: 0, lamp: 0, lantern: 0.7, red: 0, bar: 1, sparks: 1, dust: 0.2, rain: 0, doorAng: 0, season: 'night', fog: '#140a06', grade: 'warm' },
  day:        { fire: 0.8, win: 1, door: 0, moon: 0, lamp: 0, lantern: 0, red: 0, bar: 1, sparks: 1, dust: 1, rain: 0, doorAng: 0, season: 'autumn', fog: '#1a1210', grade: 'day' },
  night_rain: { fire: 0.55, win: 0, door: 1, moon: 0, lamp: 0.6, lantern: 0, red: 0, bar: 0.6, sparks: 0.5, dust: 0.2, rain: 1, doorAng: 1.35, season: 'night', fog: '#0c0a10', grade: 'night' },
  embers:     { fire: 0.14, win: 0, door: 0.9, moon: 0, lamp: 1, lantern: 0, red: 0, bar: 0, sparks: 0.1, dust: 0.1, rain: 1, doorAng: 1.5, season: 'night', fog: '#07070c', grade: 'night' },
  moon:       { fire: 0.04, win: 0, door: 0, moon: 1, lamp: 0, lantern: 0, red: 1, bar: 0, sparks: 0, dust: 0.7, rain: 0, doorAng: 1.5, season: 'red', fog: '#06070e', grade: 'moon' },
  ext_dusk:   { fire: 1.0, win: 0, door: 0, moon: 0, lamp: 0.6, lantern: 0.7, red: 0, bar: 1, sparks: 1, dust: 0, rain: 0, doorAng: 1.62, season: 'night', fog: '#2a3050', grade: 'dusk', ext: 1, sky: 1.0 },
  ext_night:  { fire: 0.8, win: 0, door: 0, moon: 0, lamp: 0.6, lantern: 0.7, red: 0, bar: 1, sparks: 1, dust: 0, rain: 1, doorAng: 0, season: 'night', fog: '#141826', grade: 'night', ext: 1, sky: 0.35 },
  cellar:     { fire: 1.0, win: 0, door: 0, moon: 0, lamp: 0, lantern: 0, red: 0, bar: 0, sparks: 0, dust: 1, rain: 0, doorAng: 0, season: 'night', fog: '#120a06', grade: 'warm', cellar: 1 },
  dawn:       { fire: 0.0, win: 0, door: 0.8, moon: 0.75, lamp: 0, lantern: 0, red: 0, bar: 0, sparks: 0, dust: 1, rain: 0, doorAng: 1.5, season: 'dawn', fog: '#2a2c30', grade: 'dawn' },
};
let VAR = VARIANTS.fire;
function setVariant(name) {
  VAR = VARIANTS[name]; FORGE.light = name;
  scene.fog.color = hex(VAR.fog);
  if (!LIVE.views[VAR.season]) LIVE.views[VAR.season] = windowView(VAR.season);
  LIVE.view.map = LIVE.views[VAR.season]; LIVE.view.needsUpdate = true;
  LIVE.doorG.rotation.z = VAR.doorAng;   // swings inward, into the forge
  LIVE.lights.moon.color = hex(name === 'dawn' ? '#c8ccd4' : '#9ab4ff'); LIVE.lights.door.color = hex(name === 'dawn' ? '#a8b0c0' : '#6a8aff'); LIVE.lights.moon.target.position.set(name === 'dawn' ? -0.8 : -1.4, name === 'dawn' ? 2.0 : 2.4, 0);
  LIVE.shafts.win.visible = VAR.win > 0; LIVE.shafts.door.visible = VAR.moon > 0 || VAR.door > 0.5;
  LIVE.shafts.door.material.uniforms.col.value = hex(name === 'dawn' ? '#c8ccd8' : '#9ab4ff'); LIVE.shafts.door.material.uniforms.op.value = VAR.moon > 0 ? 0.2 : 0.09;
  LIVE.leaves.visible = ['autumn', 'snow', 'spring'].includes(VAR.season); LIVE.leaves.material.color = hex(VAR.season === 'snow' ? '#ffffff' : VAR.season === 'spring' ? '#ffd0e0' : '#ffa030');
  LIVE.bar.visible = VAR.bar > 0; LIVE.lampFlame.forEach(m => m.visible = VAR.lamp > 0);
  LIVE.lanternGlass.material.opacity = VAR.lantern > 0 ? 0.55 : 0.5; LIVE.lanternGlass.material.color = hex(VAR.lantern > 0 ? '#ffd890' : '#2a2620');
  for (const m of LIVE.ext) m.visible = !!VAR.ext; for (const m of LIVE.cellar) m.visible = !!VAR.cellar; LIVE.shafts.cellar.visible = !!VAR.cellar;
  if (VAR.ext) { LIVE.oppWins.forEach((m, k) => m.visible = k % 3 !== 1); LIVE.extWin.material.color = hex(VAR.sky > 0.5 ? '#c88a50' : '#ffb060'); LIVE.cobM.color = hex(VAR.rain ? '#9a98a8' : '#c8bcb0'); }
  LIVE.lights.sky.intensity = 1.6 * (VAR.sky || 0); LIVE.lights.sky.visible = !!VAR.ext; LIVE.lights.doorGlow.intensity = VAR.ext ? 110 : 0; LIVE.lights.laneLamp.intensity = VAR.ext ? 14 : 0;
  LIVE.lights.cellar.intensity = VAR.cellar ? 30 : 0; LIVE.lights.cellar.visible = !!VAR.cellar;
  scene.background = hex(VAR.ext ? (VAR.sky > 0.5 ? '#2a3a70' : '#0c1020') : '#050307');
  LIVE.outM.color = hex(name === 'dawn' ? '#b0b4bc' : name === 'moon' ? '#8090c0' : '#ffffff');
}

// ---------------------------------------------------------------- live details, every frame
const noise = (t, s) => 0.5 + 0.25 * Math.sin(t * 7.3 + s) + 0.15 * Math.sin(t * 13.1 + s * 2.3) + 0.1 * Math.sin(t * 23.7 + s * 0.7);
function forgeLive(t) {
  const L = LIVE.lights, fk = VAR.fire * FORGE.fireK, fl = noise(t, 0);
  L.fire.intensity = 60 * fk * (0.82 + 0.3 * fl); L.fireP.intensity = 9 * fk * (0.8 + 0.4 * noise(t, 2)); L.fireUp.intensity = 4 * fk * (0.7 + 0.6 * noise(t, 5));
  L.fire.visible = fk > 0.3; L.fireUp.visible = fk > 0.2; L.fireP.visible = fk > 0.01;
  if (fk <= 0.3) L.fireP.intensity = 14 * fk * (0.7 + 0.5 * noise(t * 0.4, 2)); L.fireP.distance = fk > 0.3 ? 5 : 2.2;
  L.win.intensity = 140 * VAR.win; L.win.visible = VAR.win > 0;
  L.door.intensity = 80 * VAR.door; L.door.visible = VAR.door > 0;
  L.moon.intensity = 160 * VAR.moon; L.moon.visible = VAR.moon > 0;
  L.lamp.intensity = 5 * VAR.lamp * (0.92 + 0.1 * noise(t * 0.6, 9)); L.lamp.visible = VAR.lamp > 0;
  L.red.visible = false; if (VAR.red > 0) LIVE.view.color.setScalar(0.6 + 0.6 * Math.sin(t * 2.2) ** 2); else LIVE.view.color.setScalar(1);   // the volcano throb lives in the window view (a point light made a hard cel disc)
  L.bar.intensity = 2.5 * VAR.bar; L.bar.visible = VAR.bar > 0;
  // hanging lantern swings, its light follows
  const sw = 0.05 * Math.sin(t * 1.9), G2 = LIVE.lantern; G2.rotation.x = sw; G2.rotation.y = 0.6 * sw;
  const lp = G2.localToWorld(V3(0, 0, -0.44)); L.lantern.position.copy(lp); L.lantern.intensity = 3 * VAR.lantern; L.lantern.visible = VAR.lantern > 0;
  // the hammer on the nail sways a little (each strike below), the bellows breathe
  LIVE.hammer.rotation.y = 0.025 * Math.sin(t * 2.6) * Math.exp(-((t * 0.8) % 1.6));
  // coals: hot white-yellow core, orange, red, black edges; crawling flicker
  const C = LIVE.coals, col = new THREE.Color();
  for (let i = 0; i < C.info.length; i++) { const [inner, ph, sp] = C.info[i], h = clamp(inner * 1.25 * Math.max(fk, 0.12) + 0.18 * Math.sin(t * sp + ph) * Math.max(fk, 0.3) - (fk < 0.2 ? 0.25 : 0), 0, 1.2);
    if (h < 0.15) col.setRGB(0.06 + h, 0.04, 0.03); else if (h < 0.45) col.setRGB(0.45 + h, 0.06 + 0.2 * h, 0.02); else if (h < 0.8) col.setRGB(1.0, 0.3 + 0.5 * (h - 0.45), 0.05); else col.setRGB(1.0, 0.85, 0.45 + 0.3 * (h - 0.8));
    col.multiplyScalar(1.6); C.mesh.setColorAt(i, col); }
  C.mesh.instanceColor.needsUpdate = true;
  for (const [sp, a, b, x, y, z] of LIVE.flames) { const life = (t * (0.9 + a) + b) % 1, s = (0.22 + 0.25 * a) * (1 - life * 0.6) * fk;
    sp.visible = fk > 0.2; sp.position.set(x + 0.04 * Math.sin(t * 5 + a * 9), y, z + life * 0.35); sp.scale.set(s * 0.6, s * 1.3, 1); sp.material.opacity = 0.75 * (1 - life) * Math.min(1, fk * 1.2); }
  // sparks: streaks from the fire bed up into the hood, a few escaping into the room
  { const P2 = LIVE.sparks.geometry.attributes.position, ft = LIVE.fireTop, n = LIVE.sparkSeeds.length;
    for (let i = 0; i < n; i++) { const [a, b, c2, d] = LIVE.sparkSeeds[i], life = (t * (0.5 + a * 0.8) + b) % 1, on = i < n * VAR.sparks;
      const esc = d > 0.7, vx = (c2 - 0.5) * 0.8 + (esc ? 1.2 : 0), vy = (d - 0.5) * 0.9, vz = 1.6 + a * 1.4;
      const x = ft.x + vx * life + 0.05 * Math.sin(t * 9 + i), y = ft.y + vy * life, z = ft.z + vz * life - (esc ? 1.4 * life * life : 0);
      const L2 = 0.035 + 0.04 * a; if (!on || life > 0.9) { P2.setXYZ(2 * i, 0, 0, -50); P2.setXYZ(2 * i + 1, 0, 0, -50); continue; }
      P2.setXYZ(2 * i, x, y, z); P2.setXYZ(2 * i + 1, x - vx * L2 * 0.4, y - vy * L2 * 0.4, z - (vz - (esc ? 2.8 * life : 0)) * L2); }
    P2.needsUpdate = true; LIVE.sparks.visible = VAR.sparks > 0; }
  // dust: inside the window shaft (day), the door shaft (moon/dawn), and loose in the fire light
  { const P2 = LIVE.dustPts.geometry.attributes.position, n = LIVE.dustSeeds.length, [wc, wt] = LIVE.winTgt, dc = V3(FX1, (DOOR.y0 + DOOR.y1) / 2, 1.2), dt = V3(-0.6, 2.2, 0.05);
    for (let i = 0; i < n; i++) { const [a, b, c2, d] = LIVE.dustSeeds[i]; let p;
      const u = (a + t * 0.012 * (0.5 + d)) % 1, ang = b * 6.28 + t * 0.2 * (c2 - 0.5), rad = Math.sqrt(c2);
      if (i < n * 0.45 && VAR.win > 0) { p = wc.clone().lerp(wt, u); p.x += Math.cos(ang) * rad * (0.4 + 0.5 * u); p.y += 0.0; p.z += Math.sin(ang) * rad * 0.35 + 0.15; }
      else if (i < n * 0.8 && (VAR.moon > 0 || VAR.door > 0.5)) { p = dc.clone().lerp(dt, u); p.y += Math.cos(ang) * rad * (0.5 + 0.6 * u); p.z += Math.sin(ang) * rad * 0.5 + 0.2; }
      else { p = V3(FX0 + 0.5 + a * 7, FY0 + 0.5 + d * 5, 0.3 + ((b + t * 0.03) % 1) * 2.8); if (i % 3) p.set(0, 0, -50); }
      p.set(p.x + 0.03 * Math.sin(t * 0.7 + i), p.y + 0.03 * Math.cos(t * 0.5 + i), p.z + 0.02 * Math.sin(t * 0.9 + i * 1.3)); if (p.distanceTo(cam.position) < 0.9) p.set(0, 0, -50); P2.setXYZ(i, p.x, p.y, p.z); }
    P2.needsUpdate = true; LIVE.dustPts.material.opacity = 0.75 * VAR.dust; LIVE.dustPts.material.color = hex(VAR.grade === 'warm' || VAR.grade === 'night' ? '#ffb070' : '#f0f4ff'); }
  // rain beyond the door
  { const P2 = LIVE.rain.geometry.attributes.position, n = LIVE.rainSeeds.length;
    for (let i = 0; i < n; i++) { const [a, b, c2, d] = LIVE.rainSeeds[i], HH = VAR.ext ? 7 : 3.4, z = HH - ((b * HH + t * 9 * (0.8 + 0.4 * c2)) % HH), x = FX1 + 0.15 + a * (VAR.ext ? 6 : 3.0), y = VAR.ext ? -3 + d * 14 : DOOR.y0 - 1.0 + d * 3.2, L2 = 0.22;
      P2.setXYZ(2 * i, x, y, z); P2.setXYZ(2 * i + 1, x - 0.03, y + 0.02, z - L2); }
    P2.needsUpdate = true; LIVE.rain.visible = VAR.rain > 0; }
  // leaves / petals / snow outside the window
  { const P2 = LIVE.leaves.geometry.attributes.position, n = LIVE.leafSeeds.length, cx = (WIN.x0 + WIN.x1) / 2;
    for (let i = 0; i < n; i++) { const [a, b, c2] = LIVE.leafSeeds[i], u = (a + t * (VAR.season === 'snow' ? 0.08 : 0.22) * (0.6 + c2)) % 1;
      P2.setXYZ(i, cx + 1.8 - u * 3.6 + 0.1 * Math.sin(t * 3 + i), FY1 + 0.4 + b * 1.2, 2.9 - u * 2.2 + 0.15 * Math.sin(t * 2.3 + i * 1.7)); }
    P2.needsUpdate = true; }
  // steam over the barrel (light wisps always, more after a quench)
  for (const [sp, a, b] of LIVE.steam) { const life = (t * 0.25 * (0.6 + a) + b) % 1; sp.position.set(BARREL.x + 0.15 * Math.sin(t * 0.8 + a * 6) + (life * 0.3), BARREL.y + 0.1 * Math.cos(t + b * 6), 0.7 + life * 1.0);
    const s = 0.2 + life * 0.5; sp.scale.set(s, s, 1); sp.material.opacity = 0.12 * Math.sin(Math.PI * life) * (VAR.fire > 0.3 ? 1 : 0.6); sp.material.color = hex(VAR.fire > 0.3 ? '#ffc8a0' : '#a8b8d8'); }
  if (VAR.ext) { const P2 = LIVE.chimSparks.geometry.attributes.position, c0 = LIVE.chimTop;
    LIVE.chimSeeds.forEach(([a, b, c2], i) => { const life = (t * (0.4 + a * 0.5) + b) % 1, x = c0.x + (c2 - 0.5) * 0.6 + life * 1.2 + 0.1 * Math.sin(t * 6 + i), y = c0.y + (a - 0.5) * 0.6, z = c0.z + life * 3.5 * (0.6 + c2), L2 = 0.12;
      if (life > 0.8) { P2.setXYZ(2 * i, 0, 0, -50); P2.setXYZ(2 * i + 1, 0, 0, -50); } else { P2.setXYZ(2 * i, x, y, z); P2.setXYZ(2 * i + 1, x - 0.05, y, z - L2); } }); P2.needsUpdate = true; }
  if (VAR.cellar) { const P2 = LIVE.dustPts.geometry.attributes.position, n = LIVE.dustSeeds.length;
    for (let i = 0; i < n; i++) { const [a, b, c2, d] = LIVE.dustSeeds[i], u = (a + t * 0.02 * (0.5 + d)) % 1, ang = b * 6.28 + t * 0.2, rad = Math.sqrt(c2) * (0.3 + 0.4 * u); P2.setXYZ(i, TRAP.x + 0.3 * u + Math.cos(ang) * rad, TRAP.y + 0.35 * u + Math.sin(ang) * rad, -0.1 - u * 2.4); }
    P2.needsUpdate = true; LIVE.dustPts.material.color = hex('#ffc080'); LIVE.dustPts.material.opacity = 0.8; }
  LIVE.glint.material.opacity = 0.5 * Math.max(VAR.fire, 0.15) * (0.7 + 0.3 * fl);
  LIVE.grind.rotation.z = t * 0.3;
}

// ---------------------------------------------------------------- grade (per variant)
const GRADES = {
  dusk:  { bloom: 0.7, top: 'rgba(90,110,220,.3)', mid: 'rgba(140,110,160,.12)', bot: 'rgba(220,140,90,.2)', vig: 'rgba(4,4,20,.55)', f: 'saturate(0.92) contrast(1.05)' },
  warm:  { bloom: 0.8, top: 'rgba(255,150,80,.20)', mid: 'rgba(200,110,60,.10)', bot: 'rgba(120,60,40,.25)', vig: 'rgba(10,4,2,.62)', f: 'saturate(0.95) contrast(1.05)' },
  day:   { bloom: 0.7, top: 'rgba(170,200,240,.22)', mid: 'rgba(220,170,120,.10)', bot: 'rgba(160,100,70,.22)', vig: 'rgba(10,6,6,.55)', f: 'saturate(0.9) contrast(1.05) brightness(1.05)' },
  night: { bloom: 0.75, top: 'rgba(90,110,200,.25)', mid: 'rgba(150,90,80,.1)', bot: 'rgba(200,90,50,.2)', vig: 'rgba(2,2,10,.65)', f: 'saturate(0.9) contrast(1.08)' },
  moon:  { bloom: 0.75, top: 'rgba(120,150,230,.3)', mid: 'rgba(100,120,200,.15)', bot: 'rgba(80,90,160,.25)', vig: 'rgba(2,2,10,.7)', f: 'saturate(0.85) contrast(1.1)' },
  dawn:  { bloom: 0.6, top: 'rgba(190,200,215,.3)', mid: 'rgba(160,165,175,.18)', bot: 'rgba(120,120,130,.25)', vig: 'rgba(8,8,12,.4)', f: 'saturate(0.6) contrast(0.88) brightness(1.75)' },
};
function grade(seed) {
  const G3 = GRADES[VAR.grade];
  bg2.filter = 'brightness(0.62) contrast(2.8) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = G3.bloom; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, G3.top); gr.addColorStop(0.55, G3.mid); gr.addColorStop(1, G3.bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, G3.vig); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = G3.f; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}

// ---------------------------------------------------------------- test: one still per t (camera, lens, variant, Kirito shown)
const TESTS = [
  // 0 establishing wide, evening fire: hearth left, anvil, the hammer on the nail, chalk wall, door right
  { v: 'fire', cam: [V3(2.6, 0.35, 1.55), V3(-0.6, 4.6, 1.2), 17], k: true },
  // 1 c07_s001: LOW behind the anvil toward the open door, night rain, blue door light
  { v: 'night_rain', cam: [V3(-1.25, 5.3, 0.78), V3(4.0, 1.8, 1.15), 20], k: true },
  // 2 insert: the sky-iron hammer on the bent nail, fire light
  { v: 'fire', cam: [V3(0.55, 5.1, 1.95), V3(0.2, 5.94, 2.12), 50], k: false },
  // 3 day: window shaft with dust, fire on the left; view across the anvil to the hearth
  { v: 'day', cam: [V3(3.0, 1.2, 1.4), V3(-1.4, 4.6, 1.0), 20], k: false },
  // 4 embers + oil lamp + blue broken door
  { v: 'embers', cam: [V3(-2.6, 0.7, 1.5), V3(2.0, 3.4, 1.0), 19], k: false },
  // 5 moon: slab across the floor and the chalk wall, red throb in the window
  { v: 'moon', cam: [V3(-1.6, 1.0, 1.6), V3(1.4, 5.8, 1.3), 19], k: false },
  // 6 dawn: grey shaft through the broken door, dead embers
  { v: 'dawn', cam: [V3(-3.0, 5.2, 1.7), V3(1.5, 2.0, 0.6), 19], k: true },
    // 7 top-down over the anvil, lantern swinging, fire from the frame edge
  { v: 'fire', cam: [V3(0.05, 4.05, 3.35), V3(0.2, 4.3, 0.5), 18], k: false },
  // 8 forge_exterior dusk: down the lane to the orange door, sparks from the chimney
  { v: 'ext_dusk', cam: [V3(FX1 + 4.6, -5.5, 1.5), V3(FX1 - 0.5, 3.4, 2.6), 22], k: false },
  // 9 forge_exterior night rain: the warm window square and the door, from across the lane
  { v: 'ext_night', cam: [V3(FX1 + 5.6, -2.0, 1.6), V3(FX1, 2.0, 2.0), 22], k: false },
  // 10 forge_cellar: the shaft of firelight down through the broken floor, jars, the ladder
  { v: 'cellar', cam: [V3(TRAP.x + 1.3, TRAP.y - 1.25, -1.5), V3(TRAP.x - 0.3, TRAP.y + 0.9, -1.4), 18], k: false },
];
let CH;
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.max(0, Math.floor(t))), T = TESTS[i];
  if (FORGE.light !== T.v || !renderFrame.done) { setVariant(T.v); renderFrame.done = true; }
  for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = T.k;
  if (T.k) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; }
  LIVE.front.visible = T.cam[0].y > FY0 + 0.05 ? true : false; LIVE.ceil.visible = true;
  look(...T.cam); cam.updateMatrixWorld();
  forgeLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  grade(i + 1);
}
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = TESTS.length; window.READY = true;
