// The arena crowd as a MASS (BIBLE: "crowd as a mass, not individuals"): rows of seated or standing stick fans in the dark,
// phones up, camera flashes, waves and fists, open mouths. Near rows (ringside) can use full figures: drawCast(..., {who: 'fan', seed}).
//
//   drawCrowd(g, W, H, opts)  fills a canvas with rows, far (top, small) to near (bottom, big).
//     opts: t (s), seed, rows (8), near (head radius px in the front row, default H/28), far (px in the back row), spacing (1.0 = shoulder to shoulder),
//           mode: 'cheer' | 'frozen' (everything holds, mouths open, phones up) | 'shock' (frozen, mouths 'o', arms down) | 'stand' (everyone on their feet, arms up) | 'seated' (calm),
//           phones (0..1 share holding a phone up), flashes (camera flashes per second per 100 fans), bg (colour of the dark), ringSide ('bottom'|'top'|'left'|'right': where the ring light comes from),
//           light (0..1 ring spill on faces), dim (0..1 extra darkness for far rows)
//   crowdCard(scene, w, h, opts) -> card (lib/flat2d.js) with .update(t) that redraws it; place it like any card (pos, rot, ppm).
import { card } from '/scenes/lib/flat2d.js'; import { rnd, shade } from '/scenes/lib/cast2d.js';

// no purple (Kirito), no strong red (Dex), no teal (Nana): the crowd never steals a hero's accent
const TOPS = ['#3a4a7a', '#5a4a3a', '#3f5a3a', '#8a6a3a', '#5a5a66', '#2c2c36', '#c8c2b8', '#2a4a6a', '#b8862a', '#3a3a3a', '#6a5a4a', '#7a7a82'];
const mix = (a, b, t) => { const p = x => [parseInt(x.slice(1, 3), 16), parseInt(x.slice(3, 5), 16), parseInt(x.slice(5, 7), 16)], A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };

/** one fan, at (x, y) = head centre, r = head radius px. st = {arms: 'down'|'up'|'phone'|'fist'|'wave', mouth: 'none'|'line'|'open'|'o', col, flash, sit} */
function fan(g, x, y, r, st, o) {
  const body = st.col, ink = '#06050a', OL = Math.max(1, r * 0.12), lit = o.light;
  g.lineJoin = 'round'; g.lineCap = 'round';
  // torso: rounded shoulders, cut by the row in front (the next row is drawn over it)
  const sw = r * 1.45, sy = y + r * 1.05;
  g.beginPath(); g.moveTo(x - sw, y + r * 4.2); g.lineTo(x - sw, sy + r * 0.5); g.quadraticCurveTo(x - sw, sy, x - sw * 0.6, sy - r * 0.05); g.lineTo(x + sw * 0.6, sy - r * 0.05); g.quadraticCurveTo(x + sw, sy, x + sw, sy + r * 0.5); g.lineTo(x + sw, y + r * 4.2); g.closePath();
  g.fillStyle = body; g.fill(); if (r > 5) { g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); }
  // arms
  const arm = (sd, ang, len, hand) => { const ax = x + sd * sw * 0.8, ay = sy + r * 0.25, ex = ax + Math.sin(ang) * len * 0.5 * sd, ey = ay - Math.cos(ang) * len * 0.5, hx = ax + Math.sin(ang * 0.7) * len * sd, hy = ay - Math.cos(ang * 0.7) * len;
    g.strokeStyle = ink; g.lineWidth = r * 0.62 + OL * 2; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke(); g.strokeStyle = body; g.lineWidth = r * 0.62; g.stroke();
    if (hand === 'phone') { const pw = r * 0.55, ph = r * 0.95; g.save(); g.translate(hx, hy - r * 0.35); g.fillStyle = '#0e0e14'; g.fillRect(-pw / 2 - 1, -ph / 2 - 1, pw + 2, ph + 2);
      g.fillStyle = st.flash ? '#ffffff' : '#bfe0ff'; g.fillRect(-pw / 2 + r * 0.06, -ph / 2 + r * 0.06, pw - r * 0.12, ph - r * 0.12);
      const gl = g.createRadialGradient(0, 0, 0, 0, 0, r * 2.2); gl.addColorStop(0, st.flash ? 'rgba(255,255,255,0.7)' : 'rgba(170,210,255,0.28)'); gl.addColorStop(1, 'rgba(170,210,255,0)'); g.fillStyle = gl; g.fillRect(-r * 2.2, -r * 2.2, r * 4.4, r * 4.4); g.restore();
      if (st.flash) { g.save(); g.translate(hx, hy - r * 0.35); const F = r * 5 * st.flash; const gf = g.createRadialGradient(0, 0, 0, 0, 0, F); gf.addColorStop(0, 'rgba(255,255,255,1)'); gf.addColorStop(0.15, 'rgba(255,250,235,0.7)'); gf.addColorStop(1, 'rgba(255,250,235,0)');
        g.fillStyle = gf; g.fillRect(-F, -F, F * 2, F * 2); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = Math.max(1, r * 0.1); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + 0.3; g.beginPath(); g.moveTo(-Math.cos(a) * F * 0.7, -Math.sin(a) * F * 0.7); g.lineTo(Math.cos(a) * F * 0.7, Math.sin(a) * F * 0.7); g.stroke(); } g.restore(); }
    } else { g.fillStyle = '#2f2643'; g.beginPath(); g.arc(hx, hy, r * 0.42, 0, 7); g.fill(); if (r > 5) { g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); } } };
  const A = st.arms;
  if (A === 'up') { arm(-1, 0.45 + st.sway * 0.2, r * 3.2, 'fist'); arm(1, 0.45 - st.sway * 0.2, r * 3.2, 'fist'); }
  else if (A === 'fist') arm(st.side, 0.25 + st.sway * 0.15, r * 3.3, 'fist');
  else if (A === 'wave') arm(st.side, 0.4 + st.sway * 0.5, r * 3.0, 'open');
  else if (A === 'phone') arm(st.side, 0.18 + st.sway * 0.05, r * 2.9, 'phone');
  const phoneLit = A === 'phone';
  // head: black ball with gloss, a lit edge toward the ring
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#16121e'; g.fill(); if (r > 4) { g.strokeStyle = ink; g.lineWidth = OL; g.stroke(); }
  if (r > 3) { g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.45, r * 0.25, r * 0.14, -0.6, 0, 7); g.fill(); }
  if (lit > 0 && r > 2) { g.strokeStyle = `rgba(255,236,215,${0.4 * lit})`; g.lineWidth = Math.max(1, r * 0.1); g.beginPath(); g.arc(x, y, r * 0.9, -2.6, -0.7); g.stroke();   // rim from the lights overhead
    g.beginPath(); g.moveTo(x - sw * 0.95, sy + r * 0.45); g.quadraticCurveTo(x - sw * 0.95, sy + r * 0.05, x - sw * 0.55, sy + r * 0.02); g.lineTo(x + sw * 0.3, sy + r * 0.02); g.stroke(); }
  if (lit > 0) { const a0 = { bottom: Math.PI / 2, top: -Math.PI / 2, left: Math.PI, right: 0 }[o.ringSide || 'bottom']; g.strokeStyle = `rgba(255,236,210,${0.55 * lit})`; g.lineWidth = Math.max(1, r * 0.14); g.beginPath(); g.arc(x, y, r * 0.86, a0 - 0.9, a0 + 0.9); g.stroke(); }
  if (st.hair) { g.fillStyle = st.hair; g.beginPath(); g.arc(x, y, r * 1.03, Math.PI + 0.35, -0.35); g.quadraticCurveTo(x, y - r * 0.55, x - r * 0.97, y - r * 0.35); g.fill(); }
  if (phoneLit && r > 3) { g.save(); g.beginPath(); g.arc(x, y, r * 0.98, 0, 7); g.clip(); const pg = g.createRadialGradient(x + st.side * r * 0.6, y - r * 0.6, 0, x + st.side * r * 0.6, y - r * 0.6, r * 1.6);
    pg.addColorStop(0, 'rgba(170,205,255,0.25)'); pg.addColorStop(1, 'rgba(170,205,255,0)'); g.fillStyle = pg; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
  // face (only when big enough to read)
  if (r > 6 && !st.back) { const wh = '#f4f0f6'; g.fillStyle = wh; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(x + sd * r * 0.32 + st.look * r * 0.15, y - r * 0.02, r * 0.11, r * (st.mouth === 'o' ? 0.17 : 0.13), 0, 0, 7); g.fill(); }
    const my = y + r * 0.45, mx = x + st.look * r * 0.12;
    if (st.mouth === 'open') { g.beginPath(); g.ellipse(mx, my, r * 0.22, r * 0.2, 0, 0, 7); g.fillStyle = '#050308'; g.fill(); g.strokeStyle = wh; g.lineWidth = r * 0.06; g.stroke(); g.fillStyle = wh; g.fillRect(mx - r * 0.16, my - r * 0.17, r * 0.32, r * 0.06); }
    else if (st.mouth === 'o') { g.beginPath(); g.ellipse(mx, my, r * 0.1, r * 0.14, 0, 0, 7); g.fillStyle = '#050308'; g.fill(); g.strokeStyle = wh; g.lineWidth = r * 0.05; g.stroke(); }
    else if (st.mouth === 'line') { g.strokeStyle = wh; g.lineWidth = r * 0.07; g.beginPath(); g.moveTo(mx - r * 0.18, my); g.lineTo(mx + r * 0.18, my); g.stroke(); } }
}

export function drawCrowd(g, W, H, o = {}) {   // o.soft false: no depth blur; o.haze false: no haze between rows; o.spill false: no warm ring spill
  const t = o.t || 0, mode = o.mode || 'cheer', rows = o.rows || 8, near = o.near || H / 28, far = o.far || near * 0.32, sp = o.spacing || 1.0, bg = o.bg || '#0a0814';
  const phones = o.phones ?? (mode === 'seated' ? 0.12 : 0.3), flashes = o.flashes ?? (mode === 'cheer' ? 15 : mode === 'stand' ? 8 : 0), light = o.light ?? 0.6, dim = o.dim ?? 0.7, frozen = mode === 'frozen' || mode === 'shock';
  const O = { light, ringSide: o.ringSide };
  if (!o.noBg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); }
  const RC = (drawCrowd.rc && drawCrowd.rc.width === W && drawCrowd.rc.height === H) ? drawCrowd.rc : (drawCrowd.rc = new OffscreenCanvas(W, H)), rg = RC.getContext('2d'), G0 = g;
  for (let ri = 0; ri < rows; ri++) {   // back to front; far rows are painted soft (blurred inside the painting, docs/ENGINE.md) and veiled by haze
    const u = rows === 1 ? 1 : ri / (rows - 1), r = far + (near - far) * u * u * 0.6 + (near - far) * u * 0.4, y = H * 0.04 + (H - near * 3.2) * (rows === 1 ? 1 : Math.pow(u, 0.85)) + r * 1.2;
    const R = rnd((o.seed || 1) * 1000 + ri), step = r * 2.9 * sp, n = Math.ceil(W / step) + 2, x0 = -step * 0.5 + (ri % 2) * step * 0.5;
    const dark = (1 - u) * dim, soft = o.soft === false ? 0 : (1 - u) * Math.max(0.6, r * 0.12);
    if (soft > 0.35) { rg.setTransform(1, 0, 0, 1, 0, 0); rg.clearRect(0, 0, W, H); g = rg; } else g = G0;
    for (let i = 0; i < n; i++) { const pr = rnd((o.seed || 1) * 7919 + ri * 131 + i), q = () => pr();
      const col = mix(shade(TOPS[Math.floor(q() * TOPS.length)], -0.25), bg, 0.35 + dark * 0.55), ph = q(), side = q() > 0.5 ? 1 : -1, beat = q() * 6.28, rate = 1.4 + q() * 1.6;
      const sway = frozen ? 0 : Math.sin(t * rate * 3.4 + beat), bob = mode === 'cheer' || mode === 'stand' ? Math.abs(Math.sin(t * rate * 3.4 + beat)) * r * 0.35 : Math.sin(t * 0.8 + beat) * r * 0.05;
      const standing = mode === 'stand' || (mode === 'cheer' && q() < 0.25), sitDrop = standing ? 0 : r * 1.1;
      let arms = 'down'; const pick = q();
      if (mode === 'shock') arms = ph < phones * 0.6 ? 'phone' : 'down';
      else if (mode === 'seated') arms = ph < phones ? 'phone' : 'down';
      else if (mode === 'stand') arms = pick < 0.6 ? 'up' : pick < 0.8 ? 'fist' : ph < phones ? 'phone' : 'wave';
      else arms = ph < phones ? 'phone' : pick < 0.35 ? 'fist' : pick < 0.55 ? 'wave' : pick < 0.65 ? 'up' : 'down';
      // camera flashes: each phone fires at random moments (seeded), 2 frames long
      let flash = 0; if (arms === 'phone' && flashes > 0) { const per = 100 / flashes, off = q() * per, tt = (t + off) % per; if (tt < 0.1) flash = 1 - tt / 0.1; }
      const mouth = mode === 'shock' ? 'o' : mode === 'seated' ? 'line' : (frozen || q() < 0.6 ? 'open' : 'line');
      const hair = q() < 0.35 ? mix(['#2a201c', '#5a3a22', '#8a7a6a', '#1a1418'][Math.floor(q() * 4)], bg, dark * 0.5) : null;
      fan(g, x0 + i * step + (q() - 0.5) * step * 0.3, y + sitDrop * 0.3 - bob + (q() - 0.5) * r * 0.3, r, { arms, mouth, col, flash, side, sway, hair, look: (q() - 0.5) * 2 }, Object.assign({}, O, { light: light * (0.3 + 0.7 * u) }));
    }
    // a seat-back rail in front of each row, catching a little ring light
    g.fillStyle = mix('#1c1826', bg, dark * 0.6); g.fillRect(0, y + r * 2.6, W, r * 0.9); g.fillStyle = `rgba(255,236,210,${0.12 * light * u})`; g.fillRect(0, y + r * 2.6, W, Math.max(1, r * 0.12));
    if (g !== G0) { G0.save(); G0.filter = `blur(${soft.toFixed(2)}px)`; G0.drawImage(RC, 0, 0); G0.restore(); g = G0; }
    if (ri < rows - 1 && o.haze !== false) { const hz = g.createLinearGradient(0, y - r * 1.5, 0, y + r * 3.5), a = 0.32 * (1 - u); hz.addColorStop(0, 'rgba(14,12,20,0)'); hz.addColorStop(0.6, `rgba(14,12,20,${a})`); hz.addColorStop(1, `rgba(14,12,20,${a * 0.6})`); g.fillStyle = hz; g.fillRect(0, y - r * 1.5, W, r * 5); }
  }
  if (light > 0 && o.spill !== false) { const sp = g.createRadialGradient(W * 0.5, H * 1.05, 0, W * 0.5, H * 1.05, Math.max(W, H) * 0.7); sp.addColorStop(0, `rgba(255,225,190,${0.12 * light})`); sp.addColorStop(1, 'rgba(255,225,190,0)'); g.fillStyle = sp; g.fillRect(0, 0, W, H); }
}

export function crowdCard(scene, w, h, opts = {}) {
  const c = card(scene, w, h, (g, W, H) => drawCrowd(g, W, H, Object.assign({ t: 0 }, opts)), opts);
  c.update = t => c.userData.redraw((g, W, H) => drawCrowd(g, W, H, Object.assign({}, opts, { t })));
  return c;
}
