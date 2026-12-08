// Chunk 3 the sink (s11-s19): under the platform at night. The water colour follows depth (lamp-lit cyan near the surface, blue at
// 30 m, black at 60 m); the boy falls feet first with the anchor below him on a taut chain; bubbles stream up from him.
// fallSet(E, opts) -> {W, k, an, ch, pose(name|obj), update(t, depth), X, Z, pos}
import * as K from '/core/kit.js'; import { night, DROP } from '/scenes/lib/c3/night.js'; import { kiritoKid, KP, anchor, chain } from '/scenes/lib/c3/props.js'; const { THREE } = K;
export const X = DROP[0] + 0.1, Z = DROP[2] + 1.6;
const PAL = [[0, '#17465c', '#2c6680', '#0b2636', 38], [10, '#16466a', '#2f7096', '#0a2840', 30], [30, '#0c2c63', '#16408a', '#061a3e', 24], [60, '#03070e', '#071022', '#010206', 12], [200, '#010204', '#020408', '#000000', 8]];
export function waterAt(d) { let i = 0; while (i < PAL.length - 2 && d > PAL[i + 1][0]) i++; const a = PAL[i], b = PAL[i + 1], u = Math.min(1, Math.max(0, (d - a[0]) / (b[0] - a[0])));
  const c = j => K.hex(a[j]).lerp(K.hex(b[j]), u); return { fog: c(1), top: c(2), deep: c(3), end: a[4] + (b[4] - a[4]) * u }; }
export function fallSet(E, opts = {}) {
  const { scene, G, SKY, GLOW, INK, addParticles } = E; const W = night(E, { amp: 0.25, sea: { under: '#143a4c', glint: '#7fb6c8', glintPos: [X - 6, 36, Z - 8] } }); const r = K.rnd(opts.seed || 12);
  SKY.under = true; SKY.glowA = 0; GLOW.amount = 0.5; GLOW.thresh = 0.55; G.uFogStart.value = 0; G.uFogMax.value = 1.0; G.uFogH.value = 1e9;
  Object.assign(INK, { near: 3, farD: 60 });
  const k = kiritoKid(scene); const an = anchor(scene); const ch = chain(scene, 16); const ank = new THREE.Vector3();
  const NB = opts.bubbles ?? 700, B = addParticles(NB, { col: '#bfe6f2', ring: true }), bb = [];
  for (let i = 0; i < NB; i++) bb.push([(r() - 0.5) * 0.3, r() * 0.5, (r() - 0.5) * 0.2, 0.006 + r() * r() * 0.05, r() * 4, r() < 0.5 ? 'head' : (r() < 0.5 ? 'chest' : 'hips')]);
  const NS = 600, SI = addParticles(NS, { col: '#7fa6b8', soft: 0.6 }), si = []; for (let i = 0; i < NS; i++) si.push([(r() - 0.5) * 16, (r() - 0.5) * 16, (r() - 0.5) * 16, 0.01 + r() * 0.03]);
  let pose = KP.fall, depth = 0, emit = 1;
  const S = { W, k, an, ch, B, X, Z, pos: new THREE.Vector3(),
    pose(p) { pose = typeof p === 'string' ? KP[p] : p; },
    emit(v) { emit = v; },
    update(t, d, opts2 = {}) {
      depth = d; const w = waterAt(d); G.uFogCol.value.copy(w.fog); G.uFogEnd.value = w.end; SKY.top = w.top; SKY.deep = w.deep; SKY.hor = w.fog;
      Object.assign(INK, { col: w.deep.clone().multiplyScalar(0.3), far: w.fog });
      const sway = Math.sin(t * 1.3) * 0.08; k.set(Object.assign({}, pose, opts2.pose || {})); k.root.position.set(X + sway * 0.3, -d, Z); k.root.rotation.set(0.12 + sway * 0.2, opts2.yaw ?? t * 0.15, sway);
      scene.updateMatrixWorld(true); k.J.anR.getWorldPosition(ank); S.pos.copy(k.root.position);
      an.position.set(ank.x, ank.y - 1.05, ank.z); an.rotation.set(0.05, t * 0.3, 0.04); ch.set([ank.x, ank.y, ank.z], [an.position.x, an.position.y, an.position.z], 0.0);
      const hp = new THREE.Vector3(); const src = { head: k.J.head.getWorldPosition(new THREE.Vector3()), chest: k.J.chest.getWorldPosition(new THREE.Vector3()), hips: k.J.hips.getWorldPosition(new THREE.Vector3()) };
      const vfall = opts2.vfall ?? 2.5;
      for (let i = 0; i < NB; i++) { const q = bb[i], a = ((t * 0.9 + q[4]) % 4); const s = src[q[5]]; const rise = a * (0.8 + vfall);       // bubbles left behind rise relative to him
        B.pos[i * 3] = s.x + q[0] * (1 + a) + Math.sin(a * 5 + q[4] * 9) * 0.05; B.pos[i * 3 + 1] = s.y + q[1] + rise; B.pos[i * 3 + 2] = s.z + q[2] * (1 + a);
        B.size[i] = q[3] * (1 + a * 0.15); B.alpha[i] = emit * 0.75 * Math.max(0, 1 - a / 4) * (d < 70 ? 1 : 0.4); B.vel[i * 3 + 1] = 0; }
      B.commit();
      for (let i = 0; i < NS; i++) { const q = si[i]; SI.pos[i * 3] = X + q[0]; SI.pos[i * 3 + 1] = -d + ((q[1] + d * 1.0) % 16 + 16) % 16 - 8; SI.pos[i * 3 + 2] = Z + q[2]; SI.size[i] = q[3]; SI.alpha[i] = 0.45; }
      SI.commit();
      const L = Math.max(0, 1 - d / 45);                                                          // lamp light from the platform above, fading
      G.uPL.value[6].set(X + 1.5, -d + 6, Z + 2); G.uPLc.value[6].set(K.hex('#8fd6e8').multiplyScalar(0.25 + 0.75 * L)); G.uPLr.value[6] = 9;
      G.uPL.value[7].set(X - 1.0, -d - 1.5, Z - 2); G.uPLc.value[7].set(K.hex('#2b5d9c').multiplyScalar(0.6)); G.uPLr.value[7] = 4; G.uNPL.value = 8;
    } };
  return S;
}
