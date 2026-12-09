// Hand props for the 2D rig, drawn by the rig's `opts.over` hook with the real hand positions of that frame (props are children of the hand).
//   opts.over = props2d.broom()     // or rope(), cane(), envelope(), compose(a, b)
// ctx = {hands: {-1|1: {c: hand centre, w: wrist, e: elbow}}, gy: ground line, s: px per head radius, dir, near, far, phase}
const ink = '#0d0814';
const stroke = (g, w, col) => { g.strokeStyle = ink; g.lineWidth = w + 3; g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
export const compose = (...fs) => (g, c) => fs.forEach(f => f && f(g, c));

/** push broom: the handle runs through both hands (high near hand, low far hand) to the floor; head with bristles on the floor */
export function broom({ col = '#9a6b3c', head = '#3b3242', bristle = '#c9b48a' } = {}) {
  return (g, c) => { const A = c.hands[c.near]?.c, B = c.hands[c.far]?.c; if (!A || !B) return; const s = c.s;
    let dx = B[0] - A[0], dy = B[1] - A[1]; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n; if (dy < 0.2) { dy = 0.2; }
    const k = (c.gy - 0.18 * s - A[1]) / dy, F = [A[0] + dx * k, c.gy - 0.18 * s], T = [A[0] - dx * 0.5 * s, A[1] - dy * 0.5 * s];
    g.save(); g.lineCap = 'round'; g.beginPath(); g.moveTo(...T); g.lineTo(...F); stroke(g, 0.09 * s, col);
    g.beginPath(); g.roundRect(F[0] - 0.55 * s, F[1] - 0.06 * s, 1.1 * s, 0.16 * s, 0.04 * s); g.fillStyle = head; g.fill(); g.strokeStyle = ink; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = bristle; g.fillRect(F[0] - 0.5 * s, F[1] + 0.1 * s, 1.0 * s, 0.08 * s); g.strokeStyle = 'rgba(60,40,20,0.6)'; g.lineWidth = 1.2;
    for (let i = 0; i < 12; i++) { const x = F[0] - 0.48 * s + i * 0.087 * s; g.beginPath(); g.moveTo(x, F[1] + 0.1 * s); g.lineTo(x + 0.01 * s, F[1] + 0.18 * s); g.stroke(); } g.restore(); };
}

/** skipping rope: handles in both fists; the loop's far point circles the body with the jump phase. Behind the body it is drawn under the figure. */
export function rope({ col = '#2a2a30', handle = '#c8382e' } = {}) {
  return (g, c) => { const L = c.hands[-1]?.c, R = c.hands[1]?.c; if (!L || !R) return; const s = c.s, a = 2 * Math.PI * (c.phase || 0);
    const mx = (L[0] + R[0]) / 2, my = (L[1] + R[1]) / 2, ry = (c.gy - my) + 0.25 * s, rx = 1.4 * s;
    const px = mx + Math.sin(a) * rx * c.dir, py = my - Math.cos(a) * (Math.cos(a) > 0 ? 3.6 * s : ry * 1.05);   // over the head .. under the feet
    const behind = Math.sin(a) < 0;
    g.save(); if (behind) g.globalCompositeOperation = 'destination-over';
    g.lineCap = 'round'; g.beginPath(); g.moveTo(...L); g.bezierCurveTo(L[0] + (px - L[0]) * 0.9, py, R[0] + (px - R[0]) * 0.9, py, ...R); g.strokeStyle = col; g.lineWidth = 0.05 * s; g.stroke();
    g.globalCompositeOperation = 'source-over'; for (const H of [L, R]) { g.beginPath(); g.roundRect(H[0] - 0.06 * s, H[1] - 0.2 * s, 0.12 * s, 0.4 * s, 0.05 * s); g.fillStyle = handle; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); }
    g.restore(); };
}

/** walking cane in the near hand, straight down to the floor, rubber tip */
export function cane({ col = '#5a3a24' } = {}) {
  return (g, c) => { const H = c.hands[c.near]?.c; if (!H) return; const s = c.s, F = [H[0] + 0.25 * s * c.dir, c.gy];
    g.save(); g.lineCap = 'round'; g.beginPath(); g.moveTo(H[0] - 0.2 * s * c.dir, H[1] - 0.12 * s); g.quadraticCurveTo(H[0], H[1] - 0.3 * s, H[0] + 0.05 * s * c.dir, H[1]); g.lineTo(...F); stroke(g, 0.08 * s, col);
    g.fillStyle = '#16121c'; g.fillRect(F[0] - 0.06 * s, F[1] - 0.12 * s, 0.12 * s, 0.12 * s); g.restore(); };
}

/** an envelope held out in the near hand */
export function envelope({ col = '#f1ead8' } = {}) {
  return (g, c) => { const H = c.hands[c.near]?.c; if (!H) return; const s = c.s; g.save(); g.translate(H[0] + 0.25 * s * c.dir, H[1] - 0.05 * s); g.rotate(-0.15 * c.dir);
    g.beginPath(); g.rect(-0.45 * s, -0.28 * s, 0.9 * s, 0.56 * s); g.fillStyle = col; g.fill(); g.strokeStyle = ink; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.moveTo(-0.45 * s, -0.28 * s); g.lineTo(0, 0.05 * s); g.lineTo(0.45 * s, -0.28 * s); g.strokeStyle = 'rgba(60,50,40,0.6)'; g.lineWidth = 2; g.stroke(); g.restore(); };
}
