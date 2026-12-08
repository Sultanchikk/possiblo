// c3 s03 (1.2 s): insert at deck level, long lens, tracking with the anchor. A 40 kg anchor scrapes the deck, chained to a small bare
// ankle above. Sparks of rust. Sound: chain drag.
import * as K from '/core/kit.js'; import { night, DROP } from '/scenes/lib/c3/night.js'; import { guardMats, guard, walk, kiritoKid, KP, anchor, chain } from '/scenes/lib/c3/props.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const W = night(E); const M = guardMats(); const DY = DROP[1] + 0.5; const r = K.rnd(3);
  const A = guard(scene, M); const k = kiritoKid(scene); k.set(KP.carried);
  const kh = new THREE.Group(); A.root.add(kh); kh.position.set(-0.36, 1.02, 0); kh.add(k.root); k.root.rotation.x = Math.PI / 2 - 0.15; k.root.position.set(0, 0, -0.62);
  const an = anchor(scene); const ch = chain(scene, 26);
  const NS = 120, S = addParticles(NS, { col: '#ffb060', col2: '#ff6a1e', additive: true }), sp = [];
  camera.fov = 15; G.uPL.value[6].set(DROP[0], DY + 3, DROP[2] - 1); G.uPLc.value[6].set(K.hex('#ffe9c8')); G.uPLr.value[6] = 8; G.uNPL.value = 7;
  const ank = new THREE.Vector3();
  return { frames: 36, update(f) { const t = f / 30; G.uTime.value = t + 48;
    const xa = -13.5 - t * 1.4; A.root.position.set(xa, DY, DROP[2] - 3.3); A.root.rotation.y = -Math.PI / 2; A.set(walk(t * 7, { armL: -0.15, elbL: -1.3 }));
    A.root.updateMatrixWorld(true); k.J.anR.getWorldPosition(ank);
    const ax = xa + 1.7 + Math.sin(t * 14) * 0.02; an.position.set(ax, DY + 0.1, DROP[2] - 3.5); an.rotation.set(0, 0.2, -Math.PI / 2 + 0.12 + Math.sin(t * 20) * 0.03); an.rotateY(Math.PI / 2); an.updateMatrixWorld(); const cr = an.localToWorld(new THREE.Vector3(0, -0.8, 0));
    ch.set([ank.x, ank.y, ank.z], [ax - 0.05, DY + 0.12, DROP[2] - 3.5], 0.08);
    for (let i = 0; i < 4; i++) sp.push([cr.x, DY + 0.05, cr.z, (r() - 0.5) * 3.5, 0.8 + r() * 2.0, (r() - 0.5) * 1.2, f]);
    for (let i = 0; i < NS; i++) { const q = sp[sp.length - 1 - i]; if (!q) { S.alpha[i] = 0; continue; } const a = (f - q[6]) / 30;
      S.pos[i * 3] = q[0] + q[3] * a; S.pos[i * 3 + 1] = Math.max(DY + 0.01, q[1] + q[4] * a - 4.9 * a * a); S.pos[i * 3 + 2] = q[2] + q[5] * a;
      S.vel[i * 3] = q[3] * 0.03; S.vel[i * 3 + 1] = (q[4] - 9.8 * a) * 0.03; S.vel[i * 3 + 2] = 0; S.size[i] = 0.04; S.alpha[i] = Math.max(0, 1 - a * 2.5); }
    S.commit();
    camera.position.set((ax + cr.x) / 2 - 1.0, DY + 0.3, DROP[2] - 8.6); camera.lookAt((ax + cr.x) / 2, DY + 0.55, DROP[2] - 3.5); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
