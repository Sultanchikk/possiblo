// Hook shot 8 (0:15-0:17): close on the hull. Anticipation 8 frames still; rivets pop one by one; the hull folds like a can; bubbles burst out.
// Crush = vertex displacement (uCrush) with faceted normals from screen derivatives -> crumpled-metal planes.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import * as Deep from '/scenes/lib/deep.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, addParticles, addHalos } = E; const r = K.rnd(88);
  Object.assign(SKY, { under: true, top: K.hex('#04121d'), deep: K.hex('#010409'), hor: K.hex('#061826'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.55, 0.75, 0.35).normalize(); G.uSunI.value = 0.85; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#03101a'); G.uFogStart.value = 4; G.uFogEnd.value = 40; G.uFogMax.value = 0.95; G.uFogH.value = 1e9; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#05070b'), far: K.hex('#0c1a24'), near: 6, farD: 60, width: 1.6 });
  GLOW.amount = 0.5; GLOW.thresh = 0.8;
  const uC = { value: 0 }, uSeed = { value: 3.1 };
  const FOLD = `uniform float uCrush;
    float h1(float n){ return fract(sin(n) * 43758.5453); }
    float crease(vec2 p){ // sum of sharp tent waves at random angles = crumpled sheet
      float s = 0.0; for (int i = 0; i < 6; i++) { float fi = float(i); float a = h1(fi * 7.3) * 6.283; vec2 d = vec2(cos(a), sin(a));
        s += (1.0 - abs(fract(dot(p, d) * (0.35 + h1(fi * 3.1) * 0.5) + h1(fi)) * 2.0 - 1.0)) * (0.6 + h1(fi * 1.7)); } return s / 4.0; }`;
  // displacement in hull-local cylindrical coords; normals from finite differences so the folds get real light/shadow planes and ink lines
  const DISP = `
    vec3 dispP(vec3 lp){ float ang = atan(lp.y, lp.x); vec2 q = vec2(ang * 1.5, lp.z);
      float band = smoothstep(-3.5, -0.5, lp.z) * (1.0 - smoothstep(1.5, 3.5, lp.z));
      float dent = uCrush * band * (0.25 + 0.9 * crease(q)) * (0.7 + 0.3 * sin(ang * 3.0 + 1.0));
      return lp - normalize(vec3(lp.xy, 0.0)) * dent * 1.1; }`;
  const hullMat = K.toon('#d9d6cc', '#56606c', { mid: '#9399a0', side: THREE.DoubleSide, decl: FOLD + DISP, uniforms: { uCrush: uC },
    displace: `{ vec3 lp = position; float r0 = length(lp.xy); float a0 = atan(lp.y, lp.x); float e = 0.01;
       vec3 p0 = dispP(lp), pa = dispP(vec3(cos(a0 + e) * r0, sin(a0 + e) * r0, lp.z)), pz = dispP(lp + vec3(0.0, 0.0, e));
       vec3 nn = normalize(cross(pa - p0, pz - p0)); if (dot(nn, vec3(lp.xy, 0.0)) < 0.0) nn = -nn;
       wp = modelMatrix * vec4(p0, 1.0); wn = normalize(mat3(modelMatrix) * nn); }`,
    surface: `if (vWPos.z > -1.4 && vWPos.z < -0.2) { lit = vec3(0.75, 0.21, 0.02); mid = vec3(0.40, 0.09, 0.01); shd = vec3(0.16, 0.035, 0.005); }
      for (int k = 0; k < 4; k++) { float zs = k == 0 ? -3.0 : (k == 1 ? -1.6 : (k == 2 ? 0.4 : 2.2)); if (abs(vWPos.z - zs) < 0.012) { lit *= 0.25; mid *= 0.25; shd *= 0.4; } }
      if (!gl_FrontFacing) { lit = vec3(0.03); mid = lit; shd = lit; }` });
  const hg = new THREE.CylinderGeometry(1.5, 1.5, 9, 220, 180, true); hg.rotateX(Math.PI / 2); const hull = new THREE.Mesh(hg, hullMat); K.tagMesh(hull); scene.add(hull);
  const rv = []; for (const z of [-3, -1.6, 0.4, 2.2]) for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283; rv.push({ p: new THREE.Vector3(Math.cos(a) * 1.53, Math.sin(a) * 1.53, z + 0.09), a, z }); }
  const R = addParticles(rv.length, { col: '#d9dde2', col2: '#596270' });
  const NB = 900, B = addParticles(NB, { col: '#b9dceb', ring: true }), bq = [];
  for (let i = 0; i < NB; i++) { const a = 0.5 + (r() - 0.5) * 1.8, z = -0.5 + (r() - 0.5) * 4; bq.push({ a, z, v: 1 + r() * 4, s: 0.02 + r() * r() * 0.16, d: r() * 0.4 }); }
  const NS = 300, S = addParticles(NS, { col: '#3f5868', soft: 0.7 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 10, (r() - 0.5) * 6, 1 + r() * 5, 0.008 + r() * 0.015]);
  const lampP = [[1.0, 0.9, 4.6]]; const halos = addHalos(lampP, { size: 0.6, minPx: 6, col: '#fff0cc', intensity: 1.0 });
  camera.fov = 40;
  // timing in frames: 0-7 total stillness; 8-15 rivets pop; 16 = fold impact; 16-30 slow-mo aftermath (10 %); then snap
  const ANT = 8, IMP = 16;
  const tl = f => f < IMP ? f : f < IMP + 15 ? IMP + (f - IMP) * 0.1 : IMP + 1.5 + (f - IMP - 15) * 1.5;   // story time (frames)
  return { frames: 60, update(f) {
    const T = tl(f), t = T / FPS; G.uTime.value = t;
    const pop = Math.max(0, T - ANT) / (IMP - ANT);                                   // fraction of rivets gone (stagger)
    uC.value = T < IMP ? Math.min(0.12, pop * 0.12) : 0.12 + 0.88 * K.ease((T - IMP) / 6);
    const sh = f >= IMP && f < IMP + 4 ? 0.06 : (f >= IMP + 15 && f < IMP + 22 ? 0.03 : 0);
    camera.position.set(4.3 - 0.25 * Math.min(1, f / 60) + Math.sin(f * 9.1) * sh, 1.6 + Math.cos(f * 7.7) * sh, 1.6); camera.lookAt(0, 0.35, -0.3);
    rv.forEach((q, i) => { const order = (i * 37 % rv.length) / rv.length; const tp = (T - ANT) - order * (IMP - ANT) * 0.95;   // each rivet pops at its own frame
      const fly = Math.max(0, tp) / FPS; const n = new THREE.Vector3(Math.cos(q.a), Math.sin(q.a), 0);
      const p = q.p.clone().addScaledVector(n, fly * (6 + (i % 5))).add(new THREE.Vector3(0, -1.5 * fly * fly, (i % 3 - 1) * fly * 2));
      const s = 1 - uC.value * 0.35; R.pos[i * 3] = p.x * (tp > 0 ? 1 : s); R.pos[i * 3 + 1] = p.y * (tp > 0 ? 1 : s); R.pos[i * 3 + 2] = p.z;
      R.vel && (R.vel[i * 3] = 0); R.size[i] = 0.045; R.alpha[i] = 1; });
    R.commit();
    for (let i = 0; i < NB; i++) { const q = bq[i], tt = (T - IMP) / FPS - q.d * 0.3; const on = tt > 0; const rr = 1.5 + tt * q.v;
      B.pos[i * 3] = Math.cos(q.a) * rr; B.pos[i * 3 + 1] = Math.sin(q.a) * rr + Math.max(0, tt) * tt * 2; B.pos[i * 3 + 2] = q.z + Math.sin(i) * tt;
      B.size[i] = on ? q.s * Math.min(1, tt * 8 + 0.2) : 0; B.alpha[i] = 0.9; }
    B.commit();
    for (let i = 0; i < NS; i++) { const q = sp[i]; S.pos[i * 3] = q[0] + (f < ANT ? 0 : Math.sin(t + i) * 0.05); S.pos[i * 3 + 1] = q[1]; S.pos[i * 3 + 2] = q[2]; S.size[i] = q[3]; S.alpha[i] = 0.5; }
    S.commit();
  } };
}
