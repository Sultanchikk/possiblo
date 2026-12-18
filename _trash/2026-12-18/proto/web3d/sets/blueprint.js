// sets/blueprint.js: set `blueprint` (film absorb_touch, c04_s020, the film's one blueprint in chunks 4-5; helper bx-sets).
// One look with the channel device: it draws on FX.blueprint (lib/fx.js, bx-fx) and is the same drawing as bx-fx's test shotI
// (scenes/fx_devices.js), moved here so chunk 4 includes it instead of copying it.
// Use in a chunk scene (FX loaded as lib/fx.js says):   //#include sets/blueprint.js
//   in renderFrame, for the blueprint shot (k = seconds since the shot starts, 0..about 4):  blueprintQuench(FX, k);  (draws the whole frame: paper + drawing + sticker)
//   options: blueprintQuench(FX, k, { sticker: false }) when the chunk places the sticker itself; { dur } stretches the draw-on (default 3.4 s).
// Story: a hot steel bar dunked fast: the shell lines go dark and squeeze, the core stays drawn hot, cracks run open from the inside out.
// The 0.6 s freeze for the sticker is the chunk's story-time warp (FX.holdWarp), not drawn here.
function blueprintQuench(FX, k, o = {}) {
  const bp = FX.blueprint(k, { t0: 0, title: 'STEEL · QUENCH', sub: 'SECTION A-A' });
  const cx = 640, cy = 560, R = 290, u = k / (o.dur || 3.4);
  bp.label('BAR, SECTION A-A', cx, 150, ss(u * 6), { size: 40 });
  bp.circle(cx, cy, R, ss(u * 4), { w: 6 }); bp.circle(cx, cy, R * 0.62, ss(u * 4 - 0.4), { dash: [16, 12], w: 3 });
  const cool = ss((u - 0.25) * 4);
  // shell: dark, thick, squeezing arrows inward
  bp.circle(cx, cy, R - 18, cool, { w: 30, color: 'rgba(10,25,70,0.85)' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2, x0 = cx + Math.cos(a) * (R + 90), y0 = cy + Math.sin(a) * (R + 90), x1 = cx + Math.cos(a) * (R + 20), y1 = cy + Math.sin(a) * (R + 20); bp.arrow(x0, y0, x1, y1, ss((u - 0.3) * 5 - i * 0.05), { w: 4 }); }
  // core: still hot (warm glow line)
  const hot = '#ffb060'; bp.circle(cx, cy, R * 0.55, ss((u - 0.2) * 4), { color: hot, glow: '#ff7a20', w: 7 });
  bp.label('CORE: STILL HOT', cx, cy, ss((u - 0.35) * 5), { color: hot, glow: '#ff7a20', size: 32 });
  bp.label('SHELL: COLD, SHRINKS', cx, cy + R + 130, ss((u - 0.4) * 5), { size: 32 });
  // cracks from the inside out
  const cr = ss((u - 0.6) * 3.5); const r = rng(77);
  for (let j = 0; j < 4; j++) { const a0 = j * 1.6 + 0.5; const pts = [[cx + Math.cos(a0) * R * 0.5, cy + Math.sin(a0) * R * 0.5]]; let a = a0; for (let s = 1; s <= 7; s++) { a += (r() - 0.5) * 0.4; const rr = R * (0.5 + s * 0.075); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } bp.line(pts, cr, { w: 5, color: '#ffffff' }); }
  // side view: bar dunked in the barrel
  const bx = 1420, by = 430; bp.rect(bx - 170, by + 60, 340, 320, ss(u * 4)); bp.line([[bx - 170, by + 150], [bx + 170, by + 150]], ss(u * 4 - 0.5), { dash: [10, 10], w: 3 });
  bp.rect(bx - 22, by - 120 + 140 * ss((u - 0.15) * 4), 44, 300, ss(u * 4 - 0.3), { w: 5 });
  for (let i = 0; i < 9; i++) { const yy = by + 160 + ((k * 120 + i * 40) % 200); bp.circle(bx + Math.sin(i * 2.1) * 60, yy, 6 + (i % 3) * 3, ss((u - 0.3) * 5), { w: 2 }); }
  bp.dim(bx - 170, by + 420, bx + 170, by + 420, 'WATER 20 °C', ss((u - 0.2) * 4));
  if (o.sticker !== false) FX.sticker(k, { t0: 2.2, t1: 4.0, big: 'TOO FAST = CRACK', cap: 'surface hardens before the core', at: [1420, 190], ang: 0.07, w: 700 });
}
