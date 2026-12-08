// c2 s13 (27.9-30.9 s, 90 f): insert, microscope view. Cyan-stained cells hold still; membranes shimmer. A "CELL AGE" counter in the
// corner flickers but refuses to move (post: post/c2_chalk.py s13 draws the eyepiece ring and the counter). Light: cool white backlight.
import * as K from '/core/kit.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles } = E; RAIN.on = false; const R = K.rnd(51);
  Object.assign(SKY, { under: true, top: K.hex('#eaf8fb'), deep: K.hex('#d6eef4'), hor: K.hex('#eaf8fb'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.2, 1.0, 0.3).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.15; G.uNPL.value = 0; G.uFogMax.value = 0;
  Object.assign(INK, { col: K.hex('#1a4a66'), far: K.hex('#1a4a66'), near: 3, farD: 20, width: 2.2 }); GLOW.amount = 0.2; GLOW.thresh = 0.95;
  const cellM = K.toon('#9ee6f2', '#3a9ab8', { mid: '#6ac4da', edge: 0.4, displace: `wp.xyz += wn * 0.012 * sin(wp.x * 40.0 + uTime * 3.0) * sin(wp.y * 35.0 - uTime * 2.3);`,
    post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = 1.0 - max(dot(N, V), 0.0); col = mix(col, vec3(0.2, 0.5, 0.7), smoothstep(0.6, 0.95, fr) * 0.6); }` });
  const nucM = K.toon('#6a4aa8', '#2a1a5a', { mid: '#4a3488' }), dotM = K.toon('#c86ab0', '#6a2a5a');
  const cells = [];
  for (let i = 0; i < 120; i++) { const x = (R() - 0.5) * 7.5, z = (R() - 0.5) * 4.4, r = 0.35 + R() * 0.3; if (cells.some(c => Math.hypot(c.x - x, c.z - z) < c.r + r + 0.05)) continue;
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); const c = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), cellM)); c.scale.set(1 + R() * 0.25, 0.45, 1 + R() * 0.2); c.rotation.y = R() * 3; g.add(c);
    const n = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r * 0.38, 18, 12), nucM)); n.position.set((R() - 0.5) * r * 0.3, r * 0.36, (R() - 0.5) * r * 0.3); n.scale.y = 0.3; g.add(n);
    for (let k = 0; k < 5; k++) { const d = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), dotM)); const a = R() * 6.28, rr = r * (0.5 + R() * 0.35); d.position.set(Math.cos(a) * rr, r * 0.38, Math.sin(a) * rr); g.add(d); }
    cells.push({ g, x, z, r, ph: R() * 6 }); }
  const NP = 300, P = addParticles(NP, { col: '#5aa8c8', soft: 0.3 }), pp = []; for (let i = 0; i < NP; i++) pp.push([(R() - 0.5) * 9, (R() - 0.5) * 5, R() * 6]);
  camera.fov = 30;
  return { frames: 90, update(f) { const t = f / 30; G.uTime.value = t;
    camera.position.set(0.05 * Math.sin(t * 0.7), 9, 0.3); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
    cells.forEach(c => { c.g.position.x = c.x + Math.sin(t * 0.8 + c.ph) * 0.008; c.g.rotation.y = Math.sin(t * 0.5 + c.ph) * 0.01; });
    for (let i = 0; i < NP; i++) { const q = pp[i]; P.pos[i * 3] = q[0] + Math.sin(t * 0.6 + q[2]) * 0.05; P.pos[i * 3 + 1] = 0.3; P.pos[i * 3 + 2] = q[1] + Math.cos(t * 0.5 + q[2]) * 0.05; P.size[i] = 0.015; P.alpha[i] = 0.6; } P.commit(); } };
}
