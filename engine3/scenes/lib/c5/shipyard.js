// Chunk 5 only: the Helix shipyard at night. A slipway running down into the sea, a deep-diving hull on its cradle,
// a gantry crane straddling it, scaffolding, floodlight towers. Invented company (Helix), invented mark.
// Coordinates: slipway along +Z toward the sea (sea starts at z = SEA_Z), ground y = 0, hull axis at y = HY.
import * as K from '/core/kit.js'; const { THREE } = K;
export const HR = 11, HL = 120, HY = HR + 3.2, SEA_Z = 110;
const NOISE = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;

function logoTex() {   // the Helix mark as c3 drew it on the drone (lib/drone.js): a double helix in a circle + the wordmark, Helix blue
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const g = c.getContext('2d'), B = '#1f5aa6';
  g.strokeStyle = B; g.lineWidth = 44; g.beginPath(); g.arc(256, 256, 190, 0, 7); g.stroke();
  g.lineWidth = 30; for (const s of [-1, 1]) { g.beginPath(); for (let y = -142; y <= 142; y += 6) { const x = 256 + s * Math.sin(y / 142 * Math.PI) * 90; y === -142 ? g.moveTo(x, 256 + y) : g.lineTo(x, 256 + y); } g.stroke(); }
  g.fillStyle = B; g.font = 'bold 300px "DejaVu Sans", sans-serif'; g.textBaseline = 'middle'; g.fillText('HELIX', 520, 268);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function mats() {
  return {
    // hull steel: plate seams (rings every 3.2 m, longitudinal every 22.5 deg), weld beads, primer patches, rust streaks
    hull: K.toon('#5d6670', '#1d2228', { mid: '#3a4249', decl: NOISE + 'uniform float uHR, uHY;',
      uniforms: { uHR: { value: HR }, uHY: { value: HY } },
      surface: `{ float ang = atan(vWPos.y - uHY, vWPos.x) / 6.2831 * 16.0; float ring = vWPos.z / 3.2;
        float sa = abs(fract(ang) - 0.5), sr = abs(fract(ring) - 0.5); float seam = max(smoothstep(0.47, 0.495, sa), smoothstep(0.47, 0.495, sr));
        float n = fb(vWPos.xz * 0.35 + vWPos.y * 0.2); float pr = step(0.7, fb(floor(vec2(ang, ring)) * 1.7));     // some plates still in red primer
        vec3 P = vec3(0.3, 0.09, 0.06);
        lit = mix(lit, P * 1.6, pr * 0.85); mid = mix(mid, P * 1.1, pr * 0.85); shd = mix(shd, P * 0.45, pr * 0.85);
        float rust = smoothstep(0.55, 0.8, fb(vec2(vWPos.x * 0.8 + vWPos.z * 0.8, vWPos.y * 0.08))) * 0.35;
        lit *= (0.88 + 0.2 * n) * (1.0 - rust * 0.4); mid *= 0.9 + 0.15 * n;
        lit = mix(lit, vec3(0.08), seam * 0.75); mid = mix(mid, vec3(0.05), seam * 0.75); shd = mix(shd, vec3(0.02), seam * 0.6); }` }),
    glass: K.toon('#4f86a8', '#0e2234', { mid: '#24506e' }),
    yellow: K.toon('#e8b61e', '#6e4a0e', { mid: '#b5821a' }),
    concrete: K.toon('#4a4850', '#17161c', { mid: '#2d2c33', decl: NOISE,
      surface: `float n = fb(vWPos.xz * 0.4); lit *= 0.8 + 0.3 * n; mid *= 0.8 + 0.3 * n; float wet = smoothstep(0.55, 0.7, fb(vWPos.xz * 0.22)); lit = mix(lit, lit * 0.5, wet); mid = mix(mid, mid * 0.6, wet);`,
      post: `{ float wet = smoothstep(0.55, 0.7, fb(vWPos.xz * 0.22)) * 0.8 + 0.2; vec3 V = normalize(cameraPosition - vWPos); vec3 R = reflect(-V, N);
        for (int i = 0; i < 8; i++) { if (i >= uNPL) break; vec3 L = normalize(uPL[i] - vWPos); float s = pow(max(dot(R, L), 0.0), 40.0); col += uPLc[i] * s * wet * 0.5; } }` }),
    steel: K.toon('#8a8f96', '#2a2e33', { mid: '#585e66' }),
    dark: K.toon('#2e3237', '#0f1113'),
    timber: K.toon('#6b4a2e', '#2a1c12', { mid: '#4a3320' }),
    rail: K.toon('#9aa0a8', '#3a3e44'),
    lampOn: K.flat('#fff1c8', { ink: false }), red: K.flat('#ff4a3a', { ink: false }),
    shed: K.toon('#3b3a48', '#15141c', { mid: '#262532' }), window: K.flat('#e7b56a', { ink: false }),
    sea: K.toon('#1a2233', '#0a0e17', { ink: false, decl: NOISE, post: `{ float n = fb(vWPos.xz * vec2(0.05, 0.4) + uTime * 0.1); col *= 0.8 + 0.4 * n;
      vec3 V = normalize(cameraPosition - vWPos); vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0)); for (int i = 0; i < 8; i++) { if (i >= uNPL) break; vec3 L = normalize(uPL[i] - vWPos); float st = smoothstep(0.55, 0.75, fb(vec2(vWPos.x * 0.6, vWPos.z * 0.05 + uTime * 0.3))); col += uPLc[i] * pow(max(dot(R, L), 0.0), 120.0) * st * 0.9; } }` }),
    logo: (() => { const t = logoTex(); return K.toon('#ffffff', '#ffffff', { ink: false, uniforms: { uTex: { value: t } }, decl: 'uniform sampler2D uTex;',
      post: `{ vec4 tx = texture(uTex, vec2(1.0 - vUv.x, vUv.y)); if (tx.a < 0.5) discard; col = tx.rgb * mix(1.0, 0.45, step(dot(N, uSunL) * uSunI + uAmb, 0.25)); }` }); })(),
  };
}

/** the static set. Returns {lamps (halo points), lights (point-light positions), cranes, floods (for beams)} */
export function yard(M, { hull = true, scaffold = true } = {}) {
  const lamps = [], lights = [], floods = [];
  // ground: wide concrete apron, slipway trench slightly lower, running down to the sea
  const gnd = new THREE.PlaneGeometry(400, 340, 80, 60); gnd.rotateX(-Math.PI / 2); K.add(gnd, M.concrete, K.M4([0, 0, SEA_Z - 170]));
  const sl = new THREE.PlaneGeometry(24, 260, 8, 60); sl.rotateX(-Math.PI / 2); K.add(sl, M.concrete, K.M4([0, 0.02, SEA_Z - 130]));
  // ground ways: two broad concrete launch ways with greased steel tops (no sleepers: this is not a railway)
  for (const s of [-1, 1]) { K.box([s * 5.5, 0.4, SEA_Z - 150], [3.2, 0.8, 300], M.concrete); K.box([s * 5.5, 0.84, SEA_Z - 150], [2.6, 0.08, 300], M.rail); }
  // quay walls at the sea edge + bollards
  for (const s of [-1, 1]) { K.box([s * 70, -2, SEA_Z + 1], [116, 4.2, 2], M.concrete); for (let x = 16; x < 120; x += 12) K.cyl([s * x, 0.5, SEA_Z - 0.5], 0.35, 1, M.dark); }
  // gantry crane straddling the slipway: two A-legs on rails, a box girder, trolley, hook block
  const CZ = -10, GY = 62, SPAN = 32;
  for (const s of [-1, 1]) { K.box([s * SPAN, 0.3, CZ], [1.2, 0.6, 70], M.rail);
    for (const dz of [-5, 5]) K.bar([s * SPAN, 1.5, CZ + dz], [s * SPAN, GY - 2, CZ + dz * 0.35], 0.9, M.yellow, 8);
    K.box([s * SPAN, 1.2, CZ], [3, 2.4, 14], M.yellow);
    for (let y = 6; y < GY - 4; y += 6) K.bar([s * SPAN, y, CZ - 5 + y * 0.07], [s * SPAN, y + 6, CZ + 5 - (y + 6) * 0.07], 0.25, M.yellow); }
  K.box([0, GY, CZ], [SPAN * 2 + 6, 4, 4.5], M.yellow); K.box([0, GY + 2.4, CZ], [SPAN * 2 + 8, 0.8, 5.5], M.dark);
  K.box([0, GY + 4, CZ - 1.5], [6, 3, 3], M.yellow);                                      // operator cab
  K.box([3, GY - 2.8, CZ], [5, 1.6, 5], M.dark);                                          // trolley
  for (const dx of [-0.6, 0.6]) K.bar([3 + dx, GY - 3.5, CZ], [3 + dx, HY + HR + 7, CZ], 0.06, M.steel, 4);
  K.box([3, HY + HR + 6.4, CZ], [1.6, 1.4, 1.0], M.yellow);
  // scaffolding along both flanks of the hull (open lattice: verticals, ledgers, planks)
  if (scaffold) for (const s of [-1, 1]) { const X0 = s * (HR + 2.4);
    for (let z = -HL / 2 + 4; z <= HL / 2 - 4; z += 4) for (const xo of [0, s * 2]) K.bar([X0 + xo, 0, z], [X0 + xo, HY + 4, z], 0.07, M.steel, 5);
    for (let y = 3; y <= HY + 4; y += 3) { for (const xo of [0, s * 2]) K.bar([X0 + xo, y, -HL / 2 + 4], [X0 + xo, y, HL / 2 - 4], 0.06, M.steel, 5);
      K.box([X0 + s, y + 0.06, 0], [2.2, 0.12, HL - 8], M.timber); } }
  // floodlight towers: tall lattice masts with lamp heads
  const TW = [[-60, -70], [66, 30], [-58, 40], [64, 70], [-60, -140], [60, -150]];
  for (const [x, z] of TW) { const H = 44; for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) K.bar([x + dx * 1.6, 0, z + dz * 1.6], [x + dx * 0.5, H, z + dz * 0.5], 0.12, M.steel, 5);
    for (let y = 4; y < H; y += 4) K.box([x, y, z], [1.8 * (1 - y / H * 0.6), 0.1, 1.8 * (1 - y / H * 0.6)], M.steel);
    K.box([x, H + 0.6, z], [4.4, 1.6, 0.6], M.dark);
    for (let i = -1.5; i <= 1.5; i += 1) { const p = [x + i, H + 0.6, z + 0.35 * Math.sign(-z || 1)]; K.box(p, [0.8, 1.2, 0.1], M.lampOn); lamps.push(p); }
    lights.push([x, H - 2, z]); floods.push([x, H, z]); }
  // background: dark sheds with lit windows, more cranes, a breakwater line
  for (const [x, z, w, h, d] of [[-120, -60, 40, 22, 70], [-115, 30, 34, 16, 50], [175, -60, 46, 26, 60], [0, -230, 150, 30, 40]]) {
    K.box([x, h / 2, z], [w, h, d], M.shed); K.box([x, h + 1.5, z], [w + 2, 3, d + 2], M.dark);
    for (let i = 0; i < Math.floor(d / 6); i++) for (let j = 0; j < 2; j++) { const wz = z - d / 2 + 3 + i * 6, wy = 4 + j * 6; if ((i * 7 + j * 3 + x) % 5 > 1) K.box([x - Math.sign(x || 1) * (w / 2 + 0.05), wy, wz], [0.1, 1.6, 2.4], M.window); } }
  for (const [x, z, h] of [[-95, 150, 50], [-130, 120, 40], [100, 160, 60]]) { K.bar([x, 0, z], [x, h, z], 1.2, M.yellow, 6); K.bar([x - 30, h, z], [x + 20, h, z], 0.8, M.yellow, 6); K.bar([x, h + 8, z], [x - 30, h, z], 0.25, M.steel, 4); K.bar([x, h + 8, z], [x + 20, h, z], 0.25, M.steel, 4); K.bar([x, h, z], [x, h + 8, z], 0.6, M.yellow, 6);
    const p = [x, h + 8.5, z]; K.sphere(p, 0.5, M.red); lamps.push(p); }
  const sea = new THREE.PlaneGeometry(2000, 1500, 1, 1); sea.rotateX(-Math.PI / 2); K.add(sea, M.sea, K.M4([0, -1.5, SEA_Z + 750]));
  K.box([0, 1, SEA_Z + 260], [700, 3, 8], M.concrete);                                      // breakwater
  for (let x = -300; x <= 300; x += 40) { const p = [x, 3.5, SEA_Z + 260]; K.sphere(p, 0.3, M.lampOn); lamps.push(p); }
  if (hull) buildHull(M, K.M4([0, 0, 0]));
  return { lamps, lights, floods, CZ, GY };
}

/** the deep-diving hull: thick cylinder + hemispherical ends, ring frames (the thick plates are visible at the unfinished bow ring),
 *  conning tower, a yellow Helix band with the logo. Placed by matrix m4 (for the launch shot it moves). Hull axis along Z at y = HY. */
export function buildHull(M, m4, { add = K.add } = {}) {
  const T = (pos, rot) => m4.clone().multiply(K.M4(pos, rot));
  const body = new THREE.CylinderGeometry(HR, HR, HL, 96, 24, true); body.rotateX(Math.PI / 2); add(body, M.hull, T([0, HY, 0]));
  { const cap = new THREE.SphereGeometry(HR, 96, 32, 0, Math.PI * 2, 0, Math.PI / 2); cap.scale(1, 0.8, 1); cap.rotateX(Math.PI / 2); add(cap, M.hull, T([0, HY, HL / 2])); }   // bow dome
  for (const [a, e] of [[0, 0.25], [0.5, 0.25], [-0.5, 0.25], [0.25, -0.1], [-0.25, -0.1]]) {            // bow viewports
    const d = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); const P = [d.x * HR * 0.99, HY + d.y * HR * 0.99, HL / 2 + d.z * HR * 0.8 * 0.99];
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(d.x, d.y, d.z * 0.8).normalize()); const e3 = new THREE.Euler().setFromQuaternion(q);
    add(new THREE.TorusGeometry(1.0, 0.22, 8, 24), M.dark, T(P, [e3.x, e3.y, e3.z])); add(new THREE.CircleGeometry(0.95, 24), M.glass, T(P, [e3.x, e3.y, e3.z])); }
  { const st = new THREE.CylinderGeometry(HR, HR * 0.28, 26, 96, 6, true); st.rotateX(Math.PI / 2); add(st, M.hull, T([0, HY, -HL / 2 - 13])); }   // tapered stern
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; add(new THREE.BoxGeometry(0.6, 9, 10), M.yellow, T([Math.cos(a) * 6.5, HY + Math.sin(a) * 6.5, -HL / 2 - 20], [0, 0, a - Math.PI / 2])); }   // X-rudders
  { const du = new THREE.CylinderGeometry(5.2, 5.2, 4, 48, 1, true); du.rotateX(Math.PI / 2); add(du, M.dark, T([0, HY, -HL / 2 - 26])); add(new THREE.TorusGeometry(5.2, 0.5, 8, 48), M.yellow, T([0, HY, -HL / 2 - 24])); }
  for (let z = -HL / 2 + 6; z <= HL / 2 - 6; z += 9.6) { const ring = new THREE.TorusGeometry(HR + 0.12, 0.16, 8, 96); add(ring, M.dark, T([0, HY, z])); }
  const band = new THREE.CylinderGeometry(HR + 0.03, HR + 0.03, 5, 96, 1, true); band.rotateX(Math.PI / 2); add(band, M.yellow, T([0, HY, -HL / 2 + 12]));
  for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(HR + 0.06, HR + 0.06, 4.2, 48, 1, true, s > 0 ? Math.PI * 0.32 : Math.PI * 1.18, Math.PI * 0.5);
    g.rotateX(Math.PI / 2); add(g, M.logo, T([0, HY, -HL / 2 + 12], s > 0 ? [0, 0, 0] : [0, 0, 0])); }
  add(new THREE.BoxGeometry(3.6, 5, 9), M.hull, T([0, HY + HR + 1.8, -6]));                     // sail
  add(new THREE.BoxGeometry(3.8, 0.4, 9.4), M.yellow, T([0, HY + HR + 4.4, -6]));
    // cradle: timber/steel blocks under the hull
  for (let z = -HL / 2 + 4; z <= HL / 2 - 4; z += 6) { add(new THREE.BoxGeometry(10, 2.4, 1.6), M.timber, T([0, 1.2, z])); for (const s of [-1, 1]) add(new THREE.BoxGeometry(1.4, 3.6, 1.6), M.steel, T([s * 4.6, 2.6, z], [0, 0, s * -0.45])); }
}

/** night look for the yard: sodium floods (warm), blue-black sky with low cloud, rain */
export function look(E, Y) {
  const { SKY, G, INK, RAIN, GLOW, addHalos } = E;
  Object.assign(SKY, { top: K.hex('#0b0f19'), hor: K.hex('#3a3442'), cloud: K.hex('#262634'), cloudShd: K.hex('#11131b'), cover: 0.35, soft: 0.2, scale: 0.4, speed: 0.03, horSharp: 0.3,
    glowPos: new THREE.Vector3(0, 30, 0), glowCol: K.hex('#d08a40'), glowA: 0.35, glowW: 60, under: false });
  G.uSunL.value.set(0.35, 0.6, -0.7).normalize(); G.uSunI.value = 0.6; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#2c2a36'); G.uFogStart.value = 30; G.uFogEnd.value = 420; G.uFogMax.value = 0.7; G.uFogH.value = 80;
  Y.lights.slice(0, 8).forEach((p, i) => { G.uPL.value[i].set(...p); G.uPLc.value[i].set(K.hex('#ffbf6a')); G.uPLr.value[i] = 95; }); G.uNPL.value = Math.min(8, Y.lights.length);
  Object.assign(INK, { col: K.hex('#0a0b10'), far: K.hex('#3a3640'), near: 20, farD: 600, width: 1.4 });
  Object.assign(RAIN, { on: true, angle: 0.25, len: 0.3, speed: 2.4, col: K.hex('#c9b89a'), alpha: 0.3 });
  Object.assign(GLOW, { thresh: 0.55, amount: 1.0, radius: 1.2, tint: K.hex('#ffd29a') });
  addHalos(Y.lamps, { size: 2.6, minPx: 5, col: '#ffcf8a', intensity: 0.9 });
}

/** welding sparks: bursts from emitter points (additive streaks that fall with gravity). call update(t) each frame */
export function sparks(E, emit, { n = 500, seed = 5, scale = 1 } = {}) {
  const r = K.rnd(seed); const P = E.addParticles(n, { col: '#fff4c8', col2: '#ffa53a', additive: true, stretch: 0.05 }); const S = [];
  for (let i = 0; i < n; i++) { const a = r() * 6.283, el = r() * 1.2 - 0.2, sp = 3 + r() * 7; S.push([Math.cos(a) * Math.cos(el) * sp, Math.sin(el) * sp + 1.5, Math.sin(a) * Math.cos(el) * sp, r() * 0.9, r() * emit.length | 0, (0.012 + r() * 0.02) * scale]); }
  return { P, update(t, where = null) {
    for (let i = 0; i < n; i++) { const q = S[i], life = 0.9, age = ((t + q[3]) % life), e = where ? where(q[4], t - age) : emit[q[4]];
      const x = e[0] + q[0] * age, y = e[1] + q[1] * age - 4.9 * age * age, z = e[2] + q[2] * age;
      P.pos[i * 3] = x; P.pos[i * 3 + 1] = Math.max(y, 0.05); P.pos[i * 3 + 2] = z; P.size[i] = q[5]; P.alpha[i] = Math.max(0, 1 - age / life);
      P.vel[i * 3] = q[0]; P.vel[i * 3 + 1] = q[1] - 9.8 * age; P.vel[i * 3 + 2] = q[2]; }
    P.commit(); } };
}

/** the hull as its own movable group (call after the yard has been flushed into the scene) */
export function hullGroup(M, scene) { const g = new THREE.Group(); scene.add(g); buildHull(M, new THREE.Matrix4()); K.flush(g); return g; }
