// Hook shot 11: wide, low. Impact frames + white flash (post). He is gone: a white streak up, a ring of silt racing out, the floor caved in.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const IMPACT = 3;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles, addBeams } = E; const r = K.rnd(11);
  Object.assign(SKY, { under: true, top: K.hex('#03090f'), deep: K.hex('#010306'), hor: K.hex('#040b12'), glowA: 0, cover: 0 }); RAIN.on = false;
  G.uSunL.value.set(0.25, 0.95, 0.2).normalize(); G.uSunI.value = 0.12; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#02070c'); G.uFogStart.value = 2; G.uFogEnd.value = 16; G.uFogMax.value = 1; G.uFogH.value = 1e9;
  G.uPL.value[0].set(0.1, 1.2, 0.2); G.uPLc.value[0].set(K.hex('#bfe3ff')); G.uPLr.value[0] = 2.2; G.uNPL.value = 1;
  Object.assign(INK, { col: K.hex('#020203'), far: K.hex('#05080c'), near: 3, farD: 20, width: 2.0 }); GLOW.amount = 0.9; GLOW.thresh = 0.6; GLOW.tint = K.hex('#dff2ff');
  const k = kirito(scene); k.set(Object.assign({}, POSES.crouch, { hipL: [-1.6, 0, -0.2], hipR: [-1.6, 0, 0.2], knL: [2.15, 0, 0], knR: [2.15, 0, 0], anL: [-0.55, 0, 0], anR: [-0.55, 0, 0] })); k.curl('L', 1); k.curl('R', 1); k.ground(0);
  const uCr = { value: 0 };
  const silt = K.toon('#6f6c60', '#26251f', { mid: '#47463d', uniforms: { uCr }, decl: `uniform float uCr;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,
    displace: `{ float d = length(wp.xz - vec2(0.05, 0.1)); float R = 1.1 * uCr; wp.y += vn(wp.xz * 9.0) * 0.006 + vn(wp.xz * 2.0) * 0.012;
      wp.y -= 0.45 * uCr * smoothstep(R, 0.0, d) * (0.8 + 0.4 * vn(wp.xz * 6.0)); wp.y += 0.08 * uCr * smoothstep(R * 0.7, R, d) * smoothstep(R * 1.5, R, d); }`,
    surface: `{ float n = vn(vWPos.xz * 30.0) * 0.6 + vn(vWPos.xz * 140.0) * 0.4; lit *= 0.86 + 0.24 * n; mid *= 0.86 + 0.24 * n;
      float d = length(vWPos.xz - vec2(0.05, 0.1)); if (uCr > 0.0 && d < 1.1 * uCr) { float a = atan(vWPos.z - 0.1, vWPos.x - 0.05); float c = abs(sin(a * 7.0 + vn(vec2(d * 6.0, 1.0)) * 3.0));
        if (c < 0.06 && d > 0.25) { lit *= 0.15; mid *= 0.15; shd *= 0.3; } lit *= 0.7; mid *= 0.7; } }` });
  const fg = new THREE.PlaneGeometry(16, 16, 480, 480); fg.rotateX(-Math.PI / 2); const floor = new THREE.Mesh(fg, silt); K.tagMesh(floor); scene.add(floor);
  const beams = addBeams([{ from: [0.3, 9, 0.5], to: [0.1, 0, 0.2], r0: 0.4, r1: 1.4 }], { col: '#9fd2ee', intensity: 0.16 });
  const streak = addBeams([{ from: [0.05, 30, 0.1], to: [0.05, 0.2, 0.1], r0: 0.3, r1: 0.5 }], { col: '#e8f6ff', intensity: 0 });
  const core = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 30, 12, 1, true), K.flat('#ffffff', { ink: false }))); core.position.set(0.05, 15, 0.1); scene.add(core);
  // silt ring: particles on a ring racing outward + a dome of debris
  const NR = 3000, Rg = addParticles(NR, { col: '#9c9886', soft: 0.75 }), rg = []; for (let i = 0; i < NR; i++) { const a = r() * 6.283; rg.push([Math.cos(a), Math.sin(a), 0.85 + r() * 0.3, r(), 0.012 + r() * 0.025]); }
  const ND = 260, Db = addParticles(ND, { col: '#5e5a4c', stretch: 1 }), db = []; for (let i = 0; i < ND; i++) { const a = r() * 6.283, v = 1 + r() * 4; db.push([Math.cos(a) * v * 0.4, 2 + r() * 6, Math.sin(a) * v * 0.4, 0.008 + r() * 0.012]); }
  camera.fov = 40; const C0 = new THREE.Vector3(2.2, 0.55, 3.4), LK = new THREE.Vector3(0.0, 0.7, 0.1);
  return { frames: 30, update(f) {
    const t = f / FPS, a = f - IMPACT, ta = Math.max(0, a) / FPS; G.uTime.value = t;
    k.root.visible = a < 0; GLOW.amount = a < 0 ? 0 : 1.0; core.visible = a >= 0 && a < 14; core.scale.set(Math.exp(-Math.max(0, a) / 5), 1, Math.exp(-Math.max(0, a) / 5)); core.position.y = 15 + Math.max(0, a) * 0.6; uCr.value = a < 0 ? 0 : 1 - Math.exp(-ta * 9);
    (streak.mat.uniforms.uI.value = a < 0 ? 0 : 2.2 * Math.exp(-ta * 2.2));
    beams.grp.visible = true;
    for (let i = 0; i < NR; i++) { const q = rg[i], R = a < 0 ? 0 : (0.3 + 2.6 * q[2]) * (1 - Math.exp(-ta * 3.2)); Rg.pos[i * 3] = 0.05 + q[0] * R; Rg.pos[i * 3 + 1] = 0.03 + q[3] * q[3] * 0.22 * (1 - Math.exp(-ta * 4)) * (1 + ta);
      Rg.pos[i * 3 + 2] = 0.1 + q[1] * R; Rg.size[i] = a < 0 ? 0 : q[4] * (1 + ta * 1.5); Rg.alpha[i] = 0.85 * Math.exp(-ta * 0.7); }
    Rg.commit();
    for (let i = 0; i < ND; i++) { const q = db[i]; Db.pos[i * 3] = 0.05 + q[0] * ta; Db.pos[i * 3 + 1] = Math.max(0, q[1] * ta - 3 * ta * ta); Db.pos[i * 3 + 2] = 0.1 + q[2] * ta;
      Db.size[i] = a < 0 ? 0 : q[3]; Db.alpha[i] = 1; Db.vel[i * 3] = q[0]; Db.vel[i * 3 + 1] = q[1] - 6 * ta; Db.vel[i * 3 + 2] = q[2]; }
    Db.commit();
    const sh = a >= 0 && a < 12 ? 0.05 * Math.exp(-a / 4) : 0; camera.position.copy(C0).add(new THREE.Vector3(Math.sin(f * 7.1) * sh, Math.cos(f * 9.3) * sh, 0)); camera.lookAt(LK);
  } };
}
