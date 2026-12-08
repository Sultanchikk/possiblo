// c2 s14/s15: a Greenland shark under sea ice. Long heavy body, blunt snout, tiny fins, small pale eye with a trailing parasite,
// mottled grey-brown scarred skin. Head points to +z. Tail sway is a vertex displacement (uTime).
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; const { THREE } = K;
export function shark(scene, { L = 4.2 } = {}) {
  const P = [], E = (c, r, k = 0.15, rot) => P.push(S.ellipsoid(c, r, 'b', k, rot)), C = (a, b, r0, r1, k = 0.12) => P.push(S.cone(a, b, r0, r1, 'b', k));
  C([0, 0.02, -2.3], [0, 0.02, 1.3], 0.1, 0.42, 0.3); E([0, 0.02, 1.35], [0.42, 0.36, 0.55], 0.2); E([0, -0.02, 1.85], [0.32, 0.26, 0.28], 0.15);    // body, head, snout
  for (const s of [-1, 1]) E([s * 0.48, -0.25, 0.85], [0.38, 0.04, 0.2], 0.08, [0, s * 0.4, s * -0.35]);                                          // pectoral fins
  E([0, 0.4, 0.1], [0.04, 0.16, 0.22], 0.1, [-0.4, 0, 0]); E([0, 0.3, -1.0], [0.035, 0.13, 0.16], 0.1, [-0.4, 0, 0]);                       // two small dorsal fins
  E([0, 0.28, -2.45], [0.045, 0.42, 0.2], 0.12, [0.75, 0, 0]); E([0, -0.15, -2.3], [0.04, 0.22, 0.14], 0.1, [-0.6, 0, 0]);                      // tail lobes (upper bigger)
  const g = S.build(P, ['b'], { cell: 0.025, pad: 0.1 }); for (const k of ['skinIndex', 'skinWeight']) g.deleteAttribute(k);
  const mat = K.toon('#7a7068', '#4a4448', { mid: '#625a56', edge: 0.3,
    displace: `{ float z = position.z; float a = smoothstep(1.0, -2.5, z); wp.x += sin(z * 1.4 - uTime * 1.2) * 0.14 * a * a; }`,
    post: `{ vec3 p = vLP * 2.2; float n = sin(p.x * 3.1 + sin(p.z * 2.3)) * sin(p.z * 2.7 + sin(p.y * 3.3)) + 0.5 * sin(p.z * 7.1 + p.y * 5.3);
      if (n > 0.75) col *= 0.78; 
      vec3 q = vLP * 14.0; float sp = sin(q.x * 1.7 + sin(q.z)) * sin(q.z * 1.3 + sin(q.y * 1.9)) * sin(q.y * 2.1 + q.z * 0.7); if (sp > 0.35) col *= 0.72;     // fine mottling
      float sc = abs(sin(vLP.z * 9.0 + vLP.y * 4.0)); if (sc < 0.035 && vLP.y > 0.12 && vLP.y < 0.3 && fract(vLP.z * 0.7) < 0.12) col = mix(col, vec3(0.72, 0.68, 0.64), 0.4);   // a few short old scars
      if (vLP.y < -0.17 && vLP.z > 1.45 && abs(vLP.z - (1.86 - 1.6 * vLP.x * vLP.x)) < 0.014) col *= 0.3;   // wide mouth under the snout
      for (int i = 0; i < 2; i++) { vec2 nq = vec2(abs(vLP.x) - 0.1, vLP.z - 2.0); if (vLP.y < 0.02 && vLP.y > -0.14 && dot(nq / vec2(0.03, 0.016), nq / vec2(0.03, 0.016)) < 1.0) col *= 0.35; }   // nostrils
      for (int i = 0; i < 5; i++) { float gz = 1.2 - float(i) * 0.07; if (abs(vLP.z - gz) < 0.008 && abs(vLP.y) < 0.13 && abs(vLP.x) > 0.25) col *= 0.45; }           // gill slits
      col = mix(col, col * 1.12, smoothstep(0.0, -0.3, vLP.y)); }   // faint countershading, no hard band` });
  mat.vertexShader = mat.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vLP;').replace('vUv = uv;', 'vUv = uv; vLP = position;'); mat.fragmentShader = mat.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vLP;');
  const root = new THREE.Group(); scene.add(root); const body = K.tagMesh(new THREE.Mesh(g, mat)); root.add(body); root.scale.setScalar(L / 4.2);
  const eyeM = K.toon('#2a3434', '#0a1010', { mid: '#1a2424' }), pupil = K.toon('#9ab8b8', '#4a6060');
  const eyes = []; for (const s of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), eyeM)); e.position.set(s * 0.29, 0.1, 1.72); root.add(e);
    const p = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), pupil)); p.position.set(s * 0.322, 0.105, 1.735); root.add(p); eyes.push(e);
    // parasite: a small pale streamer hanging from the eye
    const par = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.012, 0.12, 6), K.toon('#e8e2d0', '#8a8474'))); par.position.set(s * 0.33, 0.04, 1.68); par.rotation.z = s * 0.3; root.add(par); }
  return { root, mat, eyes };
}
export function underIce(E) {
  const { scene, G, SKY, INK, GLOW, RAIN, addParticles, addBeams } = E; RAIN.on = false; const R = K.rnd(61);
  Object.assign(SKY, { under: true, top: K.hex('#1a3232'), deep: K.hex('#1a3232'), hor: K.hex('#1a3232'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.1, 1.0, 0.15).normalize(); G.uSunI.value = 0.9; G.uAmb.value = 0.05; G.uNPL.value = 0;
  G.uFogCol.value = K.hex('#1a3232'); G.uFogStart.value = 2; G.uFogEnd.value = 30; G.uFogMax.value = 1.0; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#081010'), far: K.hex('#1a3232'), near: 4, farD: 25, width: 1.7 }); GLOW.amount = 0.35; GLOW.thresh = 0.8; GLOW.tint = K.hex('#e0f4f0');
  const ice = K.toon('#dff0ee', '#8ab0b0', { side: THREE.DoubleSide, emit: 0.4, emitCol: '#c8e4e0',
    post: `{ vec2 q = vWPos.xz * 0.5; float c = abs(sin(q.x * 3.1 + sin(q.y * 2.0) * 1.5)) * abs(sin(q.y * 2.7 + sin(q.x * 1.7))); if (c < 0.06) col *= 0.55; col *= 0.85 + 0.15 * sin(q.x * 0.7 + q.y * 0.4); }` });
  const ig = new THREE.PlaneGeometry(200, 200, 60, 60); const P = ig.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.3 * Math.sin(P.getX(i) * 0.4) * Math.cos(P.getY(i) * 0.3)); ig.computeVertexNormals();
  const im = K.tagMesh(new THREE.Mesh(ig, ice)); im.rotation.x = Math.PI / 2; im.position.y = 6; scene.add(im);
  const rays = []; for (let i = 0; i < 10; i++) { const x = (R() - 0.5) * 24, z = -4 - R() * 12; rays.push({ from: [x, 5.9, z], to: [x + 0.8, -6, z + 0.5], r0: 0.4 + R() * 0.5, r1: 1.4 + R() }); }
  addBeams(rays, { col: '#d8f0ec', intensity: 0.1 });
  const NS = 1500, sn = addParticles(NS, { col: '#cfe4e0', soft: 0.5 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(R() - 0.5) * 20, (R() - 0.5) * 12, -10 + R() * 22, 0.008 + R() * R() * 0.03, R() * 6]);
  return { update(t) { for (let i = 0; i < NS; i++) { const q = sp[i]; sn.pos[i * 3] = q[0] + Math.sin(t * 0.3 + q[4]) * 0.1; sn.pos[i * 3 + 1] = q[1] - t * 0.04; sn.pos[i * 3 + 2] = q[2]; sn.size[i] = q[3]; sn.alpha[i] = 0.6; } sn.commit(); } };
}
