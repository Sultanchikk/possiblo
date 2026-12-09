// TOP-VIEW drawings of the cast (docs/STYLE.md: cards never show their edge; a true overhead shot draws each character from above,
// lying on the floor plane, never the standing card). Put the result on a card lying flat (rot [-PI/2, 0, 0]) or on the floor art itself.
//
//   drawCastTop(g, x, y, s, opts)   x,y = point on the floor under the pelvis (px); s = px per head radius (same scale as drawCast)
//     opts.who/age/outfit/face as drawCast; opts.rot = direction the character faces (or the head points, lying), radians, 0 = screen right
//     opts.pose: 'stand' | 'guard' | 'punch' (right hand thrown) | 'walk' (opts.phase) | 'lie_back' (flat on the back, face up) | 'lie_front' (face down)
//     opts.shadow (0..1, default 0.6): the soft contact shadow of a hard top light
//   Lying poses reuse the front / back drawing laid flat (that is what a body on the canvas looks like from straight above);
//   standing poses are drawn from above: head disc with its hair, shoulders, arms, gloves, toes, the shadow.
import { drawCast, castColors, CAST, ageRig, shade, hairShape } from '/scenes/lib/cast2d.js';
const INK = '#0d0814';

export function drawCastTop(g, x, y, s, opts = {}) {
  const pose = opts.pose || 'stand', rot = opts.rot || 0, sh = opts.shadow ?? 0.6, who = opts.who || 'kirito', spec = CAST[who];
  const f = ageRig(opts.age ?? spec.age).f * (spec.height || 1) * (opts.scale || 1), S = s * f;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  if (pose === 'lie_back' || pose === 'lie_front') {
    // laid flat: the rig's front (or back) view, rotated so the head points along rot; arms splayed, a tight dark shadow round the edge
    const o = Object.assign({ pose: 'shrug', gest: 1 }, opts, { pose: opts.armPose || 'shrug', back: pose === 'lie_front', turn: 0, tilt: opts.tilt ?? 0.12, rot: undefined });
    const draw = gg => { gg.translate(x, y); gg.rotate(rot + Math.PI / 2); gg.translate(-x, -y); drawCast(gg, x, y - 3.2 * S + 0 , S / f * f, Object.assign({}, o, { scale: (opts.scale || 1) })); };
    // the pelvis sits at ~3.2 head radii below the head centre in the rig: shift so (x, y) is the pelvis
    if (sh > 0) { const oc = new OffscreenCanvas(g.canvas.width, g.canvas.height), og = oc.getContext('2d'); og.save(); draw(og); og.restore();
      g.save(); g.globalAlpha = sh; g.filter = `blur(${Math.max(1, S * 0.12)}px)`; g.globalCompositeOperation = 'source-over'; og.globalCompositeOperation = 'source-in'; og.fillStyle = '#000'; og.fillRect(0, 0, oc.width, oc.height);
      g.drawImage(oc, S * 0.06, S * 0.1); g.restore(); }
    g.save(); draw(g); g.restore(); g.restore(); return;
  }
  const C = castColors(opts), dx = Math.cos(rot), dy = Math.sin(rot), px = -dy, py = dx;   // forward and right (screen) unit vectors
  const P = (fw, rt) => [x + (dx * fw + px * rt) * S, y + (dy * fw + py * rt) * S];
  const ell = (fw, rt, a, b, fill, w = 0.07) => { const [cx, cy] = P(fw, rt); g.beginPath(); g.ellipse(cx, cy, a * S, b * S, rot, 0, 7); g.fillStyle = fill; g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w * S; g.stroke(); } };
  // contact shadow (top light: tight, slightly offset down-screen)
  if (sh > 0) { g.save(); g.filter = `blur(${S * 0.25}px)`; g.fillStyle = `rgba(0,0,0,${sh})`; const [cx, cy] = P(0.1, 0); g.beginPath(); g.ellipse(cx + S * 0.08, cy + S * 0.14, 1.35 * S, 1.6 * S, rot + Math.PI / 2, 0, 7); g.fill(); g.restore(); }
  const ph = (opts.phase || 0) * Math.PI * 2, walk = pose === 'walk';
  // toes/feet peeking out in front (or striding)
  for (const sd of [-1, 1]) { const st = walk ? Math.sin(ph + (sd > 0 ? 0 : Math.PI)) * 0.9 : (pose === 'guard' || pose === 'punch' ? (sd > 0 ? -0.5 : 0.6) : 0.15);
    ell(st + 0.35, sd * 0.42 * (pose === 'guard' || pose === 'punch' ? 1.4 : 1), 0.42, 0.2, C.shoe, 0.05); }
  // arms: shoulder -> hand
  const hands = { stand: [[0.15, -1.35], [0.15, 1.35]], walk: [[Math.sin(ph) * 0.7, -1.3], [-Math.sin(ph) * 0.7, 1.3]], guard: [[1.05, -0.38], [0.95, 0.42]], punch: [[0.95, -0.4], [2.3, 0.05]] }[pose] || [[0.1, -1.15], [0.1, 1.15]];
  hands.forEach(([hf, hr], i) => { const sd = i ? 1 : -1, [ax, ay] = P(-0.05, sd * 1.0), [bx, by] = P(hf, hr), [mx, my] = P(hf * 0.45 - 0.15, sd * 1.05 + (hr - sd * 0.85) * 0.3);
    g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(mx, my, bx, by); g.strokeStyle = INK; g.lineWidth = 0.42 * S + 0.12 * S; g.stroke(); g.strokeStyle = C.bare ? '#2f2643' : C.top; g.lineWidth = 0.42 * S; g.stroke();
    if (C.glove) { const ang = Math.atan2(by - my, bx - mx); g.save(); g.translate(bx, by); g.rotate(ang); g.beginPath(); g.ellipse(0.15 * S, 0, 0.42 * S, 0.33 * S, 0, 0, 7);
      const gr = g.createLinearGradient(0, -0.33 * S, 0, 0.33 * S); gr.addColorStop(0, shade(C.glove, 0.35)); gr.addColorStop(1, shade(C.glove, -0.4)); g.fillStyle = gr; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.06 * S; g.stroke();
      g.fillStyle = '#f3efe6'; g.fillRect(-0.32 * S, -0.2 * S, 0.12 * S, 0.4 * S); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(0.25 * S, -0.12 * S, 0.14 * S, 0.05 * S, 0, 0, 7); g.fill(); g.restore(); }
    else { g.beginPath(); g.arc(bx, by, 0.2 * S, 0, 7); g.fillStyle = '#2f2643'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.05 * S; g.stroke(); } });
  // shoulders / torso seen from above (+ the hood lying on the back for Kirito)
  ell(-0.1, 0, 0.6, 1.2, C.top, 0.08);
  { const [cx, cy] = P(-0.1, 0); g.save(); g.beginPath(); g.ellipse(cx, cy, 0.6 * S, 1.2 * S, rot, 0, 7); g.clip(); const gr = g.createLinearGradient(...P(0.6, 0), ...P(-0.6, 0)); gr.addColorStop(0, 'rgba(255,255,255,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0.3)'); g.fillStyle = gr; g.fillRect(cx - 2 * S, cy - 2 * S, 4 * S, 4 * S); g.restore(); }
  if (who === 'kirito') ell(-0.42, 0, 0.3, 0.55, C.topS, 0.05);
  // head disc: hair / hood / dome from above, a hard top highlight
  const [hx, hy] = P(0.12, 0), hr = S * 0.78;   // the head is drawn a little smaller than true so the shoulders and arms read from above
  g.beginPath(); g.arc(hx, hy, hr, 0, 7); const gr = g.createRadialGradient(hx - hr * 0.2, hy - hr * 0.25, hr * 0.1, hx, hy, hr); gr.addColorStop(0, '#4a3f66'); gr.addColorStop(1, '#120d18'); g.fillStyle = gr; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.08 * S; g.stroke();
  topHair(g, who, hx, hy, hr, rot, P, S);
  g.fillStyle = 'rgba(255,255,255,0.32)'; g.beginPath(); g.ellipse(hx - hr * 0.25, hy - hr * 0.3, hr * 0.3, hr * 0.16, -0.6, 0, 7); g.fill();
  g.restore();
}

function topHair(g, who, hx, hy, hr, rot, P, S) {
  const dx = Math.cos(rot), dy = Math.sin(rot);
  if (who === 'kirito') { // the white bolt sits on the front of the head: from above only a sliver shows at the forehead edge
    g.fillStyle = '#f6f2f8'; g.save(); g.translate(hx + dx * hr * 0.62, hy + dy * hr * 0.62); g.rotate(rot); g.beginPath(); g.moveTo(-hr * 0.08, -hr * 0.22); g.lineTo(hr * 0.08, -hr * 0.05); g.lineTo(-hr * 0.02, -hr * 0.02); g.lineTo(hr * 0.1, hr * 0.2); g.lineTo(-hr * 0.1, 0.02 * hr); g.lineTo(0, -0.0); g.closePath(); g.fill(); g.restore(); return; }
  if (who === 'dex') { // the quiff from above: blades fanning back from the crown
    g.save(); g.translate(hx, hy); g.rotate(rot); g.beginPath(); const n = 7;
    for (let i = 0; i <= n; i++) { const a = Math.PI - 1.2 + 2.4 * i / n, rr = hr * (i % 2 ? 1.55 : 1.0); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.95); }
    g.lineTo(hr * 0.55, hr * 0.6); g.quadraticCurveTo(hr * 0.75, 0, hr * 0.55, -hr * 0.6); g.closePath(); g.fillStyle = '#1a1220'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.07 * S; g.stroke();
    g.strokeStyle = 'rgba(255,70,70,0.6)'; g.lineWidth = hr * 0.06; for (let i = 1; i < n; i += 2) { const a = Math.PI - 1.2 + 2.4 * i / n; g.beginPath(); g.moveTo(Math.cos(a) * hr * 0.3, Math.sin(a) * hr * 0.3); g.lineTo(Math.cos(a) * hr * 1.25, Math.sin(a) * hr * 1.2); g.stroke(); }
    g.restore(); return; }
  if (who === 'nana') { g.beginPath(); g.arc(hx, hy, hr * 1.04, 0, 7); g.fillStyle = '#c9c4cf'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.07 * S; g.stroke();
    g.beginPath(); g.arc(hx - dx * hr * 0.25, hy - dy * hr * 0.25, hr * 0.42, 0, 7); g.fillStyle = '#bdb7c4'; g.fill(); g.stroke(); return; }
  if (who === 'referee') { g.beginPath(); g.arc(hx, hy, hr, rot + 1.2, rot + Math.PI * 2 - 1.2); g.strokeStyle = '#b8b3bd'; g.lineWidth = hr * 0.22; g.stroke(); return; }
  if (who === 'doctor') { g.beginPath(); g.arc(hx, hy, hr * 1.02, 0, 7); g.fillStyle = '#4a3a32'; g.fill(); g.strokeStyle = INK; g.lineWidth = 0.07 * S; g.stroke(); return; }
}
