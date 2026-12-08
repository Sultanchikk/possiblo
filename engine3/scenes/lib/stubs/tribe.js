// PLACEHOLDER (c5 stub) for lib/tribe.js (owner c3). Same signature as docs/ASSETS.md:
//   tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman') -> {root, J, set(pose), face(E), ground(y)}
// Rough shapes: rigid capsules on a skeleton with the same bone names as lib/kirito.js (hips spine chest neck head shL/R elL/R wrL/R
// hipL/R knL/R anL/R toeL/R), A-pose, faces +Z, feet at y = 0. Brown skin, loincloth / dress, hair cap. Any other kind = a generic adult.
import * as K from '/core/kit.js'; const { THREE } = K;
const KINDS = { nalu: { h: 1.6, hair: '#d6d0c8', beard: '#d6d0c8' }, kai: { h: 1.62, hair: '#1a1210' }, toa: { h: 1.3, hair: '#16100e', kid: 1 },
  pipi: { h: 1.05, hair: '#18110f', kid: 1 }, old_woman: { h: 1.45, hair: '#e4e0da', dress: 1 }, man: { h: 1.6, hair: '#17100e' }, woman: { h: 1.52, hair: '#1a1210', dress: 1 }, kid: { h: 1.15, hair: '#16100e', kid: 1 } };
export function tribesman(scene, kind = 'man') {
  const c = KINDS[kind] || KINDS.man, u = c.h / 4.1, kid = c.kid ? 1.15 : 1;
  const skin = K.toon('#5a3b2b', '#2a1a17', { mid: '#402a20' }), cloth = K.toon(c.dress ? '#6e5b47' : '#4e3d2f', '#251c15'), hair = K.toon(c.hair, '#0a0706');
  const P = { hips: [null, [0, 2.0, 0]], spine: ['hips', [0, 2.35, 0]], chest: ['spine', [0, 2.8, 0]], neck: ['chest', [0, 3.3, 0]], head: ['neck', [0, 3.5, 0]], headTop: ['head', [0, 4.3, 0]] };
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R';
    P['sh' + L] = ['chest', [s * 0.62, 3.2, 0]]; P['el' + L] = ['sh' + L, [s * 0.9, 2.45, 0]]; P['wr' + L] = ['el' + L, [s * 1.05, 1.75, 0.05]]; P['fi' + L] = ['wr' + L, [s * 1.1, 1.45, 0.05]];
    P['hip' + L] = ['hips', [s * 0.28, 1.9, 0]]; P['kn' + L] = ['hip' + L, [s * 0.3, 1.0, 0.02]]; P['an' + L] = ['kn' + L, [s * 0.31, 0.2, 0]]; P['toe' + L] = ['an' + L, [s * 0.33, 0.05, 0.38]]; }
  const J = {}, root = new THREE.Group(); scene.add(root);
  for (const n in P) { J[n] = new THREE.Bone(); }
  for (const n in P) { const [par, p] = P[n], pp = par ? P[par][1] : [0, 0, 0]; J[n].position.set((p[0] - pp[0]) * u, (p[1] - pp[1]) * u, (p[2] - pp[2]) * u); (par ? J[par] : root).add(J[n]); }
  const R = { spine: 0.42, chest: 0.5, neck: 0.16, hips: 0.4 }, limb = n => /^(sh|hip)/.test(n) ? 0.2 : /^(el|kn)/.test(n) ? 0.16 : 0.12;
  for (const n in P) { const kids = Object.keys(P).filter(k => P[k][0] === n); for (const k of kids) { if (n === 'head') continue; const off = J[k].position, L = off.length(); if (L < 1e-3) continue;
      const r = (R[n] ?? limb(n)) * u * kid, g = new THREE.CapsuleGeometry(r, Math.max(0.001, L - r), 4, 12); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), off.clone().normalize()));
      J[n].add(K.tagMesh(new THREE.Mesh(g, skin))); } }
  // head with a simple painted face, hair cap, beard, clothes
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  // the canvas wraps the whole sphere: 1 px = 1.4 deg across, 0.7 deg down, so features are drawn half as wide as tall
  const face = (E = {}) => { const g = fc.getContext('2d'); g.fillStyle = '#5a3b2b'; g.fillRect(0, 0, 256, 256); const o = E.blink ? 0.15 : 1, lx = E.look ? E.look[0] * 2 : 0;
    for (const s of [-1, 1]) { g.fillStyle = '#6e6a65'; g.beginPath(); g.ellipse(128 + s * 13, 112, 6.5, 11 * o, 0, 0, 7); g.fill(); g.fillStyle = '#140c08'; g.beginPath(); g.ellipse(128 + s * 13 + lx, 113, 3, 6 * o, 0, 0, 7); g.fill();
      g.fillStyle = '#2a1914'; g.fillRect(128 + s * 13 - 7, 96 - (E.brow || 0) * 6, 14, 4); }
    g.fillStyle = '#1e100c'; const mo = E.open || 0; g.beginPath(); g.ellipse(128, 160, 8 + 2 * mo, 2 + 12 * mo, 0, 0, 7); g.fill(); ft.needsUpdate = true; };
  face();
  const hm = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.42 * u * (c.kid ? 1.12 : 1), 32, 20), K.toon('#ffffff', '#808080', { uniforms: { uF: { value: ft } }, decl: 'uniform sampler2D uF;', post: 'col *= texture(uF, vUv).rgb * 2.2;' })));
  hm.rotation.y = -Math.PI / 2; hm.position.y = 0.4 * u; J.head.add(hm);
  const cap = new THREE.SphereGeometry(0.45 * u * (c.kid ? 1.12 : 1), 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.45); const hc = K.tagMesh(new THREE.Mesh(cap, hair)); hc.position.y = 0.45 * u; hc.rotation.x = -0.25; J.head.add(hc);
  if (c.beard) { const sh = c.short, b = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.3 * u, 16, 10), K.toon(c.beard, c.short ? '#0c0806' : '#8b847f')));   // full = chief's beard; short = chin only, mouth stays visible
    if (sh) { b.scale.set(0.6, 0.32, 0.5); b.position.set(0, -0.02 * u, 0.3 * u); } else { b.scale.set(1, 1.2, 0.7); b.position.set(0, 0.12 * u, 0.25 * u); } J.head.add(b); }
  const wrap = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.46 * u, 0.5 * u, (c.dress ? 1.4 : 0.45) * u, 16), cloth)); wrap.position.y = (c.dress ? 0.3 : -0.05) * u; J.hips.add(wrap);
  const set = (pose = {}) => { for (const [k, v] of Object.entries(pose)) if (J[k] && Array.isArray(v)) J[k].rotation.set(v[0] || 0, v[1] || 0, v[2] || 0); };
  const ground = (y = 0) => { root.updateMatrixWorld(true); let lo = 1e9; for (const n of ['anL', 'anR', 'toeL', 'toeR']) { const p = new THREE.Vector3(); J[n].getWorldPosition(p); lo = Math.min(lo, p.y - 0.12 * u); } root.position.y += y - lo; root.updateMatrixWorld(true); };
  return { root, J, set, face, ground };
}
