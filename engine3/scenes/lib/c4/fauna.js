// Chunk 4 small glowing life: jellyfish (the halo in WIN 1), plankton glow points. Owner: c4.
import * as K from '/core/kit.js'; const { THREE } = K;
/** glowing jellyfish: translucent emissive bell + trailing tentacles; returns {g, glowPts(), update(t)} */
export function jelly(scene, { r = 0.25, col = '#8ff5e6', core = '#e9fffb', seed = 3 } = {}) {
  const g = new THREE.Group(); scene.add(g); const rr = K.rnd(seed);
  const bellM = K.toon(col, '#2c8f8a', { emit: 0.65, emitCol: col, mid: '#5fd1c4', fog: false });
  const bell = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), bellM)); bell.scale.y = 0.8; g.add(bell);
  const rim = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(r * 0.93, r * 0.05, 8, 40), K.flat(core, { fog: false }))); rim.rotation.x = Math.PI / 2; rim.position.y = r * 0.1; g.add(rim);
  const inner = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r * 0.45, 16, 10), K.flat(core, { fog: false }))); inner.position.y = r * 0.35; inner.scale.y = 0.6; g.add(inner);
  const tM = K.flat('#b8fff4', { fog: false }); const tents = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, L = r * (2.5 + rr() * 2.5), n = 10; const pts = [];
    for (let j = 0; j <= n; j++) pts.push(new THREE.Vector3(Math.cos(a) * r * 0.85, -j / n * L, Math.sin(a) * r * 0.85));
    const curve = new THREE.CatmullRomCurve3(pts); const m = K.tagMesh(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, r * 0.018, 4), tM)); g.add(m); tents.push([m, a, rr() * 6]); }
  return { g, update(t) {
    const p = 0.5 + 0.5 * Math.sin(t * 2.6); bell.scale.set(1 + 0.08 * p, 0.8 - 0.1 * p, 1 + 0.08 * p);
    tents.forEach(([m, a, ph]) => { m.rotation.set(Math.sin(t * 1.3 + ph) * 0.12, 0, Math.cos(t * 1.1 + ph) * 0.12); });
  } };
}

/** simple cel fish, nose along +x. len in metres. update(t, swim 0..1) wiggles the tail */
export function fish(scene, { len = 0.3, col = '#9fb3b8', shd = '#3d4f57', belly = '#d9e2e0', seed = 1 } = {}) {
  const g = new THREE.Group(); scene.add(g); const m = K.toon(col, shd, { mid: belly });
  const body = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.5, 20, 12), m)); body.scale.set(1, 0.42, 0.22); g.add(body);
  const tail = new THREE.Group(); tail.position.x = -len * 0.45; g.add(tail);
  const tf = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(len * 0.2, len * 0.28, 3), m)); tf.rotation.z = Math.PI / 2; tf.position.x = -len * 0.12; tf.scale.z = 0.15; tail.add(tf);
  const dor = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(len * 0.1, len * 0.18, 3), m)); dor.position.set(-len * 0.05, len * 0.22, 0); dor.scale.z = 0.12; g.add(dor);
  const eyeW = K.flat('#f2f2ee'), eyeB = K.flat('#0a0a0a');
  for (const s of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.045, 10, 8), eyeW)); e.position.set(len * 0.32, len * 0.05, s * len * 0.09); g.add(e);
    const p = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.025, 8, 6), eyeB)); p.position.set(len * 0.345, len * 0.05, s * len * 0.11); g.add(p); }
  return { g, update(t, swim = 1) { tail.rotation.y = Math.sin(t * 14) * 0.5 * swim; body.rotation.y = Math.sin(t * 14 + 1) * 0.06 * swim; } };
}

/** beaked whale (~5.5 m), nose along +x. Grey-brown, pale scars, small dorsal fin, flukes. update(t) beats the flukes. */
export function whale(scene, { len = 5.5 } = {}) {
  const g = new THREE.Group(); scene.add(g); const r = K.rnd(17);
  const m = K.toon('#7d7468', '#2e2a26', { mid: '#57504a', decl: `float hh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`,
    surface: `vec3 q = vWPos * 1.7; float sc = abs(fract(q.x * 0.6 + q.y * 1.9 + sin(q.z * 3.0) * 0.3) - 0.5); if (sc < 0.025 && hh(floor(q.xz * 0.5)) > 0.55) { lit = mix(lit, vec3(0.85, 0.82, 0.78), 0.7); mid = mix(mid, vec3(0.7), 0.6); }` });
  const body = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.5, 40, 20), m)); body.scale.set(1, 0.2, 0.19); g.add(body);
  const head = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.12, 24, 14), m)); head.position.set(len * 0.38, len * 0.015, 0); head.scale.set(1.3, 0.85, 0.8); g.add(head);
  const beak = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(len * 0.035, len * 0.12, 16), m)); beak.rotation.z = -Math.PI / 2; beak.position.set(len * 0.53, -len * 0.01, 0); g.add(beak);
  const dor = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(len * 0.04, len * 0.07, 3), m)); dor.position.set(-len * 0.2, len * 0.11, 0); dor.rotation.z = 0.5; dor.scale.z = 0.25; g.add(dor);
  const tail = new THREE.Group(); tail.position.x = -len * 0.45; g.add(tail);
  const stock = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(len * 0.03, len * 0.05, len * 0.14, 12), m)); stock.rotation.z = Math.PI / 2; stock.position.x = -len * 0.04; tail.add(stock);
  const fl = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.12, 16, 8), m)); fl.scale.set(0.35, 0.05, 1); fl.position.x = -len * 0.12; tail.add(fl);
  for (const s of [-1, 1]) { const fp = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.06, 12, 8), m)); fp.scale.set(1, 0.12, 0.4); fp.position.set(len * 0.25, -len * 0.06, s * len * 0.09); fp.rotation.y = s * 0.5; g.add(fp);
    const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(len * 0.012, 10, 8), K.flat('#0c0b0a'))); e.position.set(len * 0.43, len * 0.02, s * len * 0.085); g.add(e); }
  return { g, update(t) { tail.rotation.z = Math.sin(t * 2.2) * 0.35; body.rotation.z = Math.sin(t * 2.2 - 1) * 0.03; } };
}

/** deep-sea crab (~0.35 m across), walks sideways along +x. update(t, walk 0..1) moves the 8 legs in an alternating tripod gait. */
export function crab(scene, { w = 0.35, col = '#c9714a', shd = '#5a2816', mid = '#9a4f30' } = {}) {
  const g = new THREE.Group(); scene.add(g); const m = K.toon(col, shd, { mid }); const legs = [];
  const body = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(w * 0.5, 20, 12), m)); body.scale.set(0.62, 0.32, 0.5); body.position.y = w * 0.3; g.add(body);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const hip = new THREE.Group(); hip.position.set(s * w * 0.25, w * 0.3, (i - 1.5) * w * 0.12); g.add(hip);
    const up = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(w * 0.025, w * 0.03, w * 0.32, 6), m)); up.rotation.z = -s * 1.0; up.position.set(s * w * 0.13, w * 0.08, 0); hip.add(up);
    const lo = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(w * 0.025, w * 0.34, 6), m)); lo.rotation.z = Math.PI + s * 0.35; lo.position.set(s * w * 0.3, -w * 0.07, 0); hip.add(lo); legs.push({ hip, s, i }); }
  const claws = []; for (const z of [-1, 1]) { const c = new THREE.Group(); c.position.set(0, w * 0.3, z * w * 0.28); g.add(c);
    const arm = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(w * 0.035, w * 0.04, w * 0.22, 6), m)); arm.rotation.x = z * 1.2; arm.position.set(0, 0.02, z * w * 0.08); c.add(arm);
    const pin = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(w * 0.09, 12, 8), m)); pin.scale.set(0.7, 0.55, 1.2); pin.position.set(0, w * 0.06, z * w * 0.2); c.add(pin); claws.push(c); }
  const eyeB = K.flat('#0a0a0a'); for (const z of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(w * 0.03, 8, 6), eyeB)); e.position.set(0, w * 0.47, z * w * 0.08); g.add(e); }
  return { g, update(t, walk = 1) { for (const L of legs) { const ph = t * 9 + (L.i % 2 ? Math.PI : 0) + (L.s > 0 ? Math.PI / 2 : 0); L.hip.rotation.set(0.3 * Math.sin(ph) * walk, 0, 0.25 * Math.max(0, Math.cos(ph)) * walk * L.s); }
    claws.forEach((c, i) => { c.rotation.y = 0.15 * Math.sin(t * 2 + i); }); body.position.y = w * 0.3 + 0.01 * Math.sin(t * 18) * walk; } };
}
