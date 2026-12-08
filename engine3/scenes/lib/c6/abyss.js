// c6 underwater set: the cave-mouth ledge at the trench bottom (with an animated crack), the trench wall above it,
// silt and bioluminescent specks, and the water tone ramp black -> deep blue -> grey-green (depth(u) with u 0..2).
import * as K from '/core/kit.js'; const { THREE } = K;
const NOISE = `
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }`;
// three water tones: abyss, deep blue, grey-green near the stormy surface
export const TONES = [
  { top: '#0a1622', deep: '#010306', fog: '#02060b', hor: '#0e2c40', end: 22 },
  { top: '#1d5d86', deep: '#04172a', fog: '#06213a', hor: '#2f7fa8', end: 30 },
  { top: '#7d9a96', deep: '#24393d', fog: '#3a5254', hor: '#a9c1b8', end: 26 },
];
const mixC = (a, b, t) => K.hex(a).lerp(K.hex(b), t);
/** set water tone, u in 0..2 */
export function tone(E, u) {
  const { SKY, G } = E; const i = Math.min(1, Math.floor(u)), t = Math.min(1, u - i), A = TONES[i], B = TONES[i + 1];
  SKY.under = true; SKY.top = mixC(A.top, B.top, t); SKY.deep = mixC(A.deep, B.deep, t); SKY.hor = mixC(A.hor, B.hor, t);
  G.uFogCol.value = mixC(A.fog, B.fog, t); G.uFogStart.value = 0; G.uFogEnd.value = K.lerp(A.end, B.end, t); G.uFogMax.value = 1; G.uFogH.value = 1e9;
}
export function setup(E) {
  const { G, INK, RAIN, GLOW } = E; RAIN.on = false;
  G.uSunL.value.set(0.35, 0.8, 0.5).normalize(); G.uSunI.value = 0.8; G.uAmb.value = 0.0; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#000204'), far: K.hex('#0a1a24'), near: 12, farD: 60, width: 1.3 });
  Object.assign(GLOW, { thresh: 0.55, amount: 0.5, radius: 1.2, tint: K.hex('#9fe0ff') });
  tone(E, 0);
}
export function mats() {
  return {
    ledge: K.toon('#46515b', '#11161c', { mid: '#2b343d', edge: 0.4, decl: NOISE + `uniform vec3 uC0; uniform vec2 uCD; uniform float uCP, uCL;`,
      uniforms: { uC0: { value: new THREE.Vector3() }, uCD: { value: new THREE.Vector2(0, 1) }, uCP: { value: 0 }, uCL: { value: 1.5 } },
      displace: `if (wn.y > 0.6) wp.y += fb(wp.xz * 2.0) * 0.05 - 0.025; else wp.xyz += wn * (fb(wp.xy * 1.5 + wp.zy) * 0.25 - 0.12);`,
      surface: `float st = fb(vWPos.xz * 1.3 + vWPos.y * 0.6); lit *= 0.8 + 0.35 * st; mid *= 0.8 + 0.35 * st; shd *= 0.85 + 0.3 * st;
        float pits = step(0.7, fb(vWPos.xz * 9.0)); lit *= 1.0 - pits * 0.35; mid *= 1.0 - pits * 0.35; float sm = smoothstep(0.35, 0.65, fb(vWPos.xz * 0.8)); lit = mix(lit, lit * vec3(0.75, 0.8, 0.78), sm); mid = mix(mid, mid * 0.8, sm);
        { vec2 d = vWPos.xz - uC0.xz; vec2 dn = normalize(uCD); float s = dot(d, dn); float pp = dot(d, vec2(-dn.y, dn.x));
          for (int b = 0; b < 3; b++) { float fb_ = float(b); float ang = (fb_ - 1.0) * 0.55; vec2 dd = vec2(dn.x * cos(ang) - dn.y * sin(ang), dn.x * sin(ang) + dn.y * cos(ang));
            float sb = dot(d, dd), pb = dot(d, vec2(-dd.y, dd.x)); float len = uCL * (b == 1 ? 1.0 : 0.55) * uCP; float jag = (vn(vec2(sb * 7.0, fb_ * 9.0)) - 0.5) * 0.12 + (vn(vec2(sb * 25.0, fb_)) - 0.5) * 0.03;
            float w = 0.022 * (1.0 - sb / max(uCL, 0.01)) + 0.006; if (sb > 0.0 && sb < len && abs(pb - jag) < w) { lit = vec3(0.02); mid = vec3(0.02); shd = vec3(0.01); } } }`,
    }),
    wall: K.toon('#3e4852', '#0f141a', { mid: '#27303a', decl: NOISE,
      surface: `float st = fb(vec2(vWPos.y * 0.5, vWPos.x * 0.05 + vWPos.z * 0.05)); lit *= 0.75 + 0.4 * st; mid *= 0.75 + 0.4 * st;`,
      displace: `wp.xyz += wn * (fb(wp.xy * 0.15 + wp.zy * 0.15) * 4.0 + fb(wp.xy * 0.9 + wp.z * 0.6) * 0.6 - 2.0);` }),
    caveGlow: K.flat('#7a5a34', { ink: false }),
  };
}
/** ledge: a slab sticking out of the trench wall at the cave mouth. Kirito stands at (0, 0, 0) on its top; the cave opens behind (-z).
 *  returns {crack(origin [x,z], dir [x,z], len, prog)} */
export function ledge(scene, M) {
  const top = rock(2.8, 1.4, 2.3, 7, 0.0); top.translate(0, 0, 0.5); const m = K.tagMesh(new THREE.Mesh(top, M.ledge)); scene.add(m);
  // wall above and below, cave mouth as a dark arch with warm lamp glow deep inside
  const w = new THREE.PlaneGeometry(80, 400, 120, 400); const wall = K.tagMesh(new THREE.Mesh(w, M.wall)); wall.position.set(0, 190, -1.6); scene.add(wall);
  const arch = new THREE.CircleGeometry(2.0, 32); const a = K.tagMesh(new THREE.Mesh(arch, K.flat('#030507'))); a.position.set(0.3, 1.5, -1.55); a.scale.set(1, 1.2, 1); scene.add(a);
  const g = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), M.caveGlow)); g.position.set(0.6, 0.9, -1.54); g.scale.set(1.2, 0.7, 1); scene.add(g);
  const drop = rock(3.2, 30, 2.2, 9, null); drop.translate(0, -30.8, -0.9); const d = K.tagMesh(new THREE.Mesh(drop, M.wall)); scene.add(d);
  const U = M.ledge.uniforms;
  return { mesh: m, glow: g, crack(o, dir, len, prog) { U.uC0.value.set(o[0], 0, o[1]); U.uCD.value.set(dir[0], dir[1]); U.uCL.value = len; U.uCP.value = prog; } };
}
/** irregular rock: ellipsoid (rx, ry, rz) with value noise, top flattened at y = flat (null: no flattening) */
export function rock(rx, ry, rz, seed = 1, flat = 0) {
  const g = new THREE.SphereGeometry(1, 72, 48), p = g.attributes.position, r = K.rnd(seed); const ph = Array.from({ length: 9 }, () => r() * 6.28);
  const n = (x, y, z) => Math.sin(x * 2.1 + ph[0]) * Math.sin(y * 1.7 + ph[1]) * Math.sin(z * 2.3 + ph[2]) * 0.5 + Math.sin(x * 5.3 + ph[3]) * Math.sin(z * 4.7 + ph[4]) * 0.2 + Math.sin(y * 6.1 + ph[5] + x * 3) * 0.12 + Math.sin(x * 13 + z * 11 + ph[6]) * 0.05;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + 0.35 * n(x, y, z); x *= rx * k; y *= ry * k; z *= rz * k;
    if (flat !== null && y > flat) y = flat + (y - flat) * 0.02; p.setXYZ(i, x, y, z); }
  g.computeVertexNormals(); return g;
}
/** silt + bio specks around a centre; call update(t, centre, drift) */
export function motes(E, n = 600, R = 6, seed = 61) {
  const r = K.rnd(seed); const S = E.addParticles(n, { col: '#7f97a6', soft: 0.7 }), B = E.addParticles(Math.floor(n / 6), { col: '#7fe6ff', soft: 0.3, additive: true });
  const s = Array.from({ length: n }, () => [(r() - 0.5) * 2 * R, (r() - 0.5) * 2 * R, (r() - 0.5) * 2 * R, 0.004 + r() * r() * 0.014, r()]);
  return { S, B, update(t, c, vel = [0, 0, 0], hang = 1) {
    for (let i = 0; i < n; i++) { const q = s[i]; const wrap = v => ((v % (2 * R)) + 3 * R) % (2 * R) - R;
      const x = wrap(q[0] + Math.sin(t * 0.3 + q[4] * 6) * 0.2 * hang - vel[0] * t), y = wrap(q[1] + 0.05 * t * hang - vel[1] * t), z = wrap(q[2] - vel[2] * t);
      const P = i < s.length - Math.floor(n / 6) ? S : B, j = P === S ? i : i - (s.length - Math.floor(n / 6));
      P.pos[j * 3] = c[0] + x; P.pos[j * 3 + 1] = c[1] + y; P.pos[j * 3 + 2] = c[2] + z; P.size[j] = P === S ? q[3] : q[3] * 0.7; P.alpha[j] = P === S ? 0.45 : 0.9 * (0.5 + 0.5 * Math.sin(t * 2 + q[4] * 20));
      if (P.vel) { P.vel[j * 3] = -vel[0]; P.vel[j * 3 + 1] = -vel[1]; P.vel[j * 3 + 2] = -vel[2]; } }
    S.commit(); B.commit(); } };
}
