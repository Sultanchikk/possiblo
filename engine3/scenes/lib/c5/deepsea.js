// Chunk 5 only: the deep training ground (montage s07–s09): dark blue-black water, silt floor, rock shelves, boulders,
// cyan plankton specks drifting. Cool key from above. PLACEHOLDER-ish until c4's lib/c4 levels land (then swap the set).
import * as K from '/core/kit.js'; import * as D from '/scenes/lib/deep.js'; const { THREE } = K;
export function look(E, { fog = 26, key = 0.85 } = {}) {
  const { SKY, G, INK, RAIN, GLOW } = E;
  Object.assign(SKY, { under: true, top: K.hex('#123049'), deep: K.hex('#02070c'), hor: K.hex('#1b4a63'), glowA: 0, cover: 0 }); RAIN.on = false;
  G.uSunL.value.set(-0.3, 0.9, 0.3).normalize(); G.uSunI.value = key; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#061521'); G.uFogStart.value = 2; G.uFogEnd.value = fog; G.uFogMax.value = 1; G.uFogH.value = 1e9; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#020406'), far: K.hex('#08141e'), near: 6, farD: 60, width: 1.8 });
  Object.assign(GLOW, { thresh: 0.6, amount: 0.5, radius: 1.0, tint: K.hex('#9fe3ff') });
}
export function seabed(scene, { rocks = 30, seed = 4, span = 60, flat = false } = {}) {
  const M = D.mats(); const r = K.rnd(seed); M.silt.uniforms.uLit.value = K.hex('#3c4a52'); M.silt.uniforms.uMid.value = K.hex('#26323a'); M.silt.uniforms.uShd.value = K.hex('#111a20');
  const fl = new THREE.PlaneGeometry(span * 2, span * 2, 160, 160); fl.rotateX(-Math.PI / 2); if (flat) M.silt = K.toon('#3c4a52', '#111a20', { mid: '#26323a' }); K.add(fl, M.silt, K.M4([0, flat ? -2.5 : -2.6, 0]));
  for (let i = 0; i < rocks; i++) { const g = new THREE.SphereGeometry(1, 20, 12); const p = g.attributes.position; const ph = r() * 9; for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j), m = 1 + 0.18 * Math.sin(x * 3 + ph) * Math.sin(z * 4 + y * 2); p.setXYZ(j, x * m, y * m * 0.7, z * m); }
    g.computeVertexNormals(); const s = 0.4 + r() * r() * 3; K.add(g, M.rock2 || (M.rock2 = K.toon('#3e4852', '#10161c', { mid: '#26303a' })), K.M4([(r() - 0.5) * span * 1.6, -0.3 + s * 0.2, (r() - 0.5) * span * 1.6], [r() * 3, r() * 3, r()], [s, s * 0.7, s])); }
  K.flush(scene); return M;
}
/** plankton / silt specks around a centre; call update(t, centre) */
export function specks(E, { n = 700, r = 9, seed = 9, col = '#7fe6ff' } = {}) {
  const rr = K.rnd(seed), P = E.addParticles(n, { col, col2: '#2b8fb0', additive: true, soft: 0.5 }), Q = [];
  for (let i = 0; i < n; i++) Q.push([(rr() - 0.5) * 2 * r, (rr() - 0.5) * 2 * r, (rr() - 0.5) * 2 * r, 0.008 + rr() * rr() * 0.03, rr() * 6.28]);
  return { update(t, c) { for (let i = 0; i < n; i++) { const q = Q[i], w = (v, cc) => ((v - cc + r) % (2 * r) + 2 * r) % (2 * r) - r + cc;
      P.pos[i * 3] = w(q[0] + Math.sin(t * 0.4 + q[4]) * 0.2, c.x); P.pos[i * 3 + 1] = w(q[1] + t * 0.05, c.y); P.pos[i * 3 + 2] = w(q[2], c.z);
      P.size[i] = q[3]; P.alpha[i] = 0.35 + 0.35 * Math.sin(t * 2 + q[4]); } P.commit(); } };
}
/** bubble ring burst (punch shockwave): returns update(age) */
export function bubbleRing(E, { n = 400, seed = 2 } = {}) {
  const r = K.rnd(seed), P = E.addParticles(n, { col: '#cfeefa', ring: true }), Q = []; for (let i = 0; i < n; i++) Q.push([r() * 6.283, 0.75 + r() * 0.5, (r() - 0.5) * 0.12, 0.008 + r() * 0.025]);
  return { update(age, origin, axis) {   // ring expands in the plane perpendicular to axis
    const a = new THREE.Vector3(...axis).normalize(), u = new THREE.Vector3().crossVectors(a, Math.abs(a.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)).normalize(), v = new THREE.Vector3().crossVectors(a, u);
    for (let i = 0; i < n; i++) { const q = Q[i], R = age < 0 ? 0 : (1 - Math.exp(-age * 6)) * 0.85 * q[1], f = age < 0 ? 0 : age * 2.2;
      const p = new THREE.Vector3(...origin).addScaledVector(u, Math.cos(q[0]) * R).addScaledVector(v, Math.sin(q[0]) * R).addScaledVector(a, q[2] * R + f * 0.2);
      P.pos[i * 3] = p.x; P.pos[i * 3 + 1] = p.y + (age > 0 ? age * age * 0.5 : 0); P.pos[i * 3 + 2] = p.z; P.size[i] = q[3] * (1 + age); P.alpha[i] = age < 0 ? 0 : Math.max(0, 0.9 - age * 0.9); } P.commit(); } };
}
