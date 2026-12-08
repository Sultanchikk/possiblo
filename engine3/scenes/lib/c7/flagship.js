// c7 sailing flagship (the user chose a real ship for scenes D, F, G). Same contract as my old stub so every staged shot keeps working:
//   flagship(scene, opts) -> {root, bridge, props, deckY: 9, hw(z), sheer(z)}
// Local frame: bow at +z (stem at z = 58), transom at z = -55, beam 18 m (x = -9..9), keel y = -4, main deck y = 9 (rises to ~11 at the bow),
// waterline y = 0. The bridge group sits at (0, 9, -30): its window band is at bridge-local (0, 6.6, 6.05) = WIN in shipF.js (bridgeSet lines up).
// A Helix research/security vessel: dark navy hull with a red boot-top and a yellow sheer stripe, white deckhouse, funnel with a yellow band,
// mast with radar and radome, stern A-frame, foredeck crane, anchor windlass, containers, rails all round (posts every 1.8 m at x = +-8.4).
import * as K from '/core/kit.js'; const { THREE } = K;
const Z0 = -55, Z1 = 58, TOP = 9, KEEL = -4;
export const hw = z => z < 22 ? 9 : 9 * Math.sqrt(Math.max(0, 1 - ((z - 22) / (Z1 - 22)) ** 2));
export const sheer = z => z < 18 ? TOP : TOP + 2.2 * ((z - 18) / (Z1 - 18)) ** 2;
const bottom = z => z > 36 ? KEEL + 7 * ((z - 36) / (Z1 - 36)) ** 1.6 : z < -44 ? KEEL + 2.2 * ((-44 - z) / 11) ** 1.5 : KEEL;
function objMat(lit, shd, post, opts = {}) {             // toon material with object-space position available in post (vOPos)
  const m = K.toon(lit, shd, Object.assign({ post }, opts));
  m.vertexShader = m.vertexShader.replace('out vec2 vUv;', 'out vec2 vUv; out vec3 vOPos;').replace('vUv = uv;', 'vUv = uv; vOPos = position;');
  m.fragmentShader = m.fragmentShader.replace('in vec2 vUv;', 'in vec2 vUv; in vec3 vOPos;'); return m;
}
function hullGeo() {
  const NZ = 90, NK = 28, pos = [], idx = [], ring = [];
  for (let i = 0; i <= NZ; i++) { const z = Z0 + (Z1 - Z0) * i / NZ, w = Math.max(0.05, hw(z)), t = sheer(z), b = bottom(z);
    const n = z > 22 ? 2.2 + 3.8 * Math.max(0, 1 - (z - 22) / 30) : 6;                  // boxy midships, V toward the bow
    const r = []; for (let k = 0; k <= NK; k++) { const th = Math.PI * k / NK, c = Math.cos(th), s = Math.sin(th);
      const x = w * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y = t - (t - b) * Math.pow(s, 2 / n); r.push(pos.length / 3); pos.push(x, y, z); } ring.push(r); }
  for (let i = 0; i < NZ; i++) for (let k = 0; k < NK; k++) { const a = ring[i][k], b = ring[i][k + 1], c = ring[i + 1][k], d = ring[i + 1][k + 1]; idx.push(a, c, b, b, c, d); }
  // deck: strip between the two deck edges; transom: fan
  for (let i = 0; i < NZ; i++) { const a = ring[i][0], b = ring[i][NK], c = ring[i + 1][0], d = ring[i + 1][NK]; idx.push(a, b, c, b, d, c); }
  const cT = pos.length / 3; pos.push(0, (sheer(Z0) + bottom(Z0)) / 2, Z0); for (let k = 0; k < NK; k++) idx.push(cT, ring[0][k], ring[0][k + 1]); idx.push(cT, ring[0][NK], ring[0][0]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); return g;
}
export function flagship(scene, opts = {}) {
  const root = new THREE.Group(); scene.add(root);
  const hullM = objMat('#34404f', '#10151c', `{ float y = vOPos.y;
      if (y < 0.9) col *= vec3(2.3, 0.78, 0.6);                                    // red boot-top
      else if (y > 7.3 && y < 7.75) col *= vec3(3.6, 2.9, 0.75);                  // yellow sheer stripe
      if (abs(fract(y / 2.3) - 0.5) > 0.485 && y > 1.0 && y < 8.9) col *= 0.82; }`, { mid: '#232c38', edge: 0.5 });
  root.add(K.tagMesh(new THREE.Mesh(hullGeo(), hullM)));
  const M = { white: K.toon('#dedbd3', '#7c7a74', { mid: '#aeaba4' }), win: K.toon('#1c2630', '#070a0e'), glass: K.toon('#33485a', '#0f1820', { mid: '#1d2b38', edge: 0.7 }),
    deck: K.toon('#545c66', '#1c2128', { mid: '#3a414a' }), rail: K.toon('#d3d0c8', '#5c5a55'), dark: K.toon('#2b3038', '#0c0e11'), yellow: K.toon('#e0ac2a', '#6e4c0c', { mid: '#b5861c' }),
    red: K.toon('#b23a2c', '#4a1410'), orange: K.toon('#e8762a', '#7a3410'), chrome: K.toon('#c9d2da', '#55606a'), lamp: K.flat('#ffe2a8'), blue: K.toon('#3d6a8a', '#14283a'), green: K.toon('#4a7a4a', '#1a2e1a') };
  const box = (c, s, m, rot) => K.box(c, s, m, rot), cyl = (c, r, h, m, rot, seg = 16, r2) => K.cyl(c, r, h, m, rot, seg, r2);
  // deck plating (flat midships part; the foredeck sheer is covered by the hull's own deck strip)
  box([0, TOP + 0.01, -18], [17.6, 0.04, 74], M.deck);
  // rails: posts + two rails along both sides, following the hull outline forward
  for (const s of [-1, 1]) { let prev = null;
    for (let z = Z0 + 1.5; z < Z1 - 6; z += 1.8) { const x = s * (hw(z) - 0.6), y = sheer(z); K.bar([x, y, z], [x, y + 1.1, z], 0.035, M.rail, 6);
      if (prev) for (const h of [0.55, 1.1]) K.bar([prev[0], prev[1] + h, prev[2]], [x, y + h, z], 0.03, M.rail, 6); prev = [x, y, z]; } }
  { let prev = null; for (let x = -8.4; x <= 8.41; x += 1.4) { if (prev) for (const h of [0.55, 1.1]) K.bar([prev, TOP + h, Z0 + 1.5], [x, TOP + h, Z0 + 1.5], 0.03, M.rail, 6); K.bar([x, TOP, Z0 + 1.5], [x, TOP + 1.1, Z0 + 1.5], 0.035, M.rail, 6); prev = x; } }
  // stern A-frame (yellow) with a block, winch drums
  for (const s of [-1, 1]) K.bar([s * 6, TOP, -52], [s * 4.5, TOP + 9, -50], 0.45, M.yellow, 10); K.bar([-4.5, TOP + 9, -50], [4.5, TOP + 9, -50], 0.5, M.yellow, 10);
  box([0, TOP + 8.3, -50], [0.8, 1.2, 0.6], M.dark); for (const x of [-3, 3]) cyl([x, TOP + 0.9, -45], 0.9, 2.2, M.dark, [0, 0, Math.PI / 2]);
  // foredeck: crane (yellow), containers, windlass + chain stopper at the bow, bollards, a mast with lamps on the forecastle
  cyl([-4, TOP + 2, 28], 1.2, 4, M.yellow); box([-4, TOP + 4.5, 28], [2.4, 1.4, 2.8], M.yellow); K.bar([-4, TOP + 5, 28], [-1, TOP + 14, 40], 0.5, M.yellow, 10); K.bar([-1, TOP + 14, 40], [-1, TOP + 6, 41], 0.04, M.dark, 4);
  box([4.2, TOP + 1.3, 30], [2.4, 2.6, 6], M.blue); box([4.2, TOP + 3.9, 31], [2.4, 2.6, 6], M.orange); box([4.6, TOP + 1.3, 37], [2.4, 2.6, 6], M.green);
  for (const s of [-1, 1]) { cyl([s * 1.6, sheer(48) + 0.7, 48], 0.75, 1.0, M.dark, [0, 0, Math.PI / 2]); box([s * 1.6, sheer(48) + 0.3, 48], [1.4, 0.6, 1.6], M.dark); }
  K.bar([0, sheer(51), 51], [0, sheer(51) + 7, 51], 0.18, M.dark, 8); box([0, sheer(51) + 6, 51], [1.6, 0.2, 0.2], M.dark); box([0, sheer(51) + 7.1, 51], [0.3, 0.3, 0.3], M.lamp);
  for (const z of [-40, -10, 14, 36]) for (const s of [-1, 1]) cyl([s * (hw(z) - 1.3), sheer(z) + 0.3, z], 0.22, 0.6, M.dark, null, 12);
  // hawse pipes on both bows, anchors
  for (const s of [-1, 1]) { const z = 46, x = s * (hw(z) - 0.1); cyl([x, 5.6, z], 0.55, 0.4, M.dark, [0, 0, Math.PI / 2]); box([x + s * 0.15, 4.4, z - 0.3], [0.4, 2.2, 1.2], M.dark); }
  // midships dressing (kept off the strip where the guard scene is staged: local z -4..14, x -1..8.4)
  for (const [x, z] of [[-7.2, -20], [7.2, -20], [-7.2, 2], [-7.2, 18], [7.2, 22]]) { cyl([x, TOP + 0.6, z], 0.18, 1.2, M.white, null, 10); cyl([x, TOP + 1.25, z], 0.32, 0.25, M.white, null, 12); }   // mushroom vents
  { const rib = new THREE.CapsuleGeometry(0.75, 5.5, 4, 10); rib.rotateX(Math.PI / 2); K.add(rib, M.orange, K.M4([-5.6, TOP + 1.0, -13])); box([-5.6, TOP + 0.35, -13], [1.0, 0.7, 4], M.dark);
    K.bar([-7.6, TOP, -10], [-7.6, TOP + 4.5, -10], 0.15, M.yellow, 8); K.bar([-7.6, TOP + 4.5, -10], [-5.6, TOP + 4.2, -11.5], 0.12, M.yellow, 8); }
  for (const z of [-21, 24]) box([3.5, TOP + 0.5, z], [1.6, 1.0, 1.0], M.red);                          // fire stations
  box([0, TOP + 0.45, 38], [6, 0.9, 5], M.deck); box([0, TOP + 0.92, 38], [6.2, 0.06, 5.2], M.dark);       // forward hatch cover
  K.flush(root);
  // superstructure: the bridge group (hidden in the bridge-interior shots, which use bridgeSet instead)
  const bridge = new THREE.Group(); bridge.position.set(0, TOP, -30); root.add(bridge);
  box([0, 2.25, -5], [17, 4.5, 24], M.white); box([0, 2.3, -5], [17.1, 0.25, 24.1], M.dark);                  // two decks of cabins
  for (const s of [-1, 1]) for (let z = -15.5; z < 6; z += 1.7) for (const y of [1.4, 3.4]) box([s * 8.52, y, z], [0.06, 0.7, 1.0], M.win);
  for (let x = -7; x <= 7; x += 1.7) for (const y of [1.4, 3.4]) box([x, y, 7.02], [1.0, 0.7, 0.06], M.win);
  box([0, 6.25, 2], [18, 3.5, 8], M.white); box([0, 8.15, 2], [19, 0.3, 9], M.white);                        // bridge deck + roof overhang
  for (const s of [-1, 1]) { box([s * 10.2, 6.6, 4.5], [2.6, 1.4, 2.2], M.white); box([s * 10.2, 7.1, 5.62], [2.4, 0.9, 0.06], M.glass); }   // bridge wings
  box([0, 6.6, 6.05], [16.5, 1.4, 0.2], M.glass);
  for (const s of [-1, 1]) box([s * 9.02, 6.7, 2], [0.06, 1.2, 6.5], M.glass);
  // mast with radar bar, radome, lamps; funnel with a yellow band
  K.bar([0, 8.3, 1], [0, 17, 1], 0.25, M.white, 10); box([0, 13.5, 1], [6, 0.25, 0.4], M.white); box([0, 15.2, 1], [4.5, 0.18, 0.5], M.dark);
  const rd = new THREE.SphereGeometry(1.1, 18, 12); K.add(rd, M.white, K.M4([2.6, 14.6, 0.2])); box([0, 17.1, 1], [0.35, 0.35, 0.35], M.lamp); box([-2.8, 13.8, 1], [0.3, 0.3, 0.3], M.lamp); box([2.8, 13.8, 1], [0.3, 0.3, 0.3], M.lamp);
  cyl([0, 8, -13], 2.2, 7, M.white, null, 20); cyl([0, 9.8, -13], 2.25, 1.3, M.yellow, null, 20); cyl([0, 11.7, -13], 2.25, 0.6, M.dark, null, 20);
  for (const s of [-1, 1]) { const lb = new THREE.CapsuleGeometry(0.9, 4.2, 4, 10); lb.rotateX(Math.PI / 2); K.add(lb, M.orange, K.M4([s * 9.5, 3.2, -9])); box([s * 9.0, 4.5, -9], [0.2, 0.2, 5], M.dark); }
  K.flush(bridge);
  // propellers (spun by s60), rudder
  const props = []; for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(s * 4, -3, Z0 - 0.5); root.add(p);
    for (let i = 0; i < 4; i++) { const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.2, 0.15), M.chrome)); b.rotation.z = i * Math.PI / 2; p.add(b); }
    const hub = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), M.chrome)); p.add(hub); props.push(p); }
  const rud = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 2.2), M.dark)); rud.position.set(0, -2.2, Z0 - 2.2); root.add(rud);
  return { root, bridge, props, deckY: TOP, hw, sheer };
}
