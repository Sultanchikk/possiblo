// Hook shot 2 (0:02-0:04): low angle from the waterline, crane up. A platform leg rises out of black water; a wave slams it, spray hangs in the light.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, addParticles, addFluid, FLUID } = E; const W = world(E);
  const face = new THREE.Vector3(-34, 1.0, 32.4); const r = K.rnd(11);
  // three spray layers: sheet (dense fast streaks hugging the column), drops (streaks), mist (soft dots)
  const gs = () => (r() + r() + r() - 1.5) / 1.5;                     // ~gaussian -1..1
  const fan = (spread, v0, v1, zf) => { const a = gs() * spread, sp = v0 + r() * (v1 - v0); return [Math.sin(a) * sp, Math.cos(a) * sp, (0.3 + r()) * zf]; };
  const layers = [
    { n: 650, P: addParticles(650, { col: '#b9c7da', col2: '#8ea1bb', stretch: 0.045 }), mk: () => ({ p: [face.x + gs() * 3.5, face.y + r() * 0.8, face.z + r() * 0.5], v: fan(0.55, 12, 26, 3), s: 0.07 + r() * 0.16, d: r() * 0.12 }) },
    { n: 800, P: addParticles(800, { col: '#cfd9e8', col2: '#97a9c2', stretch: 0.03 }), mk: () => ({ p: [face.x + gs() * 4, face.y + r() * 2, face.z + 0.4], v: fan(1.1, 6, 20, 5), s: 0.03 + r() * r() * 0.1, d: 0.04 + r() * 0.3 }) },
    { n: 1500, P: addParticles(1500, { col: '#7f90aa', soft: 0.75 }), mk: () => ({ p: [face.x + gs() * 6, face.y + r() * 3, face.z + (r() - 0.5) * 3], v: fan(1.2, 3, 12, 1.5), s: 0.05 + r() * 0.08, d: r() * 0.6, mist: 1 }) },
  ];
  for (const L of layers) L.D = Array.from({ length: L.n }, L.mk);
  layers[0].n = 0;                                                     // the streak sheet is replaced by real liquid
  // liquid body = coherent jets: each jet is a stream of particles launched along the same path with small delays, so the blur fuses them into one ribbon.
  // the wave runs up the column face (sheet hugging the steel), flares out at the top and the jet tips tear into drops.
  const CX = -34, CZ = 26, CR = 6.35, NJ = 90, PJ = 34, NF = NJ * PJ, FL = addFluid(NF); const FD = [];
  const fa = Math.atan2(-25 - CX, 50 - CZ);                            // column angle facing the camera
  for (let j = 0; j < NJ; j++) { const th = fa - 0.25 + gs() * 0.85, up = 13 + r() * 16, out = 1.5 + r() * 5.5, tang = gs() * 6.0, d0 = r() * 0.1, w = 0.22 + r() * 0.14;
    const n = [Math.sin(th), Math.cos(th)], tg = [Math.cos(th), -Math.sin(th)];
    for (let k = 0; k < PJ; k++) { const u = k / (PJ - 1);              // u=0 jet tip (first launched, fastest), u=1 tail at the waterline
      const sp = 1 - u * 0.55; FD.push({ p: [CX + n[0] * CR, 0.6 + r() * 0.3, CZ + n[1] * CR], v: [(n[0] * out + tg[0] * tang) * sp, up * sp, (n[1] * out + tg[1] * tang) * sp],
        s: w * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, u * 1.4 + 0.15))), d: d0 + u * 0.22, tip: u, j: (r() - 0.5) }); } }
  Object.assign(FLUID, { col: K.hex('#e3ecf6'), shd: K.hex('#6f88a6'), deep: K.hex('#557497'), rim: K.hex('#f4f9ff'), warm: K.hex('#ffe0b0'), absorb: 7.0, blur: 8, tblur: 16, thresh: 0.22 });
  const P0 = new THREE.Vector3(-25, 2.2, 50), P1 = new THREE.Vector3(-26, 12, 47); camera.fov = 52;
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = t + 9.0; const e = K.ease(f / 59);
    camera.position.lerpVectors(P0, P1, e); camera.position.y += Math.sin(t * 2.1) * 0.15;
    camera.lookAt(new THREE.Vector3(-34, K.lerp(5, 17, e), 26)); W.sea.follow(camera);
    const SL = 0.5, ts = Math.max(0, t - 0.3) * SL;            // slam at 0.3 s, then 50 % speed: the spray "hangs"
    for (const L of layers) { const { P, D } = L; const g = 9.8;
      for (let i = 0; i < L.n; i++) { const q = D[i], tt = Math.max(0, ts - q.d * SL); const on = tt > 0;
        const y = q.p[1] + q.v[1] * tt - 0.5 * g * tt * tt;
        P.pos[i * 3] = q.p[0] + q.v[0] * tt; P.pos[i * 3 + 1] = y; P.pos[i * 3 + 2] = q.p[2] + q.v[2] * tt;
        P.vel[i * 3] = q.v[0] * SL; P.vel[i * 3 + 1] = (q.v[1] - g * tt) * SL; P.vel[i * 3 + 2] = q.v[2] * SL;
        P.size[i] = on ? q.s : 0;
        P.alpha[i] = !on || y < -0.3 ? 0 : (q.mist ? 0.55 * Math.min(1, tt * 5) * Math.max(0, 1 - tt * 0.6) : Math.min(1, tt * 10)); }
      P.commit(); }
    { const g = 9.8; for (let i = 0; i < NF; i++) { const q = FD[i], tt = Math.max(0, ts - q.d * SL);
        let x = q.p[0] + q.v[0] * tt, y = q.p[1] + q.v[1] * tt - 0.5 * g * tt * tt, z = q.p[2] + q.v[2] * tt;
        // keep the sheet on the column surface while it climbs (water runs up the steel), release it once it passes the top of its run
        const dx = x - CX, dz = z - CZ, rr = Math.hypot(dx, dz), hold = Math.max(0, 1 - tt * 3); if (rr < CR + 0.15) { x = CX + dx / rr * (CR + 0.15); z = CZ + dz / rr * (CR + 0.15); }
        // tips break up: drops drift off the jet line as the stream stretches
        const brk = Math.max(0, tt - 0.25) * (1 - q.tip) * 2.5; x += q.j * brk; z += q.j * brk * 0.5; y += q.j * brk * 0.6;
        FL.pos[i * 3] = x; FL.pos[i * 3 + 1] = y; FL.pos[i * 3 + 2] = z;
        FL.size[i] = tt > 0 && y > 0.2 ? q.s * Math.max(0.35, 1 - tt * 0.6) * (1 - hold * 0.3) : 0; }
      FL.commit(); }
  } };
}
