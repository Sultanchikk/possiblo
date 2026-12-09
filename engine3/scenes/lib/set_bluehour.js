// SET (library): an old-town street at blue hour, every detail drawn as flat vector art (Canvas 2D) and placed in real 3D depth.
// 3D is used only for what the 2.5D technique needs: layer depth + parallax from a real camera move, the street floor as a plane,
// depth of field, distance haze, additive glows/bloom, floating dust. Kirito (2D card) crosses the street in front of a café.
import * as K from '/core/kit.js'; import { card } from '/scenes/lib/flat2d.js';
import * as S from '/scenes/lib/street_art.js'; import { drawKiritoHoodie, GAITS, strideLen } from '/scenes/lib/kirito2d_hoodie.js'; const { THREE } = K;

const XW = 4.4, CURB = 2.9, ZN = 10, ZF = -36, L = ZN - ZF, FH = 17;   // facades at x = ±4.4, sidewalks 1.5 m, street from z 10 to -36

/** street(E, {extras}) builds the set (+ passers-by when extras !== false). Returns {person, jacket, pb, lights, update(t)}.
 *  person({sM, ppm, opts, pos}) adds a lit 2D character card; call P.place(x, z) every frame. Camera is the caller's job. */
export function street(E, o = {}) {
  const { scene, camera, G, GLOW, INK, addParticles, applyLook, overlay } = E;
  INK.on = false; GLOW.thresh = 0.78; GLOW.amount = 0.85; GLOW.tint = K.hex('#ffd2a0'); G.uSunI.value = 0;
  const lights = [];   // world-space warm lights [x, y, z, strength] for floor reflections + glow cards

  // ---------------- sky (blue hour) + far end of the street
  card(scene, 90, 40, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); [[0, '#081034'], [0.45, '#1a2c78'], [0.8, '#3f62b8'], [1, '#9bb2e0']].forEach(([t, c]) => gr.addColorStop(t, c)); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const r = K.rnd(3); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.4})`; g.fillRect(r() * W, r() * H * 0.4, 2, 2); }
    for (let i = 0; i < 7; i++) { const cx = r() * W, cy = H * (0.35 + r() * 0.35), cw = W * (0.08 + r() * 0.12); g.fillStyle = `rgba(150,160,220,${0.08 + r() * 0.08})`; g.beginPath(); g.ellipse(cx, cy, cw, cw * 0.05, 0, 0, 7); g.fill(); }
  }, { pos: [0, 14, -70], ppm: 14 });
  card(scene, 13, FH, (g, W, H) => { const m = W / 13, r = K.rnd(41); let x = 0;
    while (x < W) { const w = (3 + r() * 2.5) * m, h = (9 + r() * 4) * m, col = S.PAL.walls[Math.floor(r() * 8)];
      S.plaster(g, x, H - h, w, h, S.shade(col, -0.25), m, r); S.roof(g, x, H - h, w, 1.6 * m, m, r, 1);
      for (let fl = 0; fl < 3; fl++) for (let c = 0; c < Math.floor(w / (1.5 * m)); c++) S.windowW(g, x + (c + 0.3) * 1.5 * m, H - (4.2 + fl * 2.9) * m, 0.8 * m, 1.4 * m, m, r, { lit: r() > 0.45, wall: col, curtain: false });
      S.doorW(g, x + w * 0.4, H - 2.4 * m, 1.0 * m, 2.3 * m, m, r, { col: S.PAL.door[Math.floor(r() * 4)], wall: col, lamp: false }); x += w; }
  }, { pos: [0, FH / 2, ZF + 0.5], ppm: 60 });

  // ---------------- facades (two long cards along the street)
  const facade = (side, seed, cafeU) => { const m = 120, r = K.rnd(seed), lampsLocal = [];
    const draw = (g, W, H) => { const FX = u => u * m, FY = h => (FH - h) * m; let u = 0, k = 0;
      while (u < L) { const w = 5 + r() * 3.2, floors = 2 + Math.floor(r() * 2.2), gh = 3.6, fh = 3.0, h = gh + floors * fh + 0.5, col = S.PAL.walls[(seed + k * 3) % 8], brick = r() < 0.22, isCafe = cafeU !== undefined && u <= cafeU && cafeU < u + w;
        // wall + roof
        if (brick) S.bricks(g, FX(u), FY(h), w * m, h * m, col, m, r); else S.plaster(g, FX(u), FY(h), w * m, h * m, col, m, r);
        S.roof(g, FX(u), FY(h), w * m, (1.4 + r() * 1.2) * m, m, r, Math.max(1, Math.floor(w / 3.2)));
        // stone plinth, string courses, cornice
        g.fillStyle = S.shade(col, -0.45); g.fillRect(FX(u), FY(0.45), w * m, 0.45 * m); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(FX(u), FY(0.45), w * m, 3);
        for (let f = 0; f <= floors; f++) { const yy = FY(gh + f * fh - 0.05); g.fillStyle = S.shade(col, 0.22); g.fillRect(FX(u), yy, w * m, 0.12 * m); g.fillStyle = 'rgba(20,10,30,0.3)'; g.fillRect(FX(u), yy + 0.12 * m, w * m, 0.06 * m); }
        g.fillStyle = S.shade(col, 0.28); g.fillRect(FX(u) - 4, FY(h), w * m + 8, 0.28 * m); g.fillStyle = 'rgba(10,5,20,0.4)'; g.fillRect(FX(u), FY(h - 0.28), w * m, 0.12 * m);
        // upper windows
        const cols = Math.max(2, Math.floor(w / 1.7)), ww = 0.95, wh = 1.65;
        for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) { const wx = u + (c + 0.5) * w / cols - ww / 2, wy = gh + f * fh + 0.75;
          S.windowW(g, FX(wx), FY(wy + wh), ww * m, wh * m, m, r, { lit: r() > 0.5, wall: col, box: r() > 0.82, panes: [2, 3] }); }
        // ground floor
        if (isCafe) { const cf = S.cafeFront(g, FX(u + 0.4), FY(3.4), (w - 0.8) * m, 3.4 * m, m, r, { col: '#24372f' });
          cf.lamps.forEach(([px, py]) => lampsLocal.push([px / m, FH - py / m, 0.9, 1.0])); cf.bulbs.forEach(([px, py], i) => { if (i % 2 === 0) lampsLocal.push([px / m, FH - py / m, 0.25, 0.5]); }); }
        else { const dx = u + (r() > 0.5 ? 0.8 : w - 2.0), lp = S.doorW(g, FX(dx), FY(2.4), 1.1 * m, 2.4 * m, m, r, { col: S.PAL.door[k % 4], wall: col, lamp: r() > 0.35, transomLit: r() > 0.4 });
          if (lp) lampsLocal.push([lp[0] / m, FH - lp[1] / m, 0.6, 1.0]);
          const gw = Math.floor((w - 2.4) / 1.6); for (let c = 0; c < gw; c++) { const wx = (dx < u + w / 2 ? dx + 1.7 : u + 0.5) + c * 1.6; S.windowW(g, FX(wx), FY(2.9), 1.05 * m, 1.8 * m, m, r, { lit: r() > 0.4, wall: col, panes: [2, 2] }); } }
        S.drainpipe(g, FX(u + w - 0.12), FY(h - 0.2), FY(0), m);
        g.fillStyle = 'rgba(10,5,20,0.25)'; g.fillRect(FX(u + w) - 0.08 * m, FY(h), 0.08 * m, h * m);    // party-wall shadow
        u += w; k++; }
      // cool blue-hour ambient from the sky on the upper floors, darker street level
      g.fillStyle = S.rgba('#3c5aa8', 0.12); g.fillRect(0, 0, W, FY(6)); g.fillStyle = 'rgba(15,10,35,0.18)'; g.fillRect(0, FY(3.6), W, 3.6 * m);
    };
    const c = card(scene, L, FH, draw, { pos: [side * XW, FH / 2, ZN - L / 2], rot: [0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0], ppm: 120 });
    if (side > 0) c.scale.x = -1;    // canvas left = the near end on both sides
    lampsLocal.forEach(([u, y, rad, st]) => lights.push([side * (XW - 0.3), y, ZN - u, rad, st]));
  };
  facade(-1, 11, 9.5); facade(1, 23);

  // ---------------- floor: cobbled road, gutters, granite curbs, slab sidewalks, wet sheen + warm reflections of the lights
  { const m = 110, Wm = 2 * XW, r = K.rnd(5);
    card(scene, Wm, L, (g, W, H) => { const PX = x => (x + XW) * m, PY = z => (z - ZF) * m;
      const lightAt = (x, z) => { let s = 0; for (const [lx, , lz, rad, st] of lights) { const d2 = (x - lx) ** 2 + (z - lz) ** 2; s += st * rad / (0.6 + d2 * 0.35); } return Math.min(1, s); };
      g.fillStyle = '#1b1a24'; g.fillRect(0, 0, W, H);
      // road cobbles in rows across the street
      for (let z = ZF; z < ZN; z += 0.115) { let x = -CURB + 0.25 + r() * 0.05; while (x < CURB - 0.25) { const sw = 0.09 + r() * 0.07, col = S.PAL.stone[Math.floor(r() * 6)], lw = lightAt(x, z);
          const px = PX(x), py = PY(z), pw = sw * m - 2, ph = 0.115 * m - 2; g.fillStyle = S.shade(col, (r() - 0.5) * 0.15); g.beginPath(); g.roundRect(px, py, pw, ph, ph * 0.35); g.fill();
          g.fillStyle = `rgba(150,170,230,${0.12 + r() * 0.08})`; g.fillRect(px + 2, py + 1, pw - 4, Math.max(1, ph * 0.22));                                 // sky sheen on the wet top
          if (lw > 0.02) { g.fillStyle = `rgba(255,190,110,${lw * 0.65})`; g.beginPath(); g.roundRect(px, py, pw, ph, ph * 0.35); g.fill(); g.fillStyle = `rgba(255,230,170,${lw * 0.6})`; g.fillRect(px + 2, py + 1, pw - 4, Math.max(1, ph * 0.25)); }
          x += sw; } }
      // gutters (two rows of flat setts) + granite curbs with joints
      for (const sd of [-1, 1]) { for (let z = ZF; z < ZN; z += 0.3) { const x0 = sd < 0 ? -CURB : CURB - 0.25; g.fillStyle = S.shade('#5a5a6c', (r() - 0.5) * 0.2); g.fillRect(PX(x0) + 1, PY(z) + 1, 0.25 * m - 2, 0.3 * m - 2); }
        const cx0 = sd < 0 ? -CURB - 0.22 : CURB; g.fillStyle = S.PAL.curb; g.fillRect(PX(cx0), 0, 0.22 * m, H); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(PX(sd < 0 ? cx0 + 0.18 : cx0), 0, 0.04 * m, H);
        for (let z = ZF; z < ZN; z += 1.2) { g.fillStyle = '#4a4858'; g.fillRect(PX(cx0), PY(z), 0.22 * m, 3); }
        // sidewalk slabs + a strip of small setts along the house
        const s0 = sd < 0 ? -XW : CURB + 0.22, s1 = sd < 0 ? -CURB - 0.22 : XW;
        for (let z = ZF; z < ZN; z += 0.6) for (let x = s0; x < s1 - 0.01; x += 0.62) { const lw = lightAt(x, z); g.fillStyle = S.shade(S.PAL.slab, (r() - 0.5) * 0.12); g.fillRect(PX(x) + 2, PY(z) + 2, Math.min(0.6, s1 - x) * m - 4, 0.6 * m - 4);
          if (lw > 0.02) { g.fillStyle = `rgba(255,190,110,${lw * 0.55})`; g.fillRect(PX(x) + 2, PY(z) + 2, Math.min(0.6, s1 - x) * m - 4, 0.6 * m - 4); }
          if (r() > 0.93) { g.strokeStyle = 'rgba(20,15,30,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(PX(x) + r() * 40, PY(z) + 4); g.lineTo(PX(x) + 20 + r() * 40, PY(z) + 30 + r() * 30); g.lineTo(PX(x) + r() * 60, PY(z) + 0.55 * m); g.stroke(); } }   // cracks
      }
      // puddles reflecting the sky and a lamp, a manhole cover, fallen leaves
      for (const [px, pz, rw, rh] of [[0.6, 3.5, 0.9, 0.35], [-1.2, -6, 1.3, 0.4], [1.5, -14, 1.0, 0.3]]) { g.fillStyle = 'rgba(110,140,215,0.55)'; g.beginPath(); g.ellipse(PX(px), PY(pz), rw * m, rh * m, 0.1, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,210,150,0.5)'; g.beginPath(); g.ellipse(PX(px - 0.2), PY(pz), rw * 0.3 * m, rh * 0.25 * m, 0, 0, 7); g.fill(); }
      { const mx = PX(-0.4), my = PY(-1.5), mr = 0.33 * m; g.fillStyle = '#2a2833'; g.beginPath(); g.arc(mx, my, mr, 0, 7); g.fill(); g.strokeStyle = '#4a4858'; g.lineWidth = 4;
        for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(mx, my, mr * i / 4, 0, 7); g.stroke(); } for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + Math.cos(a) * mr, my + Math.sin(a) * mr); g.stroke(); } }
      for (let i = 0; i < 120; i++) { const lx = PX(-XW + r() * 2 * XW), lz = PY(ZF + r() * L); g.fillStyle = ['#b8642e', '#d49a3a', '#8a3e28'][i % 3]; g.beginPath(); g.ellipse(lx, lz, 0.05 * m, 0.025 * m, r() * 3, 0, 7); g.fill(); }
    }, { pos: [0, 0, ZN - L / 2], rot: [-Math.PI / 2, 0, 0], ppm: m }); }

  // ---------------- street furniture (cards facing the camera)
  const prop = (w, h, pos, fn, ppm = 260, rotY = 0) => card(scene, w, h, (g, W, H) => fn(g, W, H, ppm), { pos: [pos[0], h / 2, pos[1]], rot: [0, rotY, 0], ppm });
  const rp = K.rnd(9);
  const lantern = (x, y, z) => lights.push([x, y, z, 0.35, 0.6]);
  [[-3.65, 5.2], [-3.55, 2.6]].forEach(([x, z], i) => { prop(1.6, 1.1, [x, z], (g, W, H, m) => { S.bistroChair(g, W * 0.18, H, m, i ? '#2f7a5a' : '#e0662f'); const lp = S.bistroTable(g, W * 0.5, H, m, rp); S.bistroChair(g, W * 0.82, H, m, '#e0662f'); }); lantern(x, 0.85, z + 0.01); });
  prop(0.7, 1.0, [-3.1, 0.9], (g, W, H, m) => S.aBoard(g, W / 2, H, m));
  prop(0.8, 1.15, [3.9, 4.8], (g, W, H, m) => S.planter(g, W / 2, H, m, rp));
  [[3.75, 1.2, '#2d5a8a', true], [3.8, -0.6, '#8a2d3a', false], [3.75, -2.4, '#e8e0d0', true], [3.8, -4.6, '#2f6a4a', false], [3.8, -8, '#3a3a44', false]].forEach(([x, z, col, bk]) =>
    prop(1.6, 1.15, [x, z], (g, W, H, m) => S.bicycle(g, W * 0.18, H, m, rp, { col, basket: bk }), 240, -0.75));
  // overhead lamps hanging on wires across the street
  for (const z of [-9, -23]) { card(scene, 2 * XW, 1.6, (g, W, H) => { const m = W / (2 * XW); g.strokeStyle = '#141218'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0.1 * m); g.quadraticCurveTo(W / 2, 0.7 * m, W, 0.1 * m); g.stroke();
      g.fillStyle = '#1c1a22'; g.beginPath(); g.moveTo(W / 2 - 0.25 * m, 0.75 * m); g.lineTo(W / 2 + 0.25 * m, 0.75 * m); g.lineTo(W / 2 + 0.08 * m, 0.45 * m); g.lineTo(W / 2 - 0.08 * m, 0.45 * m); g.fill();
      g.fillStyle = '#fff4d0'; g.beginPath(); g.ellipse(W / 2, 0.76 * m, 0.16 * m, 0.05 * m, 0, 0, 7); g.fill(); }, { pos: [0, 6.6, z], ppm: 90 });
    lights.push([0, 5.9, z, 1.6, 1.6]); }

  // ---------------- glows (overlay, additive) for every light
  const glowTex = (rays) => (g, W, H) => { g.fillStyle = S.rgba('#ffc884', 1); const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(255,236,200,1)'); gr.addColorStop(0.12, 'rgba(255,200,130,0.55)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (rays) { g.strokeStyle = 'rgba(255,230,190,0.16)'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; g.lineWidth = i % 2 ? 2 : 4; g.beginPath(); g.moveTo(W / 2 - Math.cos(a) * W * 0.28, H / 2 - Math.sin(a) * H * 0.28); g.lineTo(W / 2 + Math.cos(a) * W * 0.28, H / 2 + Math.sin(a) * H * 0.28); g.stroke(); } } };
  const glows = []; for (const [x, y, z, rad, st] of lights) { const sz = rad * 2.2; glows.push(card(overlay, sz, sz, glowTex(rad > 1), { pos: [x, y, z], ppm: rad > 1 ? 60 : 50, overlay: true, depth: !!o.billboardGlows, opacity: Math.min(0.9, 0.35 * st + 0.15) })); }

  // ---------------- lit 2D characters: warm light from the lamps/windows nearby tints the figure and adds a rim on the lit side
  const lightAt = (x, z) => { let w = 0, dx = 0; for (const [lx, ly, lz, rad, st] of lights) { const d2 = (x - lx) ** 2 + (z - lz) ** 2, k = st * rad / (0.6 + d2 * 0.35); w += k; dx += k * Math.sign(lx - x); } return [Math.min(1, w), w > 1e-3 ? dx / w : 0]; };
  const ppl = [];   // every character: card, shadow, state, draw
  // rim: crisp back light (контровой) — [{dir: [dx, dy] screen direction toward the light, col, a, w (head radii)}]; a sharp band just inside the ink outline
  const person = ({ sM = 0.235, ppm = 420, opts, pos, sh = 1.1, rim = null, rotY = 0, offX = 0, top = 0 }) => {
    const KW = 2.6, KH = 2.2 + top * sM, sP = sM * ppm, y0 = (1.25 + top) * sP, soleY = y0 + (1 + 5.55 * 0.95 + 0.06) * sP, P = { opts, sM, light: [0, 0], phase: 0, rim, offX };
    let tc;
    let oc, rc; const lw = KW * ppm | 0, lh = KH * ppm | 0;
    P.draw = (g, W, H) => { oc = oc || new OffscreenCanvas(W, H); rc = rc || new OffscreenCanvas(W, H); const og = oc.getContext('2d'), rg2 = rc.getContext('2d');
      og.clearRect(0, 0, W, H); drawKiritoHoodie(og, W / 2 + P.offX * sP, y0, sP, Object.assign({ phase: P.phase, sM }, P.opts)); g.clearRect(0, 0, W, H); g.drawImage(oc, 0, 0);
      const [w, ldx] = P.light, OL = 0.075 * sP, d = OL * 1.0, sx = -Math.sign(ldx) * Math.min(1, Math.abs(ldx) * 1.5), sy = 0.35;
      if (w > 0.03) {   // rim strip = figure minus a copy shifted away from the light, moved inward past the ink outline
        rg2.globalCompositeOperation = 'source-over'; rg2.clearRect(0, 0, W, H); rg2.drawImage(oc, 0, 0); rg2.globalCompositeOperation = 'destination-out'; rg2.drawImage(oc, sx * d, sy * d);
        rg2.globalCompositeOperation = 'source-in'; rg2.fillStyle = `rgba(255,205,140,${Math.min(0.85, w * 1.1) * Math.min(1, Math.abs(ldx) * 1.5)})`; rg2.fillRect(0, 0, W, H);
        g.save(); g.globalCompositeOperation = 'source-atop'; if (!P.rim) g.drawImage(rc, sx * OL * 1.05, sy * OL * 1.05);
        const gr = g.createLinearGradient(ldx < 0 ? W * 0.35 : W * 0.65, 0, W / 2, 0); gr.addColorStop(0, `rgba(255,170,90,${0.28 * w * Math.abs(ldx)})`); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
      if (P.rim) { tc = tc || new OffscreenCanvas(W, H); const tg = tc.getContext("2d"), ins = OL * 0.55;
        for (const { dir, col, a = 1, w = 0.06 } of P.rim) { const n = Math.hypot(...dir) || 1, lx = dir[0] / n, ly = dir[1] / n, bw = w * sP;
          tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * ins, -ly * ins);                 // silhouette pushed away from the light by the outline width
          tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * (ins + bw), -ly * (ins + bw));                         // minus a copy pushed further: a band on the lit edge
          tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0);                                                        // keep it inside the figure
          tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.globalAlpha = a; tg.fillRect(0, 0, W, H); tg.globalAlpha = 1;
          g.drawImage(tc, 0, 0);
          tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * (ins + bw), -ly * (ins + bw));   // soft inner falloff: a wider, faint band
          tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * (ins + bw * 3.2), -ly * (ins + bw * 3.2));
          tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.globalAlpha = a * 0.22; tg.fillRect(0, 0, W, H); tg.globalAlpha = 1;
          g.drawImage(tc, 0, 0); } } };
    P.card = card(scene, KW, KH, P.draw, { pos: [pos[0], KH / 2 - (KH - soleY / ppm), pos[1]], ppm });
    P.shadow = card(scene, sh * sM / 0.235, 0.34 * sM / 0.235, (g, W, H) => { g.fillStyle = '#121019'; g.beginPath(); g.ellipse(W / 2, H / 2, W / 2 - 2, H / 2 - 2, 0, 0, 7); g.fill(); }, { pos: [pos[0], 0.012, pos[1]], rot: [-Math.PI / 2, 0, 0], ppm: 100 });
    P.place = (x, z) => { P.card.position.x = x; P.card.position.z = z; P.shadow.position.x = x + 0.04; P.shadow.position.z = z;
      const L0 = lightAt(x, z); P.light = L0; const w = L0[0]; P.card.material.uniforms.uTint.value.setRGB(K.lerp(0.78, 1.08, w), K.lerp(0.8, 0.94, w), K.lerp(0.98, 0.84, w)); P.card.userData.redraw(P.draw); };
    P.card.rotation.y = rotY; P.shadow.rotation.z = rotY;   // rotY: the card faces a camera looking along another axis (e.g. +x for a side view down the street)
    P.toWorld = ([px, py]) => { const v = new THREE.Vector3(px / ppm - KW / 2, KH / 2 - py / ppm, 0); P.card.updateMatrixWorld(); return P.card.localToWorld(v).toArray(); };   // canvas px -> world (card faces +z)
    ppl.push(P); return P; };
  const jacket = (h, pants = '#363b52') => ({ h, hL: S.shade(h, 0.22), hS: S.shade(h, -0.25), hD: S.shade(h, -0.42), lining: S.shade(h, -0.6), accent: h, fold: 'rgba(20,10,30,0.4)', rib: 'rgba(20,10,30,0.35)',
    pants, pantsL: S.shade(pants, 0.18), pantsS: S.shade(pants, -0.25), pantsD: S.shade(pants, -0.42), cel: 'rgba(30,12,40,0.32)' });
  // passers-by: the same stick-figure world (ball heads, no bolt, no badge), different clothes and sizes
  const pb = { noBolt: true, badge: false, bottom: 'pants', eyeStyle: 'dot', faceOver: { cut: 0.02, squint: 0.04, mouth: 'smirk' } };
  // walkers: each has its own gait; speed = stride x cadence, phase = distance / stride so feet stay planted
  const W_ = (sM, ppm, o, x0, z0, vx, vz, speed) => { const P = person({ sM, ppm, opts: { ...pb, pose: 'walk', ...o }, pos: [x0, z0] }); const st = strideLen(sM, P.opts);
    return { P, x0, z0, vx, vz, st, v: speed ?? st * (GAITS[o.gait || 'normal'].rate) }; };
  const walkers = (o.extras === false ? [] : [
    W_(0.232, 380, { back: true, gait: 'normal', col: jacket('#2f7a6a', '#4a3e34') }, 3.3, 6.5, 0, -1),                  // enters from the right edge, walks away (timed to never cross Kirito on screen)
    W_(0.225, 380, { turn: 0.25, gait: 'stroll', col: jacket('#c8463c', '#2b3346') }, -2.3, -13, 0, 1),                    // strolling toward us along the cobbles
    W_(0.24, 300, { back: true, gait: 'tired', col: jacket('#3a4a7a', '#2a2a30') }, -3.3, -8.5, 0, -1),                    // tired, going home
    W_(0.23, 240, { turn: -1, gait: 'normal', col: jacket('#e0a530', '#2e3040') }, 1.8, -18.5, -1, 0, 0.95),               // parent + kid crossing far away,
    W_(0.16, 300, { turn: -1, gait: 'bouncy', kid: true, col: jacket('#3f7fd0', '#30354a') }, 2.45, -18.7, -1, 0, 0.95),   // kid bounces to keep up
  ]).filter((w, i) => { const keep = !(o.skipWalkers || []).includes(i); if (!keep) { w.P.card.visible = false; w.P.shadow.visible = false; } return keep; });
  // two people chatting by a door on the left sidewalk, and someone on the phone further down on the right
  const standers = o.extras === false || o.noStanders ? [] : [
    person({ sM: 0.235, ppm: 340, opts: { ...pb, pose: 'talk', turn: 0.55, col: jacket('#d9d2c4', '#3a3530') }, pos: [-3.85, -6.2] }),
    person({ sM: 0.222, ppm: 340, opts: { ...pb, pose: 'pocket', turn: -0.6, col: jacket('#7a2e4a', '#262a38') }, pos: [-2.95, -6.0] }),
    person({ sM: 0.228, ppm: 260, opts: { ...pb, pose: 'phone', turn: -0.5, faceOver: { cut: 0.05, squint: 0.1, mouth: 'dash' }, col: jacket('#5a5a66', '#2a3040') }, pos: [3.7, -12] }),
  ];
  standers.forEach(P => P.place(P.card.position.x, P.card.position.z));

  // ---------------- air: dust/moths around the light, slow
  const ND = 160, r = K.rnd(17), DU = addParticles(ND, { col: '#ffe6c0', soft: 1, additive: true }), du = [];
  for (let i = 0; i < ND; i++) { const L0 = lights[Math.floor(r() * lights.length)]; du.push([L0[0] + (r() - 0.5) * 2, L0[1] + (r() - 0.5) * 1.5, L0[2] + (r() - 0.5) * 2, r() * 6.28, 0.008 + r() * 0.01]); }

  applyLook('night', { bars: 0.063, ca: 0, grain: 0.045, vig: 0.34, haze: 0.22, hazeCol: '#2d3f8a', hazeNear: 9, hazeFar: 46, soft: 0, rim: 0, dofRange: 0.07, dofAmt: 5.5, bloomWide: 0.5, sat: 1.1 });
  return { person, jacket, pb, lights, standers, walkers, update(t) {
    G.uTime.value = t;
    if (o.billboardGlows) for (const c of glows) c.quaternion.copy(camera.quaternion);   // side views: glow cards must face the camera (edge-on they read as bright lines)
    { // conversation script: A explains (talk / talk2 / point), B listens, then B answers with a shrug and talks; heads bob
      const [A, B] = standers; if (A && B) { const beat = Math.floor(t / 1.25), turnA = beat % 2 === 0, gA = ['talk', 'talk2', 'point'][Math.floor(beat / 2) % 3], gB = ['shrug', 'talk'][Math.floor(beat / 2) % 2];
      A.opts.pose = turnA ? gA : 'relaxed'; A.opts.gest = 0.5 + 0.5 * Math.sin(t * 5.1); A.opts.tilt = turnA ? 0.05 * Math.sin(t * 3.7) : 0.04;
      B.opts.pose = turnA ? 'pocket' : gB; B.opts.gest = 0.5 + 0.5 * Math.sin(t * 4.3 + 1); B.opts.tilt = turnA ? -0.04 + 0.03 * Math.sin(t * 1.9) : 0.05 * Math.sin(t * 3.3); }
      if (A && B) for (const P of standers) P.place(P.card.position.x, P.card.position.z); }
    for (const w of walkers) { const d = w.v * t; w.P.phase = ((d / w.st) + w.x0 * 0.37) % 1; w.P.place(w.x0 + w.vx * d, w.z0 + w.vz * d); }
    for (let i = 0; i < ND; i++) { const q = du[i]; DU.pos[i * 3] = q[0] + Math.sin(t * 0.6 + q[3]) * 0.25; DU.pos[i * 3 + 1] = q[1] + Math.sin(t * 0.4 + q[3] * 2) * 0.2; DU.pos[i * 3 + 2] = q[2]; DU.size[i] = q[4]; DU.alpha[i] = 0.3 + 0.3 * Math.sin(t * 2 + q[3] * 3); }
    DU.commit();
  } };
}
