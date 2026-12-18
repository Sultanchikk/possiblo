// sets/tartarus/kit.js: shared set technology for the Earth sets of tartarus (c02 first). Include after shaders/anime.js.
// Painted textures (tiles, wood, wallpaper, plaster, marble, carpet, brushed metal), a set builder that collects what a build adds
// into one root group (so a set and its lights hide together), and small prop helpers. Sets are Z up, metres.
const SK = (() => {
  const TX = {};
  const memo = (k, f) => TX[k] || (TX[k] = f());
  const rep = (t, a, b) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); c.needsUpdate = true; return c; };
  const noise = (c, w, h, n, a, r) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * a})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } };
  const T = {
    tiles: (base = '#d8dcd8', grout = '#8a908c', n = 8, seed = 1) => memo('tiles' + base + grout + n + seed, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = grout; c.fillRect(0, 0, w, h); const s = w / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (r() - .5) * 14; c.fillStyle = base; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); c.fillStyle = `rgba(${v > 0 ? '255,255,255' : '0,0,0'},${Math.abs(v) / 120})`; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
      noise(c, w, h, 2500, .07, r); for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(40,30,20,.15)'; c.beginPath(); c.moveTo(r() * w, r() * h); c.lineTo(r() * w, r() * h); c.stroke(); } })),
    wood: (base = '#8a6040', seed = 2, planks = 6) => memo('wood' + base + seed + planks, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); const s = h / planks;
      for (let p = 0; p < planks; p++) { c.fillStyle = `rgba(0,0,0,${r() * .12})`; c.fillRect(0, p * s, w, s); for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(40,20,5,${.08 + r() * .12})`; c.lineWidth = 1 + r() * 1.5; c.beginPath(); const y = p * s + r() * s; c.moveTo(0, y); c.bezierCurveTo(w * .3, y + (r() - .5) * 12, w * .6, y + (r() - .5) * 12, w, y + (r() - .5) * 8); c.stroke(); }
        c.fillStyle = 'rgba(20,10,0,.5)'; c.fillRect(0, p * s, w, 2); c.fillRect(((p * 173) % w), p * s, 2, s); }
      noise(c, w, h, 1500, .06, r); })),
    paper: (base = '#c8c0b0', motif = '#b0a898', seed = 3, stain = true) => memo('wp' + base + motif + seed + stain, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
      c.strokeStyle = motif; c.lineWidth = 2; for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let x = 16; x < w; x += 32) for (let y = 16; y < h; y += 48) { c.fillStyle = motif; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
      noise(c, w, h, 3000, .05, r); if (stain) { const g2 = c.createRadialGradient(w * .8, h * .1, 5, w * .8, h * .1, w * .25); g2.addColorStop(0, 'rgba(120,100,60,.35)'); g2.addColorStop(1, 'rgba(120,100,60,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(110,90,50,.3)'; c.lineWidth = 3; c.beginPath(); c.arc(w * .8, h * .1, w * .2, 0, 7); c.stroke(); }
      const g3 = c.createLinearGradient(0, h * .8, 0, h); g3.addColorStop(0, 'rgba(0,0,0,0)'); g3.addColorStop(1, 'rgba(30,20,10,.25)'); c.fillStyle = g3; c.fillRect(0, 0, w, h); })),
    plaster: (base = '#c8ccd0', seed = 4) => memo('pl' + base + seed, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); noise(c, w, h, 6000, .05, r);
      for (let k = 0; k < 5; k++) { const g2 = c.createRadialGradient(r() * w, r() * h, 5, r() * w, r() * h, 120); g2.addColorStop(0, 'rgba(0,0,0,.06)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
      for (let k = 0; k < 4; k++) { c.strokeStyle = 'rgba(30,30,30,.18)'; c.lineWidth = 1; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 8; i++) { x += (r() - .5) * 30; y += r() * 20; c.lineTo(x, y); } c.stroke(); } })),
    carpet: (base = '#5a4a5a', seed = 5) => memo('cp' + base + seed, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); noise(c, w, h, 22000, .09, r);
      c.strokeStyle = 'rgba(255,240,220,.12)'; c.lineWidth = 10; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 3; c.strokeRect(52, 52, w - 104, h - 104);
      const g2 = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * .4); g2.addColorStop(0, 'rgba(0,0,0,.12)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); })),
    marble: (base = '#e8e6e2', vein = '#9a9690', seed = 6, n = 4) => memo('mb' + base + vein + seed + n, () => texCanvas(1024, 1024, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); const s = w / n;
      for (let k = 0; k < 40; k++) { c.strokeStyle = vein; c.globalAlpha = .1 + r() * .25; c.lineWidth = .5 + r() * 2.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 14; i++) { x += (r() - .3) * 60; y += (r() - .5) * 50; c.lineTo(x, y); } c.stroke(); }
      c.globalAlpha = 1; c.strokeStyle = 'rgba(60,60,60,.35)'; c.lineWidth = 2; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * s, 0); c.lineTo(i * s, h); c.moveTo(0, i * s); c.lineTo(w, i * s); c.stroke(); } })),
    metal: (base = '#9aa0a8', seed = 7) => memo('mt' + base + seed, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(255,255,255,${r() * .08})`; c.fillRect(0, r() * h, w, 1); }
      for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(0,0,0,${r() * .2})`; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 40, y + (r() - .5) * 6); c.stroke(); } noise(c, w, h, 1500, .05, r); })),
    asphalt: (seed = 8) => memo('as' + seed, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#5a5c62'; c.fillRect(0, 0, w, h); noise(c, w, h, 26000, .14, r);
      for (let k = 0; k < 8; k++) { c.strokeStyle = 'rgba(20,20,24,.5)'; c.lineWidth = 2; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 10; i++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); } })),
    concrete: (base = '#9a9c9e', seed = 9) => memo('cc' + base + seed, () => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); noise(c, w, h, 12000, .09, r);
      c.strokeStyle = 'rgba(40,40,40,.35)'; c.lineWidth = 2; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(i * w / 2, 0); c.lineTo(i * w / 2, h); c.moveTo(0, i * h / 2); c.lineTo(w, i * h / 2); c.stroke(); }
      for (let k = 0; k < 10; k++) { const g2 = c.createRadialGradient(r() * w, r() * h, 2, r() * w, r() * h, 40); g2.addColorStop(0, 'rgba(0,0,0,.15)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } })),
  };
  const mat = (tex, shade, o = {}) => cel417('#ffffff', shade, o.mid || null, o.rim ?? 0, tex);
  const col = (base, shade, mid = null, rim = 0) => cel417(base, shade, mid, rim);
  // build a set: everything fn adds to the scene goes into one root group; architecture gets the ink-edge layer
  function build(name, fn) {
    const before = new Set(scene.children), root = new THREE.Group(); root.name = name;
    const api = fn(root) || {};
    for (const m of scene.children.slice()) if (!before.has(m) && m !== root) root.add(m);
    scene.add(root);
    root.traverse(m => { if (m.isMesh && !m.material.transparent && !(m.material.isMeshBasicMaterial) && !m.material.isShaderMaterial) { m.layers.enable(1); m.receiveShadow = true; } });
    api.root = root; return api;
  }
  const B = (sx, sy, sz, m, pos, ol = .006) => box(sx, sy, sz, m, pos, ol);
  // a sign / screen / poster: an unlit textured plane (reads like print or a lit screen)
  function sign(w, h, tex, c, n, lit = false, up = V3(0, 0, 1)) { const m = plane(w, h, lit ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : cel417('#ffffff', '#7a7a7a', null, 0, tex), c, n, up); if (lit) m.layers.enable(2); return m; }
  const glowM = (c, k = 1) => { const m = new THREE.MeshBasicMaterial({ color: hex(c) }); m.color.multiplyScalar(k); return m; };
  return { T, rep, mat, col, build, B, sign, glowM, noise };
})();
