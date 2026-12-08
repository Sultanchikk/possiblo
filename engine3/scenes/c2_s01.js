// c2 s01 (0.0-2.4 s, 72 f): Guam morning. Extreme wide, low over the lawn, wide lens. A sprinkler arcs in the foreground,
// the small white house beyond, palms, birds. Slow drift right. Light: warm low sun from the left, cool sky fill.
import * as K from '/core/kit.js'; import { exterior } from '/scenes/lib/c2/exterior.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles } = E; RAIN.on = false; const R = K.rnd(21);
  Object.assign(SKY, { under: false, top: K.hex('#5e9ad6'), hor: K.hex('#f2e6d0'), cloud: K.hex('#ffffff'), cloudShd: K.hex('#c9d3e6'), cover: 0.32, scale: 0.5, glowA: 0 });
  G.uSunL.value.set(-0.65, 0.45, 0.45).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.05; G.uNPL.value = 0;
  G.uFogCol.value = K.hex('#dfe7ee'); G.uFogStart.value = 25; G.uFogEnd.value = 160; G.uFogMax.value = 0.6; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#2b2030'), far: K.hex('#7a8aa0'), near: 4, farD: 60, width: 1.8 }); GLOW.amount = 0.25; GLOW.thresh = 0.9;
  const X = exterior(E, {});
  // sprinkler: a little oscillating arm on the lawn; 14 jets, each a stream of drops sharing one path
  const SP = new THREE.Vector3(-1.2, 0.0, 12.0);
  const body = new THREE.Group(); body.position.copy(SP); scene.add(body);
  const gm = K.toon('#e8c23a', '#8a6a1a'), bm = K.toon('#3a3d44', '#15161a');
  const bm1 = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.12), gm)); bm1.position.y = 0.03; body.add(bm1);
  const arm = new THREE.Group(); arm.position.y = 0.1; body.add(arm); const tube = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.46, 10), bm)); tube.rotation.z = Math.PI / 2; arm.add(tube);
  const hose = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.02, 6, 40, 2.4), K.toon('#3c8a4a', '#1a3a20'))); hose.rotation.x = Math.PI / 2; hose.position.set(-1.45, 0.02, 12.6); scene.add(hose);
  const NJ = 16, PJ = 110, N = NJ * PJ, D = addParticles(N, { col: '#eaf6ff', col2: '#9cc4e6', stretch: 0.012 });
  const M = addParticles(500, { col: '#f4fbff', soft: 0.8 });
  // birds: little "v" shapes (two thin boxes) crossing the sky
  const birds = []; const bmat = K.toon('#2a2a33', '#101015');
  for (let i = 0; i < 5; i++) { const b = new THREE.Group(); scene.add(b); const wings = []; for (const s of [-1, 1]) { const w = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 0.12), bmat)); w.position.x = s * 0.22; const p = new THREE.Group(); p.add(w); b.add(p); wings.push([p, s]); }
    birds.push({ b, wings, p0: new THREE.Vector3(-14 + i * 1.6 + R(), 10.5 + R() * 2.5, -4 + i * 0.7), ph: R() * 6 }); }
  camera.fov = 52; const P0 = new THREE.Vector3(-3.2, 0.55, 16.5), P1 = new THREE.Vector3(-1.6, 0.6, 16.4);
  return { frames: 72, update(f) {
    const t = f / 30; G.uTime.value = t; X.update(t);
    const e = K.ease(f / 71); camera.position.lerpVectors(P0, P1, e); camera.lookAt(K.lerp(-0.5, 0.8, e), 2.3, 0); camera.updateMatrixWorld();
    const sweep = Math.sin(t * 1.6 + 0.4) * 0.9;                                       // arm angle (oscillating)
    arm.rotation.x = sweep * 0.5; body.rotation.y = 0;
    for (let j = 0; j < NJ; j++) { const off = (j - (NJ - 1) / 2) / NJ;               // nozzles along the tube, fan out
      for (let k = 0; k < PJ; k++) { const i = j * PJ + k, age = ((k / PJ) * 1.35 + t * 0.0) % 1.35;      // stream: particles at increasing age along one path
        const sw = Math.sin((t - age) * 1.6 + 0.4) * 0.9;                                // the fan's tilt when this drop left
        const v = 5.0, vx = off * 4.2, vy = v * Math.cos(sw * 0.6), vz = Math.sin(sw) * v * 0.55;
        D.pos[i * 3] = SP.x + off * 0.46 + vx * age; D.pos[i * 3 + 1] = 0.12 + vy * age - 4.9 * age * age; D.pos[i * 3 + 2] = SP.z + vz * age;
        D.vel[i * 3] = vx; D.vel[i * 3 + 1] = vy - 9.8 * age; D.vel[i * 3 + 2] = vz;
        const on = D.pos[i * 3 + 1] > 0; D.size[i] = on ? 0.022 + 0.012 * (1 - k / PJ) : 0; D.alpha[i] = on ? 0.85 : 0; } }
    D.commit();
    for (let i = 0; i < 500; i++) { const a = ((i * 0.618 + t * 0.4) % 1); const x = SP.x + Math.sin(i * 7.1) * 2.6, y = 0.1 + a * 2.2, z = SP.z + Math.cos(i * 3.3) * 0.6;
      M.pos[i * 3] = x + Math.sin(sweep) * a * 2; M.pos[i * 3 + 1] = y; M.pos[i * 3 + 2] = z; M.size[i] = 0.06; M.alpha[i] = 0.25 * Math.sin(a * Math.PI); }
    M.commit();
    birds.forEach((q, i) => { q.b.position.copy(q.p0).add(new THREE.Vector3(t * 3.2, Math.sin(t * 2 + q.ph) * 0.2, 0)); q.b.rotation.y = -0.1;
      q.wings.forEach(([p, s]) => p.rotation.z = s * Math.sin(t * 14 + q.ph) * 0.6); });
  } };
}
