// c3 s21 (2.0 s): insert, long lens, static, a tiny shake on each hit. The stone knife: three strokes on the iron, sparks in
// the water; the link opens. Nalu holds the chain in one hand and strikes with the other. Sound: knife on iron x3.
import * as K from '/core/kit.js'; import { rescueSet, DEPTH } from '/scenes/lib/c3/rescue.js'; const { THREE } = K;
export const HITS = [12, 30, 46];
export async function build(E) {
  const { camera, G, addParticles } = E; const S = rescueSet(E); S.knifeToHand('L'); camera.fov = 18; const r = K.rnd(21); let C0 = null, T0 = null;
  const NS = 90, SP = addParticles(NS, { col: '#fff0b0', col2: '#ff9a40', additive: true }), sp = [];
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = 92 + t; S.update(30 + 1.6, DEPTH, { vfall: 0.2, yaw: 0.6 });
    const ank = S.k.J.anR.getWorldPosition(new THREE.Vector3()), tgt = ank.clone().add(new THREE.Vector3(0.03, -0.32, 0.03));
    S.cyan([tgt.x - 1.2, tgt.y + 0.3, tgt.z + 1.0], 3.5, 0.9);
    let ph = 1; for (const h of HITS) { const u = (f - h + 8) / 8; if (u > 0 && u < 1.6) ph = u < 1 ? 1 - Math.sin(u * Math.PI / 2) : (u - 1) / 0.6; }   // raise, strike, recover
    S.n.root.rotation.set(-Math.PI / 2 + 0.3, 2.2, 0); S.n.set({ shR: [-2.0, 0, -0.5], elR: [-0.4, 0, 0], shL: [-1.1 - 1.1 * ph, 0, 0.5], elL: [-1.0 + 0.6 * ph, 0, 0] }); S.n.curl('R', 1); S.n.curl('L', 1);
    S.n.root.position.set(0, 0, 0); S.place('wrR', tgt.clone().add(new THREE.Vector3(-0.1, 0, -0.03)));
    for (const h of HITS) if (f === h) for (let i = 0; i < 30; i++) sp.push([tgt.x + 0.02, tgt.y - 0.12, tgt.z + 0.04, (r() - 0.5) * 1.6, (r() - 0.3) * 1.4, (r() - 0.2) * 1.2, f]);
    for (let i = 0; i < NS; i++) { const q = sp[sp.length - 1 - i]; if (!q) { SP.alpha[i] = 0; continue; } const a = (f - q[6]) / 30; const dmp = 1 - Math.exp(-a * 6);
      SP.pos[i * 3] = q[0] + q[3] * dmp * 0.17; SP.pos[i * 3 + 1] = q[1] + q[4] * dmp * 0.17; SP.pos[i * 3 + 2] = q[2] + q[5] * dmp * 0.17; SP.size[i] = 0.006; SP.alpha[i] = Math.max(0, 1 - a * 3); }
    SP.commit();
    const last = f >= HITS[2]; S.ch.links.forEach((l, i) => { if (i === 4 && last) l.rotation.z += 0.6; });                 // the struck link opens
    if (!C0) { C0 = tgt.clone().add(new THREE.Vector3(0.6, 0.15, 2.0)); T0 = tgt.clone().add(new THREE.Vector3(-0.05, 0.12, 0)); }
    const sh = HITS.some(h => f >= h && f < h + 3) ? 0.006 : 0;
    camera.position.copy(C0).add(new THREE.Vector3(Math.sin(f * 9) * sh, Math.cos(f * 7) * sh, 0)); camera.lookAt(T0); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
