// PLACEHOLDER for lib/creatures.js (owner c4, docs/ASSETS.md row "Megalodon Biscuit, giant squid", status planned).
// Same signatures:  megalodon(scene) -> {root, jaw(open 0..1), swim(t), tail}   squid(scene) -> {root, arms(t, pose)}
// Extra (c7 only, safe to ignore): megalodon().eyes(open 0..1), squid().tips -> Object3D[] (arm tips for attaching).
// Made by c7: rough shapes from scaled primitives, toon materials. Swap the import to /scenes/lib/creatures.js when c4 marks it ready.
import * as K from '/core/kit.js'; const { THREE } = K;
const tag = m => { K.tagMesh(m); return m; };
const ell = (r, sx, sy, sz, mat, seg = 24) => { const m = tag(new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg / 2)), mat)); m.scale.set(sx, sy, sz); return m; };

/** Biscuit: a ~16 m megalodon, nose toward +z, belly down. root origin at the body centre. */
export function megalodon(scene) {
  const M = { back: K.toon('#5b6f80', '#1a232c', { mid: '#3a4a58' }), belly: K.toon('#d6dde2', '#6d7b86', { mid: '#a9b4bc' }), mouth: K.toon('#5a1f26', '#1c0709'),
    teeth: K.toon('#f3efe2', '#9a9482'), eye: K.toon('#0b0e12', '#000000'), shine: K.toon('#9fd0ff', '#4a7aa8') };
  const root = new THREE.Group(); scene.add(root); const body = new THREE.Group(); root.add(body);
  // trunk: a long ellipsoid, white belly underneath, two gill-slit rows
  const trunk = ell(1, 2.1, 2.0, 7.2, M.back, 40); body.add(trunk);
  const bel = ell(1, 1.95, 1.55, 6.6, M.belly, 36); bel.position.set(0, -0.55, 0.3); body.add(bel);
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const g = tag(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.3, 0.12), M.eye)); g.position.set(s * 1.98, -0.1, 3.3 - i * 0.45); g.rotation.z = s * 0.2; body.add(g); }
  // head + snout
  const head = new THREE.Group(); head.position.set(0, 0.0, 5.2); body.add(head);
  const sn = ell(1, 1.55, 1.4, 2.6, M.back, 32); sn.position.set(0, 0.15, 0.9); head.add(sn);
  const snb = ell(1, 1.45, 1.0, 2.3, M.belly, 28); snb.position.set(0, -0.35, 0.9); head.add(snb);
  // eyes with lids (eyes(open) scales the lid opening); a faint cold highlight so they read in the dark, no glow
  const eyes = []; for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * 1.25, 0.95, 0.9); e.rotation.set(-0.5, s * 0.8, 0); head.add(e);
    e.add(ell(0.34, 1, 1, 0.6, M.eye, 16)); const hl = ell(0.09, 1, 1, 0.5, M.shine, 8); hl.position.set(s * 0.05, 0.09, 0.14); e.add(hl);
    const lid = ell(0.38, 1.05, 1, 0.75, M.back, 16); lid.position.z = 0.02; e.add(lid); eyes.push({ e, lid, hl }); }
  // jaw: hinged under the head; mouth interior + two rows of teeth
  const jawG = new THREE.Group(); jawG.position.set(0, -0.55, -0.2); head.add(jawG);
  const jw = ell(1, 1.6, 0.55, 2.2, M.belly, 28); jw.position.set(0, -0.25, 1.4); jawG.add(jw);
  const mouth = ell(1, 1.45, 0.7, 1.9, M.mouth, 24); mouth.position.set(0, -0.05, 1.0); head.add(mouth);
  const tooth = new THREE.ConeGeometry(0.11, 0.38, 6);
  for (let i = 0; i < 15; i++) { const a = -1.25 + 2.5 * i / 14, x = Math.sin(a) * 1.35, z = 1.0 + Math.cos(a) * 1.85;
    const tu = tag(new THREE.Mesh(tooth, M.teeth)); tu.position.set(x, -0.45, z); tu.rotation.x = Math.PI; head.add(tu);
    const tl = tag(new THREE.Mesh(tooth, M.teeth)); tl.position.set(x * 0.95, 0.05, z - 0.6 + 0.6); jawG.add(tl); }
  // fins
  const fin = (w, h, mat) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(w * 0.15, h * 0.75, w * 0.75, h); sh.quadraticCurveTo(w * 0.55, h * 0.45, w, 0); sh.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: false }); g.translate(-w * 0.5, 0, -0.11); return tag(new THREE.Mesh(g, mat)); };
  const dorsal = fin(3.0, 3.2, M.back); dorsal.rotation.y = -Math.PI / 2; dorsal.position.set(0, 1.7, 0.6); body.add(dorsal);
  for (const s of [-1, 1]) { const p = fin(2.4, 3.6, M.back); p.position.set(s * 1.6, -0.9, 2.0); p.rotation.set(0, -Math.PI / 2, s * 1.9); p.rotateX(-0.5); body.add(p); }
  // tail: two segments + crescent caudal fin, swings in swim(t)
  const tail = new THREE.Group(); tail.position.set(0, 0.1, -5.6); body.add(tail);
  const ped = ell(1, 1.15, 1.25, 3.4, M.back, 24); ped.position.z = -2.0; tail.add(ped);
  const tail2 = new THREE.Group(); tail2.position.z = -4.6; tail.add(tail2);
  const cu = fin(2.6, 4.6, M.back); cu.rotation.set(0, Math.PI / 2, 0); cu.rotateZ(-0.35); cu.position.set(0, 0, -0.6); tail2.add(cu);
  const cl = fin(2.2, 3.4, M.back); cl.rotation.set(0, Math.PI / 2, Math.PI); cl.rotateZ(0.45); cl.position.set(0, -0.1, -0.5); tail2.add(cl);
  const jaw = (o = 0) => { jawG.rotation.x = o * 0.75; };
  const swim = t => { const w = Math.sin(t * 2.2); tail.rotation.y = w * 0.18; tail2.rotation.y = Math.sin(t * 2.2 - 0.9) * 0.35; head.rotation.y = -w * 0.04; };
  const eyesOpen = (o = 1) => { for (const { lid, hl } of eyes) { lid.scale.set(1.05, Math.max(0.02, 1 - o), 1); lid.position.y = 0.16 * o; hl.visible = o > 0.3; } };
  jaw(0); swim(0); eyesOpen(1);
  return { root, jaw, swim, tail, eyes: eyesOpen, head, body, eyeParts: eyes, M };
}

/** a giant squid, ~14 m with arms: mantle toward +y when upright; arms hang toward -y. arms(t, pose) pose = 'idle' | 'reach' | {curl, spread, wave} */
export function squid(scene) {
  const M = { skin: K.toon('#c4544a', '#4a1414', { mid: '#8e2f2c' }), under: K.toon('#e6a090', '#7a3a32'), eye: K.toon('#0d0a0c', '#000000'), ring: K.toon('#f4e3c8', '#8a7a60') };
  const root = new THREE.Group(); scene.add(root);
  const mantle = ell(1, 1.3, 3.6, 1.3, M.skin, 32); mantle.position.y = 4.2; root.add(mantle);
  for (const s of [-1, 1]) { const f = ell(1, 1.4, 1.0, 0.18, M.skin, 16); f.position.set(s * 1.0, 7.2, 0); f.rotation.z = s * 0.6; root.add(f); }
  const head = ell(1, 1.15, 1.0, 1.15, M.under, 24); head.position.y = 0.4; root.add(head);
  for (const s of [-1, 1]) { const e = ell(0.38, 1, 1, 0.5, M.eye, 16); e.position.set(s * 1.0, 0.6, 0.35); e.rotation.y = s * 0.9; root.add(e); }
  // 8 arms + 2 long tentacles: chains of segment groups
  const chains = [], tips = []; const SEG = 12;
  for (let i = 0; i < 10; i++) { const long = i >= 8, a = (i / 8) * Math.PI * 2 + (long ? 0.4 : 0), base = new THREE.Group();
    base.position.set(Math.cos(a) * 0.75, -0.3, Math.sin(a) * 0.75); base.rotation.y = -a + Math.PI / 2; root.add(base);
    const len = long ? 0.75 : 0.5, segs = []; let par = base;
    for (let k = 0; k < SEG; k++) { const g = new THREE.Group(); g.position.y = k === 0 ? 0 : -len; par.add(g); const r = (long ? 0.2 : 0.32) * (1 - k / SEG * 0.8);
      const c = tag(new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 3, 8), k % 3 === 2 ? M.under : M.skin)); c.position.y = -len / 2; g.add(c); segs.push(g); par = g; }
    const tip = new THREE.Object3D(); tip.position.y = -len; par.add(tip); tips.push(tip); chains.push({ segs, a, long }); }
  const arms = (t = 0, pose = 'idle') => { const P = typeof pose === 'object' ? pose : pose === 'reach' ? { curl: 0.15, spread: 0.9, wave: 0.15 } : { curl: 0.3, spread: 0.35, wave: 0.35 };
    chains.forEach((c, i) => c.segs.forEach((g, k) => { const ph = t * 1.6 + i * 0.7 - k * 0.35;
      g.rotation.set(k === 0 ? -P.spread : (P.curl + (P.curlArr ? P.curlArr[i] : 0)) * (k / SEG + 0.3) * 0.45 + Math.sin(ph) * P.wave * 0.25, 0, Math.cos(ph * 0.8) * P.wave * 0.12); })); };
  arms(0);
  return { root, arms, tips, chains, mantle };
}
