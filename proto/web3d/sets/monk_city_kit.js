// sets/monk_city_kit.js: shared painted-set technology for the monk_crush city sets of c03 (cafe_groupdate, bus_stop, classroom_hall,
// street_lamp). Include after sets/tartarus/kit.js. Z up, metres. Everything is invented: no real brands, places, logos or people.
// MCK.GLY / chalkLine / chalkText: a hand-drawn single-stroke chalk alphabet (no font needed; reads like a hand, not like type).
// MCK.grime / scratches / label: paint passes for wear and print on any canvas texture.
// MCK.wetGround(o): a Reflector under a painted, partly transparent ground layer; puddles let more mirror through (wet asphalt, polished lino).
// MCK.rain(o) / MCK.ripples(o): rain streaks and puddle rings, pure functions of t (update(t)), with an optional roof occluder.
// MCK.facadeTex(o): a painted building elevation (windows, frames, curtains, AC units, pipes, stains, lit windows by a seed) for parallax cards.
// MCK.plant(...): a potted plant from leaf clusters (cel, ink), with sway(t).
const MCK = (() => {
  const PI = Math.PI;
  // ---------------------------------------------------------------- chalk alphabet: strokes in a unit box (x right, y down)
  const O = [[.5, 0], [.15, .12], [.05, .5], [.15, .88], [.5, 1], [.85, .88], [.95, .5], [.85, .12], [.5, 0]];
  const GLY = { '0': [O], '1': [[[.25, .2], [.55, 0], [.55, 1]], [[.25, 1], [.85, 1]]],
    '2': [[[.1, .22], [.4, 0], [.8, .08], [.85, .35], [.1, 1], [.92, 1]]], '3': [[[.1, .1], [.5, 0], [.85, .2], [.5, .48], [.9, .7], [.55, 1], [.08, .9]]],
    '4': [[[.7, 1], [.7, 0], [.06, .68], [.95, .68]]], '5': [[[.85, 0], [.2, 0], [.15, .45], [.6, .38], [.9, .65], [.6, 1], [.1, .92]]],
    '6': [[[.8, .05], [.35, .15], [.1, .6], [.35, 1], [.8, .9], [.85, .6], [.45, .5], [.12, .68]]], '7': [[[.08, 0], [.92, 0], [.4, 1]]],
    '8': [[[.5, .48], [.15, .25], [.5, 0], [.85, .25], [.5, .48], [.12, .74], [.5, 1], [.88, .74], [.5, .48]]], '9': [[[.88, .38], [.5, .5], [.15, .35], [.5, 0], [.88, .3], [.8, 1]]],
    'A': [[[.06, 1], [.5, 0], [.94, 1]], [[.24, .62], [.76, .62]]], 'C': [[[.9, .16], [.56, 0], [.18, .18], [.08, .5], [.18, .82], [.56, 1], [.9, .84]]],
    'E': [[[.85, 0], [.16, 0], [.16, 1], [.86, 1]], [[.16, .5], [.7, .5]]], 'K': [[[.16, 0], [.16, 1]], [[.86, 0], [.18, .6]], [[.38, .44], [.9, 1]]],
    'L': [[[.18, 0], [.18, 1], [.86, 1]]], 'P': [[[.16, 1], [.16, 0], [.64, 0], [.88, .18], [.84, .4], [.62, .5], [.16, .5]]],
    'S': [[[.86, .14], [.52, 0], [.16, .14], [.2, .4], [.8, .58], [.86, .84], [.5, 1], [.1, .86]]], 'T': [[[.04, 0], [.96, 0]], [[.5, 0], [.5, 1]]],
    'R': [[[.16, 1], [.16, 0], [.64, 0], [.88, .18], [.66, .48], [.16, .5]], [[.5, .5], [.9, 1]]], 'N': [[[.14, 1], [.14, 0], [.86, 1], [.86, 0]]],
    'O': [O], 'I': [[[.5, 0], [.5, 1]]], 'U': [[[.14, 0], [.14, .75], [.5, 1], [.86, .75], [.86, 0]]], 'Y': [[[.08, 0], [.5, .5], [.92, 0]], [[.5, .5], [.5, 1]]],
    'D': [[[.16, 0], [.16, 1], [.6, 1], [.9, .7], [.9, .3], [.6, 0], [.16, 0]]], 'F': [[[.86, 0], [.16, 0], [.16, 1]], [[.16, .5], [.68, .5]]], 'B': [[[.16, 0], [.16, 1], [.66, 1], [.88, .78], [.64, .5], [.16, .5]], [[.16, 0], [.6, 0], [.8, .22], [.64, .5]]], 'H': [[[.14, 0], [.14, 1]], [[.86, 0], [.86, 1]], [[.14, .5], [.86, .5]]],
    'W': [[[.02, 0], [.25, 1], [.5, .35], [.75, 1], [.98, 0]]], 'M': [[[.08, 1], [.12, 0], [.5, .6], [.88, 0], [.92, 1]]], 'G': [[[.9, .16], [.56, 0], [.18, .18], [.08, .5], [.18, .82], [.56, 1], [.9, .8], [.9, .55], [.6, .55]]],
    ',': [[[.55, .82], [.5, 1.08], [.35, 1.2]]], '.': [[[.45, .92], [.52, .98]]], '·': [[[.45, .48], [.53, .54]]], '-': [[[.15, .5], [.85, .5]]], '!': [[[.5, 0], [.48, .7]], [[.48, .92], [.5, .98]]] };
  // stippled chalk along a polyline (dense dabs with gaps, softer with alpha a)
  function chalkLine(c, pts, lw, r, a = .9, col = '242,240,232') { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.floor(L / (lw * .12)));
      for (let k = 0; k <= n; k++) { const u = k / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; if (r() < .18) continue; c.fillStyle = `rgba(${col},${a * (.35 + r() * .65)})`; c.beginPath(); c.ellipse(x + (r() - .5) * lw * .55, y + (r() - .5) * lw * .55, lw * (.16 + r() * .2), lw * (.1 + r() * .14), r() * 3, 0, 7); c.fill(); } } }
  // chalk text at (x, y top) with cap height h; returns the end x. u in 0..1 draws only the first part (letters appear in order)
  function chalkText(c, str, x, y, h, r, a = .95, lw = h * .1, col, u = 1) { let cx = x; const n = str.length;
    for (let i = 0; i < n; i++) { const ch = str[i]; if (i / n >= u) break; if (ch === ' ') { cx += h * .5; continue; } const g = GLY[ch]; if (!g) { cx += h * .6; continue; } const gw = h * .62, sl = (r() - .5) * .08;
      for (const st of g) chalkLine(c, st.map(([p, q]) => [cx + p * gw + (1 - q) * h * sl + (r() - .5) * h * .03, y + q * h + (r() - .5) * h * .03]), lw, r, a, col);
      cx += (',.·!'.includes(ch) ? .38 : ch === 'W' || ch === 'M' ? .95 : .8) * h; }
    return cx; }
  // ---------------------------------------------------------------- paint passes
  const noise = SK.noise;
  function grime(c, w, h, r, k = 1, col = '40,32,24') {
    const gg = c.createLinearGradient(0, h * .7, 0, h); gg.addColorStop(0, `rgba(${col},0)`); gg.addColorStop(1, `rgba(${col},${.35 * k})`); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 14 * k; i++) { const x = r() * w, y0 = r() * h * .5, gl = c.createLinearGradient(0, y0, 0, y0 + h * (.2 + r() * .5)); gl.addColorStop(0, `rgba(${col},${.16 * k})`); gl.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gl; c.fillRect(x, y0, 2 + r() * 6, h * .7); }
    for (let i = 0; i < 30 * k; i++) { const x = r() * w, y = r() * h, rr = 3 + r() * 22, gs = c.createRadialGradient(x, y, 1, x, y, rr); gs.addColorStop(0, `rgba(${col},${.12 * k})`); gs.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gs; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    noise(c, w, h, w * h / 60, .06, r); }
  function scratches(c, w, h, r, n = 60, col = 'rgba(255,255,255,.18)') { c.strokeStyle = col; for (let i = 0; i < n; i++) { c.lineWidth = .6 + r(); c.beginPath(); const x = r() * w, y = r() * h, a = r() * 7, l = 4 + r() * 30; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } }
  function label(c, text, x, y, size, o = {}) { c.save(); c.font = `${o.weight || 'bold'} ${size}px ${o.font || '"DejaVu Sans", "Inter", sans-serif'}`; c.fillStyle = o.color || '#fff'; c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
    if (o.track) c.letterSpacing = o.track + 'px'; if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.strokeW || size * .08; c.strokeText(text, x, y, o.max); } c.fillText(text, x, y, o.max); c.restore(); }
  const soft = texCanvas(64, 64, (c, w, h) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(.5, 'rgba(255,255,255,.45)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
  // ---------------------------------------------------------------- wet ground: mirror + painted layer; mask (canvas draw fn) = where it is dry (white) or a puddle (black)
  function wetGround(o) { const { x0, x1, y0, y1 } = o, z = o.z || 0, W = x1 - x0, H = y1 - y0;
    const mirror = new Reflector(new THREE.PlaneGeometry(W, H), { textureWidth: o.res || 1024, textureHeight: Math.round((o.res || 1024) * .5625), color: o.mirrorColor ?? 0x7a7e86, clipBias: .003 });
    mirror.position.set((x0 + x1) / 2, (y0 + y1) / 2, z - .002); mirror.userData.mirror = true; mirror.userData.noCollide = true; scene.add(mirror);
    const mask = texCanvas(o.maskPx || 1024, Math.round((o.maskPx || 1024) * H / W), (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); if (o.mask) o.mask(c, w, h, x => (x - x0) / W * w, y => (y1 - y) / H * h, w / W); });
    const m = SK.mat(SK.rep(o.tex, W / (o.tile || 2), H / (o.tile || 2)), o.shade || '#4a4e58', { mid: o.mid || '#6a6e78' }); m.transparent = true; m.opacity = o.opacity ?? .8; m.depthWrite = false; m.alphaMap = mask;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), m); p.position.set((x0 + x1) / 2, (y0 + y1) / 2, z + .001); p.receiveShadow = true; p.renderOrder = -2; scene.add(p);
    // an opaque thin slab under it marks the walkable floor for SceneCollision (and hides what is under the mirror)
    const slab = new THREE.Mesh(new THREE.PlaneGeometry(W, H), flatM('#000000')); slab.position.set((x0 + x1) / 2, (y0 + y1) / 2, z - .02); scene.add(slab);
    return { mirror, layer: p, mat: m }; }
  // puddle painter for a mask: irregular blobs (black = puddle) with soft rims
  function puddle(c, cx, cy, rx, ry, r, a = 1) { c.save(); c.translate(cx, cy); c.beginPath(); const n = 14; for (let i = 0; i <= n; i++) { const t = i / n * PI * 2, k = .75 + r() * .45; c.lineTo(Math.cos(t) * rx * k, Math.sin(t) * ry * k); } c.closePath();
    c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = Math.max(rx, ry) * .3; c.fillStyle = `rgba(0,0,0,${a})`; c.fill(); c.restore(); }
  // ---------------------------------------------------------------- rain streaks (LineSegments), pure in t; occl(x, y) -> roof z above that point or -1
  function rain(o) { const n = o.n || 1500, R = rng(o.seed || 77), P = new Float32Array(n * 6), D = [];
    for (let i = 0; i < n; i++) D.push([o.x0 + R() * (o.x1 - o.x0), o.y0 + R() * (o.y1 - o.y0), R(), .8 + R() * .4]);
    const geo2 = new THREE.BufferGeometry(); geo2.setAttribute('position', new THREE.BufferAttribute(P, 3));
    const mat = new THREE.LineBasicMaterial({ color: hex(o.color || '#c8d2e0'), transparent: true, opacity: o.opacity ?? .32, depthWrite: false, fog: true });
    const L = new THREE.LineSegments(geo2, mat); L.frustumCulled = false; L.userData.noCollide = true; L.renderOrder = 6; scene.add(L);
    const top = o.top || 8, v = o.speed || 7.5, len = o.len || .32, wx = o.wind || .12;
    return { lines: L, update(t) { for (let i = 0; i < n; i++) { const [x, y, ph, sp] = D[i], H2 = top + 1; let z = top - ((t * v * sp + ph * H2) % H2) - .2; const xx = x + wx * (top - z) * .1, rz = o.occl ? o.occl(xx, y) : -1;
        if (z < (o.floor ?? 0) || (rz > 0 && z < rz)) { P.fill(0, i * 6, i * 6 + 6); P[i * 6 + 2] = P[i * 6 + 5] = -50; continue; }
        P.set([xx, y, z, xx - wx * len, y, z + len * sp], i * 6); }
      geo2.attributes.position.needsUpdate = true; } }; }
  // puddle / ground rings: each ring lives .55 s and respawns somewhere else (seeded per cycle), all pure in t
  function ripples(o) { const n = o.n || 40, rings = [], R = rng(o.seed || 91), ringGeo = new THREE.RingGeometry(.82, 1, 28);
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: hex(o.color || '#dfe6ef'), transparent: true, opacity: 0, depthWrite: false })); m.userData.noCollide = true; m.renderOrder = 3; scene.add(m); rings.push([m, R(), .4 + R() * .3]); }
    return { update(t) { for (const [m, ph, life] of rings) { const q = t / life + ph, cyc = Math.floor(q), u = q - cyc, rr = rng(1 + Math.floor(ph * 1e5) + cyc * 7919); let x, y, tries = 0;
        do { x = o.x0 + rr() * (o.x1 - o.x0); y = o.y0 + rr() * (o.y1 - o.y0); tries++; } while (o.where && !o.where(x, y) && tries < 6);
        const ok = !o.where || o.where(x, y); m.visible = ok; if (!ok) continue; const s = (o.size || .09) * (.4 + u * 1.2); m.position.set(x, y, (o.z || 0) + .004); m.scale.set(s, s * (o.squash || 1), 1); m.material.opacity = (o.opacity ?? .45) * (1 - u) ** 1.5 * Math.min(1, u * 8); } } }; }
  // ---------------------------------------------------------------- painted facades for the background cards
  // o: { w, h (metres), floors, bays, wall, trim, glass, lit (0..1 share of warm windows), seed, shop: { name, bg, fg, sub } , night }
  function facadeTex(o) { const ppm = o.ppm || 64, W = Math.round(o.w * ppm), H = Math.round(o.h * ppm);
    return texCanvas(W, H, (c, w, h) => { const r = rng(o.seed || 5), fl = o.floors || 4, by = o.bays || 4, gh = o.shop ? 3.4 * ppm : 0, fh = (h - gh) / fl, bw = w / by;
      c.fillStyle = o.wall || '#8a8478'; c.fillRect(0, 0, w, h);
      if (o.tiles) { c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 1; for (let y = 0; y < h; y += ppm * .12) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (let y = 0, k = 0; y < h; y += ppm * .12, k++) for (let x = (k % 2) * ppm * .12; x < w; x += ppm * .24) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + ppm * .12); c.stroke(); } }
      noise(c, w, h, w * h / 30, .07, r);
      for (let f = 0; f < fl; f++) { const y0 = f * fh;
        c.fillStyle = o.trim || 'rgba(0,0,0,.22)'; c.fillRect(0, y0 + fh - ppm * .14, w, ppm * .14);   // floor slab band
        for (let b = 0; b < by; b++) { const x0 = b * bw, ww = bw * .62, wh = fh * .55, wx = x0 + (bw - ww) / 2, wy = y0 + fh * .16, lit = r() < (o.lit || 0);
          c.fillStyle = '#1c1e24'; c.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
          const gg = c.createLinearGradient(wx, wy, wx + ww, wy + wh); if (lit) { gg.addColorStop(0, '#ffd890'); gg.addColorStop(1, '#e8a050'); } else { gg.addColorStop(0, o.glass || '#7d8a9a'); gg.addColorStop(1, '#3c4450'); }
          c.fillStyle = gg; c.fillRect(wx, wy, ww, wh);
          if (!lit) { c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(wx, wy + wh * .7); c.lineTo(wx + ww * .45, wy); c.lineTo(wx + ww * .6, wy); c.lineTo(wx, wy + wh); c.fill(); }
          if (r() < .55) { c.fillStyle = lit ? 'rgba(160,80,40,.45)' : `rgba(${r() < .5 ? '220,210,190' : '150,170,160'},.55)`; c.fillRect(wx, wy, ww * (.2 + r() * .3), wh); }   // curtain
          c.fillStyle = '#2a2c30'; c.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); c.fillRect(wx, wy + wh * .45, ww, 3);
          c.fillStyle = 'rgba(230,225,215,.7)'; c.fillRect(wx - 6, wy + wh + 3, ww + 12, ppm * .06);   // sill
          if (o.balcony && f > 0) { c.strokeStyle = 'rgba(30,30,34,.85)'; c.lineWidth = 2; const ry = wy + wh + ppm * .05; c.strokeRect(wx - ppm * .2, ry - ppm * .45, ww + ppm * .4, ppm * .45); for (let x = wx - ppm * .2; x < wx + ww + ppm * .2; x += ppm * .1) { c.beginPath(); c.moveTo(x, ry - ppm * .45); c.lineTo(x, ry); c.stroke(); } }
          if (r() < .25) { c.fillStyle = '#d6d4cc'; c.fillRect(wx + ww + 6, wy + wh * .55, ppm * .55, ppm * .4); c.fillStyle = '#6a6a66'; for (let k = 0; k < 6; k++) c.fillRect(wx + ww + 10 + k * ppm * .08, wy + wh * .6, 2, ppm * .3); c.strokeStyle = '#3a3a3a'; c.beginPath(); c.arc(wx + ww + 6 + ppm * .27, wy + wh * .75, ppm * .14, 0, 7); c.stroke(); }   // AC unit
        } }
      if (o.pipe !== false) { const px = w * (.05 + r() * .9); c.fillStyle = 'rgba(40,40,44,.8)'; c.fillRect(px, 0, ppm * .07, h); for (let y = ppm; y < h; y += ppm * 1.5) c.fillRect(px - 3, y, ppm * .07 + 6, 4); }
      grime(c, w, h, r, 1.2);
      if (o.shop) { const s = o.shop, y0 = h - gh; c.fillStyle = '#18191c'; c.fillRect(0, y0, w, gh); c.fillStyle = s.bg || '#2a4a6a'; c.fillRect(0, y0, w, ppm * .75);
        label(c, s.name, w / 2, y0 + ppm * .4, ppm * .5, { color: s.fg || '#fff', max: w * .9, font: s.font });
        const gg = c.createLinearGradient(0, y0 + ppm, 0, h); gg.addColorStop(0, s.glow || (o.night ? '#ffd9a0' : '#9aa6b0')); gg.addColorStop(1, s.glow2 || (o.night ? '#c88a50' : '#4a525a')); c.fillStyle = gg; c.fillRect(ppm * .2, y0 + ppm * .95, w - ppm * .4, gh - ppm * 1.1);
        for (let x = ppm * .2; x < w; x += ppm * 1.2) { c.fillStyle = '#18191c'; c.fillRect(x, y0 + ppm * .95, 5, gh); }
        for (let k = 0; k < by * 3; k++) { c.fillStyle = `rgba(${r() < .5 ? '40,30,20' : '200,190,170'},${.3 + r() * .3})`; c.fillRect(ppm * .3 + r() * (w - ppm), h - ppm * (.4 + r() * 1.4), ppm * (.15 + r() * .3), ppm * (.2 + r() * .5)); }   // goods
        if (s.sub) label(c, s.sub, w / 2, y0 + ppm * 1.4, ppm * .22, { color: 'rgba(255,255,255,.85)', weight: 'normal' }); }
      if (o.paint) o.paint(c, w, h, r, ppm); });
  }
  // a far background card (unlit, fogged, dimmed by k)
  const cardM = (tex, k = 1, transparent = false) => { const m = new THREE.MeshBasicMaterial({ map: tex, fog: true, transparent, depthWrite: !transparent }); m.color.setScalar(k); return m; };
  function card(w, h, tex, pos, n, k = 1, transparent = false) { const m = plane(w, h, cardM(tex, k, transparent), pos, n); m.userData.noCollide = true; m.castShadow = false; return m; }
  // ---------------------------------------------------------------- potted plant: pot with rim and soil, leaf clusters on stems; sway(t)
  const leafGeo = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.5, .35, 0, 1); s.quadraticCurveTo(-.5, .35, 0, 0); return new THREE.ShapeGeometry(s, 6); })();
  function plant(x, y, z, k = 1, seed = 1, o = {}) { const g0 = new THREE.Group(), R = rng(seed), C = SK.col;
    const potM = o.potM || C(o.pot || '#c8784a', '#5a2c18', '#9a5a36'), soilM = C('#3a2a1e', '#150e08'), leafMs = [C('#5a9a4a', '#1e3a1c', '#3a6a32'), C('#4a8a5a', '#183424', '#2e5e3e'), C('#7aaa52', '#2a4218', '#507a32')];
    const pot = M(new THREE.CylinderGeometry(.16 * k, .12 * k, .3 * k, 18).rotateX(PI / 2), potM, .005); pot.position.set(0, 0, .15 * k); g0.add(pot);
    const rim = M(new THREE.CylinderGeometry(.175 * k, .175 * k, .045 * k, 18).rotateX(PI / 2), potM, .004); rim.position.set(0, 0, .29 * k); g0.add(rim);
    const so = M(new THREE.CylinderGeometry(.15 * k, .15 * k, .01, 16).rotateX(PI / 2), soilM, 0, false); so.position.set(0, 0, .3 * k); g0.add(so);
    const stems = []; const nS = o.stems || 9;
    for (let i = 0; i < nS; i++) { const st = new THREE.Group(), a = i * 2.39 + R(), tilt = .15 + R() * .45, hgt = (o.h || .55) * k * (.6 + R() * .6); st.position.set(Math.cos(a) * .05 * k, Math.sin(a) * .05 * k, .3 * k); st.rotation.set(Math.sin(a) * tilt, -Math.cos(a) * tilt, 0); g0.add(st);
      const sm = M(new THREE.CylinderGeometry(.004 * k, .006 * k, hgt, 5).rotateX(PI / 2), C('#4a6a2a', '#1a2a10'), 0, false); sm.position.z = hgt / 2; st.add(sm);
      for (let q = 0; q < 3; q++) { const lf = M(leafGeo, leafMs[(i + q) % 3], 0, false); const ls = (o.leaf || .16) * k * (.7 + R() * .5); lf.scale.set(ls, ls * 1.3, ls); lf.position.z = hgt * (.55 + q * .2); lf.rotation.order = 'ZXY'; lf.rotation.set(PI / 2 - .5 - R() * .5, 0, a + q * 2.1 + R()); lf.material.side = THREE.DoubleSide; st.add(lf); }
      stems.push([st, st.rotation.x, st.rotation.y, R() * 7]); }
    g0.position.set(x, y, z); scene.add(g0);
    return { root: g0, sway(t, amp = .02) { for (const [st, rx, ry, ph] of stems) { st.rotation.x = rx + amp * Math.sin(t * 1.3 + ph); st.rotation.y = ry + amp * .7 * Math.cos(t * 1.1 + ph * 1.7); } } }; }
  // ---------------------------------------------------------------- a small invented hatchback (cel, ink): front +X; lights(on) for head/tail glow
  function car(color = '#6a8aa8', seed = 1) { const g0 = new THREE.Group(), C = SK.col, R = rng(seed), body = C(color, '#2a3240', null, .3), dark = C('#1a1e26', '#08090c'), glassM = C('#4a5a6e', '#141a24', '#2a3444', .5), tyre = C('#1c1c1e', '#060606'), rimM = C('#b8bcc4', '#4a4e56');
    const add = (m, x, y, z) => { m.position.set(x, y, z); g0.add(m); return m; };
    add(M(new RoundedBoxGeometry(3.9, 1.7, .62, 3, .14), body, .01), 0, 0, .58); add(M(new RoundedBoxGeometry(2.2, 1.5, .55, 3, .16), body, .01), -.35, 0, 1.12);
    for (const s of [-1, 1]) add(M(new THREE.BoxGeometry(2.0, .02, .4), glassM, .004), -.35, s * .755, 1.14); add(M(new THREE.BoxGeometry(.02, 1.36, .4), glassM, .004), .74, 0, 1.12).rotation.y = -.5; add(M(new THREE.BoxGeometry(.02, 1.36, .38), glassM, .004), -1.44, 0, 1.12).rotation.y = .4;
    for (const x of [-1.25, 1.25]) for (const s of [-1, 1]) { add(M(new THREE.CylinderGeometry(.31, .31, .22, 18), tyre, .006), x, s * .78, .31); add(M(new THREE.CylinderGeometry(.18, .18, .23, 12), rimM, .003), x, s * .78, .31); }
    add(M(new THREE.BoxGeometry(.06, 1.5, .12), dark, .004), 1.96, 0, .42); add(M(new THREE.BoxGeometry(.06, 1.5, .1), dark, .004), -1.96, 0, .42);
    const head = [], tail = []; for (const s of [-1, 1]) { const hl = new THREE.Mesh(new THREE.BoxGeometry(.04, .3, .1), flatM('#f4f0e0')); add(hl, 1.96, s * .6, .7); head.push(hl); const tl = new THREE.Mesh(new THREE.BoxGeometry(.04, .26, .1), flatM('#a01818')); add(tl, -1.96, s * .62, .72); tail.push(tl); }
    scene.add(g0); return { root: g0, lights(on) { for (const h of head) { h.material.color.set(on ? '#fff6d8' : '#d8d6cc'); on ? h.layers.enable(2) : h.layers.disable(2); } for (const tl of tail) { tl.material.color.set(on ? '#ff2a22' : '#8a1a18'); on ? tl.layers.enable(2) : tl.layers.disable(2); } } }; }
  return { GLY, chalkLine, chalkText, grime, scratches, label, soft, wetGround, puddle, rain, ripples, facadeTex, cardM, card, plant, leafGeo, car };
})();
