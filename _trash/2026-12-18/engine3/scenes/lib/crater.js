// Crater in the Helix deck (needs world(E, {rig: {hole: [CX, CZ, HR]}})): bent deck plate bowl, plates torn up around the rim,
// the wrecked helicopter in the pit, fire + smoke blown sideways by the wind (+x). u = 0..1 impact progress (0 = flat deck).
import * as K from '/core/kit.js'; import { heli } from '/scenes/lib/heli.js'; const { THREE } = K;
export const CRATER = { x: -12, z: 10, hr: 8 };
export const FLAMES_BACK = [[0, -1.5, 5.5, 9.5], [-2.6, -1.0, 4.0, 6.5], [2.4, -1.2, 4.2, 7.5], [-1.0, -2.6, 3.4, 5.5], [1.6, -3.0, 3.0, 4.8], [3.8, -1.8, 2.6, 4.0], [-3.8, -1.6, 2.4, 3.6]];   // all behind a hero standing at +z
export function crater(E, M, DY, opts = {}) {
  const { scene, addParticles, addHalos } = E; const { x: CX, z: CZ, hr: HR } = CRATER; const r = K.rnd(26); const uU = { value: opts.u ?? 1 };
  // bowl: a plate that sits flush with the deck when u=0 and sags into a crater with a raised, buckled lip when u=1
  const bowl = K.toon('#4f5b5f', '#1e2428', { mid: '#353f44', edge: 0.42, uniforms: { uU, uC: { value: new THREE.Vector2(CX, CZ) } }, decl: `uniform float uU; uniform vec2 uC;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
      float crat(vec2 q){ vec2 d = q - uC; float rr = length(d), a = atan(d.y, d.x); float R = 6.2 + vn(vec2(a * 2.0, 1.0)) * 1.2;
        float pit = -1.45 * smoothstep(R, 0.0, rr) * (0.85 + 0.3 * vn(q * 0.8)); float lip = 0.7 * smoothstep(R * 0.65, R * 0.95, rr) * smoothstep(R * 1.25, R * 0.95, rr) * (0.6 + 0.8 * vn(vec2(a * 5.0, 2.0)));
        float edge = smoothstep(${(HR - 0.6).toFixed(2)}, ${(HR - 2.0).toFixed(2)}, max(abs(d.x), abs(d.y))); return (pit + lip) * edge * uU; }`,
    displace: `{ float h = crat(wp.xz); wp.y += h; float e = 0.05; float hx = crat(wp.xz + vec2(e, 0.0)) - h, hz = crat(wp.xz + vec2(0.0, e)) - h; wn = normalize(vec3(-hx / e, 1.0, -hz / e)); }`,
    surface: `{ vec2 d = vWPos.xz - uC; float rr = length(d), a = atan(d.y, d.x); float seam = min(abs(fract(vWPos.x / 3.0) - 0.5), abs(fract(vWPos.z / 3.0) - 0.5));
      if (seam < 0.012) { lit *= 0.55; mid *= 0.55; shd *= 0.7; }
      float crack = abs(sin(a * 9.0 + vn(vec2(rr * 1.5, 3.0)) * 2.5)); if (uU > 0.2 && crack < 0.05 && rr < 7.0 && rr > 1.0) { lit = vec3(0.05); mid = lit; shd = lit; }
      float soot = smoothstep(7.5, 1.5, rr) * uU; lit = mix(lit, vec3(0.08, 0.08, 0.09), soot * 0.75); mid = mix(mid, vec3(0.06), soot * 0.75); shd = mix(shd, vec3(0.03), soot * 0.6); }` });
  const g = new THREE.PlaneGeometry(2 * HR, 2 * HR, 160, 160); g.rotateX(-Math.PI / 2); g.translate(CX, DY + 0.5, CZ);
  const bm = K.tagMesh(new THREE.Mesh(g, bowl)); scene.add(bm);
  { const deck = scene.children.find(o => o.isMesh && o.material === M.deck); if (deck) bm.onBeforeRender = (rr, s, c, gg, m) => { m.uniforms.uId.value = deck.userData.id; m.uniformsNeedUpdate = true; }; }   // same ink id as the deck: no seam line
  // torn plates: thin slabs levered up around the rim
  const plates = new THREE.Group(); scene.add(plates); const pm = K.toon('#59656a', '#1e2428', { mid: '#3c464b' });
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + r() * 0.4, rr = 5.6 + r() * 1.6; const p = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(2.2 + r() * 1.6, 0.12, 1.4 + r()), pm));
    p.position.set(CX + Math.cos(a) * rr, DY + 0.6 + r() * 0.4, CZ + Math.sin(a) * rr); p.rotation.set(0, -a, 0); p.rotateZ(0.5 + r() * 0.7); p.userData.base = { y: p.position.y, q: p.quaternion.clone() }; plates.add(p); }
  // wreck
  const H = heli(scene); H.root.position.set(CX + 0.5, DY + 3.0, CZ - 0.3); H.root.rotation.set(Math.PI * 0.92, opts.wreckYaw ?? Math.PI / 2, 0.25); H.bend(0, 1.0, 1.4); H.bend(1, 1.0, 0.8);
  H.rotor.rotation.y = 0.4; { const soot = K.toon('#6a6f78', '#24272e', { mid: '#464a53' }); H.root.traverse(o => { if (o.isMesh && o.material.uniforms && o.material.uniforms.uLit && o.material.uniforms.uLit.value.r > 0.4 && !o.material.uniforms.uEmit.value) o.material = soot; }); } H.rotor.children.forEach((b, i) => { if (i > 0) b.rotation.z = (r() - 0.5) * 0.8; });
  // fire: additive glowing tongues licking up from the wreck + embers; smoke: dark soft puffs rolling sideways
  // fire: stylised flame billboards (noise-cut teardrops in yellow / orange / red bands, inked by the engine), upright, facing the camera
  const flames = []; const FL = opts.flames || [[0, 0.5, 5.5, 9.5], [-2.6, 1.6, 4.0, 6.5], [2.4, 1.2, 4.2, 7.5], [-1.0, -1.2, 3.4, 5.5], [1.6, 2.6, 3.0, 4.8], [3.8, 0.2, 2.6, 4.0], [-3.8, 0.4, 2.4, 3.6]];
  FL.forEach(([dx, dz, w, h], i) => { const uT = { value: 0 }, uF = { value: 1 };
    const m = K.toon('#ffd34d', '#ff5a1a', { emit: 1, emitCol: '#ffd34d', fog: false, uniforms: { uT, uF, uSeed: { value: i * 1.7 } }, side: THREE.DoubleSide, decl: `uniform float uT, uF, uSeed;
        float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,
      post: `{ float y = vUv.y / max(uF, 0.05), x = (vUv.x - 0.5) * 2.0; x += sin(y * 7.0 - uT * 11.0 + uSeed) * 0.16 * y + sin(y * 13.0 - uT * 17.0 + uSeed * 2.0) * 0.06 * y;
        float w = pow(max(1.0 - y, 0.0), 0.75) * smoothstep(0.0, 0.12, y) * 0.95; float n = vn(vec2(x * 2.5 + uSeed, y * 3.5 - uT * 5.0));
        float e = abs(x) / max(w * (0.65 + 0.7 * n), 1e-3); if (e > 1.0 || y > 1.0) discard;
        float tip = smoothstep(0.55, 1.0, y + n * 0.25);
        col = e < 0.45 && y < 0.6 ? vec3(1.0, 0.95, 0.75) : e < 0.75 && tip < 0.6 ? vec3(1.0, 0.78, 0.25) : vec3(1.0, 0.42, 0.1); }` });
    const pl = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), m)); pl.position.set(CX + dx, DY + 0.3, CZ + dz + 1.5); scene.add(pl); flames.push({ pl, uT, uF, ph: i * 0.37 }); });
  const NE = 300, EM = addParticles(NE, { col: '#ffd28a' }), em = []; for (let i = 0; i < NE; i++) em.push([(r() - 0.5) * 6, (r() - 0.5) * 4, r(), r() * 6, 0.03 + r() * 0.05]);
  const NS = 500, SM = addParticles(NS, { col: '#2a2a30', col2: '#4a4a52', soft: 0.9 }), sm = []; for (let i = 0; i < NS; i++) sm.push([(r() - 0.5) * 5, (r() - 0.5) * 3, r(), 1.4 + r() * 2.6, r() * 6]);
  const halo = addHalos([[CX, DY + 2.5, CZ]], { size: 9, minPx: 30, col: '#ff9a40', intensity: 0.6 });
  return { bowl: bm, plates, wreck: H, halo, uU,
    /** fire level 0..1, t seconds, wind (m/s, +x) */
    update(t, fire = 1, wind = 6, cam = null) {
      for (const fl of flames) { fl.uT.value = t + fl.ph; fl.uF.value = fire * (0.85 + 0.15 * Math.sin(t * 9 + fl.ph * 5)); fl.pl.visible = fire > 0.05;
        if (cam) { fl.pl.rotation.set(0, Math.atan2(cam.position.x - fl.pl.position.x, cam.position.z - fl.pl.position.z), -wind * 0.025); } }
      for (let i = 0; i < NE; i++) { const q = em[i], a = (t * 0.5 + q[2]) % 1; EM.pos[i * 3] = CX + q[0] + a * wind * 1.2; EM.pos[i * 3 + 1] = DY + 1 + a * 9 + Math.sin(t * 3 + q[3]) * 0.4; EM.pos[i * 3 + 2] = CZ + q[1] + Math.sin(t * 2 + q[3]) * 0.6;
        EM.size[i] = fire * q[4]; EM.alpha[i] = fire * (1 - a); }
      EM.commit();
      for (let i = 0; i < NS; i++) { const q = sm[i], a = (t * 0.22 + q[2]) % 1; SM.pos[i * 3] = CX + q[0] + a * wind * 4.5; SM.pos[i * 3 + 1] = DY + 3 + a * 10 + q[3] * 0.3; SM.pos[i * 3 + 2] = CZ + q[1] + a * 2;
        SM.size[i] = fire * q[3] * (1 + a * 2.5); SM.alpha[i] = fire * 0.55 * Math.sin(Math.min(1, a * 1.3) * Math.PI); }
      SM.commit(); halo.visible = fire > 0.05;
    } };
}
