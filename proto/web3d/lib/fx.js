// ============================================================================================================================
// lib/fx.js: the channel devices (docs/SIGNATURES.md) + the film's touch count. USAGE FOR CHUNK SESSIONS:
//   At the top of scenes/cNN.js (an ES module import, not //#include):
//     const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
//   In renderFrame(t), AFTER gl.render(...) and g.drawImage(gl.domElement, 0, 0), BEFORE your grade:
//     touch_count    const tc = FX.touchCount(t, { t0, at: V3|[x,y], r: 150, color: 'purple'|'yellow'|'orange'|'grey', pace: 'slow'|'mid'|'snap', mode: 'fill'|'stall'|'empty'|'spin', tint });
//                    tc.flood (0..1) drives the material spread (call it once before the render too if the flood must match this frame)
//                    shot-table variants: touch_count:yellow -> color 'yellow'; :bram_orange -> 'orange'; :vey_grey -> 'grey' + mode 'spin'; :stall; :empty;
//                    :1/:2/:3 (one tick per insert) -> pass t0 earlier so the earlier thirds are already lit. Pace: chunks 2-5 'slow', 6-9 'mid', 10-13 'snap'.
//     sticker_fact   FX.sticker(t, { t0, t1: t0 + 1.8, big: '1,200 °C', cap: '<= 6 words', src: 'USGS', at: [x, y], ang, w })   + freeze story time 0.6 s at t0
//     odometer       FX.odometer(t, { t0, value: 1200, suffix: '°C', at: V3|[x,y], anchor: V3 (leader line to the measured thing), size: 100, dur: 1.1, hold: 2 })
//     title_stamp    const ts = FX.titleStamp(t, { t0, text: 'WHAT IF…', sub: 'the title question' });  ts.shake -> add to the camera
//     rewind         render the frame at reversed story time, then FX.rewind(t, { t0, dur: 1.0 });   time card: FX.timeCard(t, { t0, text: 'ELEVEN YEARS EARLIER' })
//     end_card       FX.endCard(t, { t0, next: '<next film title>', other: '<another film>' })   (draws the whole frame)
//     blueprint      const bp = FX.blueprint(t, { t0, title, sub }); bp.line(pts, u) / rect / circle / arrow / dim / label / hatch   (u = draw-on 0..1)
//     thermal        FX.thermal(mesh => heat 0..1 | null, { spot: V3, max: 1200, seed })   (re-renders the scene in heat colours; draw instead of the normal frame)
//     impact_frame   const im = FX.impactFrame(t, { t0, at: V3 (the contact point) });  im.shake -> camera; call once before the render for the shake, once after to draw
//     swoosh         FX.swoosh(t, { t0, t1, path: s => V3 (e.g. rig('K', lerp(t0, t1, s)).wrR) })
//     hold_after_impact   story = t => FX.holdWarp(t, tHit, { hold: 1.0, slow: 0.02 })
//     speed_insert / reaction_insert   FX.split([character meshes], () => FX.speedBG(t) | FX.bokehBG(t)); FX.windLines(t, [x, y, w, h])
//     plank_flight   const pl = FX.plank(t, { t0, from: V3, vel: V3 }); after poseChar: FX.rigid(meshes, pivot, pl.pos, quaternion)
//     crowd_payoff   const cp = FX.crowdPayoff(t, { t0, heads: [V3 head positions], thrown: 6 });  cp.arms -> raise the crowd's arms, cp.push -> slow camera push
//   Sound cues for the mix: FX.cues('touch_count'|'sticker_fact'|'odometer'|..., opts) -> [[time, sfx], ...]
//   Every device is a pure function of t (render any frame in any order). Examples of every call: scenes/fx_devices.js.
// ============================================================================================================================
// Channel devices for web3d scenes (docs/SIGNATURES.md): 2D overlays drawn on the output canvas after the 3D render,
// plus a few helpers that need the renderer (split render for speed/reaction inserts, thermal pass, plank flight).
// A scene loads it with top-level await (no core change needed):
//   const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv });  await FX.ready;
// Every device is a pure function of time: device(t, opts) draws the frame at t and returns what the scene may sync to
// (ring progress, flood amount, shake offset, story-time warp). Times in opts are in the same clock as t (shot time).
// Sound cue times for the mix: FX.cues(name, opts) -> [[t, sfx], ...].

export function makeFX(E) {
  const { THREE, g, W, H, cam } = E;
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, u) => a + (b - a) * u;
  const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const outC = u => 1 - (1 - clamp(u, 0, 1)) ** 3, out5 = u => 1 - (1 - clamp(u, 0, 1)) ** 5;
  const backO = u => { u = clamp(u, 0, 1); const c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
  function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  const FPS = 30, F = 1 / FPS;

  // ------------------------------------------------------------ fonts (bundled, same on Mac and cloud)
  const FONT = { big: '"PB Display", "Inter Display", "Helvetica Neue", "Arial Black", sans-serif', ui: '"PB Inter", Inter, "Helvetica Neue", Arial, sans-serif',
    mono: '"PB Mono", "JetBrains Mono", Menlo, "Courier New", monospace' };
  const loadFont = async (name, file, weight) => { try { const b = await (await fetch('/lib/fonts/' + file)).arrayBuffer(); const f = new FontFace(name, b, { weight }); await f.load(); document.fonts.add(f); } catch (e) { console.log('font fallback', file); } };
  const ready = Promise.all([loadFont('PB Display', 'InterDisplay-Black.otf', '900'), loadFont('PB Inter', 'Inter-Bold.otf', '700'), loadFont('PB Mono', 'JetBrainsMono-Bold.ttf', '700')]);

  // ------------------------------------------------------------ palette (docs/STYLE.md, shots/BIBLE.md)
  const COL = {
    purple: { c: '#a57bff', hot: '#e6d8ff', deep: '#5b2fc4' },          // Kirito
    yellow: { c: '#ffc93a', hot: '#fff2b8', deep: '#b77a00' },          // Lilia
    orange: { c: '#ff7a24', hot: '#ffd7a8', deep: '#a83a00' },          // Bram, forge
    grey:   { c: '#a9b2bc', hot: '#eef2f6', deep: '#4c5560' },          // Vey
  };
  const INK = '#0c0712';
  const toXY = p => (p && p.isVector3) ? project(p) : p;
  function project(v) { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; }

  // ------------------------------------------------------------ small drawing helpers
  function star4(c, x, y, r, col) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.36 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fillStyle = col; c.fill(); }
  function star5(c, x, y, r, col) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fillStyle = col; c.fill(); }
  function bolt(c, x, y, s, col) { c.beginPath(); [[-0.05, -0.5], [0.22, -0.5], [0.05, -0.05], [0.25, -0.05], [-0.15, 0.55], [-0.02, 0.08], [-0.22, 0.08]].forEach(([a, b], i) => i ? c.lineTo(x + a * s, y + b * s) : c.moveTo(x + a * s, y + b * s)); c.closePath(); c.fillStyle = col; c.fill(); }
  const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tg = tmpC.getContext('2d');
  const snap = () => { tg.globalCompositeOperation = 'copy'; tg.filter = 'none'; tg.globalAlpha = 1; tg.drawImage(g.canvas, 0, 0); tg.globalCompositeOperation = 'source-over'; return tmpC; };
  function vignette(a, inner = 0.4, cx = W / 2, cy = H / 2, col = '8,4,16') { const gr = g.createRadialGradient(cx, cy, H * inner, cx, cy, H * 1.1); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(1, `rgba(${col},${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }

  // ============================================================ 1. TOUCH COUNT (the film's special device, shots/BIBLE.md)
  // opts: t0 (contact), at ([x,y] px or V3), r (px), color ('purple'|'yellow'|'orange'|'grey'),
  //   pace: 'slow' (early film, 3 clumsy ticks ~0.55 s apart) | 'mid' (~0.3 s) | 'snap' (one 0.5 s beat) | ticks: [t1, t2, t3] after t0,
  //   mode: 'fill' (default) | 'stall' (glove: the ring hits a wall) | 'empty' (one tick, waits, fades) | 'spin' (Vey: never stops),
  //   tint: colour of the grain burst on 3 (the material), fadeAt: when the ring leaves (default 0.7 s after 3), labels: true.
  // returns { fill 0..3, flood 0..1 (material spread after 3), dim 0..1 (world drop), shake [dx,dy] }
  const PACE = { slow: [0.5, 1.12, 1.74], mid: [0.25, 0.55, 0.85], snap: [0.12, 0.27, 0.42] };
  function tickTimes(o) { return o.ticks || PACE[o.pace || 'slow']; }
  function touchCount(t, o) {
    const C = COL[o.color || 'purple'], k = t - o.t0, tk = tickTimes(o), mode = o.mode || 'fill';
    const [x, y] = toXY(o.at), R = o.r || 120;
    const tEnd = mode === 'empty' ? (o.fadeAt ?? 1.6) : mode === 'stall' ? (o.fadeAt ?? 1.5) : (o.fadeAt ?? tk[2] + 0.7);
    if (k < -0.05 || k > tEnd + 0.45) return { fill: 0, flood: k > tEnd ? 1 : 0, dim: 0, shake: [0, 0] };
    const appear = outC((k + 0.05) / 0.18), leave = 1 - ss((k - tEnd) / 0.4);
    // fill of each third (0..1), with a 3-frame wipe per tick
    const wipe = i => outC((k - tk[i]) / (o.pace === 'snap' ? 0.06 : 0.1));
    let f = [wipe(0), wipe(1), wipe(2)];
    let stallJ = 0;
    if (mode === 'stall') { const p = clamp((k - 0.15) / 0.5, 0, 1) * 0.42; const hit = k > 0.65; stallJ = hit ? Math.sin(k * 70) * Math.exp(-(k - 0.65) * 6) * 0.035 : 0; f = [clamp(p + stallJ, 0, 1), 0, 0]; }
    if (mode === 'empty') f = [wipe(0), 0, 0];
    const fill = f[0] + f[1] + f[2];
    const done = mode === 'fill' || mode === 'spin' ? clamp((k - tk[2]) / 0.001, 0, 1) : 0;
    const dim = appear * leave * (mode === 'stall' ? 0.7 : 1);
    // world drop: the scene darkens and narrows around the ring (the sound drops to a hum)
    g.save(); const vg = g.createRadialGradient(x, y, R * 1.1, x, y, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(6,3,14,0)'); vg.addColorStop(1, `rgba(6,3,14,${0.62 * dim})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    g.save(); g.translate(x, y);
    // tick pulse: the ring kicks out on every tick
    let pulse = 0; for (let i = 0; i < 3; i++) { const d = k - tk[i]; if (d > 0 && d < 0.2 && (mode !== 'empty' || i === 0) && (mode !== 'stall')) pulse = Math.max(pulse, Math.exp(-d * 18) * (i === 2 ? 0.16 : 0.08)); }
    const sc = (0.86 + 0.14 * appear) * (1 + pulse); g.scale(sc, sc);
    const lw = Math.max(3, R * 0.045);
    // track: thin dark-glass ring with three notches
    g.globalAlpha = appear * leave;
    g.lineWidth = lw * 2.2; g.strokeStyle = 'rgba(8,4,16,0.55)'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
    g.lineWidth = Math.max(1.5, lw * 0.32); g.strokeStyle = 'rgba(255,255,255,0.38)'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
    const A0 = -Math.PI / 2, gap = 0.07;
    for (let i = 0; i < 3; i++) { const a = A0 + i * 2 * Math.PI / 3; g.beginPath(); g.moveTo(Math.cos(a) * (R - lw * 1.6), Math.sin(a) * (R - lw * 1.6)); g.lineTo(Math.cos(a) * (R + lw * 1.6), Math.sin(a) * (R + lw * 1.6)); g.lineWidth = Math.max(2, lw * 0.4); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.stroke(); }
    // lit thirds: glow pass + core pass
    const flash3 = done ? Math.exp(-(k - tk[2]) * 7) : 0;
    for (const pass of [0, 1]) for (let i = 0; i < 3; i++) {
      if (f[i] <= 0.001) continue; const a = A0 + i * 2 * Math.PI / 3 + gap, b = a + (2 * Math.PI / 3 - 2 * gap) * f[i];
      g.beginPath(); g.arc(0, 0, R, a, b);
      if (pass === 0) { g.lineWidth = lw * (2.6 + 3 * flash3); g.strokeStyle = C.c; g.globalAlpha = appear * leave * 0.28; g.shadowColor = C.c; g.shadowBlur = R * 0.35; }
      else { g.lineWidth = lw * (1 + 0.8 * flash3); g.strokeStyle = flash3 > 0.3 ? C.hot : C.c; g.globalAlpha = appear * leave; g.shadowBlur = R * 0.12; g.shadowColor = C.c; }
      g.lineCap = 'round'; g.stroke();
      if (pass === 1) { g.beginPath(); g.arc(0, 0, R, a, b); g.lineWidth = lw * 0.35; g.strokeStyle = C.hot; g.shadowBlur = 0; g.stroke(); }
    }
    g.shadowBlur = 0;
    // stall: the leading edge slams into a wall (a short hard bar + chips), the arc flickers and greys out
    if (mode === 'stall' && k > 0.62) {
      const a = A0 + gap + (2 * Math.PI / 3 - 2 * gap) * f[0], u = clamp((k - 0.62) / 0.08, 0, 1);
      g.save(); g.rotate(a); g.globalAlpha = appear * leave; g.fillStyle = '#efe6d8'; g.strokeStyle = INK; g.lineWidth = 3;
      g.beginPath(); g.rect(R - lw * 2.6, 2, lw * 5.2, lw * 1.1 * u); g.fill(); g.stroke();
      const rr = rng(7); for (let j = 0; j < 6; j++) { const d = (k - 0.65) * 300 * (0.6 + rr()), an = Math.PI / 2 + (rr() - 0.5) * 2.2; if (k > 0.65 && k < 1.0) { g.fillStyle = C.hot; g.globalAlpha = appear * leave * (1 - (k - 0.65) / 0.35); g.fillRect(R + Math.cos(an) * d * 0.4 - 2, Math.sin(an) * d * 0.4 + 6, 4, 4); } }
      g.restore();
    }
    // spin (Vey): after 3 the ring keeps winding, extra laps stack outward and darken
    if (mode === 'spin' && done) {
      const s = k - tk[2], laps = s * (1.5 + s * 1.2);
      for (let L = 0; L < Math.min(6, Math.ceil(laps)); L++) { const fr = clamp(laps - L, 0, 1), rr2 = R + lw * 2.4 * (L + 1);
        g.beginPath(); g.arc(0, 0, rr2, A0 + laps * 2 * Math.PI, A0 + laps * 2 * Math.PI - fr * 2 * Math.PI * 0.92, true); g.lineWidth = lw * (1 + L * 0.25); g.strokeStyle = L % 2 ? C.deep : C.c; g.globalAlpha = appear * leave * (0.9 - L * 0.08); g.lineCap = 'round'; g.stroke(); }
      const ha = A0 + laps * 2 * Math.PI; g.beginPath(); g.arc(Math.cos(ha) * R, Math.sin(ha) * R, lw * 1.4, 0, 7); g.fillStyle = C.hot; g.globalAlpha = appear * leave; g.fill();
    }
    // numbers "1 · 2 · 3": pop at the end of each third, outside the ring, then settle small
    if (o.labels !== false) {
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let i = 0; i < 3; i++) { const d = k - tk[i]; if (d < 0 || f[i] < 0.5 || (mode === 'stall') || (mode === 'empty' && i > 0)) continue;
        const a = A0 + (i + 1) * 2 * Math.PI / 3 - gap - 0.12, px = Math.cos(a) * (R + lw * 6.5), py = Math.sin(a) * (R + lw * 6.5);
        const s = 1 + 0.9 * Math.exp(-d * 16), fs = Math.max(22, R * 0.3) * s;
        g.font = `900 ${fs}px ${FONT.big}`; g.globalAlpha = appear * leave * (o.pace === 'snap' ? clamp(1 - (d - 0.25) / 0.2, 0, 1) : 1);
        g.lineWidth = fs * 0.16; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText(String(i + 1), px, py); g.fillStyle = i === 2 && done ? C.hot : '#ffffff'; g.fillText(String(i + 1), px, py); }
    }
    // on 3: shock ring + grain burst in the material's tint
    if (done && mode !== 'empty') { const s = k - tk[2];
      if (s < 0.45) { g.globalAlpha = (1 - s / 0.45) * leave; g.beginPath(); g.arc(0, 0, R * (1 + s * 3.2), 0, 7); g.lineWidth = lw * 1.4 * (1 - s / 0.45) + 1; g.strokeStyle = C.hot; g.stroke();
        const rr = rng(11), tint = o.tint || C.hot; for (let j = 0; j < 22; j++) { const an = rr() * 6.283, sp = R * (1.4 + rr() * 2.4), d = R * 0.95 + sp * outC(s / 0.45), len = R * (0.08 + rr() * 0.14) * (1 - s / 0.45);
          g.beginPath(); g.moveTo(Math.cos(an) * d, Math.sin(an) * d); g.lineTo(Math.cos(an) * (d + len), Math.sin(an) * (d + len)); g.lineWidth = 2 + rr() * 3; g.strokeStyle = j % 3 ? tint : '#ffffff'; g.stroke(); } }
    }
    g.restore();
    const flood = mode === 'fill' || mode === 'spin' ? (o.pace === 'snap' ? ss((k - tk[2]) / 0.35) : ss((k - tk[2]) / 0.9)) : 0;
    const sh = done && mode !== 'empty' ? Math.exp(-(k - tk[2]) * 14) * R * 0.04 : 0;
    return { fill, flood, dim, shake: [Math.sin(k * 97) * sh, Math.cos(k * 83) * sh] };
  }

  // ============================================================ 2. STICKER FACT (docs/FACT_DEVICE.md, variant A)
  // Kirito's pink star-print plaster slaps onto the frame at an angle: one big number + a caption (<= 6 words); peels off on exit.
  // opts: t0 (slap), t1 (peel start; >= t0 + 1.5), big, cap, src (small source caption bottom-left), at [x,y] centre, ang (rad), w (px)
  function plasterPath(c, w, h) { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h * 0.42); }
  function plasterFace(c, w, h, o, seed) {
    c.save(); plasterPath(c, w, h); c.fillStyle = '#ffb3c7'; c.fill(); c.clip();
    // fabric weave texture
    const r = rng(seed); c.globalAlpha = 0.08; c.fillStyle = '#7a2e4a'; for (let i = 0; i < 900; i++) c.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 2, 1); c.globalAlpha = 1;
    // central pad (lighter gauze) with quilted lines
    const pw = w * 0.62; c.fillStyle = '#ffe3ea'; c.beginPath(); c.roundRect(-pw / 2, -h * 0.4, pw, h * 0.8, h * 0.08); c.fill();
    c.strokeStyle = 'rgba(200,120,150,0.22)'; c.lineWidth = 1.5; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(-pw / 2, i * h * 0.065); c.lineTo(pw / 2, i * h * 0.065); c.stroke(); }
    c.strokeStyle = 'rgba(160,80,110,0.35)'; c.setLineDash([6, 6]); c.lineWidth = 2; c.beginPath(); c.roundRect(-pw / 2 + 8, -h * 0.4 + 8, pw - 16, h * 0.8 - 16, h * 0.05); c.stroke(); c.setLineDash([]);
    // star print on the wings (yellow 4-point stars, as on the cheek plaster)
    for (const s of [-1, 1]) for (const [u, v, rr] of [[0.39, -0.22, 0.16], [0.44, 0.2, 0.12], [0.355, 0.07, 0.07], [0.47, -0.02, 0.06]]) star4(c, s * u * w, v * h, rr * h, '#ffd84a');
    // perforation dots on the wings
    c.fillStyle = 'rgba(0,0,0,0.16)'; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(s * w * (0.36 + i * 0.045), (j - 1) * h * 0.18, h * 0.018, 0, 7); c.fill(); }
    // light from the top edge, shade at the bottom
    let gr = c.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, 'rgba(255,255,255,0.28)'); gr.addColorStop(0.35, 'rgba(255,255,255,0)'); gr.addColorStop(0.8, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,0,30,0.16)'); c.fillStyle = gr; c.fillRect(-w / 2, -h / 2, w, h);
    // text on the pad
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    let fs = h * 0.42; c.font = `900 ${fs}px ${FONT.big}`; const tw = c.measureText(o.big).width; if (tw > pw * 0.92) { fs *= pw * 0.92 / tw; c.font = `900 ${fs}px ${FONT.big}`; }
    c.fillStyle = '#2a0f45'; c.fillText(o.big, 0, h * 0.08);
    if (o.cap) { let cs = h * 0.13; c.font = `700 ${cs}px ${FONT.ui}`; const cw = c.measureText(o.cap.toUpperCase()).width; if (cw > pw * 0.9) { cs *= pw * 0.9 / cw; c.font = `700 ${cs}px ${FONT.ui}`; }
      c.fillStyle = '#6a2c7a'; c.fillText(o.cap.toUpperCase(), 0, h * 0.29); }
    c.restore();
    plasterPath(c, w, h); c.lineWidth = Math.max(3, h * 0.022); c.strokeStyle = INK; c.stroke();
  }
  function plasterBack(c, w, h) { c.save(); plasterPath(c, w, h); c.fillStyle = '#f7dbe3'; c.fill(); c.clip(); const gr = c.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(150,80,110,0.25)'); c.fillStyle = gr; c.fillRect(-w / 2, -h / 2, w, h);
    c.fillStyle = 'rgba(120,60,90,0.1)'; for (let i = -10; i < 10; i++) c.fillRect(i * w * 0.05, -h / 2, w * 0.02, h); c.restore(); plasterPath(c, w, h); c.lineWidth = Math.max(3, h * 0.022); c.strokeStyle = INK; c.stroke(); }
  function sticker(t, o) {
    const k = t - o.t0, t1 = (o.t1 ?? o.t0 + 1.8) - o.t0; if (k < -0.1 || k > t1 + 0.5) return { on: false };
    const w = o.w || 760, h = w * 0.4, [cx, cy] = o.at || [W * 0.62, H * 0.36], ang = o.ang ?? -0.14;
    // slap: flies in from above-right big and turned, lands in 4 frames with a squash, then a tiny settle
    const u = clamp(k / 0.13, 0, 1), land = k >= 0.13;
    let sc = land ? 1 + 0.06 * Math.exp(-(k - 0.13) * 30) * Math.cos((k - 0.13) * 60) : lerp(1.55, 1.0, u * u), rot = land ? ang : ang + 0.35 * (1 - u * u);
    const ox = land ? 0 : (1 - u * u) * 260, oy = land ? 0 : -(1 - u * u) * 200;
    const peel = clamp((k - t1) / 0.38, 0, 1), lift = clamp((k - t1 - 0.3) / 0.2, 0, 1);
    if (k < 0) return { on: false };
    g.save(); g.translate(cx + ox + lift * 300, cy + oy - lift * 220); g.rotate(rot + lift * 0.4); g.scale(sc, sc * (land ? 1 - 0.05 * Math.exp(-(k - 0.13) * 40) : 1)); g.globalAlpha = 1 - lift;
    // contact shadow (sticker is a few mm off the "glass" when landing, flat after)
    if (peel <= 0) { g.save(); g.translate(land ? 6 : 30 * (1 - u), land ? 9 : 40 * (1 - u)); plasterPath(g, w, h); g.fillStyle = `rgba(0,0,0,${(land ? 0.35 : 0.2) * (1 - peel)})`; g.filter = 'blur(6px)'; g.fill(); g.restore(); g.filter = 'none'; }
    if (peel <= 0) plasterFace(g, w, h, o, 5);
    else {
      // fold line moves from the right end to the left; the peeled part flips over as the pale backing
      const fx = lerp(w / 2 + 10, -w * 0.25, outC(peel)), nx = Math.cos(0.5), ny = Math.sin(0.5);
      const half = (side) => { g.beginPath(); const L = w * 3; const px = -ny, py = nx; // line direction
        g.moveTo(fx + px * L, py * L); g.lineTo(fx - px * L, -py * L); g.lineTo(fx - px * L + side * nx * L, -py * L + side * ny * L); g.lineTo(fx + px * L + side * nx * L, py * L + side * ny * L); g.closePath(); };
      g.save(); half(-1); g.clip(); plasterFace(g, w, h, o, 5); g.restore();
      // reflected flap
      g.save(); const d = fx * nx; const m = [1 - 2 * nx * nx, -2 * nx * ny, -2 * nx * ny, 1 - 2 * ny * ny, 2 * d * nx, 2 * d * ny];
      g.transform(...m); half(1); g.clip(); plasterBack(g, w, h); g.restore();
    }
    // slap dust: little impact ticks around the edges right after landing
    if (land && k < 0.35) { const a = 1 - (k - 0.13) / 0.22, rr = rng(3); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 4; g.lineCap = 'round';
      for (let j = 0; j < 10; j++) { const an = rr() * 6.283, ex = Math.cos(an) * (w * 0.55 + 30 * (1 - a)), ey = Math.sin(an) * (h * 0.7 + 30 * (1 - a)); g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex * 1.08, ey * 1.12); g.stroke(); } }
    g.restore();
    if (o.src) { const [sx, sy] = o.srcAt || [50, H - 46], a = clamp(k / 0.2, 0, 1) * (1 - clamp((k - t1) / 0.3, 0, 1)); g.save(); g.globalAlpha = a * 0.92; g.font = `700 26px ${FONT.ui}`; g.textAlign = 'left'; g.textBaseline = 'bottom';
      const st = /^source:/i.test(o.src) ? o.src : 'Source: ' + o.src;   // never 'Source: Source: …'
      g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillText(st, sx + 2, sy + 2); g.fillStyle = '#f4eefa'; g.fillText(st, sx, sy); g.restore(); }
    return { on: true, landed: land };
  }

  // ============================================================ 3. NUMBER ODOMETER (rolls up in Kirito's purple next to the thing it measures)
  // opts: t0, dur (roll time, default 1.1), value, from (0), sep (',' thousands), suffix ('°C', ' kg'), prefix, at [x,y] or V3 (left-middle of the counter),
  //   size (digit height px, default 110), anchor ([x,y]/V3: a thin leader line to the thing measured), hold (seconds after the roll), color
  function odoValue(t, o) { const k = t - o.t0, d = o.dur ?? 1.1, u = clamp(k / d, 0, 1); const e = 1 - (1 - u) ** 3.2; return lerp(o.from || 0, o.value, e); }
  function odometer(t, o) {
    const k = t - o.t0, d = o.dur ?? 1.1, hold = o.hold ?? 1.6; if (k < 0 || k > d + hold + 0.35) return;
    const C = COL[o.color || 'purple'], v = odoValue(t, o), S = o.size || 110, [x0, y0] = toXY(o.at);
    const nd = String(Math.round(Math.max(o.value, o.from || 0))).length, cw = S * 0.66, gap = S * 0.06;
    const appear = outC(k / 0.15), leave = 1 - ss((k - d - hold) / 0.35);
    g.save(); g.globalAlpha = appear * leave; g.translate(x0, y0); const s0 = 0.8 + 0.2 * appear; g.scale(s0, s0);
    // layout: prefix, digit drums (with separators), suffix
    const cells = []; for (let p = nd - 1; p >= 0; p--) { cells.push({ p }); if (o.sep !== '' && p > 0 && p % 3 === 0) cells.push({ sep: o.sep ?? ',', sp: p }); }
    let X = 0; g.font = `900 ${S * 0.8}px ${FONT.big}`; g.textBaseline = 'middle'; g.textAlign = 'center';
    const preW = o.prefix ? g.measureText(o.prefix).width + gap * 2 : 0;
    const width = preW + cells.reduce((a, c) => a + (c.sep ? S * 0.26 : cw + gap), 0) + (o.suffix ? (() => { g.font = `900 ${S * 0.62}px ${FONT.big}`; return g.measureText(o.suffix).width + gap * 3; })() : 0);
    // leader line to the measured thing
    if (o.anchor) { const [ax, ay] = toXY(o.anchor); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = appear * leave * 0.9; g.strokeStyle = C.c; g.lineWidth = 4; g.setLineDash([2, 10]); g.lineCap = 'round';
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(x0 - 14, y0); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(ax, ay, 9, 0, 7); g.fillStyle = C.hot; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }
    // backing plate: dark glass with a purple rim
    g.beginPath(); g.roundRect(-S * 0.18, -S * 0.66, width + S * 0.36, S * 1.32, S * 0.2); g.fillStyle = 'rgba(14,8,28,0.78)'; g.fill(); g.lineWidth = S * 0.045; g.strokeStyle = C.c; g.stroke();
    g.lineWidth = S * 0.02; g.strokeStyle = INK; g.beginPath(); g.roundRect(-S * 0.18 - S * 0.03, -S * 0.69, width + S * 0.42, S * 1.38, S * 0.22); g.stroke();
    if (o.prefix) { g.font = `900 ${S * 0.8}px ${FONT.big}`; g.fillStyle = C.c; g.fillText(o.prefix, preW / 2, 0); X = preW; }
    const speed = Math.abs(odoValue(t + F, o) - v) * FPS;
    for (const c of cells) {
      if (c.sep) { if (v >= 10 ** c.sp) { g.font = `900 ${S * 0.7}px ${FONT.big}`; g.fillStyle = C.c; g.fillText(c.sep, X + S * 0.13, S * 0.22); } X += S * 0.26; continue; }
      const q = v / 10 ** c.p; let pos;
      if (c.p === 0) pos = q % 10; else { const lower = (v % 10 ** c.p) / 10 ** c.p; pos = Math.floor(q) % 10 + clamp(lower * 10 - 9, 0, 1); }
      const lead = Math.floor(v / 10 ** c.p) === 0 && pos < 0.02 && c.p > 0; // leading zero: blank drum
      // drum window
      g.save(); g.beginPath(); g.roundRect(X, -S * 0.56, cw, S * 1.12, S * 0.1); g.fillStyle = '#1b1030'; g.fill(); g.clip();
      const dg = g.createLinearGradient(0, -S * 0.56, 0, S * 0.56); dg.addColorStop(0, 'rgba(0,0,0,0.75)'); dg.addColorStop(0.3, 'rgba(0,0,0,0)'); dg.addColorStop(0.7, 'rgba(0,0,0,0)'); dg.addColorStop(1, 'rgba(0,0,0,0.75)');
      if (!lead) { g.font = `900 ${S * 0.8}px ${FONT.big}`; const base = Math.floor(pos), fr = pos - base, blur = clamp(speed / 10 ** c.p / 14, 0, 1);
        for (let j = -1; j <= 1; j++) { const dgt = ((base + j) % 10 + 10) % 10, Y = (j - fr) * S * 1.02;   // the next digit rolls up from below
          if (blur > 0.15) for (let b = 1; b <= 3; b++) { g.globalAlpha = appear * leave * 0.18 * blur; g.fillStyle = C.c; g.fillText(String(dgt), X + cw / 2, Y + b * S * 0.09 * blur + S * 0.04); }
          g.globalAlpha = appear * leave; g.fillStyle = C.c; g.fillText(String(dgt), X + cw / 2, Y + S * 0.04); }
      }
      g.globalAlpha = appear * leave; g.fillStyle = dg; g.fillRect(X, -S * 0.56, cw, S * 1.12);
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(X, -S * 0.5, cw, S * 0.14); g.restore();
      g.lineWidth = S * 0.025; g.strokeStyle = 'rgba(165,123,255,0.5)'; g.beginPath(); g.roundRect(X, -S * 0.56, cw, S * 1.12, S * 0.1); g.stroke();
      X += cw + gap;
    }
    if (o.suffix) { g.font = `900 ${S * 0.62}px ${FONT.big}`; g.textAlign = 'left'; g.fillStyle = C.c; g.fillText(o.suffix, X + gap, S * 0.04); }
    // settle flash when the roll lands
    const sf = k > d ? Math.exp(-(k - d) * 8) : 0; if (sf > 0.02) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = sf * 0.5 * leave; g.fillStyle = C.c; g.beginPath(); g.roundRect(-S * 0.18, -S * 0.66, width + S * 0.36, S * 1.32, S * 0.2); g.fill(); }
    g.restore();
  }

  // ============================================================ 4. TITLE STAMP (cold-open freeze: "WHAT IF…" slams in like a rubber stamp)
  // opts: t0, text ('WHAT IF…'), sub (the title question, typed in under the stamp), at [x,y], ang
  const stampC = document.createElement('canvas'); stampC.width = 1400; stampC.height = 520; let stampKey = '';
  function buildStamp(text) {
    const c = stampC.getContext('2d'), w = stampC.width, h = stampC.height; c.clearRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; c.strokeStyle = '#ffffff';
    c.lineWidth = 22; c.beginPath(); c.roundRect(30, 40, w - 60, h - 80, 40); c.stroke(); c.lineWidth = 8; c.beginPath(); c.roundRect(62, 72, w - 124, h - 144, 26); c.stroke();
    let fs = 300; c.font = `900 ${fs}px ${FONT.big}`; const tw = c.measureText(text).width; if (tw > w - 220) { fs *= (w - 220) / tw; c.font = `900 ${fs}px ${FONT.big}`; }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + fs * 0.04);
    // rubber-stamp ink: knock out speckles and dry streaks
    c.globalCompositeOperation = 'destination-out'; const r = rng(17);
    for (let i = 0; i < 2600; i++) { const s = r() ** 3 * 9 + 1; c.globalAlpha = 0.5 + r() * 0.5; c.beginPath(); c.arc(r() * w, r() * h, s, 0, 7); c.fill(); }
    for (let i = 0; i < 26; i++) { c.globalAlpha = 0.25 + r() * 0.3; c.fillRect(r() * w, r() * h, 60 + r() * 260, 2 + r() * 4); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  function titleStamp(t, o) {
    const k = t - o.t0; if (k < 0) return { shake: [0, 0] };
    const text = o.text || 'WHAT IF…'; if (stampKey !== text) { buildStamp(text); stampKey = text; }
    const [cx, cy] = o.at || [W / 2, H * 0.42], ang = o.ang ?? -0.06, sw = o.w || 1180, sh = sw * stampC.height / stampC.width;
    const u = clamp(k / (3 * F), 0, 1), land = k >= 3 * F, sc = land ? 1 + 0.035 * Math.exp(-(k - 3 * F) * 25) : lerp(2.8, 1, u * u);
    // the freeze frame darkens a little and shakes on landing
    g.save(); g.globalAlpha = 0.38 * clamp(k / 0.1, 0, 1); g.fillStyle = '#0a0416'; g.fillRect(0, 0, W, H); g.restore();
    if (land && k < 3 * F + 2 * F) { g.save(); g.globalAlpha = 0.55 * (1 - (k - 3 * F) / (2 * F)); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.restore(); }
    g.save(); g.translate(cx, cy); g.rotate(ang); g.scale(sc, sc);
    // ink: purple, with an ink bleed glow and a dark offset so it reads on any freeze frame
    g.globalAlpha = land ? 1 : 0.6 + 0.4 * u;
    g.save(); g.filter = 'blur(10px)'; g.globalAlpha *= 0.6; g.drawImage(tintStamp('#05020c'), -sw / 2 + 10, -sh / 2 + 14, sw, sh); g.restore();
    g.drawImage(tintStamp(COL.purple.c), -sw / 2, -sh / 2, sw, sh);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.2; g.drawImage(tintStamp('#ffffff'), -sw / 2, -sh / 2, sw, sh); g.globalCompositeOperation = 'source-over';
    // ink splats thrown out on impact
    if (land) { const rr = rng(23), a = clamp(1 - (k - 3 * F) / 0.25, 0, 1) * 0.0 + 1; for (let j = 0; j < 18; j++) { const an = rr() * 6.283, d = sw * (0.5 + rr() * 0.12), x = Math.cos(an) * d, y = Math.sin(an) * d * 0.42, s = 3 + rr() * 9;
      g.globalAlpha = a * 0.9; g.fillStyle = COL.purple.c; g.beginPath(); g.ellipse(x, y, s, s * (0.6 + rr() * 0.5), an, 0, 7); g.fill(); } }
    g.restore();
    // the title question types in under the stamp
    if (o.sub && k > 0.35) { const n = Math.floor((k - 0.35) / 0.03), s = o.sub.slice(0, n); g.save(); g.font = `700 52px ${FONT.ui}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = 10; g.strokeStyle = 'rgba(8,4,16,0.85)'; g.lineJoin = 'round'; g.strokeText(s, cx, cy + sh * 0.62); g.fillStyle = '#ffffff'; g.fillText(s, cx, cy + sh * 0.62); g.restore(); }
    const shk = land ? Math.exp(-(k - 3 * F) * 16) * 14 : 0; return { shake: [Math.sin(k * 91) * shk, Math.cos(k * 77) * shk], landed: land };
  }
  const tintCache = {};
  function tintStamp(col) { const key = stampKey + col; if (tintCache[key]) return tintCache[key]; const c = document.createElement('canvas'); c.width = stampC.width; c.height = stampC.height; const x = c.getContext('2d');
    x.drawImage(stampC, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return (tintCache[key] = c); }

  // ============================================================ 5. VHS REWIND + time card
  // rewind(t, {t0, dur}) runs ON TOP of a frame the scene rendered at reversed story time (the scene feeds the frames backwards).
  // timeCard(t, {t0, text: 'ELEVEN YEARS EARLIER', dur})
  function rewind(t, o) {
    const k = t - o.t0, d = o.dur ?? 1.0; if (k < 0 || k > d) return;
    const e = Math.sin(Math.PI * clamp(k / d, 0, 1)) ** 0.5, src = snap(), r = rng(Math.floor(t * FPS) + 1);
    g.save();
    // chroma split + tracking jitter: redraw the frame in horizontal strips with offsets
    const bands = 54; for (let i = 0; i < bands; i++) { const y = i * H / bands, hh = H / bands + 1, off = (r() - 0.5) * 14 * e + Math.sin(i * 0.7 + t * 40) * 6 * e; g.drawImage(src, 0, y, W, hh, off, y, W, hh); }
    g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.35 * e; g.filter = 'sepia(1) saturate(6) hue-rotate(-50deg)'; g.drawImage(src, 10 * e, 0); g.filter = 'sepia(1) saturate(6) hue-rotate(160deg)'; g.drawImage(src, -10 * e, 0); g.filter = 'none';
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    // rolling tracking band (noise) and a torn strip at the bottom
    const by = ((t * 1.7) % 1.3 - 0.15) * H; for (let y = by; y < by + 70; y += 3) { g.globalAlpha = 0.5 * e * (1 - Math.abs(y - by - 35) / 35); for (let x = 0; x < W; x += 24 + r() * 40) { g.fillStyle = r() > 0.5 ? '#ffffff' : '#0b0b10'; g.fillRect(x, y, 10 + r() * 60, 2); } }
    g.globalAlpha = e; const ty = H - 60; g.drawImage(src, 0, ty, W, 60, 40 + r() * 40, ty, W, 60); for (let y = ty; y < H; y += 2) { g.fillStyle = `rgba(255,255,255,${0.15 * r()})`; g.fillRect(0, y, W, 1); }
    // scan lines + soft flicker
    g.globalAlpha = 0.22 * e; g.fillStyle = '#000000'; for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2);
    g.globalAlpha = 0.06 * e * r(); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    // OSD: blinking "◀◀ REW" and a counter running back
    g.globalAlpha = Math.min(1, e * 2); g.font = `700 64px ${FONT.mono}`; g.textAlign = 'left'; g.textBaseline = 'top';
    const osd = (s, x, y) => { g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillText(s, x + 4, y + 4); g.fillStyle = '#f2f2f2'; g.fillText(s, x, y); };
    if (Math.floor(t * 3) % 2 === 0 || k < 0.1) osd('◀◀ REW', 90, 70);
    const sec = Math.max(0, (o.from ?? 5000) - k * (o.speed ?? 4200)),   /* o.from / o.speed (s, s per s): a believable counter for short rewinds */ hh2 = Math.floor(sec / 3600), mm = Math.floor(sec / 60) % 60, s2 = Math.floor(sec) % 60;
    osd(`${hh2}:${String(mm).padStart(2, '0')}:${String(s2).padStart(2, '0')}`, W - 420, 70);
    g.restore();
  }
  function timeCard(t, o) {
    const k = t - o.t0, d = o.dur ?? 1.6; if (k < 0 || k > d + 0.3) return;
    const text = o.text || 'ELEVEN YEARS EARLIER', a = outC(k / 0.2) * (1 - ss((k - d) / 0.3));
    g.save(); g.font = `900 96px ${FONT.big}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(text).width;
    const cx = o.at ? o.at[0] : W / 2, cy = o.at ? o.at[1] : H * 0.82, bw = (tw + 120) * outC(k / 0.25);
    g.globalAlpha = a; g.save(); g.translate(cx, cy); g.rotate(-0.02);
    g.fillStyle = 'rgba(8,4,16,0.7)'; g.fillRect(-bw / 2 + 10, -66 + 10, bw, 132);
    g.fillStyle = COL.purple.deep; g.fillRect(-bw / 2, -66, bw, 132); g.fillStyle = COL.purple.c; g.fillRect(-bw / 2, -66, bw, 12); g.fillRect(-bw / 2, 54, bw, 12);
    g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(-bw / 2, -66, bw, 132);
    g.beginPath(); g.rect(-bw / 2, -66, bw, 132); g.clip();
    const n = Math.floor(clamp((k - 0.12) / 0.025, 0, text.length)); const shown = text.slice(0, n);
    g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.fillText(shown, -tw / 2, 4); g.restore();
    // VHS "PLAY" corner tag for the first second
    if (o.play !== false && k < 1.0) { g.globalAlpha = a * (Math.floor(k * 4) % 2 ? 1 : 0.6); g.font = `700 64px ${FONT.mono}`; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillText('PLAY ▶', 94, 74); g.fillStyle = '#f2f2f2'; g.fillText('PLAY ▶', 90, 70); }
    g.restore();
  }

  // ============================================================ 6. END CARD (fixed channel card after the turn to camera)
  // opts: t0, next ('What If …' title of the next film), thumb (optional canvas/image for the next-film slot)
  function endCard(t, o) {
    const k = t - o.t0; if (k < 0) return; const a = outC(k / 0.35);
    // dark purple ground with drifting star print
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1a0c38'); gr.addColorStop(1, '#2d1460'); g.save(); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const r = rng(41); for (let i = 0; i < 70; i++) { const x = (r() * W + k * 18 * (0.5 + r())) % W, y = (r() * H - k * 10 * r() + H) % H, s = 8 + r() * 22; g.globalAlpha = a * (0.06 + r() * 0.1); star4(g, x, y, s, '#ffd84a'); }
    g.globalAlpha = a; vignette(0.6, 0.35, W / 2, H / 2, '4,2,10');
    // channel name with the lightning bolt
    const ny = lerp(-120, 140, backO(k / 0.5)); g.font = `900 132px ${FONT.big}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 18; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText('POSSIBLO', W / 2 + 40, ny); g.fillStyle = '#ffffff'; g.fillText('POSSIBLO', W / 2 + 40, ny);
    const bw = g.measureText('POSSIBLO').width; g.save(); g.translate(W / 2 + 40 - bw / 2 - 90, ny); g.beginPath(); g.arc(0, 0, 66, 0, 7); g.fillStyle = '#1d1628'; g.fill(); g.lineWidth = 8; g.strokeStyle = COL.purple.c; g.stroke(); bolt(g, 0, 0, 90, '#ffffff'); g.restore();
    // "WHAT IF…" small stamp under the name
    if (stampKey !== 'WHAT IF…') { buildStamp('WHAT IF…'); stampKey = 'WHAT IF…'; }
    const su = clamp((k - 0.35) / (3 * F), 0, 1), ssc = lerp(2.2, 1, su * su); if (k > 0.35) { g.save(); g.translate(W / 2, 318); g.rotate(-0.05); g.scale(ssc, ssc); g.drawImage(tintStamp(COL.purple.c), -260, -96, 520, 193); g.restore(); }
    // two video slots + subscribe circle (YouTube places its clickable elements over these; no platform logos drawn)
    const slot = (x, y, w, h, label, title, img, delay) => { const u = backO((k - delay) / 0.45); if (u <= 0) return; g.save(); g.translate(x + w / 2, y + h / 2); g.scale(u, u);
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, 26); g.fill();
      g.fillStyle = '#0e0820'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 26); g.fill(); if (img) { g.save(); g.clip(); g.drawImage(img, -w / 2, -h / 2, w, h); g.restore(); }
      else { const r2 = rng(9); for (let i = 0; i < 9; i++) star4(g, -w / 2 + r2() * w, -h / 2 + r2() * h, 10 + r2() * 26, 'rgba(165,123,255,0.25)'); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.moveTo(-26, -34); g.lineTo(40, 0); g.lineTo(-26, 34); g.closePath(); g.fill(); }
      g.lineWidth = 8; g.strokeStyle = COL.purple.c; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 26); g.stroke();
      g.font = `900 40px ${FONT.big}`; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = '#ffd84a'; g.fillText(label, -w / 2 + 6, h / 2 + 22);
      if (title) { g.font = `700 34px ${FONT.ui}`; g.fillStyle = '#ffffff'; wrap(title, -w / 2 + 6, h / 2 + 74, w - 12, 42); } g.restore(); };
    slot(150, 452, 720, 405, 'NEXT FILM', o.next || '', o.thumb, 0.45);
    slot(1050, 452, 720, 405, 'WATCH THIS ONE', o.other || '', o.thumb2, 0.6);
    g.restore();
  }
  function wrap(s, x, y, w, lh) { const words = s.split(' '); let line = ''; for (const wd of words) { const tl = line ? line + ' ' + wd : wd; if (g.measureText(tl).width > w && line) { g.fillText(line, x, y); line = wd; y += lh; } else line = tl; } if (line) g.fillText(line, x, y); }

  // ============================================================ 7. BLUEPRINT (white lines on blue grid paper; at most twice per film)
  // bp = FX.blueprint(t, {t0, title}) draws the paper and returns a pen: bp.line(pts, u, o), bp.arrow, bp.dim, bp.label, bp.circle (u = draw-on 0..1)
  const paperC = document.createElement('canvas'); paperC.width = W; paperC.height = H; let paperOK = false;
  function buildPaper() { const c = paperC.getContext('2d'); const gr = c.createRadialGradient(W * 0.45, H * 0.4, 100, W / 2, H / 2, W * 0.75); gr.addColorStop(0, '#2a62b8'); gr.addColorStop(1, '#153a7a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    const r = rng(5); for (let i = 0; i < 26000; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,10,40,0.05)'; c.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); }
    for (let x = 0; x <= W; x += 24) { c.fillStyle = x % 120 === 0 ? 'rgba(220,235,255,0.22)' : 'rgba(220,235,255,0.09)'; c.fillRect(x, 0, x % 120 === 0 ? 2 : 1, H); }
    for (let y = 0; y <= H; y += 24) { c.fillStyle = y % 120 === 0 ? 'rgba(220,235,255,0.22)' : 'rgba(220,235,255,0.09)'; c.fillRect(0, y, W, y % 120 === 0 ? 2 : 1); }
    // paper folds and a coffee-ring stain for wear
    c.fillStyle = 'rgba(255,255,255,0.04)'; c.fillRect(W / 2 - 2, 0, 4, H); c.fillRect(0, H / 2 - 2, W, 4);
    
    const vg = c.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, W * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,8,30,0.45)'); c.fillStyle = vg; c.fillRect(0, 0, W, H); paperOK = true; }
  function blueprint(t, o) {
    if (!paperOK) buildPaper(); const k = t - o.t0; const a = clamp(k / 0.12, 0, 1);
    g.save(); g.globalAlpha = a; g.drawImage(paperC, 0, 0);
    // title block bottom-right
    g.translate(W - 560, H - 170); g.strokeStyle = 'rgba(235,245,255,0.85)'; g.lineWidth = 3; g.strokeRect(0, 0, 500, 120); g.beginPath(); g.moveTo(0, 50); g.lineTo(500, 50); g.moveTo(330, 50); g.lineTo(330, 120); g.stroke();
    g.fillStyle = 'rgba(235,245,255,0.9)'; g.font = `700 30px ${FONT.mono}`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(o.title || 'POSSIBLO', 16, 26);
    g.font = `700 22px ${FONT.mono}`; g.fillText(o.sub || 'DWG. 01', 16, 86); g.fillText('SHEET 1/1', 346, 86); g.restore();
    const ink = 'rgba(240,248,255,0.95)';
    const pen = {
      line(pts, u = 1, s = {}) { if (u <= 0) return; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
        let left = tot * clamp(u, 0, 1); g.save(); g.globalAlpha = a * (s.alpha ?? 1); g.strokeStyle = s.color || ink; g.lineWidth = s.w || 4; g.lineCap = 'round'; g.lineJoin = 'round'; if (s.dash) g.setLineDash(s.dash);
        if (s.glow) { g.shadowColor = s.glow; g.shadowBlur = 18; }
        g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / L[i - 1]); g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); left -= L[i - 1]; } g.stroke(); g.restore(); },
      rect(x, y, w, h, u = 1, s) { pen.line([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], u, s); },
      circle(x, y, r, u = 1, s = {}) { if (u <= 0) return; g.save(); g.globalAlpha = a * (s.alpha ?? 1); g.strokeStyle = s.color || ink; g.lineWidth = s.w || 4; if (s.dash) g.setLineDash(s.dash); if (s.glow) { g.shadowColor = s.glow; g.shadowBlur = 18; } g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * clamp(u, 0, 1)); g.stroke(); g.restore(); },
      arrow(x0, y0, x1, y1, u = 1, s = {}) { if (u <= 0) return; const x = lerp(x0, x1, u), y = lerp(y0, y1, u); pen.line([[x0, y0], [x, y]], 1, s); const an = Math.atan2(y1 - y0, x1 - x0), hl = s.head || 22;
        pen.line([[x - Math.cos(an - 0.45) * hl, y - Math.sin(an - 0.45) * hl], [x, y], [x - Math.cos(an + 0.45) * hl, y - Math.sin(an + 0.45) * hl]], 1, s); },
      dim(x0, y0, x1, y1, text, u = 1, s = {}) { pen.line([[x0, y0], [x1, y1]], u, Object.assign({ w: 2 }, s)); if (u >= 1) { const an = Math.atan2(y1 - y0, x1 - x0); for (const [x, y, d] of [[x0, y0, 1], [x1, y1, -1]]) pen.line([[x + Math.cos(an) * 16 * d - Math.sin(an) * 7, y + Math.sin(an) * 16 * d + Math.cos(an) * 7], [x, y], [x + Math.cos(an) * 16 * d + Math.sin(an) * 7, y + Math.sin(an) * 16 * d - Math.cos(an) * 7]], 1, { w: 2 }); pen.label(text, (x0 + x1) / 2, (y0 + y1) / 2 - 22, 1, { size: 28 }); } },
      label(text, x, y, u = 1, s = {}) { if (u <= 0) return; const n = Math.ceil(text.length * clamp(u, 0, 1)); g.save(); g.globalAlpha = a * (s.alpha ?? 1); g.font = `700 ${s.size || 34}px ${FONT.mono}`; g.textAlign = s.align || 'center'; g.textBaseline = 'middle';
        if (s.glow) { g.shadowColor = s.glow; g.shadowBlur = 16; } g.fillStyle = s.color || ink; g.fillText(text.slice(0, n), x, y); g.restore(); },
      hatch(x, y, w, h, u = 1, s = {}) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = -h; i < w; i += s.step || 18) pen.line([[x + i, y + h], [x + i + h, y]], u, Object.assign({ w: 2, alpha: 0.6 }, s)); g.restore(); },
    };
    return pen;
  }

  // ============================================================ 8. THERMAL (once per film): heat pass -> ironbow palette + camera HUD
  // FX.thermal(heatOf, {spot: [x,y], label, max}) renders the scene again with every mesh as flat grey = heat (0 cold .. 1 white-hot)
  // and maps it to the thermal palette on the output canvas. heatOf(mesh) -> 0..1 or null (keep cold 0.12). Ink hulls become cold dark.
  const heatMats = new Map(), heatC = document.createElement('canvas'); heatC.width = W / 2; heatC.height = H / 2; const hg = heatC.getContext('2d', { willReadFrequently: true });
  const LUT = (() => { const stops = [[0, [8, 6, 40]], [0.18, [40, 10, 120]], [0.35, [130, 20, 150]], [0.5, [210, 50, 90]], [0.65, [245, 110, 20]], [0.8, [255, 190, 30]], [0.92, [255, 240, 140]], [1, [255, 255, 255]]];
    const L = new Uint8ClampedArray(256 * 3); for (let i = 0; i < 256; i++) { const u = i / 255; let j = 0; while (j < stops.length - 2 && u > stops[j + 1][0]) j++; const [u0, c0] = stops[j], [u1, c1] = stops[j + 1], f = clamp((u - u0) / (u1 - u0), 0, 1); for (let c = 0; c < 3; c++) L[i * 3 + c] = lerp(c0[c], c1[c], f); } return L; })();
  function heatMat(v) { const q = Math.round(clamp(v, 0, 1) * 64); if (!heatMats.has(q)) heatMats.set(q, new THREE.MeshBasicMaterial({ color: new THREE.Color(q / 64, q / 64, q / 64) })); return heatMats.get(q); }
  function thermal(heatOf, o = {}) {
    const { gl, scene } = E; const saved = [], bg = scene.background, fog = scene.fog;
    scene.traverse(m => { if (!m.isMesh || !m.visible) return; saved.push([m, m.material]); const hull = m.material && m.material.isShaderMaterial && m.material.side === THREE.BackSide;
      const h = hull ? 0.05 : heatOf(m); m.material = Array.isArray(m.material) ? m.material.map(() => heatMat(h ?? 0.12)) : heatMat(h ?? 0.12); });
    scene.background = new THREE.Color(0.06, 0.06, 0.06); scene.fog = null; const tm = gl.toneMapping; gl.toneMapping = THREE.NoToneMapping; const ocs = gl.outputColorSpace; gl.outputColorSpace = THREE.LinearSRGBColorSpace;
    gl.render(scene, cam); hg.filter = 'blur(2px)'; hg.drawImage(gl.domElement, 0, 0, W / 2, H / 2); hg.filter = 'none';
    gl.outputColorSpace = ocs; gl.toneMapping = tm; scene.background = bg; scene.fog = fog; for (const [m, mat] of saved) m.material = mat;
    const id = hg.getImageData(0, 0, W / 2, H / 2), d = id.data, r = rng(Math.floor((o.seed || 1) * 997));
    for (let i = 0; i < d.length; i += 4) { const v = clamp(Math.round(d[i] + (r() - 0.5) * 6), 0, 255); d[i] = LUT[v * 3]; d[i + 1] = LUT[v * 3 + 1]; d[i + 2] = LUT[v * 3 + 2]; }
    hg.putImageData(id, 0, 0); g.save(); g.imageSmoothingEnabled = true; g.drawImage(heatC, 0, 0, W, H);
    // camera HUD: scan lines, corner brackets, crosshair, palette scale, readout
    g.globalAlpha = 0.12; g.fillStyle = '#000'; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1); g.globalAlpha = 1;
    g.strokeStyle = '#f4f4f4'; g.lineWidth = 5; for (const [x, y, sx, sy] of [[60, 60, 1, 1], [W - 60, 60, -1, 1], [60, H - 60, 1, -1], [W - 60, H - 60, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * 70); g.lineTo(x, y); g.lineTo(x + sx * 70, y); g.stroke(); }
    const sx = 1800, sy0 = 250, sh = 580; for (let i = 0; i < sh; i++) { const v = Math.round(255 * (1 - i / sh)); g.fillStyle = `rgb(${LUT[v * 3]},${LUT[v * 3 + 1]},${LUT[v * 3 + 2]})`; g.fillRect(sx, sy0 + i, 36, 1); }
    g.strokeStyle = '#f4f4f4'; g.lineWidth = 3; g.strokeRect(sx, sy0, 36, sh); g.font = `700 28px ${FONT.mono}`; g.fillStyle = '#f4f4f4'; g.textAlign = 'right'; g.textBaseline = 'middle';
    g.fillText((o.max ?? 1200) + '°', sx - 12, sy0); g.fillText((o.min ?? 0) + '°', sx - 12, sy0 + sh);
    g.textAlign = 'left'; g.textBaseline = 'top'; g.font = `700 34px ${FONT.mono}`; g.fillText('● IR' + (o.mode ? '  ' + o.mode : ''), 100, 90);   // no jargon label unless asked
    if (o.spot) { const [x, y] = toXY(o.spot); g.lineWidth = 4; g.beginPath(); g.moveTo(x - 46, y); g.lineTo(x - 14, y); g.moveTo(x + 14, y); g.lineTo(x + 46, y); g.moveTo(x, y - 46); g.lineTo(x, y - 14); g.moveTo(x, y + 14); g.lineTo(x, y + 46); g.stroke(); }
    g.restore();
  }

  // ============================================================ 9. ACTION EDITING SET (docs/MOTION_RULES.md §4)
  // impactFrame(t, {t0, at, color}): frame 0 inverted + radial lines, frame 1 white 60 %, then shock ring, spikes, sparks; returns shake [dx,dy] (0.3 s)
  function impactFrame(t, o) {
    const k = t - o.t0; if (k < 0 || k > 0.7) return { shake: [0, 0] }; const [x, y] = toXY(o.at || [W / 2, H / 2]), fr = Math.floor(k * FPS + 1e-6);
    g.save();
    if (fr === 0) { const src = snap(); g.filter = 'invert(1) grayscale(1) contrast(1.6)'; g.drawImage(src, 0, 0); g.filter = 'none'; radial(x, y, '#000000', 64, 0.9, 1); }
    else if (fr === 1) { g.globalAlpha = 0.6; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; radial(x, y, '#ffffff', 40, 0.5, 2); }
    const s = k - 2 * F; if (s > 0) {
      const u = s / 0.4; if (u < 1) { g.globalAlpha = 1 - u; g.lineWidth = 18 * (1 - u) + 2; g.strokeStyle = o.color || '#ffffff'; g.beginPath(); g.ellipse(x, y, 60 + 520 * outC(u), (60 + 520 * outC(u)) * (o.flat ?? 0.45), 0, 0, 7); g.stroke();
        const rr = rng(19); g.fillStyle = '#ffffff'; for (let j = 0; j < 12; j++) { const an = rr() * 6.283, d0 = 80 + 260 * outC(u), L = (120 + rr() * 160) * (1 - u); g.beginPath(); g.moveTo(x + Math.cos(an) * d0, y + Math.sin(an) * d0 * 0.7);
          g.lineTo(x + Math.cos(an + 0.05) * (d0 + L), y + Math.sin(an + 0.05) * (d0 + L) * 0.7); g.lineTo(x + Math.cos(an - 0.05) * (d0 + L), y + Math.sin(an - 0.05) * (d0 + L) * 0.7); g.closePath(); g.fill(); } }
      sparks(x, y, s, o.sparkColor || '#ffe6a8', 31, 40);
    }
    g.restore();
    const sh = k < 0.3 ? (1 - k / 0.3) * (o.shake ?? 22) : 0; return { shake: [Math.sin(k * 120) * sh, Math.cos(k * 97) * sh * 0.7] };
  }
  function radial(x, y, col, n, alpha, seed) { const r = rng(seed); g.save(); g.globalAlpha = alpha; g.fillStyle = col; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + r() * 0.08, w2 = 0.012 + r() * 0.02, d0 = 120 + r() * 220, d1 = 2400;
      g.beginPath(); g.moveTo(x + Math.cos(an) * d0, y + Math.sin(an) * d0); g.lineTo(x + Math.cos(an + w2) * d1, y + Math.sin(an + w2) * d1); g.lineTo(x + Math.cos(an - w2) * d1, y + Math.sin(an - w2) * d1); g.closePath(); g.fill(); } g.restore(); }
  function sparks(x, y, s, col, seed, n) { const r = rng(seed); g.save(); g.lineCap = 'round'; for (let j = 0; j < n; j++) { const an = -Math.PI * r(), sp = 600 + r() * 1200, life = 0.25 + r() * 0.45; if (s > life) continue;
      const px = x + Math.cos(an) * sp * s, py = y + Math.sin(an) * sp * s + 1400 * s * s, vx = Math.cos(an) * sp, vy = Math.sin(an) * sp + 2800 * s;
      g.globalAlpha = 1 - s / life; g.strokeStyle = j % 4 ? col : '#ffffff'; g.lineWidth = 3 + r() * 3; g.beginPath(); g.moveTo(px, py); g.lineTo(px - vx * 0.022, py - vy * 0.022); g.stroke(); } g.restore(); }
  // swoosh(t, {t0 strike start, t1 strike end, path: s -> [x,y] (s = 0..1 along the strike), life 0.45, w px, color})
  function swoosh(t, o) {
    const life = o.life ?? 0.45, k = t - o.t1; if (t < o.t0 || k > life) return; const grow = clamp((t - o.t0) / Math.max(1e-3, o.t1 - o.t0), 0, 1), fade = k > 0 ? 1 - k / life : 1;
    const N = 40, pts = []; for (let i = 0; i <= N; i++) pts.push(toXY(o.path(i / N * grow)));
    const tail = k > 0 ? clamp(k / life, 0, 1) : 0; // the arc eats itself from the start as it fades
    g.save(); g.globalAlpha = fade; g.fillStyle = o.color || '#ffffff'; g.beginPath();
    const Wd = o.w || 70, i0 = Math.floor(tail * N * 0.8);
    const side = []; for (let i = i0; i <= N; i++) { const p = pts[i], q = pts[Math.min(N, i + 1)], pp = pts[Math.max(0, i - 1)], dx = q[0] - pp[0], dy = q[1] - pp[1], L = Math.hypot(dx, dy) || 1, w = Wd * ((i - i0) / (N - i0 + 1e-6)) ** 1.3; side.push([p[0] - dy / L * w, p[1] + dx / L * w]); }
    g.moveTo(...pts[i0]); for (const p of side) g.lineTo(...p); for (let i = N; i >= i0; i--) g.lineTo(...pts[i]); g.closePath(); g.fill();
    g.globalAlpha = fade * 0.5; g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore();
  }
  // holdWarp(t, tHit, {hold 1.0, slow 0.03, ease 0.15}) -> story time: freezes near-still in the contact pose, then snaps back
  function holdWarp(t, tHit, o = {}) { const hold = o.hold ?? 1.0, slow = o.slow ?? 0.03; if (t <= tHit) return t; if (t <= tHit + hold) return tHit + (t - tHit) * slow; return tHit + hold * slow + (t - tHit - hold); }
  // split render: background layer and foreground objects separately (speed insert, reaction insert, plank flight).
  // FX.split(fgObjects, bgDraw, fgDraw): renders scene without fg -> output canvas through bgDraw(ctx, canvas), then only fg -> drawn sharp on top.
  let gl2 = null;
  function split(fg, bgPost) {
    const { gl, scene } = E; if (!gl2) { gl2 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); gl2.setSize(W, H, false); gl2.setPixelRatio(1); gl2.outputColorSpace = gl.outputColorSpace; gl2.shadowMap.enabled = true; gl2.shadowMap.type = gl.shadowMap.type; }
    const fgSet = new Set(); for (const o of fg) o.traverse(m => fgSet.add(m));
    const vis = []; scene.traverse(m => { if (m.isMesh || m.isSprite || m.isPoints || m.isLine) vis.push([m, m.visible]); });
    for (const [m] of vis) if (fgSet.has(m)) m.visible = false;
    gl.render(scene, cam); g.save(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); g.restore();
    if (bgPost) bgPost();
    for (const [m, v] of vis) m.visible = fgSet.has(m) ? v : false;
    const bg = scene.background; scene.background = null; gl2.setClearColor(0x000000, 0); gl2.render(scene, cam); scene.background = bg;
    for (const [m, v] of vis) m.visible = v;
    g.drawImage(gl2.domElement, 0, 0); return gl2.domElement;
  }
  // background treatments for split(): speed streaks (speed insert / plank flight) and bokeh (reaction insert)
  function speedBG(t, o = {}) { const src = snap(); g.save(); g.filter = `blur(${o.blur ?? 14}px) brightness(${o.dark ?? 0.55}) saturate(0.8)`; g.drawImage(src, -40, -20, W + 80, H + 40); g.filter = 'none';
    const r = rng(Math.floor(t * FPS) + 3), dir = o.dir ?? 0; g.translate(W / 2, H / 2); g.rotate(dir); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < (o.n ?? 70); i++) { const y = (r() - 0.5) * H * 1.3, x = (r() - 0.5) * W * 1.4, L = 200 + r() * 700, th = 1 + r() * 4; const gr = g.createLinearGradient(x - L / 2, 0, x + L / 2, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${0.15 + r() * 0.35})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x - L / 2, y, L, th); } g.restore(); }
  function bokehBG(t, o = {}) { const src = snap(); g.save(); g.filter = `blur(${o.blur ?? 22}px) brightness(${o.dark ?? 0.75})`; g.drawImage(src, -60, -40, W + 120, H + 80); g.filter = 'none';
    // discs from the brightest spots of a small copy
    const sm = document.createElement('canvas'); sm.width = 96; sm.height = 54; const sc = sm.getContext('2d', { willReadFrequently: true }); sc.drawImage(src, 0, 0, 96, 54); const d = sc.getImageData(0, 0, 96, 54).data, pts = [];
    for (let i = 0; i < 96 * 54; i++) { const l = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11; if (l > (o.thr ?? 150)) pts.push([i % 96, Math.floor(i / 96), d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]); }
    const r = rng(8); g.globalCompositeOperation = 'lighter'; if (pts.length < 20) for (let j = 0; j < 24; j++) pts.push([r() * 96, r() * 54, ...(r() > 0.5 ? [200, 150, 255] : [255, 170, 110])]); for (let j = 0; j < Math.min(40, pts.length); j++) { const p = pts[Math.floor(r() * pts.length)], rad = 26 + r() * 50; g.globalAlpha = 0.16 + r() * 0.12; g.fillStyle = `rgb(${p[2]},${p[3]},${p[4]})`; g.beginPath(); g.arc(p[0] * 20, p[1] * 20, rad, 0, 7); g.fill();
      g.globalAlpha *= 1.4; g.lineWidth = 2; g.strokeStyle = `rgb(${p[2]},${p[3]},${p[4]})`; g.stroke(); } g.restore(); }
  // wind lines hugging an object (speed insert): around a screen-space box [x,y,w,h], moving against dir
  function windLines(t, box, o = {}) { const [x, y, w, h] = box, r = rng(Math.floor(t * FPS) + 9); g.save(); g.strokeStyle = o.color || 'rgba(255,255,255,0.85)'; g.lineCap = 'round';
    for (let i = 0; i < (o.n ?? 14); i++) { const yy = y + r() * h, x0 = x + w * (0.6 + r() * 0.5), L = 120 + r() * 320; g.lineWidth = 2 + r() * 4; g.globalAlpha = 0.4 + r() * 0.5; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 + L, yy); g.stroke(); } g.restore(); }
  // plank flight: rigid body trajectory; returns {pos, rot} for the body root at time t; apply with rigid(objects, pivot, pos, rot)
  function plank(t, o) { const k = Math.max(0, t - o.t0), v = o.vel, gz = o.g ?? 9.8; const pos = o.from.clone().add(v.clone().multiplyScalar(k)); pos.z += -0.5 * gz * k * k; return { pos, k, spin: (o.spin ?? 0.3) * k }; }
  function rigid(objs, pivot, offset, quat) { for (const ob of objs) { ob.position.sub(pivot).applyQuaternion(quat).add(pivot).add(offset); ob.quaternion.premultiply(quat); } }

  // crowd_payoff(t, {t0, dur 3, heads: [V3...] (head positions of the crowd), lift 0.45 (m above a head for a raised phone), flashes 1 (rate), thrown 6 (caps/hats), seed})
  // after the finishing blow: arms go up, phones are held high and glow, camera flashes pop, a few caps fly; returns
  // { arms 0..1 (drive the crowd's raise-arms pose), push 0..1 (eased slow push for the camera, e.g. lens += 6 * push) }
  function crowdPayoff(t, o) {
    const k = t - o.t0, D = o.dur ?? 3; if (k < 0) return { arms: 0, push: 0 }; const heads = o.heads || [], arms = ss(k / 0.35), push = ss(k / D), r0 = rng(o.seed || 5);
    const ph = heads.map(h => { const lift = (o.lift ?? 0.45) * (0.8 + r0() * 0.4); return { p: project(h.clone().add(new THREE.Vector3((r0() - 0.5) * 0.15, (r0() - 0.5) * 0.15, lift * arms))), has: r0() < 0.6, d: cam.position.distanceTo(h) }; });
    g.save();
    // phone screens: small cold rectangles held up, slight sway
    for (const [i, q] of ph.entries()) { if (!q.has || q.p[2] > 1) continue; const sz = clamp(260 / q.d, 3, 26), sw = Math.sin(t * 3 + i) * sz * 0.1;
      g.globalAlpha = arms; g.fillStyle = '#0c0c10'; g.fillRect(q.p[0] - sz * 0.32 + sw, q.p[1] - sz * 0.55, sz * 0.64, sz * 1.1); g.fillStyle = '#cfe6ff'; g.fillRect(q.p[0] - sz * 0.25 + sw, q.p[1] - sz * 0.47, sz * 0.5, sz * 0.94);
      g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(q.p[0], q.p[1], 0, q.p[0], q.p[1], sz * 2.2); gr.addColorStop(0, 'rgba(160,200,255,0.35)'); gr.addColorStop(1, 'rgba(160,200,255,0)'); g.fillStyle = gr; g.fillRect(q.p[0] - sz * 2.2, q.p[1] - sz * 2.2, sz * 4.4, sz * 4.4); g.globalCompositeOperation = 'source-over'; }
    // camera flashes: each frame a few phones fire (2-frame star bursts with a soft bloom)
    const fr = Math.floor(t * FPS), rate = o.flashes ?? 1;
    for (let back = 0; back < 2; back++) { const rf = rng(fr - back + 17), n = Math.round((2 + rf() * 3) * rate * arms);
      for (let j = 0; j < n; j++) { const q = ph[Math.floor(rf() * ph.length)]; if (!q || !q.has || q.p[2] > 1) continue; const sz = clamp(900 / q.d, 14, 120) * (back ? 0.55 : 1);
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = back ? 0.45 : 1; const gr = g.createRadialGradient(q.p[0], q.p[1], 0, q.p[0], q.p[1], sz); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(230,240,255,0.6)'); gr.addColorStop(1, 'rgba(200,220,255,0)'); g.fillStyle = gr; g.fillRect(q.p[0] - sz, q.p[1] - sz, sz * 2, sz * 2);
        star4(g, q.p[0], q.p[1], sz * 0.9, '#ffffff'); g.globalCompositeOperation = 'source-over'; } }
    // thrown caps and hats: short ballistic arcs out of the crowd
    const rt = rng((o.seed || 5) + 99); for (let j = 0; j < (o.thrown ?? 6); j++) { const h = heads[Math.floor(rt() * heads.length)]; if (!h) break; const t1 = 0.15 + rt() * 0.6, s2 = k - t1; if (s2 < 0 || s2 > 1.4) continue;
      const P3 = h.clone().add(new THREE.Vector3((rt() - 0.5) * 2 * s2, (rt() - 0.5) * 2 * s2, 0.3 + 4.2 * s2 - 4.9 * s2 * s2)); const q = project(P3); if (q[2] > 1) continue; const sz = clamp(180 / cam.position.distanceTo(P3), 3, 30), rot = s2 * (6 + rt() * 6);
      g.save(); g.translate(q[0], q[1]); g.rotate(rot); g.fillStyle = ['#d83a2a', '#3a7ad8', '#f2c234', '#2a2a30'][j % 4]; g.beginPath(); g.ellipse(0, 0, sz, sz * 0.55, 0, Math.PI, 0); g.fill(); g.fillRect(0, -sz * 0.1, sz * 1.3, sz * 0.2); g.restore(); }
    g.restore(); return { arms, push };
  }

  // ------------------------------------------------------------ sound cues for the mix (engine3/post): [[time, sfx name], ...]
  function cues(name, o) {
    if (name === 'touch_count') { const tk = tickTimes(o), m = o.mode || 'fill'; if (m === 'stall') return [[o.t0, 'hum_drop'], [o.t0 + 0.65, 'thud_muffled']]; if (m === 'empty') return [[o.t0, 'hum_drop'], [o.t0 + tk[0], 'tick']];
      return [[o.t0, 'hum_drop'], ...tk.map((x, i) => [o.t0 + x, i === 2 ? 'tick_final' : 'tick']), [o.t0 + tk[2], 'material_flood']]; }
    if (name === 'sticker_fact') return [[o.t0, 'sticker_slap'], [o.t1 ?? o.t0 + 1.8, 'sticker_peel']];
    if (name === 'odometer') { const out = [], d = o.dur ?? 1.1; let last = -1; for (let f = 0; f <= d * FPS; f++) { const v = Math.floor(odoValue(o.t0 + f / FPS, o) / (o.tickEvery || Math.max(1, 10 ** (String(Math.round(o.value)).length - 2)))); if (v !== last) { out.push([o.t0 + f / FPS, 'odo_tick']); last = v; } } return out; }
    if (name === 'title_stamp') return [[o.t0 + 3 * F, 'stamp_slam']];
    if (name === 'rewind') return [[o.t0, 'tape_whirr_rewind'], [o.t0 + (o.dur ?? 1), 'tape_clunk_play']];
    if (name === 'impact_frame') return [[o.t0, 'impact_big']];
    if (name === 'swoosh') return [[o.t0, 'swoosh']];
    if (name === 'end_card') return [[o.t0, 'end_card_sting']];
    if (name === 'crowd_payoff') return [[o.t0, 'crowd_roar'], [o.t0 + 0.2, 'camera_shutters']];
    return [];
  }

  return { ready, FONT, COL, project, crowdPayoff, touchCount, sticker, odometer, odoValue, titleStamp, rewind, timeCard, endCard, blueprint, thermal, impactFrame, swoosh, holdWarp, split, speedBG, bokehBG, windLines, plank, rigid, cues, star4, star5, bolt, vignette };
}
