// c7 s68: close on the guard, high (Kirito's eye line). Sweat, wide eyes; he keeps pulling the trigger and the rifle clicks empty. Smoke from the barrel.
// Rain. N16c at f4, N16d at f42. Clicks at f50, f61, f72.
import * as K from '/core/kit.js'; import { shipG, FPS, DY, G0, K1, guardCU } from '/scenes/lib/c7/shipG.js'; import { lensRain } from '/scenes/lib/c7/deck.js'; const { THREE } = K;
export const CLICKS = [50, 61, 72];
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 90; const D = shipG(E, { guard: false, kirito: false }), rain = lensRain(E, 50, 68);
  const dir = new THREE.Vector3().subVectors(K1, G0).setY(0).normalize(), yaw = Math.atan2(dir.x, dir.z);
  const g = guardCU(scene); g.root.position.copy(G0).add(new THREE.Vector3(0, 1.52, 0)); g.root.rotation.y = yaw;
  // rifle: held at the hip line, barrel up toward Kirito's chest
  const rm = K.toon('#3d4148', '#121418'), rifle = new THREE.Group(); g.root.add(rifle); rifle.position.set(0.02, -0.36, 0.3); rifle.rotation.x = -0.55;
  const add = (geo, x, y, z) => { const m = K.tagMesh(new THREE.Mesh(geo, rm)); m.position.set(x, y, z); rifle.add(m); return m; };
  add(new THREE.BoxGeometry(0.07, 0.13, 0.55), 0, 0, 0); add(new THREE.CylinderGeometry(0.014, 0.014, 0.45, 10).rotateX(Math.PI / 2), 0, 0.03, 0.48); add(new THREE.BoxGeometry(0.04, 0.16, 0.06), 0, -0.12, 0.08);
  const tip = new THREE.Object3D(); tip.position.set(0, 0.03, 0.72); rifle.add(tip);
  // sweat beads on the face (tiny bright particles), barrel smoke
  const NS = 260, SM = addParticles(NS, { col: '#9aa0a8', soft: 0.3 }), sq = []; { const r = K.rnd(68); for (let i = 0; i < NS; i++) sq.push([r(), r(), r()]); }
  const NW = 14, SW = addParticles(NW, { col: '#eaf4ff', additive: true }), sw = []; { const r = K.rnd(168); for (let i = 0; i < NW; i++) sw.push([(r() - 0.5) * 0.1, 0.03 + r() * 0.08, r()]); }
  return { frames: N, update(f) {
    const t = f / FPS; let pull = 0; for (const c of CLICKS) if (f >= c && f < c + 5) pull = 1 - (f - c) / 5;
    const tr = (K.rnd(f * 3)() - 0.5) * 0.012;
    g.arm.sh.rotation.set(-0.5, 0, 0.15); g.arm.el.rotation.set(-1.3 - pull * 0.15, 0, 0); g.torso.rotation.set(tr, tr * 2, 0); g.head.rotation.set(-0.25 + tr, 0, 0);
    rifle.rotation.x = -0.55 + pull * 0.03;
    g.face({ open: f < 44 ? 0.25 : 0.35 + pull * 0.2, brow: 0.9, tense: 0.4, look: [0.05, 0.55], blink: f > 30 && f < 33 ? 1 : 0 });
    g.root.updateMatrixWorld(true); const tp = tip.getWorldPosition(new THREE.Vector3());
    for (let i = 0; i < NS; i++) { const [a, b, c] = sq[i], age = (t * 0.35 + a) % 1; SM.pos.set([tp.x + (b - 0.5) * 0.05 + Math.sin(age * 6 + c * 6) * 0.05 * age, tp.y + age * 0.7, tp.z + (c - 0.5) * 0.05 + dir.x * age * 0.1], i * 3);
      SM.size[i] = 0.02 + age * 0.08; SM.alpha[i] = 0.22 * (1 - age) * Math.max(0.3, 1 - t * 0.2); } SM.commit();
    for (let i = 0; i < NW; i++) { const [x, y, ph] = sw[i], p = g.head.localToWorld(new THREE.Vector3(x, y - ((t * 0.05 + ph) % 1) * 0.06, 0.085)); SW.pos.set([p.x, p.y, p.z], i * 3); SW.size[i] = 0.004; SW.alpha[i] = 0.8; } SW.commit();
    const hp = g.head.getWorldPosition(new THREE.Vector3()), side = new THREE.Vector3(dir.z, 0, -dir.x), u = f / (N - 1);
    camera.fov = 30; camera.position.copy(hp).addScaledVector(dir, 0.8 - 0.1 * u).addScaledVector(side, 0.22).add(new THREE.Vector3(0, 0.38, 0)); camera.lookAt(hp.x, hp.y - 0.02, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
