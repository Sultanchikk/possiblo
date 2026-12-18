// Hook shot 9 (0:17-0:18.5): floor level, knee height, looking along the silt. Total stillness in a single light shaft.
// Bare feet press into the silt; toes dig in; cracks run out from them.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles, addBeams } = E; const r = K.rnd(9);
  Object.assign(SKY, { under: true, top: K.hex('#03090f'), deep: K.hex('#010306'), hor: K.hex('#040b12'), glowA: 0, cover: 0 }); RAIN.on = false;
  G.uSunL.value.set(0.25, 0.95, 0.2).normalize(); G.uSunI.value = 0.12; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#02070c'); G.uFogStart.value = 1.5; G.uFogEnd.value = 9; G.uFogMax.value = 1; G.uFogH.value = 1e9;
  G.uPL.value[0].set(0.1, 0.9, 0.2); G.uPLc.value[0].set(K.hex('#bfe3ff')); G.uPLr.value[0] = 1.45; G.uNPL.value = 1;                 // the single shaft
  Object.assign(INK, { col: K.hex('#020203'), far: K.hex('#05080c'), near: 3, farD: 20, width: 2.0 });
  GLOW.amount = 0.5; GLOW.thresh = 0.7; GLOW.tint = K.hex('#cfe8ff');
  const k = kirito(scene); k.set(Object.assign({}, POSES.crouch, { hipL: [-1.6, 0, -0.2], hipR: [-1.6, 0, 0.2], knL: [2.15, 0, 0], knR: [2.15, 0, 0], anL: [-0.55, 0, 0], anR: [-0.55, 0, 0] })); k.curl('L', 0.9); k.curl('R', 0.9); k.ground(0);
  const feet = ['anL', 'anR'].map(n => { const p = new THREE.Vector3(); k.J[n].getWorldPosition(p); return p; });
  const toes = ['toeL', 'toeR'].map(n => { const p = new THREE.Vector3(); k.J[n].getWorldPosition(p); return p; });
  const base = { toeL: POSES.crouch.toeL.slice(), toeR: POSES.crouch.toeR.slice() }, y0 = k.root.position.y;
  // silt floor: fine ripples + dents under the feet + cracks that grow outward (uCrack)
  const uPress = { value: 0 }, uCrack = { value: 0 }, uF = { value: [...feet, ...toes].map(p => new THREE.Vector3(p.x, 0, p.z)) };
  const silt = K.toon('#6f6c60', '#26251f', { mid: '#47463d', uniforms: { uPress, uCrack, uF }, decl: `uniform float uPress, uCrack; uniform vec3 uF[4];
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,
    displace: `{ float dn = 0.0; for (int i = 0; i < 4; i++) { float d = length(wp.xz - uF[i].xz); dn += (i < 2 ? 0.035 : 0.02) * uPress * (smoothstep(i < 2 ? 0.16 : 0.12, 0.0, d) - 0.35 * smoothstep(0.28, 0.14, d) * smoothstep(0.08, 0.2, d)); }
      wp.y += vn(wp.xz * 9.0) * 0.006 + vn(wp.xz * 2.0) * 0.012 - dn; }`,
    surface: `{ float n = vn(vWPos.xz * 30.0) * 0.6 + vn(vWPos.xz * 140.0) * 0.4; lit *= 0.86 + 0.24 * n; mid *= 0.86 + 0.24 * n; shd *= 0.9 + 0.2 * n;
      for (int i = 0; i < 4; i++) { vec2 d = vWPos.xz - uF[i].xz; float r = length(d), a = atan(d.y, d.x);
        for (int c = 0; c < 6; c++) { float ai = float(c) * 1.047 + float(i) * 0.7 + (vn(vec2(r * 22.0, float(c) * 3.0 + float(i))) - 0.5) * 0.35;
          float da = abs(mod(a - ai + 3.14159, 6.28318) - 3.14159) * r; float len = uCrack * (0.35 + 0.65 * h21(vec2(float(c), float(i))));
          if (r > 0.09 && r < len && da < min(0.0035 * (1.0 - r / max(len, 0.01)), 0.0025)) { lit *= 0.15; mid *= 0.15; shd *= 0.3; } } } }` });
  const fg = new THREE.PlaneGeometry(14, 14, 420, 420); fg.rotateX(-Math.PI / 2); const floor = new THREE.Mesh(fg, silt); K.tagMesh(floor); scene.add(floor);
  addBeams([{ from: [0.3, 9, 0.5], to: [0.1, 0, 0.2], r0: 0.4, r1: 1.4 }], { col: '#9fd2ee', intensity: 0.16 });
  // drifting silt motes in the shaft (barely moving: stillness) + puffs of silt squeezed out from under the toes
  const NM = 500, Mo = addParticles(NM, { col: '#8fb3c6', soft: 0.6 }), mo = []; for (let i = 0; i < NM; i++) mo.push([(r() - 0.5) * 3, r() * 1.5, (r() - 0.5) * 3, 0.002 + r() * 0.004, r() * 6]);
  const NP = 220, Pf = addParticles(NP, { col: '#8a8776', soft: 0.7 }), pf = []; for (let i = 0; i < NP; i++) { const t = toes[i % 2], a = r() * 6.283; pf.push([t.x, t.z, Math.cos(a), Math.sin(a), 0.1 + r() * 0.35, 0.006 + r() * 0.012]); }
  camera.fov = 42; const C0 = new THREE.Vector3(0.36, 0.06, 0.62), LK = new THREE.Vector3(0.06, 0.075, 0.16);
  const STILL = 12;
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = t; const p = K.ease((f - STILL) / 16);
    uPress.value = p; uCrack.value = K.ease((f - STILL - 4) / 18) * 0.75;
    k.root.position.y = y0 - 0.018 * p;
    k.set({ toeL: [base.toeL[0] + 0.45 * p, 0, 0], toeR: [base.toeR[0] + 0.45 * p, 0, 0] });
    camera.position.copy(C0).lerp(LK, 0.06 * K.ease(f / 44)); camera.lookAt(LK);                 // slow push (reference default)
    for (let i = 0; i < NM; i++) { const q = mo[i]; Mo.pos[i * 3] = q[0] + Math.sin(t * 0.3 + q[4]) * 0.01; Mo.pos[i * 3 + 1] = q[1]; Mo.pos[i * 3 + 2] = q[2]; Mo.size[i] = q[3]; Mo.alpha[i] = 0.6; }
    Mo.commit();
    for (let i = 0; i < NP; i++) { const q = pf[i], tt = Math.max(0, (f - STILL - 2) / FPS); const d = q[4] * (1 - Math.exp(-tt * 3));
      Pf.pos[i * 3] = q[0] + q[2] * d; Pf.pos[i * 3 + 1] = 0.01 + d * 0.15 * Math.exp(-tt); Pf.pos[i * 3 + 2] = q[1] + q[3] * d; Pf.size[i] = tt > 0 ? q[5] : 0; Pf.alpha[i] = 0.7 * Math.exp(-tt * 1.2); }
    Pf.commit();
  } };
}
