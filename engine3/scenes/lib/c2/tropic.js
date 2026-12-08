// c2 s09-s11: the Bajau fact cutaway. A stilt village on a calm turquoise sea (above), a reef with a free diver (below).
// Real-world fact, original look: no real place is modelled.
import * as K from '/core/kit.js'; import { adult } from '/scenes/lib/c2/people.js'; const { THREE } = K;
const mesh = (geo, mat, parent, pos, rot, scl) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); if (scl) m.scale.set(...scl); parent.add(m); return m; };

export const DIVER = { head: { skin: '#7a5440', skinS: '#4a3024', skinM: '#634330', hair: '#141010', hairS: '#050404', iris: '#2a1a12', hairStyle: 'crop', beard: 0, age: 0, brow: 0.028 },
  pal: { top: ['#7a5440', '#4a3024'], trim: ['#7a5440', '#4a3024'], pants: ['#2f5a7a', '#163048'], skin: ['#7a5440', '#4a3024'], shoe: ['#7a5440', '#4a3024'] }, h: 0.97, wide: 0.98 };

/** above water: sea, stilt houses, boardwalks, outrigger boats, distant islands */
export function village(E) {
  const { scene, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; const R = K.rnd(41), grp = new THREE.Group(); scene.add(grp);
  Object.assign(SKY, { under: false, top: K.hex('#3f8fd8'), hor: K.hex('#d8f0f4'), cloud: K.hex('#ffffff'), cloudShd: K.hex('#cfe0ee'), cover: 0.25, scale: 0.5, glowA: 0 });
  G.uSunL.value.set(0.3, 0.85, 0.35).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.1; G.uNPL.value = 0;
  G.uFogCol.value = K.hex('#d6eef2'); G.uFogStart.value = 40; G.uFogEnd.value = 400; G.uFogMax.value = 0.7; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#1e2a30'), far: K.hex('#6a9aa8'), near: 10, farD: 120, width: 1.6 }); GLOW.amount = 0.4; GLOW.thresh = 0.9;
  const sea = K.toon('#3cc8c8', '#11788c', { mid: '#22a4b0', edge: 0.3, uniforms: {}, decl: '',
    displace: `wp.y += 0.08 * sin(wp.x * 0.7 + uTime * 1.3) + 0.06 * sin(wp.z * 0.9 - uTime * 1.1);`,
    post: `{ float g = sin(vWPos.x * 3.1 + uTime * 2.0) * sin(vWPos.z * 2.7 - uTime * 1.7) + sin(vWPos.x * 1.3 - vWPos.z * 2.1 + uTime); if (g > 1.75) col = mix(col, vec3(1.0), 0.7);
      float sh = smoothstep(30.0, 5.0, length(vWPos.xz - vec2(0.0, 0.0))); col = mix(col, vec3(0.55, 0.92, 0.88), sh * 0.35); }` });
  mesh(new THREE.PlaneGeometry(600, 600, 200, 200), sea, grp, [0, 0, 0], [-Math.PI / 2, 0, 0]);
  const wood = K.toon('#9a7650', '#4a3422', { mid: '#7a5a3c' }), plank = K.toon('#b59068', '#5e4430'), thatch = K.toon('#c8a35a', '#6a5028', { mid: '#a88440', surface: `{ if (fract(vWPos.y * 9.0) < 0.2) { lit *= 0.85; mid *= 0.85; } }` }),
    wallM = K.toon('#d8c8a8', '#7a6a58'), dark = K.toon('#3a2a20', '#120c08');
  const house = (x, z, w, d, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; grp.add(g);
    for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.2, 8), wood, g, [sx * w / 2, 0.6, sz * d / 2]);
    mesh(new THREE.BoxGeometry(w + 0.8, 0.12, d + 1.0), plank, g, [0, 2.2, 0.2]); mesh(new THREE.BoxGeometry(w, 1.8, d), wallM, g, [0, 3.15, 0]);
    mesh(new THREE.BoxGeometry(0.7, 1.2, 0.05), dark, g, [0, 2.85, d / 2 + 0.01]); mesh(new THREE.BoxGeometry(0.6, 0.5, 0.05), dark, g, [w * 0.3, 3.3, d / 2 + 0.01]);
    const roof = mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.85, 1.7, 4), thatch, g, [0, 4.9, 0], [0, Math.PI / 4, 0], [w / Math.max(w, d), 1, d / Math.max(w, d)]); return g; };
  const H = []; for (let i = 0; i < 14; i++) { const x = -26 + i * 4.2 + (R() - 0.5) * 1.5, z = -6 + (i % 3) * 7 + (R() - 0.5) * 3; H.push(house(x, z, 3 + R() * 1.5, 2.6 + R(), (R() - 0.5) * 0.3)); }
  // boardwalk linking them
  for (let i = 0; i < 40; i++) mesh(new THREE.BoxGeometry(1.2, 0.08, 0.6), plank, grp, [-28 + i * 1.4, 2.05, 3 + Math.sin(i * 0.3) * 0.5]);
  for (let i = 0; i < 20; i++) mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), wood, grp, [-28 + i * 2.8, 0.9, 3 + Math.sin(i * 0.6) * 0.5]);
  // outrigger boats
  const boats = []; const hullM = K.toon('#e8e0cf', '#8a7e6e'), trimM = K.toon('#2f7fa8', '#14405a'), redM = K.toon('#c84a3a', '#6a2018');
  for (let i = 0; i < 7; i++) { const b = new THREE.Group(); b.position.set(-22 + i * 7 + R() * 2, 0.05, 9 + R() * 8); b.rotation.y = (R() - 0.5) * 1.2; grp.add(b);
    const hl = mesh(new THREE.CylinderGeometry(0.35, 0.35, 5, 12, 1, false, 0, Math.PI), i % 2 ? hullM : redM, b, [0, 0.25, 0], [Math.PI / 2, 0, Math.PI]); hl.scale.set(1, 1, 0.6);
    mesh(new THREE.BoxGeometry(0.75, 0.06, 4.6), trimM, b, [0, 0.28, 0]);
    for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.2, 6), wood, b, [s * 0.0, 0.42, s * 1.1], [0, 0, Math.PI / 2]); mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.6, 8), wood, b, [-1.6, 0.12, 0], [Math.PI / 2, 0, 0]); mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.6, 8), wood, b, [1.6, 0.12, 0], [Math.PI / 2, 0, 0]); }
    boats.push({ b, y0: 0.05, ph: R() * 6 }); }
  // islands on the horizon
  const isl = K.toon('#4f8a5a', '#1f4a2a'); for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(18 + R() * 20, 16, 10), isl, grp, [-150 + i * 80, -8, -220 - R() * 60], null, [1.6, 0.5, 1]);
  return { grp, boats, update(t) { boats.forEach(q => { q.b.position.y = q.y0 + 0.08 * Math.sin(t * 1.4 + q.ph); q.b.rotation.z = 0.04 * Math.sin(t * 1.1 + q.ph); }); } };
}

/** below water: sand, reef, light rays, fish, the free diver. returns {diver, update(t, cam), swim(t, ...)} */
export function reef(E) {
  const { scene, G, SKY, INK, GLOW, RAIN, addParticles, addBeams } = E; RAIN.on = false; const R = K.rnd(43), grp = new THREE.Group(); scene.add(grp);
  Object.assign(SKY, { under: true, top: K.hex('#5fd0dc'), deep: K.hex('#0a4a66'), hor: K.hex('#1a8aa0'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.2, 0.95, 0.2).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.12; G.uNPL.value = 0;
  G.uFogCol.value = K.hex('#1786a0'); G.uFogStart.value = 3; G.uFogEnd.value = 40; G.uFogMax.value = 0.92; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#0a2a38'), far: K.hex('#1a7890'), near: 4, farD: 30, width: 1.6 }); GLOW.amount = 0.35; GLOW.thresh = 0.85; GLOW.tint = K.hex('#d0fff8');
  const CAU = `float cau(vec2 p, float t){ float c = 0.0; for (int i = 0; i < 3; i++) { float fi = float(i); vec2 q = p * (1.3 + fi * 0.7) + vec2(t * 0.4 * (1.0 + fi * 0.3), -t * 0.3); c += abs(sin(q.x + sin(q.y * 1.3 + t))) * abs(sin(q.y + sin(q.x * 1.1 - t * 0.8))); } return c / 3.0; }`;
  const sand = K.toon('#e8d8a8', '#7a9a8a', { mid: '#b8b898', decl: CAU, post: `{ float c = cau(vWPos.xz * 1.2, uTime); if (c > 0.55) col = mix(col, vec3(1.0, 1.0, 0.92), 0.45); }` });
  const sg = new THREE.PlaneGeometry(200, 200, 120, 120); const P = sg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, 0.4 * Math.sin(x * 0.3) * Math.sin(y * 0.25) + 0.15 * Math.sin(x * 1.1 + y)); } sg.computeVertexNormals();
  mesh(sg, sand, grp, [0, -4, 0], [-Math.PI / 2, 0, 0]);
  const cols = [['#e8705a', '#8a2a28'], ['#f0b84a', '#8a5a1a'], ['#b06ac8', '#4a2a6a'], ['#5ac8a0', '#1a6a50'], ['#f08aa8', '#8a3a50']];
  const cm = cols.map(([a, b]) => K.toon(a, b, { decl: CAU, post: `{ float c = cau(vWPos.xz * 1.5, uTime); if (c > 0.6 && N.y > 0.3) col = mix(col, vec3(1.0), 0.3); }` }));
  for (let i = 0; i < 160; i++) { const x = (R() - 0.5) * 50, z = -3 + (R() - 0.5) * 8 - (R() > 0.5 ? 6 : 0), m = cm[Math.floor(R() * cm.length)], k = R();
    if (k < 0.4) mesh(new THREE.SphereGeometry(0.3 + R() * 0.6, 10, 8), m, grp, [x, -3.9, z], null, [1, 0.6 + R() * 0.5, 1]);
    else if (k < 0.75) { for (let j = 0; j < 5; j++) mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.6 + R() * 0.8, 6), m, grp, [x + (R() - 0.5) * 0.4, -3.5, z + (R() - 0.5) * 0.4], [(R() - 0.5) * 0.6, 0, (R() - 0.5) * 0.6]); }
    else mesh(new THREE.CylinderGeometry(0.5 + R() * 0.5, 0.2, 0.15, 14), m, grp, [x, -3.4 + R() * 0.5, z], [(R() - 0.5) * 0.3, 0, (R() - 0.5) * 0.3]); }
  // water surface above (seen from below) and light rays
  mesh(new THREE.PlaneGeometry(200, 200), K.toon('#bff4f4', '#5ad0d8', { side: THREE.DoubleSide, fog: false, emit: 0.6, emitCol: '#9ae8ec', decl: CAU, post: `{ float c = cau(vWPos.xz * 0.8, uTime); col = mix(col, vec3(1.0), smoothstep(0.5, 0.75, c) * 0.6); }` }), grp, [0, 4.5, 0], [Math.PI / 2, 0, 0]);
  const rays = []; for (let i = 0; i < 12; i++) { const x = (R() - 0.5) * 30, z = -2 - R() * 10; rays.push({ from: [x, 4.4, z], to: [x + 2, -4, z + 1], r0: 0.3 + R() * 0.4, r1: 1 + R() * 1.5 }); }
  const B = addBeams(rays, { col: '#e8fff8', intensity: 0.12 });
  // fish school
  const NF = 70, fishM = K.toon('#f0c040', '#8a5a10'), fishM2 = K.toon('#5ab0f0', '#1a4a8a'), fish = [];
  for (let i = 0; i < NF; i++) { const f = mesh(new THREE.ConeGeometry(0.06, 0.22, 6), i % 3 ? fishM : fishM2, grp, [0, 0, 0], null); fish.push({ f, a: R() * 6.28, r: 2 + R() * 2.5, y: -2.6 + R() * 1.2, z: -7 - R() * 3, s: 0.3 + R() * 0.2 }); }
  const bub = addParticles(40, { col: '#eafffc', ring: true }), bq = []; for (let i = 0; i < 40; i++) bq.push([R(), R(), R() * 6]);
  const diver = adult(scene, DIVER);
  // goggles
  const gg = K.toon('#20262e', '#0a0c10'), lens = K.toon('#9ae0f0', '#3a7a90', { emit: 0.2 });
  for (const s of [-1, 1]) { const r = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.006, 6, 16), gg)); r.position.set(s * 0.031, 0.058, 0.1); diver.head.add(r);
    const l = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.018, 14), lens)); l.position.set(s * 0.031, 0.058, 0.104); diver.head.add(l); }
  const band = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.005, 6, 30), gg)); band.position.set(0, 0.06, -0.005); band.rotation.x = Math.PI / 2; diver.head.add(band);
  diver.root.rotation.x = Math.PI / 2;
  return { grp, diver, bub, update(t, mouth) {
    fish.forEach((q, i) => { const a = q.a + t * q.s; q.f.position.set(Math.cos(a) * q.r * 2 + 4, q.y + Math.sin(t * 2 + i) * 0.05, q.z + Math.sin(a) * q.r); q.f.rotation.set(0, -a, Math.PI / 2); });
    for (let i = 0; i < 40; i++) { const q = bq[i], ph = (q[0] + t * 0.6) % 1; bub.pos[i * 3] = mouth.x + Math.sin(t * 3 + q[2]) * 0.04; bub.pos[i * 3 + 1] = mouth.y + ph * 2.2; bub.pos[i * 3 + 2] = mouth.z + (q[1] - 0.5) * 0.1;
      bub.size[i] = (0.012 + q[1] * 0.02) * (i < 10 ? 1 : 0); bub.alpha[i] = 0.9; } bub.commit();
  }, swim(t, glide = 1) {
    const c = t * 1.6, k = Math.sin(c);
    diver.set({ neck: [-0.55, 0, 0], shL: [-2.95, 0, -0.1], shR: [-2.95, 0, 0.1], elL: [-0.1, 0, 0], elR: [-0.1, 0, 0],
      hipL: [0.15 * k * glide, 0, -0.02], hipR: [0.15 * k * glide, 0, 0.02], knL: [0.2 + 0.25 * Math.max(0, k) * glide, 0, 0], knR: [0.2 + 0.25 * Math.max(0, k) * glide, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0] });
    diver.face({ look: [0, 0.3], brow: 0.1 });
  } };
}
