// SET KIT (library, bx-sets): shared building blocks for the film's sets, so every place is built and lit the same way.
// - lit 2D characters (stand-ins until the cast lands): a card with a crisp rim from a stated light, a soft contact shadow, a tint;
// - prop cards that turn to face the camera around the vertical axis (orbits and crane moves never catch them edge-on);
// - "cross" cards for thin long things (ropes, truss chords, pipes): two cards at 90 degrees read from any angle;
// - glow cards for hot points (bloom only on the hottest points: docs/STYLE.md "Crisp, not milky");
// - floating dust in a light cone; the crisp LOOK used by every set (true blacks, no haze wash, bloomWide <= 0.1, grain <= 0.02).
import * as K from '/core/kit.js'; import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { drawTop } from '/scenes/lib/topview2d.js'; const { THREE } = K;

/** the crisp finish every set starts from (docs/STYLE.md); pass overrides per set */
export function crispLook(E, over = {}) {
  E.applyLook('night', Object.assign({ lift: '#000000', haze: 0, vig: 0.28, split: 0.06, bloomWide: 0.08, sat: 1.08, contrast: 1.12, grain: 0.015, soft: 0, rim: 0, dofAmt: 6, dofRange: 0.25, bars: 0, ca: 0 }, over));
}

/** rim presets: [{dir: [dx, dy] screen direction toward the light, col, a, w (head radii)}] */
export const RIM = {
  top:      [{ dir: [0.15, -1], col: 'rgba(255,250,240,1)', a: 0.95, w: 0.07 }, { dir: [0, 1], col: 'rgba(120,150,255,1)', a: 0.28, w: 0.04 }],   // hard top light + cool bounce off the canvas
  topSoft:  [{ dir: [0.15, -1], col: 'rgba(255,246,232,1)', a: 0.55, w: 0.05 }],
  window:   (side = 1) => [{ dir: [side, -0.35], col: 'rgba(240,246,255,1)', a: 0.75, w: 0.07 }],                                              // soft daylight from a window on one side
  warm:     (side = 1) => [{ dir: [side, -0.5], col: 'rgba(255,205,140,1)', a: 0.85, w: 0.07 }],
  back:     [{ dir: [-1, -0.2], col: 'rgba(255,255,255,1)', a: 0.8, w: 0.06 }, { dir: [1, -0.2], col: 'rgba(255,255,255,1)', a: 0.8, w: 0.06 }],   // backlit doorway: both edges
};

/** a lit stick-figure card (the approved rig; pass opts.col etc. for stand-ins). Soles sit on y = floorY at (x, z).
 *  Cards are cut out at alpha 0.5 (no soft edges): the contact shadow is a solid colour, pass one that suits the floor.
 *  rim: RIM preset; tint: [r,g,b] multiplier (0.4 = in shadow). P.place(x, z), P.face(camera) turns the card to the camera, P.redraw() after opts change. */
export function person(E, { sM = 0.235, ppm = 420, opts = {}, pos = [0, 0], floorY = 0, rim = RIM.top, tint = [1, 1, 1], shadow = '#2a2830', top = 0 } = {}) {
  const { scene } = E;
  const KW = 2.6, KH = 2.2 + top * sM, sP = sM * ppm, y0 = (1.25 + top) * sP, soleY = y0 + 6.3325 * sP, P = { opts, sM, rim, floorY };
  let oc, tc;
  P.draw = (g, W, H) => { oc = oc || new OffscreenCanvas(W, H); const og = oc.getContext('2d');
    og.clearRect(0, 0, W, H); drawKiritoHoodie(og, W / 2, y0, sP, Object.assign({ sM }, P.opts)); g.clearRect(0, 0, W, H); g.drawImage(oc, 0, 0);
    if (!P.rim) return; tc = tc || new OffscreenCanvas(W, H); const tg = tc.getContext('2d'), ins = 0.075 * sP * 0.55;
    for (const { dir, col, a = 1, w = 0.06 } of P.rim) { const n = Math.hypot(...dir) || 1, lx = dir[0] / n, ly = dir[1] / n, bw = w * sP;
      for (const [k0, k1, aa] of [[ins, ins + bw, a], [ins + bw, ins + bw * 3.2, a * 0.22]]) {   // crisp band on the lit edge, then a faint inner falloff
        tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * k0, -ly * k0);
        tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * k1, -ly * k1);
        tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0);
        tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.globalAlpha = aa; tg.fillRect(0, 0, W, H); tg.globalAlpha = 1; g.drawImage(tc, 0, 0); } } };
  P.card = card(scene, KW, KH, P.draw, { pos: [pos[0], floorY + KH / 2 - (KH - soleY / ppm), pos[1]], ppm });
  P.card.material.uniforms.uTint.value.setRGB(...tint);
  P.shadow = shadow ? card(scene, 1.1 * sM / 0.235, 0.34 * sM / 0.235, (g, W, H) => { g.fillStyle = shadow; g.beginPath(); g.ellipse(W / 2, H / 2, W / 2 - 2, H / 2 - 2, 0, 0, 7); g.fill(); },
    { pos: [pos[0], floorY + 0.004, pos[1]], rot: [-Math.PI / 2, 0, 0], ppm: 100 }) : null;
  P.place = (x, z) => { P.card.position.x = x; P.card.position.z = z; if (P.shadow) { P.shadow.position.x = x; P.shadow.position.z = z; } };
  P.face = cam => { P.card.rotation.y = Math.atan2(cam.position.x - P.card.position.x, cam.position.z - P.card.position.z); };
  P.redraw = () => P.card.userData.redraw(P.draw);
  P.tint = (r, g, b) => P.card.material.uniforms.uTint.value.setRGB(r, g, b);
  return P;
}

/** cards that turn to face the camera around the vertical axis: list.push(card); call faceAll(camera) after the camera is placed */
export function billboards() { const list = [];
  return { list, add(c) { list.push(c); return c; }, face(cam) { for (const c of list) { if (!c.visible) continue; const p = c.getWorldPosition(new THREE.Vector3()); c.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - (c.parent && c.parent.isGroup ? c.parent.rotation.y : 0); } } };
}

/** a thin long thing between two points as two crossed cards (one upright, one flat) so it reads from every angle.
 *  draw(g, W, H, flat) paints the strip along its length (W = length). w = thickness in metres. */
export function cross(scene, a, b, w, draw, { ppm = 200, both = true } = {}) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), mid = A.clone().add(B).multiplyScalar(0.5);
  const grp = new THREE.Group(); grp.position.copy(mid); scene.add(grp);
  const dir = B.clone().sub(A).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir); grp.quaternion.copy(q);
  const tmp = new THREE.Scene();
  const up = card(tmp, L, w, (g, W, H) => draw(g, W, H, false), { ppm }); grp.add(up);
  if (both) { const fl = card(tmp, L, w, (g, W, H) => draw(g, W, H, true), { ppm, rot: [Math.PI / 2, 0, 0] }); grp.add(fl); }
  return grp;
}

/** additive glow card for a hot point (lamp lens, phone flash): faces the camera when you call g.face(camera) */
export function glow(E, pos, size, { col = [255, 248, 236], core = 0.9, opacity = 0.8, rays = false, ppm = 80 } = {}) {
  const c = card(E.overlay, size, size, (g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2);
    gr.addColorStop(0, `rgba(${col},${core})`); gr.addColorStop(0.08, `rgba(${col},${core * 0.6})`); gr.addColorStop(0.3, `rgba(${col},${core * 0.12})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (rays) { g.strokeStyle = `rgba(${col},0.14)`; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.3; g.lineWidth = W * 0.008; g.beginPath(); g.moveTo(W / 2 - Math.cos(a) * W * 0.45, H / 2 - Math.sin(a) * H * 0.45); g.lineTo(W / 2 + Math.cos(a) * W * 0.45, H / 2 + Math.sin(a) * H * 0.45); g.stroke(); } } },
    { pos, ppm, overlay: true, opacity, depth: true });
  c.face = cam => c.quaternion.copy(cam.quaternion);
  return c;
}

/** dust motes drifting in a light: box [x0,x1]x[y0,y1]x[z0,z1]; returns update(t) */
export function dust(E, box, { n = 140, col = '#fff2dc', size = [0.006, 0.014], seed = 17, alpha = 0.45 } = {}) {
  const r = K.rnd(seed), D = E.addParticles(n, { col, soft: 1, additive: true }), q = [];
  for (let i = 0; i < n; i++) q.push([K.lerp(box[0], box[1], r()), K.lerp(box[2], box[3], r()), K.lerp(box[4], box[5], r()), r() * 6.28, K.lerp(size[0], size[1], r())]);
  return t => { for (let i = 0; i < n; i++) { const p = q[i]; D.pos[i * 3] = p[0] + Math.sin(t * 0.37 + p[3]) * 0.12; D.pos[i * 3 + 1] = p[1] + ((t * 0.05 + p[3]) % 1 - 0.5) * 0.2; D.pos[i * 3 + 2] = p[2] + Math.cos(t * 0.29 + p[3] * 2) * 0.12;
    D.size[i] = p[4]; D.alpha[i] = alpha * (0.5 + 0.5 * Math.sin(t * 1.7 + p[3] * 3)); } D.commit(); };
}

/** autofocus on a world point (DOF only behind it is the caller's job: keep dofRange generous) */
export function focusOn(E, x, y, z) { const v = new THREE.Vector3(x, y, z).project(E.camera); E.LOOK.focusUV = [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5]; }

/** simple text in a font that exists on every render box */
export const FONT = (px, w = 900) => `${w} ${px}px "Liberation Sans", Helvetica, Arial, sans-serif`;

/** '#rrggbb' scaled by k (sRGB, for darkening/lightening drawn colours) */
export function scaleHex(h, k) { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }

/** the camera's look-down angle in degrees (0 = level, 90 = straight down). docs/STYLE.md: standing cards only up to 45. */
export function lookDownDeg(cam) { const d = new THREE.Vector3(); cam.getWorldDirection(d); return Math.asin(Math.max(-1, Math.min(1, -d.y))) * 180 / Math.PI; }

/** a character seen straight from above (topview2d.js) lying on the floor plane at (x, floorY, z); for true top-down shots.
 *  T.set(opts) repaints (heading, pose...), T.place(x, z). Pair it with a standing person() and swap with T.show(cam, P) by look-down angle. */
export function topView(E, { sM = 0.235, ppm = 500, opts = {}, pos = [0, 0], floorY = 0 } = {}) {
  const S = 6.4 * sM, T = { opts };
  const draw = (g, W, H) => { g.clearRect(0, 0, W, H); drawTop(g, W / 2, H / 2, sM * (W / S), T.opts); };
  T.card = card(E.scene, S, S, draw, { pos: [pos[0], floorY + 0.006, pos[1]], rot: [-Math.PI / 2, 0, 0], ppm });
  T.set = o => { Object.assign(T.opts, o); T.card.userData.redraw(draw); };
  T.place = (x, z) => { T.card.position.x = x; T.card.position.z = z; };
  /** shows the top view and hides the standing card P when the camera looks down more than `deg` degrees */
  T.show = (cam, P, deg = 50) => { const top = lookDownDeg(cam) > deg; T.card.visible = top; if (P) { P.card.visible = !top; if (P.shadow) P.shadow.visible = !top; } return top; };
  return T;
}

/** a registry of named cards that can all be repainted later (time of day, greyscale): mk(name, w, h, draw, opts) -> card.
 *  R.redraw(names?) repaints; R.k holds shared state the draw functions read (e.g. R.k.time, R.k.sat). */
export function registry(E) {
  const parts = {}, R = { parts, k: { sat: { '*': 1 } } };
  R.mk = (name, w, h, draw, opts) => { const fn = (g, W, H, ppm) => { const k = R.k.sat[name] ?? R.k.sat['*']; g.clearRect(0, 0, W, H); draw(g, W, H, ppm); if (k < 0.999) { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, H); g.filter = `saturate(${k})`; g.drawImage(c, 0, 0); g.filter = 'none'; } };   // one filtered copy: a filter on every draw call is very slow
    const c = card(E.scene, w, h, fn, opts); c.userData.part = name; (parts[name] = parts[name] || []).push([c, fn]); return c; };
  R.redraw = names => { for (const n in parts) if (!names || names.includes(n)) for (const [c, fn] of parts[n]) c.userData.redraw(fn); };
  R.tint = (rgb, skip = []) => { for (const n in parts) if (!skip.includes(n)) for (const [c] of parts[n]) c.material.uniforms.uTint.value.setRGB(...rgb); };
  return R;
}

/** keep a character and the props it touches from crossing: every item turns to the camera and sits on the camera->anchor line,
 *  d metres toward the camera (d > 0: in front of the anchor, d < 0: behind). items: [[card, d], ...]; anchor [x, z]. */
export function layer(cam, at, items) { const dx = cam.position.x - at[0], dz = cam.position.z - at[1], n = Math.hypot(dx, dz) || 1, ry = Math.atan2(dx, dz);
  for (const [c, d] of items) { c.position.x = at[0] + dx / n * d; c.position.z = at[1] + dz / n * d; c.rotation.y = ry - (c.parent && c.parent.isGroup ? c.parent.rotation.y : 0); } }

/** QA: does a character card cut through an upright card (wall, chair, bag, door ...)? Checks the body footprint (not the empty card margin)
 *  against the bottom edge of every visible upright card in the scene; returns [{who, part, at}] and prints a warning. Call after the camera
 *  and the characters are placed. people: [{P, name}] from person(); skip: cards to ignore (cards that are layered with layer()). */
export function clipCheck(scene, people, { skip = [], label = '' } = {}) { const out = [], V = (x, y, z) => new THREE.Vector3(x, y, z);
  const seg = (a, b, c, d) => { const cr = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return cr(a, b, c) * cr(a, b, d) < 0 && cr(c, d, a) * cr(c, d, b) < 0; };
  scene.updateMatrixWorld(true);
  for (const { P, name } of people) { if (!P.card.visible) continue; const c = P.card, hw = 0.24 * P.sM / 0.235, y0 = P.floorY, y1 = y0 + 1.45 * P.sM / 0.235;
    const r = V(1, 0, 0).applyQuaternion(c.getWorldQuaternion(new THREE.Quaternion())), cp = c.getWorldPosition(V()), A = [cp.x - r.x * hw, cp.z - r.z * hw], B = [cp.x + r.x * hw, cp.z + r.z * hw];
    scene.traverse(o => { if (!o.isMesh || o === c || o === P.shadow || skip.includes(o) || !o.geometry?.parameters?.width) return; let vis = true; for (let q = o; q; q = q.parent) if (!q.visible) vis = false; if (!vis) return;
      const { width: w, height: h } = o.geometry.parameters, m = o.matrixWorld, p = [V(-w / 2, -h / 2, 0), V(w / 2, -h / 2, 0), V(w / 2, h / 2, 0)].map(v => v.applyMatrix4(m));
      if (Math.abs(p[2].y - p[1].y) < 0.2 * h) return;   // flat (floor, ceiling, tread): not a wall to walk through
      const ylo = Math.min(p[0].y, p[2].y), yhi = Math.max(p[0].y, p[2].y); if (yhi < y0 + 0.05 || ylo > y1) return;
      if (seg(A, B, [p[0].x, p[0].z], [p[1].x, p[1].z])) out.push({ who: name, part: o.userData.part || o.name || 'card', at: [+cp.x.toFixed(2), +cp.z.toFixed(2)] }); }); }
  if (out.length) console.warn('[clip]', label, JSON.stringify(out)); return out; }
