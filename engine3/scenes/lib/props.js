// Lived-in props and the cave set. Reusable by every chunk (owner: lead).
// Rule from the reference: a set is a HOME, not a plane. Every interior gets 6+ props at three depths, warm practical lights, one cool counter-light.
import * as K from '/core/kit.js'; const { THREE } = K;

const NZ = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;

// JS value noise for CPU displacement (so normals and ink creases follow the real shape)
function n3(seed) { const h = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 13.3) * 43758.5453; return s - Math.floor(s); };
  const sm = t => t * t * (3 - 2 * t);
  const v = (x, y, z) => { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi); let r = 0;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) r += h(xi + a, yi + b, zi + c) * (a ? xf : 1 - xf) * (b ? yf : 1 - yf) * (c ? zf : 1 - zf); return r; };
  return (x, y, z) => v(x, y, z) * 0.6 + v(x * 2.1, y * 2.1, z * 2.1) * 0.28 + v(x * 4.3, y * 4.3, z * 4.3) * 0.12; }

export function mats() {
  return {
    // cave rock: warm violet, lighter bands; shadow is deep indigo (never black, never grey)
    rock: K.toon('#8a6f86', '#2b2342', { mid: '#4a3a5a', edge: 0.42, side: THREE.DoubleSide, decl: NZ,
      // vertical fissures + fine grit; the vault darkens upward so the eye stays at the floor
      surface: `float fis = fb(vec2((vWPos.x + vWPos.z) * 2.2, vWPos.y * 0.35)); float gr = fb(vWPos.xy * 6.0 + vWPos.zy * 6.0);
        float k = 0.9 + 0.12 * gr - 0.25 * smoothstep(0.58, 0.62, fis) * (1.0 - smoothstep(0.62, 0.7, fis));
        float up = 1.0 - 0.45 * smoothstep(1.0, 6.0, vWPos.y); lit *= k; mid *= k; shd *= k * up;` }),
    floor: K.toon('#9b7f88', '#30274a', { mid: '#5c4a66', edge: 0.4, decl: NZ,
      surface: `float n = fb(vWPos.xz * 1.6); lit *= 0.9 + 0.16 * n; mid *= 0.9 + 0.16 * n;` }),
    clay: K.toon('#d0875a', '#5a3040', { mid: '#9a5a4c' }), clayD: K.toon('#a8644a', '#4a2836', { mid: '#7a4640' }),
    mat: K.toon('#d9b77a', '#5d4550', { mid: '#a4835f', decl: NZ, surface: `float w = step(0.5, fract(vUv.x * 18.0)) * 0.12 + step(0.5, fract(vUv.y * 10.0 + step(0.5, fract(vUv.x * 18.0)) * 0.5)) * 0.08; lit *= 0.9 + w; mid *= 0.9 + w;` }),
    mat2: K.toon('#c96a5a', '#4d2a3e', { mid: '#93504c', decl: NZ, surface: `float w = step(0.5, fract(vUv.x * 14.0 + vUv.y * 2.0)); lit *= 0.88 + 0.14 * w; mid *= 0.88 + 0.14 * w; if (abs(vUv.y - 0.15) < 0.03 || abs(vUv.y - 0.85) < 0.03) { lit = vec3(0.95, 0.85, 0.6); mid = lit * 0.75; }` }),
    seal: K.toon('#8d8a92', '#2e2a3e', { mid: '#5d5868', decl: NZ, surface: `float n = fb(vWPos.xz * 9.0); lit *= 0.85 + 0.25 * n; mid *= 0.85 + 0.25 * n;` }),
    wood: K.toon('#a27a5a', '#3a2834', { mid: '#6e5048' }), rope: K.toon('#cdb48a', '#5a4644', { mid: '#93795e' }),
    fish: K.toon('#c9d6de', '#4c5572', { mid: '#8b97ad' }), bone: K.toon('#efe6cf', '#6b6070', { mid: '#b7ab98' }),
    net: K.toon('#7e6a58', '#2e2434'),
    flame: K.flat('#fff1c4', { ink: false }), flameO: K.flat('#ffae45', { ink: false }),
  };
}

/** cave interior: a displaced ellipsoid seen from inside. mouth: point on the shell that is cut open (glowing exit to the sea) */
export function caveShell(M, { c = [0, 1, 0], r = [10, 6, 8], seed = 1, mouth = null } = {}) {
  const g = new THREE.SphereGeometry(1, 160, 90); const p = g.attributes.position, N = n3(seed);
  const keep = [];
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const d = 1 + (N(x * 2.2, y * 3.4, z * 2.2) - 0.5) * 0.28 + (N(x * 7, y * 11, z * 7) - 0.5) * 0.06;
    x = c[0] + x * r[0] * d; y = c[1] + Math.max(y, -0.35) * r[1] * d; z = c[2] + z * r[2] * d; p.setXYZ(i, x, y, z); }
  if (mouth) { // remove triangles near the mouth so the sea glow shows through
    const idx = g.index.array, out = [], m = new THREE.Vector3(...mouth);
    for (let t = 0; t < idx.length; t += 3) { let ok = true; for (let k = 0; k < 3; k++) { const v = new THREE.Vector3().fromBufferAttribute(p, idx[t + k]); const dd = new THREE.Vector2((v.z - m.z) / 3.4, (v.y - m.y) / 2.1); if (v.x > m.x - 3.5 && dd.length() < 1) ok = false; } if (ok) out.push(idx[t], idx[t + 1], idx[t + 2]); }
    g.setIndex(out); }
  g.computeVertexNormals();   // seen from inside: rock material is DoubleSide, the toon shader flips back-face normals
  K.add(g, M.rock, K.M4([0, 0, 0]));
  return g;
}
/** stone ledge: a thick slab with a rounded, chipped front edge at z = edge, top at y */
export function ledge(M, { x0 = -6, x1 = 6, z0 = -8, edge = 0.3, y = 0, seed = 2 } = {}) {
  const N = n3(seed), nx = 140, nz = 90, g = new THREE.PlaneGeometry(1, 1, nx, nz); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = p.getZ(i) + 0.5; const x = x0 + u * (x1 - x0); let z = z0 + v * (edge + 0.6 - z0);
    const wob = (N(x * 0.6, 0, 3) - 0.5) * 0.5; const ze = edge + wob; let yy = y + (N(x * 1.5, 1, z * 1.5) - 0.5) * 0.06;
    if (z > ze) { const k = Math.min(1, (z - ze) / 0.6); yy = y - Math.sin(k * Math.PI / 2) * 1.4; z = ze + Math.sin(k * 1.2) * 0.22; }
    p.setXYZ(i, x, yy, z); }
  g.computeVertexNormals(); K.add(g, M.floor, K.M4([0, 0, 0]));
}
/** water: emissive teal sheet; brighter toward the mouth, lamp reflections as broken warm streaks, slow ripple bands */
export function water(scene, M, { y = -0.5, z0 = 0.3, mouthDir = [1, 0, 0.6] } = {}) {
  const md = new THREE.Vector3(...mouthDir).normalize();
  const m = K.toon('#2bb3c4', '#0e3550', { emit: 1, emitCol: '#000000', ink: false, decl: NZ + `uniform vec3 uMD; uniform vec3 uLampW[5];`,
    uniforms: { uMD: { value: md }, uLampW: { value: [new THREE.Vector3(-0.55, y, 0.8), new THREE.Vector3(-4.6, y, 0.6), new THREE.Vector3(2.6, y, 0.5), new THREE.Vector3(5.6, y, 0.6), new THREE.Vector3(-6.2, y, 0.6)] } },
    post: `{ vec2 q = vWPos.xz; float d = dot(vec3(q.x, 0.0, q.y), uMD);
      float glow = smoothstep(0.0, 12.0, d);
      vec3 deep = vec3(0.02, 0.06, 0.13), mid = vec3(0.05, 0.30, 0.40), hi = vec3(0.55, 0.95, 0.95);
      vec3 c = mix(deep, mid, glow);
      // thin ripple lines (graphic, like ink on the water), denser far away
      float rip = fb(vec2(q.x * 0.9 + uTime * 0.2, q.y * 2.6 - uTime * 0.12)); float line = 1.0 - smoothstep(0.0, 0.018, abs(rip - 0.55));
      c = mix(c, hi, line * (0.18 + 0.55 * glow));
      // the key lamp's reflection: a soft vertical column of short warm dashes
      vec3 L = uLampW[0]; float dx = abs(vWPos.x - L.x - (vWPos.z - 0.35) * 0.08); float dz = vWPos.z - 0.35;
      float dash = step(0.5, fract(vWPos.z * 4.0 + fb(vec2(vWPos.x * 5.0, uTime)) * 0.6 - uTime * 0.3));
      c += vec3(1.0, 0.6, 0.25) * exp(-dx * dx * 60.0) * exp(-dz * 0.5) * step(0.0, dz) * (0.35 + 0.45 * dash);
      float edgeFoam = exp(-max(vWPos.z - 0.32, 0.0) * 14.0); c = mix(c, vec3(0.6, 0.9, 0.9), edgeFoam * 0.25);
      col = c; }` });
  const g = new THREE.PlaneGeometry(40, 30, 1, 1); g.rotateX(-Math.PI / 2); const mesh = K.tagMesh(new THREE.Mesh(g, m)); mesh.position.set(2, y, z0 + 15); mesh.renderOrder = -1;
  scene.add(mesh);
  return { mesh, mat: m, update(t) {} };
}
export function steps(M, [x, y, z]) { for (let i = 0; i < 3; i++) K.box([x + 0.05 * i, y - 0.32 - i * 0.32, z + 0.18 + i * 0.3], [0.9, 0.3, 0.42], M.floor, [0, 0.05 * i, 0]); }
export function mat(M, [x, y, z], yaw, w, d) { const g = new THREE.BoxGeometry(w, 0.025, d); K.add(g, w > 2.1 ? M.mat2 : M.mat, K.M4([x, y + 0.012, z], [0, yaw, 0])); }
export function sealskin(M, [x, y, z], yaw) { K.sphere([x, y, z], 0.5, M.seal, [1.0, 0.06, 0.62], 28); K.sphere([x + Math.cos(yaw) * 0.45, y + 0.01, z - Math.sin(yaw) * 0.45], 0.18, M.seal, [1, 0.08, 0.7], 16); }
export function pot(M, [x, y, z], s, r) { const mm = r() > 0.5 ? M.clay : M.clayD;
  K.sphere([x, y + 0.2 * s, z], 0.2 * s, mm, [1, 1.05, 1], 24); K.cyl([x, y + 0.42 * s, z], 0.085 * s, 0.12 * s, mm, [0, 0, 0], 20, 0.11 * s);
  K.cyl([x, y + 0.03 * s, z], 0.12 * s, 0.06 * s, mm, [0, 0, 0], 20, 0.15 * s); }
export function oilLamp(scene, M, [x, y, z], s = 1, niche = false) {
  // clay bowl with a lip + a teardrop flame (two nested flat cones) that flickers
  K.cyl([x, y + 0.06 * s, z], 0.1 * s, 0.12 * s, M.clay, [0, 0, 0], 20, 0.17 * s); K.cyl([x, y + 0.125 * s, z], 0.175 * s, 0.025 * s, M.clayD, [0, 0, 0], 20, 0.17 * s); K.cyl([x + 0.12 * s, y + 0.14 * s, z], 0.012 * s, 0.05 * s, M.rope, [0, 0, 0.9], 6);
  if (niche) K.box([x, y - 0.03, z], [0.5 * s, 0.06, 0.35 * s], M.floor);
  const outer = new THREE.Mesh(new THREE.SphereGeometry(0.032 * s, 16, 12), M.flameO); const inner = new THREE.Mesh(new THREE.SphereGeometry(0.017 * s, 12, 10), M.flame);
  for (const m of [outer, inner]) { m.position.set(x + 0.13 * s, y + 0.2 * s, z); scene.add(m); K.tagMesh(m); }
  outer.scale.set(1, 2.1, 1); inner.scale.set(1, 1.9, 1); inner.position.y -= 0.012 * s;
  return { tip: [x + 0.13 * s, y + 0.21 * s, z], update(t, fl) { outer.scale.set(1, 1.9 + 0.35 * fl + 0.1 * Math.sin(t * 13 + x), 1); outer.rotation.z = 0.08 * Math.sin(t * 7 + z); inner.scale.y = 1.7 + 0.3 * fl; } };
}
export function dryLine(M, a, b, h, n, r) {
  const A = new THREE.Vector3(a[0], a[1] + h, a[2]), B = new THREE.Vector3(b[0], b[1] + h, b[2]);
  K.bar([a[0], a[1], a[2]], [A.x, A.y + 0.1, A.z], 0.035, M.wood); K.bar([b[0], b[1], b[2]], [B.x, B.y + 0.1, B.z], 0.035, M.wood);
  let prev = A.clone(); for (let i = 1; i <= 12; i++) { const t = i / 12; const p = A.clone().lerp(B, t); p.y -= Math.sin(t * Math.PI) * 0.25; K.bar(prev.toArray(), p.toArray(), 0.008, M.rope, 5); prev = p; }
  for (let i = 1; i < n; i++) { const t = (i + r() * 0.3) / n; const p = A.clone().lerp(B, t); p.y -= Math.sin(t * Math.PI) * 0.25;
    K.bar(p.toArray(), [p.x, p.y - 0.08, p.z], 0.004, M.rope, 4);
    const L = 0.28 + r() * 0.18; K.sphere([p.x, p.y - 0.08 - L / 2, p.z], L / 2, M.fish, [0.32, 1, 0.12], 16); K.cone([p.x, p.y - 0.08 - L - 0.04, p.z], 0.07, 0.1, M.fish, [Math.PI, 0, 0], 4); }
}
export function net(M, [x, y, z], yaw) { // a net draped on two poles
  K.bar([x - 0.6, y, z], [x - 0.6, y + 1.6, z], 0.03, M.wood); K.bar([x + 0.6, y, z], [x + 0.6, y + 1.5, z], 0.03, M.wood);
  for (let i = 0; i <= 8; i++) { const u = i / 8; K.bar([x - 0.6 + u * 1.2, y + 1.55, z], [x - 0.6 + u * 1.2 + 0.08 * Math.sin(i), y + 0.2, z + 0.05], 0.006, M.net, 4); }
  for (let j = 0; j <= 7; j++) { const v = 0.2 + j * 0.19; K.bar([x - 0.6, y + v, z], [x + 0.6, y + v - 0.03, z + 0.03], 0.006, M.net, 4); }
}
export function rope(M, [x, y, z]) { for (let i = 0; i < 4; i++) { const g = new THREE.TorusGeometry(0.17 - i * 0.012, 0.022, 8, 28); g.rotateX(Math.PI / 2); K.add(g, M.rope, K.M4([x, y + 0.022 + i * 0.035, z])); } }
export function toyShark(M, [x, y, z], yaw) { // the carved fish-bone shark (Pipi's gift): a story prop
  const s = 0.6; K.sphere([x, y + 0.04, z], 0.12 * s, M.bone, [1.9, 0.6, 0.55], 18); K.cone([x - 0.24 * s, y + 0.05, z], 0.05 * s, 0.14 * s, M.bone, [0, 0, Math.PI / 2], 6);
  K.cone([x + 0.02, y + 0.12 * s, z], 0.045 * s, 0.12 * s, M.bone, [0, 0, -0.3], 5);
}
export function basket(M, [x, y, z], r) { K.cyl([x, y + 0.12, z], 0.2, 0.24, M.mat, [0, 0, 0], 24, 0.24); for (let i = 0; i < 3; i++) K.sphere([x - 0.08 + i * 0.08, y + 0.27, z + (r() - 0.5) * 0.1], 0.1, M.fish, [1.1, 0.25, 0.4], 12); }
export function stalactite(M, [x, y, z], rr, h) { K.cone([x, y - h / 2, z], rr, h, M.rock, [Math.PI, 0, 0], 7); }
