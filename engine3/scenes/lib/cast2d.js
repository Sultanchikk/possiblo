// The film cast on the approved stick-figure rig (kirito2d_hoodie.js): same body, same head, other clothes, hair and faces.
// Each character reads at a glance by SILHOUETTE (hair / build / outline of the clothes) and ONE colour ACCENT.
//
//   drawCast(g, x, y, s, opts)   same call as drawKiritoHoodie: x,y = head centre of a standard adult (px), s = px per head radius.
//     opts.who:    'kirito' | 'dex' | 'nana' | 'referee' | ...  (CAST below)
//     opts.age:    years (sets proportions and height; feet stay on the same ground line as a standard adult)
//     opts.outfit: per character (CAST[who].outfits); default = the first one
//     opts.face:   a shot-table face string ("rage, frown, teeth") or a FACES key; opts.faceOver still wins
//     everything else goes to the rig unchanged (pose, pose2, mix, turn, back, gait, phase, gest, tilt, lean, out, ...)
//   groundY(y, s) = the sole line of a standard adult drawn at (y, s): use it to stand characters of any age on one floor.
//   CAST[who] = { name, accent, height, outfits, ... } for scenes and QA.
import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { FACES } from '/scenes/lib/kirito2d.js';
import { PROPS } from '/scenes/lib/cast_props.js'; import * as DET from '/scenes/lib/rig_detail.js';

// ---------------------------------------------------------------- colour helpers
const hx2 = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const shade = (h, f) => { const c = hx2(h).map(v => Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
export const rgba = (h, a) => `rgba(${hx2(h).join(',')},${a})`;
/** clothes colours for the rig: top colour h, trousers p */
export const cloth = (h, p = '#2c3040', extra = {}) => Object.assign({ h, hL: shade(h, 0.2), hS: shade(h, -0.28), hD: shade(h, -0.45), lining: shade(h, -0.62), accent: h,
  fold: 'rgba(20,10,30,0.42)', rib: 'rgba(20,10,30,0.35)', pants: p, pantsL: shade(p, 0.16), pantsS: shade(p, -0.25), pantsD: shade(p, -0.42), cel: 'rgba(25,10,40,0.34)' }, extra);
const SKIN = { skin: '#2f2643', skinL: '#4a3f66', skinS: '#1d1729' };   // every character is the same black stickman
const INK = '#0d0814';

// ---------------------------------------------------------------- ages: proportions of the same rig
// total height in head radii = 1 + (footY-1)*bodyK + 0.06 + headK; a standard adult (bodyK 0.95, headK 1) is 7.33
const GG0 = 1 + 5.55 * 0.95 + 0.06;
export function ageRig(age) {
  if (age == null || age >= 17) return { kid: false, bodyK: 0.95, headK: 1, f: 1 };
  if (age >= 15) return { kid: false, bodyK: 0.9, headK: 1.02, f: 0.985 };          // 15-16: the 18 rig, slightly smaller
  if (age >= 12) return { kid: false, bodyK: 0.8, headK: 1.07, f: 0.965 };          // 12-14: shorter body, bigger head, rounder
  return { kid: true, bodyK: 0.66, headK: 1.1, f: 1 };                              // child
}
const groundOf = R => 1 + ((R.kid ? 6.45 : 6.55) - 1) * R.bodyK + 0.06;
export const groundY = (y, s) => y + GG0 * s;

// ---------------------------------------------------------------- faces: shot-table strings -> head params
// "eyes, brows, mouth" e.g. "rage, frown, teeth" (angry faces draw the zigzag mouth, see parseFace); specials handled by costumes: wrap, bandaged, tears
const EYES = { normal: {}, happy: { eyes: 'happy' }, blink: { blink: true }, closed: { blink: true }, rage: { cut: 0.5, squint: 0.3, vein: true } };
const BROWS = { level: { cut: 0.22 }, frown: { cut: 0.42, squint: 0.15 }, raised: { cut: -0.04, browLift: 0.07 }, sad: { cut: -0.22 } };
const MOUTHS = ['none', 'dash', 'smile', 'smirk', 'frown', 'grim', 'o', 'shout', 'snarl', 'teeth', 'zigzag'];
export function parseFace(str, base = {}) {
  if (!str) return { F: Object.assign({}, base), tags: [] };
  if (FACES[str]) return { F: Object.assign({}, base, FACES[str]), tags: [] };
  // positional like the shot tables: eyes, brows, mouth, then specials (wrap, bandaged, tears, ...); a lone special is fine too
  const parts = String(str).split(',').map(t => t.trim()).filter(Boolean), F = Object.assign({}, base), tags = [];
  const [e, b, m] = parts; let i = 0;
  if (EYES[e]) { i = 1; } if (i === 1 && BROWS[b]) { Object.assign(F, BROWS[b]); i = 2; } if (i === 2 && MOUTHS.includes(m)) { F.mouth = m; i = 3; }
  if (EYES[e]) { if (e === 'rage') Object.assign(F, { cut: Math.max(F.cut ?? 0, 0.5), squint: 0.3, vein: true }); else Object.assign(F, EYES[e]); }
  for (const p of parts.slice(i)) { if (BROWS[p] && i < 2) Object.assign(F, BROWS[p]); else if (MOUTHS.includes(p)) F.mouth = p; else tags.push(p); }
  if (F.mouth === undefined) F.mouth = 'grim';
  if (e === 'rage' || F.mouth === 'teeth' || F.mouth === 'snarl') F.mouth = 'zigzag';   // anger = a clean zigzag mouth on every character (user rule, docs/STYLE.md)
  return { F, tags };
}

// ---------------------------------------------------------------- shared drawing bits
/** hair as one shape on the ball head, drawn over it. front / side = outlines in polar points [angle, radius, sharp]
 *  (angle 0 = straight up, + = toward the face side; radius in head radii; sharp = a tip, else a smooth valley).
 *  The two outlines are blended by the head turn and mirrored to the facing side. Both must have the same number of points.
 *  The hairline (bottom edge across the forehead) is the last closing curve, at hairY (head radii above the centre). */
export function hairShape(g, H, { front, side, col = '#120d18', sheen = 'rgba(255,255,255,0.25)', hairY = 0.62, back, k = 1 }) {
  const { hx, hy, hr, T } = H, d = T >= 0 ? 1 : -1, at = Math.min(1, Math.abs(T) * 1.25);
  const src = H.back && back ? back : null;
  const pts = (src || front).map((p, i) => { const q = src ? p : side[i]; const a = src ? p[0] : p[0] + (q[0] - p[0]) * at, r = src ? p[1] : p[1] + (q[1] - p[1]) * at;
    const aa = H.back ? -a * d : a * d; const rr = r > 1 ? 1 + (r - 1) * k : r; return [hx + Math.sin(aa) * rr * hr, hy - Math.cos(aa) * rr * hr, p[2]]; });
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { const p = pts[i]; if (p[2] || i === pts.length - 1) g.lineTo(p[0], p[1]); else { const n = pts[i + 1]; g.quadraticCurveTo(p[0], p[1], (p[0] + n[0]) / 2, (p[1] + n[1]) / 2); } }
    const L = pts[pts.length - 1], F0 = pts[0], pk = hx + d * at * 0.45 * hr;
    if (H.back) g.quadraticCurveTo(hx, hy + 0.2 * hr, F0[0], F0[1]);
    else { g.quadraticCurveTo((L[0] + pk) / 2, hy - (hairY + 0.12) * hr, pk, hy - (hairY - 0.1) * hr); g.quadraticCurveTo((pk + F0[0]) / 2, hy - (hairY + 0.12) * hr, F0[0], F0[1]); }
    g.closePath(); };
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  path(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
  g.save(); path(); g.clip();   // a highlight streak along every blade (from its root toward the tip) and a dark parting line
  const cx = hx, cy = hy - hr * 0.2;
  pts.forEach(p => { if (!p[2]) return; const mx = cx + (p[0] - cx) * 0.45, my = cy + (p[1] - cy) * 0.45;
    g.strokeStyle = sheen; g.lineWidth = hr * 0.06; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx + (p[0] - mx) * 0.5 - d * hr * 0.06, my + (p[1] - my) * 0.5, p[0] - (p[0] - mx) * 0.18, p[1] - (p[1] - my) * 0.18); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = hr * 0.022; g.beginPath(); g.moveTo(mx + d * hr * 0.12, my + hr * 0.1); g.lineTo(p[0] + d * hr * 0.04, p[1] + hr * 0.12); g.stroke(); });
  // strands: fine lines from the crown out to the outline (light and dark), a soft top light, a darker hairline
  for (let i = 0; i < pts.length - 1; i++) for (const t of [0, 0.33, 0.66]) { const a = pts[i], b = pts[i + 1], ex = a[0] + (b[0] - a[0]) * t, ey = a[1] + (b[1] - a[1]) * t, j = i * 3 + t * 3;
    g.strokeStyle = j % 2 ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.3)'; g.lineWidth = hr * 0.014; g.beginPath(); g.moveTo(cx + (ex - cx) * 0.25, cy + (ey - cy) * 0.25 + hr * 0.1); g.quadraticCurveTo(cx + (ex - cx) * 0.6 - d * hr * 0.05, cy + (ey - cy) * 0.6, cx + (ex - cx) * 0.95, cy + (ey - cy) * 0.95); g.stroke(); }
  { const rg = g.createRadialGradient(hx - hr * 0.3, hy - hr * 1.1, 0, hx - hr * 0.3, hy - hr * 1.1, hr * 1.3); rg.addColorStop(0, 'rgba(255,255,255,0.16)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(hx - hr * 2, hy - hr * 2.5, hr * 4, hr * 3); }
  g.restore(); g.restore();
}

/** a boxing glove in the rig's hand frame (+y out of the cuff, hs = hand scale). Built like the hero glove (hero_one_inch.js):
 *  padded fist dome, thumb along the side, palm seam, long cuff with a hook-and-loop strap, white wrist tape under it. */
export function drawGloveHand(g, hs, side, far, col = '#c0141f', o = {}) {
  const dk = shade(col, -0.45), lt = shade(col, 0.3), tape = o.tape ?? '#f3efe6', u = hs;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const OLw = u * 0.055;
  // wrist tape (shows between the bare forearm and the cuff)
  g.beginPath(); g.roundRect(-0.19 * u, -0.12 * u, 0.38 * u, 0.16 * u, 0.04 * u); g.fillStyle = far ? '#a9a3ae' : tape; g.fill(); g.strokeStyle = INK; g.lineWidth = OLw * 0.7; g.stroke();
  g.strokeStyle = 'rgba(90,80,100,0.45)'; g.lineWidth = u * 0.012; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-0.18 * u, (-0.08 + k * 0.05) * u); g.lineTo(0.18 * u, (-0.06 + k * 0.05) * u); g.stroke(); }
  // cuff + fist
  const body = () => { g.beginPath(); g.moveTo(-0.24 * u, 0.02 * u); g.lineTo(0.24 * u, 0.02 * u); g.lineTo(0.27 * u, 0.3 * u);
    g.bezierCurveTo(0.36 * u, 0.36 * u, 0.38 * u, 0.62 * u, 0.3 * u, 0.78 * u); g.bezierCurveTo(0.2 * u, 0.92 * u, -0.2 * u, 0.92 * u, -0.3 * u, 0.78 * u);
    g.bezierCurveTo(-0.38 * u, 0.62 * u, -0.36 * u, 0.36 * u, -0.27 * u, 0.3 * u); g.closePath(); };
  body(); const gr = g.createLinearGradient(-0.35 * u * side, 0, 0.35 * u * side, 0); gr.addColorStop(0, far ? dk : lt); gr.addColorStop(0.45, far ? shade(col, -0.3) : col); gr.addColorStop(1, dk); g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip();
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(-0.4 * u, 0.02 * u, 0.8 * u, 0.06 * u);                                   // cuff edge shadow
  // hook-and-loop strap with a white label
  g.beginPath(); g.roundRect(-0.3 * u, 0.1 * u, 0.6 * u, 0.15 * u, 0.03 * u); g.fillStyle = shade(col, -0.15); g.fill(); g.strokeStyle = rgba(dk, 0.9); g.lineWidth = u * 0.015; g.stroke();
  g.fillStyle = far ? '#b9b3bd' : '#f4efe8'; g.fillRect(-0.09 * u, 0.13 * u, 0.18 * u, 0.09 * u);
  // thumb along the side, palm seam (stitches)
  g.beginPath(); g.moveTo(side * 0.32 * u, 0.36 * u); g.bezierCurveTo(side * 0.4 * u, 0.5 * u, side * 0.34 * u, 0.66 * u, side * 0.16 * u, 0.64 * u); g.bezierCurveTo(side * 0.08 * u, 0.6 * u, side * 0.12 * u, 0.45 * u, side * 0.2 * u, 0.34 * u);
  g.fillStyle = rgba(lt, far ? 0.15 : 0.35); g.fill(); g.strokeStyle = rgba(dk, 0.95); g.lineWidth = u * 0.018; g.stroke();
  g.strokeStyle = 'rgba(255,220,205,0.55)'; g.lineWidth = u * 0.008; g.setLineDash([u * 0.025, u * 0.02]); g.beginPath(); g.moveTo(-side * 0.28 * u, 0.4 * u); g.bezierCurveTo(-side * 0.3 * u, 0.6 * u, -side * 0.2 * u, 0.8 * u, 0, 0.85 * u); g.stroke(); g.setLineDash([]);
  // top light: specular band on the knuckle dome
  if (!far) { g.strokeStyle = 'rgba(255,240,235,0.75)'; g.lineWidth = u * 0.035; g.beginPath(); g.moveTo(-side * 0.26 * u, 0.5 * u); g.quadraticCurveTo(-side * 0.24 * u, 0.78 * u, -side * 0.05 * u, 0.84 * u); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(-side * 0.2 * u, 0.7 * u, 0.025 * u, 0.06 * u, side * 0.4, 0, 7); g.fill(); }
  g.restore(); body(); g.strokeStyle = INK; g.lineWidth = OLw; g.stroke();
  g.restore();
}

/** short trunks drawn on the body hook (boxers): waistband over the hem line + side stripe; rig shorts colours come from col.sh* */
function trunksBand(g, C, band, stripe) {
  const { pathPts, sw, tw, out } = C; C.map('XK');
  pathPts([[-sw + 0.04 + tw, 2.98], [sw - 0.04 - tw, 2.98], [sw - 0.0 - tw, 3.3], [-sw + tw, 3.3]], false); g.fillStyle = band; g.fill(); out();
  if (stripe) { C.map('XF'); for (const k of [3.04, 3.14]) C.stroke([[-sw + 0.1, k], [sw - 0.1, k]], C.IL * 1.1, stripe); }
}


// ---------------------------------------------------------------- costume detail helpers (STYLE "Maximum detail"; references: film/blindfold_boxing/cast_refs.md)
// all take the rig's costume ctx C and front-surface coords (u across the chest, v down the body, head radii)
const stF = (g, C, pts, col = 'rgba(255,255,255,0.3)', smooth = true) => { C.map('XF'); if (pts.every(p => C.VIS(p[0]))) DET.stitch(g, pts.map(p => C.P(...p)), C.s, col, smooth); };
/** a sewn button: rim, 2 or 4 thread holes, a glint */
function button(g, C, u, v, r = 0.045, col = '#e8dcc4', holes = 2) { C.map('XF'); if (!C.VIS(u)) return; const [bx, by] = C.P(u, v), R = r * C.s;
  g.beginPath(); g.arc(bx, by, R, 0, 7); g.fillStyle = col; g.fill(); C.out(C.IL * 0.7);
  g.beginPath(); g.arc(bx, by, R * 0.72, 0, 7); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = R * 0.12; g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.55)'; const o = R * 0.3; for (const [dx, dy] of holes === 4 ? [[-o, -o], [o, -o], [-o, o], [o, o]] : [[-o, 0], [o, 0]]) { g.beginPath(); g.arc(bx + dx, by + dy, R * 0.14, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(bx - R * 0.42, by - R * 0.45, R * 0.2, 0, 7); g.fill(); }
/** a front zip: dark tape, interlocking metal teeth, the pull near the top */
function zipper(g, C, u, v0, v1, metal = '#cfcbd4') { if (C.back || !C.VIS(u)) return; C.map('XF'); C.stroke([[u, v0], [u, v1]], C.IL * 2.6, 'rgba(0,0,0,0.55)');
  const n = Math.max(4, Math.round((v1 - v0) / 0.05)); g.save(); g.strokeStyle = metal; g.lineWidth = C.IL * 0.75; g.lineCap = 'butt';
  for (let i = 0; i < n; i++) { const [a, b] = C.P(u, v0 + (i + 0.5) * (v1 - v0) / n), w = 0.032 * C.s * (i % 2 ? 1 : -1); g.beginPath(); g.moveTo(a, b); g.lineTo(a + w, b); g.stroke(); } g.restore();
  const [px, py] = C.P(u, v0 + 0.06); g.beginPath(); g.roundRect(px - 0.032 * C.s, py, 0.064 * C.s, 0.17 * C.s, 0.02 * C.s); g.fillStyle = metal; g.fill(); C.out(C.IL * 0.6);
  g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(px - 0.012 * C.s, py + 0.08 * C.s, 0.024 * C.s, 0.06 * C.s); }
/** a patch pocket with topstitching, optional flap + button */
function patchPocket(g, C, u0, u1, v0, v1, col, { flap = false, btn = null, stitch = 'rgba(255,255,255,0.3)' } = {}) { C.map('XF'); if (!C.VIS((u0 + u1) / 2)) return;
  C.pathPts([[u0, v0], [u1, v0], [u1 - 0.01, v1], [u0 + 0.01, v1]], false); g.fillStyle = col; g.fill(); C.out(C.IL * 0.9);
  DET.stitch(g, [C.P(u0 + 0.04, v0 + 0.05), C.P(u0 + 0.04, v1 - 0.04), C.P(u1 - 0.04, v1 - 0.04), C.P(u1 - 0.04, v0 + 0.05)], C.s, stitch, false);
  if (flap) { C.map('XF'); C.pathPts([[u0 - 0.02, v0 - 0.04], [u1 + 0.02, v0 - 0.04], [u1, v0 + 0.1], [(u0 + u1) / 2, v0 + 0.14], [u0, v0 + 0.1]], false); g.fillStyle = shade(col, -0.06); g.fill(); C.out(C.IL * 0.9);
    if (btn) button(g, C, (u0 + u1) / 2, v0 + 0.08, 0.03, btn); } }
/** texture + shading on a garment part the costume draws itself (coat skirts): call right after filling its path */
const texPart = (g, C, kind) => DET.tex(g, kind, C.x, C.y, C.s);
/** cable-knit twists down a sweater front */
function cables(g, C, col) { C.map('XF'); for (const u of [-0.42, 0.42]) { if (!C.VIS(u)) continue; for (let v = 1.6; v < C.hemTop - 0.1; v += 0.16) { C.stroke([[u - 0.07, v], [u + 0.07, v + 0.16]], C.IL * 1.1, col); C.stroke([[u + 0.07, v], [u - 0.07, v + 0.16]], C.IL * 0.6, 'rgba(255,255,255,0.12)'); } C.stroke([[u - 0.1, 1.55], [u - 0.1, C.hemTop]], C.IL * 0.7, col); C.stroke([[u + 0.1, 1.55], [u + 0.1, C.hemTop]], C.IL * 0.7, col); } C.map('XK'); }

// ---------------------------------------------------------------- the cast
// DEX: the rival. Silhouette = a sharp swept-back quiff (the only spiky head in the film) and a broader, regular build.
// Accent = RED: red gloves at every age, red trunks, a red track jacket outside the ring.
const DEX_RED = '#c0141f';
// sharp swept-back quiff: a tall blade off the forehead, two smaller blades behind it (front view: a crest with points to both sides)
const dexHair = H => hairShape(_g, H, { col: '#1a1220', sheen: 'rgba(255,70,70,0.55)', hairY: 0.5, k: 0.82,
  front: [[1.3, 0.97], [1.05, 1.12], [0.85, 1.62, 1], [0.6, 1.25], [0.3, 1.86, 1], [0.08, 1.3], [-0.25, 1.78, 1], [-0.48, 1.25], [-0.8, 1.55, 1], [-1.05, 1.12], [-1.3, 0.97]],
  side:  [[1.05, 0.97], [0.8, 1.2], [0.35, 1.95, 1], [0.15, 1.35], [-0.35, 1.9, 1], [-0.55, 1.3], [-0.95, 1.7, 1], [-1.15, 1.25], [-1.45, 1.42, 1], [-1.7, 1.1], [-2.0, 0.96]],
  back:  [[-1.3, 0.97], [-1.05, 1.12], [-0.8, 1.5, 1], [-0.55, 1.22], [-0.25, 1.65, 1], [0.0, 1.25], [0.3, 1.7, 1], [0.5, 1.22], [0.8, 1.5, 1], [1.05, 1.12], [1.3, 0.97]] });
let _g = null;   // the current canvas for head helpers that take (H) only

const NANA_TEAL = '#2b8a83';
// cardigan knit: faint vertical ribs on the front panels and a ribbed hem
function knitRibs(g, C) { C.map('XF'); for (let k = -5; k <= 5; k++) { if (k === 0) continue; const u = k * 0.14; if (!C.VIS(u)) continue; C.stroke([[u, 2.15], [u, C.hemTop]], C.IL * 0.6, 'rgba(5,30,30,0.18)'); } C.map('XK'); }
function nanaBun(g, H, onTop) { const { hx, hy, hr, T, back } = H; if (back && !onTop) return; const d = T >= 0 ? 1 : -1, at = Math.abs(T), bx = hx - (back ? -d : d) * at * hr * 0.3, by = hy - hr * (back ? 0.55 : 0.88 - at * 0.1), br = hr * 0.38;
  g.save(); g.beginPath(); g.arc(bx, by, br, 0, 7); g.fillStyle = '#bdb7c4'; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
  g.strokeStyle = '#8e8899'; g.lineWidth = hr * 0.03; for (const a of [-0.4, 0.5, 1.5, 2.6]) { g.beginPath(); g.arc(bx, by, br * 0.62, a, a + 1.5); g.stroke(); }
  g.strokeStyle = '#d7b46a'; g.lineWidth = hr * 0.03; g.beginPath(); g.moveTo(bx - br * 0.8, by - br * 0.6); g.lineTo(bx + br * 0.5, by + br * 0.2); g.stroke(); g.restore(); }   // a hairpin
// grey hair pulled into a round bun on top, round glasses on a cord, optional hearing aids
function nanaHead(g, H) { const { hx, hy, hr, T, back } = H, d = T >= 0 ? 1 : -1, at = Math.abs(T), o = H.opts || {};
  const HAIR = '#c9c4cf', HAIRS = '#8e8899', HAIRL = '#ece8f0';
  g.save(); g.lineJoin = 'round';
  // soft perm: hair hugs the skull, puffs out over the ears, parted on one side and swept back; the bun sits behind (headBack)
  const sh = -T * 0.5, P = (a, r) => [hx + Math.sin(a + sh) * r * hr, hy - Math.cos(a + sh) * r * hr];
  const hairPath = () => { g.beginPath(); const a0 = back ? -2.3 : -1.95, a1 = back ? 2.3 : 1.95; g.moveTo(...P(a0, 0.96));
    for (let i = 0; i <= 30; i++) { const a = a0 + (a1 - a0) * i / 30, side = Math.abs(Math.abs(a) - 1.45) < 0.45 ? 0.1 * Math.cos((Math.abs(a) - 1.45) / 0.45 * Math.PI / 2) : 0;
      g.lineTo(...P(a, 1.05 + side + 0.015 * Math.sin(i * 2.1))); }
    if (back) g.quadraticCurveTo(hx, hy + hr * 0.45, ...P(a0, 0.96));
    else { const px = hx + (0.25 + d * at * 0.35) * hr, py = hy - hr * 0.72; g.quadraticCurveTo(hx + (0.75 + d * at * 0.3) * hr, hy - hr * 0.4, px, py); g.quadraticCurveTo(hx - (0.35 - d * at * 0.3) * hr, hy - hr * 0.42, ...P(a0, 0.96)); }
    g.closePath(); };
  hairPath(); g.fillStyle = HAIR; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
  g.save(); hairPath(); g.clip(); const px = hx + (0.25 + d * at * 0.35) * hr, py = hy - hr * 0.72;
  g.fillStyle = 'rgba(110,100,125,0.35)'; g.beginPath(); g.ellipse(hx - d * hr * 0.2, hy + hr * 0.35, hr * 1.1, hr * 0.7, 0, 0, 7); g.fill();          // shade low on the sides
  g.strokeStyle = HAIRS; g.lineWidth = hr * 0.03;
  for (let k = 0; k < 6; k++) { const sx = back ? hx + (k - 2.5) * 0.3 * hr : px + (k - 2.5) * 0.12 * hr, sy = back ? hy - hr * 0.95 : py - hr * 0.02;   // strands swept from the part to the back
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx - (k - 2.5) * 0.22 * hr - d * at * 0.3 * hr, hy - hr * 0.85, hx + (k - 2.5) * 0.38 * hr - d * at * 0.5 * hr, hy + (back ? 0.4 : -0.05) * hr + Math.abs(k - 2.5) * 0.15 * hr); g.stroke(); }
  g.strokeStyle = HAIRL; g.lineWidth = hr * 0.06; g.beginPath(); g.moveTo(px - hr * 0.1, py - hr * 0.12); g.quadraticCurveTo(hx - hr * 0.35, hy - hr * 1.0, hx - hr * 0.7, hy - hr * 0.55); g.stroke();
  g.restore();
  // hearing aids: beige, behind the ear, a thin clear tube over the top of it
  const drawAids = () => { if (o.hearingAids) for (const sd of [-1, 1]) { const lon = sd * Math.PI / 2 + T * Math.PI / 2, vis = back ? Math.cos(lon) < 0.15 : Math.cos(lon) > -0.15; if (!vis) continue;
    const ex = hx + Math.sin(lon) * hr * 0.97, ey = hy + hr * 0.02, fw = Math.max(0.35, Math.abs(Math.sin(lon)) < 0.5 ? 1 : 0.6);
    g.fillStyle = '#e2b386'; g.beginPath(); g.ellipse(ex - Math.sign(Math.sin(lon) || sd) * hr * 0.04, ey, hr * 0.1 * fw, hr * 0.19, -sd * 0.25, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.75; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(ex - hr * 0.02, ey - hr * 0.07, hr * 0.02, hr * 0.04, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(230,240,255,0.85)'; g.lineWidth = hr * 0.022; g.beginPath(); g.moveTo(ex, ey - hr * 0.14); g.quadraticCurveTo(ex + Math.cos(lon) * hr * 0.12 * (back ? -1 : 1), ey - hr * 0.2, ex + Math.cos(lon) * hr * 0.1 * (back ? -1 : 1), ey - hr * 0.02); g.stroke(); }
  };
  if (back) { // glasses cord across the back of the neck
    g.strokeStyle = '#b89a5a'; g.lineWidth = hr * 0.025; g.beginPath(); g.moveTo(hx - hr * 0.9, hy + hr * 0.1); g.quadraticCurveTo(hx, hy + hr * 1.25, hx + hr * 0.9, hy + hr * 0.1); g.stroke(); drawAids(); nanaBun(g, H, true); g.restore(); return; }
  // glasses: two round lenses on the eye line, gold rims, a glint; temples run back to the cord
  const eyeX = sd => { if (at > 0.8) return T * 0.55; const lon = sd * 0.38 + T * 0.9; return Math.sin(lon) * 0.83; };
  const ey = hy + hr * 0.06, lr = hr * 0.21;
  for (const sd of [-1, 1]) { if (at > 0.8 && sd * T < 0) continue; const ex = hx + eyeX(sd) * hr, fs = at > 0.8 ? 0.55 : Math.max(0.45, Math.cos(sd * 0.38 + T * 0.9));
    g.beginPath(); g.ellipse(ex, ey, lr * fs, lr, 0, 0, 7); g.fillStyle = 'rgba(200,225,255,0.14)'; g.fill(); g.strokeStyle = INK; g.lineWidth = hr * 0.075; g.stroke(); g.strokeStyle = '#d7b46a'; g.lineWidth = hr * 0.035; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = hr * 0.03; g.beginPath(); g.ellipse(ex, ey, lr * fs * 0.7, lr * 0.7, 0, -2.4, -1.7); g.stroke(); }
  if (at <= 0.8) { const l = hx + eyeX(-1) * hr, r = hx + eyeX(1) * hr; g.strokeStyle = '#d7b46a'; g.lineWidth = hr * 0.035; g.beginPath(); g.moveTo(l + lr * 0.6, ey - lr * 0.3); g.quadraticCurveTo((l + r) / 2, ey - lr * 0.6, r - lr * 0.6, ey - lr * 0.3); g.stroke(); }
  if (at > 0.2) { g.strokeStyle = '#d7b46a'; g.lineWidth = hr * 0.03; g.beginPath(); g.moveTo(hx + (at > 0.8 ? T * 0.55 * hr - d * lr * 0.55 : eyeX(-d) * hr - d * lr * 0.5), ey - lr * 0.2); g.lineTo(hx - d * hr * 0.6, ey - hr * 0.06); g.stroke(); }   // temple arm
  g.strokeStyle = '#b89a5a'; g.lineWidth = hr * 0.022; for (const sd of [-1, 1]) { if (at > 0.8 && sd === d) continue; const cx = at > 0.8 ? hx - d * hr * 0.6 : hx + sd * hr * (0.93 - at * 0.3) - d * at * hr * 0.3;   // cord drops behind the jaw
    g.beginPath(); g.moveTo(cx, ey - hr * 0.04); g.quadraticCurveTo(cx - sd * hr * 0.06, hy + hr * 0.6, cx - sd * hr * 0.15, hy + hr * 0.95); g.stroke(); }
  drawAids();
  g.restore();
}

const REF_BLUE = '#a9c6e6';
// a tiny seeded random (same as K.rnd, without importing the engine)
export function rnd(seed) { let a = (seed * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// bald dome with a grey horseshoe of hair round the back and sides, a thick grey moustache
function refHead(g, H) { const { hx, hy, hr, T, back } = H, d = T >= 0 ? 1 : -1, at = Math.abs(T), GR = '#b8b3bd', GRS = '#7f7a88';
  g.save(); g.lineJoin = 'round';
  const sh = -T * 0.5, P = (a, r) => [hx + Math.sin(a + sh) * r * hr, hy - Math.cos(a + sh) * r * hr];
  const band = (a0, a1) => { g.beginPath(); g.moveTo(...P(a0, 0.97)); for (let i = 0; i <= 16; i++) g.lineTo(...P(a0 + (a1 - a0) * i / 16, 1.06 + 0.02 * Math.sin(i * 2.3)));
    g.lineTo(...P(a1, 0.84)); for (let i = 16; i >= 0; i--) g.lineTo(...P(a0 + (a1 - a0) * i / 16, 0.82)); g.closePath(); g.fillStyle = GR; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.8; g.stroke(); };
  if (back) { g.save(); g.beginPath(); g.arc(hx, hy, hr * 1.06, 0, 7); g.clip(); g.beginPath(); g.moveTo(hx - hr * 1.1, hy - hr * 0.15); g.quadraticCurveTo(hx, hy - hr * 0.3, hx + hr * 1.1, hy - hr * 0.15);   // horseshoe round the back, low
    g.lineTo(hx + hr * 1.1, hy + hr * 0.45); g.quadraticCurveTo(hx, hy + hr * 0.62, hx - hr * 1.1, hy + hr * 0.45); g.closePath(); g.fillStyle = GR; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.8; g.stroke();
    g.strokeStyle = GRS; g.lineWidth = hr * 0.02; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(hx + k * hr * 0.22, hy - hr * 0.18); g.lineTo(hx + k * hr * 0.24, hy + hr * 0.4); g.stroke(); } g.restore(); }
  else { if (at < 0.85 || d < 0) band(-2.1, -1.35); if (at < 0.85 || d > 0) band(1.35, 2.1); if (at > 0.3) band(-d * 2.6, -d * 1.4); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(hx - hr * 0.2, hy - hr * 0.72, hr * 0.28, hr * 0.1, -0.2, 0, 7); g.fill();   // shiny dome
  if (!back) { const mx = hx + (at > 0.8 ? T * 0.5 : Math.sin(T * 0.9) * 0.7) * hr, my = hy + hr * 0.35, mw = hr * 0.4 * (1 - 0.35 * at);   // moustache over the mouth
    g.beginPath(); g.moveTo(mx - mw, my + hr * 0.16); g.quadraticCurveTo(mx - mw * 0.75, my - hr * 0.12, mx, my - hr * 0.08); g.quadraticCurveTo(mx + mw * 0.75, my - hr * 0.12, mx + mw, my + hr * 0.16); g.quadraticCurveTo(mx + mw * 0.5, my + hr * 0.04, mx, my + hr * 0.07); g.quadraticCurveTo(mx - mw * 0.5, my + hr * 0.04, mx - mw, my + hr * 0.16); g.closePath();
    g.fillStyle = GR; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.6; g.stroke(); g.strokeStyle = GRS; g.lineWidth = hr * 0.015; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(mx + k * mw * 0.3, my - hr * 0.04); g.lineTo(mx + k * mw * 0.35, my + hr * 0.04); g.stroke(); } }
  g.restore(); }
// four simple haircuts for fans (seeded): short crop, cap, long, none
function fanHair(g, H) { const k = (H.opts && H.opts._dyn && H.opts._dyn.hair) || 0; if (k === 0) return;
  const { hx, hy, hr, T, back } = H, d = T >= 0 ? 1 : -1, at = Math.abs(T); g.save();
  if (k === 1) { const sh = -T * 0.5; g.beginPath(); g.arc(hx, hy, hr * 1.04, Math.PI + 0.25 + sh, -0.25 + sh); g.closePath(); g.fillStyle = H.opts._dyn.col.h; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();   // cap with a brim
    if (!back) { g.beginPath(); g.ellipse(hx + d * at * hr * 0.6, hy - hr * 0.28, hr * (0.55 + at * 0.25), hr * 0.12, 0, 0, 7); g.fill(); g.stroke(); } }
  else if (k === 2) { g.beginPath(); g.moveTo(hx - hr * 1.0, hy + hr * 0.8); g.quadraticCurveTo(hx - hr * 1.25, hy - hr * 1.2, hx, hy - hr * 1.08); g.quadraticCurveTo(hx + hr * 1.25, hy - hr * 1.2, hx + hr * 1.0, hy + hr * 0.8);   // long hair falling to the shoulders
    g.lineTo(hx + hr * 0.75, hy + hr * 0.75); g.quadraticCurveTo(hx + hr * (0.8 - d * at * 0.3), hy - hr * 0.6, hx + d * at * hr * 0.2, hy - hr * 0.7); g.quadraticCurveTo(hx - hr * (0.8 + d * at * 0.3), hy - hr * 0.6, hx - hr * 0.75, hy + hr * 0.75); g.closePath();
    g.fillStyle = '#3a2a22'; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke(); }
  else { g.beginPath(); g.arc(hx, hy, hr * 1.05, Math.PI + 0.5, -0.5); g.quadraticCurveTo(hx, hy - hr * 0.7, hx - hr * 0.92, hy - hr * 0.5); g.closePath(); g.fillStyle = '#2a201c'; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke(); }   // short crop
  g.restore(); }

// neat side-parted grey-brown hair, thin dark rectangular glasses; in surgery: a green cap and a mask
function doctorHead(g, H) { const { hx, hy, hr, T, back } = H, d = T >= 0 ? 1 : -1, at = Math.abs(T), surg = H.opts && H.opts.outfit === 'surgery';
  if (surg) { g.save(); const sh = -T * 0.5; g.beginPath(); g.arc(hx, hy, hr * 1.06, Math.PI + 0.45 + sh * 0.3, -0.45 + sh * 0.3); g.quadraticCurveTo(hx, hy - hr * 0.52, hx - hr * 0.95, hy - hr * 0.42); g.closePath(); g.fillStyle = '#5fa07a'; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
    if (!back) { const mx = hx + (at > 0.8 ? T * 0.5 : Math.sin(T * 0.9) * 0.6) * hr, mw = hr * 0.55 * (1 - 0.35 * at); g.beginPath(); g.roundRect(mx - mw, hy + hr * 0.2, mw * 2, hr * 0.52, hr * 0.12); g.fillStyle = '#a8d0e6'; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.8; g.stroke();
      g.strokeStyle = 'rgba(60,90,110,0.5)'; g.lineWidth = hr * 0.02; for (const k of [0.32, 0.45, 0.58]) { g.beginPath(); g.moveTo(mx - mw * 0.9, hy + hr * k); g.lineTo(mx + mw * 0.9, hy + hr * k); g.stroke(); }
      g.strokeStyle = '#e8eef2'; g.lineWidth = hr * 0.025; g.beginPath(); g.moveTo(mx - mw, hy + hr * 0.25); g.lineTo(hx - d * hr * 0.9, hy - hr * 0.05); g.stroke(); }
    g.restore(); return; }
  hairShape(g, H, { col: '#4a3a32', sheen: 'rgba(255,240,220,0.35)', hairY: 0.55, k: 1,
    front: [[1.35, 0.97], [1.1, 1.1], [0.6, 1.17], [0.25, 1.2, 1], [-0.2, 1.16], [-0.7, 1.13], [-1.1, 1.08], [-1.35, 0.97]],
    side: [[1.1, 0.97], [0.85, 1.12], [0.4, 1.2], [0.0, 1.2, 1], [-0.6, 1.15], [-1.2, 1.1], [-1.7, 1.03], [-2.1, 0.95]],
    back: [[-1.45, 0.97], [-1.1, 1.1], [-0.5, 1.15], [0, 1.16, 1], [0.5, 1.15], [1.0, 1.1], [1.3, 1.05], [1.6, 0.95]] });
  if (back) return;
  g.save(); const eyeX = sd => at > 0.8 ? T * 0.55 : Math.sin(sd * 0.38 + T * 0.9) * 0.83, ey = hy + hr * 0.07;
  g.strokeStyle = '#1a1a22'; g.lineWidth = hr * 0.05;
  for (const sd of [-1, 1]) { if (at > 0.8 && sd * T < 0) continue; const ex = hx + eyeX(sd) * hr, fs = at > 0.8 ? 0.55 : Math.max(0.45, Math.cos(sd * 0.38 + T * 0.9)), w = hr * 0.26 * fs, h = hr * 0.17;
    g.beginPath(); g.roundRect(ex - w, ey - h, w * 2, h * 2, hr * 0.04); g.fillStyle = 'rgba(200,225,255,0.12)'; g.fill(); g.strokeStyle = '#d8dce6'; g.lineWidth = hr * 0.045; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = hr * 0.025; g.beginPath(); g.moveTo(ex - w * 0.6, ey - h * 0.5); g.lineTo(ex - w * 0.1, ey - h * 0.8); g.stroke(); }
  if (at <= 0.8) { g.strokeStyle = '#d8dce6'; g.lineWidth = hr * 0.04; g.beginPath(); g.moveTo(hx + eyeX(-1) * hr + hr * 0.2, ey - hr * 0.05); g.lineTo(hx + eyeX(1) * hr - hr * 0.2, ey - hr * 0.05); g.stroke(); }
  if (at > 0.2) { g.strokeStyle = '#d8dce6'; g.lineWidth = hr * 0.035; g.beginPath(); g.moveTo(hx + eyeX(-d) * hr - d * hr * 0.22, ey - hr * 0.08); g.lineTo(hx - d * hr * 0.62, ey - hr * 0.05); g.stroke(); }
  g.restore(); }

// ---------------- shared head items for the supporting cast
/** baseball cap: crown over the top of the head, a brim toward the face (or backward) */
function capHat(g, H, col, { backwards = false, logo = null } = {}) { const { hx, hy, hr, T, back } = H, d = T >= 0 ? 1 : -1, at = Math.abs(T), sh = -T * 0.45;
  g.save(); g.beginPath(); g.arc(hx, hy, hr * 1.05, Math.PI + 0.38 + sh * 0.2, -0.38 + sh * 0.2); g.quadraticCurveTo(hx, hy - hr * 0.5, hx - hr * 0.98, hy - hr * 0.38); g.closePath();
  g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
  g.strokeStyle = shade(col, -0.35); g.lineWidth = hr * 0.025; g.beginPath(); g.moveTo(hx + sh * hr * 0.4, hy - hr * 1.04); g.quadraticCurveTo(hx + sh * hr * 0.2 + d * at * hr * 0.2, hy - hr * 0.7, hx + d * at * hr * 0.3, hy - hr * 0.45); g.stroke();
  g.fillStyle = shade(col, 0.3); g.beginPath(); g.arc(hx + sh * hr * 0.4, hy - hr * 1.04, hr * 0.06, 0, 7); g.fill();
  const fwd = (backwards ? -1 : 1) * (back ? -1 : 1), bx = hx + (at > 0.15 ? d * fwd * hr * (0.55 + at * 0.45) : 0), bw = hr * (at > 0.15 ? 0.35 + 0.25 * at : 0.75);
  if (!(back && !backwards) && !(at < 0.15 && backwards && !back)) { g.beginPath(); g.ellipse(bx, hy - hr * 0.42, bw, hr * 0.12, at > 0.15 ? d * fwd * 0.12 : 0, 0, 7); g.fillStyle = shade(col, -0.15); g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.8; g.stroke(); }
  else if (backwards && at < 0.15 && !back) { g.beginPath(); g.roundRect(hx - hr * 0.22, hy - hr * 0.62, hr * 0.44, hr * 0.12, hr * 0.04); g.fillStyle = shade(col, -0.3); g.fill(); }   // strap of a backward cap
  if (logo && !back && !backwards) { g.fillStyle = logo; g.beginPath(); g.arc(hx + d * at * hr * 0.4, hy - hr * 0.72, hr * 0.12, 0, 7); g.fill(); }
  g.restore(); }
/** full white/grey beard round the jaw */
function beard(g, H, col = '#d9d4dc') { if (H.back) return; const { hx, hy, hr, T } = H, at = Math.abs(T), mx = hx + (at > 0.8 ? T * 0.5 : Math.sin(T * 0.9) * 0.55) * hr, w = hr * (0.72 - 0.25 * at);
  g.save(); g.beginPath(); g.arc(hx, hy, hr, 0, 7); g.clip(); g.beginPath(); g.moveTo(mx - w, hy + hr * 0.4); g.quadraticCurveTo(mx - w * 0.85, hy + hr * 1.05, mx, hy + hr * 1.15); g.quadraticCurveTo(mx + w * 0.85, hy + hr * 1.05, mx + w, hy + hr * 0.4);
  g.quadraticCurveTo(mx + w * 0.5, hy + hr * 0.62, mx, hy + hr * 0.58); g.quadraticCurveTo(mx - w * 0.5, hy + hr * 0.62, mx - w, hy + hr * 0.4); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL * 0.7; g.stroke();
  g.strokeStyle = 'rgba(120,110,130,0.6)'; g.lineWidth = hr * 0.02; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(mx + k * w * 0.3, hy + hr * 0.7); g.lineTo(mx + k * w * 0.25, hy + hr * 0.95); g.stroke(); } g.restore(); }
/** a towelling headband round the forehead */
function headband(g, H, col) { const { hx, hy, hr } = H; g.save(); g.beginPath(); g.arc(hx, hy, hr * 1.01, 0, 7); g.clip(); g.fillStyle = col; g.fillRect(hx - hr * 1.1, hy - hr * 0.62, hr * 2.2, hr * 0.26);
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = hr * 0.015; for (let k = -10; k <= 10; k++) { g.beginPath(); g.moveTo(hx + k * hr * 0.1, hy - hr * 0.62); g.lineTo(hx + k * hr * 0.1, hy - hr * 0.36); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = H.OL * 0.7; g.strokeRect(hx - hr * 1.1, hy - hr * 0.62, hr * 2.2, hr * 0.26); g.restore(); }
/** amateur sparring headgear: padded crown, cheek guards; the face opening stays clear */
function headgear(g, H, col) { const { hx, hy, hr, T, back } = H, at = Math.abs(T), d = T >= 0 ? 1 : -1, fx = hx + (at > 0.8 ? T * 0.45 : Math.sin(T * 0.9) * 0.5) * hr;
  g.save(); g.beginPath(); g.arc(hx, hy, hr * 1.1, 0, 7); if (!back) g.ellipse(fx, hy + hr * 0.12, hr * (0.62 - 0.25 * at), hr * 0.62, 0, 0, 7, true);
  const gr = g.createLinearGradient(hx - hr, hy - hr, hx + hr, hy + hr); gr.addColorStop(0, shade(col, 0.25)); gr.addColorStop(1, shade(col, -0.35)); g.fillStyle = gr; g.fill('evenodd'); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = hr * 0.025; g.setLineDash([hr * 0.05, hr * 0.04]); g.beginPath(); g.arc(hx, hy, hr * 0.98, Math.PI + 0.3, -0.3); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#f4f0ea'; g.beginPath(); g.roundRect(hx - hr * 0.25 - d * at * hr * 0.3, hy - hr * 0.98, hr * 0.5, hr * 0.14, hr * 0.03); g.fill(); g.restore(); }

const OLD = [   // the four old members of Nana's gym (74-79): different hats / hair / clothes, faded colours, a slight stoop
  { top: '#b08a3a', pants: '#4a4238', head: H => { capHat(_g, H, '#4a5a7a'); }, cs: { fabric: 'knit', pantsFabric: 'twill', pantsCuff: false, crease: true, body: (g, C) => { if (!C.back) cables(g, C, 'rgba(60,40,10,0.45)'); } } },                                  // 1 mustard sweater, navy cap
  { top: '#e8e2d6', pants: '#3a3c48', sleeve: 'none', head: H => { refHeadHair(_g, H); beard(_g, H); }, cs: { fabric: 'jersey', pantsFabric: 'jersey', body: (g, C) => { if (C.back) return; C.map('XF'); C.stroke([[-0.42, 1.25], [0, 1.62], [0.42, 1.25]], C.IL * 2.4, 'rgba(120,110,100,0.4)'); for (const sd of [-1, 1]) stF(g, C, [[sd * 0.55, 1.3], [sd * 0.72, 1.85], [sd * (C.sw - 0.02), 2.25]], 'rgba(120,110,100,0.5)'); C.map('XK'); } } },           // 2 white vest, bald, white beard
  { top: '#6a3a32', pants: '#2c2c34', head: H => { refHeadHair(_g, H); headband(_g, H, '#e8e2d6'); }, cs: { fabric: 'nylon', pantsFabric: 'nylon', pantsStripe: '#e8e2d6', sleeveStripe: true, body: (g, C) => { if (C.back) return; zipper(g, C, 0, 1.3, C.hemTop); C.map('XF'); for (const sd of [-1, 1]) if (C.VIS(sd * 0.4)) C.stroke([[sd * 0.25, 2.55], [sd * 0.42, 2.95]], C.IL * 1.4, 'rgba(0,0,0,0.5)'); C.map('XK'); } } },   // 3 maroon tracksuit, bald, white side tufts, white headband
  { top: '#4a6a4a', pants: '#3a3530', head: H => { flatCap(_g, H, '#5a4a3a'); }, cs: { fabric: 'knit', pantsFabric: 'wool', pantsCuff: false, crease: true, shoe: 'dress', body: (g, C) => { if (C.back) return; C.map('XF'); C.stroke([[0, 1.35], [0, C.hemTop]], C.IL * 3, 'rgba(20,35,20,0.5)'); for (let k = 0; k < 5; k++) button(g, C, 0.06, 1.7 + k * 0.3, 0.04, '#6a4a2a', 4); for (const sd of [-1, 1]) patchPocket(g, C, Math.min(sd * 0.32, sd * 0.7), Math.max(sd * 0.32, sd * 0.7), 2.6, 2.98, '#45644a', { stitch: 'rgba(220,240,200,0.25)' }); C.map('XK'); } } },                                // 4 olive cardigan, tweed flat cap
];
function refHeadHair(g, H) { const { hx, hy, hr, back } = H; if (back) return; g.save(); g.strokeStyle = '#cfcad3'; g.lineWidth = hr * 0.16; for (const sd of [-1, 1]) { g.beginPath(); g.arc(hx, hy, hr * 0.95, sd < 0 ? Math.PI - 0.4 : 0.4 - 0.6, sd < 0 ? Math.PI + 0.2 : 0.4); g.stroke(); } g.restore(); }
function flatCap(g, H, col) { const { hx, hy, hr, T } = H, at = Math.abs(T), d = T >= 0 ? 1 : -1;
  g.save(); g.beginPath(); g.moveTo(hx - hr * 1.02, hy - hr * 0.38); g.quadraticCurveTo(hx - hr * 0.9, hy - hr * 1.12, hx - d * at * hr * 0.1, hy - hr * 1.08); g.quadraticCurveTo(hx + hr * 0.95 + d * at * hr * 0.25, hy - hr * 0.95, hx + hr * (1.02 + d * at * 0.3), hy - hr * 0.42);
  g.quadraticCurveTo(hx, hy - hr * 0.3, hx - hr * 1.02, hy - hr * 0.38); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = H.OL; g.stroke();
  g.strokeStyle = 'rgba(255,240,220,0.18)'; g.lineWidth = hr * 0.02; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(hx - hr * 0.9 + k * hr * 0.22, hy - hr * 0.95); g.lineTo(hx - hr * 0.8 + k * hr * 0.22, hy - hr * 0.45); g.stroke(); } g.restore(); }

export const CAST = {
  kirito: { name: 'Kirito', accent: '#7748cc', height: 1, outfits: ['hoodie'], note: 'approved design; drawn by kirito2d_hoodie.js unchanged; cast2d only sets age and face specials (wrap, bandaged, tears)' },
  dex: { name: 'Dex', accent: DEX_RED, height: 1.03, outfits: ['fight', 'street', 'gym'],
    base: { noBolt: true, badge: false, build: 'regular', eyeStyle: 'blade', bottom: 'pants' },
    face: { cut: 0.3, squint: 0.12, mouth: 'smirk' },
    outfit: {
      fight: { bottom: 'shorts', col: Object.assign(cloth('#2f2643'), SKIN, { h: '#2f2643', hL: '#4a3f66', hS: '#1d1729', hD: '#160f22', cel: 'rgba(10,4,20,0.45)', sh: DEX_RED, shL: '#e0303a', shS: '#7d0a12', shoe: '#1a1620', shoeS: '#0c0a10', accent: DEX_RED }),
        costume: { sleeve: 'none', armW: 0.82, hood: false, pocket: false, hem: false, gloves: true, fabric: 'skin', shortsFabric: 'satin', piping: '#f2ede6', shoe: 'boot',
          body: (g, C) => { // bare chest: pecs + abs lines, gloss; trunks waistband with the white stripe
            C.map('XF'); const L = 'rgba(150,130,220,0.4)';
            if (!C.back) { C.stroke([[-0.62, 1.95], [-0.3, 2.12], [-0.02, 1.98]], C.IL, L); C.stroke([[0.02, 1.98], [0.3, 2.12], [0.62, 1.95]], C.IL, L); C.stroke([[0, 1.6], [0, 2.85]], C.IL * 0.8, L);
              for (const yy of [2.35, 2.62]) { C.stroke([[-0.26, yy], [-0.04, yy + 0.02]], C.IL * 0.8, L); C.stroke([[0.04, yy + 0.02], [0.26, yy]], C.IL * 0.8, L); } }
            trunksBand(g, C, '#f2ede6', DEX_RED); } } },
      street: { col: cloth(DEX_RED, '#1f2230', { shoe: '#f2eef4', shoeS: '#bdb6c6', accent: '#1f2230', cel: 'rgba(40,0,10,0.35)' }),
        costume: { hood: false, pocket: false, fabric: 'nylon', pantsFabric: 'jersey', pantsStripe: '#f2eef4',
          body: (g, C) => { C.map('XF'); if (!C.back) { zipper(g, C, 0, 1.32, C.hemTop); for (const sd of [-1, 1]) if (C.VIS(sd * 0.5)) C.stroke([[sd * 0.45, 2.55], [sd * 0.58, 2.95]], C.IL * 1.4, 'rgba(40,0,8,0.7)'); }
            C.map('XK'); C.pathPts([[-C.sw + 0.06 + C.tw, C.hemTop - 0.02], [C.sw - 0.06 - C.tw, C.hemTop - 0.02], [C.sw - 0.1 - C.tw, C.hem], [-C.sw + 0.1 + C.tw, C.hem]], false); g.fillStyle = '#1f2230'; g.fill(); C.out();
            g.save(); g.clip(); C.map('XF'); for (let u = -C.sw + 0.1; u < C.sw - 0.05; u += 0.065) if (C.VIS(u)) C.stroke([[u, C.hemTop], [u, C.hem]], C.IL * 0.6, 'rgba(255,255,255,0.12)'); g.restore(); C.map('XK');
            if (!C.back) for (const sd of [-1, 1]) stF(g, C, [[sd * 0.5, 1.42], [sd * 0.72, 1.6], [sd * (C.sw - 0.04), 1.85]], 'rgba(255,255,255,0.25)'); },
          collar: (g, C) => { const { P, out } = C; C.map('XF'); for (const sd of [-1, 1]) { if (C.as > 0.8 && sd === C.dir) continue; C.pathPts([[sd * 0.04, 1.02], [sd * 0.42, 1.08], [sd * 0.5, 1.38], [sd * 0.06, 1.42]], false); g.fillStyle = sd < 0 ? '#2a2e40' : '#1f2230'; g.fill(); out(C.IL * 1.4); }
            C.map('XK'); },
          sleeveStripe: true } },
      gym: { bottom: 'shorts', col: Object.assign(cloth('#22242e'), { sh: '#22242e', shL: '#34374a', shS: '#14151c', accent: DEX_RED, shoe: '#f2eef4', shoeS: '#bdb6c6' }),
        costume: { sleeve: 'none', armW: 0.82, hood: false, pocket: false, gloves: true, fabric: 'jersey', shortsFabric: 'satin', piping: DEX_RED,
          body: (g, C) => { C.map('XF'); if (!C.back) { for (const sd of [-1, 1]) C.stroke([[sd * 0.5, 1.3], [sd * 0.62, 1.75]], C.IL * 2.2, DEX_RED); C.stroke([[-0.4, 1.28], [0, 1.5], [0.4, 1.28]], C.IL * 2, 'rgba(255,255,255,0.1)'); for (const sd of [-1, 1]) stF(g, C, [[sd * 0.62, 1.8], [sd * (C.sw - 0.02), 2.3]], 'rgba(255,255,255,0.18)'); } C.map('XK'); } } },
    },
    head: H => dexHair(H),
  },
  // NANA: tiny grandmother (76-81). Silhouette = small, slightly hunched, a round grey bun on top, round glasses.
  // Accent = TEAL knit cardigan over a white blouse. Options: hearingAids (Chunk 1, Chunks 9+), wristWrap (Chunk 10+: the black wrap on her left wrist).
  nana: { name: 'Nana', accent: NANA_TEAL, height: 0.76, age: 76, outfits: ['cardigan'],
    base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants', lean: 0.1, neck: 0.1 },
    face: { cut: 0.0, squint: 0.08, mouth: 'dash' },
    outfit: { cardigan: { col: cloth(NANA_TEAL, '#5b5048', { shoe: '#3a2c26', shoeS: '#231a16', accent: '#3a2c26', cel: 'rgba(10,30,35,0.38)', fold: 'rgba(5,30,30,0.5)' }),
      costume: { hood: false, pocket: false, neckW: 0.9, fabric: 'knit', pantsFabric: 'wool', pantsCuff: false, crease: true, shoe: 'dress',
        body: (g, C) => { if (C.back) { knitRibs(g, C); return; } C.map('XF');
          // V neck with the blouse inside, button band, four buttons, two patch pockets, knit texture
          C.pathPts([[-0.42, 1.3], [0.42, 1.3], [0.06, 2.1], [-0.06, 2.1]], false); g.fillStyle = '#efe9df'; g.fill(); C.out(C.IL * 1.2);
          for (const sd of [-1, 1]) C.stroke([[sd * 0.45, 1.3], [sd * 0.2, 1.75], [sd * 0.05, 2.12]], C.IL * 3.2, shade(NANA_TEAL, -0.2));
          C.stroke([[0, 2.1], [0, C.hem]], C.IL * 1.3, 'rgba(5,30,30,0.6)');
          for (let k = 0; k < 4; k++) button(g, C, 0.07, 2.25 + k * 0.28, 0.05, '#e8dcc4', 4);
          for (const sd of [-1, 1]) patchPocket(g, C, Math.min(sd * 0.3, sd * 0.68), Math.max(sd * 0.3, sd * 0.68), 2.62, 3.0, shade(NANA_TEAL, -0.08), { stitch: 'rgba(220,255,250,0.3)' });
          C.pathPts([[-0.42, 1.3], [0.42, 1.3], [0.06, 2.1], [-0.06, 2.1]], false); DET.tex(g, 'cotton', C.x, C.y, C.s);
          knitRibs(g, C);
          C.map('XF'); C.stroke([[-0.36, 1.2], [0, 2.0], [0.36, 1.2]], C.IL * 0.9, '#b89a5a'); C.map('XK'); },   // glasses cord hanging on the chest
        collar: (g, C) => { C.map('XF'); for (const sd of [-1, 1]) { if (C.as > 0.8 && sd === C.dir) continue; C.pathPts([[sd * 0.03, 1.16], [sd * 0.3, 1.2], [sd * 0.24, 1.42], [sd * 0.04, 1.32]], false); g.fillStyle = '#f6f1e8'; g.fill(); C.out(C.IL * 1.1); stF(g, C, [[sd * 0.07, 1.21], [sd * 0.26, 1.24], [sd * 0.21, 1.37]], 'rgba(120,110,100,0.45)'); }
          if (!C.back) { const [bx, by] = C.P(-0.36, 1.62); g.beginPath(); g.arc(bx, by, 0.06 * C.s, 0, 7); g.fillStyle = '#d7b46a'; g.fill(); C.out(C.IL * 0.7); g.fillStyle = '#7a2a3a'; g.beginPath(); g.arc(bx, by, 0.032 * C.s, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(bx - 0.015 * C.s, by - 0.015 * C.s, 0.012 * C.s, 0, 7); g.fill(); } },   // a small garnet brooch
      } } },
    head: H => nanaHead(_g, H),
    headBack: H => nanaBun(_g, H),
    hand: (g, hs, side, kind, far, A, opts) => { if (opts.wristWrap && side < 0) { g.save(); g.fillStyle = '#0c0b10'; g.beginPath(); g.roundRect(-0.19 * hs / 1.35 * 1.05, -0.28 * hs / 1.35, 0.4 * hs / 1.35, 0.2 * hs / 1.35, 0.04 * hs); g.fill(); g.strokeStyle = 'rgba(120,120,140,0.5)'; g.lineWidth = hs * 0.012; g.stroke();
      g.beginPath(); g.moveTo(0.12 * hs, -0.2 * hs / 1.35); g.quadraticCurveTo(0.3 * hs, -0.15 * hs, 0.26 * hs, 0.05 * hs); g.lineWidth = hs * 0.05; g.strokeStyle = '#0c0b10'; g.stroke(); g.restore(); } return false; },
  },
  // REFEREE: pale-blue short-sleeve shirt, black bow tie, black trousers; bald crown with a grey horseshoe of hair and a grey moustache.
  // Silhouette = the bow tie on a light shirt + the bald dome; accent = PALE BLUE. opts.fingers: count with the hands (number for the right hand, or [left, right]).
  referee: { name: 'Referee', accent: REF_BLUE, height: 1.0, age: 50, outfits: ['shirt'],
    base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants', build: 'regular' },
    face: { cut: 0.1, squint: 0.1, mouth: 'grim' },
    outfit: { shirt: { col: cloth(REF_BLUE, '#16161c', { shoe: '#141318', shoeS: '#08080b', accent: '#141318', cel: 'rgba(30,50,90,0.3)', fold: 'rgba(30,50,90,0.45)' }),
      costume: { hood: false, pocket: false, sleeve: 'short', sleeveLen: 0.7, armW: 0.85, fabric: 'cotton', pantsFabric: 'twill', pantsCuff: false, crease: true, shoe: 'dress',
        body: (g, C) => { if (C.back) { C.map('XK'); C.pathPts([[-C.sw + 0.06 + C.tw, C.hemTop - 0.1], [C.sw - 0.06 - C.tw, C.hemTop - 0.1], [C.sw - 0.1 - C.tw, C.hem], [-C.sw + 0.1 + C.tw, C.hem]], false); g.fillStyle = '#16161c'; g.fill(); C.out(); return; }
          C.map('XF'); C.stroke([[0, 1.35], [0, C.hemTop - 0.1]], C.IL * 1.2, 'rgba(30,50,90,0.55)');   // button placket
          for (const u of [-0.06, 0.06]) stF(g, C, [[u, 1.42], [u, C.hemTop - 0.12]], 'rgba(30,50,90,0.4)', false);
          for (let k = 0; k < 4; k++) button(g, C, 0, 1.7 + k * 0.33, 0.035, '#f4f6fa', 2);
          for (const sd of [-1, 1]) patchPocket(g, C, Math.min(sd * 0.25, sd * 0.6), Math.max(sd * 0.25, sd * 0.6), 1.78, 2.12, shade(REF_BLUE, -0.04), { flap: true, btn: '#f4f6fa', stitch: 'rgba(30,50,90,0.4)' });   // chest pockets with button flaps
          C.map('XK'); C.pathPts([[-C.sw + 0.06 + C.tw, C.hemTop - 0.1], [C.sw - 0.06 - C.tw, C.hemTop - 0.1], [C.sw - 0.1 - C.tw, C.hem], [-C.sw + 0.1 + C.tw, C.hem]], false); g.fillStyle = '#16161c'; g.fill(); C.out();   // tucked in: trouser waistband + belt
          C.map('XF'); const [bx, by] = C.P(0, C.hemTop + 0.03); C.stroke([[-C.sw, C.hemTop + 0.03], [C.sw, C.hemTop + 0.03]], C.IL * 3.2, '#08080b');   // belt, loops, a brass buckle with its prong
          for (const u of [-0.55, 0.55]) if (C.VIS(u)) C.stroke([[u, C.hemTop - 0.04], [u, C.hemTop + 0.1]], C.IL * 1.6, '#202028');
          g.beginPath(); g.roundRect(bx - 0.1 * C.s, by - 0.06 * C.s, 0.2 * C.s, 0.12 * C.s, 0.02 * C.s); g.strokeStyle = '#c9a85a'; g.lineWidth = 0.03 * C.s; g.stroke(); g.strokeStyle = '#f2dca0'; g.lineWidth = 0.012 * C.s; g.beginPath(); g.moveTo(bx - 0.02 * C.s, by); g.lineTo(bx + 0.08 * C.s, by); g.stroke(); C.map('XK'); },
        collar: (g, C) => { C.map('XF'); for (const sd of [-1, 1]) { if (C.as > 0.8 && sd === C.dir) continue; C.pathPts([[sd * 0.04, 1.12], [sd * 0.36, 1.14], [sd * 0.28, 1.44], [sd * 0.05, 1.3]], false); g.fillStyle = sd < 0 ? shade(REF_BLUE, 0.25) : REF_BLUE; g.fill(); C.out(C.IL * 1.2); stF(g, C, [[sd * 0.08, 1.17], [sd * 0.31, 1.19], [sd * 0.25, 1.38]], 'rgba(30,50,90,0.45)'); }
          if (!C.back) { const [bx, by] = C.P(0, 1.36), w = 0.34 * C.s * Math.max(0.35, C.c), h = 0.17 * C.s;   // black bow tie
            g.beginPath(); g.moveTo(bx, by); g.lineTo(bx - w, by - h); g.lineTo(bx - w * 0.9, by + h); g.closePath(); g.moveTo(bx, by); g.lineTo(bx + w, by - h); g.lineTo(bx + w * 0.9, by + h); g.closePath(); g.fillStyle = '#0e0d12'; g.fill(); C.out(C.IL);
            g.beginPath(); g.ellipse(bx, by, 0.05 * C.s, 0.07 * C.s, 0, 0, 7); g.fill(); C.out(C.IL); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = C.IL; g.beginPath(); g.moveTo(bx - w * 0.8, by - h * 0.6); g.lineTo(bx - w * 0.3, by - h * 0.25); g.stroke(); }
          C.map('XK'); } } } },
    head: H => refHead(_g, H),
  },

  // FAN: one member of the arena crowd as a full figure, for the near rows (ringside). opts.seed picks clothes; use drawCrowd for the mass.
  fan: { name: 'Fan', accent: '#8a8f9c', height: 1.0, outfits: ['seat'], base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants' },
    face: { cut: 0.02, squint: 0.04, mouth: 'smirk' }, outfit: { seat: { costume: { hood: false, pocket: false, sleeve: 'short', sleeveLen: 0.55, fabric: 'jersey', pantsFabric: 'twill', pantsCuff: false, collar: (g, C) => { if (C.back) return; C.map('XF'); C.stroke([[-0.28, 1.2], [0, 1.36], [0.28, 1.2]], C.IL * 2.2, 'rgba(0,0,0,0.35)'); C.map('XK'); } } } },
    dyn: o => { const r = rnd(o.seed || 1); const tops = ['#3a4a7a', '#5a4a3a', '#3f5a3a', '#8a6a3a', '#5a5a66', '#2c2c36', '#c8c2b8', '#2a4a6a'], pants = ['#2a2c36', '#3a3530', '#252a3c', '#3c3a44'];
      return { col: cloth(tops[Math.floor(r() * tops.length)], pants[Math.floor(r() * pants.length)]), build: r() > 0.5 ? 'regular' : 'slim', scale: 0.94 + r() * 0.1, hair: Math.floor(r() * 4) }; },
    head: H => fanHair(_g, H) },
  // DOCTOR: a long white coat to the knee (open, lapels), shirt and tie under it, a stethoscope round the neck; neat side-parted grey-brown hair,
  // thin rectangular glasses. Silhouette = the long coat; accent = WHITE. outfit 'surgery': green scrubs, cap and mask (operating room).
  doctor: { name: 'Doctor', accent: '#eef0f2', height: 1.0, age: 50, outfits: ['coat', 'surgery'],
    base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants' },
    face: { cut: 0.05, squint: 0.06, mouth: 'dash' },
    outfit: {
      coat: { col: cloth('#eceef0', '#3a3c46', { hL: '#ffffff', hS: '#b9c0c9', hD: '#99a1ab', cel: 'rgba(60,80,110,0.25)', fold: 'rgba(60,70,90,0.4)', shoe: '#2a1e18', shoeS: '#160f0c', accent: '#2a1e18' }),
        costume: { hood: false, pocket: false, hem: false, fabric: 'cotton', pantsFabric: 'twill', pantsCuff: false, crease: true, shoe: 'dress', cuffRib: false,
          body: (g, C) => { C.map('XK'); const kn = 4.95, sw = C.sw;
            // the coat skirt hangs over the legs to the knee, split at the front
            C.pathPts([[-sw + 0.02, C.hemTop - 0.3], [sw - 0.02, C.hemTop - 0.3], [sw + 0.12, kn], [-sw - 0.12, kn]], false); g.fillStyle = C.grad(-sw, 3, sw, 3, [[0, '#ffffff'], [0.5, '#e6e9ec'], [1, '#aeb6c0']]); g.fill(); C.out(); texPart(g, C, 'cotton');
            if (C.back) { C.map('XB'); C.stroke([[0, 4.2], [0, kn]], C.IL * 1.3, 'rgba(40,50,70,0.55)'); C.stroke([[-0.05, 1.5], [0, 2.6], [0.05, 3.1]], C.IL * 0.8, 'rgba(40,50,70,0.3)'); }   // back vent
            if (!C.back) { C.map('XF'); C.stroke([[0.02, C.hemTop - 0.2], [0.04, kn]], C.IL * 1.3, 'rgba(40,50,70,0.55)'); stF(g, C, [[0.08, C.hemTop - 0.2], [0.1, kn - 0.06]], 'rgba(60,70,90,0.35)', false);
              for (const sd of [-1, 1]) patchPocket(g, C, Math.min(sd * 0.35, sd * 0.75), Math.max(sd * 0.35, sd * 0.75), 3.35, 3.78, '#e1e5e9', { stitch: 'rgba(60,70,90,0.4)' });
              // shirt + tie in the V of the open coat, lapels over it
              C.pathPts([[-0.4, 1.3], [0.4, 1.3], [0.08, 2.45], [-0.08, 2.45]], false); g.fillStyle = '#cfe0f0'; g.fill(); C.out(C.IL);
              C.pathPts([[-0.07, 1.42], [0.07, 1.42], [0.1, 2.2], [0, 2.35], [-0.1, 2.2]], false); g.fillStyle = '#3a2f5a'; g.fill(); C.out(C.IL * 0.8);
              for (const sd of [-1, 1]) { C.pathPts([[sd * 0.42, 1.28], [sd * 0.6, 1.6], [sd * 0.3, 1.9], [sd * 0.1, 2.5], [sd * 0.05, 2.5], [sd * 0.38, 1.3]], false); g.fillStyle = sd < 0 ? '#ffffff' : '#dde2e7'; g.fill(); C.out(C.IL * 1.1); }
              for (let k = 0; k < 3; k++) button(g, C, -0.12, 2.7 + k * 0.4, 0.045, '#f4f6f8', 4);
              C.map('XF'); C.pathPts([[-0.07, 1.42], [0.07, 1.42], [0.1, 2.2], [0, 2.35], [-0.1, 2.2]], false); g.save(); g.clip(); for (let k = 0; k < 9; k++) C.stroke([[-0.12, 1.4 + k * 0.11], [0.12, 1.5 + k * 0.11]], C.IL * 1.2, 'rgba(200,190,240,0.35)'); g.restore();   // striped tie
              C.map('XF'); if (C.VIS(0.5)) { const [cx, cy] = C.P(0.5, 1.9); g.fillStyle = '#9aa2ac'; g.fillRect(cx - 0.03 * C.s, cy - 0.05 * C.s, 0.06 * C.s, 0.1 * C.s); g.beginPath(); g.roundRect(cx - 0.13 * C.s, cy + 0.04 * C.s, 0.26 * C.s, 0.36 * C.s, 0.03 * C.s); g.fillStyle = '#f8f8fa'; g.fill(); C.out(C.IL * 0.6);   // ID badge on a clip
                g.fillStyle = '#2a5aa0'; g.fillRect(cx - 0.13 * C.s, cy + 0.04 * C.s, 0.26 * C.s, 0.07 * C.s); g.fillStyle = '#8a8f9c'; g.fillRect(cx - 0.09 * C.s, cy + 0.14 * C.s, 0.09 * C.s, 0.11 * C.s); g.fillStyle = '#5a606c'; for (const k of [0.15, 0.2, 0.3]) g.fillRect(cx + 0.02 * C.s, cy + k * C.s, 0.08 * C.s, 0.02 * C.s); }
              // a pen in the breast pocket
              if (C.VIS(-0.5)) { C.pathPts([[-0.62, 1.85], [-0.3, 1.85], [-0.3, 2.1], [-0.62, 2.1]], false); g.fillStyle = '#e4e8ec'; g.fill(); C.out(C.IL * 0.8); C.stroke([[-0.4, 1.7], [-0.4, 1.95]], C.IL * 1.6, '#2a4a9a'); } }
            C.map('XK'); },
          collar: (g, C) => { C.map('XF'); if (C.back) { C.map('XK'); return; }   // stethoscope: grey tube round the neck, the chest piece hangs on the right
            C.stroke([[-0.32, 1.15], [-0.42, 1.7], [-0.3, 2.15]], C.IL * 2.4, '#3a3e48'); C.stroke([[0.32, 1.15], [0.42, 1.7], [0.36, 2.3]], C.IL * 2.4, '#3a3e48');
            if (C.VIS(0.36)) { const [cx, cy] = C.P(0.36, 2.38); g.beginPath(); g.arc(cx, cy, 0.09 * C.s, 0, 7); g.fillStyle = '#c8ccd4'; g.fill(); C.out(C.IL); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(cx - 0.03 * C.s, cy - 0.03 * C.s, 0.03 * C.s, 0, 7); g.fill(); }
            if (C.VIS(-0.3)) { const [ex, ey] = C.P(-0.3, 2.18); g.beginPath(); g.arc(ex, ey, 0.04 * C.s, 0, 7); g.fillStyle = '#c8ccd4'; g.fill(); C.out(C.IL * 0.7); }
            C.map('XK'); } } },
      surgery: { col: cloth('#4f8f6a', '#4f8f6a', { cel: 'rgba(10,40,25,0.35)', shoe: '#e8ece8', shoeS: '#b0b8b0', accent: '#4f8f6a' }),
        costume: { hood: false, pocket: false, sleeve: 'short', sleeveLen: 0.6, fabric: 'cotton', pantsFabric: 'cotton', pantsCuff: false, shoe: 'dress',
          body: (g, C) => { if (C.back) return; C.map('XF'); C.pathPts([[-0.32, 1.28], [0.32, 1.28], [0, 1.85]], false); g.fillStyle = '#3d7556'; g.fill(); C.out(C.IL); stF(g, C, [[-0.38, 1.3], [0, 1.95], [0.38, 1.3]], 'rgba(200,240,220,0.3)', false); patchPocket(g, C, -0.65, -0.3, 1.85, 2.2, '#4a8864', { stitch: 'rgba(200,240,220,0.3)' }); C.map('XK'); } } } },
    head: H => doctorHead(_g, H),
    // surgery gloves: the hands stay the rig's (the surgeon is mostly shown from the chest up)
  },
  // OLD_BOXER n 1..4 (opts.n): Nana's four old members. One faded colour each, a hat or hair each, all slightly stooped.
  old_boxer: { name: 'Old boxers', accent: '#b08a3a', height: 0.95, age: 76, outfits: ['gym'],
    base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants', lean: 0.08 }, face: { cut: 0.05, squint: 0.15, mouth: 'smirk' },
    outfit: { gym: {} },
    dyn: o => { const M = OLD[((o.n || 1) - 1) % 4]; return { col: cloth(M.top, M.pants, { shoe: '#e8e4ea', shoeS: '#b0aab8', accent: '#8a8490' }), build: (o.n || 1) % 2 ? 'regular' : 'slim', scale: [1, 1.04, 0.96, 0.98][((o.n || 1) - 1) % 4], costume: Object.assign({ hood: false, pocket: false, sleeve: M.sleeve || 'long', hem: M.sleeve === 'none' ? false : undefined }, M.cs || {}) }; },
    head: H => OLD[(((H.opts && H.opts.n) || 1) - 1) % 4].head(H) },

  // CORNERMAN (Dex's): black zip polo with a red stripe, a red towel over the shoulder, a backward cap. Holds pads, rosins gloves.
  cornerman: { name: 'Cornerman', accent: '#2a2a32', height: 1.0, age: 40, outfits: ['corner'],
    base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants', build: 'regular' }, face: { cut: 0.15, squint: 0.1, mouth: 'grim' },
    outfit: { corner: { col: cloth('#26262e', '#3a3c46', { shoe: '#e8e4ea', shoeS: '#b0aab8', accent: DEX_RED }),
      costume: { hood: false, pocket: false, sleeve: 'short', fabric: 'jersey', pantsFabric: 'twill', pantsCuff: false,
        body: (g, C) => { if (C.back) return; C.map('XF'); C.stroke([[-0.9, 1.75], [0.9, 1.75]], C.IL * 2, DEX_RED); zipper(g, C, 0, 1.3, 1.95, '#b8b8c2');
          for (const sd of [-1, 1]) { if (C.as > 0.8 && sd === C.dir) continue; C.pathPts([[sd * 0.03, 1.14], [sd * 0.38, 1.18], [sd * 0.34, 1.42], [sd * 0.05, 1.3]], false); g.fillStyle = '#1c1c22'; g.fill(); C.out(C.IL); stF(g, C, [[sd * 0.07, 1.2], [sd * 0.32, 1.23]], 'rgba(255,255,255,0.2)', false); }   // polo collar
          C.map('XK'); },
        collar: (g, C) => { C.map('XK'); const sd = C.T === 0 ? -1 : -C.dir; C.pathPts([[sd * 0.35, 1.15], [sd * 0.95, 1.4], [sd * 1.05, 2.4], [sd * 0.8, 2.45], [sd * 0.7, 1.6], [sd * 0.25, 1.35]], false);   // the red towel over one shoulder
          g.fillStyle = '#b81822'; g.fill(); C.out(C.IL * 1.4); DET.tex(g, 'terry', C.x, C.y, C.s); for (const v of [2.15, 2.22]) C.stroke([[sd * 0.74, v], [sd * 1.04, v]], C.IL * 1.6, '#f1ecf4');
          for (let k = 0; k < 6; k++) C.stroke([[sd * (0.82 + k * 0.035), 2.44], [sd * (0.82 + k * 0.035), 2.52]], C.IL * 0.8, '#b81822'); C.map('XK'); } } } },
    head: H => capHat(_g, H, '#1c1c22', { backwards: true }) },

  // DEX_FATHER, the landlord: long camel overcoat over a dark suit, a red tie (Dex's red, quietly), slicked-back grey hair; a phone always in hand.
  dex_father: { name: "Dex's father", accent: '#b98a52', height: 1.04, age: 48, outfits: ['coat'],
    base: { noBolt: true, badge: false, eyeStyle: 'blade', bottom: 'pants', build: 'regular' }, face: { cut: 0.28, squint: 0.18, mouth: 'smirk' },
    outfit: { coat: { col: cloth('#b98a52', '#26262e', { shoe: '#1a1210', shoeS: '#0a0806', accent: '#1a1210', cel: 'rgba(60,30,10,0.35)' }),
      costume: { hood: false, pocket: false, hem: false, fabric: 'wool', pantsFabric: 'wool', pantsCuff: false, crease: true, shoe: 'dress', cuffRib: false,
        body: (g, C) => { C.map('XK'); const kn = 5.05, sw = C.sw; C.pathPts([[-sw + 0.02, C.hemTop - 0.3], [sw - 0.02, C.hemTop - 0.3], [sw + 0.14, kn], [-sw - 0.14, kn]], false);
          g.fillStyle = C.grad(-sw, 3, sw, 3, [[0, '#d0a06a'], [0.5, '#b98a52'], [1, '#7a5530']]); g.fill(); C.out(); texPart(g, C, 'wool');
          if (C.back) { C.map('XB'); C.stroke([[0, 4.1], [0, kn]], C.IL * 1.3, 'rgba(60,30,10,0.6)'); C.stroke([[-C.sw + 0.1, 2.0], [C.sw - 0.1, 2.0]], C.IL * 0.8, 'rgba(60,30,10,0.35)'); }   // back vent, yoke seam
          if (!C.back) { C.map('XF'); C.pathPts([[-0.4, 1.3], [0.4, 1.3], [0.1, 2.6], [-0.1, 2.6]], false); g.fillStyle = '#26262e'; g.fill(); C.out(C.IL);
            C.pathPts([[-0.16, 1.3], [0.16, 1.3], [0.04, 1.8], [-0.04, 1.8]], false); g.fillStyle = '#f2eee6'; g.fill();
            C.pathPts([[-0.06, 1.38], [0.06, 1.38], [0.09, 2.15], [0, 2.3], [-0.09, 2.15]], false); g.fillStyle = '#b3121c'; g.fill(); C.out(C.IL * 0.7);
            C.pathPts([[-0.08, 1.3], [0.08, 1.3], [0.06, 1.42], [-0.06, 1.42]], false); g.fillStyle = '#8a0c14'; g.fill(); C.out(C.IL * 0.6); C.stroke([[0, 1.45], [0.01, 1.6]], C.IL * 0.8, 'rgba(0,0,0,0.45)');   // knot + dimple
            for (const sd of [-1, 1]) { C.pathPts([[sd * 0.16, 1.28], [sd * 0.05, 1.3], [sd * 0.12, 1.48]], false); g.fillStyle = '#ffffff'; g.fill(); C.out(C.IL * 0.6); }   // shirt collar points
            for (const sd of [-1, 1]) { C.pathPts([[sd * 0.45, 1.25], [sd * 0.68, 1.55], [sd * 0.4, 1.85], [sd * 0.12, 2.65], [sd * 0.06, 2.65], [sd * 0.42, 1.3]], false); g.fillStyle = sd < 0 ? '#d0a06a' : '#a77a46'; g.fill(); C.out(C.IL * 1.1); }
            C.stroke([[0.1, 2.6], [0.12, kn]], C.IL * 1.3, 'rgba(60,30,10,0.6)'); for (let k = 0; k < 2; k++) button(g, C, -0.16, 2.9 + k * 0.5, 0.06, '#3a2614', 4);
            for (const sd of [-1, 1]) stF(g, C, [[sd * 0.4, 1.35], [sd * 0.58, 1.58], [sd * 0.36, 1.83]], 'rgba(255,230,190,0.35)');   // lapel pick stitch
            for (const sd of [-1, 1]) { if (!C.VIS(sd * 0.55)) continue; C.pathPts([[sd * 0.32, 3.6], [sd * 0.8, 3.58], [sd * 0.82, 3.74], [sd * 0.33, 3.76]], false); g.fillStyle = '#a77a46'; g.fill(); C.out(C.IL * 0.9); stF(g, C, [[sd * 0.36, 3.7], [sd * 0.78, 3.69]], 'rgba(255,230,190,0.3)', false); }   // flap pockets
            if (C.VIS(-0.55)) C.stroke([[-0.6, 1.95], [-0.32, 1.93]], C.IL * 1.4, 'rgba(60,30,10,0.55)'); }   // breast welt pocket
          C.map('XK'); } } } },
    head: H => hairShape(_g, H, { col: '#4e4a56', sheen: 'rgba(230,230,240,0.6)', hairY: 0.6, k: 1,
      front: [[1.35, 0.97], [1.05, 1.12], [0.5, 1.2, 1], [0, 1.22], [-0.5, 1.2, 1], [-1.05, 1.12], [-1.35, 0.97]],
      side: [[1.0, 0.97], [0.7, 1.18, 1], [0.2, 1.22], [-0.4, 1.2, 1], [-1.0, 1.14, 1], [-1.6, 1.06], [-2.1, 0.95]],
      back: [[-1.4, 0.97], [-1.0, 1.1], [-0.5, 1.16], [0, 1.18], [0.5, 1.16], [1.0, 1.1], [1.4, 0.97]] }),
    hand: (g, hs, side, kind, far, A, opts) => { if (opts.phoneHand !== false && kind !== 'phone' && side === (opts.phoneSide || 1)) { g.save(); g.translate(0, 0.42 * hs); g.rotate(0.3 * side); g.fillStyle = '#16161c'; g.beginPath(); g.roundRect(-0.13 * hs, -0.25 * hs, 0.26 * hs, 0.5 * hs, 0.04 * hs); g.fill(); g.strokeStyle = INK; g.lineWidth = A.OL * 0.7; g.stroke(); g.fillStyle = 'rgba(120,180,255,0.6)'; g.fillRect(-0.1 * hs, -0.21 * hs, 0.2 * hs, 0.42 * hs); g.restore(); } return false; } },

  // DEX_FRIEND n 1..2 (13; c08 older): 1 = lime windbreaker and a flat-brim cap; 2 = mustard t-shirt, curly hair. They laugh, point, run.
  dex_friend: { name: "Dex's friends", accent: '#9ac43a', height: 1.0, outfits: ['street'],
    base: { noBolt: true, badge: false, eyeStyle: 'dot', bottom: 'pants' }, face: { cut: 0.12, squint: 0.1, mouth: 'smirk' }, outfit: { street: {} },
    dyn: o => (o.n || 1) % 2 ? { col: cloth('#9ac43a', '#2c3040', { shoe: '#f0eef2', shoeS: '#b8b2c2', accent: '#2c3040' }), costume: { hood: false, pocket: false, fabric: 'nylon', pantsFabric: 'twill', pantsCuff: false, body: (g, C) => { if (C.back) return; C.map('XF'); C.stroke([[-0.9, 2.1], [0.9, 2.1]], C.IL * 2.4, '#2c3040'); zipper(g, C, 0, 1.32, C.hemTop, '#2c3040'); for (const sd of [-1, 1]) if (C.VIS(sd * 0.5)) { C.stroke([[sd * 0.3, 2.5], [sd * 0.45, 2.95]], C.IL * 1.4, 'rgba(0,0,0,0.5)'); stF(g, C, [[sd * 0.36, 2.48], [sd * 0.51, 2.93]], 'rgba(255,255,255,0.25)', false); } C.stroke([[-0.5, 1.2], [-0.2, 1.75], [0, 1.8]], C.IL * 0.7, 'rgba(255,255,255,0.18)'); C.map('XK'); } } }
      : { col: cloth('#d8a838', '#3a4a6a', { shoe: '#e05030', shoeS: '#902a18', accent: '#f0eef2' }), costume: { hood: false, pocket: false, sleeve: 'short', fabric: 'jersey', pantsFabric: 'twill', pantsCuff: false, collar: (g, C) => { if (C.back) return; C.map('XF'); C.stroke([[-0.3, 1.18], [0, 1.36], [0.3, 1.18]], C.IL * 2.6, '#c89428'); stF(g, C, [[-0.3, 1.24], [0, 1.42], [0.3, 1.24]], 'rgba(80,50,0,0.4)', false); C.map('XK'); } }, scale: 0.97 },
    head: H => ((H.opts && H.opts.n) || 1) % 2 ? capHat(_g, H, '#1e2a40', { logo: '#9ac43a' }) : hairShape(_g, H, { col: '#1e1418', sheen: 'rgba(255,200,150,0.35)', hairY: 0.62, k: 1,
      front: [[1.35, 0.97], [1.2, 1.2, 1], [0.9, 1.25], [0.6, 1.38, 1], [0.3, 1.3], [0, 1.42, 1], [-0.3, 1.3], [-0.6, 1.38, 1], [-0.9, 1.25], [-1.2, 1.2, 1], [-1.35, 0.97]],
      side: [[1.1, 0.97], [0.9, 1.25, 1], [0.6, 1.3], [0.3, 1.4, 1], [0, 1.32], [-0.4, 1.42, 1], [-0.8, 1.32], [-1.2, 1.38, 1], [-1.6, 1.25], [-1.9, 1.15, 1], [-2.1, 0.95]],
      back: [[-1.35, 0.97], [-1.2, 1.2, 1], [-0.9, 1.25], [-0.6, 1.38, 1], [-0.3, 1.3], [0, 1.42, 1], [0.3, 1.3], [0.6, 1.38, 1], [0.9, 1.25], [1.2, 1.2, 1], [1.35, 0.97]] }) },

  // SPARRING_PARTNER (20, the city gym): royal-blue headgear and gloves, grey sleeveless top, black shorts. Silhouette = the padded headgear.
  sparring_partner: { name: 'Sparring partner', accent: '#2a55d0', height: 1.02, age: 20, outfits: ['spar', 'street'],
    base: { noBolt: true, badge: false, eyeStyle: 'blade', bottom: 'shorts', build: 'regular' }, face: { cut: 0.3, squint: 0.15, mouth: 'smirk' },
    outfit: { spar: { col: Object.assign(cloth('#8a8c96', '#1c1c24'), { sh: '#1c1c24', shL: '#2e2e3a', shS: '#0e0e14', shoe: '#1c1c24', shoeS: '#0a0a0e', accent: '#2a55d0' }),
        costume: { sleeve: 'none', armW: 0.85, hood: false, pocket: false, gloves: true, gloveCol: '#2a55d0', fabric: 'jersey', shortsFabric: 'satin', piping: '#2a55d0',
          body: (g, C) => { C.map('XF'); if (!C.back) C.stroke([[-0.45, 1.3], [0, 1.6], [0.45, 1.3]], C.IL * 1.8, 'rgba(0,0,0,0.3)'); C.map('XK'); } } },
      street: { col: cloth('#2a55d0', '#2c2c34'), costume: { hood: false, pocket: false, fabric: 'nylon', pantsFabric: 'jersey', body: (g, C) => { if (!C.back) zipper(g, C, 0, 1.32, C.hemTop); } } } },
    head: H => { if (!H.opts || H.opts.outfit !== 'street') headgear(_g, H, '#2a55d0'); else hairShape(_g, H, { col: '#16101c', hairY: 0.68, k: 1, front: [[1.3, 0.97], [0.6, 1.08], [0, 1.1], [-0.6, 1.08], [-1.3, 0.97]], side: [[1.0, 0.97], [0.4, 1.08], [-0.4, 1.1], [-1.2, 1.06], [-2.0, 0.96]] }); } },
};


// ---------------------------------------------------------------- hand extras for every character (Kirito included):
// opts.hold = { R: 'coin', L: ['envelope', {open: true}] } draws a cast_props.js prop in that hand, upright on screen, under the fingers;
// opts.pads = true (or 'L'/'R') puts a focus pad on the hands, face toward the camera (hold_pads; the cornerman, Nana).
// Kirito: opts.gloves = true gives him boxing gloves in his own purple (the fight, sparring); opts.wristWrap = 'L'|'R'|true a black band.
export const KIRITO_GLOVE = '#7748cc';
function handExtras(c, opts) { if (!opts.hold && !opts.pads) return false; const prev = c.hand;
  c.hand = (g, hs, side, kind, far, A) => { const k = side < 0 ? 'L' : 'R', pad = opts.pads === true || opts.pads === k, it = opts.hold && opts.hold[k];
    if (pad) { g.save(); g.rotate(-(A.ang || 0)); PROPS.pad(g, 0, 0.42 * hs, A.s * 0.95, { rot: -side * 0.15 }); g.restore(); return true; }
    if (!it) return prev ? prev(g, hs, side, kind, far, A) : false;
    const [name, po] = Array.isArray(it) ? it : [it, {}], at = po.at || [0, 0.48];
    g.save(); g.rotate(-(A.ang || 0)); PROPS[name](g, at[0] * hs * side, at[1] * hs, A.s * (po.scale || 1), po); g.restore();
    if (prev && prev(g, hs, side, kind, far, A)) return true;
    if (po.over) { g.save(); g.rotate(-(A.ang || 0)); PROPS[name](g, at[0] * hs * side, at[1] * hs, A.s * (po.scale || 1), po); g.restore(); return true; }
    return false; };
  return true; }
function wristBand(g, hs, k, w) { if (w !== true && w !== k) return; g.save(); g.fillStyle = '#0c0b10'; g.beginPath(); g.roundRect(-0.2 * hs, -0.2 * hs, 0.4 * hs, 0.17 * hs, 0.04 * hs); g.fill(); g.strokeStyle = 'rgba(120,120,140,0.5)'; g.lineWidth = hs * 0.012; g.stroke(); g.restore(); }

// sleeve stripes and other per-arm extras are drawn by the hand hook (it runs in the arm's frame)
function makeCostume(spec, out, F, tags, opts) {
  const c = Object.assign({}, out.costume || {});
  const head = spec.head, wantHead = !!head || tags.length;
  if (wantHead) { const prev = c.head; c.head = (g, H) => { _g = g; H.opts = opts; if (head && !(H.back && spec.noHairBack)) head(H); if (prev) prev(g, H); faceSpecials(g, H, tags); }; }
  if (spec.headBack) c.headBack = (g, H) => { _g = g; H.opts = opts; spec.headBack(H); };
  if (spec.hand) { const prev = c.hand; c.hand = (g, hs, side, kind, far, A) => spec.hand(g, hs, side, kind, far, A, opts) || (prev ? prev(g, hs, side, kind, far, A) : false); }
  if (opts.fingers != null && !c.gloves) { const prev = c.hand; c.hand = (g, hs, side, kind, far, A) => { const n = Array.isArray(opts.fingers) ? opts.fingers[side < 0 ? 0 : 1] : (side > 0 ? opts.fingers : null);
    if (n == null) return prev ? prev(g, hs, side, kind, far, A) : false; drawFingers(g, hs, side, far, n, A); return true; }; }
  if (c.gloves) { const gc = c.gloveCol || spec.accent; c.hand = (g, hs, side, kind, far) => { drawGloveHand(g, hs, side, far, gc); return true; }; }
  return c;
}

// counting hand: palm toward the camera, n fingers up (0 = fist), thumb out at 5
function drawFingers(g, hs, side, far, n, A) { const skin = far ? '#1d1729' : '#2f2643', sk = () => { g.fillStyle = skin; g.fill(); g.strokeStyle = INK; g.lineWidth = A.OL * 0.85; g.stroke(); };
  g.save(); g.rotate(-(A.ang || 0));   // undo the forearm angle: fingers point up the screen
  const f = Math.min(4, n), th = n >= 5;
  for (let i = 0; i < 4; i++) { const a = -0.3 + i * 0.2, L = i < f ? 0.3 : 0.1; g.save(); g.translate((-0.13 + i * 0.087) * hs, -0.12 * hs); g.rotate(a * 0.4); g.beginPath(); g.ellipse(0, -L * 0.5 * hs, 0.045 * hs, (L * 0.5 + 0.04) * hs, 0, 0, 7); sk(); g.restore(); }
  g.beginPath(); g.ellipse(0, 0, 0.17 * hs, 0.18 * hs, 0, 0, 7); sk();
  g.save(); g.translate(side * 0.15 * hs, 0.02 * hs); g.rotate(side * (th ? 0.9 : 0.3)); g.beginPath(); g.ellipse(0, -0.08 * hs, 0.05 * hs, 0.12 * hs, 0, 0, 7); sk(); g.restore();
  g.restore(); }

// ---------------------------------------------------------------- face specials on any head: the black wrap, bandages, tears
function faceSpecials(g, H, tags) {
  if (!tags.length || H.back && !tags.includes('wrap')) return;
  const { hx, hy, hr, T } = H, d = T >= 0 ? 1 : -1, at = Math.abs(T);
  if (tags.includes('wrap') || tags.includes('bandaged')) { const band = tags.includes('bandaged'), y0 = hy - hr * 0.2, y1 = hy + hr * 0.26;
    g.save(); g.beginPath(); g.arc(hx, hy, hr * 1.01, 0, 7); g.clip();
    g.fillStyle = band ? '#ece6dc' : '#0b0a0e'; g.fillRect(hx - hr * 1.1, y0, hr * 2.2, y1 - y0);
    if (band) { g.strokeStyle = 'rgba(150,135,120,0.6)'; g.lineWidth = hr * 0.02; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(hx - hr, y0 + (k + 0.6) * (y1 - y0) / 4.2 - hr * 0.04); g.lineTo(hx + hr, y0 + (k + 0.6) * (y1 - y0) / 4.2 + hr * 0.04); g.stroke(); } }
    else { g.strokeStyle = 'rgba(120,120,140,0.35)'; g.lineWidth = hr * 0.025; g.beginPath(); g.moveTo(hx - hr, y0 + hr * 0.05); g.lineTo(hx + hr, y0 + hr * 0.07); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = hr * 0.04; g.beginPath(); g.moveTo(hx - hr * 0.8, y0 + hr * 0.12); g.quadraticCurveTo(hx, y0 + hr * 0.06, hx + hr * 0.8, y0 + hr * 0.12); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = H.OL * 0.8; g.beginPath(); g.moveTo(hx - hr, y0); g.lineTo(hx + hr, y0); g.moveTo(hx - hr, y1); g.lineTo(hx + hr, y1); g.stroke(); g.restore();
    // the knot and two tails at the back of the head
    const kx = hx - d * hr * (at > 0.3 ? 0.98 : 0) , ky = (y0 + y1) / 2; if (at > 0.3 || H.back) { const bx = H.back ? hx : kx;
      g.fillStyle = band ? '#e0d9cf' : '#121016'; g.strokeStyle = INK; g.lineWidth = H.OL * 0.7;
      for (const [a, L] of [[0.35, 0.55], [0.75, 0.45]]) { g.beginPath(); g.moveTo(bx, ky - hr * 0.05); g.quadraticCurveTo(bx - d * hr * 0.3, ky + hr * L * 0.5, bx - d * hr * (0.15 + a * 0.3), ky + hr * L); g.lineTo(bx - d * hr * (0.05 + a * 0.3), ky + hr * L * 0.95); g.quadraticCurveTo(bx - d * hr * 0.12, ky + hr * L * 0.4, bx, ky + hr * 0.06); g.closePath(); g.fill(); g.stroke(); }
      g.beginPath(); g.ellipse(bx, ky, hr * 0.1, hr * 0.13, 0, 0, 7); g.fill(); g.stroke(); } }
  if (tags.includes('tears')) { g.save(); g.fillStyle = 'rgba(200,225,255,0.9)'; for (const sd of [-1, 1]) { if (at > 0.8 && sd * T < 0) continue; const ex = hx + (sd * 0.33 + T * 0.4) * hr, ey = hy + hr * 0.25;
    g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo(ex + hr * 0.07, ey + hr * 0.2, ex, ey + hr * 0.24); g.quadraticCurveTo(ex - hr * 0.07, ey + hr * 0.2, ex, ey); g.fill(); } g.restore(); }
}

// ---------------------------------------------------------------- entry point
/** where drawCast puts the head of a character standing straight: {x, y, r} in px (for framing close-ups and anchoring FX) */
export function castHead(x, y, s, opts = {}) { const spec = CAST[opts.who || 'kirito'], R = ageRig(opts.age ?? spec.age), f = R.f * (spec.height || 1) * (opts.scale || 1), s2 = s * f;
  return { x, y: groundY(y, s) - groundOf(R) * s2, r: s2 * R.headK }; }
// Light (STYLE "light like the reference"): opts.light = true | {ang, warm, cool, rim, k, fall} | false; or once per scene setCastLight({...}).
// Warm hard rim toward the key, cool bounce on the far side, key falloff (rig_detail.lit). Off unless asked, so older shots stay pixel-identical.
let CAST_LIGHT = null;
export function setCastLight(L) { CAST_LIGHT = L || null; }
export function drawCast(g, x, y, s, opts = {}) {
  const L = opts.light === undefined ? CAST_LIGHT : opts.light;
  if (!L) return drawCastRaw(g, x, y, s, opts);
  const gy = groundY(y, s), f = 1.25 * (opts.scale || 1) * ((CAST[opts.who || 'kirito'] || {}).height || 1);
  let out; DET.lit(g, [x - s * 4.2 * f, y - s * 2.6 * f, x + s * 4.2 * f, gy + s * 0.6], gg => { out = drawCastRaw(gg, x, y, s, opts); }, L === true ? { rim: s * 0.07 } : Object.assign({ rim: s * 0.07 }, L));
  return out;
}
function drawCastRaw(g, x, y, s, opts = {}) {
  const who = opts.who || 'kirito', spec = CAST[who]; if (!spec) throw new Error('cast2d: unknown character ' + who);
  let R = ageRig(opts.age ?? spec.age), f;
  const outfit = opts.outfit || spec.outfits[0], dyn = spec.dyn ? spec.dyn(opts) : null, O = Object.assign({}, (spec.outfit && spec.outfit[outfit]) || {}, dyn ? { col: dyn.col, build: dyn.build } : {}, dyn && dyn.costume ? { costume: dyn.costume } : {});
  if (dyn) opts = Object.assign({}, opts, { _dyn: dyn, scale: (opts.scale || 1) * (dyn.scale || 1) });
  f = R.f * (spec.height || 1) * (opts.scale || 1); const gy = groundY(y, s), s2 = s * f, y2 = gy - groundOf(R) * s2;
  const { F, tags } = parseFace(opts.face, spec.face || {});
  const o = Object.assign({}, spec.base || {}, O, opts, { kid: R.kid, bodyK: R.bodyK, headK: R.headK, face: undefined, faceOver: Object.assign(F, opts.faceOver || {}) });
  if (O.bottom && !opts.bottom) o.bottom = O.bottom;
  if (who === 'kirito') { if (!o.bottom) o.bottom = 'pants'; const c = {}; if (tags.length) c.head = (gg, H) => faceSpecials(gg, H, tags);
    if (opts.gloves && !o.glove) o.glove = KIRITO_GLOVE;   // the rig's own glove (drawGlove2d), so the moves2d verbs see it
    if (opts.wristWrap) { const prev = c.hand; c.hand = (gg, hs, side, kind, far, A) => { if (!opts.gloves) wristBand(gg, hs, side < 0 ? 'L' : 'R', opts.wristWrap); return prev ? prev(gg, hs, side, kind, far, A) : false; }; }
    if (handExtras(c, opts) || Object.keys(c).length) o.costume = c; return drawKiritoHoodie(g, x, y2, s2, o); }
  o.costume = makeCostume(spec, O, F, tags, opts);
  if (O.costume && O.costume.sleeveStripe) { const prev = o.costume.hand; o.costume.hand = (gg, hs, side, kind, far, A) => { stripeCuff(gg, hs, side, far); return prev ? prev(gg, hs, side, kind, far, A) : false; }; }
  handExtras(o.costume, opts);
  return drawKiritoHoodie(g, x, y2, s2, o);
}
// the track jacket's two white cuff stripes (in the hand frame, just above the cuff)
function stripeCuff(g, hs, side, far) { g.save(); g.fillStyle = far ? '#b8b2bc' : '#f4f0ea'; for (const k of [-0.2, -0.27]) g.fillRect(-0.14 * hs, k * hs, 0.28 * hs, 0.03 * hs); g.restore(); }

/** the clothes colours drawCast would use for opts (for top-view drawings and props): {top, topS, bottom, shoe, glove|null, shorts|null} */
export function castColors(opts = {}) {
  const who = opts.who || 'kirito', spec = CAST[who], outfit = opts.outfit || spec.outfits[0];
  if (who === 'kirito') return { top: '#7748cc', topS: '#5532a0', bottom: '#363b52', shoe: '#f1edf6', glove: opts.gloves ? KIRITO_GLOVE : null, shorts: null };
  const dyn = spec.dyn ? spec.dyn(opts) : null, O = (spec.outfit && spec.outfit[outfit]) || {}, c = (dyn && dyn.col) || O.col || cloth('#5a5a66');
  const cs = O.costume || {}, bare = cs.sleeve === 'none' && cs.hem === false;
  return { top: bare ? '#2f2643' : c.h, topS: bare ? '#1d1729' : c.hS, bottom: (O.bottom || spec.base?.bottom) === 'shorts' ? c.sh || c.pants : c.pants, shoe: c.shoe || '#eeeaf2', glove: cs.gloves ? (cs.gloveCol || spec.accent) : null, shorts: (O.bottom === 'shorts') ? c.sh : null, bare };
}
