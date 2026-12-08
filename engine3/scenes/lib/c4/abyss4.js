// Chunk 4, level 4 (6,000 m): the adult Kirito's floor. Shelf + optional cliff with a hiding crack, a rock arch, plankton clouds
// (blue bioluminescent light), and Biscuit the megalodon. Shots drive hero, shark and camera.
//   const A = abyss(E, { cliff: true, arch: [x, z, yaw], shark: true });  A.update(t);  A.sharkAt([x,y,z], yaw, t, {jaw, roll, pitch, amp})
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js'; import { megalodon } from '/scenes/lib/creatures.js'; const { THREE } = K;
export const CLIFF_Z = -3.2, CRACK_X = 0.0;
export function abyss(E, { hero = adultKirito, cliff = false, arch = null, shark = true, clear = [], snowAt = [0, 2, 0], seed = 40, plankton = true, level = 3 } = {}) {
  const { scene, G, addHalos, addParticles } = E; const L = D4.look(E, level); const M = D4.mats(level); const r = K.rnd(seed);
  D4.shelf(M, { seed, clear: clear.concat(cliff ? [[0, CLIFF_Z, 1.6]] : []).concat(arch ? [[arch[0], arch[1], 1.6]] : []) });
  let wallMat = null;
  if (cliff) {   // a tall rock face along z = CLIFF_Z; a vertical crack at x = CRACK_X goes 0.7 m into it (room for one man)
    wallMat = K.toon('#3e4d63', '#0c1420', { mid: '#25334a', decl: `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,
      surface: `float st = vn(vec2(vWPos.y * 2.0, vWPos.x * 0.4)) * 0.6 + vn(vWPos.xy * 5.0) * 0.4; lit *= 0.7 + 0.45 * st; mid *= 0.75 + 0.4 * st; float dk = smoothstep(0.45, 0.2, abs(vWPos.x - ${CRACK_X.toFixed(2)})) * step(vWPos.y, 3.2); lit = mix(lit, shd, dk * 0.85); mid = mix(mid, shd, dk * 0.85);` });
    const g = new THREE.PlaneGeometry(64, 30, 420, 220); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 14.6; let z = 0.35 * Math.sin(x * 0.9 + y * 0.3) + 0.15 * Math.sin(x * 3.1 - y * 2.3) + 0.08 * Math.sin(y * 7.0 + x * 5.0);
      const cr = Math.max(0, 1 - Math.abs(x - CRACK_X) / 0.42) * (y < 3.0 ? 1 : Math.max(0, 1 - (y - 3.0) / 0.8)); z -= 0.9 * Math.pow(cr, 0.6) * (0.85 + 0.15 * Math.sin(y * 3.0));
      p.setXYZ(i, x, y, z - 0.02 * (x * x) * 0.05); }
    g.computeVertexNormals(); K.add(g, wallMat, K.M4([0, 0, CLIFF_Z]));
  }
  if (arch) { const [ax, az, ay = 0] = arch; const lump = (s, seed) => { const g = new THREE.SphereGeometry(1, 28, 18), p = g.attributes.position, rr = K.rnd(seed);
      const a = rr() * 6, b = rr() * 6; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.14 * Math.sin(x * 3.1 + y * 2.2 + a) + 0.08 * Math.sin(z * 5.0 + x + b); p.setXYZ(i, x * n * s[0], y * n * s[1], z * n * s[2]); } g.computeVertexNormals(); return g; };
    const c = Math.cos(ay), s = Math.sin(ay), P = (x, y) => [ax + x * c, y, az - x * s];
    K.add(lump([0.55, 1.5, 0.75], 1), M.rock, K.M4(P(-1.35, 1.2), [0, ay, 0.08])); K.add(lump([0.6, 1.4, 0.8], 2), M.rock, K.M4(P(1.4, 1.1), [0, ay, -0.1]));
    K.add(lump([2.2, 0.55, 0.85], 3), M.rock, K.M4(P(0, 2.75), [0, ay, 0.05])); }
  K.flush(scene);
  // plankton clouds: soft blue glows that light the floor from the sides (the cool key at this depth)
  const PC = [[-4.5, 2.2, -5.5], [3.8, 1.2, -3.5], [5.5, 3.5, 2.5], [-3, 0.6, 2.8]];
  D4.lights(E, [[PC[0], L.glow, 7], [PC[1], L.glow, 5], [PC[2], '#7fd0ff', 6], [PC[3], L.glow, 4], [[0, 4, 3], '#9fc6ff', 5]]);
  if (plankton) { const N = 900, P = addParticles(N, { col: '#9ad8ff', col2: '#3d7fd0', soft: 0.7 }), q = []; for (let i = 0; i < N; i++) { const c = PC[i % 4]; q.push([c[0] + (r() - 0.5) * 2.5, c[1] + (r() - 0.5) * 1.4, c[2] + (r() - 0.5) * 2.5, 0.01 + r() * 0.03, r() * 6]); }
    var PL = { update(t) { for (let i = 0; i < N; i++) { const [x, y, z, s, ph] = q[i]; P.pos[i * 3] = x + 0.2 * Math.sin(t * 0.3 + ph); P.pos[i * 3 + 1] = y + 0.15 * Math.sin(t * 0.4 + ph * 2); P.pos[i * 3 + 2] = z; P.size[i] = s; P.alpha[i] = 0.5 + 0.4 * Math.sin(t * 1.3 + ph); } P.commit(); } };
    addHalos(PC, { size: 1.6, minPx: 8, col: L.glow, intensity: 0.35 }); }
  const sn = D4.snow(E, { c: snowAt, size: [14, 6, 14], col: L.snow });
  const k = hero ? hero(scene) : null; if (k) { k.curl('L', 0.3); k.curl('R', 0.3); }
  const S = shark ? megalodon(scene) : null; const belly = new THREE.Vector3();
  const A = { L, M, k, S, wallMat,
    /** place Biscuit: p = centre, yaw (nose along +x at yaw 0), jaw 0..1, roll/pitch radians, amp = swim amplitude */
    sharkAt(p, yaw, t, { jaw = 0, roll = 0, pitch = 0, amp = 1, light = true } = {}) { S.root.position.set(...p); S.root.rotation.set(roll, yaw, pitch, 'YXZ'); S.swim(t, amp); S.jaw(jaw);
      if (light) { belly.set(p[0], p[1] - 3.5, p[2]); G.uPL.value[5].copy(belly); G.uPLc.value[5].set(K.hex('#5fb8ff')); G.uPLr.value[5] = 9; G.uNPL.value = Math.max(G.uNPL.value, 6); } },
    update(t) { G.uTime.value = t; sn.update(t); if (PL) PL.update(t); } };
  return A;
}
/** swimming pose (body horizontal along the root's +z after root.rotation.x = PI/2): crawl-ish stroke, ph = phase */
export function swimPose(ph, kick = 1) { const s = Math.sin(ph), c = Math.cos(ph);
  return { spine: [0.05, 0, 0], chest: [0, 0.15 * s, 0], neck: [-0.6, 0, 0], head: [-0.35, 0, 0],
    shL: [-2.6 + 1.6 * Math.max(0, s), 0, -0.25], shR: [-2.6 + 1.6 * Math.max(0, -s), 0, 0.25], elL: [-0.3 - 0.6 * Math.max(0, c), 0, 0], elR: [-0.3 - 0.6 * Math.max(0, -c), 0, 0],
    hipL: [0.25 * kick * Math.sin(ph * 2), 0, -0.05], hipR: [-0.25 * kick * Math.sin(ph * 2), 0, 0.05], knL: [0.3 + 0.3 * Math.max(0, Math.sin(ph * 2)), 0, 0], knR: [0.3 + 0.3 * Math.max(0, -Math.sin(ph * 2)), 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] }; }
