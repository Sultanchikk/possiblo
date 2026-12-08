// PLACEHOLDER until lib/tribe.js lands (owner c3). Signature from docs/ASSETS.md:
//   tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman') -> {root, J, set, face(E), ground}
// Rough stand-in: capsule body on a bone skeleton (same bone names as kirito.js), sphere head with a painted face. Sizes/colours from c3's cast.
// Faces +Z, root between the feet. E = {open, smile, brow, look:[x,y], blink, tense, cry}.
import * as K from '/core/kit.js'; const { THREE } = K;
const CAST = {
  nalu: { h: 1.0, w: 1.12, skin: '#6b4632', skinS: '#33201c', hair: '#c9c3bb', beard: '#d6d0c8', cloth: '#5a4636' },
  toa: { h: 0.8, w: 1.0, skin: '#3f2a22', skinS: '#1d1212', hair: '#16100e', cloth: '#6b5a44', kid: 1 },
  kai: { h: 1.02, w: 1.15, skin: '#553829', skinS: '#281917', hair: '#1a1210', beard: '#2a1d18', cloth: '#4e3d2f' },
  pipi: { h: 0.62, w: 1.0, skin: '#4b3226', skinS: '#221514', hair: '#18110f', cloth: '#6b5a44', kid: 1 },
  old_woman: { h: 0.9, w: 0.95, skin: '#5e3f2e', skinS: '#2d1d19', hair: '#e4e0da', cloth: '#5c5246' },
  warrior: { h: 0.98, w: 1.1, skin: '#5a3b2b', skinS: '#2a1a17', hair: '#17100e', cloth: '#4e3d2f' },
};
function drawFace(g, S, c, E) {
  g.clearRect(0, 0, S, S); g.save(); g.scale(S / 2, -S / 2); g.translate(1, -1); const ink = '#1a0e0c', o = E.open || 0, sm = E.smile || 0, br = E.brow || 0, [lx, ly] = E.look || [0, 0], bl = E.blink || 0;
  const L = (pts, w, col = ink) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  for (const s of [-1, 1]) { const cx = s * 0.3, cy = 0.05;
    if (bl > 0.5) L([[cx - 0.13, cy], [cx, cy - 0.04], [cx + 0.13, cy]], 0.04);
    else { g.fillStyle = '#f4ece4'; g.beginPath(); g.ellipse(cx, cy, 0.14, 0.1, 0, 0, 7); g.fill(); g.fillStyle = '#2a1810'; g.beginPath(); g.arc(cx + lx * 0.05, cy + ly * 0.04, 0.07, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + lx * 0.05 + 0.025, cy + ly * 0.04 + 0.03, 0.02, 0, 7); g.fill(); L([[cx - 0.14, cy + 0.02], [cx, cy + 0.1], [cx + 0.14, cy + 0.03]], 0.03); }
    L([[cx - s * 0.16, cy + 0.2 + br * 0.05 - (E.tense || 0) * 0.04 * s * 0], [cx + s * 0.14, cy + 0.2 + br * 0.08]], 0.05, c.hair);
    if (E.cry) L([[cx, cy - 0.12], [cx + 0.01, cy - 0.3]], 0.025, 'rgba(200,230,255,0.9)'); }
  L([[0.02, 0.0], [0.07, -0.16], [0.0, -0.2]], 0.025, 'rgba(26,14,12,0.6)');
  if (o > 0.08) { g.fillStyle = '#3a1410'; g.beginPath(); g.ellipse(0, -0.38, 0.12, 0.03 + o * 0.08, 0, 0, 7); g.fill(); } else L([[-0.13, -0.36 + sm * 0.04], [0, -0.38 - sm * 0.03], [0.13, -0.36 + sm * 0.04]], 0.03);
  g.restore();
}
export function tribesman(scene, kind = 'warrior', opts = {}) {
  const c = Object.assign({}, CAST[kind] || CAST.warrior, opts), u = 1.55 * c.h, w = c.w;
  const skin = K.toon(c.skin, c.skinS, { edge: 0.42 }), cloth = K.toon(c.cloth, '#1e1610'), hairM = K.toon(c.hair, '#0a0606');
  const names = { hips: [null, [0, 0.53, 0]], spine: ['hips', [0, 0.6, 0]], chest: ['spine', [0, 0.72, 0]], neck: ['chest', [0, 0.84, 0]], head: ['neck', [0, 0.88, 0]] };
  for (const s of [-1, 1]) { const L = s < 0 ? 'L' : 'R'; Object.assign(names, { ['sh' + L]: ['chest', [s * 0.13 * w, 0.82, 0]], ['el' + L]: ['sh' + L, [s * 0.16 * w, 0.64, 0]], ['wr' + L]: ['el' + L, [s * 0.17 * w, 0.48, 0]],
    ['hip' + L]: ['hips', [s * 0.07 * w, 0.52, 0]], ['kn' + L]: ['hip' + L, [s * 0.075 * w, 0.28, 0]], ['an' + L]: ['kn' + L, [s * 0.075 * w, 0.04, 0]] }); }
  const J = {}, root = new THREE.Group(); scene.add(root);
  for (const [n, [p, pos]] of Object.entries(names)) { const b = new THREE.Group(); J[n] = b; const pp = p ? names[p][1] : [0, 0, 0]; b.position.set((pos[0] - pp[0]) * u, (pos[1] - pp[1]) * u, (pos[2] - pp[2]) * u); (p ? J[p] : root).add(b); }
  const mesh = (geo, mat, par, pos = [0, 0, 0]) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...pos); par.add(m); return m; };
  const seg = (a, b, r, mat) => { const pa = names[a][1], pb = names[b][1], L = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) * u; const m = mesh(new THREE.CapsuleGeometry(r * u, L, 6, 12), mat, J[a]);
    const d = new THREE.Vector3(pb[0] - pa[0], pb[1] - pa[1], 0).normalize(); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); m.position.copy(d.multiplyScalar(L / 2)); };
  mesh(new THREE.CapsuleGeometry(0.09 * u * w, 0.12 * u, 6, 16), skin, J.chest, [0, 0.0, 0]).scale.set(1.25, 1, 0.8); mesh(new THREE.CapsuleGeometry(0.08 * u * w, 0.06 * u, 6, 14), cloth, J.hips, [0, 0.0, 0]).scale.set(1.15, 1, 0.85);
  for (const L of ['L', 'R']) { seg('sh' + L, 'el' + L, 0.032 * w, skin); seg('el' + L, 'wr' + L, 0.027 * w, skin); mesh(new THREE.SphereGeometry(0.035 * u, 10, 8), skin, J['wr' + L], [0, -0.03 * u, 0]);
    seg('hip' + L, 'kn' + L, 0.045 * w, skin); seg('kn' + L, 'an' + L, 0.036 * w, skin); mesh(new THREE.BoxGeometry(0.06 * u, 0.03 * u, 0.13 * u), skin, J['an' + L], [0, -0.025 * u, 0.04 * u]); }
  mesh(new THREE.CylinderGeometry(0.03 * u, 0.035 * u, 0.06 * u, 10), skin, J.neck, [0, 0.02 * u, 0]);
  const fc = document.createElement('canvas'); fc.width = fc.height = 256; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const hr = (c.kid ? 0.085 : 0.075) * u * (c.kid ? 1.25 : 1);
  const headM = K.toon(c.skin, c.skinS, { edge: 0.42, uniforms: { uF: { value: ft } }, decl: 'uniform sampler2D uF;', post: `{ vec3 lp = normalize(vOP); if (lp.z > 0.2) { vec4 fc = texture(uF, lp.xy * 0.62 + 0.5); col = mix(col, fc.rgb, fc.a * smoothstep(0.2, 0.45, lp.z)); } }` });
  headM.vertexShader = headM.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vOP;').replace('vUv = uv;', 'vUv = uv; vOP = position;'); headM.fragmentShader = headM.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vOP;');
  const head = mesh(new THREE.SphereGeometry(hr, 32, 24), headM, J.head, [0, hr * 0.9, 0.0]); head.scale.set(0.92, 1.05, 0.98);
  const hair = mesh(new THREE.SphereGeometry(hr * 1.04, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.38), hairM, J.head, [0, hr * 1.0, -hr * 0.12]); hair.rotation.x = -0.55;
  if (c.beard) { const bd = mesh(new THREE.SphereGeometry(hr * 0.7, 16, 12, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), K.toon(c.beard, '#3a3430'), J.head, [0, hr * 0.75, hr * 0.32]); bd.scale.set(1, 1.1, 0.8); }
  mesh(new THREE.CylinderGeometry(0.1 * u * w, 0.12 * u * w, 0.1 * u, 14), cloth, J.hips, [0, -0.03 * u, 0]);
  let E0 = ''; const face = (E = {}) => { const k = JSON.stringify(E); if (k === E0) return; E0 = k; drawFace(fc.getContext('2d'), 256, c, E); ft.needsUpdate = true; }; face({});
  const set = (P = {}) => { for (const [k, v] of Object.entries(P)) if (J[k]) J[k].rotation.set(v[0] || 0, v[1] || 0, v[2] || 0); };
  const ground = (gy = 0) => { root.updateMatrixWorld(true); let lo = 1e9; for (const n of ['anL', 'anR']) { const p = new THREE.Vector3(); J[n].getWorldPosition(p); lo = Math.min(lo, p.y - 0.04 * u); } root.position.y += gy - lo; root.updateMatrixWorld(true); };
  return { root, J, set, face, ground, head, u };
}
