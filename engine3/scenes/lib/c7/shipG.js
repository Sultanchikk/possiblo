// c7 scene G (s65-s73): the flagship's open deck at night, in the rain, after the ship ran onto the reef.
// Deck lamps on posts by the bridge (-x) are behind Kirito as the guard sees him: Kirito reads as a silhouette with a warm rim.
//   const D = shipG(E, {guard, kirito}) -> {S, DY, k, say, guard{w, rifle, tip}, muzzle(on), drip(t, amount), casings(t, fired), update(t, camera)}
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { riflemen } from '/scenes/lib/c7/riflemen.js';
import { kirito } from '/scenes/lib/kirito.js'; import { kface } from '/scenes/lib/c7/kface.js'; import { person } from '/scenes/lib/human.js'; import * as P from '/scenes/lib/people.js'; const { THREE } = K;
export { FPS };
export const DY = 9.06, RAILZ = 109.6;
export const G0 = new THREE.Vector3(14.5, DY, 113.8);          // where the guard stands
export const K0 = new THREE.Vector3(2.5, DY, RAILZ + 0.4);       // where Kirito comes over the rail
export const K1 = new THREE.Vector3(12.9, DY, 113.3);           // one step from the guard
export const LAMPS = [[-13, 13.5, 111.5], [-13, 13.5, 118], [-13, 13.5, 124.5]];
export const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

/** Helix guard close-up bust (human.js 'guard') in the dark slicker and helmet the wide riflemen wear */
export function guardCU(scene) {
  const p = person(scene, 'guard', { shirt: '#3a4150', shirtS: '#171b23' }), hm = K.toon('#2a2d33', '#0e0f12');
  const hat = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), hm)); hat.position.set(0, 0.1, -0.012); hat.scale.set(1.0, 1.0, 1.12); p.head.add(hat);
  const brim = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.104, 0.008, 6, 28), hm)); brim.rotation.x = Math.PI / 2; brim.position.set(0, 0.1, -0.012); brim.scale.set(1, 1.12, 1); p.head.add(brim);
  return p;
}

export function shipG(E, opts = {}) {
  const { scene, G, GLOW, addParticles, addHalos } = E; const S = sea(E, { amp: 0.7, seed: 71 }); GLOW.amount = 0.7; { const bm = K.toon('#7d7f80', '#24272b', { mid: '#4a4d52' }); S.ship.bridge.traverse(o => { if (o.isMesh && o.material !== undefined && !/glass/i.test(o.material.name || '') && o.geometry.parameters?.depth !== 0.2) o.material = bm; }); }
  const deckM = K.toon('#4a515c', '#1a1e25', { mid: '#30363f', edge: 0.5 }), railM = K.toon('#c9c6bd', '#55534e'), darkM = K.toon('#2a2f37', '#0d0f13'), yel = K.toon('#c9a43a', '#5a4410');
  const box = (w, h, d, m, x, y, z) => { const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); b.position.set(x, y, z); scene.add(b); return b; };
  // steel deck plating with seams, a yellow walkway line, rail along the platform-side edge
  box(100, 0.06, 17.4, deckM, SHIP[0] - 2, DY - 0.03, SHIP[2]);
  for (let x = -45; x < 55; x += 3) box(0.03, 0.065, 17.4, darkM, x, DY - 0.02, SHIP[2]);
  box(100, 0.07, 0.12, yel, SHIP[0] - 2, DY - 0.02, RAILZ + 1.6);
  for (let x = -40; x <= 52; x += 1.8) box(0.06, 1.1, 0.06, railM, x, DY + 0.55, RAILZ);
  for (const y of [0.55, 1.1]) box(92, 0.05, 0.05, railM, 6, DY + y, RAILZ);
  // clutter: bollards, a winch, crates, the hatch to below deck (s74)
  for (const x of [-6, 22, 36]) { const b = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.6, 14), darkM)); b.position.set(x, DY + 0.3, RAILZ + 0.9); scene.add(b); }
  box(2.2, 1.3, 1.6, K.toon('#6b3b2b', '#2a140e'), 24, DY + 0.65, 120.5); box(1.4, 1.0, 1.4, K.toon('#5d6a3e', '#232a14'), 26, DY + 0.5, 121.6);
  box(1.6, 1.2, 1.2, darkM, -2, DY + 0.6, 123); box(1.4, 0.15, 1.6, K.toon('#7a8088', '#2c3036'), 30, DY + 0.08, 116);
  // lamp posts by the bridge: warm floods, halos, point lights in slots 0-2; slot 3 = muzzle flash
  const lampM = K.toon('#2a2c30', '#0e0f11'); LAMPS.forEach(([x, y, z], i) => { box(0.12, y - DY, 0.12, lampM, x, (y + DY) / 2, z); box(0.5, 0.35, 0.6, lampM, x + 0.2, y, z);
    G.uPL.value[i].set(x + 7, y - 2.5, z); G.uPLc.value[i].set(K.hex('#ffa45a')).multiplyScalar(1.5); G.uPLr.value[i] = 24; });
  addHalos(LAMPS.map(([x, y, z]) => [x + 0.5, y - 0.05, z]), { col: '#ffcf8a', size: 2.4, intensity: 1.2 });
  G.uPL.value[3].set(0, -100, 0); G.uPLr.value[3] = 0.01; G.uPLc.value[3].set(K.hex('#ff9a3a')).multiplyScalar(0.9); G.uNPL.value = 4;
  const muzzle = (pos, on) => { if (on) { G.uPL.value[3].copy(pos); G.uPLr.value[3] = 7 * on; G.uPLc.value[3].set(K.hex('#ff9a3a')).multiplyScalar(0.9 * Math.max(1, on)); } else { G.uPL.value[3].set(0, -100, 0); G.uPLr.value[3] = 0.01; } };
  // the guard (wide body)
  let guard = null; if (opts.guard !== false) { const R = riflemen(E, [[G0.x, G0.z, yawTo(G0, K1)]], DY); guard = R.men[0]; guard.R = R; }
  // Kirito
  let k = null, say = null; if (opts.kirito !== false) { k = kirito(scene); say = kface(k); }
  // water pouring off Kirito: drops born on his body, falling
  const ND = 320, DR = addParticles(ND, { col: '#cfe0f0', stretch: 1, soft: 0.2 }), dq = []; { const r = K.rnd(72); for (let i = 0; i < ND; i++) dq.push([r(), r(), r(), r()]); }
  const jn = k ? ['chest', 'spine', 'shL', 'shR', 'elL', 'elR', 'hipL', 'hipR', 'knL', 'knR'].filter(n => k.J[n]) : [], tmp = new THREE.Vector3();
  const drip = (t, amount = 1) => { if (!k) return; k.root.updateMatrixWorld(true); const P = jn.map(n => k.J[n].getWorldPosition(new THREE.Vector3()));
    for (let i = 0; i < ND; i++) { const [a, b, c, d] = dq[i], age = (t * (1.3 + c) + a) % 1, src = P[Math.floor(b * P.length)];
      tmp.set(src.x + (c - 0.5) * 0.35, src.y - age * age * 4.5, src.z + (d - 0.5) * 0.35); const on = i / ND < amount && tmp.y > DY;
      DR.pos.set([tmp.x, tmp.y, tmp.z], i * 3); DR.size[i] = on ? 0.004 + d * 0.005 : 0; DR.alpha[i] = 0.5; DR.vel.set([0, -0.8 - age * 2, 0], i * 3); } DR.commit(); };
  // shell casings: brass flicks out of the guard's rifle to his right while he fires
  const NC = 40, CS = addParticles(NC, { col: '#e0b050' });
  const casings = (t, firing) => { if (!guard) return; const tip = guard.tip.getWorldPosition(new THREE.Vector3()), base = guard.rifle.getWorldPosition(new THREE.Vector3()), side = new THREE.Vector3(0, 0, 1).applyQuaternion(guard.w.root.quaternion).cross(new THREE.Vector3(0, 1, 0));
    for (let i = 0; i < NC; i++) { const born = Math.floor(t * 12 - i * 0.0) - i, tt = t - (Math.floor(t * 12 / NC) * NC + i) / 12; const ok = firing && tt > 0 && tt < 0.9;
      const p = base.clone().addScaledVector(side, 0.2 + tt * 2.2).add(new THREE.Vector3(0, 0.2 + tt * 2.4 - 4.9 * tt * tt, 0)); if (p.y < DY + 0.02) p.y = DY + 0.02;
      CS.pos.set([p.x, p.y, p.z], i * 3); CS.size[i] = ok ? 0.025 : 0; CS.alpha[i] = 1; } CS.commit(); };
  const update = (t, camera) => S.update(t, camera);
  return { S, DY, k, say, guard, muzzle, drip, casings, update };
}

/** rifle with a barrel that bends: set(b) 0 = straight .. 1 = folded back into a U (upward). Barrel along local +z. */
export function bentRifle(parent, mat) {
  const g = new THREE.Group(); parent.add(g); const body = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.13, 0.55), mat)); body.position.z = -0.27; g.add(body);
  const grip = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.06), mat)); grip.position.set(0, -0.12, -0.2); g.add(grip);
  const bar = K.tagMesh(new THREE.Mesh(new THREE.BufferGeometry(), mat)); g.add(bar); const L = 0.18, Lb = 0.42, R0 = 0.016, tip = new THREE.Object3D(); g.add(tip);
  const at = (s, b) => { if (s <= L || b < 1e-3) return new THREE.Vector3(0, 0.03, s); const R = Lb / (b * Math.PI), th = (s - L) / R; return new THREE.Vector3(0, 0.03 + R - R * Math.cos(th), L + R * Math.sin(th)); };
  const set = b => { const pts = []; for (let i = 0; i <= 24; i++) pts.push(at((L + Lb) * i / 24, b)); bar.geometry.dispose(); bar.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, R0, 10, false); tip.position.copy(pts[24]); };
  set(0); return { root: g, set, tip, at };
}

/** a worker body under the close-up bust, so high angles do not show where the bust ends: its head and +x arm are hidden (the bust supplies them).
 *  place the bust root at at.y + 1.58 */
export function guardBody(E, at, yaw) {
  const GM = P.crewMats(); GM.slicker = K.toon('#3a4150', '#171b23', { mid: '#272d38', edge: 0.5 }); GM.helmet = K.toon('#2a2d33', '#0e0f12'); GM.reflect = K.toon('#59606e', '#2a2f38');
  const w = P.worker(GM); E.scene.add(w.root); w.root.scale.setScalar(0.88); w.root.position.copy(at); w.root.rotation.y = yaw; w.set({});
  w.root.traverse(o => { if (!o.isGroup) return; if (Math.abs(o.position.y - 0.88) < 1e-3 && o.position.x === 0) o.visible = false; if (Math.abs(o.position.x - 0.29) < 1e-3 && Math.abs(o.position.y - 0.66) < 1e-3) o.visible = false; });
  return w;
}
