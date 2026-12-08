// c8 dawn group: the warriors float in a ring (heads and shoulders above the calm sea) holding Nalu's body wrapped in a sail;
// Biscuit circles them with his dorsal fin out. Centre C on the sea in front of the flagship (+z side).
import * as K from '/core/kit.js'; import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
import { megalodon } from '/scenes/lib/stubs/creatures.js';                                     // PLACEHOLDER: switch to /scenes/lib/creatures.js
const { THREE } = K;
export const C = new THREE.Vector3(18, 0, -52);   // sunrise side (-z) of the flagship
export function mourners(scene, n = 7) {
  const sail = K.toon('#e8dcc6', '#9a8a78', { mid: '#c8baa4' }), rope = K.toon('#7a5a3a', '#3a2a1a');
  const body = new THREE.Group(); body.position.copy(C); scene.add(body);
  const wrap = K.tagMesh(new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 1.5, 8, 20), sail)); wrap.rotation.z = Math.PI / 2; wrap.scale.set(1, 1, 0.75); body.add(wrap);
  for (let i = 0; i < 5; i++) { const r = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.02, 6, 20), rope)); r.rotation.y = Math.PI / 2; r.position.x = -0.8 + i * 0.4; r.scale.set(1, 0.78, 1); body.add(r); }
  const W = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, kind = i === 0 ? 'kai' : 'warrior'; const w = tribesman(scene, kind, i % 2 ? { skin: '#4d3226' } : {});
    const R = 1.25 + (i % 2) * 0.25; w.base = new THREE.Vector3(C.x + Math.cos(a) * R * 1.4, 0, C.z + Math.sin(a) * R); w.root.rotation.y = Math.atan2(C.x - w.base.x, C.z - w.base.z); w.ph = i * 1.3; W.push(w); }
  const fin = megalodon(scene); fin.root.scale.setScalar(0.9);
  return { body, wrap, W, fin, update(t, sink = 0) {
    body.position.y = -0.02 - sink * 3 + Math.sin(t * 0.9) * 0.04; body.rotation.x = Math.sin(t * 0.7) * 0.03;
    W.forEach(w => { w.set({ shL: [-1.1, 0, -0.3], shR: [-1.1, 0, 0.3], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], hipL: [0.3, 0, 0], hipR: [-0.2, 0, 0], knL: [0.4 + 0.2 * Math.sin(t * 1.2 + w.ph), 0, 0], knR: [0.4 - 0.2 * Math.sin(t * 1.2 + w.ph), 0, 0], neck: [0.15, 0, 0] });
      w.root.position.set(w.base.x, -0.98 * w.u / 1.55 - sink * 3 + Math.sin(t * 0.9 + w.ph) * 0.05, w.base.z); w.face({ brow: -0.3, look: [0, -0.4], blink: Math.sin(t * 0.8 + w.ph * 3) > 0.985 ? 1 : 0 }); });
    const fa = t * 0.12; fin.root.position.set(C.x + Math.cos(fa) * 13, -2.6, C.z + Math.sin(fa) * 10); fin.root.rotation.y = -fa; fin.swim(t * 0.6);
  } };
}
