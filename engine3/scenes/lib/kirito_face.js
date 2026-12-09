// J3 face decal for Kirito's head (canvas). Shared by kirito.js.
// ---- face canvas (J3 style): white almond eyes, angled brow cut, black pupils, small mouth, white bolt upper-left
// E: {brow, open (eye openness), lookX, lookY, mouth (0..1 talking mouth, default 0)}
export function drawFace(c, E = {}) {
  const g = c.getContext('2d'), S = c.width; g.clearRect(0, 0, S, S); g.save(); g.scale(S / 2, -S / 2); g.translate(1, -1);   // coords: -1..1, y up = sphere xy
  const brow = E.brow ?? 0.32, open = E.open ?? 1, lx = E.lookX ?? 0, ly = E.lookY ?? 0, W = '#f6f1f8';
  // lightning bolt (from the 2D head: upper-left)
  g.fillStyle = W; g.beginPath(); [[-.3, .78], [-.58, .5], [-.43, .5], [-.66, .26], [-.32, .58], [-.47, .58], [-.18, .8]].forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
  for (const s of [-1, 1]) {
    const cx = s * 0.3, cy = -0.04, w = 0.22, h = 0.17 * open; const inner = -s;   // inner side of this eye points to -s
    g.save(); g.beginPath(); g.ellipse(cx, cy, w, Math.max(h, 0.006), 0, 0, 7); g.closePath();
    // angry cut: a slanted line removes the top-inner part of the eye
    g.clip(); g.fillStyle = W; g.fillRect(cx - w, cy - 0.2, 2 * w, 0.4);
    g.fillStyle = '#0b0710'; g.beginPath(); g.arc(cx + lx * 0.06 + inner * 0.03, cy - 0.03 + ly * 0.04, 0.07, 0, 7); g.fill();
    const yIn = cy + h * 0.55 - brow * 0.5, yOut = cy + h * 0.55 + brow * 0.25;       // cut line: low at the inner corner = angry
    g.beginPath(); g.moveTo(cx + inner * w * 1.3, yIn); g.lineTo(cx - inner * w * 1.3, yOut);
    g.lineTo(cx - inner * w * 1.3, cy + 0.5); g.lineTo(cx + inner * w * 1.3, cy + 0.5); g.closePath(); g.fillStyle = 'rgba(0,0,0,1)'; g.globalCompositeOperation = 'destination-out'; g.fill(); g.restore();
    // brow line along the cut
    if (brow > 0.05) { g.strokeStyle = W; g.lineWidth = 0.045; g.lineCap = 'round'; g.beginPath();
      g.moveTo(cx + inner * w * 1.1, yIn + 0.075); g.lineTo(cx - inner * w * 1.1, yOut + 0.075); g.stroke(); }
  }
  const a = Math.max(0, Math.min(1, E.mouth ?? 0));                                  // E.mouth 0..1: talking mouth (design from c8, user-approved); 0 = the stock dash
  const rr = (x, y, ww, hh, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, ww, hh, r) : g.rect(x, y, ww, hh); };
  if (a < 0.08) { g.fillStyle = W; rr(-0.1, -0.4, 0.2, 0.05, 0.025); g.fill(); }
  else { const w = 0.09 + 0.025 * a, h = 0.035 + 0.11 * a, cy = -0.375 - h * 0.35, t = 0.022;     // opens mostly downward, a little wider
    g.fillStyle = W; rr(-w, cy - h / 2, 2 * w, h, Math.min(w, h / 2)); g.fill();
    g.fillStyle = '#3a1020'; rr(-w + t, cy - h / 2 + t, 2 * (w - t), Math.max(0.004, h - 2 * t), Math.min(w - t, (h - 2 * t) / 2)); g.fill();
    if (a > 0.5) { g.fillStyle = '#7a2a3a'; g.beginPath(); g.ellipse(0, cy - h / 2 + t + (h - 2 * t) * 0.22, (w - t) * 0.6, (h - 2 * t) * 0.22, 0, 0, 7); g.fill(); } }   // tongue hint
  g.restore();
}
