// QA / design sheet for one character of lib/cast2d.js: outfits x turns, ages next to Kirito for scale, faces. One frame.
import { card } from '/scenes/lib/flat2d.js'; import { drawCast, CAST, groundY, castHead } from '/scenes/lib/cast2d.js'; import * as DET from '/scenes/lib/rig_detail.js';
/** presentation stage for sheets: a dark ring canvas under warm overhead keys (one pool per column), fine wear, falloff to black at the edges */
export function stageBg(g, W, H, y0, y1, seed = 7, cols = 9) {
  g.fillStyle = '#0c0a10'; g.fillRect(0, y0, W, y1 - y0);
  let a = seed; const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < cols; i++) { const x = W * (i + 0.5) / cols, gr = g.createRadialGradient(x, y0 + (y1 - y0) * 0.3, 0, x, y0 + (y1 - y0) * 0.45, (y1 - y0) * 0.75); gr.addColorStop(0, 'rgba(110,86,70,0.55)'); gr.addColorStop(1, 'rgba(110,86,70,0)'); g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0); }
  g.fillStyle = 'rgba(255,240,220,0.035)'; for (let i = 0; i < 2500; i++) g.fillRect(r() * W, y0 + r() * (y1 - y0), 2, 2);
  const fade = g.createLinearGradient(0, y0, 0, y1); fade.addColorStop(0, 'rgba(6,5,10,0.7)'); fade.addColorStop(0.3, 'rgba(6,5,10,0)'); fade.addColorStop(0.85, 'rgba(6,5,10,0)'); fade.addColorStop(1, 'rgba(6,5,10,0.8)'); g.fillStyle = fade; g.fillRect(0, y0, W, y1 - y0);
}
/** rows: [{label, items: [[caption, opts], ...]}] ; heads: [[caption, opts], ...] big head close-ups */
export function castSheet(E, who, rows, heads = []) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    stageBg(g, W, H, 0, H, 7, 9);
    const C = CAST[who]; g.fillStyle = '#ece4f4'; g.font = `bold ${H * 0.03}px Helvetica, Arial, sans-serif`; g.textAlign = 'left'; g.fillText(`${C.name}`, W * 0.015, H * 0.04);
    g.fillStyle = C.accent; g.fillRect(W * 0.015, H * 0.052, W * 0.05, H * 0.008);
    const nr = rows.length, rh = (heads.length ? 0.78 : 0.95) / nr;
    rows.forEach((row, ri) => { const top = H * (0.06 + ri * rh), s = H * rh * 0.105, y = top + H * rh * 0.16, gy = groundY(y, s);
            const n = row.items.length; row.items.forEach(([cap, o], i) => { const cx = W * (0.1 + 0.85 * (i + 0.5) / n);
        DET.contact(g, cx, gy, s * 1.5, s * 0.22, 0.75);
        drawCast(g, cx, y, s, Object.assign({ who, light: true }, o)); g.textAlign = 'center'; g.fillStyle = 'rgba(236,228,244,0.9)'; let fs = H * 0.017; g.font = `${fs}px Helvetica, Arial, sans-serif`; const mw = W * 0.85 / n * 0.95, cw = g.measureText(cap).width; if (cw > mw) { fs *= mw / cw; g.font = `${fs}px Helvetica, Arial, sans-serif`; } g.fillText(cap, cx, gy + H * 0.028); });
      if (row.label) { g.font = `${H * 0.016}px Helvetica, Arial, sans-serif`; g.textAlign = 'left'; g.fillStyle = 'rgba(230,222,240,0.9)';   // the row label wraps in the free left column
        const lines = []; let cur = ''; for (const wd of row.label.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > W * 0.075 && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur);
        lines.forEach((l, k) => g.fillText(l, W * 0.012, top + H * rh * 0.35 + k * H * 0.022)); } });
    if (heads.length) { const n = heads.length; heads.forEach(([cap, o], i) => { const cx = W * (0.08 + 0.84 * (i + 0.5) / n), cy = H * 0.9, s = H * 0.055, dark = o.dark;
      g.save(); g.beginPath(); g.rect(cx - W * 0.05, H * 0.82, W * 0.1, H * 0.155); g.clip();
      { g.fillStyle = '#0c0a12'; g.fillRect(cx - W * 0.05, H * 0.82, W * 0.1, H * 0.16); const kg = g.createRadialGradient(cx - W * 0.02, H * 0.83, 0, cx, H * 0.88, W * 0.08); kg.addColorStop(0, 'rgba(120,92,74,0.8)'); kg.addColorStop(1, 'rgba(120,92,74,0)'); g.fillStyle = kg; g.fillRect(cx - W * 0.05, H * 0.82, W * 0.1, H * 0.16); }
      const oc = new OffscreenCanvas(W, H), og = oc.getContext('2d'), O = Object.assign({ who }, o), hd = castHead(cx, cy, s, O), k = s / hd.r; drawCast(og, cx, cy + (cy - hd.y) * k, s * k, O);
      g.drawImage(oc, 0, 0); litRim(g, oc, W, H, s); g.restore();
      g.textAlign = 'center'; g.fillStyle = 'rgba(236,228,244,0.9)'; g.font = `${H * 0.016}px Helvetica, Arial, sans-serif`; g.fillText(cap, cx, H * 0.99); }); }
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}

// crisp top-light rim (warm) + cool bounce from below, like the arena light: a band inside the silhouette on the lit edge
function litRim(g, oc, W, H, s) { const tc = new OffscreenCanvas(W, H), tg = tc.getContext('2d'), ins = s * 0.04;
  for (const [dx, dy, col, w] of [[0.25, -1, 'rgba(255,238,215,0.95)', 0.07], [-0.2, 1, 'rgba(140,165,255,0.6)', 0.05]]) { const n = Math.hypot(dx, dy), lx = dx / n, ly = dy / n, bw = w * s;
    tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * ins, -ly * ins); tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * (ins + bw), -ly * (ins + bw));
    tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.fillRect(0, 0, W, H); g.drawImage(tc, 0, 0); } }
