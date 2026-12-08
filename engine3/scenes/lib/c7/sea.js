// c7 scene D: the open sea off the platform's +z side. The flagship is moored out there (bow +x), the wounded warriors float in between,
// Helix speedboats run out to fish them. Lightning for the breach.
//   const S = sea(E, opts) -> {W, ship, boats[], men[], bolt(strength), update(t, camera)}
//   opts: {boats: [[x, z, yaw]], men: n (warriors in the water), ship: bool}
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { waveHeight } from '/scenes/lib/ocean.js';
import { speedboat } from '/scenes/lib/fleet.js'; import { flagship } from '/scenes/lib/c7/flagship.js';   // sailing flagship: c7's own (user's decision)
import { tribesman } from '/scenes/lib/tribe.js';
const { THREE } = K;
export { FPS };
export const SHIP = [5, 0, 118];          // flagship centre: moored off the +z side, parallel to the platform, bow toward +x
export const POOL = [-6, 48];            // where the warriors float

export function sea(E, opts = {}) {
  const { scene, SKY, addBeams, G } = E; const r = K.rnd(opts.seed ?? 35);
  const AMP = opts.amp ?? 1.0, W = world(E, { sea: { amp: AMP } });
  let ship = null; if (opts.ship !== false) { ship = flagship(scene); ship.root.position.set(...SHIP); ship.root.rotation.y = Math.PI / 2; }
  const boats = (opts.boats || []).map(([x, z, yaw]) => { const b = speedboat(scene); b.root.position.set(x, 0, z); b.root.rotation.y = yaw; b.base = [x, z, yaw]; return b; });
  // warriors in the water: heads and shoulders out, arms over a bit of floating wreckage
  const kinds = ['warrior', 'kai', 'warrior', 'crowdF', 'warrior', 'crowdM', 'crowdF', 'warrior'];
  const men = []; for (let i = 0; i < (opts.men ?? 0); i++) { const m = tribesman(scene, kinds[i % kinds.length], { weapon: null }); const a = r() * 6.28, d = 1.5 + r() * 5;
    m.x = POOL[0] + Math.cos(a) * d * 1.4; m.z = POOL[1] + Math.sin(a) * d; m.ph = r() * 6; m.root.rotation.y = r() * 6.28;
    m.set({ shL: [-1.2, 0, 0.6], shR: [-1.1, 0, -0.5], elL: [-0.6, 0, 0], elR: [-0.7, 0, 0] }); m.face && m.face({ open: 0.3, brow: 0.2 }); men.push(m); }
  // lightning: a jagged bolt (thin additive beams) far behind, plus a sky flash
  const bolts = []; { let p = new THREE.Vector3(opts.boltAt?.[0] ?? -60, 160, opts.boltAt?.[1] ?? 300); const list = [];
    for (let i = 0; i < 14; i++) { const q = p.clone().add(new THREE.Vector3((r() - 0.5) * 22, -12, (r() - 0.5) * 8)); list.push({ from: p.toArray(), to: q.toArray(), r0: 0.5, r1: 0.5 }); if (i % 4 === 2) list.push({ from: q.toArray(), to: q.clone().add(new THREE.Vector3((r() - 0.5) * 30, -18, 0)).toArray(), r0: 0.3, r1: 0.2 }); p = q; }
    bolts.push(addBeams(list, { col: '#eef4ff', intensity: 0 })); }
  const sky0 = { top: SKY.top.clone(), hor: SKY.hor.clone(), cloud: SKY.cloud.clone(), cloudShd: SKY.cloudShd.clone() }, white = K.hex('#dfe8ff');
  const bolt = (s = 0) => { for (const b of bolts) b.mat.uniforms.uI.value = s * 6; for (const k of Object.keys(sky0)) SKY[k].copy(sky0[k]).lerp(white, s * 0.75); G.uSunI.value = 0.9 * (1 - s * 0.75); };
  const update = (t, camera) => {
    G.uTime.value = 50 + t;
    for (const m of men) { const h = waveHeight(m.x, m.z, 50 + t, AMP); m.root.position.set(m.x, h - 0.9 + Math.sin(t * 1.3 + m.ph) * 0.05, m.z); }
    for (const b of boats) if (!b.free) { const [x, z] = [b.root.position.x, b.root.position.z]; const h = waveHeight(x, z, 50 + t, AMP); b.root.position.y = h - 0.1;
      const hx = waveHeight(x + 2, z, 50 + t, AMP), hz = waveHeight(x, z + 2, 50 + t, AMP); b.root.rotation.x = -(hz - h) * 0.25; b.root.rotation.z = (hx - h) * 0.25; }
    camera.updateMatrixWorld(); W.sea.follow(camera);
  };
  return { W, ship, boats, men, bolt, update, rnd: r };
}

/** a short white V of wake behind a boat moving along its +z: call per frame with particles from addParticles */
export function wakes(E, n = 600) {
  const P = E.addParticles(n, { col: '#e4eef6', soft: 0.5 }), r = K.rnd(77); const q = []; for (let i = 0; i < n; i++) q.push([r(), (r() - 0.5) * 2, r()]);
  return (boats, t, speedFn = () => 1) => { const per = Math.floor(n / Math.max(1, boats.length)); boats.forEach((b, j) => { const s = speedFn(b); const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(b.root.quaternion), sd = new THREE.Vector3(fw.z, 0, -fw.x);
    for (let k = 0; k < per; k++) { const i = j * per + k, [a, l, c] = q[i], back = 4 + a * 22 * s; const p = b.root.position.clone().addScaledVector(fw, -back).addScaledVector(sd, l * (0.8 + back * 0.28));
      P.pos.set([p.x, 0.15 + c * 0.25, p.z], i * 3); P.size[i] = s > 0.05 ? 0.12 + c * 0.16 : 0; P.alpha[i] = 0.75 * (1 - a); } }); P.commit(); };
}
