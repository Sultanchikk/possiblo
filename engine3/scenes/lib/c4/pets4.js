// Chunk 4 s114-s119: Biscuit tamed. The cave mouth = the warm-lit crack in the level-4 cliff. tuna(), gulper eel, Pipi riding.
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z, CRACK_X } from '/scenes/lib/c4/abyss4.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { squid } from '/scenes/lib/creatures.js'; const { THREE } = K;
export const MOUTH = new THREE.Vector3(CRACK_X, 0, CLIFF_Z + 0.2);
/** the cliff with the cave mouth lit warm from inside */
export function mouthWorld(E, o = {}) { const A = abyss(E, Object.assign({ cliff: true }, o)); const { G } = E;
  // the ledge goes on out in front of the cave (the default shelf ends at z = 4): a wide sand apron with scattered rocks
  { const sb = new THREE.PlaneGeometry(70, 40, 200, 120); sb.rotateX(-Math.PI / 2); const q = sb.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); q.setY(i, -0.02 + 0.04 * Math.sin(x * 1.3 + z * 0.5) + 0.03 * Math.sin(x * 3.3 - z * 2.1) + (Math.abs(x) > 7 || z > -14 ? 0 : -1)); }
    sb.computeVertexNormals(); K.add(sb, A.M.sand, K.M4([0, 0, 22])); const r = K.rnd(91);
    for (let i = 0; i < 40; i++) { const x = (r() - 0.5) * 60, z = 5 + r() * 34, s = 0.15 + r() * r() * 1.4; if (Math.abs(x) < 3 && z < 12) continue; K.add(new THREE.IcosahedronGeometry(s, 2), A.M.rock, K.M4([x, s * 0.3, z], [r() * 3, r() * 3, r() * 3], [1, 0.6 + r() * 0.4, 1.2])); }
    K.flush(E.scene); }
  E.addHalos([[CRACK_X, 1.2, CLIFF_Z - 0.4], [CRACK_X, 2.2, CLIFF_Z - 0.5]], { size: 1.4, minPx: 10, col: '#ffb060', intensity: 0.7 });
  const n = 6; G.uPL.value[n].set(CRACK_X, 1.4, CLIFF_Z - 0.1); G.uPLc.value[n].set(K.hex('#ff9a40')); G.uPLr.value[n] = 4.5; G.uNPL.value = Math.max(G.uNPL.value, 7); return A; }
/** yaw for sharkAt from a travel direction (dx, dz) */
export const yawOf = (dx, dz) => Math.atan2(-dz, dx);
/** circle path: centre c [x,y,z], radius r, angle a -> {p, yaw}; dir = +1 ccw seen from above */
export function circ(c, r, a, dir = 1) { const p = [c[0] + r * Math.cos(a), c[1], c[2] + r * Math.sin(a)]; const tx = -Math.sin(a) * dir, tz = Math.cos(a) * dir; return { p, yaw: yawOf(tx, tz) }; }
export function tuna(s = 1) { const g = new THREE.Group(); const m = K.toon('#7d93a8', '#1e2a38', { mid: '#4c6178' }), b = K.toon('#d9dfe3', '#7d8790');
  const bd = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 14), m)); bd.scale.set(1, 0.42, 0.3); g.add(bd);
  const bl = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.29, 24, 14), b)); bl.scale.set(0.95, 0.32, 0.28); bl.position.y = -0.03; g.add(bl);
  for (const sgn of [1, -1]) { const t = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 3), m)); t.position.set(-0.36, sgn * 0.08, 0); t.rotation.z = sgn * 2.2; g.add(t);
    const f = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 3), m)); f.position.set(0.0, sgn * 0.13, 0); f.rotation.z = sgn > 0 ? -0.5 : Math.PI + 0.5; g.add(f); }
  for (const z of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), K.flat('#101418'))); e.position.set(0.21, 0.03, z * 0.07); g.add(e); }
  g.scale.setScalar(s); return g; }
/** gulper eel: huge loose mouth, whip body, glowing pink tail tip. E.update(t, p, yaw, gape) */
export function gulper(E, { len = 1.8 } = {}) { const { scene } = E; const root = new THREE.Group(); scene.add(root);
  const sk = K.toon('#5a5068', '#0c0a10', { mid: '#2e2838' }), inn = K.toon('#3d1f2a', '#120609', { side: THREE.DoubleSide });
  const N = 34, seg = []; for (let i = 0; i < N; i++) { const r = 0.1 * Math.pow(1 - i / N, 1.3) + 0.006; const m = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), sk)); m.scale.set(1.8, 1, 1); root.add(m); seg.push(m); }
  const head = new THREE.Group(); root.add(head); head.scale.setScalar(2.6);
  const top = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), sk)); top.scale.set(1.6, 0.5, 0.9); head.add(top);
  const jaw = new THREE.Group(); head.add(jaw); const pouch = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), inn)); pouch.scale.set(1.6, 1.2, 0.9); jaw.add(pouch);
  const lip = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 24), sk)); lip.rotation.x = Math.PI / 2; lip.scale.set(1.6, 0.9, 1); jaw.add(lip);
  const eye = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), K.flat('#d8e0e8'))); eye.position.set(0.2, 0.03, 0.06); head.add(eye); const eye2 = eye.clone(); eye2.position.z = -0.06; head.add(eye2);
  const glow = E.addHalos([[0, 0, 0]], { size: 0.25, minPx: 5, col: '#ff5fa0', intensity: 1.1 });
  const Q = new THREE.Vector3();
  return { root, update(t, p, yaw, gape = 0.4) { const c = Math.cos(yaw), s = -Math.sin(yaw);   // forward (c, s) in xz
      head.position.set(p[0], p[1], p[2]); head.rotation.set(0, yaw, 0); jaw.rotation.z = -gape * 0.8;
      for (let i = 0; i < N; i++) { const d = 0.1 + i * len / N, w = 0.12 * (i / N) * Math.sin(t * 5 - i * 0.35); seg[i].position.set(p[0] - c * d - s * w, p[1] + 0.02 * Math.sin(t * 3 - i * 0.2), p[2] - s * d + c * w); seg[i].rotation.set(0, yaw, 0); }
      glow.position.copy(seg[N - 1].position); } };
}
/** Pipi sitting astride the shark's back just behind the head, holding on, legs out */
export const RIDE = { spine: [0.2, 0, 0], chest: [0.1, 0, 0], neck: [-0.25, 0, 0], head: [-0.15, 0, 0], shL: [-1.4, 0, -0.5], shR: [-1.4, 0, 0.5], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0],
  hipL: [-1.45, 0, -0.75], hipR: [-1.45, 0, 0.75], knL: [0.9, 0, 0], knR: [0.9, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0] };
const PV = new THREE.Vector3();
export function rider(E) { const p = tribe4(E.scene, 'pipi'); p.root.scale.setScalar(0.78); p.curl('L', 0.8); p.curl('R', 0.8);
  return { p, on(A, t, scream = 1) { const R = A.S.root; R.updateMatrixWorld(true); PV.set(0.27 * 18, 0.104 * 18, 0); R.localToWorld(PV);
    p.set(Object.assign({}, RIDE, { shL: [-1.6 + 0.4 * Math.sin(t * 9), 0, -0.6], head: [-0.25, 0.2 * Math.sin(t * 2), 0] })); p.root.position.copy(PV); p.root.quaternion.copy(R.quaternion); p.root.rotateY(Math.PI / 2);   // rig faces +z; shark nose +x
    p.face({ open: scream * (0.6 + 0.4 * Math.abs(Math.sin(t * 7))), smile: 1, brow: -0.3, look: [0, 0.2] }); } };
}
export { squid, tribe4 };
