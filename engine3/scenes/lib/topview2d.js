// Characters seen straight from above (docs/STYLE.md: a true top-down shot never shows the standing card; it uses a top-view drawing
// lying on the floor plane). Same palette and poses as the side rig, so a shot can cut from the side view to the rafters.
// drawTop(g, x, y, s, opts): x,y = head centre in px on the floor card, s = px per head radius.
// opts: {heading (rad, 0 = facing +x / screen right on the card), pose: 'relaxed'|'guard'|'jab'|'cross'|'hook'|'walk'|'sweep'|'skip'|'lie'|'lie_down',
//        phase (walk/skip 0..1), col (rig colours), glove ('#hex' | {c}), shadow: [dx, dy] px offset of the cast shadow, light 0..1 top-light strength}
const COL0 = { h: '#7748cc', hL: '#9a72ea', hS: '#5532a0', hD: '#3f2380', pants: '#363b52', pantsS: '#252a3c', shoe: '#f1edf6', shoeS: '#b9b1c9', skin: '#2f2643', ink: '#0d0814' };
const shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = c => Math.round(k >= 0 ? c + (255 - c) * k : c * (1 + k)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

/** limb end positions in the figure's frame (f forward, l to the figure's right), head radii */
function layout(pose, phase = 0) {
  const sw = Math.sin(2 * Math.PI * phase);
  const L = { hands: [[0.15, -1.45], [0.15, 1.45]], feet: [[1.05, -0.5], [1.05, 0.5]], body: 0 };
  if (pose === 'guard' || pose === 'hook') { L.hands = [[1.35, -0.55], [1.05, 0.5]]; L.feet = [[1.55, -0.7], [-1.5, 0.65]]; if (pose === 'hook') L.hands[0] = [1.35, 0.05]; }
  if (pose === 'jab') { L.hands = [[2.45, -0.35], [1.0, 0.45]]; L.feet = [[1.6, -0.7], [-1.5, 0.65]]; }
  if (pose === 'cross') { L.hands = [[1.0, -0.6], [2.5, 0.0]]; L.feet = [[1.55, -0.7], [-1.4, 0.7]]; L.body = -0.35; }
  if (pose === 'walk') { L.hands = [[0.55 * sw, -1.15], [-0.55 * sw, 1.15]]; L.feet = [[1.4 * sw + 0.3, -0.48], [-1.4 * sw + 0.3, 0.48]]; }
  if (pose === 'sweep') { L.hands = [[1.4, -0.25 + 0.3 * sw], [1.0, 0.3 + 0.3 * sw]]; L.feet = [[1.3, -0.65], [-1.3, 0.6]]; }
  if (pose === 'skip') { L.hands = [[0.2, -1.35], [0.2, 1.35]]; L.feet = [[1.05, -0.35], [1.05, 0.35]]; }
  return L;
}

export function drawTop(g, x, y, s, opts = {}) {
  const C = Object.assign({}, COL0, opts.col || {}), pose = opts.pose || 'relaxed', OL = 0.075 * s, lit = opts.light ?? 1;
  const G = opts.glove ? (typeof opts.glove === 'string' ? { c: opts.glove } : opts.glove) : null;
  g.save(); g.translate(x, y); g.rotate(opts.heading || 0); g.lineJoin = 'round'; g.lineCap = 'round';
  const P = (f, l) => [f * s, l * s];
  const ell = (f, l, rf, rl, fill, rot = 0, ol = OL) => { g.beginPath(); g.ellipse(...P(f, l), rf * s, rl * s, rot, 0, 7); g.fillStyle = fill; g.fill(); if (ol) { g.strokeStyle = C.ink; g.lineWidth = ol; g.stroke(); } };
  const limb = (a, b, w, col) => { g.strokeStyle = C.ink; g.lineWidth = (w + 0.15) * s; g.beginPath(); g.moveTo(...P(...a)); g.lineTo(...P(...b)); g.stroke(); g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); };
  if (pose === 'lie' || pose === 'lie_down') {                // flat on the canvas, head at the origin, body along -f; lie = on the back, lie_down = face down
    const sh = opts.shadow || [0.1 * s, 0.1 * s]; g.save(); g.translate(sh[0], sh[1]); g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.ellipse(-3.3 * s, 0, 4.4 * s, 1.35 * s, 0, 0, 7); g.fill(); g.restore();
    const arm = opts.armsOut ? 1 : 0;
    for (const sd of [-1, 1]) { limb([-4.6, sd * 0.45], [-7.2, sd * (0.55 + 0.15 * arm)], 0.5, C.pants); ell(-7.55, sd * (0.6 + 0.15 * arm), 0.42, 0.24, C.shoe); }
    for (const sd of [-1, 1]) { const hand = [-1.6 - 2.1 * (1 - arm), sd * (1.4 + 1.4 * arm)]; limb([-1.6, sd * 1.0], hand, 0.42, C.h); if (G) ell(hand[0], hand[1], 0.4, 0.36, G.c); else ell(hand[0], hand[1], 0.2, 0.2, C.skin); }
    g.beginPath(); g.roundRect(-4.8 * s, -1.15 * s, 3.7 * s, 2.3 * s, 1.0 * s); g.fillStyle = C.h; g.fill(); g.strokeStyle = C.ink; g.lineWidth = OL; g.stroke();
    g.fillStyle = C.hS; g.fillRect(-4.6 * s, -0.95 * s, 0.25 * s, 1.9 * s);
    if (pose === 'lie') { g.beginPath(); g.ellipse(-2.6 * s, 0, 0.55 * s, 0.6 * s, 0, 0, 7); g.fillStyle = C.hS; g.fill(); }   // kangaroo pocket
    ell(-1.05, 0, 0.5, 0.95, pose === 'lie' ? C.hD : C.h);   // hood
    headTop(g, 0, 0, s, OL, lit, pose === 'lie_down'); g.restore(); return; }
  const L = layout(pose, opts.phase || 0);
  // cast shadow (hard top light: almost straight under, a little offset)
  const sh = opts.shadow || [0.15 * s, 0.2 * s]; g.save(); g.translate(sh[0], sh[1]); g.fillStyle = 'rgba(0,0,0,0.5)';
  g.beginPath(); g.ellipse(0, 0, 1.35 * s, 1.45 * s, 0, 0, 7); g.fill(); g.rotate(L.body); for (const [f, l] of L.hands) { g.beginPath(); g.arc(f * s, l * s, (G ? 0.45 : 0.25) * s, 0, 7); g.fill(); } g.restore();
  // feet poke out from under the body (sneakers point forward)
  for (const [f, l] of L.feet) { ell(f + 0.15, l, 0.45, 0.24, C.shoeS); ell(f + 0.22, l, 0.36, 0.2, C.shoe, 0, OL * 0.8); }
  // arms: shoulder -> hand
  g.save(); g.rotate(L.body);
  for (let k = 0; k < 2; k++) { const sd = k ? 1 : -1, [hf, hl] = L.hands[k], S0 = [-0.1, sd * 1.2];
    limb(S0, [hf, hl], 0.42, k ? C.hS : C.h);
    if (G) { ell(hf + 0.12, hl, 0.48, 0.4, G.c); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse((hf + 0.2) * s, (hl - 0.12) * s, 0.18 * s, 0.08 * s, 0, 0, 7); g.fill();
      ell(hf - 0.32, hl, 0.16, 0.34, G.cuff || shade(G.c, -0.35), 0, OL * 0.6); }
    else ell(hf + 0.05, hl, 0.22, 0.2, C.skin); }
  // shoulders + hood (hoodie from above: a rounded slab, lit on top, darker at the edges)
  const gr = g.createRadialGradient(-0.1 * s, 0, 0.2 * s, -0.1 * s, 0, 1.3 * s); gr.addColorStop(0, lit > 0.5 ? C.hL : C.h); gr.addColorStop(1, C.hS);
  ell(-0.15, 0, 0.78, 1.42, gr);
  ell(-0.78, 0, 0.42, 0.8, C.hD, 0, OL * 0.8);   // hood hanging behind the head
  g.restore();
  headTop(g, 0.05, 0, s, OL, lit, false);
  g.restore();
}

/** the head from above: black glossy ball, top light hot spot; the bolt and face are not visible from straight above */
function headTop(g, f, l, s, OL, lit, faceDown) {
  const x = f * s, y = l * s, r = s * 0.9;
  const gr = g.createRadialGradient(x - r * 0.15, y - r * 0.1, r * 0.05, x, y, r); gr.addColorStop(0, faceDown ? '#2a2236' : '#3e3354'); gr.addColorStop(0.6, '#1d1729'); gr.addColorStop(1, '#0d0a13');
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill(); g.strokeStyle = '#0d0814'; g.lineWidth = OL; g.stroke();
  g.fillStyle = `rgba(255,255,255,${0.45 * lit})`; g.beginPath(); g.ellipse(x - r * 0.12, y - r * 0.08, r * 0.28, r * 0.2, 0.4, 0, 7); g.fill();
  g.fillStyle = `rgba(255,255,255,${0.9 * lit})`; g.beginPath(); g.arc(x - r * 0.18, y - r * 0.12, r * 0.07, 0, 7); g.fill();
}
