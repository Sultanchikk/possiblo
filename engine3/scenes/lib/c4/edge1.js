// Chunk 4 level-1 ending (s27–s29): the kid stands wobbling near the shelf's back edge; Nalu faces him with the drop behind.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
import { NALU } from '/scenes/lib/c4/nalu1.js'; import { lip } from '/scenes/lib/c4/lips4.js'; const { THREE } = K;
export const KID = new THREE.Vector3(-0.6, 0, -3.3), NAL = new THREE.Vector3(0.75, 0, -4.15);
export function edgeScene(E) {
  const W = riseWorld(E, { level: 0, keys: [[0, 'stand']], clear: [[KID.x, KID.z, 1.2], [NAL.x, NAL.z, 1.0], [1.4, -1.5, 1.6]] }); W.k.root.position.copy(KID); W.k.root.rotation.y = Math.atan2(NAL.x - KID.x, NAL.z - KID.z);
  const n = tribesman(E.scene, 'nalu'); n.root.position.copy(NAL); n.root.rotation.y = Math.atan2(KID.x - NAL.x, KID.z - NAL.z);
  return { W, n,
    update(f, { say, sayAt = 0, nod = -1, fall = -1, t } = {}) {
      t = t ?? 6 + f / 30; W.update(0, t); const w = 0.02 * Math.sin(t * 4.3); W.k.root.rotation.z = w;
      const p = Object.assign({}, NALU.folded); const nd = nod >= 0 ? Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - nod) / 12)))) : 0;
      p.neck = [NALU.folded.neck[0] + 0.25 * nd, 0, 0]; n.set(p); n.curl('L', 0.8); n.curl('R', 0.8); n.ground(0);
      if (fall >= 0 && f > fall) { const a = (f - fall) / 30; n.root.position.set(NAL.x, -a * a * 1.6 - a * 0.3, NAL.z - a * 0.9); n.root.rotation.x = -Math.min(1.2, a * 1.6); }   // tips backward off the edge
      n.face({ open: say ? lip(say, f - sayAt) * 0.8 : 0, brow: 0.1, look: [0, -0.15], blink: (f % 70) > 66 ? 1 : 0 });
    } };
}
