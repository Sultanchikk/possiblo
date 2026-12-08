// Hook shots 19+20 (one wide from the deck): 0-44 the sea beside the platform swells into a dome, 10 % slow-mo, rain hangs.
// 45: the dome bursts (impact frames + flash in post), snap to 150 %: a water column with Kirito inside, a ring of rain blown outward.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const BURST = 45;
export async function build(E) {
  const { scene, camera, G, addParticles, addFluid, FLUID, RAIN } = E; const W = world(E); const DY = W.R.deckY, D = W.R.D; const r = K.rnd(19), gs = () => (r() + r() + r() - 1.5) / 1.5;
  const CX = -8, CZ = D / 2 + 70, R0 = 26;
  // dome: a plane pushed up into a gaussian bump that rises out of the ocean, with streaming foam lines down its face
  const uH = { value: 0 };
  const dm = K.toon('#2b3b57', '#0d1525', { mid: '#1a2740', edge: 0.4, uniforms: { uH, uC: { value: new THREE.Vector2(CX, CZ) }, uR: { value: R0 } }, decl: 'uniform float uH, uR; uniform vec2 uC;',
    displace: `{ vec2 d = wp.xz - uC; float b = exp(-dot(d, d) / (uR * uR)); wp.y = -3.0 + (uH + 3.0) * b;
      vec2 g = -2.0 * d / (uR * uR) * b * (uH + 3.0); wn = normalize(vec3(-g.x, 1.0, -g.y)); }`,
    surface: `{ vec2 d = vWPos.xz - uC; float a = atan(d.y, d.x), rr = length(d); float s = sin(a * 19.0 + sin(rr * 0.5 + a * 3.0) * 2.5) * sin(a * 7.0 + rr * 0.2); if (s > 0.8 && vWPos.y > 0.4 && vWPos.y < uH * 0.9) { lit = mix(lit, vec3(0.5, 0.58, 0.72), 0.7); mid = mix(mid, vec3(0.36, 0.42, 0.55), 0.7); }
       }` });
  const g = new THREE.CircleGeometry(R0 * 2.6, 160, 0, Math.PI * 2); g.rotateX(-Math.PI / 2); g.translate(CX, 0, CZ);
  { const p = g.attributes.position; const n = new THREE.PlaneGeometry(R0 * 5.2, R0 * 5.2, 200, 200); n.rotateX(-Math.PI / 2); n.translate(CX, 0, CZ); g.copy(n); }
  const dome = K.tagMesh(new THREE.Mesh(g, dm)); scene.add(dome);
  // fluid column: jets from the dome top, mostly upward, some peeling outward
  const NJ = 160, PJ = 30, NF = NJ * PJ, FL = addFluid(NF), FD = [];
  for (let j = 0; j < NJ; j++) { const th = r() * 6.283, rad = Math.pow(r(), 0.7) * 9, up = 40 + r() * 45, out = (rad / 9) * (4 + r() * 14), d0 = r() * 0.12, w = 1.3 + r() * 1.2;
    for (let k = 0; k < PJ; k++) { const u = k / (PJ - 1), sp = 1 - u * 0.6; FD.push({ p: [CX + Math.cos(th) * rad, 14, CZ + Math.sin(th) * rad], v: [Math.cos(th) * out * sp, up * sp, Math.sin(th) * out * sp], s: w * (0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, u * 1.4 + 0.15))), d: d0 + u * 0.3, j: r() - 0.5, tip: u }); } }
  Object.assign(FLUID, { col: K.hex('#c9d6e6'), shd: K.hex('#4f6684'), deep: K.hex('#2f4566'), rim: K.hex('#e4eefa'), warm: K.hex('#ffe0b0'), absorb: 5.0, blur: 8, tblur: 18, thresh: 0.22 });
  // rain ring blown outward (streaks) + mist
  const NR = 2500, RR = addParticles(NR, { col: '#b9c8de', stretch: 1 }), rr = []; for (let i = 0; i < NR; i++) { const a = r() * 6.283; rr.push([a, 8 + r() * 30, r() * 40, 0.06 + r() * 0.06]); }
  const NM = 600, MI = addParticles(NM, { col: '#cfdbe8', soft: 0.85 }), mi = []; for (let i = 0; i < NM; i++) { const a = r() * 6.283; mi.push([Math.cos(a), Math.sin(a), 10 + r() * 15, r() * 20, 1.5 + r() * 3]); }
  const k = kirito(scene); k.set(Object.assign({}, POSES.stand, { shL: [0, 0, 0.15], shR: [0, 0, -0.15], elL: [0, 0, 0], elR: [0, 0, 0] })); k.curl('L', 1); k.curl('R', 1); k.root.scale.setScalar(1.0);
  const tl = f => f < BURST ? f * 0.1 : BURST * 0.1 + (f - BURST) * 1.5;               // timeline in 'frames of real time'
  const CAM = new THREE.Vector3(-16, DY + 3.2, D / 2 - 0.5); camera.fov = 48; const { GLOW } = E;
  return { frames: 75, update(f) {
    const tt = tl(f) / FPS; G.uTime.value = 30 + tt; RAIN.speed = f < BURST ? 0.12 : 2.2;
    const sw = Math.min(1, f / BURST); uH.value = f < BURST ? 2 + 16 * Math.pow(sw, 1.6) : 18 * Math.exp(-(f - BURST) / 8);
    const tb = f < BURST ? 0 : (tl(f) - BURST * 0.1) / FPS;                                 // seconds since the burst (real time)
    for (let i = 0; i < NF; i++) { const q = FD[i], t2 = Math.max(0, tb - q.d); const brk = Math.max(0, t2 - 0.2) * (1 - q.tip) * 4;
      const x = q.p[0] + q.v[0] * t2 + q.j * brk, y = q.p[1] + q.v[1] * t2 - 4.9 * t2 * t2, z = q.p[2] + q.v[2] * t2 + q.j * brk * 0.5;
      FL.pos[i * 3] = x; FL.pos[i * 3 + 1] = y; FL.pos[i * 3 + 2] = z; FL.size[i] = t2 > 0 && y > 0 ? q.s * Math.max(0.4, 1 - t2 * 0.3) : 0; }
    FL.commit();
    for (let i = 0; i < NR; i++) { const q = rr[i], R = q[1] + tb * 60 * (0.6 + (i % 7) / 10); RR.pos[i * 3] = CX + Math.cos(q[0]) * R; RR.pos[i * 3 + 1] = 2 + q[2] - tb * 8; RR.pos[i * 3 + 2] = CZ + Math.sin(q[0]) * R;
      RR.size[i] = tb > 0 && tb < 0.9 ? q[3] : 0; RR.alpha[i] = 0.6 * Math.max(0, 1 - tb); RR.vel[i * 3] = Math.cos(q[0]) * 40; RR.vel[i * 3 + 1] = -8; RR.vel[i * 3 + 2] = Math.sin(q[0]) * 40; }
    RR.commit();
    for (let i = 0; i < NM; i++) { const q = mi[i], R = q[2] * (0.3 + tb * 1.5); MI.pos[i * 3] = CX + q[0] * R; MI.pos[i * 3 + 1] = 2 + q[3] * Math.min(1, tb * 2); MI.pos[i * 3 + 2] = CZ + q[1] * R; MI.size[i] = tb > 0 ? q[4] * (1 + tb) : 0; MI.alpha[i] = 0.35 * Math.max(0, 1 - tb * 0.8); }
    MI.commit();
    k.root.visible = tb > 0.05; k.root.position.set(CX, 10 + tb * 60, CZ); k.root.scale.setScalar(2.2);                  // inside the column, shooting up
    const sh = f >= BURST && f < BURST + 14 ? 0.35 * Math.exp(-(f - BURST) / 5) : 0;
    camera.position.copy(CAM).add(new THREE.Vector3(Math.sin(f * 5.3) * sh, Math.cos(f * 7.7) * sh, 0)); GLOW.amount = f < BURST ? 1.1 : 0.5; camera.lookAt(CX + 2, 3 + (f > BURST ? Math.min(26, tb * 45) : 0), CZ); camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
