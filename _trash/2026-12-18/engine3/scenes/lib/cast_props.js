// Hand props of the film as standalone drawings (close-ups, inserts, a prop held still). Props that MOVE with the hands (broom, skip rope, cane, envelope) come from props2d.js through the rig's opts.over hook.
// Hand props of the film, drawn like the hero glove (hero_one_inch.js): real construction, hard top light, a crisp rim, a specular glint.
// Every prop: drawProp(g, name, x, y, s, o)  x,y = its centre (px), s = px per head radius (the cast scale), o = per-prop options, o.rot (rad).
// Held in a hand: drawCast(..., { hold: { R: 'coin', L: ['envelope', {open: true}] } })  (cast2d draws it on top of that hand).
// Big set pieces (heavy bag, stool, bell, eye chart, calendar, line-marking cart, sign, wall photo) belong to the sets (bx-sets).
const INK = '#0d0814';
const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => gr.addColorStop(t, c)); return gr; };
const outl = (g, w) => { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); };

export const PROPS = {
  // THE COIN (39 shots): an old worn coin, nickel-silver. o.view: 'face' | 'edge' (rolling/spinning, seen edge-on) | 'tilt' (0..1 how far it leans);
  // o.spin (rad) turns the relief; o.glint 0..1. Size: 0.24 head radii across at s.
  coin(g, x, y, s, o = {}) { const r = s * 0.12 * (o.size || 1), tilt = o.view === 'edge' ? 0.12 : o.view === 'tilt' ? Math.max(0.12, 1 - (o.tilt ?? 0.5)) : 1, rot = o.rot || 0;
    g.save(); g.translate(x, y); g.rotate(rot);
    const th = r * 0.14;   // thickness: the milled edge shows when tilted
    if (tilt < 0.98) { g.beginPath(); g.ellipse(0, th * 0.5, r, r * tilt, 0, 0, Math.PI); g.lineTo(-r, -th * 0.5); g.ellipse(0, -th * 0.5, r, r * tilt, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = lin(g, -r, 0, r, 0, [[0, '#6d6a72'], [0.5, '#d9d6de'], [1, '#55525a']]); g.fill(); outl(g, r * 0.06);
      g.strokeStyle = 'rgba(40,36,48,0.5)'; g.lineWidth = r * 0.02; for (let k = -10; k <= 10; k++) { const u = k / 10.5; g.beginPath(); g.moveTo(u * r, Math.sqrt(1 - u * u) * r * tilt - th * 0.3); g.lineTo(u * r, Math.sqrt(1 - u * u) * r * tilt + th * 0.4); g.stroke(); } }
    g.translate(0, -th * 0.5 * (tilt < 0.98 ? 1 : 0));
    g.beginPath(); g.ellipse(0, 0, r, r * tilt, 0, 0, 7); g.fillStyle = lin(g, -r, -r, r, r, [[0, '#f4f2f6'], [0.35, '#c2bfc8'], [0.7, '#8d8a94'], [1, '#c9c6ce']]); g.fill(); outl(g, r * 0.07);
    g.save(); g.scale(1, tilt); g.beginPath(); g.arc(0, 0, r * 0.82, 0, 7); g.strokeStyle = 'rgba(70,64,80,0.55)'; g.lineWidth = r * 0.05; g.stroke();   // rim
    g.rotate(o.spin || 0); g.fillStyle = 'rgba(90,84,98,0.45)';   // worn relief: a profile and a laurel, almost rubbed off
    g.beginPath(); g.moveTo(-r * 0.2, -r * 0.45); g.quadraticCurveTo(r * 0.25, -r * 0.5, r * 0.22, -r * 0.05); g.lineTo(r * 0.32, r * 0.05); g.lineTo(r * 0.2, r * 0.12); g.quadraticCurveTo(r * 0.15, r * 0.45, -r * 0.15, r * 0.42); g.quadraticCurveTo(-r * 0.35, 0, -r * 0.2, -r * 0.45); g.fill();
    for (let k = 0; k < 7; k++) { const a = 2.2 + k * 0.28; g.beginPath(); g.ellipse(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.07, r * 0.035, a + 1.2, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = r * 0.015; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-r * 0.6 + k * r * 0.25, r * 0.5); g.lineTo(-r * 0.45 + k * r * 0.27, r * 0.3); g.stroke(); }   // scratches
    g.restore();
    const gl = o.glint ?? 0.8; if (gl > 0) { g.fillStyle = `rgba(255,255,255,${0.9 * gl})`; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.4 * tilt, r * 0.22, r * 0.07 * Math.max(0.4, tilt), -0.7, 0, 7); g.fill();
      g.strokeStyle = `rgba(255,255,255,${gl})`; g.lineWidth = r * 0.05; const sx = -r * 0.55, sy = -r * 0.55 * tilt, L = r * 0.45 * gl; g.beginPath(); g.moveTo(sx - L, sy); g.lineTo(sx + L, sy); g.moveTo(sx, sy - L); g.lineTo(sx, sy + L); g.stroke(); }
    g.restore(); },

  // THE BLACK WRAP (a hand wrap used as a blindfold): o.form 'strip' (hanging from a hand, o.len head radii), 'roll' (rolled up), 'knot' (tied loop on a wrist)
  wrap(g, x, y, s, o = {}) { const w = s * 0.2, form = o.form || 'strip', rot = o.rot || 0; g.save(); g.translate(x, y); g.rotate(rot);
    const BLK = '#121117', BLKL = '#2c2a36';
    if (form === 'roll') { const r = s * 0.2; g.beginPath(); g.ellipse(0, 0, r * 0.55, r, 0, 0, 7); g.fillStyle = BLK; g.fill(); outl(g, r * 0.08);
      g.beginPath(); g.rect(0, -r, r * 1.2, r * 2); g.fillStyle = lin(g, 0, -r, 0, r, [[0, BLKL], [0.3, BLK], [1, '#060509']]); g.fill(); outl(g, r * 0.08);
      g.beginPath(); g.ellipse(r * 1.2, 0, r * 0.55, r, 0, 0, 7); g.fillStyle = '#1a1820'; g.fill(); outl(g, r * 0.08);
      g.strokeStyle = 'rgba(160,160,180,0.35)'; g.lineWidth = r * 0.03; for (let k = 1; k < 4; k++) { g.beginPath(); g.ellipse(r * 1.2, 0, r * 0.55 * k / 4, r * k / 4, 0, 0, 7); g.stroke(); }
      g.fillStyle = '#e8e4ea'; g.fillRect(r * 0.2, -r * 0.35, r * 0.35, r * 0.7);   // the thumb loop label
      g.restore(); return; }
    const L = s * (o.len || 2.2), sway = o.sway || 0;
    const path = () => { g.beginPath(); g.moveTo(-w / 2, 0); g.bezierCurveTo(-w / 2 + sway * s * 0.3, L * 0.35, -w / 2 - sway * s * 0.4, L * 0.7, -w / 2 + sway * s * 0.6, L); g.lineTo(w / 2 + sway * s * 0.6, L); g.bezierCurveTo(w / 2 - sway * s * 0.4, L * 0.7, w / 2 + sway * s * 0.3, L * 0.35, w / 2, 0); g.closePath(); };
    path(); g.fillStyle = lin(g, -w, 0, w, 0, [[0, BLKL], [0.4, BLK], [1, '#050408']]); g.fill(); outl(g, s * 0.03);
    g.save(); path(); g.clip(); g.strokeStyle = 'rgba(150,150,170,0.25)'; g.lineWidth = s * 0.01; for (let k = 0; k < 10; k++) { g.beginPath(); g.moveTo(-w, k * L / 10); g.lineTo(w, k * L / 10 + s * 0.04); g.stroke(); }   // the cotton weave
    g.strokeStyle = 'rgba(255,240,225,0.45)'; g.lineWidth = s * 0.02; g.beginPath(); g.moveTo(-w * 0.35, s * 0.05); g.bezierCurveTo(-w * 0.35 + sway * s * 0.3, L * 0.35, -w * 0.35 - sway * s * 0.4, L * 0.7, -w * 0.35 + sway * s * 0.6, L * 0.95); g.stroke(); g.restore();
    if (form === 'knot') { g.beginPath(); g.ellipse(0, 0, w * 0.75, w * 0.6, 0, 0, 7); g.fillStyle = BLK; g.fill(); outl(g, s * 0.03); }
    g.restore(); },

  // SKIP ROPE handle (one end): wooden handle with a swivel; the rope itself: skipRope(g, handA, handB, phase, s)
  rope_handle(g, x, y, s, o = {}) { const L = s * 0.42, w = s * 0.09; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    g.beginPath(); g.roundRect(-w / 2, -L * 0.15, w, L, w * 0.45); g.fillStyle = lin(g, -w, 0, w, 0, [[0, '#e0b27a'], [0.5, '#b07a42'], [1, '#6a4422']]); g.fill(); outl(g, s * 0.025);
    g.fillStyle = '#9a9aa4'; g.fillRect(-w * 0.35, L * 0.82, w * 0.7, L * 0.1); g.restore(); },

  // TITLE BELT (c12_s038): leather strap, a big gold centre plate with an embossed glove, side plates, rhinestones. o.w = width in head radii
  belt(g, x, y, s, o = {}) { const W = s * (o.w || 3.2), H = s * 0.42; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    g.beginPath(); g.roundRect(-W / 2, -H * 0.35, W, H * 0.7, H * 0.2); g.fillStyle = lin(g, 0, -H / 2, 0, H / 2, [[0, '#2a1a12'], [1, '#0e0806']]); g.fill(); outl(g, s * 0.03);
    g.strokeStyle = 'rgba(230,200,140,0.6)'; g.lineWidth = s * 0.012; g.setLineDash([s * 0.04, s * 0.03]); g.strokeRect(-W / 2 + s * 0.05, -H * 0.27, W - s * 0.1, H * 0.54); g.setLineDash([]);
    const gold = (cx, cw, ch) => { g.beginPath(); g.roundRect(cx - cw / 2, -ch / 2, cw, ch, ch * 0.2); g.fillStyle = lin(g, cx - cw / 2, -ch / 2, cx + cw / 2, ch / 2, [[0, '#fff0b0'], [0.35, '#e2b84a'], [0.7, '#9a6a18'], [1, '#e8c860']]); g.fill(); outl(g, s * 0.025); };
    for (const sd of [-1, 1]) gold(sd * W * 0.3, W * 0.12, H * 0.62);
    gold(0, W * 0.32, H * 1.25); g.beginPath(); g.ellipse(0, 0, W * 0.1, H * 0.42, 0, 0, 7); g.fillStyle = '#b3121c'; g.fill(); outl(g, s * 0.02);
    g.fillStyle = '#f2e6c0'; g.beginPath(); g.ellipse(0, -H * 0.05, W * 0.05, H * 0.2, 0.3, 0, 7); g.fill();   // the embossed glove, small
    g.fillStyle = 'rgba(255,255,255,0.95)'; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * W * 0.13, Math.sin(a) * H * 0.5, s * 0.025, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(-W * 0.08, -H * 0.45, W * 0.06, H * 0.06, -0.3, 0, 7); g.fill(); g.restore(); },

  // RADIO on Nana's windowsill (c03, c05, c09): an old portable: wood-grain case, speaker grille, tuning dial with a red needle, two knobs, a chrome handle.
  radio(g, x, y, s, o = {}) { const W = s * 1.6, H = s * 1.0; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    g.strokeStyle = '#b8b8c2'; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(-W * 0.32, -H / 2); g.quadraticCurveTo(0, -H * 0.95, W * 0.32, -H / 2); g.stroke(); outl(g, s * 0.015);
    g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, s * 0.12); g.fillStyle = lin(g, 0, -H / 2, 0, H / 2, [[0, '#a8724a'], [1, '#5a3420']]); g.fill(); outl(g, s * 0.04);
    g.save(); g.clip(); g.strokeStyle = 'rgba(60,30,10,0.3)'; g.lineWidth = s * 0.012; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-W / 2, -H / 2 + k * H / 8); g.bezierCurveTo(-W * 0.2, -H / 2 + k * H / 8 + s * 0.05, W * 0.2, -H / 2 + k * H / 8 - s * 0.05, W / 2, -H / 2 + k * H / 8); g.stroke(); } g.restore();
    g.beginPath(); g.roundRect(-W * 0.44, -H * 0.36, W * 0.5, H * 0.72, s * 0.06); g.fillStyle = '#d8ccb0'; g.fill(); outl(g, s * 0.025);   // grille
    g.fillStyle = 'rgba(70,50,30,0.6)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { g.beginPath(); g.arc(-W * 0.4 + i * W * 0.052, -H * 0.3 + j * H * 0.1, s * 0.012, 0, 7); g.fill(); }
    g.beginPath(); g.roundRect(W * 0.1, -H * 0.34, W * 0.33, H * 0.26, s * 0.03); g.fillStyle = o.on ? '#ffe6a0' : '#ece4cc'; g.fill(); outl(g, s * 0.02);   // dial
    g.strokeStyle = 'rgba(60,40,20,0.7)'; g.lineWidth = s * 0.008; for (let k = 0; k < 10; k++) { g.beginPath(); g.moveTo(W * 0.13 + k * W * 0.03, -H * 0.3); g.lineTo(W * 0.13 + k * W * 0.03, -H * (k % 2 ? 0.25 : 0.22)); g.stroke(); }
    g.strokeStyle = '#c81e2a'; g.lineWidth = s * 0.015; const nx = W * (0.14 + 0.27 * (o.tune ?? 0.6)); g.beginPath(); g.moveTo(nx, -H * 0.32); g.lineTo(nx, -H * 0.1); g.stroke();
    for (const [kx, ky] of [[0.18, 0.2], [0.35, 0.2]]) { g.beginPath(); g.arc(W * kx, H * ky, s * 0.11, 0, 7); g.fillStyle = lin(g, 0, H * ky - s * 0.1, 0, H * ky + s * 0.1, [[0, '#f0eee8'], [1, '#8a8680']]); g.fill(); outl(g, s * 0.02); g.strokeStyle = INK; g.lineWidth = s * 0.015; g.beginPath(); g.moveTo(W * kx, H * ky); g.lineTo(W * kx, H * ky - s * 0.09); g.stroke(); }
    if (o.on) { g.fillStyle = 'rgba(255,220,140,0.35)'; g.beginPath(); g.arc(W * 0.26, -H * 0.21, s * 0.3, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(-W * 0.48, -H * 0.47, W * 0.96, s * 0.03); g.restore(); },

  // CANE (walk_cane): dark wood, crook handle, rubber tip. o.len head radii.
  cane(g, x, y, s, o = {}) { const L = s * (o.len || 3.6); g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineCap = 'round';
    g.strokeStyle = INK; g.lineWidth = s * 0.13; g.beginPath(); g.moveTo(0, L); g.lineTo(0, 0); g.arc(-s * 0.22, 0, s * 0.22, 0, Math.PI, true); g.stroke();
    g.strokeStyle = '#5a3420'; g.lineWidth = s * 0.08; g.stroke(); g.strokeStyle = 'rgba(255,220,180,0.5)'; g.lineWidth = s * 0.02; g.beginPath(); g.moveTo(-s * 0.02, L * 0.95); g.lineTo(-s * 0.02, 0); g.stroke();
    g.fillStyle = '#1a1a1e'; g.fillRect(-s * 0.06, L - s * 0.12, s * 0.12, s * 0.14); g.restore(); },

  // BROOM (c02 sweeping): wooden pole, a stiff bristle head on a wooden block
  broom(g, x, y, s, o = {}) { const L = s * (o.len || 4.2); g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.lineCap = 'round';
    g.strokeStyle = INK; g.lineWidth = s * 0.11; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, L); g.stroke(); g.strokeStyle = '#c99a62'; g.lineWidth = s * 0.07; g.stroke();
    g.beginPath(); g.roundRect(-s * 0.55, L - s * 0.05, s * 1.1, s * 0.2, s * 0.05); g.fillStyle = '#7a4a28'; g.fill(); outl(g, s * 0.025);
    g.beginPath(); g.moveTo(-s * 0.55, L + s * 0.15); g.lineTo(s * 0.55, L + s * 0.15); g.lineTo(s * 0.6, L + s * 0.5); g.lineTo(-s * 0.6, L + s * 0.5); g.closePath(); g.fillStyle = '#b8a070'; g.fill(); outl(g, s * 0.025);
    g.strokeStyle = 'rgba(90,70,40,0.6)'; g.lineWidth = s * 0.012; for (let k = 0; k < 16; k++) { const u = -0.55 + k * 0.073; g.beginPath(); g.moveTo(u * s, L + s * 0.17); g.lineTo(u * 1.08 * s, L + s * 0.48); g.stroke(); } g.restore(); },

  // ENVELOPE / LETTER (the landlord's letter, the title letter): o.open shows the folded letter sticking out; o.text on the letter
  envelope(g, x, y, s, o = {}) { const W = s * 1.1, H = s * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    if (o.open) { g.beginPath(); g.rect(-W * 0.42, -H * 0.95, W * 0.84, H); g.fillStyle = '#fbf8f0'; g.fill(); outl(g, s * 0.02); g.strokeStyle = 'rgba(40,40,60,0.5)'; g.lineWidth = s * 0.012; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-W * 0.34, -H * 0.8 + k * H * 0.13); g.lineTo(W * (0.3 - (k === 3 ? 0.2 : 0)), -H * 0.8 + k * H * 0.13); g.stroke(); } }
    g.beginPath(); g.rect(-W / 2, -H / 2, W, H); g.fillStyle = lin(g, 0, -H / 2, 0, H / 2, [[0, '#f4ecd8'], [1, '#d8ccb0']]); g.fill(); outl(g, s * 0.025);
    g.strokeStyle = 'rgba(120,100,70,0.6)'; g.lineWidth = s * 0.015; g.beginPath(); g.moveTo(-W / 2, -H / 2); g.lineTo(0, H * 0.1); g.lineTo(W / 2, -H / 2); g.moveTo(-W / 2, H / 2); g.lineTo(-W * 0.1, 0); g.moveTo(W / 2, H / 2); g.lineTo(W * 0.1, 0); g.stroke();
    if (!o.open) { g.beginPath(); g.arc(0, H * 0.08, s * 0.08, 0, 7); g.fillStyle = '#a01822'; g.fill(); }   // wax-red seal
    g.restore(); },

  // PENLIGHT (doctor): slim steel pen with a clip; o.on throws a cone of light along +x
  penlight(g, x, y, s, o = {}) { const L = s * 0.75, w = s * 0.07; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    if (o.on) { const gr = g.createLinearGradient(L / 2, 0, L / 2 + s * 2.5, 0); gr.addColorStop(0, 'rgba(255,250,230,0.75)'); gr.addColorStop(1, 'rgba(255,250,230,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(L / 2, -w * 0.4); g.lineTo(L / 2 + s * 2.5, -s * 0.5); g.lineTo(L / 2 + s * 2.5, s * 0.5); g.lineTo(L / 2, w * 0.4); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,1)'; g.beginPath(); g.arc(L / 2, 0, w * 0.6, 0, 7); g.fill(); }
    g.beginPath(); g.roundRect(-L / 2, -w / 2, L, w, w / 2); g.fillStyle = lin(g, 0, -w, 0, w, [[0, '#f0f0f4'], [0.5, '#9a9aa6'], [1, '#4a4a54']]); g.fill(); outl(g, s * 0.015);
    g.fillStyle = '#c8c8d2'; g.fillRect(-L * 0.35, -w * 0.9, L * 0.4, w * 0.35); g.restore(); },

  // CLIPBOARD with an eye sketch (doctor, c03_s003) or the clearance form (c10_s018: o.form)
  clipboard(g, x, y, s, o = {}) { const W = s * 0.9, H = s * 1.25; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, s * 0.05); g.fillStyle = '#9a6a3a'; g.fill(); outl(g, s * 0.025);
    g.fillStyle = '#fbfaf6'; g.fillRect(-W * 0.42, -H * 0.4, W * 0.84, H * 0.85);
    g.beginPath(); g.roundRect(-W * 0.2, -H * 0.52, W * 0.4, H * 0.12, s * 0.03); g.fillStyle = '#c0c0c8'; g.fill(); outl(g, s * 0.02);
    g.strokeStyle = 'rgba(40,40,60,0.7)'; g.lineWidth = s * 0.015;
    if (o.form) { g.fillStyle = '#1a1a22'; g.font = `bold ${s * 0.12}px Helvetica`; g.textAlign = 'center'; g.fillText('FIGHT CLEARANCE', 0, -H * 0.28); g.font = `bold ${s * 0.16}px Helvetica`; g.fillText('20/40', 0, -H * 0.08);
      g.save(); g.rotate(-0.15); g.strokeStyle = '#b3121c'; g.lineWidth = s * 0.03; g.strokeRect(-W * 0.32, H * 0.02, W * 0.64, H * 0.16); g.fillStyle = '#b3121c'; g.font = `900 ${s * 0.13}px Helvetica`; g.fillText('CLEARED', 0, H * 0.14); g.restore(); }
    else { g.beginPath(); g.ellipse(0, -H * 0.05, W * 0.3, H * 0.13, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(0, -H * 0.05, H * 0.08, 0, 7); g.stroke(); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-W * 0.32, H * 0.18 + k * H * 0.08); g.lineTo(W * 0.3, H * 0.18 + k * H * 0.08); g.stroke(); } }
    g.restore(); },

  // ROSIN BOX (c11_s021): a shallow wooden tray of white crushed rosin; o.dust 0..1 puffs a cloud
  rosin_box(g, x, y, s, o = {}) { const W = s * 1.8, H = s * 0.5; g.save(); g.translate(x, y);
    g.beginPath(); g.moveTo(-W / 2, -H * 0.2); g.lineTo(W / 2, -H * 0.2); g.lineTo(W * 0.46, H / 2); g.lineTo(-W * 0.46, H / 2); g.closePath(); g.fillStyle = lin(g, 0, -H, 0, H, [[0, '#b88a52'], [1, '#6a4424']]); g.fill(); outl(g, s * 0.03);
    g.beginPath(); g.ellipse(0, -H * 0.2, W * 0.46, H * 0.18, 0, 0, 7); g.fillStyle = '#f4f0e6'; g.fill(); g.fillStyle = 'rgba(200,190,170,0.8)'; for (let k = 0; k < 30; k++) { g.beginPath(); g.arc((Math.sin(k * 12.9) * 0.42) * W, -H * 0.2 + Math.cos(k * 7.3) * H * 0.12, s * 0.03, 0, 7); g.fill(); }
    if (o.dust) { g.fillStyle = `rgba(255,255,250,${0.35 * o.dust})`; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(Math.sin(k * 3.1) * W * 0.35, -H * (0.4 + 0.9 * o.dust * ((k * 0.37) % 1)), s * (0.15 + 0.2 * ((k * 0.61) % 1)) * o.dust, 0, 7); g.fill(); } }
    g.restore(); },

  // LIME POWDER PACKET (c08_s006 shake_packet): a small paper bag of white line-marking powder; o.pour 0..1 streams powder out
  powder_packet(g, x, y, s, o = {}) { const W = s * 0.5, H = s * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    g.beginPath(); g.moveTo(-W / 2, -H / 2); g.lineTo(W / 2, -H / 2 + s * 0.05); g.lineTo(W * 0.45, H / 2); g.lineTo(-W * 0.45, H / 2); g.closePath(); g.fillStyle = '#d8c8a0'; g.fill(); outl(g, s * 0.025);
    g.strokeStyle = 'rgba(100,80,50,0.5)'; g.lineWidth = s * 0.012; for (const u of [-0.25, 0, 0.2]) { g.beginPath(); g.moveTo(u * W, -H / 2); g.lineTo(u * W * 0.9, -H * 0.3); g.stroke(); }
    if (o.pour) { g.fillStyle = 'rgba(250,250,245,0.85)'; for (let k = 0; k < 20; k++) { const t = k / 20; g.beginPath(); g.arc(W * 0.45 + t * s * 1.2 * o.pour, -H * 0.4 + t * t * s * 1.6 * o.pour, s * (0.03 + 0.06 * t), 0, 7); g.fill(); } }
    g.restore(); },

  // MOUTHGUARD (c01 whisper): a white-clear arch with a purple tint (Kirito's)
  mouthguard(g, x, y, s, o = {}) { const W = s * 0.4; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.beginPath(); g.ellipse(0, 0, W, W * 0.55, 0, Math.PI, 0); g.ellipse(0, 0, W * 0.65, W * 0.3, 0, 0, Math.PI, true); g.closePath();
    g.fillStyle = o.col || 'rgba(190,170,240,0.9)'; g.fill(); outl(g, s * 0.02); g.restore(); },

  // BANDAGE ROLL (c10_s012 unwind_bandage): a gauze roll with the loose end; o.len trailing tail in head radii
  bandage_roll(g, x, y, s, o = {}) { const r = s * 0.22; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    if (o.len) { g.strokeStyle = '#efe9df'; g.lineWidth = s * 0.16; g.lineCap = 'butt'; g.beginPath(); g.moveTo(0, r * 0.6); g.bezierCurveTo(s * 0.3, s * o.len * 0.4, -s * 0.3, s * o.len * 0.7, s * 0.1, s * o.len); g.stroke(); g.strokeStyle = 'rgba(150,135,120,0.5)'; g.lineWidth = s * 0.01; g.stroke(); }
    g.beginPath(); g.ellipse(0, 0, r, r * 0.95, 0, 0, 7); g.fillStyle = '#f4efe6'; g.fill(); outl(g, s * 0.025); g.strokeStyle = 'rgba(160,145,130,0.6)'; g.lineWidth = s * 0.012; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(0, 0, r * k / 4, 0, 7); g.stroke(); } g.restore(); },

  // EARPHONES (c02_s019 Kirito walks past with earphones): white buds + cable down to the pocket. Drawn on the head (o.side: -1/1)
  earbud(g, x, y, s, o = {}) { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 0, s * 0.08, s * 0.1, 0, 0, 7); g.fillStyle = '#f6f6f8'; g.fill(); outl(g, s * 0.02);
    g.strokeStyle = '#f0f0f4'; g.lineWidth = s * 0.025; g.beginPath(); g.moveTo(0, s * 0.08); g.quadraticCurveTo(s * 0.1 * (o.side || 1), s * 0.8, 0, s * (o.len || 1.6)); g.stroke(); g.restore(); },

  // FOCUS PADS (hold_pads) are drawn on the hands: cast2d opts.pads: true; the prop here is a single pad for inserts
  pad(g, x, y, s, o = {}) { const W = s * 0.55, H = s * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0);
    g.beginPath(); g.ellipse(0, 0, W, H, 0, 0, 7); g.fillStyle = lin(g, -W, -H, W, H, [[0, '#3a3a44'], [1, '#121216']]); g.fill(); outl(g, s * 0.03);
    g.beginPath(); g.ellipse(0, 0, W * 0.55, H * 0.55, 0, 0, 7); g.fillStyle = '#f2eee6'; g.fill(); outl(g, s * 0.02); g.fillStyle = '#b3121c'; g.beginPath(); g.arc(0, 0, W * 0.2, 0, 7); g.fill(); g.restore(); },
};

/** draw a prop by name */
export function drawProp(g, name, x, y, s, o = {}) { const f = PROPS[name]; if (!f) throw new Error('cast_props: unknown prop ' + name); f(g, x, y, s, o); }

/** the skip rope between two hand points (px). phase 0..1 of the swing: 0 = under the feet (the jump), 0.25 = in front of the legs, 0.5 = over the head,
 *  0.75 = behind the back. Draw it before the figure when skipRopeFront(phase) is false, after it when true. o.down / o.up: how far the loop reaches
 *  below / above the hands, in head radii (defaults fit an adult with hands at the hips: 3.3 / 5.4; lift the jumper about 0.5 at phase 0). */
export const skipRopeFront = phase => { const p = ((phase % 1) + 1) % 1; return p < 0.5; };
export function skipRope(g, a, b, phase, s, o = {}) { const ang = phase * Math.PI * 2, c = Math.cos(ang), d = s * (c > 0 ? c * (o.down ?? 3.3) : c * (o.up ?? 5.4)), w = s * (o.spread ?? 0.7);
  const path = (dd) => { g.beginPath(); g.moveTo(...a); g.bezierCurveTo(a[0] - w, a[1] + dd * 1.33, b[0] + w, b[1] + dd * 1.33, ...b); };
  g.save(); g.lineCap = 'round';
  if (o.blur !== false && Math.abs(Math.sin(ang)) > 0.35) { const back = s * Math.sign(Math.sin(ang)) * 0.9; g.strokeStyle = 'rgba(240,235,225,0.16)'; g.lineWidth = s * 0.05; for (let k = 1; k <= 3; k++) { path(d - back * k * 0.5); g.stroke(); } }   // speed ghosts
  path(d); g.strokeStyle = INK; g.lineWidth = s * 0.07; g.stroke(); g.strokeStyle = o.col || '#e8e2d6'; g.lineWidth = s * 0.04; g.stroke();
  g.restore(); }
