// Chunk 2 house: kitchen (day / night), hallway with the front door, the door between them, laptop with a live canvas screen,
// and the exterior (garden by day, rain at night). One consistent floor plan so every shot agrees:
//   kitchen  x -2.5..2.5, z -2.2..2.2, ceiling 2.6. Window in the LEFT wall (x = -2.5). Door to the hallway in the BACK wall (z = -2.2), x 0.8..1.7.
//   table centre (-0.2, 0.76, -0.2); the parents sit on its +z side facing -z (towards the back wall / door). Counter on the right wall.
//   hallway  z -3.5..-2.2, x -3.6..3.0. Front door at the left end (x = -3.6). Its far wall (z = -3.5) takes the headlights and shadows.
import * as K from '/core/kit.js'; import { screen } from '/scenes/lib/human.js'; const { THREE } = K;
export const PLAN = { table: [-0.2, 0.76, -0.2], door: { x0: 0.8, x1: 1.7, z: -2.2, h: 2.1 }, front: { x: -3.6, z0: -3.2, z1: -2.45 }, win: { x: -2.5, z0: -1.2, z1: 0.6, y0: 0.95, y1: 2.05 } };

const mesh = (geo, mat, parent, pos, rot) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); parent.add(m); return m; };

function mats(night) {
  return {
    wall: K.toon(night ? '#d9c3a3' : '#efe2c8', night ? '#5e5266' : '#b9a58f', { mid: night ? '#97837f' : '#d8c6ab', edge: 0.35 }),
    wall2: K.toon(night ? '#c9b391' : '#e6d4b4', night ? '#544a5e' : '#a8937c', { edge: 0.35 }),
    floor: K.toon('#a8774d', '#5a3a2a', { mid: '#875c3c', edge: 0.3, surface: `{ float pl = fract(vWPos.x * 3.2); float j = fract(sin(floor(vWPos.x * 3.2) * 12.9) * 437.5); if (pl < 0.03 || fract(vWPos.z * 0.8 + j) < 0.012) { lit *= 0.72; mid *= 0.72; shd *= 0.75; } else { lit *= 0.92 + 0.12 * j; mid *= 0.92 + 0.12 * j; } }` }),
    wood: K.toon('#b07a48', '#5e3a26', { mid: '#8d5e38' }), white: K.toon('#f1ece4', '#9a96a2', { mid: '#cfc8c4' }), steel: K.toon('#c9cdd2', '#5d6470', { mid: '#9aa0aa' }),
    dark: K.toon('#3a3634', '#151314'), tile: K.toon('#dfe6e2', '#8e9a9a', { surface: `{ if (fract(vWPos.y * 6.0) < 0.05 || fract((vWPos.z + vWPos.x) * 6.0) < 0.05) { lit *= 0.8; mid *= 0.8; } }` }),
    green: K.toon('#5f8a4e', '#2b4626', { mid: '#45683a' }), red: K.toon('#c2523e', '#6e2620'), cloth: K.toon('#e8d8b0', '#9a8466'), door: K.toon('#c9a67a', '#6a4c34', { mid: '#a07e5a' }),
    lampshade: K.toon('#f3d08a', '#a07032', { emit: night ? 0.55 : 0, emitCol: '#ffd690' }), frame: K.toon('#f4f0ea', '#9d97a3'),
  };
}

/** kitchen + hallway. opts: {night, rainOnGlass}. returns {grp, M, win (canvas screen for the window view), lamp, door (pivot group), update(t)} */
export function house(E, { night = false } = {}) {
  const { scene } = E, M = mats(night), grp = new THREE.Group(); scene.add(grp);
  const W = 5, D = 4.4, H = 2.6, P = PLAN;
  // floor (kitchen + hallway), ceiling
  mesh(new THREE.BoxGeometry(7.4, 0.1, 6.0), M.floor, grp, [-0.3, -0.05, -0.7]);
  mesh(new THREE.BoxGeometry(7.4, 0.1, 6.0), M.white, grp, [-0.3, H + 0.05, -0.7]);
  // left wall with the window hole
  const wl = P.win; const lw = (z0, z1, y0, y1) => mesh(new THREE.BoxGeometry(0.12, y1 - y0, z1 - z0), M.wall, grp, [-2.56, (y0 + y1) / 2, (z0 + z1) / 2]);
  lw(-2.2, wl.z0, 0, H); lw(wl.z1, 2.2, 0, H); lw(wl.z0, wl.z1, 0, wl.y0); lw(wl.z0, wl.z1, wl.y1, H);
  // window frame + sill + cross bar
  const fr = (sx, sy, sz, p) => mesh(new THREE.BoxGeometry(sx, sy, sz), M.frame, grp, p);
  fr(0.16, 0.05, wl.z1 - wl.z0 + 0.1, [-2.48, wl.y0 - 0.02, (wl.z0 + wl.z1) / 2]); fr(0.1, 0.05, wl.z1 - wl.z0, [-2.52, wl.y1, (wl.z0 + wl.z1) / 2]);
  for (const z of [wl.z0, (wl.z0 + wl.z1) / 2, wl.z1]) fr(0.1, wl.y1 - wl.y0, 0.05, [-2.52, (wl.y0 + wl.y1) / 2, z]);
  fr(0.1, 0.04, wl.z1 - wl.z0, [-2.52, (wl.y0 + wl.y1) / 2 + 0.1, (wl.z0 + wl.z1) / 2]);
  // window view = canvas (sky, palms by day; rain and dark blue by night) on a plane just outside
  const win = screen(512, 384, (g, w, h, t) => {
    if (!night) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fc4ea'); gr.addColorStop(1, '#e8f1e8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#4f8a46'; g.fillRect(0, h * 0.78, w, h); g.fillStyle = '#2f5a33';
      for (const [x, s] of [[0.2, 1], [0.75, 0.8]]) { const X = x * w, B = h * 0.8; g.fillRect(X - 4, B - 200 * s, 8, 200 * s);
        for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.45 + Math.sin(t * 1.3 + k) * 0.04; g.beginPath(); g.ellipse(X + Math.cos(a) * 45 * s, B - 200 * s + Math.sin(a) * 18 * s + 10, 52 * s, 9 * s, a, 0, 7); g.fill(); } }
      return; }
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1424'); gr.addColorStop(1, '#1e2c44'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(40,60,90,0.8)'; for (const [x, s] of [[0.25, 1], [0.8, 0.8]]) { const X = x * w, B = h; g.fillRect(X - 4, B - 260 * s, 8, 260 * s);
      for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.45 + Math.sin(t * 2.3 + k) * 0.08; g.beginPath(); g.ellipse(X + Math.cos(a) * 45 * s, B - 260 * s + Math.sin(a) * 18 * s + 10, 52 * s, 9 * s, a, 0, 7); g.fill(); } }
    const R = K.rnd(7); g.strokeStyle = 'rgba(170,190,220,0.55)'; g.lineWidth = 2;                                      // drops running down the glass
    for (let i = 0; i < 70; i++) { const x = R() * w, sp = 40 + R() * 120, y = ((R() * h + t * sp) % (h + 60)) - 30, L = 10 + R() * 40; g.beginPath(); g.moveTo(x, y - L); g.quadraticCurveTo(x + 3, y - L / 2, x + Math.sin(i) * 3, y); g.stroke();
      g.fillStyle = 'rgba(200,215,240,0.7)'; g.beginPath(); g.arc(x + Math.sin(i) * 3, y, 2.5, 0, 7); g.fill(); }
    for (let i = 0; i < 160; i++) { const x = R() * w, y = R() * h; g.fillStyle = 'rgba(180,200,230,0.35)'; g.beginPath(); g.arc(x, y, 1 + R() * 1.6, 0, 7); g.fill(); }
  });
  const wm = K.toon('#000', '#000', { uniforms: { uScr: { value: win.tex } }, decl: 'uniform sampler2D uScr;', post: 'col = texture(uScr, vUv).rgb;', fog: false });
  mesh(new THREE.PlaneGeometry(wl.z1 - wl.z0, wl.y1 - wl.y0), wm, grp, [-2.62, (wl.y0 + wl.y1) / 2, (wl.z0 + wl.z1) / 2], [0, Math.PI / 2, 0]);
  // right wall, front wall (behind the camera mostly)
  mesh(new THREE.BoxGeometry(0.12, H, D), M.wall, grp, [2.56, H / 2, 0]);
  mesh(new THREE.BoxGeometry(W + 0.2, H, 0.12), M.wall, grp, [0, H / 2, 2.26]);
  // back wall with the door hole (kitchen <-> hallway)
  const bw = (x0, x1, y0, y1) => mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.14), M.wall, grp, [(x0 + x1) / 2, (y0 + y1) / 2, P.door.z]);
  bw(-2.5, P.door.x0, 0, H); bw(P.door.x1, 2.5, 0, H); bw(P.door.x0, P.door.x1, P.door.h, H);
  for (const x of [P.door.x0, P.door.x1]) fr(0.06, P.door.h, 0.2, [x, P.door.h / 2, P.door.z]); fr(P.door.x1 - P.door.x0 + 0.06, 0.06, 0.2, [(P.door.x0 + P.door.x1) / 2, P.door.h, P.door.z]);
  // the door leaf, hinged at x1, opens into the hallway (rotation.y > 0 opens)
  const door = new THREE.Group(); door.position.set(P.door.x1 - 0.03, 0, P.door.z - 0.06); grp.add(door);
  mesh(new THREE.BoxGeometry(P.door.x1 - P.door.x0 - 0.08, P.door.h - 0.04, 0.04), M.door, door, [-(P.door.x1 - P.door.x0 - 0.08) / 2, (P.door.h - 0.04) / 2, 0]);
  for (const zz of [0.025, -0.025]) mesh(new THREE.SphereGeometry(0.025, 12, 8), M.steel, door, [-(P.door.x1 - P.door.x0 - 0.2), 1.0, zz]);
  // hallway walls: far wall z = -3.5, end walls, front door at x = -3.6
  mesh(new THREE.BoxGeometry(6.8, H, 0.12), M.wall2, grp, [-0.3, H / 2, -3.56]);
  const fd = P.front; const ew = (z0, z1, y0, y1) => mesh(new THREE.BoxGeometry(0.12, y1 - y0, z1 - z0), M.wall2, grp, [fd.x - 0.06, (y0 + y1) / 2, (z0 + z1) / 2]);
  ew(-3.5, fd.z0, 0, H); ew(fd.z1, -2.2, 0, H); ew(fd.z0, fd.z1, 2.1, H);
  const front = new THREE.Group(); front.position.set(fd.x, 0, fd.z1); grp.add(front);
  mesh(new THREE.BoxGeometry(0.05, 2.08, fd.z1 - fd.z0), M.door, front, [0, 1.04, -(fd.z1 - fd.z0) / 2]);
  const glassM = K.toon(night ? '#3a4a66' : '#cfe3f0', night ? '#1a2234' : '#8aa0b4', { emit: night ? 0.3 : 0.4, emitCol: night ? '#2a3a58' : '#dfeef8' });
  const glass = mesh(new THREE.BoxGeometry(0.055, 0.9, 0.36), glassM, front, [0, 1.45, -(fd.z1 - fd.z0) / 2]);
  mesh(new THREE.BoxGeometry(6.8, 0.1, 0.03), M.white, grp, [-0.3, 0.05, -3.49]);                                     // skirting
  mesh(new THREE.BoxGeometry(2.5, 0.1, 0.03), M.white, grp, [-1.2, 0.05, -2.29]);
  // hallway picture frames + a coat hook rack near the front door
  for (const [x, w, h] of [[-0.6, 0.5, 0.4], [0.2, 0.35, 0.45]]) { mesh(new THREE.BoxGeometry(w, h, 0.03), M.frame, grp, [x, 1.55, -3.48]); mesh(new THREE.PlaneGeometry(w * 0.8, h * 0.8), K.toon('#7a9ab8', '#3d5068'), grp, [x, 1.55, -3.46]); }
  mesh(new THREE.BoxGeometry(0.7, 0.06, 0.05), M.wood, grp, [-2.8, 1.7, -3.47]); for (let k = 0; k < 3; k++) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.08), M.steel, grp, [-3.0 + k * 0.2, 1.68, -3.43], [Math.PI / 2, 0, 0]);
  // kitchen furniture
  const [tx, ty, tz] = P.table;
  mesh(new THREE.BoxGeometry(1.5, 0.05, 0.9), M.wood, grp, [tx, ty - 0.025, tz]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.06, ty - 0.05, 0.06), M.wood, grp, [tx + sx * 0.68, (ty - 0.05) / 2, tz + sz * 0.38]);
  const chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry + Math.PI; grp.add(c);
    mesh(new THREE.BoxGeometry(0.44, 0.04, 0.42), M.wood, c, [0, 0.46, 0]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.035, 0.46, 0.035), M.wood, c, [sx * 0.19, 0.23, sz * 0.18]);
    mesh(new THREE.BoxGeometry(0.44, 0.42, 0.035), M.wood, c, [0, 0.7, -0.2]); return c; };
  const chairs = [chair(tx - 0.35, tz + 0.62, 0), chair(tx + 0.35, tz + 0.62, 0), chair(tx - 0.95, tz, -Math.PI / 2), chair(tx + 0.35, tz - 0.62, Math.PI)];
  // counter + upper cabinets + sink + fridge on the right
  mesh(new THREE.BoxGeometry(0.62, 0.88, 3.2), M.white, grp, [2.19, 0.44, 0.2]); mesh(new THREE.BoxGeometry(0.66, 0.05, 3.24), M.wood, grp, [2.18, 0.905, 0.2]);
  for (let k = 0; k < 5; k++) mesh(new THREE.BoxGeometry(0.02, 0.8, 0.6), M.wall2, grp, [1.87, 0.44, -1.2 + k * 0.64]);
  mesh(new THREE.BoxGeometry(0.36, 0.7, 3.2), M.white, grp, [2.32, 1.95, 0.2]); for (let k = 0; k < 5; k++) mesh(new THREE.BoxGeometry(0.02, 0.66, 0.6), M.wall2, grp, [2.13, 1.95, -1.2 + k * 0.64]);
  mesh(new THREE.BoxGeometry(0.6, 0.6, 3.2), M.tile, grp, [2.49, 1.25, 0.2]);
  mesh(new THREE.BoxGeometry(0.7, 1.9, 0.68), M.steel, grp, [2.15, 0.95, -1.82]);
  // kettle, bowl of fruit, plant on the sill
  mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.18, 16), M.red, grp, [2.15, 1.02, 1.1]);
  mesh(new THREE.CylinderGeometry(0.11, 0.06, 0.07, 18), M.white, grp, [tx + 0.5, ty + 0.035, tz - 0.25]);
  for (let k = 0; k < 4; k++) mesh(new THREE.SphereGeometry(0.04, 12, 8), k % 2 ? M.red : K.toon('#e8b83a', '#8a5a1a'), grp, [tx + 0.47 + (k % 2) * 0.06, ty + 0.08 + (k > 1) * 0.03, tz - 0.27 + (k % 3) * 0.03]);
  mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.12, 12), M.red, grp, [-2.42, wl.y0 + 0.06, 0.3]); for (let k = 0; k < 6; k++) mesh(new THREE.SphereGeometry(0.05, 8, 6), M.green, grp, [-2.42 + Math.sin(k) * 0.04, wl.y0 + 0.17 + (k % 3) * 0.04, 0.3 + Math.cos(k * 2) * 0.05]);
  // pendant lamp over the table
  const lamp = new THREE.Group(); lamp.position.set(tx, 2.6, tz); grp.add(lamp);
  mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.75), M.dark, lamp, [0, -0.375, 0]);
  mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.2, 24, 1, true), Object.assign(M.lampshade, { side: THREE.DoubleSide }), lamp, [0, -0.85, 0]);
  mesh(new THREE.SphereGeometry(0.05, 12, 8), K.flat('#fff2cc'), lamp, [0, -0.92, 0]);
  K.flush(grp);
  return { grp, M, win, lamp, door, front, glass, chairs, update(t) { win.update(t); } };
}

/** laptop. draw(g, w, h, t) paints the screen. returns {grp, lid (pivot), scr, setOpen(a)} ; opening angle a in radians (1.9 = open) */
export function laptop(parent, draw, { w = 0.34, d = 0.24 } = {}) {
  const grp = new THREE.Group(); parent.add(grp);
  const body = K.toon('#9ea4ad', '#4a4f5a', { mid: '#7a808a' }), key = K.toon('#2a2c30', '#101114');
  mesh(new THREE.BoxGeometry(w, 0.016, d), body, grp, [0, 0.008, 0]);
  mesh(new THREE.BoxGeometry(w * 0.88, 0.003, d * 0.45), key, grp, [0, 0.017, -d * 0.12]);
  mesh(new THREE.BoxGeometry(w * 0.3, 0.002, d * 0.22), K.toon('#8a9099', '#40444c'), grp, [0, 0.017, d * 0.3]);   // trackpad
  const lid = new THREE.Group(); lid.position.set(0, 0.016, -d / 2); grp.add(lid);
  mesh(new THREE.BoxGeometry(w, d, 0.01), body, lid, [0, d / 2, -0.005]);
  const scr = screen(1024, 680, draw); const sm = K.toon('#000', '#000', { uniforms: { uScr: { value: scr.tex }, uOn: { value: 1 } }, decl: 'uniform sampler2D uScr; uniform float uOn;', post: 'col = texture(uScr, vUv).rgb * uOn;', fog: false });
  const sp = mesh(new THREE.PlaneGeometry(w * 0.92, d * 0.88), sm, lid, [0, d / 2, 0.001]);
  const setOpen = a => { lid.rotation.x = Math.PI / 2 - a; };
  setOpen(1.9);
  return { grp, lid, scr, sm, setOpen, screenMesh: sp };
}
