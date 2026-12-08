// c8 COPY of lib/c2/people.js (owner c2) with one change: opts.tailored (used for the CEO) makes the suit less puffy:
// smaller smooth-union blend radii (no webbing under the arms), slimmer sleeves and trousers, smaller shoulder pads. See docs/requests/c8.md.
// Chunk 2 adults: Mom, Dad, the CEO (also exported via lib/ceo.js for c7/c8), the two men. Full skinned body (clothes painted by region)
// + the close-up head from human.js (face decal, hair shell, lip-sync) re-parented onto the neck bone. Root = between the feet, facing +z.
import * as K from '/core/kit.js'; import * as S from '/scenes/lib/sdf.js'; import { person } from '/scenes/lib/c2/human_c2.js'; import { rig, regionMat, hand, add, lerp3 } from '/scenes/lib/c2/body.js'; const { THREE } = K;

export const C2CAST = {
  dad: { head: { skin: '#7a4e36', skinS: '#4e2f26', skinM: '#653f2e', hair: '#16110f', hairS: '#070505', iris: '#2a1a12', hairStyle: 'crop', beard: 1, beardCol: '#1a1311', age: 0, brow: 0.03 },
         pal: { top: ['#4f6b55', '#26382c'], trim: ['#d9d4c8', '#8c877c'], pants: ['#55524e', '#2a2826'], skin: ['#7a4e36', '#4e2f26'], shoe: ['#3a2a20', '#1a120d'] },
         glasses: true, h: 1.0, wide: 1.06 },
  mom: { head: { skin: '#b98060', skinS: '#8a5a4a', skinM: '#9e6a52', hair: '#1c1412', hairS: '#0a0706', iris: '#2b1b12', hairStyle: 'crop', beard: 0, age: 0, brow: 0.016, fem: 1 },
         pal: { top: ['#8c3a4a', '#4c1a28'], trim: ['#e8d9c8', '#9a8a7a'], pants: ['#2f3446', '#171a24'], skin: ['#b98060', '#8a5a4a'], shoe: ['#2a2224', '#120e10'] },
         bun: true, h: 0.95, wide: 0.92 },
  ceo: { head: { skin: '#d3a48a', skinS: '#a07466', skinM: '#b78878', hair: '#c9c6c2', hairS: '#7d7a80', iris: '#5d6a74', hairStyle: 'crop', beard: 0, age: 1, brow: 0.026 },
         pal: { top: ['#b9bcc2', '#5f636e'], trim: ['#f1efe9', '#a3a3a8'], pants: ['#b9bcc2', '#5f636e'], skin: ['#d3a48a', '#a07466'], shoe: ['#1c1a1c', '#0a090a'], tie: ['#3a1622', '#1a0810'] },
         suit: true, h: 0.98, wide: 1.0 },
  man1: { head: { skin: '#a8765c', skinS: '#7a5452', skinM: '#8a5d55', hair: '#1a1414', hairS: '#0a0708', iris: '#2a1d14', hairStyle: 'crop', beard: 1, beardCol: '#2a2222', age: 0, brow: 0.03 },
          pal: { top: ['#2b2d33', '#121317'], trim: ['#3a3d44', '#1a1b1f'], pants: ['#24262b', '#0f1013'], skin: ['#a8765c', '#7a5452'], shoe: ['#141414', '#060606'] }, h: 1.03, wide: 1.1 },
  man2: { head: { skin: '#c99272', skinS: '#a06e6a', skinM: '#a8766c', hair: '#3a2a20', hairS: '#160f0b', iris: '#3a3a3a', hairStyle: 'short', beard: 0, age: 0, brow: 0.026 },
          pal: { top: ['#33302c', '#161412'], trim: ['#4a463f', '#211e1a'], pants: ['#26272b', '#0f1013'], skin: ['#c99272', '#a06e6a'], shoe: ['#141414', '#060606'] }, h: 1.0, wide: 1.04 },
};

function skeleton(h, wd) {
  const Y = y => y * h, X = x => x * wd;
  const J = { hips: [null, [0, Y(0.98), 0]], spine: ['hips', [0, Y(1.12), 0]], chest: ['spine', [0, Y(1.3), 0]], neck: ['chest', [0, Y(1.48), -0.01]] };
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    J['sh' + L] = ['chest', [s * X(0.185), Y(1.42), -0.01]]; J['el' + L] = ['sh' + L, [s * X(0.215), Y(1.14), -0.02]]; J['wr' + L] = ['el' + L, [s * X(0.23), Y(0.89), 0.0]];
    J['hip' + L] = ['hips', [s * X(0.095), Y(0.93), 0]]; J['kn' + L] = ['hip' + L, [s * X(0.1), Y(0.51), 0.01]]; J['an' + L] = ['kn' + L, [s * X(0.105), Y(0.09), -0.01]];
    J['toe' + L] = ['an' + L, [s * X(0.11), Y(0.025), 0.15]]; }
  return J;
}
function prims(J, wd, fem, tl = false) {
  const kk = tl ? 0.45 : 1, rr = tl ? 0.88 : 1;   // tailored: tighter joins, slimmer limbs
  const LB = b => /^(sh|el|hip|kn)/.test(b);   // limbs only: the torso keeps its smooth blends
  const P = [], E = (c, r, b, k = 0.04, rot) => P.push(S.ellipsoid(c, r, b, k, rot)), C = (a, b, r0, r1, bone, k = 0.03) => P.push(S.cone(a, b, r0 * (LB(bone) ? rr : 1), r1 * (LB(bone) ? rr : 1), bone, k * (LB(bone) ? kk : 1))), w = n => J[n][1];
  const hy = J.hips[1][1], cy = J.chest[1][1], ny = J.neck[1][1];
  E([0, hy, 0], [0.16 * wd * (fem ? 1.08 : 1), 0.11, 0.11], 'hips', 0.06);
  E([0, J.spine[1][1], 0.005], [0.14 * wd * (fem ? 0.88 : 1), 0.11, 0.1], 'spine', 0.08);
  E([0, cy, -0.005], [0.175 * wd, 0.15, 0.11], 'chest', 0.08);
  if (fem) for (const s of [-1, 1]) E([s * 0.06, cy - 0.01, 0.07], [0.06, 0.055, 0.05], 'chest', 0.05);
  for (const s of [-1, 1]) E([s * 0.11 * wd, ny - 0.07, -0.015], [0.085 * wd, 0.04, 0.07], 'chest', 0.06, [0, 0, s * -0.25]);   // trapezius / shoulder line
  C([0, ny - 0.08, -0.01], [0, ny + 0.0, -0.005], 0.05, 0.045, 'neck', 0.03);                                                  // collar / neck base
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    E(add(w('sh' + L), [s * 0.01, -0.03, 0]), [0.052 * wd * rr, 0.055 * rr, 0.056 * rr], 'sh' + L, 0.035);
    C(w('sh' + L), w('el' + L), 0.055 * wd, 0.045 * wd, 'sh' + L, 0.03); C(w('el' + L), w('wr' + L), 0.044 * wd, 0.034 * wd, 'el' + L, 0.025);
    C(w('hip' + L), w('kn' + L), 0.085 * wd, 0.062 * wd, 'hip' + L, 0.04); C(w('kn' + L), w('an' + L), 0.058 * wd, 0.045 * wd, 'kn' + L, 0.03);
    E(add(w('an' + L), [0, -0.035, 0.0]), [0.045, 0.045, 0.06], 'an' + L, 0.03); C(add(w('an' + L), [0, -0.05, 0.02]), add(w('toe' + L), [0, 0.0, -0.02]), 0.042, 0.04, 'an' + L, 0.03);
    E(add(w('toe' + L), [0, 0.0, -0.01]), [0.045, 0.03, 0.05], 'toe' + L, 0.03); }
  return P;
}

/** build an adult. kind: 'dad'|'mom'|'ceo'|'man1'|'man2'. returns {root, J, set, head (human.js head group), face(E), p (person), setHand(L, opts)} */
export function adult(scene, kind, opts = {}) {
  const c = typeof kind === 'string' ? C2CAST[kind] : kind, h = c.h, wd = c.wide, J0 = skeleton(h, wd), R = rig(J0); scene.add(R.root);
  const P = c.pal, pal = [P.top, P.trim, P.pants, P.skin, P.shoe, P.tie || P.trim];
  const y = n => J0[n][1][1].toFixed(4);
  const reg = `float ax = abs(b.x);
    if (b.y < ${(0.11 * h).toFixed(3)}) return 4;                                                  // shoes
    if (ax > ${(0.205 * wd).toFixed(3)} && b.y < ${(+y('wrL') + 0.035).toFixed(3)} && b.y > ${(0.8 * h).toFixed(3)}) return 3;   // wrist skin
    if (ax > ${(0.205 * wd).toFixed(3)} && b.y < ${(+y('wrL') + 0.06).toFixed(3)} && b.y > ${(0.8 * h).toFixed(3)}) return 1;    // cuff
    float wy = ${(0.995 * h).toFixed(3)};
    ${c.suit ? `if (b.y > wy && b.z > 0.04 && b.y > ${(1.2 * h).toFixed(3)}) { float v = (b.y - ${(1.2 * h).toFixed(3)}) * 0.38 + 0.01; if (ax < v) { if (ax < 0.014 && b.y < ${(1.455 * h).toFixed(3)}) return 5; return 1; } }
      if (b.y > wy - 0.16 && b.y < wy && ax < ${(0.19 * wd).toFixed(3)}) { if (b.z > 0.06 && abs(b.x - 0.004) < 0.004) return 1; return 0; }` : ''}
    if (b.y > ${(1.465 * h).toFixed(3)} && ax < 0.06) return 1;                                     // collar
    if (b.y > wy) return 0;                                                                         // top
    if (b.y > wy - 0.025 && ax < ${(0.19 * wd).toFixed(3)}) return ${c.suit ? 0 : 1};              // belt / hem
    return 2;`;
  const mat = regionMat(pal, reg, '', { rim: '#ffd9b0' }); const ID = 700 + Math.floor(Math.random() * 90);
  R.skinned(S.build(prims(J0, wd, !!c.bun, !!opts.tailored), R.names, { cell: 0.009, pad: 0.03 }), mat, ID);
  // head from human.js, moved onto the neck bone
  const p = person(scene, 'operator', Object.assign({}, c.head, { headset: false, boards: false })); const head = p.head;
  p.torso.remove(head); scene.remove(p.root); R.bones.neck.add(head); head.position.set(0, 0.095, 0.012); head.scale.setScalar(opts.headScale || 1);
  if (c.bun) { const hm = K.toon(c.head.hair, c.head.hairS, { edge: 0.5 }); const bun = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 14), hm)); bun.position.set(0, 0.1, -0.11); bun.scale.set(1, 0.9, 0.85); head.add(bun);
    const tie = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 16), K.toon('#b23a3a', '#6a1a1a'))); tie.position.set(0, 0.1, -0.075); tie.rotation.x = 0.3; head.add(tie);
    for (const s of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), K.toon('#e8c878', '#8a6a30'))); e.position.set(s * 0.083, 0.03, 0.0); head.add(e); } }
  if (c.glasses) { const gm = K.toon('#1a1414', '#0a0808'); for (const s of [-1, 1]) { const r = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.023, 0.0025, 6, 24), gm)); r.scale.set(1.15, 0.85, 1); r.position.set(s * 0.031, 0.058, 0.098); head.add(r);
      const arm = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.003, 0.1), gm)); arm.position.set(s * 0.058, 0.062, 0.05); head.add(arm); }
    const br = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.003, 0.003), gm)); br.position.set(0, 0.062, 0.1); head.add(br); }
  // hands
  const skinM = K.toon(c.head.skin, c.head.skinS, { mid: c.head.skinM, edge: 0.42, post: `{ vec3 V = normalize(cameraPosition - vWPos); float fr = 1.0 - max(dot(N, V), 0.0); if (fr > 0.8 && dot(N, uSunL) > -0.1) col = mix(col, vec3(1.0, 0.85, 0.65), 0.25); }` });
  const mk = (L, o) => { const s = L === 'R' ? 1 : -1; const hh = hand(skinM, Object.assign({ s, sc: 1.0 * wd }, o)); const g = new THREE.Group(); g.add(hh); g.rotation.y = -s * Math.PI / 2; R.bones['wr' + L].add(g); return g; };
  const H = { L: mk('L', (opts.hands || {}).L || {}), R: mk('R', (opts.hands || {}).R || {}) };
  const setHand = (L, o) => { H[L].parent.remove(H[L]); H[L] = mk(L, o); return H[L]; };
  const ground = (gy = 0) => { R.root.updateMatrixWorld(true); let lo = 1e9; for (const n of ['anL', 'anR']) { const v = new THREE.Vector3(); R.bones[n].getWorldPosition(v); lo = Math.min(lo, v.y - 0.09 * h); } R.root.position.y += gy - lo; R.root.updateMatrixWorld(true); };
  return { root: R.root, J: R.bones, set: R.set, head, face: p.face, p, H, setHand, ground, skinM, mat, c };
}

export const ADULT_POSES = {
  stand: { shL: [0, 0, -0.06], shR: [0, 0, 0.06], elL: [0.12, 0, 0], elR: [0.12, 0, 0] },
  // sitting on a chair (seat ~0.47 m): thighs forward, shins down
  sit: { hipL: [-1.5, 0, -0.06], hipR: [-1.5, 0, 0.06], knL: [1.5, 0, 0], knR: [1.5, 0, 0], shL: [-0.5, 0, -0.05], shR: [-0.5, 0, 0.05], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0] },
  type: { spine: [0.12, 0, 0], neck: [0.1, 0, 0], hipL: [-1.5, 0, -0.06], hipR: [-1.5, 0, 0.06], knL: [1.5, 0, 0], knR: [1.5, 0, 0], shL: [-0.75, 0, 0.18], shR: [-0.75, 0, -0.18], elL: [-0.85, 0, 0], elR: [-0.85, 0, 0] },
};
