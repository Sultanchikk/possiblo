// c7: a line of Helix riflemen for wide shots (people.js worker in dark kit + a rifle). Close-ups use human.js person(scene, 'guard').
//   riflemen(E, places[[x, z, yaw]], DY) -> {men[], tips(): Vector3[], flash(t, on), tracers(t, target, on)}
import * as K from '/core/kit.js'; import * as P from '/scenes/lib/people.js'; const { THREE } = K;
export const AIM = { armL: -0.95, armR: -0.8, elbL: -0.6, elbR: -0.85, lean: 0.1, headX: 0.15 };
// bring both hands in to the rifle: patch worker.set so shoulders rotate inward (people.js splays them out by 0.15)
export function hold(w, inz = 0.32) { const sh = []; w.root.traverse(o => { if (o.isGroup && Math.abs(Math.abs(o.position.x) - 0.29) < 1e-3 && Math.abs(o.position.y - 0.66) < 1e-3) sh.push(o); });
  const set0 = w.set; w.set = p => { set0(p); for (const g of sh) g.rotation.z = -Math.sign(g.position.x) * inz; }; }
export function riflemen(E, places, DY) {
  const GM = P.crewMats(); GM.slicker = K.toon('#3a4150', '#171b23', { mid: '#272d38', edge: 0.5 }); GM.helmet = K.toon('#2a2d33', '#0e0f12'); GM.reflect = K.toon('#59606e', '#2a2f38');
  const rm = K.toon('#5a5e66', '#1a1c20'), men = [];
  for (const [x, z, yaw] of places) { const w = P.worker(GM); E.scene.add(w.root); w.root.position.set(x, DY, z); w.root.rotation.y = yaw;
    hold(w); w.set(AIM); const rifle = new THREE.Group(); const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 1.05), rm)); rifle.add(b);
    const tip = new THREE.Object3D(); tip.position.set(0, 0.02, 0.6); rifle.add(tip); rifle.position.set(0.05, 1.35, 0.45); w.root.add(rifle); men.push({ w, rifle, tip }); }
  const n = men.length, FL = E.addParticles(n, { col: '#ffcf6a', col2: '#fff6d8', additive: true, soft: 0.5 });
  const NT = n * 3, TR = E.addParticles(NT, { col: '#ffd890', stretch: 1, additive: true }); const v = new THREE.Vector3();
  const tips = () => men.map(m => m.tip.getWorldPosition(new THREE.Vector3()));
  return { men, tips,
    flash(t, on = 1) { const T = tips(); for (let i = 0; i < n; i++) { const r = K.rnd(i * 31 + Math.floor(t * 30))(); FL.pos.set([T[i].x, T[i].y, T[i].z], i * 3); FL.size[i] = on && r < 0.45 ? 0.35 + r * 0.4 : 0; FL.alpha[i] = 1; } FL.commit(); return T; },
    tracers(t, target, on = 1, spread = 1.2) { const T = tips(); for (let i = 0; i < NT; i++) { const m = i % n, ph = ((t * 6 + i * 0.37) % 1); const r = K.rnd(i * 7)();
      const aim = target.clone().add(new THREE.Vector3((r - 0.5) * spread * 2, (K.rnd(i * 3)() - 0.3) * spread, (K.rnd(i * 5)() - 0.5) * spread));
      v.copy(aim).sub(T[m]); const p = T[m].clone().addScaledVector(v, ph * 1.3); TR.pos.set([p.x, p.y, p.z], i * 3); v.normalize().multiplyScalar(60); TR.vel.set([v.x, v.y, v.z], i * 3); TR.size[i] = on ? 0.012 : 0; TR.alpha[i] = 0.9; }
      TR.commit(); } };
}
