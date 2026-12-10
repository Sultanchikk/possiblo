// =================== c03 gym shots, part 3 (prefix g3): the landlord's letter in the rain; the gym after closing ===================
// s010 the gym door: the landlord (Dex's father, good camel coat) holds out an envelope; Nana does not take it. Rain on the windows.
// s012 (merged s012..s014): the letter on the ring apron = the CARD (typed lease notice) | his phone corner taps CITY CHAMPION, a ring
//      circles it | over his shoulder: four old men skipping slowly, Kirito's broom on the corner post, a faint ghost of the bandaged boy.
// s015 "A champion that year, Nana. Not a photograph. I'm being generous." (phone flicks at the dusty photo behind him)
// s016 "You're being a landlord." (Nana against the rainy window; his smirk drops)
// s017 "I know what a city title costs." (her hand closes on the bottom rope; the dusty photo soft behind)
// s026 night, after closing: the door opens, Kirito (13, gauze over both eyes) feels his way in; Nana at the switch turns the bulb off for him.
// Helpers come from core.js (reg, camTo, drawFigs, W2S, finish) and c02/shots_gym.js (sgFig, sgSkip, sgSkipStop, sgStroll, OLD_POS).
const SFX_GYM3 = {"c03_s010": [[0, "rain_on_window", 0], [0, "room_tone", -4], [0.25, "cloth", -10], [0.42, "paper", -8], [0.5, "swish", -16], [1.55, "cloth", -14], [2.55, "paper", -10], [2.6, "swish", -18], [3.1, "step", -14]], "c03_s012": [[0, "rain_on_window", -2], [0, "paper_rustle", -2], [0.08, "pat", -10], [1.35, "swish", -16], [1.5, "cloth", -12], [1.78, "click", -6], [1.95, "click", -8], [2.1, "pop_in", -8], [3.64, "rope_taps_slow", 0], [3.64, "whoosh_low", -14], [3.9, "step_toon", -18], [4.55, "step_toon", -18], [4.9, "cloth", -14], [5.3, "step_toon", -18], [5.5, "low_hiss", -12]], "c03_s015": [[0, "rain_on_window", -3], [0, "rope_taps_slow", -14], [0.3, "cloth", -14], [1.2, "cloth", -16], [2.7, "swish", -10], [2.82, "cloth", -12], [3.4, "cloth", -16], [4.2, "cloth", -14], [4.5, "leather", -16]], "c03_s016": [[0, "rain_on_window", -2], [0.1, "cloth", -16], [1.25, "cloth", -14], [1.3, "breath", -18]], "c03_s017": [[0, "rain_on_window", -4], [0.2, "cloth", -14], [0.45, "rope_creak", -4], [0.5, "leather", -12], [1.9, "rope_creak", -10]], "c03_s026": [[0, "room_tone", 0], [0, "radio_far", -6], [0, "traffic", -10], [0.2, "door", 0], [0.75, "step", -12], [1.25, "step", -12], [1.3, "pat", -16], [1.8, "step", -12], [2.35, "step", -12], [2.62, "switch", 2], [2.75, "cloth", -16], [3.4, "breath", -16], [3.6, "cloth", -18]]};

// ---------------------------------------------------------------- moods: a rainy day (cool, soft window light) and the gym with every bulb off
Object.assign(GYMIN_MOOD, {
  g3rain: { amb: [0.3, 0.33, 0.4], bulbs: [0, 0, 0, 0, 0, 0], bulbC: [1, 0.7, 0.42], sun: { D: [0.22, 0.58, -1], c: [0.78, 0.86, 1.0], I: 0.55 },
    sky: [[0, '#5e6672'], [0.55, '#8d96a2'], [1, '#b4bbc4']], cityLit: 0.12, haze: 'rgba(120,135,155,.09)' },
  g3dark: { amb: [0.04, 0.045, 0.075], bulbs: [0, 0, 0, 0, 0, 0], bulbC: [1, 0.68, 0.4], sun: { D: [-0.25, 0.5, -1], c: [0.45, 0.55, 0.85], I: 0.45 },
    sky: [[0, '#05060f'], [0.7, '#141a33'], [1, '#2a2a44']], cityLit: 1 },
});
function g3Light(mood) {
  if (mood === 'g3rain') { gymInLight({ mood: 'day' }); Object.assign(LIT, { lamp: { x: 700, y: 300 }, rays: 0.22, key: [180, 198, 232], rim: [215, 228, 255], backL: [200, 190, 175], backR: [140, 175, 255], backK: 0.45, falloff: 0.65 }); }
  else if (mood === 'g3dark') { gymInLight({ mood: 'night' }); Object.assign(LIT, { lamp: { x: 300, y: 420 }, rays: 0.25, key: [120, 150, 215], rim: [150, 185, 255], backL: [90, 120, 200], backR: [110, 150, 255], backK: 0.7, falloff: 1.3 }); }
  else gymInLight({ mood });
}
const g3Blink = (t, list) => list.some(b => t >= b && t < b + 0.12);
function g3Vis(v, f) { if (v > 0.72) return 'A'; if (v > 0.45) return (f >> 1) % 2 ? 'E' : 'O'; if (v > 0.2) return 'U'; if (v > 0.08) return 'M'; return null; }
const g3Lip = (id, who, tl) => (LIPS[id]?.[who] || [])[Math.round(tl * 30)] || 0;
// a face from an emotion (eyes + brows) with an optional talking mouth (viseme from the voice loudness)
function g3Face(emo, v = 0, f = 0, o = {}) {
  return (ctx, R, e, t) => { const G0 = EMO_G[emo], G = o.blink ? Object.assign({}, G0, { shut: 1 }) : G0;
    EX.forEach((ex, i) => { const s = i ? 1 : -1; browV2(ctx, ex, s, G, RUBBER); if (!o.noEyes) eyeV2(ctx, ex, EY, s, G, RUBBER); });
    const vis = o.grim ? (v > 0.5 ? 'O' : v > 0.2 ? ['U', 'O'][(f >> 1) % 2] : v > 0.08 ? 'M' : null) : g3Vis(v, f); if (vis) mouthTalk(ctx, vis, RUBBER); else mouthV2(ctx, G, RUBBER); };
}
Object.assign(EMO_G, {
  g3Steel:   { lid: [-0.42, -0.42], open: 0.95, pupil: 0.9, look: [0.5, -0.2], brow: { y: -0.046, inner: 0.008, outer: -0.002, arch: 0.0 }, mouth: 'line' },   // quiet steel: level lids, brows low and straight
  g3SteelUp: { lid: [-0.38, -0.38], open: 0.98, pupil: 0.9, look: [0.5, -0.45], brow: { y: -0.048, inner: 0.01, outer: -0.002, arch: 0.0 }, mouth: 'grim' },
  g3Smug:    { lid: [-0.72, -0.72], open: 1.0, pupil: 0.9, look: [0.55, 0.35], brow: { y: -0.052, inner: -0.002, outer: 0.002, arch: 0.006, raiseR: 0.014 }, mouth: 'smirk' },   // smug politeness: soft lids, one brow up, a small closed smirk
  g3Polite:  { lid: [-0.55, -0.55], open: 0.9, pupil: 0.95, look: [0.55, 0.4], brow: { y: -0.056, inner: -0.004, outer: 0.002, arch: 0.008 }, mouth: 'smirk' },
  g3Stung:   { lid: [-0.1, -0.35], open: 1.0, pupil: 0.8, look: [0.6, 0.35], brow: { y: -0.042, inner: 0.014, outer: -0.006, arch: 0.0 }, mouth: 'grim' },   // the smirk drops: flat mouth, brows pinch
  g3Old:     { lid: [-0.65, -0.65], open: 0.9, pupil: 1, look: [0.6, 0.1], brow: { y: -0.054, inner: -0.006, outer: 0.004, arch: 0.006 }, mouth: 'line' },
  g3BandFlat: { shut: 1, brow: { y: -0.064, inner: 0.002, outer: 0, arch: 0.004 }, mouth: 'line' },
  g3BandEase: { shut: 1, brow: { y: -0.07, inner: -0.01, outer: 0.004, arch: 0.01 }, mouth: 'line' },
});
// the camel coat's flared hem over dark stick legs read as a skirt in c02: suit trousers in a mid grey-brown
function g3Father(x, z, q, o = {}) { const F = sgFig('dex_father', x, z, Object.assign({ hx: 0, hy: -0.462, lean: 0.04, fFx: -0.08, fBx: 0.08, hFx: -0.04, hFy: -0.43, hBx: 0.06, hBy: -0.44, tilt: 0.03 }, q), o);
  F.pal = Object.assign({}, F.pal, { jean: '#5a5258', jeanSh: '#3a3438' }); return F; }
// Nana standing (0.76 of an adult): teal cardigan, grey bun, round glasses; no hearing aid yet (c04 rule: none before c09)
function g3Nana(x, z, q, o = {}) { const p = gymInPlace(x, z, false);
  const N = nanaFig(p.x, p.y, SA * p.k, { back: !!o.back, mir: !!o.mir, head: { aid: false }, q: Object.assign({ hx: 0, hy: -0.445, lean: 0.05, fFx: -0.06, fFy: 0, fBx: 0.07, fBy: 0, hFx: -0.01, hFy: -0.41, hBx: 0.08, hBy: -0.41, tilt: 0.02 }, q) });
  N.pose.headFx = nanaHead({ back: !!o.back, aid: false }); N.par = p.par; N.wz = z; N.pose.yaw = o.yaw ?? 0.3; if (o.gaze) N.pose.gaze = o.gaze; if (o.faceFn) N.pose.faceFn = o.faceFn;
  N.pose.armFOver = o.armFOver ?? false; N.pose.armBOver = o.armBOver ?? false; return N; }
const g3Breath = (t, ph = 0) => Math.sin(t * 1.7 + ph) * 0.0035;

// ---------------------------------------------------------------- rain on the windows (after gymInBG, before the figures)
const G3R = document.createElement('canvas'); G3R.width = W / 2; G3R.height = H / 2; const g3r = G3R.getContext('2d');
function g3Panes(w) { const ww = w.x1 - w.x0, ym = (w.y0 + w.y1) / 2, xs = [[w.x0 + 12, w.x0 + ww / 3 - 4], [w.x0 + ww / 3 + 4, w.x0 + 2 * ww / 3 - 4], [w.x0 + 2 * ww / 3 + 4, w.x1 - 12]], ys = [[w.y0 + 12, ym - 9], [ym + 9, w.y1 - 12]];
  const o = []; for (const [a, b] of xs) for (const [c, d] of ys) o.push({ x0: a, x1: b, y0: c, y1: d }); return o; }
function g3Rain(ctx, t, o = {}) {
  const zW = GYM_IN.zW, x = g3r, hs = 0.5, night = !!o.night, bl = o.dof ?? (0.8 + Math.max(0, CAM.z - 1) * 4.5);
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W / 2, H / 2); x.lineCap = 'round';
  const S = (px, py) => { const p = gymInScr(px, py, zW); return { x: p.x * hs, y: p.y * hs, k: p.k * hs }; };
  GYM_IN.win.forEach((w, wi) => g3Panes(w).forEach((pn, pi) => {
    const a = S(pn.x0, pn.y0), b = S(pn.x1, pn.y1); if (b.x < -20 || a.x > W / 2 + 20 || b.y < -20 || a.y > H / 2 + 20) return;
    x.save(); x.beginPath(); x.rect(a.x, a.y, b.x - a.x, b.y - a.y); x.clip();
    x.fillStyle = night ? 'rgba(40,50,80,.22)' : 'rgba(150,160,176,.26)'; x.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);   // wet, grey glass
    const r = rng(500 + wi * 10 + pi), k = a.k, pw = pn.x1 - pn.x0, ph = pn.y1 - pn.y0;
    // rain falling outside: thin fast streaks, slightly slanted
    x.strokeStyle = night ? 'rgba(150,170,220,.35)' : 'rgba(225,232,240,.45)'; x.lineWidth = Math.max(0.5, 0.9 * k);
    for (let i = 0; i < 18; i++) { const u = r(), sp = 900 + r() * 400, yy = ((r() * 2 + t * sp / ph) % 1.4 - 0.2) * ph, xx = u * pw - yy * 0.12; const p0 = S(pn.x0 + xx, pn.y0 + yy), p1 = S(pn.x0 + xx + 6, pn.y0 + yy + 46); line2(x, p0.x, p0.y, p1.x, p1.y); }
    // beads on the glass + a few rivulets sliding down with a wet trail
    for (let i = 0; i < 26; i++) { const p = S(pn.x0 + r() * pw, pn.y0 + r() * ph), rr = (0.8 + r() * 1.8) * k * 1.6;
      x.fillStyle = night ? 'rgba(10,14,28,.55)' : 'rgba(70,78,92,.45)'; x.beginPath(); x.arc(p.x, p.y + rr * 0.25, rr, 0, 7); x.fill();
      x.fillStyle = night ? 'rgba(170,190,255,.6)' : 'rgba(245,248,252,.8)'; x.beginPath(); x.arc(p.x - rr * 0.3, p.y - rr * 0.3, rr * 0.45, 0, 7); x.fill(); }
    for (let i = 0; i < 3; i++) { const xx = pn.x0 + r() * pw, sp = 18 + r() * 30, ph0 = r(), yy = pn.y0 + ((ph0 + t * sp / ph) % 1) * ph, len = 22 + r() * 30;
      const pts = []; for (let j = 0; j <= 8; j++) { const yj = yy - len * (1 - j / 8); pts.push(S(xx + Math.sin(yj * 0.15 + i) * 3, Math.max(pn.y0, yj))); }
      x.beginPath(); pts.forEach((p, j) => j ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y)); x.strokeStyle = night ? 'rgba(140,160,220,.35)' : 'rgba(230,236,244,.5)'; x.lineWidth = 1.2 * k * 1.6; x.stroke();
      const h = pts.at(-1); x.fillStyle = night ? 'rgba(10,14,28,.6)' : 'rgba(60,68,82,.55)'; x.beginPath(); x.arc(h.x, h.y + 1.2 * k, 2.6 * k * 1.6, 0, 7); x.fill();
      x.fillStyle = night ? 'rgba(190,205,255,.75)' : 'rgba(250,252,255,.9)'; x.beginPath(); x.arc(h.x - 0.8 * k, h.y - 0.4 * k, 1.1 * k * 1.6, 0, 7); x.fill(); }
    x.restore(); }));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${Math.max(0.4, bl * 0.8)}px)`; ctx.drawImage(G3R, 0, 0, W, H); ctx.filter = 'none'; ctx.restore();
  if (night) return;
  // the drops' shadows ride the soft window light on the floor: faint dark streaks crawling toward the wall
  const M = GYMIN_MOOD[GYM_IN.mood], D = M.sun.D, dl = Math.hypot(...D), d = D.map(v => v / dl), hit = (px, py) => { const tt = (900 - py) / d[1]; return [px + d[0] * tt, 900, zW + d[2] * tt]; };
  ctx.save(); gymInRot(ctx); ctx.globalCompositeOperation = 'multiply'; ctx.filter = `blur(${2 + bl * 0.6}px)`;
  GYM_IN.win.forEach((w, wi) => { const r = rng(900 + wi);
    for (let i = 0; i < 34; i++) { const px = lerp(w.x0 + 14, w.x1 - 14, r()), sp = 0.05 + r() * 0.12, py = lerp(w.y0 + 14, w.y1 - 14, (r() + t * sp) % 1);
      const f0 = gymInScr(...hit(px, py)), f1 = gymInScr(...hit(px + 2, py - 26)); if (f0.y < 0 || f0.y > H) continue;
      ctx.strokeStyle = `rgba(70,80,100,${0.22 + r() * 0.15})`; ctx.lineWidth = (3 + r() * 4) * f0.k; ctx.lineCap = 'round'; line2(ctx, f0.x, f0.y, f1.x, f1.y); } });
  ctx.restore(); ctx.filter = 'none';
}

// ---------------------------------------------------------------- props
// the envelope in a hand (world coords, after the figure): cream, a flap V, a typed address window; the thumb pinches its near edge
function g3Envelope(F, which, o = {}) { return c => { const h = figWorld(F, realHand(F.pose, which)), s = F.s, dir = F.mir ? -1 : 1, w = 0.17 * s, hh = 0.105 * s;
  c.save(); c.translate(h.x, h.y); c.scale(dir, 1); c.rotate(-0.1 + (o.tip || 0)); c.translate(-0.012 * s, -0.012 * s);
  c.beginPath(); c.rect(0, -hh * 0.5, w, hh); c.fillStyle = grad(c, 0, -hh / 2, 0, hh / 2, [[0, '#f4ecd8'], [1, '#cfc2a2']]); c.fill(); wl(c, 0.008 * s, C.line); c.stroke();
  wl(c, 0.004 * s, 'rgba(120,100,70,.7)'); c.beginPath(); c.moveTo(0, -hh * 0.5); c.lineTo(w * 0.5, hh * 0.08); c.lineTo(w, -hh * 0.5); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(w * 0.42, hh * 0.12, w * 0.4, hh * 0.18); c.fillStyle = 'rgba(40,30,20,.6)'; for (let i = 0; i < 3; i++) c.fillRect(w * 0.45, hh * (0.15 + i * 0.05), w * (0.3 - i * 0.06), hh * 0.025);
  c.fillStyle = 'rgba(150,30,30,.75)'; c.fillRect(w * 0.08, -hh * 0.38, w * 0.12, hh * 0.18);   // a red "by hand" stamp corner
  c.beginPath(); c.ellipse(0.012 * s, -0.004 * s, 0.022 * s, 0.015 * s, -0.3, 0, 7); c.fillStyle = '#1d1b24'; c.fill(); wl(c, 0.006 * s, C.line); c.stroke();   // the thumb over the edge
  c.restore(); }; }
// a light switch plate by the door (world, back wall) + the toggle (up = on)
function g3Switch(ctx, on) { const p = gymInScr(-262, 642, GYM_IN.zW), k = p.k; gymInRot(ctx);
  ctx.fillStyle = 'rgba(10,6,4,.35)'; ctx.fillRect(p.x - 12 * k, p.y - 18 * k, 26 * k, 38 * k);
  ctx.beginPath(); ctx.roundRect(p.x - 13 * k, p.y - 20 * k, 26 * k, 38 * k, 3 * k); ctx.fillStyle = '#d8d0bc'; ctx.fill(); ctx.strokeStyle = GL; ctx.lineWidth = 1.5 * k; ctx.stroke();
  ctx.fillStyle = '#efe8d6'; ctx.fillRect(p.x - 4 * k, p.y + (on ? -10 : 0) * k, 8 * k, 10 * k); ctx.strokeRect(p.x - 4 * k, p.y + (on ? -10 : 0) * k, 8 * k, 10 * k);
  ctx.strokeStyle = 'rgba(40,40,40,.6)'; ctx.lineWidth = 3 * k; line2(ctx, p.x, p.y - 20 * k, p.x, p.y - 90 * k);   // conduit up the wall
}
// Kirito's gauze: a wide off-white band over both eyes, a slanted second turn, medical tape, a tucked end (as c04's bandageFx)
function g3BandFx(ctx, R, t, oo) {
  const y0 = EY - 0.05, y1 = EY + 0.046;
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip();
  const band = c => { c.moveTo(-R * 1.1, y0); c.quadraticCurveTo(0, y0 - 0.016, R * 1.1, y0); c.lineTo(R * 1.1, y1); c.quadraticCurveTo(0, y1 + 0.016, -R * 1.1, y1); c.closePath(); };
  ctx.beginPath(); band(ctx); ctx.fillStyle = '#ece6dc'; ctx.fill();
  ctx.save(); ctx.beginPath(); band(ctx); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, y0, 0, y1, [[0, 'rgba(255,255,255,.25)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(120,100,90,.35)']]); ctx.fillRect(-R * 1.2, y0 - 0.02, R * 2.4, y1 - y0 + 0.04);
  wl(ctx, 0.0028, 'rgba(150,135,120,.55)'); for (const k of [0.22, 0.48, 0.74]) { ctx.beginPath(); ctx.moveTo(-R * 1.1, lerp(y0, y1, k) + 0.006); ctx.quadraticCurveTo(0, lerp(y0, y1, k) - 0.008, R * 1.1, lerp(y0, y1, k) + 0.004); ctx.stroke(); }
  wl(ctx, 0.0012, 'rgba(160,150,140,.35)'); for (let k = -12; k < 12; k++) line2(ctx, k * 0.012, y0 - 0.01, k * 0.012 + 0.02, y1 + 0.01);
  for (const ex of EX) { ctx.beginPath(); ctx.ellipse(ex, EY, 0.03, 0.026, 0, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); }   // a little padding over each eye
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-R * 0.2, y0 - 0.006); ctx.lineTo(R * 1.1, y0 + 0.03); ctx.lineTo(R * 1.1, y0 + 0.062); ctx.lineTo(-R * 0.25, y0 + 0.03); ctx.closePath(); ctx.fillStyle = '#f3eee6'; ctx.fill(); wl(ctx, 0.004, 'rgba(70,60,60,.6)'); ctx.stroke();
  ctx.save(); ctx.translate(R * 0.45, y0 + 0.004); ctx.rotate(-0.5); ctx.fillStyle = 'rgba(250,246,236,.95)'; ctx.fillRect(-0.012, -0.03, 0.024, 0.06); wl(ctx, 0.002, 'rgba(120,110,100,.6)'); ctx.strokeRect(-0.012, -0.03, 0.024, 0.06); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, 7); ctx.clip(); wl(ctx, (oo || 0.0105) * 0.85, C.line);
  ctx.beginPath(); ctx.moveTo(-R * 1.1, y0); ctx.quadraticCurveTo(0, y0 - 0.016, R * 1.1, y0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-R * 1.1, y1); ctx.quadraticCurveTo(0, y1 + 0.016, R * 1.1, y1); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-R * 0.98, y0 + 0.01); ctx.lineTo(-R * 1.12, y0 + 0.03); ctx.lineTo(-R * 1.08, y1 - 0.004); ctx.lineTo(-R * 0.97, y1 - 0.01); ctx.closePath(); ctx.fillStyle = '#e4ddd2'; ctx.fill(); wl(ctx, 0.0045, C.line); ctx.stroke();
}
// tint a figure (source-atop over its own layer): night blue, ghost cool
const g3Tint = (F, col, prev) => { const pa = prev || F.after; F.after = c => { if (pa) pa(c); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }; return F; };

// ---------------------------------------------------------------- the lease notice (the CARD): typed sheet lying on the ring apron, seen from above
// paper space: the sheet's centre = (0, 0), 1 unit = 1 px at zoom 1; the camera is a 2D view (cx, cy, z)
const G3_TOP = { c: null };
function g3TopCam(c, cx, cy, z, rot = 0) { c.setTransform(z, 0, 0, z, 960 - cx * z, 540 - cy * z); if (rot) { c.translate(cx, cy); c.rotate(rot); c.translate(-cx, -cy); } }
function g3CanvasCache() {   // the ring canvas around the sheet: faded off-white duck, weave, sweat stains, a sewn patch, duct tape, the padded edge + maroon skirt at the bottom
  if (G3_TOP.c) return G3_TOP.c; const c = document.createElement('canvas'); c.width = 2600; c.height = 1800; const x = c.getContext('2d'), r = rng(3301);
  x.translate(1300, 900);
  x.fillStyle = grad(x, -1300, -900, 1300, 900, [[0, '#c9c0ac'], [0.5, '#d6cdb9'], [1, '#bdb29c']]); x.fillRect(-1300, -900, 2600, 1800);
  for (let i = 0; i < 26; i++) { const g2 = x.createRadialGradient(0, 0, 0, 0, 0, 1); x.save(); x.translate((r() - 0.5) * 2500, (r() - 0.5) * 1500); x.scale(80 + r() * 260, 50 + r() * 160); x.rotate(r() * 3);
    g2.addColorStop(0, `rgba(${r() < 0.6 ? '120,100,70' : '90,70,60'},${0.08 + r() * 0.12})`); g2.addColorStop(1, 'rgba(120,100,70,0)'); x.fillStyle = g2; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); }
  x.globalAlpha = 0.35; for (let yy = -900; yy < 900; yy += 4) { x.fillStyle = yy % 8 ? 'rgba(255,250,240,.25)' : 'rgba(90,80,60,.2)'; x.fillRect(-1300, yy, 2600, 1.4); }
  for (let xx = -1300; xx < 1300; xx += 4) { x.fillStyle = xx % 8 ? 'rgba(255,250,240,.18)' : 'rgba(90,80,60,.16)'; x.fillRect(xx, -900, 1.4, 1800); } x.globalAlpha = 1;
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '70,60,45' : '255,250,235'},${0.05 + r() * 0.1})`; x.fillRect((r() - 0.5) * 2600, (r() - 0.5) * 1800, 1 + r() * 3, 1 + r() * 2); }
  // a sewn patch (upper right) and a strip of grey duct tape (left)
  x.save(); x.translate(820, -470); x.rotate(0.12); x.fillStyle = '#cbbf9f'; x.fillRect(-170, -120, 340, 240); x.strokeStyle = 'rgba(70,55,35,.55)'; x.lineWidth = 3; x.setLineDash([12, 9]); x.strokeRect(-158, -108, 316, 216); x.setLineDash([]);
  x.fillStyle = 'rgba(80,60,40,.18)'; x.fillRect(-170, 110, 340, 10); x.restore();
  x.save(); x.translate(-930, 80); x.rotate(-0.08); x.fillStyle = grad(x, 0, -55, 0, 55, [[0, '#b9bcc0'], [0.5, '#9a9ea4'], [1, '#7c8088']]); x.fillRect(-150, -55, 300, 110);
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(-150 + i * 36, -55); x.lineTo(-140 + i * 36 + r() * 20, 55); x.stroke(); }
  x.fillStyle = 'rgba(40,40,45,.25)'; for (const e of [-150, 150]) { x.beginPath(); for (let k = 0; k < 10; k++) x.rect(e - 3, -55 + k * 11, 6 + r() * 4, 8); x.fill(); } x.restore();
  // the padded lip of the apron along the bottom, then the maroon skirt hanging down out of frame
  x.fillStyle = grad(x, 0, 640, 0, 760, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(40,20,10,.35)']]); x.fillRect(-1300, 640, 2600, 120);
  x.fillStyle = grad(x, 0, 760, 0, 900, [[0, '#7a2430'], [0.4, '#5e1a24'], [1, '#2e0c12']]); x.fillRect(-1300, 760, 2600, 140);
  x.fillStyle = 'rgba(255,200,190,.25)'; x.fillRect(-1300, 760, 2600, 5);
  G3_TOP.c = c; return c;
}
// one typed line: courier, each letter a touch off the baseline with uneven ink (a real typewriter)
function g3Typed(x, txt, px, py, size, seed, o = {}) {
  const r = rng(seed); x.font = `${o.bold ? 'bold ' : ''}${size}px "Courier New", Courier, "Liberation Mono", "DejaVu Sans Mono", monospace`; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  const cw = x.measureText('M').width; let n = o.upto ?? txt.length;
  for (let i = 0; i < Math.min(n, txt.length); i++) { const ch = txt[i]; if (ch === ' ') continue; const a = 0.78 + r() * 0.22, dy = (r() - 0.5) * size * 0.04;
    x.fillStyle = `rgba(${o.col || '22,18,24'},${a})`; x.fillText(ch, px + i * cw, py + dy); if (r() < 0.25) { x.fillStyle = `rgba(${o.col || '22,18,24'},.25)`; x.fillText(ch, px + i * cw + 0.8, py + dy + 0.6); } }
  return cw;
}
const G3_SHEET = { w: 860, h: 1110 };
function g3Sheet(x, t, o = {}) {   // drawn in paper space: shadow, paper with tri-fold creases, letterhead, typed body
  const w = G3_SHEET.w, h = G3_SHEET.h, lift = o.lift || 0;
  x.save(); x.filter = `blur(${10 + lift * 30}px)`; x.fillStyle = `rgba(40,30,20,${0.45 - lift * 0.15})`; x.fillRect(-w / 2 + 16 + lift * 40, -h / 2 + 22 + lift * 50, w, h); x.restore();
  x.save(); x.translate(-lift * 8, -lift * 10); x.scale(1 + lift * 0.05, 1 + lift * 0.05);
  // tri-fold: three panels, each a slightly different tone (the folds still tent the paper)
  const pan = [[-h / 2, -h / 6, ['#f6f1e4', '#ebe3d0']], [-h / 6, h / 6, ['#efe8d6', '#f7f2e6']], [h / 6, h / 2, ['#f3ecdc', '#e4dbc6']]];
  for (const [a, b, cs] of pan) { x.fillStyle = grad(x, 0, a, 0, b, [[0, cs[0]], [1, cs[1]]]); x.fillRect(-w / 2, a, w, b - a); }
  x.strokeStyle = 'rgba(120,100,70,.35)'; x.lineWidth = 2; for (const yy of [-h / 6, h / 6]) { x.beginPath(); x.moveTo(-w / 2, yy); x.lineTo(w / 2, yy); x.stroke(); }
  x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 1.5; for (const yy of [-h / 6 + 2, h / 6 + 2]) { x.beginPath(); x.moveTo(-w / 2, yy); x.lineTo(w / 2, yy); x.stroke(); }
  x.strokeStyle = 'rgba(60,45,30,.5)'; x.lineWidth = 2; x.strokeRect(-w / 2, -h / 2, w, h);
  // letterhead
  x.fillStyle = '#5a1a24'; x.fillRect(-w / 2 + 70, -h / 2 + 64, w - 140, 6);
  x.font = 'bold 30px Georgia, "Times New Roman", "DejaVu Serif", serif'; x.textAlign = 'center'; x.fillStyle = '#3a1a20'; x.fillText('GRAYLE  HOLDINGS', 0, -h / 2 + 52);
  x.font = '17px Georgia, "Times New Roman", "DejaVu Serif", serif'; x.fillStyle = '#6a5a50'; x.fillText('Property Management  ·  Laundry Row', 0, -h / 2 + 96);
  const L = -w / 2 + 70; let y = -h / 2 + 175;
  g3Typed(x, 'NOTICE TO TENANT', L, y, 32, 11, { bold: true }); y += 50;
  g3Typed(x, 'Premises: 2nd floor, above the laundry', L, y, 22, 12, { col: '70,60,60' }); y += 32;
  g3Typed(x, 'Tenant:   N. (boxing club)', L, y, 22, 13, { col: '70,60,60' }); y += 32;
  g3Typed(x, 'Re: terms of renewal', L, y, 22, 14, { col: '70,60,60' });
  // the two lines that matter: big, bold, dark, inside the middle panel (no fold through them)
  const big = 52; y = -h / 6 + 82;
  g3Typed(x, 'LEASE ENDS IN', L, y, big, 21, { bold: true }); y += 64;
  g3Typed(x, 'FIVE YEARS.', L, y, big, 22, { bold: true }); y += 92;
  g3Typed(x, 'RENEWAL: ONLY FOR A', L, y, big, 23, { bold: true }); y += 64;
  G3_SHEET.champY = y; G3_SHEET.champX = L + 0.6 * big * 9; G3_SHEET.champW = 0.6 * big * 13;   // where "CITY CHAMPION" sits (for the tap + ring)
  g3Typed(x, 'REIGNING CITY CHAMPION.', L, y, big, 24, { bold: true });
  y = h / 6 + 70;
  g3Typed(x, 'Renewal to be discussed with the', L, y, 22, 31, { col: '70,60,60' }); y += 30;
  g3Typed(x, 'owner in person at that date.', L, y, 22, 32, { col: '70,60,60' }); y += 110;
  // signature: a fast looping scrawl
  { const r = rng(57); x.strokeStyle = 'rgba(20,30,80,.85)'; x.lineWidth = 3.2; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); let px = L + 8, py = y - 6; x.moveTo(px, py);
    for (let i = 0; i < 14; i++) { const nx = px + 16 + r() * 14, ny = y - 10 - (i % 3 === 0 ? 46 : 10 + r() * 22); x.bezierCurveTo(px + 10, py - 30, nx - 18, ny, nx, ny + (i % 2 ? 26 : 4)); px = nx; py = ny + (i % 2 ? 26 : 4); }
    x.quadraticCurveTo(px + 60, y + 6, px + 120, y - 18); x.stroke(); }
  x.lineWidth = 1.5; x.strokeStyle = 'rgba(60,50,50,.6)'; line2(x, L, y + 14, L + 360, y + 14); g3Typed(x, 'Owner', L, y + 42, 20, 41, { col: '70,60,60' });
  // a paper-clip-free corner curl: a soft highlight + shadow on the lower right
  x.restore();
}
// his hand from the top of the frame: camel sleeve, white cuff, a black hand holding the phone; the corner taps the paper (paper space)
function g3PhoneHand(x, tip, ang, tap) {
  x.save(); x.translate(tip.x, tip.y); x.rotate(ang); x.lineJoin = 'round'; x.lineCap = 'round';
  // the phone: its bottom corner at (0, 0), the body runs back up the frame
  x.save(); x.rotate(-0.25); x.fillStyle = 'rgba(20,10,5,.3)'; x.filter = 'blur(8px)'; x.fillRect(20 - tap * 14, -330 + 30 - tap * 14, 150, 300); x.filter = 'none';
  x.beginPath(); x.roundRect(0, -320, 150, 320, 22); x.fillStyle = '#18171e'; x.fill(); x.lineWidth = 7; x.strokeStyle = '#050507'; x.stroke();
  x.fillStyle = grad(x, 0, -310, 150, 0, [[0, '#2a3040'], [1, '#141822']]); x.beginPath(); x.roundRect(10, -308, 130, 296, 14); x.fill();
  x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(10, -308); x.lineTo(80, -308); x.lineTo(10, -160); x.fill();
  x.restore();
  // the hand: palm + fingers wrapped round the phone's sides, thumb along the edge
  x.save(); x.translate(60, -230); x.rotate(-0.25);
  const sh = c => { c.beginPath(); c.ellipse(20, -40, 95, 70, 0.3, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-70 + i * 6, -10 + i * 34, 90, 30, 15); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(60, -40, 80, 30, 15); c.fill(); c.stroke(); };
  x.fillStyle = C.line; x.strokeStyle = C.line; x.lineWidth = 10; sh(x);
  x.fillStyle = grad(x, 0, -100, 0, 120, [[0, '#3a3644'], [1, '#1d1b24']]); x.strokeStyle = 'rgba(0,0,0,0)'; x.lineWidth = 0.1; sh(x);
  x.strokeStyle = 'rgba(160,150,190,.4)'; x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-40 + i * 6, 20 + i * 34); x.quadraticCurveTo(-20 + i * 6, 28 + i * 34, 0 + i * 6, 20 + i * 34); x.stroke(); }
  // white shirt cuff + camel coat sleeve running out of the top of the frame
  x.fillStyle = '#f2f0f4'; x.beginPath(); x.ellipse(60, -120, 110, 46, 0.25, 0, 7); x.fill(); x.lineWidth = 8; x.strokeStyle = C.line; x.stroke();
  x.fillStyle = '#c4c0cc'; x.beginPath(); x.ellipse(70, -112, 80, 22, 0.25, 0, 7); x.fill();
  x.beginPath(); x.moveTo(-60, -150); x.lineTo(-10, -700); x.lineTo(260, -700); x.lineTo(170, -110); x.quadraticCurveTo(60, -80, -60, -150); x.closePath();
  x.fillStyle = grad(x, -60, 0, 220, 0, [[0, '#7a5732'], [0.5, '#b08452'], [1, '#d8b080']]); x.fill(); x.lineWidth = 9; x.strokeStyle = C.line; x.stroke();
  x.strokeStyle = 'rgba(80,55,30,.45)'; x.lineWidth = 4; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-30 + i * 50, -160 - i * 5); x.quadraticCurveTo(10 + i * 50, -400, -5 + i * 55, -690); x.stroke(); }
  x.fillStyle = '#d8283a'; x.fillRect(30, -168, 12, 12);   // a cufflink
  x.restore(); x.restore();
}
function g3Ring(x, cx, cy, rx, ry, u, a = 1) {   // a hand-drawn ring circling the words: a loose double loop that draws on
  if (u <= 0) return; x.save(); x.lineCap = 'round'; const N = 60, end = 2.15 * Math.PI * clamp(u, 0, 1);
  for (const [lw, col] of [[16, `rgba(40,10,60,${0.35 * a})`], [9, `rgba(170,120,255,${0.95 * a})`], [3, `rgba(245,235,255,${0.9 * a})`]]) {
    x.beginPath(); for (let i = 0; i <= N; i++) { const th = -2.6 + end * i / N, wob = 1 + 0.04 * Math.sin(th * 3); const px = cx + Math.cos(th) * rx * wob, py = cy + Math.sin(th) * ry * wob - th * 2; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.lineWidth = lw; x.strokeStyle = col; x.stroke(); }
  x.restore();
}
// rain light on the canvas: a cool window patch with the drops' shadows crawling down it (paper space)
function g3TopRainLight(x, t) {
  x.save(); x.globalCompositeOperation = 'soft-light'; x.fillStyle = grad(x, -1200, -800, 600, 600, [[0, 'rgba(200,220,255,.55)'], [1, 'rgba(60,70,90,.2)']]); x.fillRect(-1400, -1000, 2800, 2000); x.restore();
  // the window's light patch slanting across the canvas from the upper left (six panes), the drops' shadows crawling inside it
  const patch = c => { c.beginPath(); c.moveTo(-1500, -980); c.lineTo(-180, -1060); c.lineTo(420, 260); c.lineTo(-900, 420); c.closePath(); };
  x.save(); patch(x); x.clip(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(26px)'; x.fillStyle = 'rgba(150,170,205,.32)'; x.fillRect(-1600, -1200, 2400, 1800); x.filter = 'none';
  x.globalCompositeOperation = 'multiply'; x.filter = 'blur(14px)'; x.strokeStyle = 'rgba(70,75,90,.35)'; x.lineWidth = 36;
  for (const f of [1 / 3, 2 / 3]) line2(x, lerp(-1500, -180, f), lerp(-980, -1060, f), lerp(-900, 420, f), lerp(420, 260, f));
  line2(x, -1200, -280, 120, -400);
  x.filter = 'blur(4px)'; const r = rng(77);
  for (let i = 0; i < 40; i++) { const u = r(), sp = 0.04 + r() * 0.08, v = (r() + t * sp) % 1, px = lerp(lerp(-1500, -180, u), lerp(-900, 420, u), v), py = lerp(lerp(-980, -1060, u), lerp(420, 260, u), v);
    x.strokeStyle = `rgba(80,90,110,${0.2 + r() * 0.15})`; x.lineWidth = 5 + r() * 6; x.lineCap = 'round'; line2(x, px, py, px - 10, py - 40 - r() * 40); }
  x.restore(); x.filter = 'none';
  // three soft rope shadows across the bottom (the front ropes between the window and the apron)
  x.save(); x.filter = 'blur(18px)'; x.fillStyle = 'rgba(40,35,30,.22)'; for (let i = 0; i < 3; i++) { x.save(); x.translate(0, 480 + i * 70); x.rotate(-0.06); x.fillRect(-1500, -9, 3000, 18); x.restore(); } x.restore(); x.filter = 'none';
}

// ---------------------------------------------------------------- shared positions (world): the talk happens by the ring's front-left corner
const G3_FA = [1430, -235], G3_NA = [1240, -210];   // the landlord in front of the apron, the dusty photo behind him; Nana nearer the camera, by the corner post
const G3_DOOR_FA = [-525, 712], G3_DOOR_NA = [-60, 60];
// a one-point camera: put design point (dx, dy) at parallax f on screen point (sx, sy), at zoom z
function g3Aim(dx, dy, f, sx, sy, z) { const k = 1 + (z - 1) * f, cx = dx - (sx - 960) / k, cy = dy - (sy - 540) / k; return { x: 960 + (cx - 960) / f, y: 540 + (cy - 540) / f, z }; }
// a two-head camera: head of A on screen point a, head of B on b (x exact for both, y from A); returns { x, y, z }
const g3HeadD = (F, dy = 0) => figWorld(F, add(rigHead(F.pose), P(0, dy)));
function g3Frame2(A, B, a, b) { const ha = g3HeadD(A), hb = g3HeadD(B), fa = A.par ?? 1, fb = B.par ?? 1; let best = null;
  for (let z = 1; z <= 6; z += 0.005) { const c = g3Aim(ha.x, ha.y, fa, a.x, a.y, z), kb = 1 + (z - 1) * fb, bx = 960 + (hb.x - (960 + (c.x - 960) * fb)) * kb, e = Math.abs(bx - b.x); if (!best || e < best.e) best = Object.assign(c, { e }); }
  return best; }
// move a figure so its head lands on screen point (sx, sy) under the current camera (FG figures that ride with a pan)
function g3PinHead(F, sx, sy) { const f = F.par ?? 1, z = 1 + (CAM.z - 1) * f, cx = 960 + (CAM.x - 960) * f, cy = 540 + (CAM.y - 540) * f, h = g3HeadD(F);
  F.x += cx + (sx - 960 - CAM.sx * f) / z - h.x; F.y += cy + (sy - 540 - CAM.sy * f) / z - h.y; }
// the stairwell beyond the open door is dim on a rainy day: a cool shadow in the opening (the room is brighter)
function g3DoorDim(ctx, a = 0.5) { const D = GYM_IN.door, zW = GYM_IN.zW; ctx.save(); ctx.filter = `blur(${(0.8 + Math.max(0, CAM.z - 1) * 4.5) * 0.9}px)`; gymInQuad(ctx, [[D.x0 + 40, D.y0, zW + 2], [D.x1, D.y0, zW + 2], [D.x1, 900, zW + 2], [D.x0 + 40, 900, zW + 2]]);
  const p0 = gymInScr(D.x0, D.y0, zW), p1 = gymInScr(D.x0, 900, zW); ctx.fillStyle = grad(ctx, 0, p0.y, 0, p1.y, [[0, `rgba(14,16,24,${a})`], [1, `rgba(30,34,46,${a * 0.6})`]]); ctx.fill(); ctx.restore(); ctx.filter = 'none'; ctx.setTransform(1, 0, 0, 1, 0, 0); }

// ---------------------------------------------------------------- s010: the gym door. Over Nana's shoulder: he holds out the envelope; she keeps her hands at her sides.
SHOT.c03_s010 = (tl, sh, T) => {
  const mood = 'g3rain'; g3Light(mood);
  const offer = ss(seg(tl, 0.3, 0.75)), shake = tl > 2.5 && tl < 2.9 ? Math.sin((tl - 2.5) * 30) * 0.012 * (1 - seg(tl, 2.5, 2.9)) : 0;
  // the landlord on the threshold: polite lean, the envelope out at her chest height in the far hand, the phone low in the near hand
  const Fa = g3Father(G3_DOOR_FA[0], G3_DOOR_FA[1], { lean: 0.05 + 0.05 * offer + g3Breath(tl), hBx: lerp(0.08, 0.3, offer), hBy: lerp(-0.45, -0.58, offer) + shake, hFx: -0.05, hFy: -0.43, tilt: 0.05 + 0.04 * offer },
    { yaw: 0.35, gaze: [0.85, 0.45], phone: 'F', armBOver: true, pose: { faceFn: g3Face(tl > 1.9 && tl < 2.4 ? 'g3Polite' : 'g3Smug', 0, 0, { blink: g3Blink(tl, [1.2]) }) } });
  Fa.after = g3Envelope(Fa, 'handB', { tip: shake * 3 });
  // Nana in the room, nearer to us, facing him; she looks at his face, glances once at the envelope, then back up. Hands stay down.
  const down = tl > 1.45 && tl < 1.95, N = g3Nana(G3_DOOR_NA[0], G3_DOOR_NA[1], { hy: -0.456 + g3Breath(tl, 1), fFx: -0.045, fBx: 0.055, tilt: down ? 0.07 : -0.03, hFx: 0.01, hFy: -0.405, hBx: 0.09, hBy: -0.405 },
    { mir: true, yaw: 0.4, gaze: down ? [0.8, 0.55] : [0.8, -0.5], faceFn: g3Face('g3Steel', 0, 0, { blink: g3Blink(tl, [0.9, 2.7]) }) });
  const c0 = g3Frame2(Fa, N, P(700, 430), P(1330, 600)); camTo({ x: c0.x + tl * 3, y: c0.y, z: c0.z + tl * 0.015 });
  if (reg('s010', [['dex_father', Fa], ['nana', N]])) return;
  gymInBG(g, T, { mood, door: 1 }); g3DoorDim(g); g3Rain(g, T);
  N.blur = 1.5; drawFigs(g, [Fa, N], T);
  gymInFG(g, T, { mood, fgProps: false });
  finish(tl, T);
};

// ---------------------------------------------------------------- s012 (merged s012..s014): the letter | the tap on CITY CHAMPION | over his shoulder: four old men and a blind boy
SHOT.c03_s012 = (tl, sh, T) => {
  const cuts = [0, 1.2, 3.64], i = tl < 1.2 ? 0 : tl < 3.64 ? 1 : 2, lt = tl - cuts[i];
  if (i < 2) {
    if (reg('s012', [])) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const land = 1 - EASE.out(clamp(tl / 0.28, 0, 1)), rot = -0.05 + land * 0.05;
    let cam;
    const chx = 124, chy = 100;   // the middle of CITY CHAMPION on the sheet (paper space, before the sheet's small turn)
    if (i === 0) cam = { x: lerp(20, 30, eio(lt / 1.2)), y: lerp(-60, -20, eio(lt / 1.2)), z: lerp(0.8, 0.86, eio(lt / 1.2)) };
    else { const u = EASE.out(clamp(lt / 0.45, 0, 1)); cam = { x: lerp(30, 70, u), y: lerp(-20, -150, u), z: lerp(0.86, 1.13, u) + lt * 0.015 }; }
    // canvas + light
    const cc = g3CanvasCache(); g3TopCam(g, cam.x, cam.y, cam.z); g.drawImage(cc, -1300 + 60, -900 + 120);
    g3TopCam(g, cam.x, cam.y, cam.z); g3TopRainLight(g, T);
    // the sheet (settles in the first 0.28 s: it was just dropped)
    g3TopCam(g, cam.x, cam.y, cam.z); g.translate(land * 30, -land * 20); g.rotate(rot);
    const taps = [0.58, 0.75], tapK = i === 1 ? Math.max(...taps.map(a => { const d = lt - a; return d > -0.06 && d < 0.1 ? 1 - Math.abs(d - 0.02) / 0.08 : 0; })) : 0;
    g3Sheet(g, T, { lift: land * 0.6, hl: i === 1 ? ss(seg(lt, 0.8, 1.1)) * 0.0 : 0 });
    if (i === 1) {   // the ring circles CITY CHAMPION after the second tap; the phone corner taps it twice
      const cx = G3_SHEET.champX + G3_SHEET.champW / 2, cy = G3_SHEET.champY - 18;
      g3Ring(g, cx, cy, G3_SHEET.champW * 0.62, 56, ss(seg(lt, 0.82, 1.35)));
      const inK = EASE.out(clamp((lt - 0.12) / 0.32, 0, 1)), hov = lt > 0.45 ? (1 - tapK) * 22 : 0, tip = P(cx + G3_SHEET.champW * 0.5 + 30 + (1 - inK) * 700 + hov * 0.4, cy + 34 + (1 - inK) * 120 - hov * 0.5);
      if (lt > 0.12) g3PhoneHand(g, tip, 0.75, tapK);
      for (const a of taps) { const d = lt - a; if (d >= 0 && d < 0.5) { const p = tip; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.restore(); g3PulseTop(g, p.x, p.y, d); } }
    }
    finish(tl, T);
    return;
  }
  // over the landlord's shoulder, from above: a slow pan across the four old men skipping, to the broom on the corner post and the ghost
  const mood = 'g3rain'; g3Light(mood); const u = eio(seg(lt, 0.1, 2.9));
  camTo({ x: lerp(-40, 990, u), y: 470, z: 1.45 });
  const O = OLD.map((w, k) => k === 1 ? sgSkipStop(1, lt + 3, 3.9, { gazeStop: [0.6, -0.1], yawStop: 0.45 }) : sgSkip(w, OLD_POS[k][0], OLD_POS[k][1], lt + k * 0.7, { rate: [0.62, 0.55, 0.68, 0.5][k], ph: k * 1.9, emo: 'g3Old', yaw: 0.35, k }));
  const FaP = gymInPlace(0, -470, false), Fa = townFig('dex_father', FaP.x, FaP.y, SA * FaP.k, { hy: -0.462, lean: 0.03, fFx: -0.08, fBx: 0.08, hFx: -0.02, hFy: -0.44, hBx: 0.06, hBy: -0.45, tilt: 0.04 },
    { yaw: 0, pose: { faceFn: () => {}, neckFx: undefined, headFx: g3HairBack, bodyFx: g3CoatBack } });
  Fa.par = FaP.par; Fa.blur = 9; Fa.noFoot = true; g3PinHead(Fa, 150, 330); Fa.pal = Object.assign({}, Fa.pal, { jean: '#5a5258', jeanSh: '#3a3438' });
  const gh = ss(seg(lt, 1.6, 2.4)) * 0.4, GK = sgFig('kirito13', 985, 230, { hy: -0.452, lean: 0.04, hFx: -0.03, hFy: -0.43, hBx: 0.06, hBy: -0.44, tilt: 0.08 }, { emo: 'g3BandFlat', yaw: 0.25, pose: { faceFn: g3Face('g3BandFlat', 0, 0, { noEyes: true }), headFx: g3BandFx } });
  GK.alpha = gh; GK.blur = 1.2; g3Tint(GK, 'rgba(150,180,255,.35)');
  if (reg('s014', O.map((F, k) => [OLD[k], F]))) return;
  gymInBG(g, T, { mood }); g3Rain(g, T);
  drawFigs(g, O.slice().sort((a, b) => b.wz - a.wz), T);
  gymInFG(g, T, { mood, fgProps: false });
  g3BroomOnPost(g);
  if (gh > 0.01) drawFigs(g, [GK], T, { rays: false });
  drawFigs(g, [Fa], T, { rays: false });
  finish(tl, T);
};
function g3PulseTop(x, px, py, d) { x.save(); x.lineWidth = 6 * (1 - d / 0.5); x.strokeStyle = `rgba(200,170,255,${0.8 * (1 - d / 0.5)})`; x.beginPath(); x.ellipse(px, py, 20 + d * 260, 12 + d * 150, 0, 0, 7); x.stroke(); x.restore(); }
// the landlord seen from behind: slicked hair over the whole skull; the coat's back with its vent (no lapels, no buttons)
function g3HairBack(ctx, R) { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 1.0, 0, 7); ctx.clip(); ctx.fillStyle = grad(ctx, -R, -R, R, R, [[0, '#2a2018'], [1, '#0a0806']]); ctx.fillRect(-R, -R * 1.1, R * 2, R * 1.75);
  wl(ctx, 0.004, 'rgba(255,240,215,.3)'); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(R * (0.8 - i * 0.05), -R * (0.8 - i * 0.12)); ctx.quadraticCurveTo(0, -R * (0.9 - i * 0.1), -R * 0.9, -R * (0.3 - i * 0.1)); ctx.stroke(); } ctx.restore(); }
function g3CoatBack(ctx, n, h, o) { const hem = c => { c.moveTo(h.x - 0.075, h.y - 0.02); c.lineTo(h.x - 0.1, h.y + 0.27); c.lineTo(h.x + 0.1, h.y + 0.27); c.lineTo(h.x + 0.075, h.y - 0.02); c.closePath(); };
  part(ctx, hem, o, '#b08452', '#7a5732', '#ffe0b0', 0.02, 0.006); wl(ctx, 0.004, 'rgba(60,40,20,.7)'); line2(ctx, h.x + 0.005, h.y + 0.08, h.x + 0.006, h.y + 0.27); line2(ctx, n.x, n.y + 0.01, h.x, h.y - 0.02); }
// Kirito's broom, left leaning on the front-left corner post (drawn after the front posts)
function g3BroomOnPost(ctx) { const R = GYM_IN.ring, a = gymInP(R.x0 - 14, 575, R.z0 - 18), b = gymInP(R.x0 - 70, 900, R.z0 - 30), s = SA * a.s * 0.82;
  camSet(ctx, a.s); const d = dist(a, b), u = P((b.x - a.x) / d, (b.y - a.y) / d), top = P(a.x + u.x * 0.18 * s, a.y + u.y * 0.18 * s);
  broomAt(ctx, top, P(top.x + u.x * 10, top.y + u.y * 10), (d - 0.18 * s - 0.13 * s) / s, s); ctx.setTransform(1, 0, 0, 1, 0, 0); }

// ---------------------------------------------------------------- the talk at the ring corner (s015, s016): two-shot, both faces read
// the phone held in a black hand: fingers wrap the far edge, the thumb lies on the near edge (the stock phone was drawn over the fist)
function g3PhoneGrip(which) { const ph = phoneFx(which);
  return (ctx, fc, fu, oo, back) => { if ((which === 'B') !== back) return; ph(ctx, fc, fu, oo, back);
    ctx.save(); ctx.translate(fc.x, fc.y - 0.02); ctx.rotate(-0.25); ctx.fillStyle = '#17151b'; wl(ctx, 0.005, '#000');
    ctx.beginPath(); ctx.ellipse(0.004, 0.026, 0.03, 0.022, 0, 0, 7); ctx.fill(); ctx.stroke();   // palm round the lower half
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(0.014, -0.012 + i * 0.017, 0.022, 0.015, 0.007); ctx.fill(); ctx.stroke(); }   // fingers over the far edge
    ctx.beginPath(); ctx.roundRect(-0.034, -0.006, 0.02, 0.034, 0.009); ctx.fill(); ctx.stroke();   // thumb on the near edge
    ctx.strokeStyle = 'rgba(200,190,220,.35)'; ctx.lineWidth = 0.003; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0.03, -0.005 + i * 0.017, 0.005, -1.2, 0.6); ctx.stroke(); }
    ctx.restore(); }; }
function g3TalkFigs(tl, o) {
  const fv = o.fv || 0, f = Math.round(tl * 30);
  const Fa = g3Father(G3_FA[0], G3_FA[1], Object.assign({ lean: 0.03 + g3Breath(tl), tilt: 0.06, hFx: 0.12, hFy: -0.6, hBx: 0.15, hBy: -0.45 }, o.fq || {}),
    { mir: true, yaw: 0.4, gaze: o.fgaze || [0.85, 0.42], armFOver: true, armBOver: false, pose: { handFx: g3PhoneGrip('F'), faceFn: g3Face(o.femo || 'g3Smug', fv, f, { blink: g3Blink(tl, o.fblink || []) }) } });
  const N = g3Nana(G3_NA[0], G3_NA[1], Object.assign({ hy: -0.445 + g3Breath(tl, 1), tilt: -0.04 }, o.nq || {}),
    { yaw: 0.4, gaze: o.ngaze || [0.85, -0.6], faceFn: g3Face(o.nemo || 'g3Steel', o.nv || 0, f, { grim: true, blink: g3Blink(tl, o.nblink || []) }) });
  return { Fa, N };
}
SHOT.c03_s015 = (tl, sh, T) => {   // "A champion that year, Nana. | Not a photograph. | I'm being generous."
  const mood = 'g3rain'; g3Light(mood); const v = g3Lip('c03_s015', 'dex', tl);
  // gestures: small beats with the phone hand at the chest; on "photograph" a backhand flick of the phone out past his shoulder toward the frame behind him; on "generous" a hand to the chest, a little bow
  const K = [[0, { hFx: 0.12, hFy: -0.6, tilt: 0.06, lean: 0.03 }], [0.5, { hFx: 0.15, hFy: -0.62, tilt: 0.05, lean: 0.04 }], [1.0, { hFx: 0.11, hFy: -0.58, tilt: 0.07, lean: 0.03 }], [1.6, { hFx: 0.15, hFy: -0.63, tilt: 0.05, lean: 0.04 }],
    [2.55, { hFx: 0.12, hFy: -0.6, tilt: 0.06, lean: 0.03 }], [2.62, { hFx: 0.14, hFy: -0.64, tilt: 0.07, lean: 0.04 }], [2.7, { hFx: -0.4, hFy: -0.66, tilt: 0.0, lean: 0.0 }, 'out'], [3.55, { hFx: -0.39, hFy: -0.65, tilt: 0.0, lean: 0.0 }],
    [3.95, { hFx: 0.06, hFy: -0.52, tilt: 0.06, lean: 0.03 }], [4.3, { hFx: 0.04, hFy: -0.62, tilt: 0.12, lean: 0.07 }], [5.76, { hFx: 0.04, hFy: -0.62, tilt: 0.1, lean: 0.06 }]];
  const q = keyed(tl, K), flick = tl > 2.64 && tl < 3.8;
  const { Fa, N } = g3TalkFigs(tl, { fv: v, fq: q, femo: tl > 4.25 ? 'g3Polite' : 'g3Smug', fblink: [1.9, 4.0], nblink: [1.3, 3.3, 5.2] });
  if (flick) { Fa.pose.armFOver = false; Fa.pose.gaze = [-0.95, -0.3]; Fa.pose.yaw = 0.05; }
  const c0 = g3Frame2(N, Fa, P(400, 640), P(880, 390)); camTo({ x: c0.x - tl * 3, y: c0.y, z: c0.z + tl * 0.01 });
  if (reg('s015', [['dex_father', Fa], ['nana', N]])) return;
  gymInBG(g, T, { mood, ropesFG: false }); g3Rain(g, T); g3PhotoGlint(g, T, flick ? 0.25 + 0.75 * ss(seg(tl, 2.72, 2.9)) * (1 - ss(seg(tl, 3.4, 3.8))) : 0.25);
  N.blur = 4.5; drawFigs(g, [Fa, N], T);
  gymInFG(g, T, { mood, fgProps: false, ropesFG: false });
  if (tl > 2.64 && tl < 3.05) swoosh(g, arcPts(uu => W2S(figWorld(Fa, P(lerp(0.13, -0.4, uu), lerp(-0.62, -0.66, uu) - Math.sin(uu * Math.PI) * 0.06)), Fa.par), 0, 1, 6), tl - 2.7, '255,240,220', 0.3);
  finish(tl, T);
};
// a soft glint on the dusty frame's glass (back wall above the ring)
function g3PhotoGlint(ctx, t, k) { if (k <= 0.01) return; const p = gymInScr(1712, 446, GYM_IN.zW); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.filter = 'blur(2px)';
  const g2 = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 60 * p.k); g2.addColorStop(0, `rgba(230,240,255,${0.45 * k})`); g2.addColorStop(1, 'rgba(230,240,255,0)'); ctx.fillStyle = g2; ctx.fillRect(p.x - 80 * p.k, p.y - 80 * p.k, 160 * p.k, 160 * p.k);
  ctx.filter = 'none'; star4(ctx, p.x, p.y, 18 * p.k * k, `rgba(255,255,255,${0.8 * k})`); ctx.restore(); }
SHOT.c03_s016 = (tl, sh, T) => {   // "You're being a landlord." Nana sharp against the rainy window; his smirk drops behind her
  const mood = 'g3rain'; g3Light(mood); const v = g3Lip('c03_s016', 'nana', tl), drop = tl > 1.2;
  const { Fa, N } = g3TalkFigs(tl + 6, { nv: v, nemo: tl > 1.0 ? 'g3SteelUp' : 'g3Steel', nq: { tilt: -0.04 - 0.04 * ss(seg(tl, 0.9, 1.2)) }, ngaze: [0.85, -0.65],
    femo: drop ? 'g3Stung' : 'g3Smug', fq: { hFx: 0.06, hFy: -0.52, tilt: drop ? 0.02 : 0.06, lean: drop ? 0.0 : 0.03 }, fblink: [1.32], nblink: [1.8] });
  const c0 = g3Frame2(N, Fa, P(780, 640), P(1310, 380)); camTo({ x: c0.x + tl * 4, y: c0.y, z: c0.z + tl * 0.02 });
  if (reg('s016', [['dex_father', Fa], ['nana', N]])) return;
  gymInBG(g, T, { mood, ropesFG: false }); g3Rain(g, T);
  Fa.blur = 3.5; drawFigs(g, [Fa, N], T);
  gymInFG(g, T, { mood, fgProps: false, ropesFG: false });
  finish(tl, T);
};

// ---------------------------------------------------------------- s017: her hand closes on the bottom rope behind her; "I know what a city title costs."
// she has stepped back against the ring's front ropes (facing him, right); her near hand reaches back to the bottom rope beside her hip
function g3Grip(ctx, x, y, s, k, dir = -1) {   // her hand over a rope seen from the side, close: a small dark old hand; k 0 = resting open on top .. 1 = fingers wrapped round
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const shape = c => {
    c.beginPath(); c.moveTo(-0.55, -0.3); c.quadraticCurveTo(-0.1, -0.42, 0.28, -0.3); c.quadraticCurveTo(0.42, -0.2, 0.36, -0.06); c.lineTo(-0.5, 0.0); c.closePath(); c.fill(); c.stroke();   // back of the hand on top of the rope
    for (let i = 0; i < 4; i++) { const fx = 0.3 - i * 0.2, a = lerp(0.15, 1.35, k); c.save(); c.translate(fx, -0.12); c.rotate(a + i * 0.05);   // fingers curl over the far side and down
      c.beginPath(); c.roundRect(-0.07, -0.07, 0.34 - i * 0.02, 0.14, 0.07); c.fill(); c.stroke(); c.restore(); }
    c.save(); c.translate(-0.42, -0.08); c.rotate(lerp(0.3, 0.9, k)); c.beginPath(); c.roundRect(-0.06, -0.06, 0.3, 0.12, 0.06); c.fill(); c.stroke(); c.restore(); };   // thumb under, toward us
  ctx.fillStyle = C.line; ctx.strokeStyle = C.line; ctx.lineWidth = 0.08; shape(ctx);
  ctx.fillStyle = grad(ctx, 0, -0.45, 0, 0.3, [[0, '#34303e'], [1, '#18161e']]); ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 0.001; shape(ctx);
  ctx.strokeStyle = 'rgba(170,150,195,.5)'; ctx.lineWidth = 0.018; for (let i = 0; i < 4; i++) { const fx = 0.3 - i * 0.2; ctx.beginPath(); ctx.arc(fx, -0.12, 0.05, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke(); }   // knuckles
  ctx.beginPath(); ctx.moveTo(-0.45, -0.24); ctx.quadraticCurveTo(-0.15, -0.3, 0.15, -0.26); ctx.lineWidth = 0.014; ctx.strokeStyle = 'rgba(150,135,175,.4)'; ctx.stroke();   // an old vein
  ctx.beginPath(); ctx.moveTo(-0.5, -0.31); ctx.quadraticCurveTo(-0.1, -0.43, 0.26, -0.31); ctx.lineWidth = 0.03; ctx.strokeStyle = 'rgba(205,220,255,.55)'; ctx.stroke();   // window rim on top
  ctx.restore();
}
SHOT.c03_s017 = (tl, sh, T) => {
  const mood = 'g3rain'; g3Light(mood); const v = g3Lip('c03_s017', 'nana', tl), f = Math.round(tl * 30), grip = ss(seg(tl, 0.3, 0.55)), squeeze = ss(seg(tl, 1.85, 2.05)) * (1 - ss(seg(tl, 2.3, 2.6)));
  const R = GYM_IN.ring, nx = G3_NA[0], nz = G3_NA[1], look = tl > 2.35;
  const ry = GYM_IN.FL - GYM_IN.RH - R.ropes[0], rp = gymInP(nx + 70, ry + 1, R.z0);   // the bottom rope out to her side, clear of her body
  const N = g3Nana(nx, nz, { hy: -0.445 + g3Breath(tl, 2), lean: 0.02, tilt: -0.04 - 0.02 * squeeze, hBx: 0.08, hBy: -0.41 },
    { yaw: 0.45, gaze: look ? [-0.1, -0.85] : [0.9, -0.55], armFOver: false, faceFn: g3Face(look ? 'g3SteelUp' : 'g3Steel', v, f, { grim: true, blink: g3Blink(tl, [1.5]) }) });
  N.pose.handF = P((rp.x - N.x) / N.s * (N.mir ? -1 : 1), (rp.y - N.y) / N.s - 0.012 * grip);
  const hd = g3HeadD(N), c0 = g3Aim(hd.x, hd.y, N.par, 1010, 360, 3.1); camTo({ x: c0.x + tl * 2, y: c0.y + tl * 1.5, z: c0.z + tl * 0.03 });
  if (reg('s017', [['nana', N]])) return;
  gymInBG(g, T, { mood, dof: 11, ropesFG: false }); g3Rain(g, T, { dof: 11 }); g3PhotoGlint(g, T, 0.35 + 0.3 * Math.sin(tl * 1.3) ** 2);
  drawFigs(g, [N], T);
  gymInFG(g, T, { mood, fgProps: false, ropesFG: false });
  // the close hand over the rope: the rope runs under the palm, the fingers wrap over it
  const hs = W2S(figWorld(N, realHand(N.pose, 'handF')), N.par), hk = 0.15 * N.s * (1 + (CAM.z - 1) * N.par), rs = gymInScr(nx + 70, ry, R.z0);
  g3Grip(g, hs.x, rs.y + hk * 0.1, hk, grip * (0.85 + 0.15 * squeeze), -1);
  finish(tl, T);
};

// ---------------------------------------------------------------- s026: after closing. One lamp still burns by the door; the bandaged boy feels his way in; Nana, at the switch, turns it off for him and turns to him.
Object.assign(GYMIN_MOOD, { g3one: Object.assign({}, GYMIN_MOOD.night, { bulbs: [1.05, 0, 0, 0, 0, 0], amb: [0.08, 0.07, 0.09] }) });
Object.assign(GYMIN_MOOD.g3dark, { amb: [0.05, 0.075, 0.17], sun: { D: [-0.25, 0.5, -1], c: [0.45, 0.6, 1.0], I: 0.6 } });
Object.assign(EMO_G, {
  g3NanaSw:   { lid: [-0.35, -0.35], open: 0.95, pupil: 0.9, look: [0.6, -0.55], brow: { y: -0.05, inner: -0.004, outer: 0.002, arch: 0.004 }, mouth: 'line' },
  g3NanaSoft: { lid: [-0.5, -0.5], open: 0.95, pupil: 1.05, look: [0.75, 0.05], brow: { y: -0.054, inner: -0.016, outer: 0.006, arch: 0.004 }, mouth: 'none' },   // soft, sad, a small welcome
});
// an old pair of red gloves hanging by their laces from a nail on the back wall
function g3WallGloves(ctx, wx, wy, dark) { const p = gymInScr(wx, wy, GYM_IN.zW), k = p.k; gymInRot(ctx); ctx.save(); ctx.lineJoin = 'round';
  ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.arc(p.x, p.y, 2.5 * k, 0, 7); ctx.fill();
  [[-1, 0.12], [1, -0.1]].forEach(([sd, r]) => { ctx.save(); ctx.translate(p.x + sd * 4 * k, p.y); ctx.rotate(r);
    ctx.strokeStyle = '#d8d0c0'; ctx.lineWidth = 1.5 * k; line2(ctx, 0, 0, sd * 6 * k, 26 * k);
    ctx.translate(sd * 7 * k, 50 * k); ctx.fillStyle = dark ? '#4a1c24' : '#9a2a2e'; ctx.strokeStyle = GL; ctx.lineWidth = 2.2 * k;
    ctx.beginPath(); ctx.ellipse(0, 0, 15 * k, 22 * k, 0, 0, 7); ctx.fill(); ctx.stroke();   // the fist
    ctx.beginPath(); ctx.ellipse(-sd * 13 * k, 2 * k, 7 * k, 10 * k, sd * 0.3, 0, 7); ctx.fill(); ctx.stroke();   // the thumb
    ctx.fillStyle = dark ? '#6a6058' : '#e8e0d0'; ctx.beginPath(); ctx.roundRect(-11 * k, -30 * k, 22 * k, 10 * k, 3 * k); ctx.fill(); ctx.stroke();   // the cuff
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-5 * k, -6 * k, 4 * k, 9 * k, 0.2, 0, 7); ctx.fill();
    ctx.restore(); }); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); }
function g3SoftSmile(base) { return (ctx, R, e, t) => { base(ctx, R, e, t); brush(ctx, 0.004 - 0.016, MY - 0.002, 0.004, MY + 0.007, 0.004 + 0.016, MY - 0.002, 0.006, 0.006); }; }
SHOT.c03_s026 = (tl, sh, T) => {
  const B0 = GYM_IN.bulbs[0], B0s = { ...B0 }; Object.assign(B0, { x: -320, y: 540, z: 600 });
  const click = 2.62, off = tl >= click, mood = off ? 'g3dark' : 'g3one';
  if (off) g3Light('g3dark'); else { gymInLight({ mood: 'night' }); Object.assign(LIT, { lamp: { x: -430, y: 430 }, rays: 0.7, key: [255, 175, 110], rim: [255, 205, 150], backL: [255, 140, 90], backR: [110, 150, 255], backK: 0.6, falloff: 1.0 }); }
  const door = ss(seg(tl, 0.15, 0.6));
  // Kirito: out of the stairwell, through the door, a few short careful steps along the wall toward her; near hand out ahead
  const path = d => d < 110 ? { x: -525, z: 800 - d } : { x: -525 + (d - 110), z: 690 };
  const walkT = clamp(tl - 0.45, 0, 2.1), wu = walkT / 2.1, D = 245 * (wu - 0.15 * wu * wu) / 0.85, stop = tl > 2.55;
  const K = sgStroll('kirito13', path, D, { step: 46, emo: 'g3BandFlat', yaw: 0.3, armFOver: true, armBOver: false,
    q: { lean: 0.03, tilt: stop ? -0.06 * ss(seg(tl, 2.7, 3.1)) : 0.05, hFx: 0.2, hFy: -0.6, hBx: -0.02, hBy: -0.52 },
    pose: { faceFn: g3Face(tl > 3.3 ? 'g3BandEase' : 'g3BandFlat', 0, 0, { noEyes: true }), headFx: g3BandFx } });
  K.noBalance = true;
  // Nana at the switch, three-quarter front, facing the door (left); lit by the last lamp; her near hand goes up to the plate, clicks, comes down; she turns to him
  const nx = -195, nz = 700, reach = ss(seg(tl, 1.7, 2.3)) * (1 - ss(seg(tl, 2.9, 3.4))), turn = ss(seg(tl, 2.8, 3.3));
  const soft = tl > 3.0, nf = g3Face(soft ? 'g3NanaSoft' : 'g3NanaSw', 0, 0, { blink: g3Blink(tl, [0.9, 3.05]) });
  const N = g3Nana(nx, nz, { hy: -0.445 + g3Breath(tl, 3), lean: 0.03, tilt: 0.02 - 0.05 * turn, hBx: 0.08, hBy: -0.41 },
    { mir: true, yaw: lerp(0.6, 0.4, turn), gaze: tl < 1.4 ? [0.5, 0.0] : turn > 0.5 ? [0.85, 0.05] : [0.55, -0.6], armFOver: true, faceFn: soft ? g3SoftSmile(nf) : nf });
  const sp = gymInP(-262, 642 + 6, GYM_IN.zW), rest = P(0.02, -0.41), tgt = P((sp.x - N.x) / N.s * (N.mir ? -1 : 1) + 0.15, (sp.y - N.y) / N.s), flickD = tl > click - 0.06 && tl < click + 0.1 ? 0.03 : 0;
  N.pose.handF = P(lerp(rest.x, tgt.x, reach), lerp(rest.y, tgt.y, reach) + flickD * reach);
  N.noBalance = true;
  // camera: close on the two of them, a slow push in
  const u = eio(seg(tl, 0, 4.84)), hd = g3HeadD(N), cA = g3Aim(hd.x, hd.y, N.par, 1330, 400, 4.6), cB = g3Aim(hd.x, hd.y, N.par, 1260, 420, 5.3);
  camTo({ x: lerp(cA.x, cB.x, u), y: lerp(cA.y, cB.y, u), z: lerp(cA.z, cB.z, u) });
  if (reg('s026', [['kirito13', K], ['nana', N]])) return;
  gymInBG(g, T, { mood, door, dof: 3.5 }); g3Rain(g, T, { night: true, dof: 3.5 }); g3Switch(g, !off); g3WallGloves(g, -200, 445, off);
  const D0 = GYM_IN.door, dA = gymInScr(D0.x0, D0.y0, GYM_IN.zW), dB = gymInScr(D0.x1, D0.y1, GYM_IN.zW);
  if (off) { g3Tint(K, 'rgba(40,60,130,.3)'); g3Tint(N, 'rgba(40,60,130,.28)'); } else { g3Tint(K, 'rgba(40,20,10,.08)'); g3Tint(N, 'rgba(40,20,10,.06)'); }
  if (K.wz > GYM_IN.zW - 10) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(dA.x, dA.y, dB.x - dA.x, dB.y - dA.y); g.clip(); drawFigs(g, [K], T, { rays: false }); g.restore(); drawFigs(g, [N], T); }
  else drawFigs(g, [K, N], T);
  gymInFG(g, T, { mood, fgProps: false, dof: 3.5 });
  if (off) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(70,95,170,1)'; g.globalAlpha = 0.35; g.fillRect(0, 0, W, H); g.restore(); }   // deep blue after the click
  if (tl > click && tl < click + 0.12) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(0,0,0,${0.3 * (1 - (tl - click) / 0.12)})`; g.fillRect(0, 0, W, H); }
  Object.assign(B0, B0s);
  finish(tl, T);
};
