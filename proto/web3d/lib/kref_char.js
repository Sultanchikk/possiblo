// kref_char: Kirito redrawn in the reference body form (black stickman, oversized purple hoodie, white gloves) and faces F1..F4.
// Shared by scenes/stick_ref.js and scenes/stick_street.js via //#include lib/kref_char.js (needs CK from castKit). A test design: no film uses it yet.
// ---------------------------------------------------------------- the reference body form, Kirito's colours
const G2g = a => Array.isArray(a) ? geo(a[0], a[1]) : a;
const INK = flatM('#15121e');
const POCK = toon('#7046cc', '#4e2ea2', { rimAmt: 0 });
const HOOD = toon('#7c52dc', '#5a38b4', { rim: '#e2d0ff', rimAmt: 0.3 }), HOOD_D = toon('#6a44c4', '#4a2c9a', { rimAmt: 0.2 }), LINING = toon('#c2acf4', '#9a84d0', { rimAmt: 0 }), AGLET = toon('#d8d4e4', '#a09cb4', { rimAmt: 0 });
const JOG = toon('#4a4b52', '#303137', { rimAmt: 0.2 }), SNK = toon('#ffffff', '#c8c4dc', { rimAmt: 0 }), GLV = toon('#ffffff', '#cfcade', { rimAmt: 0 });
const BLACK = toon('#26222e', '#141218', { rimAmt: 0 });
function reshape(m, gg) { m.geometry = gg; for (const c of m.children) if (c.material && c.material.uniforms && c.material.uniforms.ink) c.geometry = gg; }
// a soft box: ellipsoid points pushed toward a rounded rectangle (superellipse) in the horizontal section, tapering a little to the hem
const softBox = (a, b, h, n, zoff) => G2g(ellipGeo(a, b, h, 32, 20, (x, y, z) => { const u = (z + h) / (2 * h), k = 0.92 + 0.08 * u;
  const sx = Math.sign(x) * Math.pow(Math.abs(x / a), n) * a, sy = Math.sign(y) * Math.pow(Math.abs(y / b), n) * b; const zz = u > 0.82 ? z - (u - 0.82) * h * 0.4 : z; return [sx * k, sy * k, zz]; }, [0, 0, zoff]));

// ---------------------------------------------------------------- four new face designs (white on the black head), three expressions each: 0 calm, 1 surprised, 2 annoyed
let EXPR = 0;
const W0 = 0, BK = 1, MR = 2, PU = 8;
function clampV(pts, lo, hi) { return pts.map(([u, v]) => [u, clamp(v, lo, hi)]); }
function bolt(F) {   // Kirito's white lightning bolt, high on the head (his signature)
  const x = -0.112, y = 0.152, s = 0.8; F.fan([[x, y + 0.05 * s], [x + 0.03 * s, y + 0.05 * s], [x + 0.012 * s, y + 0.012 * s], [x + 0.035 * s, y + 0.012 * s], [x - 0.012 * s, y - 0.05 * s], [x + 0.004 * s, y - 0.006 * s], [x - 0.018 * s, y - 0.006 * s]].reverse(), W0, 0.004); }
const FACES = [
  // F1 "ovals": tall white eyes with black pupils, floating thin brows, a small mouth
  (F, e, t) => { const lx = e === 2 ? 0.006 : 0;
    for (const sd of [-1, 1]) { const cx = sd * 0.062, cy = 0.02, rx = 0.03, ry = e === 1 ? 0.058 : 0.05, top = e === 2 ? cy + ry * 0.2 - sd * 0.0 : 1;
      F.fan(clampV(ell(cx, cy, rx, ry, 28), -1, top), W0, 0.003);
      const pr = e === 1 ? 0.009 : 0.013; F.fan(clampV(ell(cx + lx + sd * 0.004, cy - 0.006, pr, pr * 1.35, 16), -1, top - 0.003), BK, 0.0045);
      if (e === 2) F.stroke([[cx - rx * 1.1, top + 0.002 + sd * 0.004], [cx + rx * 1.1, top + 0.002 - sd * 0.004]], 0.01, 0.01, W0, 0.005);
      const by = e === 1 ? 0.12 : e === 2 ? 0.088 : 0.1, tilt = e === 2 ? -sd * 0.016 : e === 1 ? sd * 0.004 : 0;
      F.stroke(quad([cx - 0.03, by + tilt * (sd > 0 ? 1 : -1)], [cx, by + 0.012], [cx + 0.03, by - tilt * (sd > 0 ? 1 : -1)]), 0.011, 0.011, W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.026, -0.09], [0, -0.1], [0.026, -0.088]), 0.009, 0.009, W0, 0.004);
    if (e === 1) { F.fan(ell(0, -0.1, 0.017, 0.024, 18), W0, 0.003); F.fan(ell(0, -0.1, 0.011, 0.017, 18), MR, 0.0045); }
    if (e === 2) F.stroke([[-0.024, -0.096], [0.024, -0.1]], 0.009, 0.009, W0, 0.004);
    bolt(F); },
  // F2 "rings": hollow white ring eyes with white dot pupils, short thick brow blocks, a wide thin mouth
  (F, e, t) => {
    for (const sd of [-1, 1]) { const cx = sd * 0.066, cy = 0.022, r = e === 1 ? 0.04 : 0.034;
      const ring = ell(cx, cy, r, r * (e === 2 ? 0.72 : 1.08), 30); ring.push(ring[0]); ring.push(ring[1]); ring.push(ring[2]); F.stroke(ring, 0.011, 0.011, W0, 0.003);
      const pr = e === 1 ? 0.008 : 0.012; F.fan(ell(cx + sd * 0.003 + (e === 2 ? 0.008 : 0), cy - 0.004, pr, pr, 14), W0, 0.0045);
      /* annoyed: rings flatten, brows tilt down toward the nose */
      const by = e === 1 ? 0.118 : e === 2 ? 0.075 : 0.098, tl = e === 2 ? -0.014 : 0;
      F.fan([[cx - 0.026, by - 0.009], [cx + 0.026, by - 0.009], [cx + 0.024, by + 0.009], [cx - 0.024, by + 0.009]].map(([u, v]) => [u, v + (e === 2 ? (u - cx) * sd * 0.55 : 0)]), W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.05, -0.088], [0, -0.108], [0.05, -0.088]), 0.008, 0.008, W0, 0.004);
    if (e === 1) { const o = ell(0, -0.104, 0.02, 0.022, 20); o.push(o[0]); o.push(o[1]); o.push(o[2]); F.stroke(o, 0.008, 0.008, W0, 0.004); }
    if (e === 2) F.stroke(quad([-0.04, -0.1], [0, -0.096], [0.04, -0.104]), 0.008, 0.008, W0, 0.004);
    bolt(F); },
  // F3 "sly": wide eyes with a heavy flat upper lid (half-lidded calm), a purple iris with a white glint, thin brows
  (F, e, t) => {
    for (const sd of [-1, 1]) { const cx = sd * 0.066, cy = 0.016, rx = 0.038, ry = 0.036, lid = e === 1 ? cy + ry : e === 2 ? cy + ry * 0.05 : cy + ry * 0.35;
      const outer = ([u, v]) => [u, Math.min(v, lid + (u - cx) * sd * (e === 2 ? -0.25 : 0.12))];

      F.fan(ell(cx, cy, rx, ry, 30).map(outer), W0, 0.003);
      const ir = e === 1 ? 0.018 : 0.022; F.fan(ell(cx + sd * 0.004, cy - 0.006, ir, ir * 1.05, 18).map(outer).map(([u, v]) => [u, Math.min(v, lid - 0.002 + (u - cx) * sd * (e === 2 ? -0.25 : 0.12))]), PU, 0.0042);
      F.fan(ell(cx + sd * 0.004, cy - 0.006, ir * 0.5, ir * 0.55, 14).map(outer).map(([u, v]) => [u, Math.min(v, lid - 0.003)]), BK, 0.0048);
      if (e !== 2) F.fan(ell(cx + sd * 0.004 - 0.008, cy + 0.004, 0.005, 0.005, 10), W0, 0.0055);
      F.stroke([[cx - rx * 1.15, lid + 0.004 + (-rx * 1.15) * sd * (e === 2 ? -0.25 : 0.12)], [cx + rx * 1.2, lid + 0.004 + (rx * 1.2) * sd * (e === 2 ? -0.25 : 0.12)]], 0.009, 0.006, W0, 0.005);   // lid line
      const by = e === 1 ? 0.118 : e === 2 ? 0.078 : 0.094; F.stroke(quad([cx - sd * 0.032, by + (e === 2 ? -0.012 : 0)], [cx, by + 0.008], [cx + sd * 0.036, by + (e === 2 ? 0.012 : -0.004)]), 0.008, 0.004, W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.03, -0.094], [0.01, -0.1], [0.036, -0.086]), 0.008, 0.008, W0, 0.004);
    if (e === 1) { F.fan(quad([-0.026, -0.09], [0, -0.084], [0.026, -0.09], 10).concat(quad([0.022, -0.1], [0, -0.13], [-0.022, -0.1], 10)), W0, 0.003); F.fan(quad([-0.02, -0.093], [0, -0.089], [0.02, -0.093], 10).concat(quad([0.017, -0.1], [0, -0.123], [-0.017, -0.1], 10)), MR, 0.0045); }
    if (e === 2) F.stroke([[-0.03, -0.1], [0.028, -0.094]], 0.008, 0.008, W0, 0.004);
    bolt(F); },
  // F4 "minimal": two white capsule dashes for eyes, one stroke per brow, a tiny mouth; the expression lives in the dash length and the brow angle
  (F, e, t) => {
    for (const sd of [-1, 1]) { const cx = sd * 0.056, cy = 0.02, hh = e === 1 ? 0.026 : e === 2 ? 0.008 : 0.024, ww = e === 1 ? 0.016 : 0.012;
      F.fan(ell(cx, cy, ww, hh + ww * 0.6, 20), W0, 0.003);
      const by = e === 1 ? 0.11 : e === 2 ? 0.07 : 0.088, dy = e === 2 ? -sd * 0.02 * -1 : e === 1 ? 0.006 : 0.0;
      F.stroke([[cx - 0.026, by + (e === 2 ? (sd > 0 ? 0.014 : -0.014) * -1 * -1 : 0) * (sd > 0 ? -1 : 1) - (e === 1 ? 0.004 : 0)], [cx + 0.026, by + (e === 2 ? (sd > 0 ? 0.014 : -0.014) : 0) * (sd > 0 ? -1 : 1) * -1 + dy * 0]], 0.012, 0.012, W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.02, -0.084], [0, -0.094], [0.02, -0.084]), 0.008, 0.008, W0, 0.004);
    if (e === 1) F.fan(ell(0, -0.094, 0.012, 0.016, 16), W0, 0.004);
    if (e === 2) F.stroke([[-0.018, -0.09], [0.018, -0.09]], 0.008, 0.008, W0, 0.004);
    bolt(F); },
];

// ---------------------------------------------------------------- F5 "live": one parametric face whose emotions blend into each other, with blinks,
// eye darts, brow micro-moves and talk. Serious / angry / nonchalant join the brow to the eye (the brow becomes the upper lid line).
// A scene sets LIVE.tl = [[t, 'emotion'], ...] (and LIVE.talk = [[t0, t1], ...]) and uses ch.fstyle = 4.
const EMOS = {   // eo eye open, ew eye size, lt lid tilt (+ inner down), lb lower lid push, pd pupil size, lx/ly look, bY brow lift, bT brow tilt (+ inner up), bA arch,
                 // bS one brow up, join brow on the lid, he happy closed eyes, mw mouth half-width, ms smile, mo open, mk smirk, blush, sweat, tear, head hp/hyw/hr
  neutral:    { eo: 1, lb: 0.1, bA: 0.008, mw: 0.024, ms: 0.25 },
  happy:      { he: 1, bY: 0.01, bT: 0.006, bA: 0.012, mw: 0.076, gr: 1, gs: 5, ms: 1, blush: 1, hr: 0.14, hp: 0.07, hyw: 0.05 },   // user's ref: closed arc eyes, a wide toothy grin, soft blush, head tilted down
  laugh:      { he: 1, bY: 0.014, bT: 0.006, bA: 0.012, mw: 0.046, ms: 1, mo: 0.9, blush: 1, hp: -0.12, hr: -0.05 },
  surprised:  { eo: 1.32, ew: 1.06, pd: 0.62, bY: 0.032, bA: 0.016, mw: 0.022, ms: 0, mo: 0.62, hp: -0.08 },
  serious:    { eo: 0.78, join: 1, lt: 0.18, lb: 0.12, pd: 0.95, bA: 0.002, mw: 0.022, ms: -0.12, hp: 0.06 },
  angry:      { eo: 0.74, join: 1, lt: 0.55, lb: 0.18, pd: 0.82, bA: 0, mw: 0.03, ms: -0.85, mo: 0.32, hp: 0.12, hr: 0.03 },
  nonchalant: { eo: 0.5, join: 1, lt: -0.08, lb: 0.06, lx: 0.55, ly: -0.1, bA: 0.002, mw: 0.022, ms: 0.18, mk: 0.6, hr: -0.09, hyw: 0.12, hp: 0.02 },
  sad:        { eo: 0.86, lt: -0.3, lb: 0.05, ly: -0.35, bY: 0.004, bT: 0.022, bA: 0.004, mw: 0.024, ms: -0.75, tear: 1, hp: 0.16 },
  scared:     { eo: 1.26, ew: 1.04, pd: 0.48, bY: 0.026, bT: 0.016, bA: 0.006, mw: 0.032, ms: -0.45, mo: 0.36, sweat: 1, shake: 1, hp: 0.04 },
  // the "cool lazy" set: a heavy upper lid (a black lid stroke over the eye white), a wink, a wide white grin with tooth lines
  cocky:      { eo: 0.86, wink: 1, hl: 0.45, lb: 0.3, bA: 0.012, bS: 0.016, mw: 0.05, gr: 1, gs: 8, ms: 0.85, mk: 0.25, hr: 0.13, hyw: 0.06, hp: -0.04 },
  lazy:       { eo: 0.5, hl: 1, lt: -0.06, lb: 0.08, lx: 0.45, ly: -0.05, bY: -0.004, bA: 0.004, mw: 0.042, gr: 1, gs: 8, ms: 0.45, mk: 0.85, hr: -0.08, hyw: 0.1, hp: 0.03 },
  chill:      { eo: 0.62, hl: 0.85, lb: 0.18, bA: 0.006, mw: 0.058, gr: 1, gs: 5, ms: 0.6, mk: 0.1, hr: 0.05, hp: 0.0 },
  smug:       { eo: 0.6, hl: 0.75, lb: 0.22, lx: 0.35, bS: 0.018, bA: 0.006, mw: 0.05, gr: 1, gs: 8, ms: 0.6, hr: 0.1, hyw: 0.08, hp: -0.03 },
  bored:      { eo: 0.44, ew: 1.12, ex: 1.5, ecx: 1.05, ly: -0.6, pd: 0.8, nb: 1, mw: 0.036, ms: 0, mth: 1.6 },   // the flat-look ref: wide half-lidded white eyes, pupils low, no brows, a flat bar mouth
  thinking:   { eo: 0.92, lx: -0.55, ly: 0.6, bS: 0.022, bA: 0.01, mw: 0.018, ms: 0, mk: 0.7, hr: 0.08, hyw: -0.1 },
};
const EMO0 = { eo: 1, ew: 1, lt: 0, lb: 0, pd: 1, lx: 0, ly: 0, bY: 0, bT: 0, bA: 0, bS: 0, join: 0, he: 0, mw: 0.024, ms: 0, mo: 0, mk: 0, blush: 0, sweat: 0, tear: 0, shake: 0, wink: 0, hl: 0, gr: 0, gs: 0, ex: 1, nb: 0, mth: 1, ecx: 1, hp: 0, hyw: 0, hr: 0 };
const LIVE = { tl: [[0, 'neutral']], talk: [] };
const GRIN = { style: null };   // null: each emotion's own gs; a number forces one style (variant sheets)
const hsh = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const backOut = (u) => { const c = 1.6; u = clamp(u, 0, 1); return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
function emoAt(t) {   // blended parameters at time t: each change eases in over 0.3 s with a small overshoot
  const tl = LIVE.tl; let cur = Object.assign({}, EMO0, EMOS[tl[0][1]]);
  for (let i = 1; i < tl.length && tl[i][0] <= t; i++) { const nx = Object.assign({}, EMO0, EMOS[tl[i][1]]), u = backOut((t - tl[i][0]) / 0.3);
    const o = {}; for (const k in EMO0) o[k] = cur[k] + (nx[k] - cur[k]) * (k === 'gs' ? (u < 0.5 ? 0 : 1) : (k === 'join' || k === 'he' || k === 'wink' || k === 'gr') ? clamp(u, 0, 1) : u); cur = o; }
  return cur; }
function lastChange(t) { let c = -9; for (const [t0] of LIVE.tl) if (t0 <= t) c = t0; return c; }
function blinkAt(t) {   // 1 open .. 0 shut: blinks every 2-4.5 s (sometimes double), and one blink as each new emotion starts
  let b = 1; const bump = (tb) => { const d = t - tb; if (d < -0.06 || d > 0.11) return 1; return d < 0 ? 1 + d / 0.06 : d / 0.11; };
  let tb = 0.8; for (let k = 0; tb < t + 1; k++) { b = Math.min(b, bump(tb)); if (hsh(k + 0.5) < 0.22) b = Math.min(b, bump(tb + 0.24)); tb += 2.2 + 2.3 * hsh(k); }
  const lc = lastChange(t); if (lc > 0) b = Math.min(b, bump(lc + 0.04));
  return clamp(b, 0, 1); }
function dartAt(t) {   // eye darts: small jumps to a new target every 0.7-1.8 s, each jump takes ~0.05 s
  let tt = 0, k = 0, prev = [0, 0], nxt = [0, 0];
  while (true) { const dur = 0.7 + 1.1 * hsh(k * 3.1 + 7); if (tt + dur > t) break; tt += dur; k++; }
  prev = [(hsh(k * 5.3) - 0.5) * 0.5, (hsh(k * 7.9) - 0.5) * 0.35]; const pv = [(hsh((k - 1) * 5.3) - 0.5) * 0.5, (hsh((k - 1) * 7.9) - 0.5) * 0.35];
  const u = clamp((t - tt) / 0.05, 0, 1); return [pv[0] + (prev[0] - pv[0]) * u, pv[1] + (prev[1] - pv[1]) * u]; }
function talkAt(t) { for (const [a, b] of LIVE.talk) if (t >= a && t <= b) { const n = Math.abs(Math.sin(t * 13.5)) * (0.6 + 0.4 * Math.sin(t * 5.1 + 1)); return clamp(n, 0, 1); } return 0; }
const ccw = (pts) => { let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; } return a < 0 ? pts.slice().reverse() : pts; };
const scaleAbout = (pts, k) => { let cu = 0, cv = 0; for (const p of pts) { cu += p[0]; cv += p[1]; } cu /= pts.length; cv /= pts.length; return pts.map(([u, v]) => [cu + (u - cu) * k, cv + (v - cv) * k]); };
function liveHead(t) { const e = emoAt(t); return { hp: e.hp, hyw: e.hyw, hr: e.hr }; }
function liveFace(F, e0, t) {
  const e = emoAt(t), bl = blinkAt(t), dt = dartAt(t), tk = talkAt(t), shake = e.shake * 0.0022 * Math.sin(t * 61);
  const micro = 0.0018 * Math.sin(t * 2.3) + 0.0012 * Math.sin(t * 5.7 + 1) + tk * 0.004;
  for (const sd of [-1, 1]) {
    const cx = sd * 0.062 * e.ecx, cy = 0.02, rx = 0.03 * e.ew * e.ex, ry = 0.042 * e.ew * Math.max(1, e.eo), op = Math.min(e.eo, 1) * bl;
    const bot = (u) => cy - ry + e.lb * ry * 1.05 * (1 - 0.6 * Math.pow((u - cx) / rx, 2));
    const lidV = (u) => Math.min(cy + ry, cy + ry * (2 * op - 1) + (u - cx) * sd * e.lt * 0.55);
    // brow: free position, pulled onto the lid line by join
    const wk = sd < 0 ? e.wink : 0, ui = cx - sd * 0.034, uo = cx + sd * 0.036, raise = e.bS * (sd > 0 ? 1 : 0) + micro - wk * 0.014;
    const fi = 0.1 + e.bY + e.bT + raise, fo = 0.1 + e.bY - e.bT * 0.5 + raise, li = lidV(ui) + 0.004, lo = lidV(uo) + 0.004;
    const vi = fi + (li - fi) * e.join, vo = fo + (lo - fo) * e.join, vm = (vi + vo) / 2 + e.bA * (1 - e.join * 0.8);
    if (e.he > 0.5 || wk > 0.5) {   // happy closed eyes / the wink: upward arcs
      { const a = quad([cx - rx * 1.1, cy - 0.008], [cx, cy + 0.028], [cx + rx * 1.1, cy - 0.008]); F.stroke(sd > 0 ? a : a.slice().reverse(), 0.012, 0.006, W0, 0.004); }
    } else {
      const midGap = Math.min(lidV(cx), cy + ry) - bot(cx);
      if (midGap < 0.006) {   // shut: a lid line
        F.stroke(quad([cx - rx * 1.05, lidV(cx - rx) - 0.002], [cx, Math.max(bot(cx), lidV(cx)) - 0.006], [cx + rx * 1.05, lidV(cx + rx) - 0.002]), 0.01, 0.01, W0, 0.004);
      } else {
        const clip = (pts, m) => pts.map(([u, v]) => [u, clamp(v, bot(u) + m, lidV(u) - m)]);
        F.fan(clip(ell(cx + shake, cy, rx, ry, 30), 0), W0, 0.003);
        const pr = 0.0135 * e.pd * e.ew, px = cx + shake + clamp(e.lx + dt[0], -1, 1) * rx * 0.45, py = cy - 0.004 + clamp(e.ly + dt[1], -1, 1) * ry * 0.4;
        F.fan(clip(ell(px, py, pr, pr * 1.25, 18), 0.0015).map(([u, v]) => [clamp(u, cx - rx * 0.9, cx + rx * 0.9), v]), BK, 0.0045);
        if (midGap > 0.02) F.fan(clip(ell(px - pr * 0.35, py + pr * 0.45, pr * 0.34, pr * 0.34, 10), 0.002), W0, 0.0056);
        if (e.hl > 0.05) { const lw = 0.004 + 0.009 * e.hl, us = Array.from({ length: 9 }, (_, i) => cx - rx * 1.02 + i / 8 * rx * 2.04);   // heavy upper lid: a black band along the lid line
          F.stroke(us.map(u => [u, Math.min(lidV(u), cy + ry * Math.sqrt(Math.max(0, 1 - Math.pow((u - cx) / (rx * 1.02), 2)))) - lw * 0.35]), lw, lw * 0.7, BK, 0.006); }
      }
    }
    if (e.nb < 0.5) F.stroke(quad([ui, vi], [cx, vm], [uo, vo]), 0.014, 0.0085, W0, 0.0042);
    if (e.join > 0.5 && e.he < 0.5) F.stroke([[ui, li - 0.002], [uo, lo - 0.002]], 0.011, 0.008, W0, 0.0041);   // fill the seam: brow and eye read as one shape
    if (e.blush > 0.05) F.fan(ell(sd * 0.092, -0.044, 0.03 * e.blush, 0.012 * e.blush, 18), 5, 0.0035);
    if (e.tear > 0.3 && sd > 0) { const k = (t * 0.7) % 1; F.fan(ell(cx + 0.012, cy - ry - 0.012 - k * 0.04, 0.006, 0.009, 12), 4, 0.005); }
  }
  if (e.sweat > 0.3) { const sx = 0.118, sy = 0.1 - ((t * 0.25) % 1) * 0.03; F.fan([[sx, sy + 0.02], ...ell(sx, sy, 0.011, 0.013, 14).filter(([u, v]) => v < sy + 0.004)], 4, 0.005); }
  // mouth
  const my = -0.098, w = e.mw, ms = e.ms, mo = clamp(e.mo + tk * 0.42, 0, 1.2);
  const L = [-w, my + ms * 0.016 + e.mk * 0.014], R = [w, my + ms * 0.016 - e.mk * 0.004];
  if (e.gr > 0.5) {   // the big grin; GRIN.style picks the look (0 open + teeth band + tongue, 1 clean white crescent, 2 crescent + one line,
                     // 3 fat closed smile, 4 open smirk, 5 cat smile, 6 open laugh without teeth, 7 upper teeth showing). Tooth lines read creepy (user 2026-12-12).
    const st = GRIN.style ?? Math.round(e.gs), mk = st === 4 ? 0.9 : e.mk, gw = w * (st === 4 ? 1.0 : st === 5 ? 0.75 : 1.28);
    const yL = my + 0.022 + mk * 0.016, yR = my + 0.022 - mk * 0.004, cU = my + 0.008 - ms * 0.008, cD = my - (0.078 + mo * 0.02) * (0.55 + 0.45 * ms) * (st === 4 ? 0.75 : 1);
    const bez = (y0, c, y1, u) => { const q = (1 - u / gw) / 2; return (1 - q) * (1 - q) * y1 + 2 * q * (1 - q) * c + q * q * y0; };   // y at x = u on a curve from (-gw, y0) to (gw, y1)
    const upY = (u) => bez(yL, cU, yR, u), loY = (u) => bez(yL, cD, yR, u);
    const N = 16, xs = Array.from({ length: N }, (_, i) => -gw + i / (N - 1) * 2 * gw), up = xs.map(u => [u, upY(u)]), lo = xs.map(u => [u, loY(u)]).reverse(), shape = ccw(up.concat(lo));
    const band = (h0, h1) => { const tb = xs.map(u => [u * 0.8, upY(u * 0.8) - 0.003]); F.fan(ccw(tb.concat(tb.map(([u, v]) => [u, v - (h0 + h1 * (1 - Math.pow(u / (gw * 0.8), 2)))]).reverse())), W0, 0.0052); };
    const tongue = () => F.fan(ell(mk * 0.01, loY(0) + 0.016, gw * 0.42, 0.012, 18).map(([u, v]) => [u, Math.max(v, loY(u) + 0.006)]), 3, 0.0054);
    if (st === 1 || st === 2) { F.fan(shape, W0, 0.0035); if (st === 2) F.stroke(xs.slice(1, -1).map(u => [u * 0.92, upY(u * 0.92) + (loY(u * 0.92) - upY(u * 0.92)) * 0.42]), 0.0055, 0.0055, BK, 0.0048); }
    else if (st === 3) { const c = quad([-gw, yL + 0.004], [0, my - 0.05 * ms], [gw, yR + 0.004], 18); F.stroke(c, 0.012, 0.012, W0, 0.004);
      for (const [x0, y0, sd] of [[-gw, yL + 0.004, -1], [gw, yR + 0.004, 1]]) F.stroke(quad([x0 - sd * 0.006, y0 + 0.012], [x0 + sd * 0.004, y0 + 0.004], [x0 - sd * 0.002, y0 - 0.008], 6), 0.006, 0.004, W0, 0.0041); }
    else if (st === 5) { for (const sd of [-1, 1]) F.stroke(quad([0, my + 0.004], [sd * gw * 0.5, my - 0.03], [sd * gw, my + 0.006], 10), 0.009, 0.009, W0, 0.004); }
    else if (st === 8) {   // smug: a lopsided closed smirk, one corner pulled up with a dimple hook
      const c = quad([-gw * 0.75, my - 0.004], [gw * 0.15, my - 0.024], [gw, my + 0.022], 16); F.stroke(c, 0.008, 0.012, W0, 0.004);
      F.stroke(quad([gw - 0.004, my + 0.032], [gw + 0.01, my + 0.024], [gw + 0.006, my + 0.01], 6), 0.004, 0.007, W0, 0.0041); }
    else if (st === 9) {   // smug cat: a lopsided ":3", the raised side bigger
      F.stroke(quad([-gw * 0.7, my - 0.002], [-gw * 0.35, my - 0.022], [0, my - 0.002], 10), 0.008, 0.008, W0, 0.004);
      F.stroke(quad([0, my - 0.002], [gw * 0.5, my - 0.03], [gw * 1.05, my + 0.02], 12), 0.008, 0.01, W0, 0.004); }
    else if (st === 10) {  // smug, a little open on the raised side only (dark inside, no teeth)
      const a = [-gw * 0.7, my - 0.002], b = [gw, my + 0.024], top = quad(a, [gw * 0.2, my - 0.008], b, 14), bot = quad(b, [gw * 0.45, my - 0.04], [gw * 0.05, my - 0.012], 10);
      const sh2 = ccw(top.concat(bot)); F.fan(scaleAbout(sh2, 1.15), W0, 0.0035); F.fan(sh2, MR, 0.0045); F.stroke(quad(a, [-gw * 0.3, my - 0.008], [gw * 0.05, my - 0.01], 8), 0.008, 0.008, W0, 0.0046); }
    else if (st === 11) {  // "heh": short flat line, a sharp raised corner, a tiny cheek line above it
      F.stroke([[-gw * 0.55, my - 0.006], [gw * 0.45, my - 0.008], [gw * 0.85, my + 0.012]], 0.009, 0.009, W0, 0.004);
      F.stroke(quad([gw * 0.95, my + 0.03], [gw * 1.08, my + 0.02], [gw * 1.02, my + 0.006], 6), 0.004, 0.006, W0, 0.0041); }
    else { F.fan(shape, W0, 0.0035); F.fan(scaleAbout(shape, 0.84), MR, 0.0045);
      if (st === 0 || st === 4) band(0.012, 0.006); if (st === 7) band(0.02, 0.012); if (st !== 7) tongue(); }

  } else if (mo < 0.08) F.stroke(quad(L, [0, my - ms * 0.02 + e.mk * 0.004], R), 0.0095 * e.mth, 0.0095 * e.mth, W0, 0.004);
  else {
    const up = quad(L, [0, my + 0.004 + mo * 0.016 * (1 - Math.min(1, Math.abs(ms))) - Math.max(ms, 0) * 0.008 + Math.max(-ms, 0) * 0.014], R, 12), lo = quad(R, [0, my - mo * 0.052 - Math.max(ms, 0) * 0.014], L, 12);
    const sh = ccw(up.concat(lo));
    F.fan(scaleAbout(sh, 1.2), W0, 0.003); F.fan(sh, MR, 0.0045);
    if (mo > 0.4 && ms > 0.3) { const ty = my - mo * 0.04 - Math.max(ms, 0) * 0.01; F.fan(ell(0, ty, w * 0.45, 0.009, 14).map(([u, v]) => [u, Math.max(v, my - mo * 0.052)]), 3, 0.0052); }
  }
  bolt(F);
}
FACES.push(liveFace);

// ---------------------------------------------------------------- F6 "dot face" (user 2026-12-13 ref sheet): solid cream eye dots without pupils, thin cream brows and mouth
// One preset per emotion; eye: dot / arc (closed happy) / ring (shocked) / squint ("> <"); lid = flat cut from the top (0 none .. 1 shut), lt = lid tilt (+ inner side lower)
const DOTC = 14;   // cream (FM 14 #e8e2d8)
const DOTS = {
  serious:    { eye: 'dot', lid: 0.5, lt: 0.12, lidLine: 1, mouth: 'line', mw: 0.034, solid: 1 },
  smile:      { eye: 'dot', mouth: 'curve', mw: 0.045, mc: 0.02 },
  laugh:      { eye: 'arc', mouth: 'open', mw: 0.046, mo: 0.04, hp: 0.06 },
  surprised:  { eye: 'dot', er: 0.9, brow: [0.098, -0.006, 0.01], mouth: 'o', mw: 0.013, mh: 0.018 },
  shocked:    { eye: 'ring', brow: [0.112, -0.008, 0.012], mouth: 'o', mw: 0.017, mh: 0.028, sweat: 1, hp: 0.04 },
  angry:      { eye: 'dot', lid: 0.36, lt: 0.5, brow: [0.062, 0.03, -0.004], mouth: 'line', mw: 0.03, ma: -0.004, hp: -0.04 },
  sad:        { eye: 'dot', er: 0.92, brow: [0.068, -0.022, 0.004], mouth: 'curve', mw: 0.03, mc: -0.016, hp: -0.08 },
  worried:    { eye: 'dot', brow: [0.074, -0.024, 0.006], mouth: 'wavy', mw: 0.032, hr: -0.05 },
  determined: { eye: 'dot', lid: 0.24, lt: 0.4, brow: [0.06, 0.036, -0.006], mouth: 'smirk', mw: 0.036, hp: -0.04 },
  smug:       { eye: 'dot', lid: 0.52, lt: -0.1, lidLine: 1, mouth: 'smirk', mw: 0.038, hr: 0.08, hyw: 0.06 },
  kind:       { eye: 'dot', brow: [0.084, -0.008, 0.012], mouth: 'curve', mw: 0.05, mc: 0.022, blush: 1, hr: 0.05 },
  cry:        { eye: 'cry', brow: [0.07, -0.022, 0.004], mouth: 'curve', mw: 0.03, mc: -0.018, tear: 1, hp: -0.06 },
};
const DOT = { emo: 'serious' };   // user 2026-12-13: Kirito uses ONLY these 12 emotions from now on (the approved sheet, stick_dots.js)
function dotHead(ch) { const p = DOTS[(ch && ch.dotEmo) || DOT.emo] || DOTS.serious; return { hp: p.hp || 0, hyw: p.hyw || 0, hr: p.hr || 0 }; }
function ringPts(cx, cy, rx, ry, n) { const o = ell(cx, cy, rx, ry, n); o.push(o[0], o[1], o[2]); return o; }
function dotFace(F, e0, t, ch) {
  const p = DOTS[(ch && ch.dotEmo) || DOT.emo] || DOTS.serious, C = DOTC, LW = 0.017;   // sizes measured on the user's sheet: eye dot r 0.13 head-R, eyes at +-0.31 R, brows 0.33 R long, lines 0.07 R thick
  const bl = blinkAt(t + ((ch && ch.blinkOff) || 0)), R = 0.031 * (p.er || 1), cy = 0.01;
  for (const sd of [-1, 1]) { const cx = sd * 0.07;
    let kind = p.eye; if (kind === 'cry') kind = sd < 0 ? 'squint' : 'dot';
    if (kind === 'arc') F.stroke(quad([cx - R * 1.15, cy - 0.006], [cx, cy + 0.026], [cx + R * 1.15, cy - 0.006], 12), LW, LW, C, 0.004);
    else if (kind === 'squint') { const A = [cx + sd * R * 1.2, cy + 0.024], B = [cx - sd * R * 1.1, cy], Cc = [cx + sd * R * 1.2, cy - 0.024], seg = (a, b) => Array.from({ length: 7 }, (_, i) => [a[0] + (b[0] - a[0]) * i / 6, a[1] + (b[1] - a[1]) * i / 6]);   // "> <": two even strokes, round ends (user: the end was thin)
      F.stroke(seg(A, B), LW, LW, C, 0.004); F.stroke(seg(B, Cc), LW, LW, C, 0.004); for (const q of [A, B, Cc]) F.fan(ell(q[0], q[1], LW * 0.5, LW * 0.5, 12), C, 0.0041); }
    else if (kind === 'ring') { F.stroke(ringPts(cx, cy, R * 1.25, R * 1.32, 30), 0.012, 0.012, C, 0.004); F.fan(ell(cx, cy, R * 0.52, R * 0.56, 18), C, 0.0045); }
    else {   // the dot, cut by the lid; blinks squash it to a line
      const ry = R * 1.08, lid = p.lid || 0, open = Math.max(0.0, bl);
      const lidAt = (u) => cy + ry - 2 * ry * lid + (u - cx) * sd * -(p.lt || 0) * 0.6;
      if (open < 0.25) F.stroke([[cx - R, cy - ry * 0.3], [cx + R, cy - ry * 0.3]], LW, LW, C, 0.004);
      else { const pts = ell(cx, cy, R, ry, 30).map(([u, v]) => [u, cy - ry + (v - cy + ry) * open]).map(([u, v]) => [u, Math.min(v, lidAt(u))]);
        F.fan(ccw(pts), C, 0.004);
        if (p.lidLine) F.stroke([[cx - R * 1.45, lidAt(cx - R * 1.45) + 0.003], [cx + R * 1.45, lidAt(cx + R * 1.45) + 0.003]], LW, LW, C, 0.0042); } }
    if (p.brow) { const [by, tilt, arch] = p.brow, ui = cx - sd * 0.036, uo = cx + sd * 0.039;   // tilt + : inner end lower (angry); - : inner end higher (sad)
      F.stroke(quad([ui, by + 0.008 - tilt], [cx, by + 0.008 + arch - tilt * 0.1], [uo, by + 0.008 + tilt * 0.4]), LW * 1.05, LW * 0.9, C, 0.0042); }
    if (p.blush) F.fan(ell(sd * 0.104, -0.042, 0.022, 0.009, 16), 5, 0.0035);
    if (p.tear && sd < 0) { const k = (t * 0.6) % 1; F.fan(ccw([[cx + 0.004, cy - 0.036 - k * 0.03 + 0.024], ...ell(cx + 0.004, cy - 0.036 - k * 0.03, 0.012, 0.015, 14).filter(([u, v]) => v < cy - 0.036 - k * 0.03 + 0.004)]), 4, 0.005); }
  }
  if (p.sweat) F.fan(ccw([[0.14, 0.11], ...ell(0.14, 0.082, 0.014, 0.017, 14).filter(([u, v]) => v < 0.086)]), 4, 0.005);
  const my = -0.098, w = p.mw * 1.35, tk = talkAt(t);
  const m = tk > 0.15 && (p.mouth === 'line' || p.mouth === 'curve' || p.mouth === 'smirk') ? 'talk' : p.mouth;
  if (m === 'line' && p.solid) { F.stroke(Array.from({ length: 9 }, (_, i) => [-w + i / 8 * 2 * w, my]), LW, LW, C, 0.0044); for (const u of [-w, w]) F.fan(ell(u, my, LW * 0.5, LW * 0.5, 12), C, 0.0045); }   // serious: a whole even bar (it rendered broken)
  else if (m === 'line') F.stroke([[-w, my + (p.ma || 0)], [w, my - (p.ma || 0) * 0.3]], LW, LW, C, 0.004);
  else if (m === 'curve') { const c = p.mc; F.stroke(quad([-w, my + c * 0.55], [0, my - c * 0.75], [w, my + c * 0.55], 14), LW, LW, C, 0.004); }
  else if (m === 'smirk') F.stroke(quad([-w * 0.75, my - 0.002], [w * 0.15, my - 0.018], [w, my + 0.016], 14), LW * 0.9, LW * 1.1, C, 0.004);
  else if (m === 'wavy') F.stroke(Array.from({ length: 17 }, (_, i) => { const u = -w + i / 16 * 2 * w; return [u, my + 0.006 * Math.sin(i / 16 * Math.PI * 4)]; }), LW * 0.85, LW * 0.85, C, 0.004);
  else if (m === 'o') { F.fan(ell(0, my, p.mw * 1.15 + 0.006, p.mh * 1.15 + 0.006, 24), C, 0.004); F.fan(ell(0, my, p.mw * 1.15 - 0.005, p.mh * 1.15 - 0.005, 24), BK, 0.0046); }
  else if (m === 'open' || m === 'talk') { const d = m === 'open' ? p.mo : 0.012 + tk * 0.02, ww = m === 'open' ? w : w * 0.75;
    const top = [[-ww, my + 0.012], [ww, my + 0.012]], bot = quad([ww, my + 0.012], [0, my - d * 1.4], [-ww, my + 0.012], 16);
    F.fan(ccw(top.concat(bot.slice(1, -1))), C, 0.004); }
  bolt(F);   // Kirito's signature bolt stays
}
FACES.push(dotFace);   // FACES[5]

CK.CAST.kref = { s: 1, skin: () => BLACK, top: () => HOOD, pant: () => JOG, shoe: () => SNK, handMat: () => GLV, cuff: () => HOOD_D, cuffAt: 0.06, forearm: () => HOOD, handK: 1.45, face0: 'normal, level, smile',
  D: { headR: 0.275, torso: 0.47, neck: 0.12, ua: 0.27, fa: 0.26, th: 0.38, sh: 0.38, rA: 0.034, rL: 0.04, wk: 0.92, shW: 0.205, hipW: 0.045, ank: 0.075 },   // reference proportions: head ~28 % of the height on a long thin neck, legs a little thicker than the bare forearms
  drawFace(F, G2, t, ch) { FACES[ch.fstyle](F, EXPR, t); },
  build(ch, k) { const T = k.D.torso;
    // a real hoodie on a slim boy: loose body that falls straight over the hips (no seat drawn), oversized and solid like a tee: no hem band, falls straight to below the hips, soft shoulders
    const BOT = -0.21, hh = (T - BOT) / 2;
    // oversized but the boy inside is thin: flat front-to-back, straight sides that widen a little from the shoulders down to the hem (a soft trapezoid, no barrel)
    reshape(ch.o.chest, G2g(ellipGeo(0.148, 0.28, hh, 32, 24, (x, y, z) => { const u = (z + hh) / (2 * hh), n = 0.55;
      const zn = Math.min(1, Math.abs(z / hh)), cyl = u < 0.8 ? 0.8 / Math.max(Math.sqrt(1 - zn * zn), 1e-3) : 1;   /* straight sides and a flat hem below the shoulders */
      const xc = Math.min(1, Math.abs(x * cyl / 0.148)), yc = Math.min(1, Math.abs(y * cyl / 0.28));
      const sx = Math.sign(x) * Math.pow(xc, n) * 0.148, sy = Math.sign(y) * Math.pow(yc, n) * 0.28;
      const top = u > 0.86 ? lerp(1, 0.9, (u - 0.86) / 0.14) : 1, kx = lerp(1.0, 0.86, u) * top * (u < 0.8 ? 0.8 : 1), ky = lerp(1.0, 0.8, u) * top * (u < 0.8 ? 0.8 : 1);
      const zz = u > 0.84 ? z - (u - 0.84) * hh * 0.5 : z; return [sx * kx, sy * ky, zz]; }, [0, 0, BOT + hh])));
    reshape(ch.o.pelvis, G2g(ellipGeo(0.085, 0.11, 0.08)));   // hidden under the hoodie; only the leg tops show below the hem
    // hoodie as in the user's reference: full baggy sleeves to the wrist with a ribbed cuff, the hood lying as a thick collar round the neck with a light lining,
    // long drawstrings with tips, a big kangaroo pocket with slanted side openings
    for (const sn of ['L', 'R']) { const D = k.D, w = k.wk;   /* the cast resets every mesh scale each frame: change the geometry, not the scale */
      reshape(ch.o['ua' + sn], G2g(capsuleGeo(D.ua, D.rA * 1.5 * w, D.rA * 1.45 * w)));             // upper sleeve
      reshape(ch.o['fa' + sn], G2g(capsuleGeo(D.fa - 0.085, D.rA * 1.45 * w, D.rA * 1.35 * w)));     // lower sleeve, loose
      reshape(ch.o['cf' + sn], G2g(capsuleGeo(0.045, D.rA * 1.22 * w, D.rA * 1.18 * w)));             // ribbed cuff at the wrist
      const sd = sn === 'L' ? 1 : -1; CK.attach(ch, 'chest', k.E3(0.06, 0.06, 0.056, HOOD, k.ol), [-0.004, sd * (k.D.shW - 0.008), T - 0.078]); }   // soft dropped shoulder
    { const sh = new THREE.Shape(); sh.moveTo(-0.112, 0); sh.lineTo(0.112, 0); sh.lineTo(0.112, 0.07); sh.lineTo(0.075, 0.165); sh.lineTo(-0.075, 0.165); sh.lineTo(-0.112, 0.07); sh.closePath();
      const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: false }); pg.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); pg.computeVertexNormals();
      CK.attach(ch, 'chest', M(pg, POCK, 0.004), [0.124, 0, BOT + 0.07], Ry(-0.03)); 
      const ln = (pts) => CK.attach(ch, 'chest', M(G2g(tubeGeo(pts.map(q => V3(0.0158, q[0], q[1])), 0.0032, 5)), INK, 0), [0.124, 0, BOT + 0.07], Ry(-0.03));
      ln([[-0.112, 0], [0.112, 0], [0.112, 0.07], [0.075, 0.165], [-0.075, 0.165], [-0.112, 0.07], [-0.112, 0], [0.11, 0]]);   // pocket outline
      for (const sd of [-1, 1]) ln([[sd * 0.098, 0.064], [sd * 0.063, 0.152]]); }   // slanted hand openings                                                                                          // kangaroo pocket
    CK.attach(ch, 'neck', k.E3(0.08, 0.15, 0.07, HOOD, k.ol * 0.8), [-0.085, 0, -0.03], Ry(-0.45));                                                               // hood bulk on the back
    { const ring = (R, rz, lift) => Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283, c = Math.cos(a); return V3(0.012 + R * c, R * 1.18 * Math.sin(a), lift + (c > 0 ? -0.05 * c : -0.03 * c) * rz); });
      CK.attach(ch, 'neck', M(G2g(tubeGeo(ring(0.1, 1, -0.008), 0.038, 12)), HOOD, 0.005), [0, 0, 0]);                                                            // the hood bunched round the neck
      CK.attach(ch, 'neck', M(G2g(tubeGeo(ring(0.07, 1, 0.004), 0.016, 8)), LINING, 0.002), [0, 0, 0]); }                                                       // lining showing inside
    for (const sd of [-1, 1]) { CK.attach(ch, 'chest', k.E3(0.005, 0.006, 0.085, GLV, 0.002), [0.112, sd * 0.034, T * 0.66]);                                     // drawstrings
      CK.attach(ch, 'chest', k.E3(0.007, 0.008, 0.016, AGLET, 0.002), [0.112, sd * 0.034, T * 0.66 - 0.095]); }                                                   // tips
  } };



// ---------------------------------------------------------------- "kflat": the proportions of the user's 2026-12-13 reference (a tall thin stickman in a long boxy hoodie):
// a big round head on a short thin neck, a straight narrow hoodie to the crotch (a little narrower than the head), long thin sleeves with the hands at the hem,
// small black mitten hands, thin dark-grey legs, small black shoes. Purple hoodie, Kirito's bolt. Face: the live face (fstyle 4), 'bored' by default.
// kflat hands: 'mitten' = the sleeve end painted black (default, every normal shot); 'real' = real black wrist + fingers (close-ups of holding, lifting, using fingers)
function kflatHands(ch, mode) { const real = mode === 'real';
  for (const sn of ['L', 'R']) { const H = ch.hands[sn]; if (!H._g0) continue;
    reshape(ch.o['fa' + sn], real ? H._slvLong : H._slvShort); H._tip.visible = !real; H._tip.traverse(c => c.visible = !real);
    reshape(H.palm, H._g0.palm); H.f.flat().forEach((m, i) => reshape(m, H._g0.f[i])); H.th.forEach((m, i) => reshape(m, H._g0.th[i]));
    for (const m of [H.palm, ...H.f.flat(), ...H.th]) { m.visible = real; m.traverse(c => c.visible = real); } }
  ch.handMode = mode; }

CK.CAST.kflat = { s: 1, skin: () => BLACK, top: () => HOOD, pant: () => JOG, shoe: () => BLACK, handMat: () => BLACK, forearm: () => HOOD, handK: 1.0, face0: 'normal, level, smile',
  // measured on the ref in head diameters (Hd = 0.42 m): height ~5 Hd, hoodie 2.3 Hd (hem to shoulder), legs below the hem 1.8 Hd, hoodie 0.8-0.87 Hd wide,
  // the head sits almost on the shoulders (the neck shows only inside the hood opening), sleeves hug the body, hands end at the hem, legs 0.18 Hd thick, nearly touching
  D: { headR: 0.21, torso: 0.8, neck: 0.1, ua: 0.42, fa: 0.4, th: 0.375, sh: 0.37, rA: 0.026, rL: 0.036, wk: 1, shW: 0.138, hipW: 0.046, ank: 0.07 },
  drawFace(F, G2, t, ch) { FACES[ch.fstyle ?? 5](F, EXPR, t, ch); },   // default: the approved dot face F6
  build(ch, k) { const T = k.D.torso, BOT = -0.1, hh = (T - BOT) / 2, AX = 0.122, AY = 0.178, FX = AX * Math.pow(0.6, 0.38);   // FX/FY: the real half depth / width of the box
    reshape(ch.o.chest, G2g(ellipGeo(AX, AY, hh, 32, 24, (x, y, z) => { const u = (z + hh) / (2 * hh), n = 0.38;   // a straight box, a touch wider at the hem, rounded shoulders
      const zn = Math.min(1, Math.abs(z / hh)), cyl = u < 0.9 ? 0.6 / Math.max(Math.sqrt(1 - zn * zn), 1e-3) : 1;
      const xc = Math.min(1, Math.abs(x * cyl / AX)), yc = Math.min(1, Math.abs(y * cyl / AY)), sx = Math.sign(x) * Math.pow(xc, n) * AX, sy = Math.sign(y) * Math.pow(yc, n) * AY;
      const fl = 1.04 - 0.08 * u, shd = u > 0.9 ? 0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.9) / 0.1, 2))) : 1;
      return [sx * shd, sy * fl * shd, z]; }, [0, 0, BOT + hh])));
    reshape(ch.o.pelvis, G2g(ellipGeo(0.07, 0.09, 0.07)));
    reshape(ch.o.neck, G2g(capsuleGeo(k.D.neck + 0.06, 0.021, 0.021)));   // a thin black neck stick, clearly visible between the hood and the head (ref)
    CK.attach(ch, 'chest', k.E3(0.03, 0.07, 0.06, BLACK, 0), [0.03, 0, T - 0.03]);   // the dark hood opening behind the neck
    for (const sn of ['L', 'R']) { const D = k.D;
      reshape(ch.o['ua' + sn], G2g(capsuleGeo(D.ua, 0.05, 0.048)));
      // hands (user 2026-12-13): by default no hand, the sleeve's end is just "painted black" (a black tip of the same thickness, continuing the arm);
      // in close-ups where he holds or uses something, kflatHands(ch, 'real') shows the real black wrist and fingers
      const H = ch.hands[sn]; H._g0 = { palm: H.palm.geometry, f: H.f.flat().map(m => m.geometry), th: H.th.map(m => m.geometry) };
      H._slvShort = G2g(capsuleGeo(D.fa - 0.115, 0.048, 0.046)); H._slvLong = G2g(capsuleGeo(D.fa - 0.03, 0.048, 0.045));
      reshape(ch.o['fa' + sn], H._slvShort);
      const tip = M(G2g(capsuleGeo(0.085, 0.0445, 0.042)), BLACK, k.ol); ch.o['fa' + sn].add(tip); tip.position.set(0, 0, D.fa - 0.118); H._tip = tip;
      const sd = sn === 'L' ? 1 : -1; CK.attach(ch, 'chest', k.E3(0.054, 0.054, 0.056, HOOD, k.ol), [0.034, sd * D.shW, T - 0.06]);   // shoulder caps sit over the body edge
    }
    kflatHands(ch, 'mitten');
    // pocket: 0.47 Hd wide, 0.34 Hd tall, a darker patch with slanted openings, ink-lined
    { const sh = new THREE.Shape(); sh.moveTo(-0.088, 0); sh.lineTo(0.088, 0); sh.lineTo(0.088, 0.085); sh.lineTo(0.058, 0.138); sh.lineTo(-0.058, 0.138); sh.lineTo(-0.088, 0.085); sh.closePath();
      const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false }); pg.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); pg.computeVertexNormals();
      const at = [FX * 1.03 + 0.002, 0, BOT + 0.07]; CK.attach(ch, 'chest', M(pg, POCK, 0.003), at);
      const ln = (pts) => CK.attach(ch, 'chest', M(G2g(tubeGeo(pts.map(q => V3(0.0095, q[0], q[1])), 0.0026, 5)), INK, 0), at);
      ln([[-0.088, 0], [0.088, 0], [0.088, 0.085], [0.058, 0.138], [-0.058, 0.138], [-0.088, 0.085], [-0.088, 0], [0.086, 0]]); }
    // hood: a big hood behind the lower half of the head (its edges frame the neck from the front), lying on the upper back with a V seam
    CK.attach(ch, 'chest', k.E3(0.07, 0.13, 0.17, HOOD, k.ol), [-FX + 0.02, 0, T - 0.04]);
    for (const sd of [-1, 1]) CK.attach(ch, 'chest', M(G2g(tubeGeo([V3(-FX - 0.05, sd * 0.08, T + 0.04), V3(-FX - 0.045, 0, T - 0.14)], 0.003, 5)), INK, 0));
    { const ring = Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283, c = Math.cos(a); return V3(0.012 + 0.07 * c, 0.088 * Math.sin(a), c > 0 ? -0.075 * c : 0.07 * -c); });
      CK.attach(ch, 'chest', M(G2g(tubeGeo(ring, 0.028, 10)), HOOD, 0.004), [0, 0, T - 0.005]); }   // the hood edge: dips low in front (the neck shows), rises at the back
    for (const sd of [-1, 1]) { CK.attach(ch, 'chest', M(G2g(tubeGeo([V3(FX + 0.008, sd * 0.026, T - 0.07), V3(FX + 0.012, sd * 0.03, T - 0.24)], 0.0045, 5)), GLV, 0.0015));
      CK.attach(ch, 'chest', k.E3(0.008, 0.008, 0.016, GLV, 0.0015), [FX + 0.012, sd * 0.03, T - 0.25]); }
  } };

// kflatEgg (test, user 2026-12-13 "форма лица как тут"): the same Kirito with a longer, inverted-egg head: a fuller cranium, a narrower jaw.
// The face is drawn on the sphere and bent by the same function, so the features stay on the surface.
const eggSq = (R) => (x, y, z) => { const zn = z / R, k = 0.955 + 0.075 * zn - 0.05 * Math.max(0, -zn) * Math.max(0, -zn); return [x * k, y * k, z * 1.16]; };
CK.CAST.kflatEgg = Object.assign({}, CK.CAST.kflat, { headSq: eggSq(CK.CAST.kflat.D.headR),
  drawFace(F, G2, t, ch) { FACES[ch.fstyle ?? 5](F, EXPR, t, ch); const f = eggSq(R_HEAD); for (const v of F.vs) { const [x, y, z] = f(v.x, v.y, v.z); v.set(x, y, z); } } });

const D0 = CK.CAST.kref.D, arm = D0.ua + D0.fa, hz = (D0.th + D0.sh) * 0.985 + 0.125, shZ = hz + D0.torso - 0.06, hl = (z, h) => z - h + 0.8;
const RELAX = [0.25, 0.12, 0.14, 0.17, 0.2];   /* relaxed, nearly straight fingers (a tight curl reads as a claw from the front) */
const IDLE = CK.P0({ hz, LHr: 0.9, RHr: 0.9, LF: [0.01, 0.052], RF: [-0.01, -0.052], LHc: RELAX, RHc: RELAX, LH: [0.03, D0.shW + 0.085, hl(shZ - arm * 0.93, hz)], RH: [0.03, -D0.shW - 0.085, hl(shZ - arm * 0.93, hz)] });
