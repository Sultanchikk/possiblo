// c8: Kirito's talking mouth (user-approved). kirito_face.js draws a fixed white dash; this redraws that spot on the
// face canvas after k.face(): open = 0 keeps the dash; open > 0 opens it into a small rounded mouth (white rim, dark inside,
// no teeth). Call right after k.face(...) every frame:  kMouth(k, lipValue).
// Face canvas coords (kirito_face.js): -1..1, y up; the dash is the rounded rect x -0.1..0.1, y -0.4..-0.35.
export function kMouth(k, open = 0) {
  if (!k._faceTex) k.root.traverse(o => { if (!k._faceTex && o.isMesh && o.material && o.material.uniforms && o.material.uniforms.uFace) k._faceTex = o.material.uniforms.uFace.value; });
  const tex = k._faceTex; if (!tex || !tex.image) return;
  const a = Math.max(0, Math.min(1, open)); if (a < 0.08) return;          // closed: the stock dash stays
  const c = tex.image, g = c.getContext('2d'), S = c.width;
  g.save(); g.scale(S / 2, -S / 2); g.translate(1, -1);
  g.globalCompositeOperation = 'destination-out'; g.fillRect(-0.13, -0.43, 0.26, 0.11); g.globalCompositeOperation = 'source-over';   // remove the dash
  const w = 0.09 + 0.025 * a, h = 0.035 + 0.11 * a, cy = -0.375 - h * 0.35;   // opens mostly downward, a little wider
  const rr = (x, y, ww, hh, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, ww, hh, r) : g.rect(x, y, ww, hh); };
  g.fillStyle = '#f6f1f8'; rr(-w, cy - h / 2, 2 * w, h, Math.min(w, h / 2)); g.fill();
  const t = 0.022; g.fillStyle = '#3a1020'; rr(-w + t, cy - h / 2 + t, 2 * (w - t), Math.max(0.004, h - 2 * t), Math.min(w - t, (h - 2 * t) / 2)); g.fill();
  if (a > 0.5) { g.fillStyle = '#7a2a3a'; g.beginPath(); g.ellipse(0, cy - h / 2 + t + (h - 2 * t) * 0.22, (w - t) * 0.6, (h - 2 * t) * 0.22, 0, 0, 7); g.fill(); }   // tongue hint
  g.restore(); tex.needsUpdate = true;
}
