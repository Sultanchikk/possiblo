// Chunk 5 only: shared staging for the cave shots (year 10): who sits where, Kai at the pool, the sand drawing.
// Uses the asset stubs (PLACEHOLDER imports below); swap the two imports when c3's assets are ready (docs/ASSETS.md, rule 2).
import * as K from '/core/kit.js';
import { cave } from '/scenes/lib/stubs/cave.js';   // PLACEHOLDER: switch to /scenes/lib/cave.js
import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
const { THREE } = K;
export { cave, tribesman };
export const POOL = [1.5, 0, 6.0];
export const KAI = [1.5, 0, 2.55], SAND = [1.5, 0.03, 1.55], KIRITO = [-2.2, 0, -1.0], NALU = [-5.5, 0, -2.6], OLDW = [4.6, 0, -4.4];
export const SIT = { hipL: [-1.5, 0, 0.5], hipR: [-1.5, 0, -0.5], knL: [2.3, 0, 0], knR: [2.3, 0, 0], shL: [-0.4, 0, 0.1], shR: [-0.4, 0, -0.1], elL: [-1.0, 0, 0], elR: [-1.0, 0, 0] };
export const KNEEL = { hipL: [-0.4, 0, 0.05], hipR: [-0.4, 0, -0.05], knL: [2.4, 0, 0], knR: [2.4, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0], spine: [0.35, 0, 0], shL: [-0.5, 0, 0.1], shR: [-0.9, 0, -0.1], elR: [-0.4, 0, 0] };
// the crowd: [kind, x, z, yaw (0 = faces +Z = toward the pool), sitting]
export const CROWD = [['man', -6.5, -3.5, 0.5, 1], ['woman', -4.5, -4.4, 0.3, 1], ['kid', -5.3, -2.7, 0.6, 1], ['old_woman', OLDW[0], OLDW[2], -0.3, 1], ['woman', 7.6, -2.5, -0.8, 1],
  ['man', 2.5, -6.8, 0.1, 1], ['man', -1.2, -5.8, 0.2, 1], ['kid', 6.8, -1.2, -0.7, 1], ['woman', -8.5, -0.6, 1.0, 1], ['man', 9.2, 0.6, -1.3, 1],
  ['woman', 0.6, -4.2, 0.1, 1], ['kid', 1.6, -4.6, 0.0, 1], ['man', -3.2, -7.5, 0.3, 1], ['woman', 5.6, -6.6, -0.4, 1], ['old_woman', -7.2, -6.2, 0.6, 1], ['man', 4.0, -2.0, -0.3, 1]];
export function people(scene, { skip = [] } = {}) {
  return CROWD.map((c, i) => { if (skip.includes(i)) return null; const [kind, x, z, yaw, sit] = c; const P = tribesman(scene, kind); P.root.rotation.y = yaw; P.root.position.set(x, 0, z);
    if (sit) P.set(SIT); P.ground(0); if (sit) P.root.position.y -= 0.35; P.home = { x, z, yaw }; return P; }).filter(Boolean);
}
/** turn a person's head/chest toward a world point, amount 0..1 */
export function lookAt(P, target, a = 1) { const p = new THREE.Vector3(); P.root.getWorldPosition(p); const yaw = Math.atan2(target[0] - p.x, target[2] - p.z) - P.root.rotation.y;
  const w = Math.atan2(Math.sin(yaw), Math.cos(yaw)) * a; P.J.chest.rotation.y = w * 0.4; P.J.neck.rotation.y = w * 0.3; P.J.head.rotation.y = w * 0.3; }
/** the sand drawing: a 1.6 m square of wet sand by the pool with Kai's finger lines. draw(stage, p): stage 0 hulls, 1 cages, 2 suits; p 0..1 within the stage */
export function sand(scene) {
  const S = 1.6, cv = document.createElement('canvas'); cv.width = cv.height = 1024; const g = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = K.toon('#8a7660', '#3a2e24', { mid: '#5e4e3f', uniforms: { uT: { value: tex } }, decl: 'uniform sampler2D uT;', post: '{ vec4 d = texture(uT, vUv); col = mix(col, col * 0.45, d.r); }' });
  const geo = new THREE.PlaneGeometry(S, S); geo.rotateX(-Math.PI / 2); const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...SAND); scene.add(m);
  const hull = i => { const r = i < 6 ? 0 : 1, c = i % 6; const x = 110 + c * 140, y = 170 + r * 230; return [[x, y], [x + 110, y], [x + 95, y + 40], [x + 15, y + 40], [x, y]]; };
  const cage = i => { const [[x, y]] = hull(i); return [[x + 25, y], [x + 25, y - 45], [x + 80, y - 45], [x + 80, y], [x + 52, y], [x + 52, y - 45]]; };
  const suit = i => { const x = 180 + i * 190, y = 820; return [[x - 30, y], [x - 20, y - 70], [x - 35, y - 140], [x + 35, y - 140], [x + 20, y - 70], [x + 30, y], [x, y - 70], [x, y - 140], [x - 20, y - 175], [x + 20, y - 175], [x, y - 140]]; };
  const strokes = [Array.from({ length: 12 }, (_, i) => hull(i)), Array.from({ length: 12 }, (_, i) => cage(i)), [[[90, 840], [930, 840]], ...Array.from({ length: 4 }, (_, i) => suit(i))]];
  let tip = [0, 0];
  const poly = (pts, p) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let rem = tot * p; g.beginPath(); g.moveTo(...pts[0]); tip = pts[0]; for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / L[i - 1]); tip = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; g.lineTo(...tip); rem -= L[i - 1]; } g.stroke(); };
  const draw = (stage, p) => { g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = '#fff'; g.lineWidth = 16; g.lineCap = g.lineJoin = 'round';
    for (let s = 0; s <= stage; s++) { const list = strokes[s], n = list.length, q = s < stage ? n : p * n; for (let i = 0; i < n; i++) if (q > i) poly(list[i], Math.min(1, q - i)); }
    tex.needsUpdate = true; return new THREE.Vector3(SAND[0] + (tip[0] / 1024 - 0.5) * S, SAND[1], SAND[2] + (tip[1] / 1024 - 0.5) * S); };
  return { mesh: m, draw, S };
}
/** an insert forearm + hand with the index finger out (for the top-down drawing shots) */
export function finger(scene) {
  const skin = K.toon('#5a3b2b', '#2a1a17', { mid: '#402a20' }), g = new THREE.Group(); scene.add(g);
  const add = (geo, p, r) => { const m = K.tagMesh(new THREE.Mesh(geo, skin)); m.position.set(...p); if (r) m.rotation.set(...r); g.add(m); };
  add(new THREE.CapsuleGeometry(0.05, 0.9, 4, 12), [0, 0.27, -0.6], [Math.PI / 2 - 0.42, 0, 0]);           // forearm, runs out of frame toward Kai
  add(new THREE.BoxGeometry(0.085, 0.035, 0.11), [0, 0.06, -0.1], [0.45, 0, 0]);                         // hand (back up)
  add(new THREE.CapsuleGeometry(0.012, 0.075, 4, 8), [0, 0.022, -0.02], [Math.PI / 2 + 0.75, 0, 0]);       // index finger, tip at the origin
  add(new THREE.CapsuleGeometry(0.013, 0.05, 4, 8), [-0.05, 0.05, -0.08], [0.2, 0, 0.9]);                 // thumb
  for (const x of [-0.012, 0.012, 0.034]) add(new THREE.SphereGeometry(0.017, 8, 6), [x, 0.03, -0.05]);   // curled fingers
  const grit = K.toon('#a89276', '#4a3d30'); for (let i = 0; i < 14; i++) { const m = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.004 + (i % 3) * 0.002, 5, 4), grit));   // sand on the fingers
    m.position.set(-0.02 + ((i * 37) % 9) * 0.006, 0.012 + ((i * 13) % 5) * 0.008, -0.01 - ((i * 7) % 8) * 0.008); g.add(m); }
  return g;
}
