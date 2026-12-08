// The tribe's cave (owner: c3; used by c3, c4, c5, c7): an air pocket inside the trench wall, "the size of a church".
// Dome of wet rock, a floor of worn stone, a pool in the floor that is the way in and out (lit blue from the sea below),
// terraces along the back wall where people sit, fish-oil lamps (stone bowls, small flames, warm light), mats, drying
// racks with fish, nets, baskets, ochre paintings on the back wall, stalactites and drips.
//   const C = cave(E);  C.focus([x,y,z]) picks the 7 lamps nearest that point as real lights (the engine has 8; one is the pool)
//   in update(f): C.update(t, camera)   (after the camera is placed: flames face it)
// Layout (metres): floor y = 0, pool centre C.POOL (+z side), back wall at -z, chamber 32 x 24 m, 13 m high.
import * as K from '/core/kit.js'; const { THREE } = K;
export const NOISE = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;
export const RX = 16, RY = 13, RZ = 12;                                   // chamber half sizes
export const POOL = [1.5, 0, 6.0], POOL_R = 2.6, WATER_Y = -0.38;
export const SPOTS = {
  wake: [-12.6, 0, 2.2],          // Kirito lies here when he wakes; the wall is just west of it (his back hits it in s30)
  nalu: [-11.2, 0, 2.4],          // where Nalu sits down in front of him
  edge: [1.5, 0, 3.35],           // pool edge, sitting with the legs in the water (faces +z, the pool)
  mat: [7.5, 0, -3.0],            // the boys' sleeping mat by a lamp
  mother: [10.5, 0, 1.5],         // Toa's mother by her own lamp
  crowd: [0, 0, -4.5],            // centre of the crowd
};
function rockMat(opts = {}) {
  return K.toon(opts.lit || '#8a7766', opts.shd || '#211915', { mid: opts.mid || '#4d4036', decl: NOISE + 'uniform sampler2D uArt; uniform float uArtOn;',
    uniforms: { uArt: { value: opts.art || null }, uArtOn: { value: opts.art ? 1 : 0 } },
    surface: `float st = fb(vec2(vWPos.y * 0.9, vWPos.x * 0.15 + vWPos.z * 0.15)); float cr = fb(vWPos.xz * 0.35 + vWPos.y * 0.2); float sp = fb(vWPos.xy * 3.0 + vWPos.zy * 3.0);
      float band = smoothstep(0.35, 0.65, fract(vWPos.y * 1.7 + st * 1.5)); lit *= 0.62 + 0.5 * st + 0.14 * sp + 0.08 * band; shd *= 0.8 + 0.4 * st; mid *= 0.68 + 0.45 * st + 0.1 * sp + 0.06 * band;
      float cr2 = fb(vWPos.xy * 0.9 + vWPos.zy * 0.7); if (abs(cr - 0.5) < 0.016 || abs(cr2 - 0.5) < 0.009) { lit *= 0.45; mid *= 0.5; shd *= 0.7; }
      if (sp > 0.68) { lit *= 1.12; mid *= 1.1; }
      float wet = smoothstep(2.5, 0.0, vWPos.y) * 0.25 + smoothstep(4.0, 0.0, length(vWPos.xz - vec2(${POOL[0].toFixed(2)}, ${POOL[2].toFixed(2)})) - ${POOL_R.toFixed(2)}) * 0.3; lit = mix(lit, lit * vec3(0.8, 0.85, 0.95), wet);`,
    displace: opts.flat ? '' : `wp.xyz += wn * (fb(wp.xy * 0.18 + wp.zy * 0.18) * 1.6 + fb(wp.xy * 1.1 + wp.z * 0.9) * 0.28 - 0.9) * ${(opts.amp ?? 1.0).toFixed(3)};`,
    post: opts.art ? `{ if (uArtOn > 0.5 && vWPos.z < -6.0 && N.z > 0.2) { vec2 a = (vWPos.xy - vec2(-7.0, 1.5)) / vec2(14.0, 4.0); if (a.x > 0.0 && a.x < 1.0 && a.y > 0.0 && a.y < 1.0) { vec4 p = texture(uArt, a); col = mix(col, p.rgb * (0.55 + 0.45 * smoothstep(0.0, 0.5, dot(col, vec3(0.33)) * 3.0)), p.a * 0.85); } } }` : '' });
}
// ochre wall paintings: fish, the megalodon-like shark, hand prints, little people in a line, a lamp, a spiral (the whirlpool down)
function artTexture() {
  const cv = document.createElement('canvas'); cv.width = 1400; cv.height = 400; const g = cv.getContext('2d'), R = K.rnd(41);
  g.strokeStyle = 'rgba(178,92,52,0.95)'; g.fillStyle = 'rgba(178,92,52,0.9)'; g.lineWidth = 7; g.lineCap = 'round';
  const fish = (x, y, s, d = 1) => { g.beginPath(); g.ellipse(x, y, 34 * s, 13 * s, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - d * 32 * s, y); g.lineTo(x - d * 55 * s, y - 15 * s); g.lineTo(x - d * 55 * s, y + 15 * s); g.closePath(); g.stroke();
    g.beginPath(); g.arc(x + d * 18 * s, y - 3 * s, 3 * s, 0, 7); g.fill(); for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(x + k * 9 * s, y - 10 * s); g.lineTo(x + k * 9 * s + 6 * s, y + 10 * s); g.stroke(); } };
  for (let i = 0; i < 9; i++) fish(80 + R() * 520, 60 + R() * 260, 0.6 + R() * 0.7, R() > 0.5 ? 1 : -1);
  g.lineWidth = 9; g.beginPath(); g.moveTo(700, 150); g.quadraticCurveTo(820, 70, 990, 140); g.quadraticCurveTo(1010, 150, 1040, 120); g.lineTo(1030, 160); g.lineTo(1045, 200); g.quadraticCurveTo(1010, 170, 990, 175);
  g.quadraticCurveTo(840, 230, 700, 150); g.stroke(); g.beginPath(); g.moveTo(850, 95); g.lineTo(880, 40); g.lineTo(905, 100); g.stroke();   // shark + fin
  for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(735 + k * 9, 145); g.lineTo(740 + k * 9, 160); g.stroke(); }
  const hand = (x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.globalAlpha = 0.85; g.fillStyle = 'rgba(150,60,40,0.9)'; g.beginPath(); g.ellipse(0, 0, 22, 26, 0, 0, 7); g.fill();
    [[-20, -30, -0.5], [-8, -42, -0.15], [5, -44, 0.05], [17, -38, 0.25], [28, -8, 0.9]].forEach(([fx, fy, fa]) => { g.save(); g.translate(fx * 0.7, fy * 0.6); g.rotate(fa); g.beginPath(); g.ellipse(0, -10, 6, 17, 0, 0, 7); g.fill(); g.restore(); }); g.restore(); g.globalAlpha = 1; };
  for (let i = 0; i < 14; i++) hand(1080 + R() * 280, 60 + R() * 280, 0.7 + R() * 0.5, (R() - 0.5) * 0.8);
  g.lineWidth = 6; for (let i = 0; i < 11; i++) { const x = 640 + i * 38, y = 330; g.beginPath(); g.arc(x, y - 40, 8, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y - 32); g.lineTo(x, y - 8); g.moveTo(x - 12, y - 24); g.lineTo(x + 12, y - 24); g.moveTo(x, y - 8); g.lineTo(x - 9, y + 10); g.moveTo(x, y - 8); g.lineTo(x + 9, y + 10); g.stroke(); }
  g.beginPath(); for (let a = 0; a < 18; a += 0.15) { const r = a * 3.2; const x = 560 + Math.cos(a) * r, y = 300 + Math.sin(a) * r; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function wovenMat(a, b) {
  return K.toon(a, b, { mid: K.hex(a).lerp(K.hex(b), 0.45).getStyle(), edge: 0.45,
    post: `{ vec2 q = vWPos.xz * 18.0; float w = step(0.5, fract(q.x + 0.5 * step(0.5, fract(q.y)))); float g = min(abs(fract(q.x) - 0.5), abs(fract(q.y) - 0.5)); col *= (0.88 + 0.16 * w) * (g < 0.06 ? 0.75 : 1.0); }` });
}
function flameMat(seed) {
  const uT = { value: 0 }, uF = { value: 1 };
  const m = K.toon('#ffd34d', '#ff5a1a', { emit: 1, emitCol: '#ffd34d', fog: false, side: THREE.DoubleSide, uniforms: { uT, uF, uSeed: { value: seed } }, decl: `uniform float uT, uF, uSeed;` + NOISE,
    post: `{ float y = vUv.y / max(uF, 0.05), x = (vUv.x - 0.5) * 2.0; x += sin(y * 6.0 - uT * 9.0 + uSeed) * 0.12 * y + sin(y * 11.0 - uT * 15.0 + uSeed * 2.0) * 0.05 * y;
      float w = pow(max(1.0 - y, 0.0), 0.7) * smoothstep(0.0, 0.16, y) * 0.95; float n = vn(vec2(x * 2.0 + uSeed, y * 3.0 - uT * 4.0));
      float e = abs(x) / max(w * (0.7 + 0.6 * n), 1e-3); if (e > 1.0 || y > 1.0) discard;
      col = e < 0.42 && y < 0.55 ? vec3(1.0, 0.96, 0.8) : (e < 0.72 && y < 0.8 ? vec3(1.0, 0.8, 0.32) : vec3(1.0, 0.48, 0.14)); }` });
  return { m, uT, uF };
}

/** build the cave. opts: {lamps: extra [x,y,z] list, art: bool, crowdFree: bool, stalactites: n} */
export function cave(E, opts = {}) {
  const { scene, G, SKY, INK, GLOW, RAIN, addHalos, addParticles } = E; RAIN.on = false; const r = K.rnd(opts.seed || 11);
  const art = opts.art === false ? null : artTexture();
  const M = { rock: rockMat({ art, shd: '#2a201b' }), rockS: rockMat({ flat: true, lit: '#7d6b5c', mid: '#463a31' }), floor: rockMat({ amp: 0.0, lit: '#7a6858', mid: '#4a3d33', shd: '#1e1713' }),
    bowl: K.toon('#8b7b6a', '#2e241e', { mid: '#5b4c40' }), oil: K.flat('#3a240e'), wick: K.flat('#1c120c'),
    wood: K.toon('#9c8366', '#3d3024', { mid: '#6b5944' }), bone: K.toon('#e2d6be', '#8f8068', { mid: '#bcae94' }),
    mat: wovenMat('#a88c5e', '#4f3f28'), matB: wovenMat('#8a7350', '#3d3020'), skin: K.toon('#5b4636', '#231a14', { mid: '#3e3026', post: `{ float n = fract(sin(dot(floor(vWPos.xz * 22.0), vec2(12.9, 78.2))) * 43758.5); col *= 0.9 + 0.12 * n; }` }),
    fish: K.toon('#b9c2c8', '#4f5960', { mid: '#7f8a92' }), fishD: K.toon('#7e6a58', '#33281f'), basket: wovenMat('#b0905a', '#5a4528'), shell: K.toon('#efe2d2', '#9c8574', { mid: '#cdb9a6' }),
    net: K.toon('#6f5f4c', '#2c241b', { side: THREE.DoubleSide, post: `{ vec2 q = vUv * vec2(40.0, 26.0); vec2 f = abs(fract(q) - 0.5); if (min(f.x, f.y) > 0.07) discard; }` }) };
  // dome (inside faces)
  const dome = new THREE.SphereGeometry(1, 160, 90, 0, Math.PI * 2, 0, Math.PI * 0.56); dome.scale(RX, RY, RZ); dome.translate(0, -0.6, 0);
  K.add(dome, M.rock);
  // floor: worn stone, gently uneven, a hole for the pool (the floor material discards inside it)
  const fl = new THREE.PlaneGeometry(RX * 2.2, RZ * 2.2, 220, 170); fl.rotateX(-Math.PI / 2);
  { const p = fl.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x - POOL[0], z - POOL[2]);
      const e = Math.hypot(x / RX, z / RZ); let y = (Math.sin(x * 0.7) * Math.cos(z * 0.6) + Math.sin(x * 1.9 + z * 1.3) * 0.3) * 0.06;
      y += Math.max(0, e - 0.82) * 6.0;                                                  // floor curls up into the wall
      if (d < POOL_R + 0.5) y *= Math.max(0, (d - POOL_R) / 0.5); p.setY(i, y); } fl.computeVertexNormals(); }
  const floorM = rockMat({ amp: 0, lit: '#7a6858', mid: '#4a3d33', shd: '#1e1713' });
  floorM.fragmentShader = floorM.fragmentShader.replace('vec3 N = normalize(vWNrm);', `vec3 N = normalize(vWNrm); { vec2 dp = vWPos.xz - vec2(${POOL[0].toFixed(2)}, ${POOL[2].toFixed(2)}); float a = atan(dp.y, dp.x); if (length(dp) < ${POOL_R.toFixed(2)} + sin(a * 5.0) * 0.18 + sin(a * 11.0) * 0.07) discard; }`);
  K.add(fl, floorM);
  // pool shaft: a rough ring of rock going down into the blue
  const sh = new THREE.CylinderGeometry(POOL_R + 0.25, POOL_R - 0.2, 6, 64, 12, true); sh.translate(POOL[0], -3.0, POOL[2]); K.add(sh, rockMat({ amp: 0.25, lit: '#5d5a5e', mid: '#34343c', shd: '#121418' }));
  // a lip of stones around the pool
  const lipM = rockMat({ flat: true, lit: '#5e544c', mid: '#3a332e', shd: '#17120f' }); for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2 + r() * 0.1, rr = POOL_R + 0.15 + r() * 0.25; if (Math.abs(Math.atan2(Math.sin(a - Math.PI * 1.5), Math.cos(a - Math.PI * 1.5))) < 0.25) continue; K.add(new THREE.DodecahedronGeometry(0.16 + r() * 0.14, 1), lipM, K.M4([POOL[0] + Math.cos(a) * rr, 0.02, POOL[2] + Math.sin(a) * rr], [r() * 3, r() * 3, r() * 3], [1.3, 0.45, 1.0])); }
  // back terraces (people sit on these), as curved slabs following the back wall
  const TER = [[0.55, -7.2, 1.4], [1.15, -8.6, 1.2], [1.8, -9.7, 1.0]];
  for (const [y, z, d] of TER) { for (let i = -6; i <= 6; i++) { const x = i * 1.7 + (r() - 0.5) * 0.4; const zz = z - Math.abs(x) * 0.05; K.add(new THREE.BoxGeometry(1.9, y + 0.6, d + r() * 0.3, 2, 2, 2), M.rockS, K.M4([x, (y - 0.6) / 2, zz], [0, (r() - 0.5) * 0.12, 0])); } }
  // the west wall by the wake spot: a near-vertical rock face, close enough to be lit by the lamps there
  { const g = new THREE.CylinderGeometry(4.0, 4.6, 6, 48, 24, true, Math.PI * 1.12, Math.PI * 0.76); g.scale(1, 1, 1.6); K.add(g, rockMat({ amp: 1.1, lit: '#8a7766', mid: '#4d4036', shd: '#261d18' }), K.M4([SPOTS.wake[0] + 2.6, 2.6, SPOTS.wake[2]], [0, 0, 0])); }
  // boulders and a few columns where the ceiling comes down
  for (let i = 0; i < 18; i++) { const a = r() * Math.PI * 2, e = 0.72 + r() * 0.2; const x = Math.cos(a) * RX * e, z = Math.sin(a) * RZ * e; if (Math.hypot(x - SPOTS.wake[0], z - SPOTS.wake[2]) < 2.5 || z > 4 && Math.abs(x - POOL[0]) < 5) continue;
    K.add(new THREE.DodecahedronGeometry(0.6 + r() * 0.9, 1), M.rockS, K.M4([x, 0.2, z], [r() * 3, r() * 3, r() * 3], [1.2, 0.7 + r() * 0.5, 1.0])); }
  // stalactites
  for (let i = 0; i < (opts.stalactites ?? 70); i++) { const x = (r() - 0.5) * RX * 1.5, z = (r() - 0.5) * RZ * 1.5, e = Math.hypot(x / RX, z / RZ); if (e > 0.9) continue;
    const top = (RY - 0.6) * Math.sqrt(Math.max(0, 1 - e * e)) - 0.6 - 0.3, L = 0.6 + r() * 2.2; K.add(new THREE.ConeGeometry(0.12 + r() * 0.3, L, 7), M.rockS, K.M4([x, top - L / 2, z], [Math.PI, r() * 3, 0])); }
  // life: mats, sealskins, racks of drying fish, baskets, shell piles, a net on the wall
  const mat = (x, z, a, w = 1.9, d = 0.95, m = M.mat) => K.add(new THREE.BoxGeometry(w, 0.03, d), m, K.M4([x, 0.02, z], [0, a, 0]));
  mat(SPOTS.mat[0], SPOTS.mat[2], 0.2); mat(SPOTS.wake[0] + 0.3, SPOTS.wake[2], 0.1, 1.6, 0.9, M.matB);
  for (let i = 0; i < 14; i++) { const x = -9 + r() * 18, z = -6.5 + r() * 4; mat(x, z, r() * 3, 1.4 + r() * 0.6, 0.8 + r() * 0.3, r() > 0.5 ? M.mat : M.matB); }
  for (let i = 0; i < 6; i++) { const x = -10 + r() * 20, z = -4 + r() * 3; const g = new THREE.CircleGeometry(0.7, 9); g.rotateX(-Math.PI / 2); K.add(g, M.skin, K.M4([x, 0.04, z], [0, r() * 3, 0], [1.3, 1, 0.8 + r() * 0.3])); }
  const rack = (x, z, a) => { const T = K.M4([x, 0, z], [0, a, 0]), put = (g, m, M4) => K.add(g, m, T.clone().multiply(M4));
    for (const s of [-1, 1]) put(new THREE.CylinderGeometry(0.04, 0.05, 1.7, 6), M.wood, K.M4([s * 1.1, 0.85, 0], [0, 0, s * 0.06]));
    put(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 6), M.wood, K.M4([0, 1.62, 0], [0, 0, Math.PI / 2]));
    for (let i = 0; i < 7; i++) { const fx = -0.9 + i * 0.3; put(new THREE.SphereGeometry(0.15, 10, 6), i % 2 ? M.fishD : M.fish, K.M4([fx, 1.32, 0], [0, 0, 0], [0.35, 1.0, 0.18]));
      put(new THREE.ConeGeometry(0.07, 0.14, 4), i % 2 ? M.fishD : M.fish, K.M4([fx, 1.12, 0], [Math.PI, 0, 0], [1, 1, 0.3])); put(new THREE.CylinderGeometry(0.004, 0.004, 0.16, 3), M.wood, K.M4([fx, 1.53, 0])); } };
  rack(-6.5, -5.5, 0.3); rack(5.0, -6.2, -0.2); rack(11.0, -2.5, -0.9);
  for (let i = 0; i < 10; i++) { const x = -11 + r() * 22, z = -7 + r() * 5.5; K.add(new THREE.CylinderGeometry(0.22, 0.17, 0.3 + r() * 0.2, 10, 1, true), M.basket, K.M4([x, 0.18, z])); }
  for (let i = 0; i < 4; i++) { const x = -8 + r() * 16, z = -3 + r() * 2.5; for (let k = 0; k < 14; k++) K.add(new THREE.SphereGeometry(0.06, 6, 4), M.shell, K.M4([x + (r() - 0.5) * 0.4, 0.04 + r() * 0.08, z + (r() - 0.5) * 0.4], [r(), r(), r()], [1, 0.5, 0.8])); }
  const netG = new THREE.PlaneGeometry(4, 2.4, 20, 10); { const p = netG.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 2.0) * 0.08 + (1 - (p.getY(i) + 1.2) / 2.4) * 0.15); }
  K.add(netG, M.net, K.M4([9.5, 2.3, -6.8], [0.05, -0.5, 0]));
  // lamps: stone bowl with a pool of fish oil and a wick; flame billboard; halo; a real light when in focus
  const LP = opts.lampsAt || [[SPOTS.wake[0] + 1.2, 0, SPOTS.wake[2] - 1.0], [SPOTS.wake[0] + 2.4, 0, SPOTS.wake[2] + 1.4], [SPOTS.mat[0] - 0.9, 0, SPOTS.mat[2] + 0.4], [SPOTS.mother[0] + 0.6, 0, SPOTS.mother[2] - 0.5],
    [SPOTS.edge[0] - 1.3, 0, SPOTS.edge[2] - 0.6], [-4.5, 0.55, -7.0], [3.5, 0.55, -7.2], [0, 1.15, -8.5], [-7.5, 1.15, -8.3], [7.8, 1.15, -8.4], [-2.5, 0, -3.0], [3.0, 0, -2.0], [-8.0, 0, -2.5], [12.0, 0, -4.0], [-5.0, 1.8, -9.6], [5.5, 1.8, -9.6]];
  const lamps = [];   // each lamp is a point [x,y,z] (ASSETS.md) that also carries its state (p, pl, on, ...)
  LP.forEach(([x, y, z], i) => { const T = K.M4([x, y, z]);
    const lathe = new THREE.LatheGeometry([[0.0, 0], [0.16, 0.0], [0.2, 0.05], [0.21, 0.12], [0.18, 0.13], [0.15, 0.08], [0.0, 0.07]].map(([a, b]) => new THREE.Vector2(a, b)), 14);
    K.add(lathe, M.bowl, T); K.add(new THREE.CircleGeometry(0.15, 14).rotateX(-Math.PI / 2), M.oil, K.M4([x, y + 0.09, z]));
    K.add(new THREE.CylinderGeometry(0.008, 0.01, 0.05, 5), M.wick, K.M4([x + 0.04, y + 0.11, z]));
    const fm = flameMat(i * 1.37), pl = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.24).translate(0, 0.12, 0), fm.m)); pl.position.set(x + 0.04, y + 0.12, z); scene.add(pl);
    lamps.push(Object.assign([x + 0.04, y + 0.25, z], { p: [x + 0.04, y + 0.25, z], pl, uT: fm.uT, uF: fm.uF, ph: i * 0.61, on: true })); });
  K.flush(scene);
  // water in the pool: dark glassy blue, lit from below (the open sea), slow ripples; it is the cool source in every cave shot
  const wm = K.toon('#2a6f8f', '#0a2433', { emit: 1, emitCol: '#2b6e8c', fog: false, decl: NOISE + 'uniform float uRip;', uniforms: { uRip: { value: 0 } },
    post: `{ vec2 q = vWPos.xz - vec2(${POOL[0].toFixed(2)}, ${POOL[2].toFixed(2)}); float d = length(q); float n = fb(q * 1.3 + uTime * 0.15) + fb(q * 3.1 - uTime * 0.22) * 0.5;
      vec3 deep = vec3(0.01, 0.06, 0.1), sh = vec3(0.06, 0.28, 0.38); col = mix(sh, deep, smoothstep(0.0, ${POOL_R.toFixed(2)}, d) * 0.6 + n * 0.45);
      float cau = fb(q * 2.2 + vec2(uTime * 0.3, -uTime * 0.2)); if (abs(cau - 0.55) < 0.02) col += vec3(0.12, 0.25, 0.3);
      float ring = sin(d * 7.0 - uTime * 3.0) * 0.5 + 0.5; if (uRip > 0.0 && ring > 0.85 && d < uRip * 3.0 && d > uRip * 3.0 - 1.2) col += vec3(0.2, 0.32, 0.36);
      vec3 V = normalize(cameraPosition - vWPos); float fr = pow(1.0 - max(V.y, 0.0), 3.0); col = mix(col, vec3(0.32, 0.26, 0.2), fr * 0.5); }` });
  const water = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(POOL_R + 0.4, 64).rotateX(-Math.PI / 2), wm)); water.position.set(POOL[0], WATER_Y, POOL[2]); scene.add(water);
  // look: dark, warm lamp pools, cool blue bounce from the pool
  Object.assign(SKY, { top: K.hex('#0c0907'), hor: K.hex('#0c0907'), cloud: K.hex('#0c0907'), cloudShd: K.hex('#0c0907'), cover: 0, glowA: 0, under: false });
  G.uSunL.value.set(0.25, 0.9, 0.35).normalize(); G.uSunI.value = 0.16; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#120d0a'); G.uFogStart.value = 6; G.uFogEnd.value = 60; G.uFogMax.value = 0.4; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#0e0907'), far: K.hex('#2a1f18'), near: 8, farD: 80, width: 1.35 });
  Object.assign(GLOW, { thresh: 0.62, amount: 0.9, radius: 1.1, tint: K.hex('#ffcf8a') });
  const halos = addHalos(lamps.map(l => l.p), { size: 0.9, minPx: 6, col: '#ffbe6a', intensity: 0.75 });
  // drips from the ceiling + dust in the lamp light
  const ND = 60, DR = addParticles(ND, { col: '#cfe2ea', soft: 0.2 }), dr = []; for (let i = 0; i < ND; i++) dr.push([(r() - 0.5) * RX * 1.2, (r() - 0.5) * RZ * 1.2, r() * 3, 0.012 + r() * 0.01]);
  const NM = 500, MO = addParticles(NM, { col: '#ffcf96', soft: 0.7 }), mo = []; for (let i = 0; i < NM; i++) mo.push([(r() - 0.5) * RX * 1.6, r() * 5, (r() - 0.5) * RZ * 1.6, 0.008 + r() * 0.012, r() * 6]);
  let FOC = [0, 1, 0], NL = 7;
  const lampLight = (l, i, t) => { const fl = 0.92 + 0.08 * Math.sin(t * 13 + l.ph * 7) * Math.sin(t * 7.3 + l.ph); G.uPL.value[i].set(...l.p); G.uPLc.value[i].set(K.hex('#ffb35c')); G.uPLr.value[i] = (opts.lampR || 6.5) * fl; };
  const root = new THREE.Group(); root.name = 'cave'; scene.add(root);    // ASSETS.md handle; the cave itself is batched static geometry at the world origin
  const C = { root, M, lamps, water, halos, POOL, POOL_R, WATER_Y, SPOTS, RX, RY, RZ,
    /** choose which lamps light the scene (the 7 nearest to p, or an explicit list of lamp indices) */
    focus(p, n = 7) { FOC = p; NL = n; },
    update(t, cam) {
      G.uTime.value = t; wm.uniforms.uRip.value = 0;
      const order = Array.isArray(FOC[0]) ? FOC[0] : lamps.map((l, i) => [i, Math.hypot(l.p[0] - FOC[0], l.p[1] - FOC[1], l.p[2] - FOC[2])]).sort((a, b) => a[1] - b[1]).slice(0, NL).map(a => a[0]);
      let k = 0; for (const i of order) { const l = lamps[i]; if (l.on) lampLight(l, k++, t); }
      G.uPL.value[k].set(POOL[0], WATER_Y + 0.6, POOL[2]); G.uPLc.value[k].set(K.hex('#4aa6d6')); G.uPLr.value[k] = 5.0; k++;            // cool light off the pool
      G.uNPL.value = k;
      for (const l of lamps) { l.uT.value = t + l.ph; l.uF.value = 0.9 + 0.1 * Math.sin(t * 9 + l.ph * 5); l.pl.visible = l.on;
        if (cam) l.pl.rotation.set(0, Math.atan2(cam.position.x - l.pl.position.x, cam.position.z - l.pl.position.z), 0); }
      for (let i = 0; i < ND; i++) { const q = dr[i], a = ((t * 0.6 + q[2]) % 3) / 3; const e = Math.hypot(q[0] / RX, q[1] / RZ), top = (RY - 0.6) * Math.sqrt(Math.max(0, 1 - e * e)) - 1.2;
        DR.pos[i * 3] = q[0]; DR.pos[i * 3 + 1] = top - a * a * top; DR.pos[i * 3 + 2] = q[1]; DR.size[i] = q[3]; DR.alpha[i] = a < 0.98 ? 0.7 : 0; }
      DR.commit();
      for (let i = 0; i < NM; i++) { const q = mo[i]; MO.pos[i * 3] = q[0] + Math.sin(t * 0.2 + q[4]) * 0.3; MO.pos[i * 3 + 1] = q[1] + Math.sin(t * 0.15 + q[4] * 2) * 0.2; MO.pos[i * 3 + 2] = q[2];
        let dm = 1e9; for (const l of lamps) dm = Math.min(dm, Math.hypot(MO.pos[i * 3] - l.p[0], MO.pos[i * 3 + 1] - l.p[1], MO.pos[i * 3 + 2] - l.p[2])); MO.size[i] = q[3]; MO.alpha[i] = 0.4 * Math.max(0, 1 - dm / 2.2); }
      MO.commit();
    },
    /** ripples spreading from a splash (0 = none) */
    ripple(v) { wm.uniforms.uRip.value = v; },
  };
  return C;
}
