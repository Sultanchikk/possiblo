// SET (library, bx-sets): doctor_office. An eye clinic exam room, morning of the fight (c01_s008, c09, c10).
// Bible: an eye chart, a penlight, a plant, a red fire extinguisher, a doorway; soft daylight.
// Room 4.2 m (x) by 5 m (z), 2.7 m high. Floor y = 0. The patient chair faces the chart wall (-z); the doorway is behind it (+z wall),
// opening onto a bright corridor (Nana stands there, backlit); the window is on the left (-x) wall, a city outside on its own card.
// LIGHT (docs/STYLE.md "light like a film set"): one motivated key, low morning sun through the window's venetian blinds: a hard warm
// patch and slat stripes across the floor (the chair's shadow cut out of it), shafts in the air with dust; the ceiling panels are off,
// the room falls off into cool shade toward the door wall; the backlit eye chart is the second, cold source.
// Real construction (exam-lane photos): Snellen chart in a lightbox, an ophthalmic stand beside the chair (column, phoropter parked on
// its arm, slit-lamp table), a wall diagnostic set (otoscope / ophthalmoscope handles in chargers, coiled cords), glove-box rack,
// sharps box, sanitizer dispenser, sockets on cable trunking, rubber cove skirting, speckled vinyl tiles, mineral ceiling tiles.
// A.saturate({ plant: 1, extinguisher: 1, '*': 0 }) repaints parts in colour or grey: the colours return one by one in c10_s014.
import * as K from '/core/kit.js'; import { card, vgrad, rgrad } from '/scenes/lib/flat2d.js';
import { layer, person as litPerson, billboards, glow, dust, crispLook, FONT } from '/scenes/lib/set_kit.js'; const { THREE } = K;
import { plaster, vinyl, ceilingTiles, lightPatch, steel, wood, scratches, scuffs, grime, blotch, bolt, tape, cable, shade } from '/scenes/lib/mat2d.js';

export const ROOM = { X: 2.1, Z0: -2.5, Z1: 2.5, H: 2.7, DOOR: [0.25, 1.25], DOOR_H: 2.1, WIN: [-1.1, 1.0, 0.85, 2.25] };   // WIN: z0, z1, y0, y1 on the -x wall
const { X, Z0, Z1, H } = ROOM, R = K.rnd;
const WALL = '#adb7b3';
// the sun: a ray leaves the window going +x, down 0.55 and +z 0.25 per metre of x
const hit = (z, y) => [-X + y / 0.55, z + 0.25 * y / 0.55];
const WMUL = -0.05, SLAT0 = 1.45, SLAT = 0.045, SLAT_W = 0.026;   // window mullion z; blinds come down to y SLAT0; slat pitch and width

function snellen(g, W, Hh, m) {   // the chart face, a backlit translucent panel
  g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, W, Hh);
  const lines = [['E', '20/200'], ['F P', '20/100'], ['T O Z', '20/70'], ['L P E D', '20/50'], ['P E C F D', '20/40'], ['E D F C Z P', '20/30'], ['F E L O P Z D', '20/25'], ['D E F P O T E C', '20/20']];
  let y = 0.07 * m; const sizes = [0.16, 0.085, 0.06, 0.045, 0.036, 0.028, 0.022, 0.017];
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  lines.forEach(([t, l], i) => { const sz = sizes[i] * m; y += sz * 1.25 + 0.01 * m; g.fillStyle = '#111'; g.font = `700 ${sz}px "Liberation Serif", "DejaVu Serif", serif`; g.fillText(t.split(' ').join('  '), W / 2, y);
    g.font = `500 ${0.012 * m}px "Liberation Sans", sans-serif`; g.fillStyle = '#555'; g.textAlign = 'left'; g.fillText(l, 0.02 * m, y); g.textAlign = 'right'; g.fillText(String(i + 1), W - 0.02 * m, y); g.textAlign = 'center';
    if (i === 4) { g.fillStyle = '#c81e2a'; g.fillRect(0.06 * m, y + 0.007 * m, W - 0.12 * m, 0.004 * m); } if (i === 6) { g.fillStyle = '#2a8a3a'; g.fillRect(0.06 * m, y + 0.006 * m, W - 0.12 * m, 0.004 * m); } });
  const r = R(4); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(120,110,90,${0.04 + r() * 0.06})`; g.beginPath(); g.arc(r() * W, r() * Hh, (0.002 + r() * 0.006) * m, 0, 7); g.fill(); }   // fly specks, fingerprints
  g.fillStyle = vgrad(g, 0, Hh, 'rgba(255,255,255,0)', 'rgba(120,110,90,0.08)'); g.fillRect(0, 0, W, Hh);
}

// ---------- wall fixtures, painted in place (x, y = top-left in px; m = px per metre)
const rrect = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function plate(g, x, y, w, h, m) { g.fillStyle = 'rgba(20,24,30,0.28)'; rrect(g, x + 0.003 * m, y + 0.004 * m, w, h, 0.006 * m); g.fill();
  g.fillStyle = vgrad(g, y, y + h, '#f6f5f0', '#d6d4cc'); rrect(g, x, y, w, h, 0.006 * m); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 2, y + 1); g.lineTo(x + w - 2, y + 1); g.stroke();
  blotch(g, x + w * 0.6, y + h * 0.7, w * 0.3, h * 0.2, '#6a625a', 0.12, (x + y) | 0); }   // finger grime
function socket(g, x, y, m) { const w = 0.146 * m, h = 0.086 * m; plate(g, x, y, w, h, m);
  for (const u of [0.27, 0.73]) { const cx = x + u * w, cy = y + h / 2; g.fillStyle = '#e4e2da'; rrect(g, cx - 0.026 * m, cy - 0.028 * m, 0.052 * m, 0.056 * m, 0.008 * m); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#2a2a2e'; g.fillRect(cx - 0.013 * m, cy - 0.012 * m, 0.004 * m, 0.012 * m); g.fillRect(cx + 0.009 * m, cy - 0.012 * m, 0.004 * m, 0.012 * m); g.beginPath(); g.arc(cx, cy + 0.012 * m, 0.004 * m, 0, Math.PI, true); g.fill(); }
  bolt(g, x + w / 2, y + h / 2, m, { size: 0.007, kind: 'screw', washer: false }); }
function switchPlate(g, x, y, m) { const w = 0.08 * m, h = 0.12 * m; plate(g, x, y, w, h, m); g.fillStyle = vgrad(g, y + 0.03 * m, y + 0.09 * m, '#ffffff', '#cfcdc4'); rrect(g, x + 0.022 * m, y + 0.03 * m, 0.036 * m, 0.06 * m, 0.004 * m); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.3)'; g.stroke(); for (const v of [0.012, 0.108]) bolt(g, x + w / 2, y + v * m, m, { size: 0.006, kind: 'screw', washer: false }); }
function trunking(g, x0, x1, y, m) { const h = 0.045 * m; g.fillStyle = 'rgba(20,24,30,0.25)'; g.fillRect(x0, y + h, x1 - x0, 0.006 * m);
  g.fillStyle = vgrad(g, y, y + h, '#f4f3ee', '#cfcdc5'); g.fillRect(x0, y, x1 - x0, h); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(x0, y, x1 - x0, 1.5);
  for (let x = x0 + 0.9 * m; x < x1; x += 1.8 * m) { g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(x, y, 1.5, h); } grime(g, x0, y, x1 - x0, h, m, { amt: 0.25, edge: 'top', col: '90,86,76', seed: x0 | 0, specks: 0.2 }); }
function framed(g, x, y, w, h, m, inner, { frame = '#2c2e34', mat = 0.03 } = {}) { const f = 0.018 * m;
  g.fillStyle = 'rgba(20,24,30,0.3)'; g.fillRect(x + 0.006 * m, y + 0.01 * m, w, h);
  g.fillStyle = frame; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1; g.strokeRect(x + 1, y + 1, w - 2, h - 2);
  g.fillStyle = '#f4f2ea'; g.fillRect(x + f, y + f, w - 2 * f, h - 2 * f); g.save(); g.beginPath(); g.rect(x + f + mat * m, y + f + mat * m, w - 2 * (f + mat * m), h - 2 * (f + mat * m)); g.clip();
  inner(g, x + f + mat * m, y + f + mat * m, w - 2 * (f + mat * m), h - 2 * (f + mat * m)); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.13)'; g.beginPath(); g.moveTo(x + f, y + f); g.lineTo(x + f + w * 0.45, y + f); g.lineTo(x + f + w * 0.15, y + h - f); g.lineTo(x + f, y + h - f); g.fill();   // glass reflection
  g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(x + f + w * 0.55, y + f, w * 0.1, h - 2 * f); }
function textLines(g, x, y, w, n, m, col = 'rgba(60,60,60,0.55)', pitch = 0.018) { const r = R(n * 7 + (x | 0)); g.fillStyle = col; for (let i = 0; i < n; i++) g.fillRect(x, y + i * pitch * m, w * (0.55 + r() * 0.45), Math.max(1, 0.005 * m)); }
function dispenser(g, x, y, m) {   // wall sanitizer: white body, grey push bar, a window on the gel, a drip and a stain on the wall below
  blotch(g, x + 0.05 * m, y + 0.3 * m, 0.03 * m, 0.08 * m, 'rgba(150,170,180,1)', 0.25, 3);
  g.fillStyle = 'rgba(20,24,30,0.3)'; rrect(g, x + 0.006 * m, y + 0.008 * m, 0.11 * m, 0.24 * m, 0.02 * m); g.fill();
  g.fillStyle = vgrad(g, y, y + 0.24 * m, '#fbfbf8', '#c8cac6'); rrect(g, x, y, 0.11 * m, 0.24 * m, 0.02 * m); g.fill();
  g.fillStyle = '#8a9098'; rrect(g, x + 0.015 * m, y + 0.15 * m, 0.08 * m, 0.06 * m, 0.01 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 0.02 * m, y + 0.152 * m, 0.07 * m, 2);
  g.fillStyle = '#b8dce8'; g.fillRect(x + 0.035 * m, y + 0.04 * m, 0.04 * m, 0.07 * m); g.fillStyle = '#ffffff'; g.fillRect(x + 0.035 * m, y + 0.04 * m, 0.04 * m, 0.035 * m); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; g.strokeRect(x + 0.035 * m, y + 0.04 * m, 0.04 * m, 0.07 * m);
  g.fillStyle = 'rgba(160,200,210,0.8)'; g.beginPath(); g.ellipse(x + 0.055 * m, y + 0.245 * m, 0.006 * m, 0.01 * m, 0, 0, 7); g.fill(); }
function gloveRack(g, x, y, m) { const cols = ['#5a8ad0', '#3a6ab8', '#7a5ac8'], lab = ['S', 'M', 'L'];
  for (let i = 0; i < 3; i++) { const bx = x + i * 0.135 * m, by = y; g.fillStyle = 'rgba(20,24,30,0.3)'; g.fillRect(bx + 0.006 * m, by + 0.008 * m, 0.125 * m, 0.24 * m);
    g.fillStyle = vgrad(g, by, by + 0.24 * m, '#fafaf6', '#d8d6ce'); g.fillRect(bx, by, 0.125 * m, 0.24 * m); g.fillStyle = cols[i]; g.fillRect(bx, by + 0.17 * m, 0.125 * m, 0.04 * m);
    g.fillStyle = '#fff'; g.font = FONT(0.03 * m, 800); g.textAlign = 'center'; g.fillText(lab[i], bx + 0.0625 * m, by + 0.202 * m); textLines(g, bx + 0.015 * m, by + 0.12 * m, 0.09 * m, 2, m, 'rgba(60,60,70,0.5)', 0.014);
    g.fillStyle = '#2a2c30'; rrect(g, bx + 0.02 * m, by + 0.03 * m, 0.085 * m, 0.05 * m, 0.02 * m); g.fill();
    g.fillStyle = shade(cols[i], 0.35); g.beginPath(); g.moveTo(bx + 0.04 * m, by + 0.06 * m); g.quadraticCurveTo(bx + 0.06 * m, by - 0.03 * m, bx + 0.08 * m, by + 0.05 * m); g.quadraticCurveTo(bx + 0.07 * m, by + 0.08 * m, bx + 0.05 * m, by + 0.07 * m); g.fill();   // a glove tuft pulled half out
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx + 0.05 * m, by + 0.04 * m); g.quadraticCurveTo(bx + 0.06 * m, by, bx + 0.07 * m, by + 0.03 * m); g.stroke(); }
  g.strokeStyle = '#9aa0a8'; g.lineWidth = 0.006 * m; g.strokeRect(x - 0.005 * m, y + 0.05 * m, 0.415 * m, 0.2 * m); }
function sharps(g, x, y, m) { g.fillStyle = 'rgba(20,24,30,0.3)'; g.fillRect(x + 0.006 * m, y + 0.01 * m, 0.2 * m, 0.26 * m); g.fillStyle = '#8a9098'; g.fillRect(x - 0.01 * m, y + 0.2 * m, 0.22 * m, 0.03 * m);
  g.fillStyle = vgrad(g, y, y + 0.26 * m, '#f2d23a', '#c8a418'); g.fillRect(x, y + 0.04 * m, 0.2 * m, 0.22 * m); g.fillStyle = '#c8202a'; g.fillRect(x - 0.005 * m, y, 0.21 * m, 0.05 * m); g.fillStyle = '#8a1018'; g.fillRect(x + 0.06 * m, y + 0.015 * m, 0.08 * m, 0.02 * m);
  g.fillStyle = '#222'; g.font = FONT(0.022 * m, 800); g.textAlign = 'center'; g.fillText('SHARPS', x + 0.1 * m, y + 0.11 * m); g.strokeStyle = '#222'; g.lineWidth = 0.004 * m; g.beginPath(); g.arc(x + 0.1 * m, y + 0.17 * m, 0.03 * m, 0, 7); g.stroke();
  for (let k = 0; k < 3; k++) { const a = k * 2.09; g.beginPath(); g.arc(x + 0.1 * m + Math.cos(a) * 0.015 * m, y + 0.17 * m + Math.sin(a) * 0.015 * m, 0.015 * m, a + 0.5, a + 2.6); g.stroke(); }
  scratches(g, x, y, 0.2 * m, 0.26 * m, m, { n: 8, seed: 3, len: 0.03, a: 0.6 }); }
function diagSet(g, x, y, m) {   // wall diagnostic set: back plate, two handles in chargers, coiled cords, specula dispenser
  g.fillStyle = 'rgba(20,24,30,0.3)'; g.fillRect(x + 0.008 * m, y + 0.01 * m, 0.42 * m, 0.24 * m);
  g.fillStyle = vgrad(g, y, y + 0.24 * m, '#eceeee', '#b8bcbe'); rrect(g, x, y, 0.42 * m, 0.24 * m, 0.012 * m); g.fill(); g.fillStyle = '#5a6068'; g.fillRect(x + 0.02 * m, y + 0.2 * m, 0.38 * m, 0.02 * m);
  g.fillStyle = '#7ad87a'; g.beginPath(); g.arc(x + 0.36 * m, y + 0.03 * m, 0.006 * m, 0, 7); g.fill();
  for (const [u, hd] of [[0.1, 'oto'], [0.22, 'oph']]) { const hx = x + u * m; g.fillStyle = '#3a3c42'; g.fillRect(hx - 0.022 * m, y + 0.1 * m, 0.044 * m, 0.04 * m);
    g.fillStyle = '#1e1f24'; rrect(g, hx - 0.014 * m, y - 0.04 * m, 0.028 * m, 0.16 * m, 0.006 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(hx - 0.009 * m, y - 0.03 * m, 0.004 * m, 0.13 * m);
    for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(hx - 0.014 * m, y + (0.01 + k * 0.012) * m, 0.028 * m, 1); }   // knurl
    g.fillStyle = '#9aa0a8'; if (hd === 'oto') { g.beginPath(); g.moveTo(hx - 0.02 * m, y - 0.04 * m); g.lineTo(hx + 0.02 * m, y - 0.04 * m); g.lineTo(hx + 0.006 * m, y - 0.1 * m); g.lineTo(hx - 0.006 * m, y - 0.1 * m); g.fill(); }
    else { rrect(g, hx - 0.022 * m, y - 0.1 * m, 0.044 * m, 0.06 * m, 0.01 * m); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(hx, y - 0.075 * m, 0.008 * m, 0, 7); g.fill(); }
    g.strokeStyle = '#1a1b20'; g.lineWidth = 0.005 * m; for (let k = 0; k < 18; k++) { const yy = y + 0.15 * m + k * 0.013 * m; g.beginPath(); g.ellipse(hx + 0.005 * m, yy, 0.012 * m, 0.006 * m, 0, 0, 6.28); g.stroke(); } }   // coiled cord
  g.fillStyle = '#f4f4f0'; g.fillRect(x + 0.3 * m, y + 0.06 * m, 0.08 * m, 0.12 * m); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; g.strokeRect(x + 0.3 * m, y + 0.06 * m, 0.08 * m, 0.12 * m); g.fillStyle = '#d8d8d0'; for (let k = 0; k < 5; k++) g.fillRect(x + 0.31 * m, y + (0.08 + k * 0.018) * m, 0.06 * m, 0.008 * m); }
function skirting(g, W, Hh, m, seed) { const h = 0.1 * m; g.fillStyle = vgrad(g, Hh - h, Hh, '#5a5e64', '#2e3034'); g.fillRect(0, Hh - h, W, h); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, Hh - h, W, 1.5);   // rubber cove base
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, Hh - h - 2, W, 2); scuffs(g, 0, Hh - h, W, h, m, { n: Math.round(W / m * 4), seed, black: 0.2 }); grime(g, 0, Hh - h, W, h, m, { amt: 0.3, edge: 'top', col: '200,195,180', seed, specks: 0.3 }); }
function dado(g, W, y, m, seed) { const r = R(seed), h = 0.06 * m; g.fillStyle = 'rgba(20,24,30,0.22)'; g.fillRect(0, y + h, W, 0.01 * m);
  g.fillStyle = vgrad(g, y, y + h, '#d8dcd6', '#a9b0ac'); g.fillRect(0, y, W, h); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(0, y, W, 1.5); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, y + h * 0.55, W, 1);
  for (let i = 0; i < W / m * 2.5; i++) { const px = r() * W, s = (0.004 + r() * 0.012) * m; blotch(g, px, y + h * (0.2 + r() * 0.7), s * 1.5, s * 0.6, '#7a7e7a', 0.6, seed + i); }   // knocks from chairs and trolleys
  scratches(g, 0, y, W, h, m, { n: Math.round(W / m * 10), seed: seed + 1, ang: 0, len: 0.08, a: 0.7 }); }

/** doctorOffice(E, o) -> {ROOM, anchors, person, update(t), saturate(map), calendar(fn), parts, bb}. o.daylight 0..1 (default 1) */
export function doctorOffice(E, o = {}) {
  const { scene, camera, GLOW, INK, SKY } = E, bb = billboards(), parts = {}, sat = { '*': 1 }, day = o.daylight ?? 1;
  INK.on = false; SKY.top = K.hex('#cfe0f4'); SKY.hor = K.hex('#eef2f6'); SKY.cover = 0;
  GLOW.on = true; GLOW.thresh = 0.86; GLOW.amount = 0.45; GLOW.tint = K.hex('#fff4e2');
  crispLook(E, { vig: 0.38, contrast: 1.2, sat: 1.06, shdTint: '#4a5aa0', hiTint: '#fff0d8', split: 0.08, bloomWide: 0.12, dofAmt: 4, dofRange: 0.35 });
  // every part is registered so it can be repainted in grey or colour
  const desat = (g, W, Hh, k) => { if (k >= 0.999) return; const c = document.createElement('canvas'); c.width = W; c.height = Hh; c.getContext('2d').drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, Hh); g.filter = `saturate(${k})`; g.drawImage(c, 0, 0); g.filter = 'none'; };   // one filtered copy (a filter on every draw call is very slow)
  const mk = (name, w, h, draw, opts) => { const fn = (g, W, Hh, ppm) => { g.clearRect(0, 0, W, Hh); draw(g, W, Hh, ppm); desat(g, W, Hh, sat[name] ?? sat['*']); };
    const c = card(scene, w, h, fn, opts); (parts[name] = parts[name] || []).push([c, fn]); return c; };
  // wall: plaster with holes (cut-outs are transparent), rubber skirting, a dado rail; paint() adds the wall's own fixtures; lt = light falloff [left, right]
  const wall = (name, w, hh, pos, rot, holes, paint, ppm, lt, seed) => mk(name, w, hh, (g, W, Hh) => { const m = W / w;
    plaster(g, 0, 0, W, Hh, m, { col: WALL, seed });
    dado(g, W, Hh - 0.95 * m, m, seed + 2); skirting(g, W, Hh, m, seed + 3);
    if (paint) paint(g, W, Hh, m);
    { const c = a => a >= 0 ? `rgba(255,246,228,${a})` : `rgba(14,20,36,${-a})`, gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, c(lt[0])); gr.addColorStop(1, c(lt[1])); g.fillStyle = gr; g.fillRect(0, 0, W, Hh); }
    g.fillStyle = '#000'; g.globalCompositeOperation = 'destination-out'; for (const [u0, u1, v0, v1] of holes || []) g.fillRect(u0 * m, Hh - v1 * m, (u1 - u0) * m, (v1 - v0) * m); g.globalCompositeOperation = 'source-over';
    for (const [u0, u1, v0, v1] of holes || []) { const x0 = u0 * m, x1 = u1 * m, y0 = Hh - v1 * m, y1 = Hh - v0 * m, f = 0.05 * m;   // architrave: painted softwood, gloss, chipped at hand height
      g.fillStyle = vgrad(g, y0 - f, y1, '#eef0ea', '#c4c8c0'); g.fillRect(x0 - f, y0 - f, f, y1 - y0 + f); g.fillRect(x1, y0 - f, f, y1 - y0 + f); g.fillRect(x0 - f, y0 - f, x1 - x0 + 2 * f, f); if (v0 > 0.01) g.fillRect(x0 - f, y1, x1 - x0 + 2 * f, f * 0.8);
      g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1.5; g.strokeRect(x0 - f, y0 - f, x1 - x0 + 2 * f, y1 - y0 + f + (v0 > 0.01 ? f * 0.8 : 0)); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(x0 - f + 2, y1); g.lineTo(x0 - f + 2, y0 - f + 2); g.lineTo(x1 + f - 2, y0 - f + 2); g.stroke();
      scuffs(g, x0 - f, y1 - 1.2 * m, f, 0.5 * m, m, { n: 10, seed: seed + 9, black: 0.5 }); } },
    { pos, rot, ppm });

  // ---- floor: speckled vinyl tiles; caster arcs by the desk, the chair's worn ring; the sun through the blinds, the chair's shadow cut out of it
  const F = (x, z, m) => [(x + X) * m, (z - Z0) * m];
  mk('floor', 2 * X, Z1 - Z0, (g, W, Hh) => { const m = W / (2 * X), r = R(3);
    vinyl(g, 0, 0, W, Hh, m, { seed: 31, path: [...F(0.4, 1.6, m), 0.7 * m, 1.6 * m] });
    { const [cx, cz] = F(0, 0.35, m); g.fillStyle = rgrad(g, cx, cz, 0.5 * m, 'rgba(50,46,40,0.25)', 'rgba(50,46,40,0)'); g.fillRect(cx - 0.5 * m, cz - 0.5 * m, m, m);   // chair base wear, a dark rubber ring
      g.strokeStyle = 'rgba(20,20,24,0.35)'; g.lineWidth = 0.01 * m; g.beginPath(); g.ellipse(cx, cz, 0.3 * m, 0.3 * m, 0, 0, 7); g.stroke(); }
    for (let i = 0; i < 45; i++) { const [cx, cz] = F(1.1 + (r() - 0.5) * 0.9, 0.9 + (r() - 0.5) * 1.1, m), a = r() * 6.28; g.strokeStyle = `rgba(20,20,28,${0.08 + r() * 0.16})`; g.lineWidth = (0.003 + r() * 0.006) * m; g.beginPath(); g.arc(cx, cz, (0.15 + r() * 0.5) * m, a, a + 0.3 + r() * 0.8); g.stroke(); }   // stool caster arcs
    { const [px, pz] = F(-1.2, 1.9, m); g.fillStyle = 'rgba(0,0,0,0.15)'; g.beginPath(); g.ellipse(px + 3, pz + 3, 0.012 * m, 0.006 * m, 0.4, 0, 7); g.fill(); g.fillStyle = '#f8f8f4'; g.beginPath(); g.ellipse(px, pz, 0.012 * m, 0.009 * m, 0.4, 0, 7); g.fill(); }   // a dropped cotton ball
    { const [px, pz] = F(1.55, -0.4, m); g.save(); g.translate(px, pz); g.rotate(0.5); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(3, 3, 0.07 * m, 0.05 * m); g.fillStyle = '#efe9d8'; g.fillRect(0, 0, 0.07 * m, 0.05 * m); g.fillStyle = 'rgba(80,80,90,0.5)'; g.fillRect(0.01 * m, 0.015 * m, 0.05 * m, 2); g.fillRect(0.01 * m, 0.028 * m, 0.04 * m, 2); g.restore(); }   // a torn appointment slip
    // sun: the open lower panes give two hard patches (the mullion between them), the blinds give stripes; the chair and the desk block some of it
    const pane = [[ROOM.WIN[0] + 0.05, WMUL - 0.025], [WMUL + 0.025, ROOM.WIN[1] - 0.05]], P = (z, y) => F(...hit(z, y), m), q = (z0, z1, y0, y1) => [P(z0, y0), P(z1, y0), P(z1, y1), P(z0, y1)];
    const open = pane.map(([z0, z1]) => q(z0, z1, ROOM.WIN[2] + 0.05, SLAT0 - 0.03)), stripes = [];
    for (let y = SLAT0; y < ROOM.WIN[3] - 0.06; y += SLAT) for (const [z0, z1] of pane) stripes.push(q(z0, z1, y + SLAT_W, y + SLAT));
    const cut = [[F(-0.28, 0.22, m), F(0.28, 0.22, m), F(2.4, 0.95, m), F(2.4, 1.4, m), F(-0.28, 0.5, m)], [F(1.42, 0.2, m), F(2.2, 0.2, m), F(2.2, 1.8, m), F(1.42, 1.8, m)]];
    lightPatch(g, [...open, ...stripes], m, { col: '255,226,180', a: 0.85 * day, soft: 0.008, cut });
    lightPatch(g, [...open, ...stripes], m, { col: '255,190,120', a: 0.3 * day, soft: 0.06, cut, blend: 'lighter' });   // bloom of the patch into the vinyl
  }, { pos: [0, 0, (Z0 + Z1) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 260 });

  // ---- ceiling: mineral tiles, two LED panels (off), a supply-air grille with dust streaks, a smoke detector, a sprinkler head
  mk('ceiling', 2 * X, Z1 - Z0, (g, W, Hh) => { const m = W / (2 * X); ceilingTiles(g, 0, 0, W, Hh, m, { seed: 41 });
    for (const z of [1.2, 3.0]) { const x0 = (X - 0.6) * m, y0 = z * m; g.fillStyle = '#c8ccd0'; g.fillRect(x0, y0, 1.2 * m, 0.6 * m); g.fillStyle = vgrad(g, y0, y0 + 0.6 * m, '#dfe2e4', '#c2c6ca'); g.fillRect(x0 + 0.03 * m, y0 + 0.03 * m, 1.14 * m, 0.54 * m);
      g.strokeStyle = 'rgba(120,128,136,0.35)'; g.lineWidth = 1; for (let k = 1; k < 24; k++) { g.beginPath(); g.moveTo(x0 + k * 0.05 * m, y0 + 0.03 * m); g.lineTo(x0 + k * 0.05 * m, y0 + 0.57 * m); g.stroke(); }
      g.fillStyle = 'rgba(40,40,40,0.25)'; for (let k = 0; k < 7; k++) g.fillRect(x0 + (0.1 + k * 0.15) * m, y0 + 0.1 * m, 2, 2); }   // dead flies in the diffuser
    { const x0 = 0.5 * m, y0 = 4.1 * m; g.fillStyle = '#e8eae8'; g.fillRect(x0, y0, 0.6 * m, 0.6 * m); for (let k = 0; k < 4; k++) { g.strokeStyle = '#a8aeb2'; g.lineWidth = 0.02 * m; g.strokeRect(x0 + (0.05 + k * 0.06) * m, y0 + (0.05 + k * 0.06) * m, (0.5 - k * 0.12) * m, (0.5 - k * 0.12) * m); }
      for (const s of [-1, 1]) { g.fillStyle = rgrad(g, x0 + 0.3 * m + s * 0.38 * m, y0 + 0.3 * m, 0.22 * m, 'rgba(60,56,50,0.14)', 'rgba(60,56,50,0)'); g.fillRect(x0 + 0.3 * m + s * 0.38 * m - 0.22 * m, y0 + 0.08 * m, 0.44 * m, 0.44 * m); } }   // grime blown out of the grille
    { const [x, y] = [(X + 0.8) * m, 2.4 * m]; g.fillStyle = '#f4f4f2'; g.beginPath(); g.arc(x, y, 0.06 * m, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1.5; g.stroke(); g.beginPath(); g.arc(x, y, 0.035 * m, 0, 7); g.stroke(); g.fillStyle = '#c83a2a'; g.beginPath(); g.arc(x + 0.02 * m, y, 0.005 * m, 0, 7); g.fill(); }
    { const [x, y] = [(X - 1.2) * m, 3.7 * m]; g.fillStyle = '#d8dade'; g.beginPath(); g.arc(x, y, 0.035 * m, 0, 7); g.fill(); g.fillStyle = '#b8862a'; g.beginPath(); g.arc(x, y, 0.012 * m, 0, 7); g.fill(); g.fillStyle = '#c83a2a'; g.fillRect(x - 0.004 * m, y - 0.02 * m, 0.008 * m, 0.04 * m); }
    g.fillStyle = vgrad(g, 0, Hh, 'rgba(14,20,36,0.1)', 'rgba(14,20,36,0.35)'); g.fillRect(0, 0, W, Hh); },
    { pos: [0, H, (Z0 + Z1) / 2], rot: [Math.PI / 2, 0, 0], ppm: 150 });

  // ---- chart wall (-z): the lightbox eye chart and its cord, the eye poster, a clock, sockets on trunking
  const CH = [0, 1.45], CW = 0.62, CHH = 0.95;
  wall('wall_chart', 2 * X, H, [0, H / 2, Z0], [0, 0, 0], [], (g, W, Hh, m) => { const P = (x, y) => [(x + X) * m, Hh - y * m];
    trunking(g, 0, W, Hh - 0.3 * m, m); socket(g, ...P(0.3, 0.35), m); socket(g, ...P(-1.2, 0.35), m); switchPlate(g, ...P(1.75, 1.2), m);
    cable(g, [P(0.24, CH[1] - CHH / 2), P(0.25, 0.9), P(0.3, 0.6), P(0.36, 0.33)], 0.008 * m, { col: '#e8e8e4' });   // the chart's mains lead down to the socket
    { const [cx, cy] = P(1.3, 2.1), rr = 0.15 * m; g.fillStyle = 'rgba(20,24,30,0.3)'; g.beginPath(); g.arc(cx + 0.008 * m, cy + 0.012 * m, rr, 0, 7); g.fill();   // clock: black rim, glass glint, 07:55
      g.fillStyle = vgrad(g, cy - rr, cy + rr, '#3a3e46', '#16181c'); g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); g.fillStyle = '#f8f8f4'; g.beginPath(); g.arc(cx, cy, rr * 0.86, 0, 7); g.fill();
      for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, L = i % 5 ? 0.04 : 0.12; g.strokeStyle = '#222'; g.lineWidth = i % 5 ? 1 : 0.008 * m; g.beginPath(); g.moveTo(cx + Math.cos(a) * rr * 0.8, cy + Math.sin(a) * rr * 0.8); g.lineTo(cx + Math.cos(a) * rr * (0.8 - L), cy + Math.sin(a) * rr * (0.8 - L)); g.stroke(); }
      const hand = (a, L, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * L, cy - Math.cos(a) * L); g.stroke(); };
      hand((7 + 55 / 60) / 12 * 6.283, rr * 0.45, 0.012 * m, '#111'); hand(55 / 60 * 6.283, rr * 0.68, 0.008 * m, '#111'); hand(0.6, rr * 0.7, 0.003 * m, '#c81e2a');
      g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(cx - rr * 0.3, cy - rr * 0.35, rr * 0.45, rr * 0.2, -0.6, 0, 7); g.fill(); }
    { const [x0, y0] = P(-1.5, 2.05); framed(g, x0, y0, 0.52 * m, 0.7 * m, m, (q, x, y, w, h) => {   // anatomy of the eye poster
      q.fillStyle = '#f6f3ea'; q.fillRect(x, y, w, h); q.fillStyle = '#2a3a5a'; q.font = FONT(0.03 * m, 800); q.textAlign = 'center'; q.fillText('THE HUMAN EYE', x + w / 2, y + 0.04 * m);
      const ex = x + w * 0.48, ey = y + h * 0.45, er = w * 0.36; q.fillStyle = '#f2dcd2'; q.beginPath(); q.arc(ex, ey, er, 0, 7); q.fill(); q.strokeStyle = '#c87a6a'; q.lineWidth = 0.006 * m; q.stroke();
      q.fillStyle = '#e8a890'; q.beginPath(); q.arc(ex, ey, er * 0.85, 0.6, -0.6, true); q.fill(); q.fillStyle = '#f6ece4'; q.beginPath(); q.arc(ex, ey, er * 0.75, 0, 7); q.fill();
      q.fillStyle = '#3a6ab0'; q.fillRect(ex - er * 1.02, ey - er * 0.3, er * 0.1, er * 0.6); q.fillStyle = 'rgba(200,230,255,0.9)'; q.beginPath(); q.ellipse(ex - er * 0.82, ey, er * 0.14, er * 0.32, 0, 0, 7); q.fill();
      q.strokeStyle = '#c84a4a'; q.lineWidth = 1.5; for (let i = 0; i < 9; i++) { q.beginPath(); q.moveTo(ex + er * 0.9, ey + (i - 4) * er * 0.05); q.quadraticCurveTo(ex + er * 0.3, ey + (i - 4) * er * 0.2, ex - er * 0.2, ey + (i - 4) * er * 0.12); q.stroke(); }
      q.fillStyle = '#e8c860'; q.beginPath(); q.ellipse(ex + er * 1.05, ey, er * 0.2, er * 0.09, 0, 0, 7); q.fill();
      q.strokeStyle = 'rgba(40,40,40,0.6)'; q.lineWidth = 1; for (let i = 0; i < 6; i++) { const lx = x + (i % 2 ? w * 0.95 : w * 0.05), ly = y + h * (0.22 + i * 0.08); q.beginPath(); q.moveTo(lx, ly); q.lineTo(ex + (i % 2 ? 1 : -1) * er * 0.6, ey + (i - 2.5) * er * 0.2); q.stroke(); }
      textLines(q, x + 0.02 * m, y + h * 0.82, w - 0.04 * m, 5, m, 'rgba(60,60,60,0.5)', 0.012); }); }
    { const [x0, y0] = P(0.75, 1.62); g.save(); g.translate(x0, y0); g.rotate(-0.025); g.fillStyle = 'rgba(14,20,36,0.25)'; g.fillRect(4, 5, 0.21 * m, 0.297 * m); g.fillStyle = '#f6f6f2'; g.fillRect(0, 0, 0.21 * m, 0.297 * m);   // a laminated A4 sign, taped up
      g.fillStyle = '#c81e2a'; g.beginPath(); g.arc(0.105 * m, 0.08 * m, 0.045 * m, 0, 7); g.fill(); g.fillStyle = '#f6f6f2'; g.beginPath(); g.arc(0.105 * m, 0.08 * m, 0.035 * m, 0, 7); g.fill(); g.fillStyle = '#222'; g.fillRect(0.093 * m, 0.055 * m, 0.024 * m, 0.05 * m); g.fillStyle = '#c81e2a'; g.save(); g.translate(0.105 * m, 0.08 * m); g.rotate(0.785); g.fillRect(-0.045 * m, -0.005 * m, 0.09 * m, 0.01 * m); g.restore();
      g.fillStyle = '#222'; g.font = FONT(0.018 * m, 800); g.textAlign = 'center'; g.fillText('PLEASE SWITCH OFF', 0.105 * m, 0.16 * m); g.fillText('YOUR PHONE', 0.105 * m, 0.185 * m); textLines(g, 0.025 * m, 0.21 * m, 0.16 * m, 4, m, 'rgba(60,60,60,0.5)', 0.016);
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 0, 0.21 * m, 0.04 * m); tape(g, -0.01 * m, -0.012 * m, 0.05 * m, 0.022 * m, -0.5, { col: '#e8e4d4', sheen: 0.5, seed: 2 }); tape(g, 0.17 * m, -0.015 * m, 0.05 * m, 0.022 * m, 0.5, { col: '#e8e4d4', sheen: 0.5, seed: 3 }); g.restore(); }
    { const [x0, y0] = P(CH[0] - CW / 2 - 0.02, CH[1] + CHH / 2 + 0.02); g.fillStyle = 'rgba(14,20,36,0.3)'; g.fillRect(x0 + 0.025 * m, y0 + 0.035 * m, (CW + 0.08) * m, (CHH + 0.08) * m); } },   // the lightbox's shadow
    150, [0.08 * day, -0.22], 51);
  mk('chart', CW + 0.06, CHH + 0.06, (g, W, Hh) => { const m = W / (CW + 0.06);   // brushed-aluminium lightbox frame, corner screws; the face glows
    steel(g, 0, 0, W, Hh, m, { base: '#b8bcc4', brushed: 'v', wear: 0.2, rust: 0, seed: 61, dents: 0.1, smudge: 0.4 });
    g.save(); g.translate(0.03 * m, 0.03 * m); snellen(g, W - 0.06 * m, Hh - 0.06 * m, m); g.restore(); g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 2; g.strokeRect(0.03 * m, 0.03 * m, W - 0.06 * m, Hh - 0.06 * m);
    for (const [u, v] of [[0.015, 0.015], [0.985, 0.015], [0.015, 0.985], [0.985, 0.985]]) bolt(g, u * W, v * Hh, m, { size: 0.009, kind: 'screw', washer: false });
    g.fillStyle = '#2a2c30'; g.fillRect(W - 0.05 * m, Hh - 0.012 * m, 0.03 * m, 0.012 * m); },   // the rocker switch
    { pos: [CH[0], CH[1], Z0 + 0.04], ppm: 1600 });
  const chartGlow = glow(E, [CH[0], CH[1], Z0 + 0.06], 1.8, { col: [225, 238, 255], core: 0.22, opacity: 0.55 });
  // plant: a fiddle-leaf fig in a ceramic pot on a saucer; dusty leaves, one browning
  const plant = mk('plant', 0.8, 1.35, (g, W, Hh) => { const m = W / 0.8, r = R(14);
    g.fillStyle = 'rgba(14,20,30,0.3)'; g.beginPath(); g.ellipse(0.42 * m, Hh - 0.01 * m, 0.22 * m, 0.02 * m, 0, 0, 7); g.fill();
    g.fillStyle = vgrad(g, Hh - 0.03 * m, Hh, '#d8d8d2', '#9a9c98'); g.beginPath(); g.ellipse(0.4 * m, Hh - 0.02 * m, 0.19 * m, 0.02 * m, 0, 0, 7); g.fill();   // saucer
    const pot = () => { g.beginPath(); g.moveTo(0.23 * m, Hh - 0.37 * m); g.lineTo(0.57 * m, Hh - 0.37 * m); g.lineTo(0.53 * m, Hh - 0.03 * m); g.lineTo(0.27 * m, Hh - 0.03 * m); g.closePath(); };
    { const gr = g.createLinearGradient(0.23 * m, 0, 0.57 * m, 0); gr.addColorStop(0, '#fbfbf8'); gr.addColorStop(0.35, '#eeeeea'); gr.addColorStop(1, '#a8aca8'); g.fillStyle = gr; pot(); g.fill(); }
    g.save(); pot(); g.clip(); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 1; for (let y = Hh - 0.35 * m; y < Hh; y += 0.02 * m) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      grime(g, 0.2 * m, Hh - 0.37 * m, 0.4 * m, 0.34 * m, m, { amt: 0.5, edge: 'bottom', col: '110,90,60', seed: 5 }); blotch(g, 0.36 * m, Hh - 0.08 * m, 0.08 * m, 0.03 * m, '#c8b890', 0.4, 2); g.restore();   // water-line stain
    g.fillStyle = '#e4e4e0'; g.fillRect(0.22 * m, Hh - 0.39 * m, 0.36 * m, 0.03 * m); g.fillStyle = '#3a2a1c'; g.beginPath(); g.ellipse(0.4 * m, Hh - 0.375 * m, 0.16 * m, 0.012 * m, 0, 0, 7); g.fill();
    for (let i = 0; i < 40; i++) { g.fillStyle = r() < 0.5 ? '#5a4430' : '#c8c0b0'; g.fillRect((0.26 + r() * 0.28) * m, Hh - (0.38 + r() * 0.01) * m, 2, 2); }   // soil and perlite
    g.strokeStyle = '#5a4430'; g.lineWidth = 0.018 * m; g.lineCap = 'round'; g.beginPath(); g.moveTo(0.4 * m, Hh - 0.37 * m); g.bezierCurveTo(0.38 * m, Hh - 0.7 * m, 0.44 * m, Hh - 0.9 * m, 0.4 * m, 0.06 * m); g.stroke();
    g.strokeStyle = 'rgba(255,230,200,0.3)'; g.lineWidth = 0.004 * m; g.stroke();
    for (let i = 0; i < 17; i++) { const t = i / 16, sx = 0.4 * m + Math.sin(t * 9) * 0.02 * m, sy = Hh - 0.45 * m - t * (Hh - 0.55 * m), sd = i % 2 ? 1 : -1, a = sd * (0.6 + r() * 0.5) - Math.PI / 2, L = (0.17 + r() * 0.08) * m * (1 - t * 0.35);
      g.save(); g.translate(sx, sy); g.rotate(a + Math.PI / 2); const brown = i === 3, base = brown ? '#7a6a3a' : i % 3 ? '#2f6e36' : '#3a8a42';
      const leaf = () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-L * 0.55, -L * 0.25, -L * 0.5, -L * 0.95, 0, -L); g.bezierCurveTo(L * 0.5, -L * 0.95, L * 0.55, -L * 0.25, 0, 0); };
      { const gr = g.createLinearGradient(-L * 0.5, 0, L * 0.5, 0); gr.addColorStop(0, shade(base, 0.25)); gr.addColorStop(0.5, base); gr.addColorStop(1, shade(base, -0.35)); g.fillStyle = gr; leaf(); g.fill(); }
      g.save(); leaf(); g.clip(); if (brown) blotch(g, L * 0.15, -L * 0.8, L * 0.3, L * 0.25, '#5a3a1a', 0.8, i);
        g.strokeStyle = 'rgba(210,240,190,0.55)'; g.lineWidth = Math.max(1, 0.003 * m); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L * 0.95); g.stroke();
        g.lineWidth = Math.max(0.8, 0.0015 * m); for (let k = 1; k < 7; k++) { const y = -L * k / 7.5; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(-L * 0.18, y - L * 0.06, -L * 0.38, y - L * 0.12); g.moveTo(0, y); g.quadraticCurveTo(L * 0.18, y - L * 0.06, L * 0.38, y - L * 0.12); g.stroke(); }
        for (let k = 0; k < 25; k++) { g.fillStyle = 'rgba(220,215,200,0.35)'; g.fillRect((r() - 0.5) * L * 0.8, -r() * L, 1.5, 1.5); }   // dust on the leaf
        g.fillStyle = 'rgba(255,255,240,0.22)'; g.beginPath(); g.ellipse(-L * 0.18, -L * 0.55, L * 0.1, L * 0.3, 0.2, 0, 7); g.fill(); g.restore();
      g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 1; leaf(); g.stroke(); g.restore(); } },
    { pos: [-X + 0.45, 1.35 / 2, Z0 + 0.45], ppm: 700 }); bb.add(plant);

  // ---- window wall (-x): the window (aluminium frame, mullion, venetian blinds half down, pull cord), a mirror, paper towels, a poster
  const [wz0, wz1, wy0, wy1] = ROOM.WIN;
  wall('wall_window', Z1 - Z0, H, [-X, H / 2, (Z0 + Z1) / 2], [0, Math.PI / 2, 0], [[Z1 - wz1, Z1 - wz0, wy0, wy1]], (g, W, Hh, m) => { const P = (z, y) => [(Z1 - z) * m, Hh - y * m];
    trunking(g, 0, W, Hh - 0.3 * m, m); socket(g, ...P(1.6, 0.35), m); socket(g, ...P(-1.9, 0.35), m);
    { const [x0, y0] = P(2.2, 1.85); g.fillStyle = 'rgba(14,20,30,0.35)'; g.fillRect(x0 + 0.01 * m, y0 + 0.012 * m, 0.45 * m, 0.6 * m);   // mirror: steel-edged, the room's grey reflected, desilvering at the corners
      steel(g, x0, y0, 0.45 * m, 0.6 * m, m, { base: '#a8acb4', brushed: 'v', wear: 0.2, rust: 0, seed: 71 }); g.fillStyle = vgrad(g, y0, y0 + 0.6 * m, '#c8d0d4', '#8a949c'); g.fillRect(x0 + 0.015 * m, y0 + 0.015 * m, 0.42 * m, 0.57 * m);
      g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(x0 + 0.05 * m, y0 + 0.015 * m); g.lineTo(x0 + 0.2 * m, y0 + 0.015 * m); g.lineTo(x0 + 0.06 * m, y0 + 0.58 * m); g.lineTo(x0 + 0.015 * m, y0 + 0.58 * m); g.fill();
      for (const [u, v] of [[0.03, 0.03], [0.41, 0.56]]) blotch(g, x0 + u * m, y0 + v * m, 0.03 * m, 0.02 * m, '#4a4c50', 0.45, u * 100 | 0);
      blotch(g, x0 + 0.3 * m, y0 + 0.3 * m, 0.04 * m, 0.03 * m, '#e8eef0', 0.25, 4); }   // a wipe smear
    { const [x0, y0] = P(1.55, 1.55); g.fillStyle = 'rgba(14,20,30,0.3)'; g.fillRect(x0 + 0.008 * m, y0 + 0.01 * m, 0.28 * m, 0.32 * m);   // paper-towel dispenser
      g.fillStyle = vgrad(g, y0, y0 + 0.32 * m, '#fbfbf8', '#c6c8c4'); rrect(g, x0, y0, 0.28 * m, 0.32 * m, 0.02 * m); g.fill(); g.fillStyle = 'rgba(120,180,220,0.6)'; g.fillRect(x0 + 0.04 * m, y0 + 0.06 * m, 0.2 * m, 0.08 * m);
      g.fillStyle = '#f4f2ea'; g.beginPath(); g.moveTo(x0 + 0.06 * m, y0 + 0.31 * m); g.lineTo(x0 + 0.22 * m, y0 + 0.31 * m); g.lineTo(x0 + 0.21 * m, y0 + 0.4 * m); g.lineTo(x0 + 0.07 * m, y0 + 0.39 * m); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.15)'; g.stroke(); }
    dispenser(g, ...P(1.3, 1.45), m);
    { const [x0, y0] = P(-1.45, 1.95); framed(g, x0, y0, 0.42 * m, 0.56 * m, m, (q, x, y, w, h) => { q.fillStyle = '#e8f0f4'; q.fillRect(x, y, w, h);   // "Protect your eyes" sun poster
      q.fillStyle = '#f0b030'; q.beginPath(); q.arc(x + w * 0.5, y + h * 0.32, w * 0.2, 0, 7); q.fill(); q.strokeStyle = '#f0b030'; q.lineWidth = 0.006 * m; for (let i = 0; i < 12; i++) { const a = i * 0.52; q.beginPath(); q.moveTo(x + w * 0.5 + Math.cos(a) * w * 0.25, y + h * 0.32 + Math.sin(a) * w * 0.25); q.lineTo(x + w * 0.5 + Math.cos(a) * w * 0.32, y + h * 0.32 + Math.sin(a) * w * 0.32); q.stroke(); }
      q.fillStyle = '#1e1e24'; q.beginPath(); q.ellipse(x + w * 0.38, y + h * 0.33, w * 0.1, w * 0.07, 0, 0, 7); q.ellipse(x + w * 0.62, y + h * 0.33, w * 0.1, w * 0.07, 0, 0, 7); q.fill(); q.fillRect(x + w * 0.45, y + h * 0.32, w * 0.1, 3);
      q.fillStyle = '#2a4a7a'; q.font = FONT(0.032 * m, 900); q.textAlign = 'center'; q.fillText('PROTECT', x + w / 2, y + h * 0.62); q.fillText('YOUR EYES', x + w / 2, y + h * 0.7); textLines(q, x + 0.03 * m, y + h * 0.78, w - 0.06 * m, 5, m, 'rgba(40,60,80,0.45)', 0.014); }); }
    { const [x0, y0] = P(wz1 + 0.05, wy0); g.fillStyle = 'rgba(14,20,30,0.35)'; g.fillRect(x0 - 0.05 * m, y0, (wz1 - wz0 + 0.2) * m, 0.06 * m); } },   // shadow under the sill
    150, [-0.22, -0.3], 52);
  // window sill (painted MDF with a cactus, dust, a dead fly; the sun lies on it) and the window itself
  mk('sill', wz1 - wz0 + 0.2, 0.06, (g, W, Hh) => { const m = W / (wz1 - wz0 + 0.2); wood(g, 0, 0, W, Hh, m, { col: '#e6e6e0', seed: 81, worn: 0.1, varnish: 0.8 }); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(0, 0, W, 2); grime(g, 0, 0, W, Hh, m, { amt: 0.3, edge: 'bottom', seed: 8 }); },
    { pos: [-X + 0.06, wy0 - 0.03, (wz0 + wz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 500 });
  mk('sill', 0.12, wz1 - wz0 + 0.2, (g, W, Hh) => { const m = W / 0.12, r = R(9); g.fillStyle = '#e2e2dc'; g.fillRect(0, 0, W, Hh); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,110,90,${0.1 + r() * 0.2})`; g.fillRect(r() * W, r() * Hh, 1.5, 1.5); }
    g.fillStyle = '#1a1a1a'; g.beginPath(); g.ellipse(0.05 * m, 0.6 * m, 0.004 * m, 0.0025 * m, 0.5, 0, 7); g.fill(); lightPatch(g, [[[0, 0], [W, 0], [W, Hh], [0, Hh]]], m, { a: 0.5 * day, soft: 0.004 }); },
    { pos: [-X + 0.06, wy0, (wz0 + wz1) / 2], rot: [-Math.PI / 2, 0, Math.PI / 2], ppm: 500 });
  bb.add(mk('sill', 0.12, 0.17, (g, W, Hh) => { const m = W / 0.12; g.fillStyle = vgrad(g, Hh - 0.07 * m, Hh, '#c86a3a', '#8a3a1a'); g.beginPath(); g.moveTo(0.02 * m, Hh - 0.07 * m); g.lineTo(0.1 * m, Hh - 0.07 * m); g.lineTo(0.09 * m, Hh); g.lineTo(0.03 * m, Hh); g.fill();   // terracotta pot, a cactus
    g.fillStyle = '#4a8a3c'; rrect(g, 0.035 * m, 0.01 * m, 0.05 * m, Hh - 0.08 * m, 0.025 * m); g.fill(); g.fillStyle = 'rgba(255,255,220,0.35)'; g.fillRect(0.045 * m, 0.03 * m, 0.006 * m, Hh - 0.12 * m);
    g.strokeStyle = 'rgba(255,255,230,0.8)'; g.lineWidth = 1; for (let y = 0.02 * m; y < Hh - 0.08 * m; y += 0.012 * m) for (const x of [0.04, 0.06, 0.08]) { g.beginPath(); g.moveTo(x * m, y); g.lineTo(x * m + 3, y - 3); g.stroke(); } },
    { pos: [-X + 0.07, wy0 + 0.085, 0.75], ppm: 900 }));
  mk('blinds', wz1 - wz0, wy1 - wy0, (g, W, Hh) => { const m = W / (wz1 - wz0), r = R(19), Y = y => (wy1 - y) * m, U = z => (wz1 - z) * m;   // canvas left = +z
    g.clearRect(0, 0, W, Hh);
    for (let y = SLAT0; y < wy1 - 0.06; y += SLAT) { if (Math.abs(y - 1.86) < 0.01) continue; const y0 = Y(y + SLAT_W), bend = Math.abs(y - 1.68) < 0.02 ? 0.012 : 0;   // one slat missing, one bent
      for (const [z0, z1] of [[wz0 + 0.04, WMUL], [WMUL, wz1 - 0.04]]) { const x0 = U(z1), x1 = U(z0); g.fillStyle = vgrad(g, y0, y0 + SLAT_W * m, '#fff4de', '#8a8e90'); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.lineTo(x1, y0 + SLAT_W * m); g.quadraticCurveTo((x0 + x1) / 2, y0 + (SLAT_W + bend) * m, x0, y0 + SLAT_W * m); g.fill();
        g.fillStyle = 'rgba(255,248,230,0.9)'; g.fillRect(x0, y0, x1 - x0, 1.5); for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(80,76,70,0.35)'; g.fillRect(x0 + r() * (x1 - x0), y0 + 2, 2 + r() * 8, 1.5); } } }   // sun on the top edge, dust
    for (const z of [wz0 + 0.25, WMUL - 0.25, WMUL + 0.25, wz1 - 0.25]) { g.strokeStyle = '#d8d4c8'; g.lineWidth = 0.003 * m; g.beginPath(); g.moveTo(U(z), Y(wy1 - 0.06)); g.lineTo(U(z), Y(SLAT0 - 0.02)); g.stroke(); }   // ladder strings
    for (const [z0, z1] of [[wz0 + 0.04, WMUL], [WMUL, wz1 - 0.04]]) { g.fillStyle = vgrad(g, Y(SLAT0), Y(SLAT0 - 0.025), '#e6e6e0', '#8a8e90'); g.fillRect(U(z1), Y(SLAT0), U(z0) - U(z1), 0.025 * m);   // bottom rail
      g.fillStyle = vgrad(g, Y(wy1), Y(wy1 - 0.06), '#f2f2ee', '#a8aca8'); g.fillRect(U(z1), Y(wy1), U(z0) - U(z1), 0.06 * m); }   // headrail
    { const x = U(wz1 - 0.08); g.strokeStyle = '#f0ece0'; g.lineWidth = 0.004 * m; g.beginPath(); g.moveTo(x, Y(wy1 - 0.05)); g.lineTo(x + 0.01 * m, Y(1.05)); g.stroke(); g.fillStyle = '#e8e4d8'; rrect(g, x - 0.008 * m, Y(1.05), 0.03 * m, 0.045 * m, 0.01 * m); g.fill(); }   // cord and tassel
    // frame: powder-coated aluminium, mullion, a dirty bottom track, latches
    const fr = 0.05 * m; steel(g, 0, 0, W, fr, m, { paint: '#d8dad6', wear: 0.2, rust: 0, seed: 91 }); steel(g, 0, Hh - fr, W, fr, m, { paint: '#d8dad6', wear: 0.3, rust: 0.1, seed: 92 });
    steel(g, 0, 0, fr, Hh, m, { paint: '#d0d2ce', wear: 0.2, rust: 0, seed: 93, brushed: 'v' }); steel(g, W - fr, 0, fr, Hh, m, { paint: '#d0d2ce', wear: 0.2, rust: 0, seed: 94, brushed: 'v' });
    steel(g, U(WMUL) - fr * 0.5, 0, fr, Hh, m, { paint: '#d0d2ce', wear: 0.2, rust: 0, seed: 95, brushed: 'v' }); grime(g, 0, Hh - fr, W, fr, m, { amt: 0.6, edge: 'bottom', seed: 96 });
    for (const x of [fr * 1.6, U(WMUL) - fr * 1.2, U(WMUL) + fr * 0.7, W - fr * 2]) { g.fillStyle = '#3a3c40'; g.fillRect(x, Hh * 0.62, 0.015 * m, 0.08 * m); }
  }, { pos: [-X + 0.03, (wy0 + wy1) / 2, (wz0 + wz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 500 });
  // outside: a bright morning street, painted soft (far background); its own card a few metres out for parallax
  mk('outside', 10, 6, (g, W, Hh) => { const m = W / 10, r = R(22);
    g.fillStyle = vgrad(g, 0, Hh, '#9cc0ea', '#fbf2e2'); g.fillRect(0, 0, W, Hh); g.fillStyle = rgrad(g, W * 0.25, Hh * 0.55, W * 0.45, 'rgba(255,240,210,0.9)', 'rgba(255,240,210,0)'); g.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,0.65)'; g.beginPath(); g.ellipse(r() * W, (0.3 + r() * 1.2) * m, (0.6 + r()) * m, 0.1 * m, 0, 0, 7); g.fill(); }
    for (const lay of [0, 1]) { let x = -0.3 * m; while (x < W) { const w = (0.9 + r() * 1.6) * m, h = (lay ? 2.2 : 3.4) * m + r() * 2 * m, top = Hh - h, cols = lay ? ['#e4dcd2', '#d8d4cc', '#ece4d6'] : ['#d4d0ca', '#c8ccd2', '#dcd2c2'], c = cols[r() * 3 | 0];
      g.fillStyle = c; g.fillRect(x, top, w, h); g.fillStyle = 'rgba(255,245,225,0.35)'; g.fillRect(x, top, w * 0.35, h); g.fillStyle = 'rgba(60,70,90,0.18)'; g.fillRect(x + w * 0.8, top, w * 0.2, h);   // sun side, shade side
      g.fillStyle = shade(c, -0.25); g.fillRect(x, top, w, 0.06 * m);
      for (let yy = top + 0.25 * m; yy < Hh - 0.4 * m; yy += 0.42 * m) for (let xx = x + 0.12 * m; xx < x + w - 0.22 * m; xx += 0.32 * m) { g.fillStyle = r() < 0.2 ? '#f8eed8' : r() < 0.5 ? '#7a8aa4' : '#9aaac0'; g.fillRect(xx, yy, 0.16 * m, 0.24 * m); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(xx, yy, 0.16 * m, 0.03 * m); g.fillStyle = shade(c, -0.15); g.fillRect(xx - 0.01 * m, yy + 0.24 * m, 0.18 * m, 0.02 * m); }
      if (r() < 0.5) { g.fillStyle = '#9aa0a8'; g.fillRect(x + w * 0.3, top - 0.18 * m, 0.25 * m, 0.18 * m); g.fillStyle = '#6a7078'; for (let k = 0; k < 4; k++) g.fillRect(x + w * 0.3 + k * 0.06 * m, top - 0.15 * m, 0.03 * m, 0.12 * m); }   // rooftop AC unit
      x += w + (lay ? 0.15 : 0.05) * m; } }
    for (let i = 0; i < 16; i++) { const tx = r() * W, tr = (0.25 + r() * 0.35) * m; g.fillStyle = '#5a7a4a'; g.beginPath(); g.arc(tx, Hh - 0.15 * m, tr, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,200,0.25)'; g.beginPath(); g.arc(tx - tr * 0.3, Hh - 0.15 * m - tr * 0.3, tr * 0.5, 0, 7); g.fill(); }
    { const c = document.createElement('canvas'); c.width = W; c.height = Hh; const q = c.getContext('2d'); q.filter = 'blur(1.6px)'; q.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, Hh); g.drawImage(c, 0, 0); } },
    { pos: [-X - 3.5, 1.4, (wz0 + wz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 90 });
  card(E.overlay, wz1 - wz0 + 0.6, wy1 - wy0 + 0.6, (g, W, Hh) => { g.fillStyle = rgrad(g, W * 0.5, Hh * 0.55, W * 0.6, 'rgba(255,236,200,0.5)', 'rgba(255,236,200,0)'); g.fillRect(0, 0, W, Hh); },   // the window blooms into the room
    { pos: [-X + 0.08, (wy0 + wy1) / 2, (wz0 + wz1) / 2], rot: [0, Math.PI / 2, 0], ppm: 40, overlay: true, depth: true, opacity: 0.5 * day });

  // ---- right wall (+x): diplomas, the wall diagnostic set, glove rack, sharps box, calendar, the fire extinguisher by the chart wall
  const calDraw = (g, W, Hh, m, hl = 15) => { g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#5a7ab0'; g.fillRect(0, 0, W, 0.17 * m); g.fillStyle = '#fff'; g.font = FONT(0.05 * m, 800); g.textAlign = 'center'; g.fillText('MAY', W / 2, 0.11 * m);
    g.fillStyle = '#d8dde4'; g.fillRect(0.02 * m, 0.17 * m, W - 0.04 * m, 0.06 * m);
    const cw = (W - 0.04 * m) / 7, ch = 0.055 * m; g.font = `600 ${0.025 * m}px "Liberation Sans", sans-serif`;
    for (let d = 1; d <= 31; d++) { const i = d + 2, cx = 0.02 * m + (i % 7 + 0.5) * cw, cy = 0.28 * m + Math.floor(i / 7) * ch; g.fillStyle = i % 7 === 0 ? '#c83a3a' : '#333'; g.fillText(String(d), cx, cy);
      if (d < hl) { g.strokeStyle = 'rgba(40,40,40,0.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - cw * 0.3, cy - ch * 0.4); g.lineTo(cx + cw * 0.3, cy + ch * 0.05); g.stroke(); }
      if (d === hl) { g.strokeStyle = '#d0141e'; g.lineWidth = 0.007 * m; g.beginPath(); g.ellipse(cx, cy - ch * 0.15, cw * 0.48, ch * 0.5, -0.1, 0, 6.6); g.stroke(); } }
    g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, 0.02 * m + k * 3); g.lineTo(W, 0.02 * m + k * 3); g.stroke(); }   // the torn-off pages' stubs
    g.fillStyle = vgrad(g, 0, Hh, 'rgba(255,255,255,0)', 'rgba(140,120,90,0.08)'); g.fillRect(0, 0, W, Hh); };
  wall('wall_desk', Z1 - Z0, H, [X, H / 2, (Z0 + Z1) / 2], [0, -Math.PI / 2, 0], [], (g, W, Hh, m) => { const P = (z, y) => [(z - Z0) * m, Hh - y * m];
    trunking(g, 0, W, Hh - 0.3 * m, m); for (const z of [0.5, 1.5]) socket(g, ...P(z, 0.35), m); switchPlate(g, ...P(-2.25, 1.2), m);
    cable(g, [P(1.25, 0.95), P(1.3, 0.7), P(1.45, 0.4), P(1.55, 0.36)], 0.008 * m);   // the monitor's lead to the socket
    for (const z of [0.2, 0.75]) { const [x0, y0] = P(z, 2.15); framed(g, x0, y0, 0.44 * m, 0.33 * m, m, (q, x, yy, w, h) => { q.fillStyle = '#f8f4e8'; q.fillRect(x, yy, w, h);   // diplomas
      q.strokeStyle = '#c8a850'; q.lineWidth = 2; q.strokeRect(x + 4, yy + 4, w - 8, h - 8); q.fillStyle = '#3a3020'; q.font = `italic 700 ${0.022 * m}px "Liberation Serif", serif`; q.textAlign = 'center'; q.fillText('Doctor of Optometry', x + w / 2, yy + 0.045 * m);
      textLines(q, x + w * 0.15, yy + 0.07 * m, w * 0.7, 5, m, 'rgba(60,50,40,0.5)', 0.016); q.fillStyle = '#b8262a'; q.beginPath(); q.arc(x + w * 0.8, yy + h * 0.78, 0.022 * m, 0, 7); q.fill(); q.strokeStyle = '#7a1a1a'; q.lineWidth = 1; q.beginPath(); q.moveTo(x + w * 0.15, yy + h * 0.85); q.lineTo(x + w * 0.45, yy + h * 0.85); q.stroke(); }, { frame: '#3a2a1e', mat: 0.02 }); }
    diagSet(g, ...P(0.85, 1.45), m); gloveRack(g, ...P(-0.6, 1.55), m); sharps(g, ...P(-0.2, 1.3), m); dispenser(g, ...P(2.15, 1.45), m);
    { const [x0, y0] = P(-1.62, 1.62); g.fillStyle = '#c8282a'; g.fillRect(x0, y0, 0.3 * m, 0.11 * m); g.fillStyle = '#fff'; g.font = FONT(0.03 * m, 800); g.textAlign = 'center'; g.fillText('FIRE', x0 + 0.15 * m, y0 + 0.045 * m); g.font = FONT(0.02 * m, 700); g.fillText('EXTINGUISHER', x0 + 0.15 * m, y0 + 0.085 * m);
      g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 1; g.strokeRect(x0 + 3, y0 + 3, 0.3 * m - 6, 0.11 * m - 6); }
    { const [x0, y0] = P(-1.0, 1.75); framed(g, x0, y0, 0.24 * m, 0.33 * m, m, (q, x, y, w, h) => { q.fillStyle = '#f4f2ea'; q.fillRect(x, y, w, h); q.fillStyle = '#c81e2a'; q.fillRect(x, y, w, 0.05 * m); q.fillStyle = '#fff'; q.font = FONT(0.022 * m, 900); q.textAlign = 'center'; q.fillText('FIRE ACTION', x + w / 2, y + 0.035 * m);
      for (let k = 0; k < 3; k++) { q.fillStyle = '#c81e2a'; q.beginPath(); q.arc(x + 0.02 * m, y + (0.08 + k * 0.07) * m, 0.008 * m, 0, 7); q.fill(); textLines(q, x + 0.035 * m, y + (0.075 + k * 0.07) * m, w - 0.05 * m, 3, m, 'rgba(40,40,40,0.55)', 0.012); } }, { frame: '#e8e8e4', mat: 0.004 }); }
    { const [x0, y0] = P(-1.47, 1.2); steel(g, x0 - 0.06 * m, y0 - 0.03 * m, 0.12 * m, 0.07 * m, m, { paint: '#2a2c30', wear: 0.4, rust: 0.2, seed: 101 }); for (const s of [-1, 1]) bolt(g, x0 + s * 0.04 * m, y0, m, { size: 0.008, kind: 'screw', washer: false }); } },   // extinguisher bracket
    150, [-0.12, -0.02], 53);
  const cal = mk('calendar', 0.36, 0.58, (g, W, Hh) => calDraw(g, W, Hh, W / 0.36), { pos: [X - 0.015, 1.55, 1.95], rot: [0, -Math.PI / 2, 0], ppm: 1400 });
  mk('extinguisher', 0.34, 0.75, (g, W, Hh) => { const m = W / 0.34;   // red steel cylinder, black hose, chrome valve, gauge, safety pin and tag, the label; dust on the shoulder
    g.fillStyle = 'rgba(14,20,30,0.3)'; g.beginPath(); g.roundRect(0.1 * m, 0.22 * m, 0.2 * m, 0.53 * m, 0.06 * m); g.fill();
    const body = () => { g.beginPath(); g.roundRect(0.07 * m, 0.2 * m, 0.2 * m, 0.53 * m, 0.06 * m); }; { const gr = g.createLinearGradient(0.07 * m, 0, 0.27 * m, 0); gr.addColorStop(0, '#a8141c'); gr.addColorStop(0.25, '#f04850'); gr.addColorStop(0.4, '#d8242c'); gr.addColorStop(1, '#5a0a0e'); g.fillStyle = gr; body(); g.fill(); }
    g.save(); body(); g.clip(); g.fillStyle = 'rgba(255,230,230,0.75)'; g.fillRect(0.1 * m, 0.24 * m, 0.012 * m, 0.45 * m); scratches(g, 0.07 * m, 0.2 * m, 0.2 * m, 0.53 * m, m, { n: 20, seed: 7, len: 0.03 }); grime(g, 0.07 * m, 0.2 * m, 0.2 * m, 0.53 * m, m, { amt: 0.4, edge: 'top', col: '160,150,140', seed: 3, specks: 1.5 }); g.restore();
    g.fillStyle = '#f4f2ec'; g.fillRect(0.085 * m, 0.38 * m, 0.17 * m, 0.19 * m); g.fillStyle = '#c81e2a'; g.fillRect(0.085 * m, 0.38 * m, 0.17 * m, 0.03 * m); g.fillStyle = '#222'; g.font = FONT(0.022 * m); g.textAlign = 'center'; g.fillText('FIRE', 0.17 * m, 0.44 * m);
    textLines(g, 0.1 * m, 0.46 * m, 0.14 * m, 6, m, 'rgba(40,40,40,0.6)', 0.014); for (let k = 0; k < 3; k++) { g.fillStyle = ['#e8a020', '#3a6ab0', '#c81e2a'][k]; g.fillRect((0.1 + k * 0.05) * m, 0.545 * m, 0.035 * m, 0.018 * m); }
    { const gr = g.createLinearGradient(0.11 * m, 0, 0.23 * m, 0); gr.addColorStop(0, '#5a5e68'); gr.addColorStop(0.3, '#f4f6f8'); gr.addColorStop(1, '#4a4e58'); g.fillStyle = gr; g.fillRect(0.13 * m, 0.1 * m, 0.08 * m, 0.11 * m); g.fillRect(0.1 * m, 0.08 * m, 0.17 * m, 0.03 * m); g.fillRect(0.08 * m, 0.05 * m, 0.12 * m, 0.025 * m); }   // valve, lever, handle
    g.fillStyle = '#f8f8f4'; g.beginPath(); g.arc(0.245 * m, 0.155 * m, 0.024 * m, 0, 7); g.fill(); g.strokeStyle = '#333'; g.lineWidth = 2; g.stroke(); g.strokeStyle = '#2a9a3a'; g.lineWidth = 0.005 * m; g.beginPath(); g.arc(0.245 * m, 0.155 * m, 0.017 * m, 3.6, 4.6); g.stroke(); g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0.245 * m, 0.155 * m); g.lineTo(0.255 * m, 0.14 * m); g.stroke();
    g.strokeStyle = '#18181c'; g.lineWidth = 0.022 * m; g.lineCap = 'round'; g.beginPath(); g.moveTo(0.12 * m, 0.13 * m); g.bezierCurveTo(0.01 * m, 0.2 * m, 0.02 * m, 0.55 * m, 0.05 * m, 0.64 * m); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 0.004 * m; g.stroke();
    g.fillStyle = '#2a2a2e'; g.fillRect(0.035 * m, 0.62 * m, 0.03 * m, 0.07 * m);
    g.fillStyle = '#e8eaee'; g.fillRect(0.15 * m, 0.03 * m, 0.01 * m, 0.05 * m); g.strokeStyle = '#e8eaee'; g.lineWidth = 0.004 * m; g.beginPath(); g.arc(0.155 * m, 0.025 * m, 0.012 * m, 0, 7); g.stroke();
    g.fillStyle = '#f2e8a8'; g.save(); g.translate(0.17 * m, 0.08 * m); g.rotate(0.3); g.fillRect(0, 0, 0.05 * m, 0.08 * m); g.fillStyle = 'rgba(60,60,60,0.5)'; for (let k = 0; k < 5; k++) g.fillRect(0.005 * m, (0.01 + k * 0.013) * m, 0.04 * m, 1.5); g.restore(); },   // inspection tag
    { pos: [X - 0.09, 0.62 + 0.375, -1.47], rot: [0, -Math.PI / 2, 0], ppm: 1200 });
  // desk against the +x wall: laminate top (papers, keyboard, a trial-lens case, pen cup), drawer pedestal front, end panel; monitor
  { const dz0 = 0.25, dz1 = 1.75, dw = 0.65, dh = 0.75, cx = X - dw / 2;
    mk('desk', dw, dz1 - dz0, (g, W, Hh) => { const m = W / dw, r = R(6); wood(g, 0, 0, W, Hh, m, { col: '#d8ccb6', seed: 111, worn: 0.25, varnish: 0.6 });
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, W, 3); g.fillStyle = '#bfb4a0'; g.fillRect(0, Hh - 0.02 * m, W, 0.02 * m);
      for (const [x, y, a] of [[0.12, 0.95, 0.12], [0.16, 1.02, -0.05]]) { g.save(); g.translate(x * m, y * m); g.rotate(a); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(3, 3, 0.21 * m, 0.3 * m); g.fillStyle = '#f8f8f4'; g.fillRect(0, 0, 0.21 * m, 0.3 * m); textLines(g, 0.02 * m, 0.03 * m, 0.17 * m, 12, m, 'rgba(70,70,80,0.55)', 0.02); g.restore(); }
      g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(0.06 * m, 0.36 * m, 0.16 * m, 0.42 * m); g.fillStyle = '#2a2c32'; g.fillRect(0.05 * m, 0.35 * m, 0.16 * m, 0.42 * m);   // keyboard
      for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) { g.fillStyle = r() < 0.08 ? '#5a5e68' : '#43464e'; g.fillRect((0.06 + i * 0.025) * m, (0.36 + j * 0.029) * m, 0.021 * m, 0.025 * m); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect((0.06 + i * 0.025) * m, (0.36 + j * 0.029) * m, 0.021 * m, 1); }
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0.33 * m, 0.13 * m, 0.26 * m, 0.38 * m); g.fillStyle = '#3a2a22'; g.fillRect(0.32 * m, 0.12 * m, 0.26 * m, 0.38 * m); g.fillStyle = '#7a1a2a'; g.fillRect(0.335 * m, 0.135 * m, 0.23 * m, 0.35 * m);   // trial lens case, open
      for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { const lx = (0.36 + i * 0.045) * m, ly = (0.16 + j * 0.036) * m; g.fillStyle = (i + j) % 3 ? '#c8ccd2' : '#c8a040'; g.beginPath(); g.arc(lx, ly, 0.014 * m, 0, 7); g.fill(); g.fillStyle = 'rgba(230,245,255,0.6)'; g.beginPath(); g.arc(lx - 2, ly - 2, 0.008 * m, 0, 7); g.fill(); }
      g.fillStyle = '#e8e8e4'; g.beginPath(); g.arc(0.45 * m, 1.3 * m, 0.04 * m, 0, 7); g.fill(); g.fillStyle = '#1a3a8a'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(0.45 * m + Math.cos(k * 1.6) * 0.018 * m, 1.3 * m + Math.sin(k * 1.6) * 0.018 * m, 0.006 * m, 0, 7); g.fill(); }   // pen cup from above
      for (let i = 0; i < 4; i++) blotch(g, r() * W, r() * Hh, 0.03 * m, 0.03 * m, '#8a7050', 0.12, i);
      g.strokeStyle = 'rgba(120,90,60,0.3)'; g.lineWidth = 0.003 * m; g.beginPath(); g.arc(0.5 * m, 0.7 * m, 0.04 * m, 0, 5.5); g.stroke(); },   // a mug ring
      { pos: [cx, dh, (dz0 + dz1) / 2], rot: [-Math.PI / 2, 0, Math.PI / 2], ppm: 500 });
    mk('desk', dz1 - dz0, dh, (g, W, Hh) => { const m = W / (dz1 - dz0); wood(g, 0, 0, W, Hh, m, { col: '#cdbfa6', seed: 112, worn: 0.2, varnish: 0.3 });   // front: pedestal of 3 drawers, knee space with the PC
      g.fillStyle = '#a89c86'; g.fillRect(0, 0, W, 0.03 * m); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, 0.03 * m, W, 1);
      for (const y of [0.06, 0.28, 0.5]) { g.strokeStyle = 'rgba(60,50,40,0.6)'; g.lineWidth = 2; g.strokeRect(0.04 * m, y * m, 0.42 * m, 0.2 * m); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0.04 * m, y * m, 0.42 * m, 1.5);
        grime(g, 0.13 * m, (y + 0.06) * m, 0.24 * m, 0.06 * m, m, { amt: 0.3, edge: 'top', seed: 3 }); steel(g, 0.17 * m, (y + 0.08) * m, 0.16 * m, 0.022 * m, m, { base: '#c8ccd4', wear: 0.3, rust: 0, seed: y * 100 | 0 }); }
      g.fillStyle = vgrad(g, 0.05 * m, Hh, 'rgba(20,18,16,0.85)', 'rgba(30,26,22,0.6)'); g.fillRect(0.52 * m, 0.05 * m, W - 0.56 * m, Hh - 0.05 * m);   // knee space in shadow
      { const bx = 0.6 * m, by = Hh - 0.32 * m; g.fillStyle = '#3a3c42'; g.fillRect(bx, by, 0.25 * m, 0.32 * m); g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(bx, by, 0.25 * m, 2); g.fillStyle = '#7ad87a'; g.fillRect(bx + 0.2 * m, by + 0.05 * m, 4, 4); }
      scuffs(g, 0, Hh - 0.25 * m, W, 0.25 * m, m, { n: 25, seed: 4, black: 0.7 }); },
      { pos: [X - dw, dh / 2, (dz0 + dz1) / 2], rot: [0, -Math.PI / 2, 0], ppm: 320 });
    mk('desk', dw, dh, (g, W, Hh) => { const m = W / dw; wood(g, 0, 0, W, Hh, m, { col: '#c6b89e', seed: 113, worn: 0.25, varnish: 0.3 }); g.fillStyle = '#a89c86'; g.fillRect(0, 0, W, 0.03 * m); grime(g, 0, 0, W, Hh, m, { amt: 0.4, edge: 'bottom', seed: 9 });
      tape(g, W - 0.2 * m, 0.1 * m, 0.13 * m, 0.035 * m, 0.04, { col: '#f0e8c8', sheen: 0.2 }); g.fillStyle = '#222'; g.font = `600 ${0.014 * m}px "Liberation Sans", sans-serif`; g.textAlign = 'left'; g.fillText('FORMS', W - 0.18 * m, 0.125 * m); },   // end panel facing the chart wall
      { pos: [cx, dh / 2, dz0], rot: [0, Math.PI, 0], ppm: 320 });
    bb.add(mk('desk', 0.6, 0.48, (g, W, Hh) => { const m = W / 0.6; g.fillStyle = '#1a1c22'; rrect(g, 0.02 * m, 0, 0.56 * m, 0.36 * m, 0.01 * m); g.fill();   // monitor: a patient record, a retina photo
      g.fillStyle = vgrad(g, 0, 0.36 * m, '#2c4a7a', '#14203a'); g.fillRect(0.035 * m, 0.015 * m, 0.53 * m, 0.31 * m); g.fillStyle = '#e8eef4'; g.fillRect(0.035 * m, 0.015 * m, 0.53 * m, 0.03 * m);
      g.fillStyle = '#7a2a1a'; g.beginPath(); g.arc(0.2 * m, 0.18 * m, 0.09 * m, 0, 7); g.fill(); g.fillStyle = '#d87a3a'; g.beginPath(); g.arc(0.2 * m, 0.18 * m, 0.08 * m, 0, 7); g.fill(); g.fillStyle = '#f8d890'; g.beginPath(); g.arc(0.23 * m, 0.17 * m, 0.016 * m, 0, 7); g.fill();
      g.strokeStyle = '#8a1a1a'; g.lineWidth = 1.5; for (let k = 0; k < 6; k++) { const a = k * 1.05; g.beginPath(); g.moveTo(0.23 * m, 0.17 * m); g.quadraticCurveTo(0.2 * m + Math.cos(a + 0.4) * 0.05 * m, 0.18 * m + Math.sin(a + 0.4) * 0.05 * m, 0.2 * m + Math.cos(a) * 0.078 * m, 0.18 * m + Math.sin(a) * 0.078 * m); g.stroke(); }
      textLines(g, 0.33 * m, 0.08 * m, 0.2 * m, 9, m, 'rgba(200,220,255,0.7)', 0.022); g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.moveTo(0.035 * m, 0.015 * m); g.lineTo(0.3 * m, 0.015 * m); g.lineTo(0.1 * m, 0.325 * m); g.lineTo(0.035 * m, 0.325 * m); g.fill();
      g.fillStyle = '#2a2c32'; g.fillRect(0.27 * m, 0.36 * m, 0.06 * m, 0.09 * m); g.fillStyle = vgrad(g, 0.45 * m, 0.48 * m, '#4a4c54', '#1a1c22'); g.fillRect(0.18 * m, 0.45 * m, 0.24 * m, 0.03 * m); g.fillStyle = '#f0f0f0'; g.fillRect(0.29 * m, 0.335 * m, 0.02 * m, 3); }, { pos: [X - 0.3, dh + 0.24, 1.25], ppm: 700 }));
    bb.add(mk('desk', 0.14, 0.2, (g, W, Hh) => { const m = W / 0.14; g.fillStyle = vgrad(g, 0, Hh, '#e4eef4', '#a8b8c4'); g.fillRect(0.01 * m, 0.05 * m, 0.12 * m, 0.15 * m); g.fillStyle = '#c8ccd0'; g.fillRect(0.005 * m, 0.03 * m, 0.13 * m, 0.025 * m);   // cotton-wool jar
      g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((0.03 + (i % 3) * 0.04) * m, (0.09 + Math.floor(i / 3) * 0.035) * m, 0.018 * m, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(0.02 * m, 0.06 * m, 0.008 * m, 0.13 * m); }, { pos: [X - 0.45, dh + 0.1, 0.5], ppm: 900 }));
  }
  // pedal bin by the desk
  bb.add(mk('bin', 0.3, 0.42, (g, W, Hh) => { const m = W / 0.3; g.fillStyle = 'rgba(14,20,30,0.3)'; g.beginPath(); g.ellipse(W / 2, Hh - 0.01 * m, 0.16 * m, 0.02 * m, 0, 0, 7); g.fill();
    steel(g, 0.03 * m, 0.06 * m, 0.24 * m, 0.34 * m, m, { base: '#c8ccd4', brushed: 'v', wear: 0.5, rust: 0, seed: 121, smudge: 1 }); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0.08 * m, 0.08 * m, 0.02 * m, 0.3 * m); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0.22 * m, 0.08 * m, 0.05 * m, 0.32 * m);
    g.fillStyle = vgrad(g, 0.02 * m, 0.07 * m, '#e8eaee', '#7a7e88'); g.beginPath(); g.ellipse(W / 2, 0.06 * m, 0.125 * m, 0.03 * m, 0, 0, 7); g.fill(); g.fillStyle = '#c81e2a'; g.fillRect(0.12 * m, 0.15 * m, 0.06 * m, 0.04 * m);
    g.fillStyle = '#2a2c30'; g.fillRect(0.09 * m, 0.38 * m, 0.12 * m, 0.03 * m); }, { pos: [X - 0.3, 0.21, 2.0], ppm: 700 }));

  // ---- door wall (+z): the doorway onto a bright corridor; the door leaf stands open against the wall; a coat hook with a white coat
  const [dx0, dx1] = ROOM.DOOR, DH = ROOM.DOOR_H;
  wall('wall_door', 2 * X, H, [0, H / 2, Z1], [0, Math.PI, 0], [[X - dx1, X - dx0, 0, DH]], (g, W, Hh, m) => { const P = (x, y) => [(X - x) * m, Hh - y * m];
    trunking(g, 0, W, Hh - 0.3 * m, m); socket(g, ...P(-1.3, 0.35), m); switchPlate(g, ...P(dx0 - 0.15, 1.2), m); dispenser(g, ...P(dx1 + 0.2, 1.45), m);
    { const [x0, y0] = P(-0.9, 1.8); framed(g, x0, y0, 0.26 * m, 0.36 * m, m, (q, x, y, w, h) => { q.fillStyle = '#f2f2ee'; q.fillRect(x, y, w, h); q.fillStyle = '#2a8a3a'; q.fillRect(x, y, w, 0.06 * m); q.fillStyle = '#fff'; q.font = FONT(0.02 * m, 800); q.textAlign = 'center'; q.fillText('EXIT ROUTE', x + w / 2, y + 0.04 * m);
      q.strokeStyle = '#555'; q.lineWidth = 1.5; q.strokeRect(x + 0.02 * m, y + 0.08 * m, w - 0.04 * m, h * 0.55); q.strokeStyle = '#2a8a3a'; q.lineWidth = 0.004 * m; q.beginPath(); q.moveTo(x + w * 0.3, y + h * 0.5); q.lineTo(x + w * 0.7, y + h * 0.5); q.lineTo(x + w * 0.7, y + h * 0.3); q.stroke(); textLines(q, x + 0.02 * m, y + h * 0.8, w - 0.04 * m, 3, m); }, { frame: '#d8d8d4', mat: 0.005 }); }
    { const [x0, y0] = P(-1.38, 1.85); steel(g, x0, y0, 0.24 * m, 0.04 * m, m, { base: '#b8bcc4', wear: 0.3, rust: 0, seed: 131 }); for (const u of [0.04, 0.12, 0.2]) { g.fillStyle = '#8a9098'; g.fillRect(x0 + u * m, y0 + 0.02 * m, 0.012 * m, 0.06 * m); } } },   // coat hooks
    150, [-0.3, -0.12], 54);
  bb.add(mk('coat', 0.5, 1.15, (g, W, Hh) => { const m = W / 0.5, r = R(8);   // a white lab coat on the hook: collar, lapels, pockets with pens, folds
    const shapeP = () => { g.beginPath(); g.moveTo(0.2 * m, 0); g.lineTo(0.3 * m, 0); g.quadraticCurveTo(0.46 * m, 0.1 * m, 0.45 * m, 0.4 * m); g.lineTo(0.42 * m, Hh); g.lineTo(0.08 * m, Hh); g.lineTo(0.05 * m, 0.4 * m); g.quadraticCurveTo(0.04 * m, 0.1 * m, 0.2 * m, 0); g.closePath(); };
    { const gr = g.createLinearGradient(0.05 * m, 0, 0.45 * m, 0); gr.addColorStop(0, '#e8eaec'); gr.addColorStop(0.4, '#fbfbfa'); gr.addColorStop(1, '#a8acb4'); g.fillStyle = gr; shapeP(); g.fill(); }
    g.save(); shapeP(); g.clip(); for (let i = 0; i < 9; i++) { const x = (0.08 + r() * 0.34) * m; g.fillStyle = vgrad(g, 0.3 * m, Hh, 'rgba(120,130,150,0)', 'rgba(120,130,150,0.3)'); g.beginPath(); g.moveTo(x, 0.25 * m); g.quadraticCurveTo(x + 0.02 * m, 0.7 * m, x + (r() - 0.5) * 0.04 * m, Hh); g.lineTo(x + 0.015 * m, Hh); g.quadraticCurveTo(x + 0.03 * m, 0.7 * m, x + 0.006 * m, 0.25 * m); g.fill(); }
      g.strokeStyle = 'rgba(100,110,130,0.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0.25 * m, 0.05 * m); g.lineTo(0.18 * m, 0.38 * m); g.lineTo(0.25 * m, Hh); g.moveTo(0.25 * m, 0.05 * m); g.lineTo(0.32 * m, 0.38 * m); g.stroke();
      g.strokeStyle = 'rgba(100,110,130,0.45)'; for (const x of [0.1, 0.3]) g.strokeRect(x * m, 0.62 * m, 0.1 * m, 0.12 * m); g.strokeRect(0.29 * m, 0.4 * m, 0.08 * m, 0.08 * m);
      for (const [x, c] of [[0.31, '#1a3a8a'], [0.33, '#222'], [0.35, '#c81e2a']]) { g.fillStyle = c; g.fillRect(x * m, 0.36 * m, 0.008 * m, 0.06 * m); } g.fillStyle = '#c8c8c0'; for (const y of [0.42, 0.55, 0.68, 0.81]) { g.beginPath(); g.arc(0.25 * m, y * m, 0.006 * m, 0, 7); g.fill(); }
      grime(g, 0, 0, W, Hh, m, { amt: 0.25, edge: 'bottom', col: '120,120,130', seed: 9, specks: 0.2 }); g.restore();
    g.strokeStyle = 'rgba(90,96,110,0.5)'; g.lineWidth = 1.5; shapeP(); g.stroke(); },
    { pos: [-1.25, 1.32, Z1 - 0.12], ppm: 600 }));
  mk('door', 0.95, DH, (g, W, Hh) => { const m = W / 0.95; wood(g, 0, 0, W, Hh, m, { col: '#b8875a', seed: 141, worn: 0.3, vertical: true, varnish: 0.7 });   // oak-veneer leaf: vision panel with wired glass, lever handle, kick plate, closer arm
    g.strokeStyle = 'rgba(40,20,8,0.5)'; g.lineWidth = 2; g.strokeRect(1, 1, W - 2, Hh - 2);
    { const x0 = 0.3 * m, y0 = 0.25 * m, w = 0.35 * m, h = 0.55 * m; g.fillStyle = vgrad(g, y0, y0 + h, '#e8f2f8', '#b8c8d4'); g.fillRect(x0, y0, w, h); g.strokeStyle = 'rgba(80,90,100,0.35)'; g.lineWidth = 1; for (let k = 0; k < w; k += 0.025 * m) { g.beginPath(); g.moveTo(x0 + k, y0); g.lineTo(x0 + k, y0 + h); g.stroke(); } for (let k = 0; k < h; k += 0.025 * m) { g.beginPath(); g.moveTo(x0, y0 + k); g.lineTo(x0 + w, y0 + k); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w * 0.5, y0); g.lineTo(x0, y0 + h * 0.6); g.fill(); g.strokeStyle = '#6a4a2a'; g.lineWidth = 0.02 * m; g.strokeRect(x0, y0, w, h); }
    steel(g, 0.04 * m, Hh - 0.28 * m, W - 0.08 * m, 0.24 * m, m, { base: '#c8b070', brushed: 'h', wear: 0.9, rust: 0, seed: 142, dents: 1.2, smudge: 1 }); for (const [u, v] of [[0.06, 0.26], [0.89, 0.26], [0.06, 0.06], [0.89, 0.06]]) bolt(g, u * m, Hh - v * m, m, { size: 0.008, kind: 'screw', washer: false });
    steel(g, 0.8 * m, 0.98 * m, 0.035 * m, 0.16 * m, m, { base: '#c0c4cc', wear: 0.3, rust: 0, seed: 143 }); g.fillStyle = vgrad(g, 1.0 * m, 1.03 * m, '#f4f6f8', '#6a6e78'); rrect(g, 0.68 * m, 1.0 * m, 0.14 * m, 0.028 * m, 0.012 * m); g.fill();
    blotch(g, 0.78 * m, 1.06 * m, 0.08 * m, 0.1 * m, '#4a3020', 0.2, 3);   // hand grime around the lever
    steel(g, 0.05 * m, 0.02 * m, 0.4 * m, 0.04 * m, m, { paint: '#9aa0a8', wear: 0.3, rust: 0, seed: 144 }); },
    { pos: [dx1 + 0.5, DH / 2, Z1 - 0.06], rot: [0, Math.PI, 0], ppm: 300 });
  // corridor: floor, the far wall (a door, a bench, a handrail, notices), ceiling lights: brighter than the room, cooler
  { const cz0 = Z1, cz1 = Z1 + 2.2, cl = 9;
    mk('corridor', cl, cz1 - cz0, (g, W, Hh) => { const m = W / cl; vinyl(g, 0, 0, W, Hh, m, { tile: 0.6, cols: ['#e2e6ec', '#d8dde4'], seed: 151, wear: 0.5 }); g.fillStyle = 'rgba(255,255,255,0.55)'; for (let x = 0.5; x < cl; x += 2) g.fillRect(x * m, 0.4 * m, 1.1 * m, 1.2 * m); },   // ceiling panels reflected in the polished floor
      { pos: [0, 0.002, (cz0 + cz1) / 2], rot: [-Math.PI / 2, 0, 0], ppm: 110 });
    mk('corridor', cl, 2.6, (g, W, Hh) => { const m = W / cl; plaster(g, 0, 0, W, Hh, m, { col: '#eef0f2', seed: 152, ao: 0.5, scuff: 0.6, patches: 0.4 }); skirting(g, W, Hh, m, 153);
      steel(g, 0, Hh - 0.92 * m, W, 0.05 * m, m, { paint: '#b8c4d0', wear: 0.4, rust: 0, seed: 154 }); for (let x = 0.4; x < cl; x += 1.2) { g.fillStyle = '#8a96a4'; g.fillRect(x * m, Hh - 0.88 * m, 0.03 * m, 0.06 * m); }   // handrail
      { const x0 = 3.6 * m, y0 = Hh - 2.1 * m; wood(g, x0, y0, 0.95 * m, 2.1 * m, m, { col: '#a8b4c2', seed: 155, worn: 0.2, vertical: true, varnish: 0.3 }); g.strokeStyle = '#6a7686'; g.lineWidth = 0.04 * m; g.strokeRect(x0, y0, 0.95 * m, 2.1 * m);
        g.fillStyle = '#2a5a9a'; g.fillRect(x0 + 0.2 * m, y0 + 0.4 * m, 0.55 * m, 0.14 * m); g.fillStyle = '#fff'; g.font = FONT(0.07 * m, 800); g.textAlign = 'center'; g.fillText('EXAM 2', x0 + 0.475 * m, y0 + 0.5 * m); g.fillStyle = '#c8ccd4'; g.fillRect(x0 + 0.78 * m, y0 + 1.05 * m, 0.12 * m, 0.03 * m); }
      g.fillStyle = '#5a6a80'; g.fillRect(5.2 * m, Hh - 0.48 * m, 1.6 * m, 0.08 * m); for (const x of [5.3, 6.6]) g.fillRect(x * m, Hh - 0.42 * m, 0.04 * m, 0.42 * m); g.fillStyle = '#6a7a90'; g.fillRect(5.2 * m, Hh - 0.9 * m, 1.6 * m, 0.4 * m);   // bench
      for (const [x, c] of [[1.2, '#e8c050'], [1.65, '#6aa0d8'], [7.4, '#d87a6a']]) framed(g, x * m, Hh - 1.75 * m, 0.38 * m, 0.5 * m, m, (q, xx, yy, w, h) => { q.fillStyle = c; q.fillRect(xx, yy, w, h); q.fillStyle = '#fff'; q.fillRect(xx + 0.03 * m, yy + h * 0.6, w - 0.06 * m, h * 0.3); textLines(q, xx + 0.04 * m, yy + h * 0.65, w - 0.08 * m, 4, m); }, { frame: '#c8ccd2', mat: 0.005 }); },
      { pos: [0, 1.3, cz1], rot: [0, Math.PI, 0], ppm: 110 });
    mk('corridor', cl, cz1 - cz0, (g, W, Hh) => { const m = W / cl; ceilingTiles(g, 0, 0, W, Hh, m, { col: '#f4f6f8', seed: 156, stain: 0 }); for (let x = 0.5; x < cl; x += 2) { g.fillStyle = '#ffffff'; g.fillRect(x * m, 0.4 * m, 1.1 * m, 1.2 * m); } }, { pos: [0, 2.6, (cz0 + cz1) / 2], rot: [Math.PI / 2, 0, 0], ppm: 60 }); }

  // ---- the exam chair (front and back drawings; the right one is shown for the camera), the ophthalmic stand, the doctor's wheeled stool
  const CHAIR = [0, 0.35];
  const chairFront = (g, W, Hh, m) => { g.fillStyle = '#3a3e48'; g.beginPath(); g.ellipse(W / 2, Hh - 0.04 * m, 0.3 * m, 0.04 * m, 0, 0, 7); g.fill();
    { const gr = g.createLinearGradient(W / 2 - 0.06 * m, 0, W / 2 + 0.06 * m, 0); gr.addColorStop(0, '#7a808c'); gr.addColorStop(0.3, '#f4f6f8'); gr.addColorStop(1, '#5a5e68'); g.fillStyle = gr; g.fillRect(W / 2 - 0.06 * m, Hh - 0.45 * m, 0.12 * m, 0.42 * m); }   // chrome pump column
    g.fillStyle = vgrad(g, 0, Hh, '#3a5a8a', '#1a2a46'); g.beginPath(); g.roundRect(W / 2 - 0.27 * m, 0.08 * m, 0.54 * m, 0.72 * m, 0.08 * m); g.fill(); g.beginPath(); g.roundRect(W / 2 - 0.16 * m, 0, 0.32 * m, 0.12 * m, 0.05 * m); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(W / 2 - 0.23 * m, 0.12 * m, 0.04 * m, 0.6 * m); g.fillStyle = vgrad(g, 0, 0.2 * m, '#4a6a9a', '#2a3a5a');
    g.beginPath(); g.roundRect(W / 2 - 0.3 * m, 0.66 * m, 0.6 * m, 0.16 * m, 0.05 * m); g.fill(); for (const s of [-1, 1]) { g.fillStyle = '#26364e'; g.beginPath(); g.roundRect(W / 2 + s * 0.33 * m - 0.04 * m, 0.4 * m, 0.08 * m, 0.06 * m, 0.02 * m); g.fill(); g.fillStyle = '#9aa0aa'; g.fillRect(W / 2 + s * 0.33 * m - 0.01 * m, 0.46 * m, 0.02 * m, 0.25 * m); }
    g.fillStyle = '#8a909c'; g.fillRect(W / 2 - 0.2 * m, Hh - 0.2 * m, 0.4 * m, 0.03 * m);
    // vinyl: tufted seams with stitching, creases where the patient leans, a split patched with tape; foot pedal
    const r = R(17); g.strokeStyle = 'rgba(10,20,40,0.55)'; g.lineWidth = 0.006 * m; for (const y of [0.3, 0.52]) { g.beginPath(); g.moveTo(W / 2 - 0.25 * m, y * m); g.lineTo(W / 2 + 0.25 * m, y * m); g.stroke(); }
    g.strokeStyle = 'rgba(170,200,240,0.45)'; g.lineWidth = 1.5; g.setLineDash([0.008 * m, 0.006 * m]); for (const y of [0.31, 0.53]) { g.beginPath(); g.moveTo(W / 2 - 0.24 * m, y * m); g.lineTo(W / 2 + 0.24 * m, y * m); g.stroke(); } g.setLineDash([]);
    for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(${r() > 0.5 ? '200,220,255' : '5,10,25'},${0.15 + r() * 0.2})`; g.lineWidth = 1.5; const x0 = W / 2 + (r() - 0.5) * 0.4 * m, y0 = (0.15 + r() * 0.5) * m; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 0.03 * m, y0 + 0.02 * m, x0 + 0.06 * m, y0 - 0.01 * m); g.stroke(); }
    tape(g, W / 2 + 0.12 * m, 0.7 * m, 0.08 * m, 0.03 * m, 0.2, { col: '#1a2638', sheen: 0.5 });
    g.fillStyle = '#2a2c34'; g.beginPath(); g.roundRect(W / 2 + 0.08 * m, Hh - 0.1 * m, 0.16 * m, 0.05 * m, 0.02 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(W / 2 + 0.09 * m, Hh - 0.1 * m, 0.14 * m, 1.5);
    scratches(g, W / 2 - 0.3 * m, Hh - 0.08 * m, 0.6 * m, 0.08 * m, m, { n: 12, seed: 9, len: 0.04 }); };
  const chairBack = (g, W, Hh, m) => { chairFront(g, W, Hh, m); g.fillStyle = vgrad(g, 0, 0.8 * m, '#2a3a5a', '#141c2c'); g.beginPath(); g.roundRect(W / 2 - 0.27 * m, 0.08 * m, 0.54 * m, 0.72 * m, 0.08 * m); g.fill();
    g.strokeStyle = 'rgba(160,180,210,0.35)'; g.lineWidth = 2; for (const y of [0.3, 0.5, 0.7]) { g.beginPath(); g.moveTo(W / 2 - 0.2 * m, y * m); g.lineTo(W / 2 + 0.2 * m, y * m); g.stroke(); }
    for (const [u, v] of [[-0.18, 0.15], [0.18, 0.15], [-0.18, 0.72], [0.18, 0.72]]) bolt(g, W / 2 + u * m, v * m, m, { size: 0.01, kind: 'hex', washer: false });
    scratches(g, W / 2 - 0.27 * m, 0.08 * m, 0.54 * m, 0.72 * m, m, { n: 25, seed: 13, len: 0.05, a: 0.6 }); };
  const chF = mk('chair', 0.8, 1.22, (g, W, Hh) => chairFront(g, W, Hh, W / 0.8), { pos: [CHAIR[0], 0.61, CHAIR[1] + 0.12], ppm: 500 });
  const chB = mk('chair', 0.8, 1.22, (g, W, Hh) => chairBack(g, W, Hh, W / 0.8), { pos: [CHAIR[0], 0.61, CHAIR[1] + 0.12], ppm: 500 });
  bb.add(mk('stand', 0.8, 2.0, (g, W, Hh) => { const m = W / 0.8, M = v => v * m;   // the ophthalmic stand: cabinet base, chrome column, slit lamp on its table, the phoropter hanging from the upper arm
    g.fillStyle = 'rgba(14,20,30,0.35)'; g.beginPath(); g.ellipse(M(0.36), Hh - M(0.01), M(0.3), M(0.03), 0, 0, 7); g.fill();
    g.fillStyle = vgrad(g, M(1.32), M(1.98), '#f0f0ea', '#b4b6b0'); g.fillRect(M(0.14), M(1.32), M(0.44), M(0.66)); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(M(0.14), M(1.32), M(0.44), 2); scratches(g, M(0.14), M(1.32), M(0.44), M(0.66), m, { n: 14, seed: 5, len: 0.04, a: 0.5 }); grime(g, M(0.14), M(1.32), M(0.44), M(0.66), m, { amt: 0.35, edge: 'bottom', seed: 6, specks: 0.2 }); blotch(g, M(0.47), M(1.5), M(0.03), M(0.04), '#8a8478', 0.12, 2);   // cabinet: two drawers, a recessed kick plinth, the power lamp
    for (const y of [1.4, 1.62]) { g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1.5; g.strokeRect(M(0.17), M(y), M(0.38), M(0.2)); g.fillStyle = vgrad(g, M(y + 0.04), M(y + 0.06), '#f4f6f8', '#6a6e78'); g.fillRect(M(0.3), M(y + 0.04), M(0.12), M(0.018)); }
    g.fillStyle = '#26282c'; g.fillRect(M(0.16), M(1.9), M(0.4), M(0.08)); g.fillStyle = '#7ad87a'; g.beginPath(); g.arc(M(0.52), M(1.36), M(0.006), 0, 7); g.fill(); scuffs(g, M(0.14), M(1.85), M(0.44), M(0.13), m, { n: 8, seed: 3, black: 0.8 });
    { const gr = g.createLinearGradient(M(0.31), 0, M(0.39), 0); gr.addColorStop(0, '#6a707a'); gr.addColorStop(0.3, '#f6f8fa'); gr.addColorStop(0.55, '#b8bcc4'); gr.addColorStop(1, '#4a4e58'); g.fillStyle = gr; g.fillRect(M(0.31), M(0.24), M(0.08), M(1.08)); }   // column
    for (const y of [0.24, 0.9]) { g.fillStyle = vgrad(g, M(y), M(y + 0.06), '#d8dad6', '#8a8e90'); rrect(g, M(0.29), M(y), M(0.12), M(0.06), M(0.01)); g.fill(); }   // collars
    // slit-lamp table and lamp
    steel(g, M(0.06), M(0.93), M(0.66), M(0.035), m, { paint: '#d4d6d2', wear: 0.3, rust: 0, seed: 163 }); g.fillStyle = 'rgba(14,20,30,0.3)'; g.fillRect(M(0.06), M(0.965), M(0.66), M(0.012));
    g.fillStyle = vgrad(g, M(0.89), M(0.93), '#4a4c54', '#1e2026'); g.fillRect(M(0.42), M(0.895), M(0.26), M(0.035));   // base
    g.strokeStyle = '#1a1b20'; g.lineWidth = M(0.012); g.lineCap = 'round'; g.beginPath(); g.moveTo(M(0.46), M(0.895)); g.lineTo(M(0.45), M(0.83)); g.stroke(); g.fillStyle = '#2a2c32'; g.beginPath(); g.arc(M(0.45), M(0.825), M(0.016), 0, 7); g.fill();   // joystick
    g.fillStyle = vgrad(g, M(0.68), M(0.9), '#b8bcc4', '#6a6e78'); g.fillRect(M(0.635), M(0.7), M(0.03), M(0.2)); g.fillStyle = '#3a3c44'; rrect(g, M(0.615), M(0.64), M(0.07), M(0.07), M(0.012)); g.fill(); g.fillStyle = '#fff4c8'; g.fillRect(M(0.635), M(0.705), M(0.03), M(0.006));   // light tower, lamp house
    g.save(); g.translate(M(0.56), M(0.86)); g.rotate(-0.5); g.fillStyle = vgrad(g, M(-0.03), M(0.03), '#d8dce2', '#7a7e88'); rrect(g, M(-0.02), M(-0.11), M(0.06), M(0.12), M(0.01)); g.fill();   // microscope body
      g.fillStyle = '#1e2026'; g.fillRect(M(-0.015), M(-0.16), M(0.02), M(0.06)); g.fillRect(M(0.02), M(-0.16), M(0.02), M(0.06)); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(M(-0.012), M(-0.155), M(0.004), M(0.05)); g.restore();   // two eyepieces
    for (const x of [0.12, 0.3]) { g.fillStyle = vgrad(g, 0, 1, '#c8ccd4', '#c8ccd4'); g.fillStyle = '#c8ccd4'; g.fillRect(M(x), M(0.55), M(0.014), M(0.38)); }   // chin-rest frame: two rods, forehead band, chin cup with its paper pad
    g.fillStyle = '#e8e4d8'; rrect(g, M(0.11), M(0.56), M(0.21), M(0.025), M(0.01)); g.fill(); g.fillStyle = '#2a2c32'; rrect(g, M(0.15), M(0.79), M(0.13), M(0.03), M(0.012)); g.fill(); g.fillStyle = '#fbfbf6'; g.fillRect(M(0.155), M(0.775), M(0.12), M(0.016));
    // upper arm and the phoropter (a black face with two eye windows ringed by lens dials)
    g.fillStyle = vgrad(g, M(0.17), M(0.22), '#e8eae6', '#8a8e90'); rrect(g, M(0.33), M(0.17), M(0.45), M(0.05), M(0.02)); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(M(0.34), M(0.175), M(0.42), 1.5);
    g.fillStyle = '#9aa0a8'; g.fillRect(M(0.575), M(0.22), M(0.025), M(0.06));
    { const cx = M(0.59), cy = M(0.37); g.fillStyle = 'rgba(14,20,30,0.35)'; rrect(g, cx - M(0.18) + 4, cy - M(0.09) + 5, M(0.36), M(0.19), M(0.06)); g.fill();
      g.fillStyle = vgrad(g, cy - M(0.09), cy + M(0.1), '#3a3c44', '#141518'); rrect(g, cx - M(0.18), cy - M(0.09), M(0.36), M(0.19), M(0.06)); g.fill(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(cx - M(0.15), cy - M(0.085), M(0.3), 2);
      g.fillStyle = '#26282e'; rrect(g, cx - M(0.03), cy - M(0.13), M(0.06), M(0.05), M(0.01)); g.fill(); g.fillStyle = '#c8ccd4'; g.fillRect(cx - M(0.02), cy - M(0.12), M(0.04), M(0.006));   // PD knob on top
      for (const s of [-1, 1]) { const ex = cx + s * M(0.085), ey = cy + M(0.005);
        g.fillStyle = '#2a2c34'; g.beginPath(); g.arc(ex, ey, M(0.068), 0, 7); g.fill(); g.strokeStyle = '#6a7078'; g.lineWidth = 1.2; for (let k = 0; k < 30; k++) { const a = k * 0.209; g.beginPath(); g.moveTo(ex + Math.cos(a) * M(0.058), ey + Math.sin(a) * M(0.058)); g.lineTo(ex + Math.cos(a) * M(0.067), ey + Math.sin(a) * M(0.067)); g.stroke(); }   // knurled lens wheel
        for (let k = 0; k < 4; k++) { const a = -2.4 + k * 0.5 * s * (s > 0 ? 1 : -1); const kx = ex + Math.cos(a) * M(0.075) * s, ky = ey + Math.sin(a) * M(0.075); g.fillStyle = '#1a1b20'; g.beginPath(); g.arc(kx, ky, M(0.012), 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(kx - 2, ky - M(0.01), 3, 2); }   // cylinder knobs
        g.fillStyle = '#5a5e66'; g.beginPath(); g.arc(ex, ey, M(0.03), 0, 7); g.fill(); g.fillStyle = '#10141a'; g.beginPath(); g.arc(ex, ey, M(0.022), 0, 7); g.fill();
        g.fillStyle = 'rgba(120,150,190,0.5)'; g.beginPath(); g.ellipse(ex - M(0.006), ey - M(0.01), M(0.012), M(0.004), -0.5, 0, 7); g.fill(); g.fillStyle = '#e8e8e2'; g.font = FONT(M(0.011), 700); g.textAlign = 'center'; g.fillText(s < 0 ? 'R' : 'L', ex, ey + M(0.058)); } }
    cable(g, [[M(0.36), M(1.32)], [M(0.3), M(1.6)], [M(0.05), Hh - M(0.01)]], M(0.008)); grime(g, M(0.14), M(1.32), M(0.44), M(0.66), m, { amt: 0.4, edge: 'bottom', seed: 4 });
    g.fillStyle = 'rgba(255,236,200,0.18)'; g.fillRect(0, 0, W * 0.4, Hh); },   // the window side is lit
    { pos: [-0.85, 1.0, 0.6], ppm: 600 }));
  bb.add(mk('stool', 0.5, 0.6, (g, W, Hh) => { const m = W / 0.5; g.fillStyle = 'rgba(14,20,30,0.3)'; g.beginPath(); g.ellipse(W / 2, Hh - 0.01 * m, 0.24 * m, 0.03 * m, 0, 0, 7); g.fill();
    g.fillStyle = vgrad(g, 0.02 * m, 0.11 * m, '#4a4c56', '#1e2026'); g.beginPath(); g.roundRect(0.05 * m, 0.02 * m, 0.4 * m, 0.09 * m, 0.04 * m); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0.1 * m, 0.03 * m, 0.3 * m, 2);
    tape(g, 0.3 * m, 0.04 * m, 0.06 * m, 0.03 * m, -0.3, { col: '#2a2c34', sheen: 0.5 }); { const gr = g.createLinearGradient(0.235 * m, 0, 0.265 * m, 0); gr.addColorStop(0, '#6a707a'); gr.addColorStop(0.4, '#f0f2f4'); gr.addColorStop(1, '#4a4e58'); g.fillStyle = gr; g.fillRect(0.235 * m, 0.11 * m, 0.03 * m, 0.38 * m); }
    g.strokeStyle = '#3a3c44'; g.lineWidth = 0.02 * m; g.beginPath(); g.moveTo(0.05 * m, Hh - 0.05 * m); g.lineTo(0.25 * m, Hh - 0.1 * m); g.lineTo(0.45 * m, Hh - 0.05 * m); g.moveTo(0.25 * m, Hh - 0.1 * m); g.lineTo(0.25 * m, Hh - 0.04 * m); g.stroke();
    for (const x of [0.05, 0.25, 0.45]) { g.fillStyle = '#18181c'; g.beginPath(); g.arc(x * m, Hh - 0.03 * m, 0.025 * m, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(x * m - 0.01 * m, Hh - 0.05 * m, 0.02 * m, 2); } },
    { pos: [1.1, 0.3, 0.9], ppm: 600 }));
  // the sun in the air: shafts from each pane toward its patch (they read only in the haze), dust drifting in them
  { const sh = []; for (const zc of [(ROOM.WIN[0] + WMUL) / 2, (WMUL + ROOM.WIN[1]) / 2]) for (const y of [1.15, 1.85]) { const [fx, fz] = hit(zc, y); sh.push({ from: [-X - 0.1, y, zc - 0.05], to: [fx, 0.02, fz], r0: 0.28, r1: y < 1.4 ? 0.42 : 0.5 }); }
    E.addBeams(sh, { col: '#ffe8c8', intensity: 0.08 * day }); }
  const dustUp = dust(E, [-X + 0.2, 1.2, 0.0, 2.0, -0.9, 1.2], { n: 140, alpha: 0.38 * day, col: '#fff0d8' });
  const monGlow = glow(E, [X - 0.3, 1.05, 1.25], 0.9, { col: [170, 200, 255], core: 0.12, opacity: 0.35 });   // the monitor's cold glow

  // characters: the sun from the window wall is the key (warm rim on the window side), the room is the cool fill
  const people = [];
  const warmRim = sd => [{ dir: [sd, -0.4], col: 'rgba(255,232,196,1)', a: 0.9 * day, w: 0.07 }, { dir: [-sd, 0.1], col: 'rgba(150,170,230,1)', a: 0.25, w: 0.035 }];
  const relight = (P, cam) => { const v = new THREE.Vector3(-1, 0, 0), r = new THREE.Vector3(); cam.matrixWorld.extractBasis(r, new THREE.Vector3(), new THREE.Vector3()); const sd = Math.sign(v.dot(r)) || -1;
    if (P._sd !== sd) { P._sd = sd; P.rim = warmRim(sd); P.redraw(); } };
  const person = (po = {}) => { const P = litPerson(E, Object.assign({ rim: warmRim(-1), tint: [0.96, 0.96, 1], shadow: '#8a8e9a' }, po)); people.push(P); return P; };

  const anchors = { chair: [CHAIR[0], 0, CHAIR[1]], chartWall: [0, CH[1], Z0], chartLine5: [0, CH[1] - 0.02, Z0 + 0.05], doorway: [(dx0 + dx1) / 2, 0, Z1 + 0.4], window: [-X, 1.5, 0], plant: [-X + 0.4, 0.7, Z0 + 0.4], extinguisher: [X - 0.09, 1.0, -1.47], desk: [X - 0.3, 0.75, 1.0], stool: [1.1, 0, 0.9], stand: [-0.85, 0, 0.6] };
  const lightAt = () => ({ rim: warmRim(-1), tint: [0.96, 0.96, 1], shadow: '#8a8e9a' });   // shotkit.actor(E, A, ...) reads this; relight(P, camera) flips the rim side
  let seated = null;
  return { ROOM, anchors, person, parts, bb, lightAt, relight, chairCards: [chF, chB],
    seat(P) { seated = P; },
    saturate(map) { Object.assign(sat, map); for (const name in parts) for (const [c, fn] of parts[name]) c.userData.redraw(fn); },
    calendar(d) { cal.userData.redraw((g, W, Hh) => { calDraw(g, W, Hh, W / 0.36, d); desat(g, W, Hh, sat.calendar ?? sat['*']); }); },
    update(t) { E.G.uTime.value = t; bb.face(camera); chartGlow.face(camera); monGlow.face(camera);
      const front = camera.position.z < CHAIR[1]; chF.visible = front; chB.visible = !front;
      // the sitter and the chair turn to the camera together and stay in depth order: chair behind the sitter from the front, its back in front of him from behind
      layer(camera, CHAIR, [[front ? chF : chB, front ? -0.1 : 0.14], ...(seated ? [[seated.card, 0]] : [])]); if (seated?.shadow) seated.place(seated.card.position.x, seated.card.position.z);
      people.forEach(P => relight(P, camera)); dustUp(t); } };
}
