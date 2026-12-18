// lib/powerFX417.js: "unbelievable strength" devices measured from the reference (docs/REF_100G_BREAKDOWN.md §10a, the pipe squeeze).
// A power pulse = hold -> line negative (1 frame) -> paper flash (1 frame) -> the prop deforms one step -> micro shake 4 frames -> hold with live detail.
// 2D devices draw on the graded canvas g; the dent deforms a cylinder geometry. All functions are pure in T (seekable, render_par safe).
//   pulse(T, times)            -> { k: index of the last pulse (-1 none), age: seconds since it, flash: 'neg' | 'paper' | null, shake: 0..1 }
//   lineFlash(g, w, h, mode)   -> mode 'neg': dark navy frame, outlines only, light; 'paper': cream frame, outlines only, dark (Sobel of the frame itself)
//   focusLines(g, cx, cy, r0, a, seed)  radial speed lines toward a point ("shuchusen"), inner radius r0 (px)
//   strainLines(g, x, y, s, a, T, seed) short curved hatching that pulses around a straining hand
//   crumbs(g, x, y, s, age, seed)        dark specks that fall from the grip after a pulse
//   dentPipe(geo, r, zc, depth, bulge)   radial squeeze of a vertical cylinder around height zc (local z), bulge rings above and below
function powerFX417() {
  const FPS = 30;
  const pulse = (T, times) => { let k = -1; for (let i = 0; i < times.length; i++) if (T >= times[i] - 1e-6) k = i; if (k < 0) return { k, age: 1e9, flash: null, shake: 0 };
    const age = T - times[k], f = Math.floor(age * FPS + 1e-6); return { k, age, flash: f === 0 ? 'neg' : f === 1 ? 'paper' : null, shake: f >= 2 && f < 6 ? 1 : 0 }; };
  let buf = null;
  const lineFlash = (g, w, h, mode) => {
    const img = g.getImageData(0, 0, w, h), d = img.data, n = w * h; if (!buf || buf.length !== n) buf = new Float32Array(n);
    for (let i = 0; i < n; i++) buf[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
    const bg = mode === 'neg' ? [20, 24, 40] : [239, 226, 176], ln = mode === 'neg' ? [236, 240, 250] : [18, 18, 26];
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x;
      const gx = buf[i - w + 1] + 2 * buf[i + 1] + buf[i + w + 1] - buf[i - w - 1] - 2 * buf[i - 1] - buf[i + w - 1];
      const gy = buf[i + w - 1] + 2 * buf[i + w] + buf[i + w + 1] - buf[i - w - 1] - 2 * buf[i - w] - buf[i - w + 1];
      const e = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 90) / 160)), o = i * 4;
      d[o] = bg[0] + (ln[0] - bg[0]) * e; d[o + 1] = bg[1] + (ln[1] - bg[1]) * e; d[o + 2] = bg[2] + (ln[2] - bg[2]) * e; }
    g.putImageData(img, 0, 0);
  };
  const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const focusLines = (g, cx, cy, r0, a, seed = 1, col = '255,255,255') => { if (a <= 0) return; const W = g.canvas.width, H = g.canvas.height, R = Math.hypot(W, H);
    g.save(); for (let i = 0; i < 90; i++) { const ang = (i + hash(i, seed) * .8) / 90 * Math.PI * 2, rin = r0 * (1 + hash(i + 7, seed) * .9), wd = .004 + hash(i + 3, seed) * .012;
      g.fillStyle = `rgba(${col},${a * (.35 + .5 * hash(i + 11, seed))})`; g.beginPath();
      g.moveTo(cx + Math.cos(ang) * rin, cy + Math.sin(ang) * rin); g.lineTo(cx + Math.cos(ang - wd) * R, cy + Math.sin(ang - wd) * R); g.lineTo(cx + Math.cos(ang + wd) * R, cy + Math.sin(ang + wd) * R); g.closePath(); g.fill(); }
    g.restore(); };
  const strainLines = (g, x, y, s, a, T, seed = 2) => { if (a <= 0) return; g.save(); g.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const ang = -1.9 + i * .55 + hash(i, seed) * .3, rr = s * (1 + .12 * Math.sin(T * 18 + i)), L = s * (.22 + .1 * hash(i + 5, seed));
      const x0 = x + Math.cos(ang) * rr, y0 = y + Math.sin(ang) * rr;
      g.strokeStyle = `rgba(14,16,21,${a})`; g.lineWidth = Math.max(1.5, s * .045); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(ang + .5) * L * .6, y0 + Math.sin(ang + .5) * L * .6, x0 + Math.cos(ang) * L, y0 + Math.sin(ang) * L); g.stroke(); }
    g.restore(); };
  const crumbs = (g, x, y, s, age, seed = 3) => { if (age < 0 || age > .9) return; g.save();
    for (let i = 0; i < 14; i++) { const vx = (hash(i, seed) - .5) * s * 1.2, vy = -s * .3 * hash(i + 9, seed), gy = s * 6, px = x + vx * age, py = y + vy * age + .5 * gy * age * age, r = s * (.02 + .03 * hash(i + 4, seed));
      g.fillStyle = `rgba(20,20,26,${1 - age / .9})`; g.fillRect(px - r, py - r, 2 * r, 2 * r); }
    g.restore(); };
  const dentPipe = (geo, r, zc, depth, bulge) => { const P = geo.attributes.position, B = geo.userData.base || (geo.userData.base = P.array.slice());
    for (let i = 0; i < P.count; i++) { const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2], rr = Math.hypot(x, y); if (rr < 1e-6) continue;
      const dz = z - zc, k = 1 - depth * Math.exp(-((dz / .05) ** 2)) + bulge * Math.exp(-(((Math.abs(dz) - .085) / .022) ** 2)), s = k;
      P.array[i * 3] = x * s; P.array[i * 3 + 1] = y * s; }
    P.needsUpdate = true; geo.computeVertexNormals(); };
  return { pulse, lineFlash, focusLines, strainLines, crumbs, dentPipe };
}
