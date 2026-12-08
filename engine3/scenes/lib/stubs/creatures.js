// PLACEHOLDER: verbatim copy of lib/creatures.js from branch c4 (commit 466c126, c4 marks it ready). Not merged to main yet.
// Switch imports to /scenes/lib/creatures.js and delete this file once the lead merges c4.
// Shared creatures (owner c4; used by c4 and c7). Signatures per docs/ASSETS.md:
//   megalodon(scene) -> {root, jaw(open 0..1), swim(t), tail}     Biscuit: 18 m, nose along +x, belly down, centre at the origin
//   squid(scene)     -> {root, arms(t, pose)}                      giant squid: mantle along +x (swims mantle first), arms trail to -x
// Both are skinned bone chains (a body tube whose cross-section follows a profile), cel-shaded with countershading.
// Extra handles (not part of the signature, may change): .eye (glow meshes for halos), .bones, .len
import * as K from '/core/kit.js'; import { regionMat } from '/scenes/lib/c2/body.js'; const { THREE } = K;

/** skinned tube along -x from the chain root: n bones over `len`; prof(s 0..1) -> [halfHeight, halfWidth, yOffset, bellyFlat] */
function chain(parent, mat, { n = 8, len = 1, prof, rad = 28, seg = 64, cap = true }) {
  const bones = []; for (let i = 0; i <= n; i++) { const b = new THREE.Bone(); b.position.set(i ? -len / n : 0, 0, 0); if (i) bones[i - 1].add(b); bones.push(b); }
  parent.add(bones[0]);
  const P = [], SI = [], SW = [], IX = [];
  for (let j = 0; j <= seg; j++) { const s = j / seg, [h, w, yo = 0, bf = 0] = prof(s), x = -s * len, bi = Math.min(n - 1, Math.floor(s * n)), fr = s * n - bi;
    for (let k = 0; k <= rad; k++) { const a = k / rad * Math.PI * 2, cy = Math.cos(a), sz = Math.sin(a); let y = cy * h; if (cy < 0) y *= 1 - bf;
      P.push(x, y + yo, sz * w); SI.push(bi, bi + 1, 0, 0); SW.push(1 - fr, fr, 0, 0); } }
  for (let j = 0; j < seg; j++) for (let k = 0; k < rad; k++) { const a = j * (rad + 1) + k, b = a + rad + 1; IX.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(IX);
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4)); g.computeVertexNormals();
  const m = new THREE.SkinnedMesh(g, mat); m.frustumCulled = false; parent.add(m); parent.updateMatrixWorld(true); m.bind(new THREE.Skeleton(bones)); K.tagMesh(m);
  return { mesh: m, bones };
}
/** flat fin from a 2D outline (x,y) in the bone's frame, extruded thin */
function fin(mat, pts, depth = 0.01) {
  const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: depth * 0.5, bevelSize: depth * 0.3, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -depth / 2); return K.tagMesh(new THREE.Mesh(g, mat));
}

// ---------------------------------------------------------------- megalodon "Biscuit"
export function megalodon(scene, { len = 18 } = {}) {
  const root = new THREE.Group(); root.name = 'megalodon'; scene.add(root); const S = new THREE.Group(); S.scale.setScalar(len); root.add(S);
  const head = new THREE.Group(); head.position.x = 0.47; S.add(head);           // nose at +0.47 L, tail tip near -0.53 L
  // countershaded skin: slate back, pale belly with a ragged edge, gill slits, old scars (Biscuit is old)
  const skin = regionMat([['#6f828c', '#26333b'], ['#e4ddcf', '#8f8a80'], ['#1c2328', '#0b0f12'], ['#a7b4b8', '#5b676d']], `
      float s = -b.x; float edge = -0.014 + 0.006 * sin(s * 22.0) + 0.002 * sin(s * 61.0);
      float gill = step(0.17, s) * step(s, 0.245) * step(abs(fract((s - 0.17) / 0.015) - 0.5), 0.1) * step(abs(b.y - 0.0), 0.05) * step(0.03, abs(b.z));
      if (gill > 0.5) return 2;
      float sc = abs(b.y - 0.03 - 0.4 * (s - 0.3)) ; if (s > 0.3 && s < 0.42 && sc < 0.0025 && b.z > 0.0) return 3;
      float sc2 = abs(b.y - 0.05 + 0.3 * (s - 0.33)); if (s > 0.33 && s < 0.4 && sc2 < 0.002 && b.z > 0.0) return 3;
      return b.y < edge ? 1 : 0;`, '', { edge: 0.5 });
  const prof = s => { const h = s < 0.36 ? 0.105 * Math.sqrt(Math.max(0, 1 - ((0.36 - s) / 0.37) ** 2)) : 0.105 * Math.pow(Math.max(0, 1 - (s - 0.36) / 0.64), 1.35) + 0.011;
    const w = h * (s < 0.2 ? 0.78 + 0.6 * (0.2 - s) : 0.78), bf = s < 0.17 ? 0.35 * (1 - s / 0.17) : 0; return [h, w, -0.01 * Math.max(0, 1 - s / 0.15), bf]; };
  const C = chain(head, skin, { n: 8, len: 0.9, prof, seg: 90, rad: 32 });
  const B = C.bones;
  // lower jaw, hinged under the head (closed it forms the chin); mouth interior + teeth on both jaws
  const jawP = new THREE.Group(); jawP.position.set(-0.15, -0.045, 0); B[0].add(jawP);
  const jm = K.toon('#d6cfc2', '#7c776d', { mid: '#aaa498' });
  const jg = new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5); jg.scale(0.088, 0.04, 0.064); jg.translate(0.078, 0.01, 0);
  const jaw = K.tagMesh(new THREE.Mesh(jg, jm)); jawP.add(jaw);
  const mouthM = K.toon('#5a1f25', '#1a0709', { mid: '#3a1217' }), tooth = K.toon('#f4f0e6', '#a9a395');
  const mi = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), mouthM)); mi.scale.set(0.06, 0.024, 0.046); mi.position.set(-0.09, -0.04, 0); B[0].add(mi);
  const tg = new THREE.ConeGeometry(0.0055, 0.016, 4);
  for (let i = 0; i < 15; i++) { const a = (i / 14 - 0.5) * Math.PI * 0.9; const x = 0.07 * Math.cos(a), z = 0.056 * Math.sin(a);
    const tu = K.tagMesh(new THREE.Mesh(tg, tooth)); tu.position.set(-0.078 + x, -0.042, z); tu.rotation.x = Math.PI; B[0].add(tu);
    const tl = K.tagMesh(new THREE.Mesh(tg, tooth)); tl.position.set(0.072 + x * 0.92, 0.016, z * 0.92); tl.scale.setScalar(0.85); jaw.add(tl); }
  // eyes: black globe, amber glowing iris (the only light in the dark shots)
  const eye = []; const eg = new THREE.SphereGeometry(0.0085, 16, 12), ig = new THREE.CircleGeometry(0.0068, 20);
  for (const z of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(eg, K.toon('#0c0c0e', '#000000'))); { const [h, w, yo] = prof(0.1 / 0.9), a = 0.95; e.position.set(-0.1, h * Math.cos(a) + yo, z * (w * Math.sin(a) - 0.002)); } B[0].add(e);
    const ir = K.tagMesh(new THREE.Mesh(ig, K.flat('#ffb43a'))); ir.position.set(0.002, 0.001, z * 0.0072); ir.rotation.y = (z > 0 ? 0 : Math.PI) + z * 0.75; e.add(ir);
    const pu = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.0022, 0.0105), K.flat('#140a02'))); pu.position.set(0, 0, z * 0.0004); ir.add(pu); eye.push(ir); }
  // fins (in bone frames; bones run along -x)
  const fm = K.toon('#64767f', '#222d33', { mid: '#43535b' });
  const dors = fin(fm, [[0.06, 0], [0.01, 0.07], [-0.01, 0.13], [-0.03, 0.115], [-0.035, 0.06], [-0.06, 0]], 0.005); dors.position.set(0.0, 0.09, 0); B[3].add(dors);
  const d2 = fin(fm, [[0.02, 0], [-0.005, 0.03], [-0.025, 0]], 0.004); d2.position.set(-0.02, 0.025, 0); B[6].add(d2);
  for (const z of [-1, 1]) { const pf = fin(fm, [[0.04, 0], [-0.02, -0.08], [-0.065, -0.15], [-0.08, -0.14], [-0.035, 0]], 0.005); pf.rotation.x = z * 0.9; pf.rotation.y = z * 0.35; pf.position.set(0.05, -0.05, z * 0.055); B[2].add(pf);
    const vf = fin(fm, [[0.02, 0], [-0.03, -0.045], [-0.045, -0.04], [-0.03, 0]], 0.004); vf.rotation.x = z * 0.8; vf.position.set(0, -0.03, z * 0.03); B[5].add(vf); }
  const tail = new THREE.Group(); B[8].add(tail);
  const cf = fin(fm, [[0.03, 0], [-0.07, 0.19], [-0.095, 0.185], [-0.04, 0.02], [-0.03, 0], [-0.04, -0.02], [-0.085, -0.15], [-0.065, -0.155], [0.03, 0]], 0.005); cf.position.x = 0.0; tail.add(cf);
  let jawOpen = 0;
  const M = { root, tail, eye, bones: B, len, head,
    jaw(open = 0) { jawOpen = open; jawP.rotation.z = -0.55 * open; mi.visible = open > 0.02; },
    /** swim(t): body wave travelling to the tail (one stroke ~1.6 s); amplitude grows toward the tail */
    swim(t, amp = 1) { for (let i = 1; i <= 8; i++) B[i].rotation.y = amp * 0.07 * (0.25 + i / 8) * Math.sin(t * 3.9 - i * 0.55); tail.rotation.y = amp * 0.25 * Math.sin(t * 3.9 - 5.0); head.rotation.y = -amp * 0.03 * Math.sin(t * 3.9 + 0.4); } };
  M.jaw(0); M.swim(0); return M;
}

// ---------------------------------------------------------------- giant squid
export function squid(scene, { len = 2.4 } = {}) {
  const root = new THREE.Group(); root.name = 'squid'; scene.add(root); const S = new THREE.Group(); S.scale.setScalar(len); root.add(S);
  const skin = regionMat([['#c4573f', '#4c1712'], ['#e8a48a', '#8a4636'], ['#7f2a20', '#2c0b08']], `
      float sp = fract(sin(dot(floor(b.xz * 60.0 + b.y * 30.0), vec2(12.9, 78.2))) * 43758.5); if (sp > 0.88) return 2; return b.y < -0.02 ? 1 : 0;`, '', { edge: 0.5 });
  // mantle: pointed at +x, opens at the head (x = 0) ; head + eyes ; arms from x = -0.05
  const mant = new THREE.Group(); mant.position.x = 1.0; S.add(mant);
  chain(mant, skin, { n: 4, len: 1.0, seg: 48, prof: s => { const h = 0.16 * Math.pow(Math.sin(Math.min(1, s * 1.05) * Math.PI * 0.5), 0.8) * (s > 0.9 ? 1 - (s - 0.9) * 2 : 1) + 0.004; return [h, h]; } });
  const fm = skin; for (const z of [-1, 1]) { const f = fin(fm, [[0, 0], [-0.22, 0.2 * z], [-0.3, 0.02 * z]].map(p => [p[0], Math.abs(p[1])]), 0.01); f.rotation.x = z > 0 ? Math.PI / 2 : -Math.PI / 2; f.position.set(0.95, 0, z * 0.02); S.add(f); }
  const hd = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), skin)); hd.scale.set(0.12, 0.11, 0.13); hd.position.x = -0.03; S.add(hd);
  for (const z of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 14), K.toon('#e9e4d8', '#8c877c'))); e.position.set(-0.03, 0.01, z * 0.1); S.add(e);
    const p = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.035, 20), K.toon('#101316', '#000000'))); p.position.set(0, 0, z * 0.051); p.rotation.y = z > 0 ? 0 : Math.PI; e.add(p); }
  // 8 arms (1.2 mantle) + 2 feeding tentacles (3.5 mantle) round the head, each a bone chain along -x
  const A = [], N = 10;
  for (let i = 0; i < N; i++) { const tent = i >= 8, a = tent ? (i === 8 ? -0.5 : 0.5) : (i / 8) * Math.PI * 2 + 0.4;
    const base = new THREE.Group(); base.position.set(-0.12, Math.cos(a) * 0.07, Math.sin(a) * 0.07); base.userData = { a }; S.add(base);
    const L = tent ? 3.5 : 1.2, r0 = tent ? 0.018 : 0.035;
    const C = chain(base, skin, { n: 10, len: L, seg: 60, rad: 10, prof: s => { const club = tent && s > 0.82 ? 1 + 1.4 * Math.sin((s - 0.82) / 0.18 * Math.PI) : 1; const r = (r0 * (1 - 0.85 * s) + 0.002) * club; return [r, r]; } });
    A.push({ base, bones: C.bones, a, tent, ph: i * 1.7 }); }
  const POSE = {
    trail: { spread: 0.08, curl: 0.0, wave: 0.06 },      // streaming behind while it swims
    spread: { spread: 0.7, curl: 0.25, wave: 0.1 },      // display / reaching
    curl: { spread: 0.35, curl: 1.0, wave: 0.05 },        // wrapping round something
  };
  const M = { root, len, arms(t, pose = 'trail') { const P = typeof pose === 'string' ? POSE[pose] || POSE.trail : pose;
    for (const r of A) { const sp = r.tent ? P.spread * 0.5 : P.spread; r.base.rotation.set(0, Math.sin(r.a) * sp, -Math.cos(r.a) * sp);
      r.bones.forEach((b, i) => { if (!i) return; const w = (P.wave ?? 0.06) * Math.sin(t * 2.2 - i * 0.6 + r.ph), c = (P.curl ?? 0) * 0.22;
        b.rotation.set(0, w * Math.sin(r.a + 1) + c * Math.sin(r.a), w * Math.cos(r.a + 1) - c * Math.cos(r.a)); }); } } };
  M.arms(0); return M;
}
