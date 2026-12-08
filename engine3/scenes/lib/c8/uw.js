// c8 underwater at dawn, just off the flagship's sunrise rail (Kirito's jump lands near UW = (18, 0, -40)).
// The dawn world (sea, platform legs as silhouettes) with a warm, shallow underwater look: teal fog, bright surface above,
// soft god rays slanting from the low sun, drifting silt, and bubble streams on demand.
import * as K from '/core/kit.js'; import { dawn, SUN } from '/scenes/lib/c8/dawn.js'; const { THREE } = K;
export const UW = new THREE.Vector3(18, 0, -40);
export const LOOKU = { fog: '#1f6378', top: '#44c8db', deep: '#0b2c42', shaft: '#ffe2b0', start: 1.5, end: 38, max: 1.0 };
/** switch the shared uniforms between the underwater look and the dawn look (for shots that cross the surface) */
export function underLook(E, on, U) {
  const { G, SKY, INK, GLOW } = E; if (U) { U.W.sea.mesh.visible = !on; U.surf.visible = on; U.beams.grp.visible = on; }
  if (on) { G.uFogCol.value = K.hex(LOOKU.fog); G.uFogStart.value = LOOKU.start; G.uFogEnd.value = LOOKU.end; G.uFogMax.value = LOOKU.max; G.uFogH.value = 1e9;
    Object.assign(SKY, { under: true, top: K.hex(LOOKU.top), deep: K.hex(LOOKU.deep), hor: K.hex(LOOKU.shaft), glowA: 0 });
    G.uSunL.value.set(-0.2, 0.9, -0.4).normalize(); G.uSunI.value = 0.9; Object.assign(INK, { col: K.hex('#0c2230'), far: K.hex(LOOKU.fog) }); GLOW.amount = 0.45; }
  else { G.uFogCol.value = K.hex('#e9a98a'); G.uFogStart.value = 120; G.uFogEnd.value = 1600; G.uFogMax.value = 0.7;
    Object.assign(SKY, { under: false, top: K.hex('#3c4a7c'), hor: K.hex('#ffb27a'), glowA: 1.0 });
    G.uSunL.value.set(-0.35, 0.18, -0.9).normalize(); G.uSunI.value = 0.85; Object.assign(INK, { col: K.hex('#2b1830'), far: K.hex('#7a5070') }); GLOW.amount = 0.8; }
}
export function uw(E, opts = {}) {
  const { addParticles, addBeams } = E; const W = dawn(E, { amp: opts.amp ?? 0.12 });
  // the surface seen from below: a fogged toon sheet with moving bright ripple lines (the sea shader has no fog -> hard horizon line)
  const surfM = K.toon('#5fb0bf', '#3d8fa2', { side: THREE.DoubleSide, ink: false, fog: false, uniforms: { uTopC: { value: K.hex(LOOKU.top) }, uDeepC: { value: K.hex(LOOKU.deep) } }, decl: 'uniform vec3 uTopC, uDeepC;', post: `{ vec2 q = vWPos.xz;
      q *= 1.6; float v = sin(q.x * 1.3 + uTime * 0.9) + sin(q.y * 1.7 - uTime * 0.7) + sin((q.x + q.y) * 0.9 + uTime * 1.1) + 0.6 * sin((q.x - q.y) * 2.3 - uTime * 1.4);
      col = mix(vec3(0.42, 0.72, 0.76), vec3(0.93, 1.0, 0.95), smoothstep(2.35, 2.75, v + 0.5 * sin(q.x * 4.1 - q.y * 3.3 + uTime)));
      vec3 V = normalize(vWPos - cameraPosition); float sw = pow(max(dot(V, normalize(vec3(-0.25, 0.95, -0.35))), 0.0), 30.0); col = mix(col, vec3(1.0, 0.95, 0.8), sw);
      vec3 sk = mix(uDeepC, uTopC, smoothstep(-0.6, 0.9, V.y)); col = mix(col, sk, smoothstep(4.0, 60.0, length(vWPos - cameraPosition))); }` });
  const surf = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(400, 400, 1, 1), surfM)); surf.rotation.x = -Math.PI / 2; surf.position.y = -0.02; E.scene.add(surf); const r = K.rnd(opts.seed || 8);
  const c = opts.at || UW;
  // god rays: slanted toward -z (the low sun is ahead, so the shafts lean back toward the camera side)
  const rays = []; for (let i = 0; i < 14; i++) { const x = c.x + (r() - 0.5) * 34, z = c.z + (r() - 0.5) * 30 - 4; rays.push({ from: [x, 0, z], to: [x + 3, -30, z + 9], r0: 0.4 + r() * 0.8, r1: 3 + r() * 3 }); }
  const beams = addBeams(rays, { col: '#ffe9c4', intensity: opts.rays ?? 0.22 });
  const U = { W, surf, beams };  underLook(E, true, U);
  // silt: slow drifting specks in a box around c
  const NS = opts.silt ?? 700, S = addParticles(NS, { col: '#cfe6e0', col2: '#7fb0b0', soft: 0.6 }), sp = [];
  for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 24, -r() * 16, (r() - 0.5) * 24, 0.006 + r() * r() * 0.02, r() * 6.28]);
  // bubbles: pooled; emit(pos, n, spread, t0) adds a stream that rises and wobbles
  const NB = opts.bubbles ?? 400, B = addParticles(NB, { col: '#e8fbff', ring: true }), bub = []; let bi = 0;
  const emit = (p, n, { spread = 0.15, t0 = 0, dur = 1, size = 0.03, rise = 1.2 } = {}) => { for (let i = 0; i < n; i++) { bub[bi % NB] = { p: p.clone().add(new THREE.Vector3((r() - 0.5) * spread, (r() - 0.5) * spread, (r() - 0.5) * spread)), t: t0 + r() * dur, s: size * (0.4 + r() * r() * 1.6), v: rise * (0.7 + r() * 0.6), w: r() * 6.28 }; bi++; } };
  const update = (t, cam) => {
    for (let i = 0; i < NS; i++) { const q = sp[i]; S.pos[i * 3] = c.x + q[0] + Math.sin(t * 0.3 + q[4]) * 0.2; S.pos[i * 3 + 1] = q[1] + Math.sin(t * 0.2 + q[4] * 2) * 0.15; S.pos[i * 3 + 2] = c.z + q[2] + t * 0.05; S.size[i] = q[3]; S.alpha[i] = 0.5; }
    S.commit();
    for (let i = 0; i < NB; i++) { const b = bub[i]; if (!b || t < b.t) { B.alpha[i] = 0; B.size[i] = 0; continue; } const a = t - b.t, y = b.p.y + a * b.v;
      if (y > -0.05) { B.alpha[i] = 0; B.size[i] = 0; continue; }
      B.pos[i * 3] = b.p.x + Math.sin(a * 7 + b.w) * 0.03 * (1 + a); B.pos[i * 3 + 1] = y; B.pos[i * 3 + 2] = b.p.z + Math.cos(a * 6 + b.w) * 0.03 * (1 + a); B.size[i] = b.s * (1 + a * 0.15); B.alpha[i] = 0.85; }
    B.commit(); if (cam) { W.sea.follow(cam); surf.position.x = cam.position.x; surf.position.z = cam.position.z; }
  };
  return Object.assign(U, { S, B, emit, update, c });
}
/** Kirito swimming: body horizontal (root pitched), breaststroke arms + flutter kick. p = stroke phase (rad), glide 0..1 holds arms forward */
export function swimK(p, glide = 0) {
  const s = Math.sin(p), c = Math.cos(p), g = 1 - glide;
  const sh = K.lerp(-2.9, -2.9 + 1.6 * (0.5 + 0.5 * s), g), el = K.lerp(0, -0.6 * Math.max(0, c), g);
  return { shL: [sh, 0, -0.25 * g * (0.5 + 0.5 * s)], shR: [sh, 0, 0.25 * g * (0.5 + 0.5 * s)], elL: [el, 0, 0], elR: [el, 0, 0], neck: [-0.5, 0, 0], head: [-0.3, 0, 0],
    hipL: [0.3 * Math.sin(p * 2), 0, -0.05], hipR: [-0.3 * Math.sin(p * 2), 0, 0.05], knL: [0.3 + 0.25 * Math.max(0, Math.sin(p * 2)), 0, 0], knR: [0.3 + 0.25 * Math.max(0, -Math.sin(p * 2)), 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0] };
}
/** treading water upright: slow sculling arms, slow bicycle legs */
export function treadK(t) {
  const s = Math.sin(t * 2.2);
  return { shL: [-0.35, 0, 0.15 + 0.15 * s], shR: [-0.35, 0, -0.15 - 0.15 * s], elL: [-0.5, 0.3 * s, 0], elR: [-0.5, -0.3 * s, 0],
    hipL: [-0.5 - 0.3 * s, 0, -0.08], hipR: [-0.5 + 0.3 * s, 0, 0.08], knL: [0.8 + 0.3 * s, 0, 0], knR: [0.8 - 0.3 * s, 0, 0], anL: [0.5, 0, 0], anR: [0.5, 0, 0] };
}
