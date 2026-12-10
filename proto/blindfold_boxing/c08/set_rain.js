// =================== c08 set: street_rain (the gym's own street, late night, heavy rain) ===================
// Built over the lead's approved c02 set (set_gym_ext.js: laundromat, NANA'S BOXING, ONE HOUR CLEANERS with its striped awning).
// Clutter list for the rain version (from how a wet night street looks):
//  night: sky and far city pushed to deep blue-black, lit windows only; the laundromat still glowing (open till 11), fascia buzzing;
//  sodium street lamp (warm orange pool) replacing the cool blue hour; a warm cone of rain visible inside the lamp light;
//  wet pavement: dark mirror sheen, long vertical smeared reflections of every light (window, fascia, sign lamps, lamp head),
//    reflections of the figures (flipped, blurred, broken by ripples), puddles with ring ripples, splash crowns on the slabs;
//  the awning of the cleaners: a dry patch under it, a curtain of drips from its front edge, a stream from the drainpipe;
//  rain: three depth layers of streaks (far fine and dim, mid, near thick out-of-focus), lit warm in the lamp cone, cold elsewhere;
//  mist: low wet haze over the kerb, light bloom on every source;
//  live: car headlight sweep (from the base set) + its hiss on the wet road, a gust shifting the rain angle, drips, ripples.
// API
//  rainBG(ctx, t, o)   the base street + night/wet grade + reflections (call before the figures). o: as gymExtBG; o.dark 0..1 (default 1)
//  rainRefl(ctx, figs, t)  wet-pavement reflections of the figures (call after rainBG, before drawFigs)
//  rainFG(ctx, t, o)   base street foreground + rain layers + drips + mist (call after the figures). o.rain 0..1 (default 1), o.near 0..1
//  rainLight()         LIT for the wet sodium night
// World (same as c02 street): pavement y 900, facade base 860, kerb 1010; awning of the cleaners x ~ -420..300, edge y ~ 255;
//  the brick pier between cleaners and laundromat x ~ 330..470 (the wet wall); lamp post at world x ~ 150 (FG, par 1.15).
const RAIN = { awn: { x0: -430, x1: 300, y: 262 }, pier: { x0: 320, x1: 470 }, lamp: { x: 140, y: 120 } };

function rainLight() { Object.assign(LIT, { lamp: { x: RAIN.lamp.x, y: RAIN.lamp.y }, rays: 0, key: [255, 170, 90], rim: [255, 190, 120], backL: [120, 150, 255], backR: [255, 150, 70], backK: 0.8, falloff: 0.8 }); }

function rainBG(ctx, t, o = {}) {
  gymExtBG(ctx, t, Object.assign({ flicker: 0.6 }, o)); const dk = o.dark ?? 1;
  camSet(ctx, 1);
  // night: everything down to blue-black (the sky the most); the lit glass and signs are holes in the mask (they keep their glow)
  const HOLES = [[470, 305, 1250, 815], [1285, 330, 1425, 815], [426, 176, 1696, 276], [540, -60, 1540, 120]];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.beginPath(); ctx.rect(-3000, -1400, 7000, 3200);
  for (const [a, b, c, d] of HOLES) { ctx.moveTo(a, b); ctx.lineTo(a, d); ctx.lineTo(c, d); ctx.lineTo(c, b); ctx.closePath(); }
  ctx.fillStyle = grad(ctx, 0, -900, 0, 1300, [[0, `rgba(26,30,62,${dk})`], [0.45, `rgba(66,70,112,${dk})`], [0.62, `rgba(112,110,142,${dk})`], [1, `rgba(56,60,92,${dk})`]]);
  ctx.fill('evenodd'); ctx.fillStyle = 'rgba(225,212,205,1)'; for (const [a, b, c, d] of HOLES) ctx.fillRect(a, b, c - a, d - b); ctx.restore();
  // warm spill from the window onto the wet facade and the air in front of it
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  gxRad(ctx, 860, 600, 620, [[0, 'rgba(255,170,90,.10)'], [1, 'rgba(255,170,90,0)']], 0.8);
  // sodium pool under the street lamp (front-left)
  gxRad(ctx, RAIN.lamp.x, 905, 560, [[0, 'rgba(255,140,50,.30)'], [0.5, 'rgba(255,120,40,.10)'], [1, 'rgba(255,110,30,0)']], 0.3);
  gxRad(ctx, RAIN.lamp.x + 40, 520, 520, [[0, 'rgba(255,150,60,.10)'], [1, 'rgba(255,150,60,0)']], 1.1);
  ctx.restore();
  // wet pavement: dark mirror + smeared vertical reflections of the lights
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,74,100,.55)'; ctx.fillRect(-3000, 862, 7000, 800); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-3000, 864, 7000, 800); ctx.clip(); ctx.globalCompositeOperation = 'screen';
  ctx.filter = 'blur(7px)';
  const smear = (x0, x1, col, a, len) => { const gg = ctx.createLinearGradient(0, 864, 0, 864 + len); gg.addColorStop(0, `rgba(${col},${a})`); gg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gg; ctx.fillRect(x0, 864, x1 - x0, len); };
  const r = rng(808); for (let k = 0; k < 14; k++) { const x = 480 + k * 55 + r() * 20; smear(x, x + 30 + r() * 20, '255,205,140', 0.14 + 0.06 * Math.sin(t * 3 + k), 230 + r() * 120); }
  smear(540, 1540, '255,236,190', 0.12, 120); smear(RAIN.lamp.x - 18, RAIN.lamp.x + 18, '255,160,70', 0.5, 420);
  smear(1500, 1640, '120,200,140', 0.10, 160);   // the green door
  ctx.filter = 'none';
  // ripple rings in the puddles
  for (let k = 0; k < 26; k++) { const rr = rng(900 + k), x = -500 + rr() * 2600, y = 880 + rr() * 300, ph = (t * (0.9 + rr()) + rr()) % 1;
    ctx.strokeStyle = `rgba(255,220,180,${0.35 * (1 - ph)})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y, 4 + 26 * ph, (4 + 26 * ph) * 0.22, 0, 0, 7); ctx.stroke(); }
  ctx.restore();
  // dry patch under the awning (lighter, no sheen)
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,230,200,.35)'; ctx.fillRect(RAIN.awn.x0, 864, RAIN.awn.x1 - RAIN.awn.x0, 70); ctx.restore();
  // wet brick: dark streaks running down the pier (the wall he will hit)
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; const r2 = rng(77); for (let k = 0; k < 9; k++) { const x = RAIN.pier.x0 + r2() * (RAIN.pier.x1 - RAIN.pier.x0); ctx.fillStyle = 'rgba(40,40,60,.35)'; ctx.fillRect(x, 200 + r2() * 200, 6 + r2() * 8, 660); } ctx.restore();
}

// figure reflections on the wet pavement: draw the figures into a buffer, flip about their feet, blur and break with ripples
let RAIN_BUF = null;
function rainRefl(ctx, figs, t, a = 0.32) {
  if (!figs.length) return; if (!RAIN_BUF) { RAIN_BUF = document.createElement('canvas'); RAIN_BUF.width = W; RAIN_BUF.height = H; }
  const b = RAIN_BUF.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, W, H);
  for (const F of figs) { const c = Object.assign({}, F, { shadow: false, ao: 0 }); drawFigs(b, [c], t, { rays: false, relight: false, shadowA: 0 }); }
  const fy = worldToScreen(0, 900, 1).y;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, fy + 2, W, H); ctx.clip();
  ctx.globalAlpha = a; ctx.filter = 'blur(3px) brightness(0.7) saturate(0.8)';
  for (let s = 0; s < 8; s++) {   // horizontal slices with a ripple wobble
    const y0 = fy + s * 40, wob = Math.sin(t * 5 + s * 1.7) * 4;
    ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, 40); ctx.clip(); ctx.translate(wob, 2 * fy); ctx.scale(1, -1); ctx.drawImage(RAIN_BUF, 0, 0); ctx.restore(); }
  ctx.restore();
}

function rainStreaks(ctx, t, n, len, w, speed, alpha, seed, slant, blur = 0) {
  const r = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (blur) ctx.filter = `blur(${blur}px)`; ctx.lineCap = 'round';
  const lp = worldToScreen(RAIN.lamp.x, RAIN.lamp.y, 1);
  for (let i = 0; i < n; i++) { const x0 = r() * (W + 400) - 200, ph = r(), y = ((t * speed / H + ph) % 1) * (H + len * 2) - len, x = x0 + slant * y;
    const inLamp = Math.max(0, 1 - Math.abs(x - lp.x - (y - lp.y) * 0.45) / 520) * (y > lp.y ? 1 : 0);
    ctx.strokeStyle = inLamp > 0.05 ? `rgba(255,${190 + 40 * (1 - inLamp)},${130 + 80 * (1 - inLamp)},${alpha * (1 + 1.4 * inLamp)})` : `rgba(190,205,235,${alpha})`;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + slant * len, y + len); ctx.stroke(); }
  ctx.restore();
}

function rainFG(ctx, t, o = {}) {
  gymExtFG(ctx, t, Object.assign({ noHydrant: false }, o)); const k = o.rain ?? 1;
  // drips from the awning edge (a bead curtain) and splash crowns below it
  camSet(ctx, 1); ctx.save(); const r = rng(55);
  for (let i = 0; i < 28; i++) { const x = RAIN.awn.x0 + 10 + i * (RAIN.awn.x1 - RAIN.awn.x0 - 20) / 27 + r() * 6, ph = (t * (1.3 + r() * 0.5) + r()) % 1, y = RAIN.awn.y + ph * (900 - RAIN.awn.y);
    ctx.strokeStyle = 'rgba(220,230,255,.55)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 26); ctx.stroke();
    const sp = ((t * (1.3 + r() * 0.5) + r() + 0.5) % 1); if (sp < 0.25) { ctx.strokeStyle = `rgba(230,236,255,${0.6 * (1 - sp * 4)})`; ctx.beginPath(); ctx.ellipse(x, 902, 6 + 30 * sp, 3 + 6 * sp, 0, Math.PI, 0); ctx.stroke(); } }
  ctx.restore();
  // rain in three layers (far fine, mid, near thick and soft)
  const sl = 0.12 + 0.05 * Math.sin(t * 0.7);
  rainStreaks(ctx, t, Math.round(260 * k), 40, 1.1, 2600, 0.22, 11, sl, 0);
  rainStreaks(ctx, t, Math.round(140 * k), 70, 2, 3400, 0.28, 12, sl, 0.6);
  rainStreaks(ctx, t, Math.round(26 * k * (o.near ?? 1)), 150, 5, 4200, 0.22, 13, sl, 3);
  // low wet mist over the kerb and a cold night grade
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const fy = worldToScreen(0, 1000, 1).y;
  const m = ctx.createLinearGradient(0, fy - 180, 0, fy + 120); m.addColorStop(0, 'rgba(150,160,200,0)'); m.addColorStop(0.6, 'rgba(150,160,200,.10)'); m.addColorStop(1, 'rgba(150,160,200,0)'); ctx.fillStyle = m; ctx.fillRect(0, fy - 180, W, 300);
  ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(70,90,160,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
}
