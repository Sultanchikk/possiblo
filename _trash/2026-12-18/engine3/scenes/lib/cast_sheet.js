// QA / design sheet for one character of lib/cast2d.js: outfits x turns, ages next to Kirito for scale, faces. One frame.
import { card } from '/scenes/lib/flat2d.js'; import { drawCast, CAST, groundY, castHead } from '/scenes/lib/cast2d.js';
/** rows: [{label, items: [[caption, opts], ...]}] ; heads: [[caption, opts], ...] big head close-ups */
export function castSheet(E, who, rows, heads = []) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c6bdd3'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const C = CAST[who]; g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.03}px Helvetica, Arial, sans-serif`; g.textAlign = 'left'; g.fillText(`${C.name}`, W * 0.015, H * 0.04);
    g.fillStyle = C.accent; g.fillRect(W * 0.015, H * 0.052, W * 0.05, H * 0.008);
    const nr = rows.length, rh = (heads.length ? 0.78 : 0.95) / nr;
    rows.forEach((row, ri) => { const top = H * (0.06 + ri * rh), s = H * rh * 0.105, y = top + H * rh * 0.16, gy = groundY(y, s);
      g.font = `${H * 0.018}px Helvetica, Arial, sans-serif`; g.textAlign = 'left'; g.fillStyle = '#4a4058'; g.fillText(row.label || '', W * 0.015, top + H * 0.035);
      const n = row.items.length; row.items.forEach(([cap, o], i) => { const cx = W * (0.1 + 0.85 * (i + 0.5) / n);
        g.fillStyle = 'rgba(40,20,60,0.18)'; g.beginPath(); g.ellipse(cx, gy, s * 1.3, s * 0.18, 0, 0, 7); g.fill();
        drawCast(g, cx, y, s, Object.assign({ who }, o)); g.textAlign = 'center'; g.fillStyle = '#2a2236'; g.font = `${H * 0.017}px Helvetica, Arial, sans-serif`; g.fillText(cap, cx, gy + H * 0.028); }); });
    if (heads.length) { const n = heads.length; heads.forEach(([cap, o], i) => { const cx = W * (0.08 + 0.84 * (i + 0.5) / n), cy = H * 0.9, s = H * 0.055, dark = o.dark;
      g.save(); g.beginPath(); g.rect(cx - W * 0.05, H * 0.82, W * 0.1, H * 0.155); g.clip();
      if (dark) { g.fillStyle = '#0c0a12'; g.fillRect(cx - W * 0.05, H * 0.82, W * 0.1, H * 0.16); for (let k = 0; k < 14; k++) { g.fillStyle = 'rgba(255,225,180,0.25)'; g.beginPath(); g.arc(cx - W * 0.045 + (k * 37 % 100) / 100 * W * 0.09, H * (0.83 + (k * 53 % 100) / 100 * 0.14), 3 + k % 4, 0, 7); g.fill(); } }
      const oc = new OffscreenCanvas(W, H), og = oc.getContext('2d'), O = Object.assign({ who }, o), hd = castHead(cx, cy, s, O), k = s / hd.r; drawCast(og, cx, cy + (cy - hd.y) * k, s * k, O);
      g.drawImage(oc, 0, 0); if (dark) litRim(g, oc, W, H, s); g.restore();
      g.textAlign = 'center'; g.fillStyle = '#2a2236'; g.font = `${H * 0.016}px Helvetica, Arial, sans-serif`; g.fillText(cap, cx, H * 0.99); }); }
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}

// crisp top-light rim (warm) + cool bounce from below, like the arena light: a band inside the silhouette on the lit edge
function litRim(g, oc, W, H, s) { const tc = new OffscreenCanvas(W, H), tg = tc.getContext('2d'), ins = s * 0.04;
  for (const [dx, dy, col, w] of [[0.25, -1, 'rgba(255,238,215,0.95)', 0.07], [-0.2, 1, 'rgba(140,165,255,0.6)', 0.05]]) { const n = Math.hypot(dx, dy), lx = dx / n, ly = dy / n, bw = w * s;
    tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * ins, -ly * ins); tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * (ins + bw), -ly * (ins + bw));
    tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.fillRect(0, 0, W, H); g.drawImage(tc, 0, 0); } }
