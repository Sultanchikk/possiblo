// STUDY: 2D hoodie Kirito walking down an original small-town street at golden hour (2D cards at real depths + real camera move).
// Layers: sky (z -40), hazy skyline (z -20), shop/house facades (z -2.6), lamps + trees (z -1.9), sidewalk/curb/road as a real floor,
// Kirito card (z -0.6) redrawn every frame with the walk cycle, foreground bollard + tree (z 2.6, DOF-blurred). No brands, no text.
import * as K from '/core/kit.js'; import { card, rr, fillRR, shadowed, vgrad, rgrad, grain } from '/scenes/lib/flat2d.js';
import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; const { THREE } = K;

const P = { skyT: '#6f6aa8', skyM: '#e79a8a', skyB: '#ffd29a', sun: '#fff1c8', far: '#a27fa6', farS: '#8f6d98',
  facades: ['#e9b48f', '#c96f5b', '#7fa7a0', '#efd9b4', '#b98aa8', '#e0915f', '#8fa3c7'], trim: '#fbeede', shade: 'rgba(60,30,70,0.28)',
  glass: '#3c3352', glassLit: '#ffcf8a', awnA: '#d9554c', awnB: '#f7e9da', awnC: '#3f7f78', door: '#5b3b4c', walk: '#d8b9a3', walkS: '#c3a08d',
  curb: '#efe2d4', road: '#5d5470', roadS: '#4f4762', line: '#f5e6c8', tree: '#5f8f5c', treeS: '#456f48', treeL: '#80ad6f', trunk: '#6b4a45', post: '#3a3150', lamp: '#ffe7b0' };

export async function build(E) {
  const { scene, camera, G, GLOW, INK, addParticles, addBeams, applyLook, overlay } = E; const r = K.rnd(7);
  INK.on = false; GLOW.thresh = 0.72; GLOW.amount = 0.7; GLOW.tint = K.hex('#ffd9a8'); G.uSunI.value = 0;

  // ---- sky
  card(scene, 70, 34, (g, W, H) => { g.fillStyle = vgrad(g, 0, H, P.skyT, P.skyB); g.fillRect(0, 0, W, H);
    g.fillStyle = vgrad(g, H * 0.35, H * 0.85, 'rgba(231,154,138,0)', 'rgba(231,154,138,0.7)'); g.fillRect(0, 0, W, H);
    g.fillStyle = rgrad(g, W * 0.28, H * 0.66, H * 0.5, 'rgba(255,241,200,0.95)', 'rgba(255,241,200,0)'); g.fillRect(0, 0, W, H);
    g.fillStyle = P.sun; g.beginPath(); g.arc(W * 0.28, H * 0.66, H * 0.045, 0, 7); g.fill();
    for (let i = 0; i < 9; i++) { const cx = r() * W, cy = H * (0.15 + r() * 0.35), cw = W * (0.06 + r() * 0.08); g.fillStyle = `rgba(255,214,200,${0.25 + r() * 0.2})`;
      for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(cx + (j - 1.5) * cw * 0.35, cy - (j % 2) * cw * 0.05, cw * 0.32, cw * 0.09, 0, 0, 7); g.fill(); } }
  }, { pos: [0, 9, -40], ppm: 20 });

  // ---- far skyline (hazy)
  card(scene, 48, 12, (g, W, H) => { const m = W / 48; let x = 0;
    while (x < W) { const w = (1.2 + r() * 2.6) * m, h = (2.5 + r() * 7) * m; g.fillStyle = r() > 0.5 ? P.far : P.farS; g.fillRect(x, H - h, w, h);
      if (r() > 0.6) { g.fillRect(x + w * 0.4, H - h - m * 0.8, w * 0.15, m * 0.8); }
      g.fillStyle = 'rgba(255,220,170,0.35)'; for (let k = 0; k < 6; k++) if (r() > 0.55) g.fillRect(x + r() * (w - m * 0.3), H - h + r() * (h - m), m * 0.22, m * 0.3);
      x += w + r() * 0.3 * m; }
    g.fillStyle = vgrad(g, 0, H, 'rgba(255,200,170,0)', 'rgba(255,200,170,0.45)'); g.fillRect(0, 0, W, H);
  }, { pos: [0, 6, -20], ppm: 40 });

  // ---- facades row (z = -2.6): houses and small shops with awnings, lit windows, plants, AC units
  const FW = 30, FH = 10, Fz = -2.6, fppm = 120, FX = x => (x + FW / 2) * fppm, FY = y => (FH - y) * fppm;
  card(scene, FW, FH, (g, W, H) => { let x = -FW / 2, k = 0;
    while (x < FW / 2) { const w = 3 + r() * 2.2, h = 5.2 + r() * 3.4, col = P.facades[k++ % P.facades.length];
      shadowed(g, () => { g.fillStyle = col; g.fillRect(FX(x), FY(h), w * fppm, h * fppm); }, { dx: 10, dy: 0, blur: 30, col: 'rgba(60,30,70,0.35)' });
      g.fillStyle = P.shade; g.fillRect(FX(x + w * 0.82), FY(h), w * 0.18 * fppm, h * fppm);                        // side shade
      g.fillStyle = P.trim; g.fillRect(FX(x) - 6, FY(h) - 10, w * fppm + 12, 22);                                     // cornice
      // shopfront
      const shop = r() > 0.35; if (shop) { const sw = w * 0.86, sx = x + w * 0.07;
        fillRR(g, FX(sx), FY(2.6), sw * fppm, 2.6 * fppm, 8, '#4a3a55');
        g.fillStyle = vgrad(g, FY(2.4), FY(0.2), '#ffd79a', '#f2a15f'); g.fillRect(FX(sx + 0.12), FY(2.35), (sw * 0.62) * fppm, 2.1 * fppm);   // warm lit window
        g.fillStyle = 'rgba(80,40,60,0.35)'; for (let q = 0; q < 3; q++) g.fillRect(FX(sx + 0.3 + q * 0.5), FY(1.2), 0.3 * fppm, 0.9 * fppm);   // shelves inside
        fillRR(g, FX(sx + sw * 0.72), FY(2.3), sw * 0.22 * fppm, 2.3 * fppm, 6, P.door); g.fillStyle = P.glassLit; g.fillRect(FX(sx + sw * 0.75), FY(2.1), sw * 0.16 * fppm, 0.7 * fppm);
        // striped awning
        const aw = r() > 0.5 ? P.awnA : P.awnC; shadowed(g, () => { g.beginPath(); g.moveTo(FX(sx - 0.1), FY(3.1)); g.lineTo(FX(sx + sw + 0.1), FY(3.1)); g.lineTo(FX(sx + sw + 0.2), FY(2.55)); g.lineTo(FX(sx - 0.2), FY(2.55)); g.closePath(); g.fillStyle = aw; g.fill(); }, { dy: 14 });
        g.save(); g.beginPath(); g.moveTo(FX(sx - 0.1), FY(3.1)); g.lineTo(FX(sx + sw + 0.1), FY(3.1)); g.lineTo(FX(sx + sw + 0.2), FY(2.55)); g.lineTo(FX(sx - 0.2), FY(2.55)); g.closePath(); g.clip();
        g.fillStyle = P.awnB; for (let q = 0; q < 14; q++) if (q % 2) g.fillRect(FX(sx - 0.2 + q * (sw + 0.4) / 14), FY(3.1), (sw + 0.4) / 14 * fppm, 0.6 * fppm); g.restore();
        for (let q = 0; q < 8; q++) { g.fillStyle = q % 2 ? P.awnB : aw; g.beginPath(); g.arc(FX(sx - 0.15 + (q + 0.5) * (sw + 0.3) / 8), FY(2.55), (sw + 0.3) / 16 * fppm, 0, Math.PI); g.fill(); }
        // blank sign board with a simple icon (cup / bread / flower), no text
        const ic = Math.floor(r() * 3); fillRR(g, FX(sx + sw * 0.3), FY(3.75), sw * 0.4 * fppm, 0.5 * fppm, 10, P.trim); g.fillStyle = aw; const icx = FX(sx + sw * 0.5), icy = FY(3.5);
        if (ic === 0) { fillRR(g, icx - 22, icy - 16, 36, 34, 6, aw); g.strokeStyle = aw; g.lineWidth = 7; g.beginPath(); g.arc(icx + 18, icy, 10, -1.4, 1.4); g.stroke(); }
        else if (ic === 1) { g.beginPath(); g.ellipse(icx, icy, 40, 18, 0, 0, 7); g.fill(); g.strokeStyle = P.trim; g.lineWidth = 5; for (let q = -1; q <= 1; q++) { g.beginPath(); g.moveTo(icx + q * 18 - 6, icy - 10); g.lineTo(icx + q * 18 + 6, icy + 10); g.stroke(); } }
        else { for (let q = 0; q < 5; q++) { const a = q * 1.256; g.beginPath(); g.arc(icx + Math.cos(a) * 14, icy + Math.sin(a) * 14, 11, 0, 7); g.fill(); } g.fillStyle = P.trim; g.beginPath(); g.arc(icx, icy, 8, 0, 7); g.fill(); }
      } else { fillRR(g, FX(x + w * 0.38), FY(2.4), w * 0.24 * fppm, 2.4 * fppm, 8, P.door); g.fillStyle = P.trim; g.fillRect(FX(x + w * 0.34), FY(2.55), w * 0.32 * fppm, 0.15 * fppm); }
      // upper windows (some lit), sills, a balcony now and then
      const rows = Math.floor((h - 3.6) / 1.5), cols = Math.max(2, Math.floor(w / 1.25));
      for (let ry = 0; ry < rows; ry++) for (let cx = 0; cx < cols; cx++) { const wx = x + (cx + 0.5) * w / cols - 0.36, wy = 4.1 + ry * 1.5, lit = r() > 0.62;
        fillRR(g, FX(wx) - 6, FY(wy + 0.95) - 6, 0.72 * fppm + 12, 0.95 * fppm + 12, 6, P.trim);
        g.fillStyle = lit ? vgrad(g, FY(wy + 0.95), FY(wy), '#ffe2a8', '#f4a868') : vgrad(g, FY(wy + 0.95), FY(wy), '#4b4063', P.glass); g.fillRect(FX(wx), FY(wy + 0.95), 0.72 * fppm, 0.95 * fppm);
        g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(FX(wx), FY(wy + 0.95)); g.lineTo(FX(wx + 0.25), FY(wy + 0.95)); g.lineTo(FX(wx), FY(wy + 0.55)); g.fill();
        g.fillStyle = P.trim; g.fillRect(FX(wx) - 10, FY(wy) - 2, 0.72 * fppm + 20, 14);
        if (!lit && r() > 0.7) { g.fillStyle = '#9fb7b0'; g.fillRect(FX(wx + 0.06), FY(wy - 0.05), 0.6 * fppm, 0.22 * fppm); }       // AC unit
        if (r() > 0.75) for (let q = 0; q < 5; q++) { g.fillStyle = q % 2 ? P.tree : P.treeL; g.beginPath(); g.arc(FX(wx + 0.1 + q * 0.13), FY(wy + 0.08), 14, 0, 7); g.fill(); }   // window plants
      }
      x += w;
    }
    g.fillStyle = vgrad(g, 0, H, 'rgba(255,210,170,0.0)', 'rgba(255,190,150,0.12)'); g.fillRect(0, 0, W, H); grain(g, W, H, 0.03, 4);
  }, { pos: [0, FH / 2, Fz], ppm: fppm });

  // ---- floor: sidewalk tiles, curb, road with a dashed centre line (one flat card on the ground)
  const GW = 40, GD = 14, Gz0 = -2.6, gppm = 60;
  card(scene, GW, GD, (g, W, H) => { const Z = z => (z - Gz0) * gppm;
    g.fillStyle = P.walk; g.fillRect(0, 0, W, Z(0.9)); g.strokeStyle = P.walkS; g.lineWidth = 3;
    for (let z = Gz0; z < 0.9; z += 0.6) { g.beginPath(); g.moveTo(0, Z(z)); g.lineTo(W, Z(z)); g.stroke(); } for (let x = 0; x < W; x += 0.6 * gppm) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, Z(0.9)); g.stroke(); }
    g.fillStyle = P.curb; g.fillRect(0, Z(0.9), W, 0.22 * gppm); g.fillStyle = 'rgba(60,30,70,0.25)'; g.fillRect(0, Z(1.12), W, 0.08 * gppm);
    g.fillStyle = vgrad(g, Z(1.2), H, P.roadS, P.road); g.fillRect(0, Z(1.2), W, H - Z(1.2));
    g.fillStyle = P.line; for (let x = 0; x < W; x += 3 * gppm) g.fillRect(x, Z(5.0), 1.6 * gppm, 0.14 * gppm);
    g.fillStyle = 'rgba(255,230,190,0.18)'; g.fillRect(0, 0, W, Z(0.9));                                                         // warm light on the pavement
    grain(g, W, H, 0.04, 5);
  }, { pos: [0, 0, Gz0 + GD / 2], rot: [-Math.PI / 2, 0, 0], ppm: gppm });

  // ---- lamps + trees along the sidewalk (z = -1.9), halos on the overlay
  const lampXs = [-10, -5, 0, 5, 10, 15], treeXs = [-7.5, -2.5, 2.5, 7.5, 12.5];
  for (const lx of lampXs) {
    card(scene, 1.2, 4.4, (g, W, H) => { const m = W / 1.2; g.fillStyle = P.post; fillRR(g, W / 2 - 0.05 * m, 0.55 * m, 0.1 * m, H, 6, P.post); fillRR(g, W / 2 - 0.12 * m, H - 0.4 * m, 0.24 * m, 0.4 * m, 6, P.post);
      g.fillStyle = P.post; g.beginPath(); g.moveTo(W / 2 - 0.3 * m, 0.55 * m); g.lineTo(W / 2 + 0.3 * m, 0.55 * m); g.lineTo(W / 2 + 0.18 * m, 0.2 * m); g.lineTo(W / 2 - 0.18 * m, 0.2 * m); g.closePath(); g.fill();
      g.fillStyle = P.lamp; g.beginPath(); g.ellipse(W / 2, 0.6 * m, 0.22 * m, 0.08 * m, 0, 0, 7); g.fill(); }, { pos: [lx, 2.2, -1.9], ppm: 120 });
    card(overlay, 2.4, 2.4, (g, W, H) => { g.fillStyle = rgrad(g, W / 2, H / 2, W / 2, 'rgba(255,214,150,0.9)', 'rgba(255,214,150,0)'); g.fillRect(0, 0, W, H); }, { pos: [lx, 3.85, -1.85], ppm: 60, overlay: true, opacity: 0.55 });
  }
  const treeCard = (tx, z, sc, seed) => { const rr2 = K.rnd(seed); card(scene, 3.2 * sc, 5 * sc, (g, W, H) => { const m = W / 3.2;
      shadowed(g, () => fillRR(g, W / 2 - 0.13 * m, H - 2.4 * m, 0.26 * m, 2.4 * m, 10, P.trunk), { dx: 8, dy: 0 });
      const blobs = []; for (let i = 0; i < 16; i++) blobs.push([W / 2 + (rr2() - 0.5) * 2.2 * m, H - (2.6 + rr2() * 2.0) * m, (0.45 + rr2() * 0.45) * m]);
      shadowed(g, () => { g.fillStyle = P.treeS; for (const [bx, by, br] of blobs) { g.beginPath(); g.arc(bx, by, br, 0, 7); g.fill(); } }, { dy: 18, blur: 30 });
      g.fillStyle = P.tree; for (const [bx, by, br] of blobs) { g.beginPath(); g.arc(bx - br * 0.12, by - br * 0.12, br * 0.82, 0, 7); g.fill(); }
      g.fillStyle = P.treeL; for (const [bx, by, br] of blobs.slice(0, 8)) { g.beginPath(); g.arc(bx - br * 0.3, by - br * 0.3, br * 0.4, 0, 7); g.fill(); }
    }, { pos: [tx, 2.5 * sc, z], ppm: 110 }); };
  treeXs.forEach((tx, i) => treeCard(tx, -2.0, 0.78, 30 + i));
  // ---- foreground (blurred): a bollard and a tree trunk edge
  treeCard(4.6, 2.6, 1.15, 77);
  card(scene, 0.5, 1.1, (g, W, H) => { fillRR(g, W * 0.2, H * 0.12, W * 0.6, H * 0.88, 14, '#463b5c'); g.fillStyle = '#f2c46a'; g.fillRect(W * 0.2, H * 0.28, W * 0.6, H * 0.08); fillRR(g, W * 0.15, 0, W * 0.7, H * 0.16, 14, '#564a6e'); }, { pos: [2.9, 0.55, 2.2], ppm: 200 });

  // ---- Kirito (2D card, walk cycle redrawn every frame) + soft contact shadow on the ground
  const KW = 2.6, KH = 2.2, kppm = 420, sM = 0.235 /* metres per head radius */, sP = sM * kppm, y0 = 1.25 * sP, soleY = y0 + (1 + 5.55 * 0.95 + 0.06) * sP;
  const KZ = -0.6, kcY = soleY / kppm - KH / 2 + 0.0; let phase = 0;
  const drawK = (g, W, H) => drawKiritoHoodie(g, W / 2, y0, sP, { pose: 'walk', phase, turn: 1, bottom: 'pants', face: 'level' });
  const kir = card(scene, KW, KH, drawK, { pos: [0, KH / 2 - kcY + KH / 2 - KH / 2, KZ], ppm: kppm });
  kir.position.y = KH / 2 - (KH - soleY / kppm) + 0.0; // sole pixel row lands on y = 0
  const shadow = card(scene, 1.2, 0.36, (g, W, H) => { g.fillStyle = '#b99481'; g.beginPath(); g.ellipse(W / 2, H / 2, W / 2 - 2, H / 2 - 2, 0, 0, 7); g.fill(); },
    { pos: [0, 0.01, KZ], rot: [-Math.PI / 2, 0, 0], ppm: 100 });
  shadow.material.uniforms && null;

  // ---- light + air
  addBeams([{ from: [-9, 7, -6], to: [-1, 0, 1], r0: 0.8, r1: 2.6 }, { from: [-11, 7.5, -5], to: [-4, 0, 1.5], r0: 0.6, r1: 2.0 }], { col: '#ffdcae', intensity: 0.16 });
  const ND = 140, DU = addParticles(ND, { col: '#fff0d0', soft: 1, additive: true }), du = [];
  for (let i = 0; i < ND; i++) du.push([-6 + r() * 12, 0.3 + r() * 3.2, -1.8 + r() * 3.6, r() * 6.28, 0.006 + r() * 0.008]);

  applyLook('warm', { bars: 0.063, ca: 1.8, grain: 0.04, vig: 0.3, haze: 0.12, hazeCol: [1.0, 0.82, 0.7], hazeNear: 6, hazeFar: 40, soft: 0, rim: 0, dofRange: 0.08, dofAmt: 8, bloomWide: 0.4 });
  const L = E.LOOK, hp = new THREE.Vector3();
  const FR = 120, speed = 4.5 * sM;   // metres per walk cycle (feet do not slide)

  return { frames: FR, update(f) {
    const t = f / 30; G.uTime.value = t; phase = (t % 1);
    const kx = -2.4 + speed * t; kir.position.x = kx; shadow.position.x = kx + 0.05; kir.userData.redraw(drawK);
    // camera: tracking truck that lags slightly behind Kirito, gentle push-in (parallax between the layers)
    const e = K.ease(f / (FR - 1)), cx = kx - 0.55 + 0.1 * e;
    camera.fov = K.lerp(33, 29, e); camera.updateProjectionMatrix();
    camera.position.set(cx, 1.3, K.lerp(7.4, 6.9, e)); camera.lookAt(cx + 0.45, 1.55, KZ); camera.updateMatrixWorld();
    hp.set(kx, 1.4, KZ).project(camera); L.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
    for (let i = 0; i < ND; i++) { const q = du[i]; DU.pos[i * 3] = q[0] + Math.sin(t * 0.3 + q[3]) * 0.15; DU.pos[i * 3 + 1] = q[1] + ((t * 0.05 + q[3]) % 0.4); DU.pos[i * 3 + 2] = q[2]; DU.size[i] = q[4]; DU.alpha[i] = 0.35 + 0.3 * Math.sin(t * 1.3 + q[3] * 3); }
    DU.commit();
  } };
}
