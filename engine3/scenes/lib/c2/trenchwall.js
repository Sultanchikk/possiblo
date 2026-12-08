// c2 s07/s08: the trench wall seen from the open water, an animated cross-section: a dark cliff with rows of caves, each with a tiny
// warm fish-oil lamp; one cave (the hero cave) is built deep, with people moving inside. Wall plane ~ z = 0, facing +z.
import * as K from '/core/kit.js'; import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
const { THREE } = K;
export const HERO = new THREE.Vector3(2.0, -1.0, 0);
export function trenchWall(E, { people = true } = {}) {
  const { scene, G, SKY, INK, GLOW, RAIN, addParticles, addHalos } = E; RAIN.on = false; const R = K.rnd(31);
  Object.assign(SKY, { under: true, top: K.hex('#04131f'), deep: K.hex('#01060b'), hor: K.hex('#061a2a'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.3, 0.8, 0.5).normalize(); G.uSunI.value = 0.55; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#031220'); G.uFogStart.value = 6; G.uFogEnd.value = 70; G.uFogMax.value = 0.9; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#01040a'), far: K.hex('#04101c'), near: 8, farD: 60, width: 1.7 }); GLOW.amount = 0.8; GLOW.thresh = 0.7; GLOW.tint = K.hex('#ffb060');
  const rock = K.toon('#33465a', '#0a121c', { mid: '#1b2838', edge: 0.4, surface: `{ float n = sin(vWPos.x * 1.7 + sin(vWPos.y * 2.3)) * sin(vWPos.y * 1.3 + vWPos.z); if (n > 0.6) { lit *= 0.85; mid *= 0.85; } }` });
  // wall: displaced plane
  const g = new THREE.PlaneGeometry(90, 70, 180, 140); const P = g.attributes.position;
  const disp = (x, y) => 0.9 * Math.sin(x * 0.35 + Math.sin(y * 0.2) * 2) + 0.5 * Math.sin(y * 0.6 + x * 0.17) + 0.25 * Math.sin(x * 1.3 + y * 1.1) + (y > 0 ? 0 : -0.04 * y * y * 0.1);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, disp(x, y)); } g.computeVertexNormals();
  const wallM = K.toon('#33465a', '#0a121c', { mid: '#1b2838', edge: 0.4, surface: `{ float n = sin(vWPos.x * 1.7 + sin(vWPos.y * 2.3)) * sin(vWPos.y * 1.3 + vWPos.z); if (n > 0.6) { lit *= 0.85; mid *= 0.85; } }`,
    post: `if (length((vWPos.xy - vec2(${HERO.x.toFixed(2)}, ${(HERO.y + 0.5).toFixed(2)})) / vec2(2.5, 1.65)) < 1.0) discard;` });
  const wall = K.tagMesh(new THREE.Mesh(g, wallM)); scene.add(wall);
  // ledges under the cave rows
  for (const y of [-11.5, -6.5, -1.6, 3.4, 8.4]) for (let x = -40; x < 40; x += 3 + R() * 3) { const m = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(2.5 + R() * 3, 0.35, 1.2 + R()), rock)); m.position.set(x, y - 0.4, disp(x, y) + 0.4); m.rotation.z = (R() - 0.5) * 0.2; scene.add(m); }
  // caves: dark mouths with a warm glow at the back; lamps as halos
  const mouth = K.toon('#140d0a', '#050303', { edge: 0.0 }), glow = K.flat('#ff9c48'), lampP = [], caves = [];
  for (const y of [-10, -5, 0, 5, 10]) for (let x = -38; x < 38; x += 6.5 + R() * 6) {
    if (Math.abs(x - HERO.x) < 3 && Math.abs(y - HERO.y - 1) < 2) continue;
    const z = disp(x, y), w = 1.1 + R() * 0.8, h = 0.9 + R() * 0.5; const m = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(1, 20), mouth)); m.scale.set(w, h, 1); m.position.set(x, y, z + 0.08); scene.add(m);
    const gl = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(1, 16), glow)); gl.scale.set(w * 0.45, h * 0.35, 1); gl.position.set(x + (R() - 0.5) * w * 0.4, y - h * 0.3, z + 0.1); scene.add(gl);
    lampP.push([gl.position.x, gl.position.y + 0.1, z + 0.3]); caves.push(gl); }
  // the hero cave: a real recess with an inner lit room
  const hc = new THREE.Group(); hc.position.copy(HERO); hc.position.z = disp(HERO.x, HERO.y) - 0.2; scene.add(hc);
  const inner = K.toon('#7a5a46', '#1e1410', { mid: '#4a3428', side: THREE.BackSide }); const room = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16, 0, Math.PI * 2, 0, Math.PI), inner)); room.scale.set(1.3, 0.85, 1.0); room.position.set(0, 0.6, -1.6); hc.add(room);
  const flr = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.2, 24), K.toon('#5a4234', '#1a120e'))); flr.position.set(0, -0.6, -1.4); flr.scale.set(1.1, 1, 0.9); hc.add(flr);
  const rim = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.45, 10, 30), rock)); rim.scale.set(1.25, 0.8, 1); rim.position.set(0, 0.5, 0.15); hc.add(rim);
  const lamps = []; for (const [x, y, z] of [[-1.2, -0.1, -1.6], [1.3, 0.2, -2.2], [0.1, 0.9, -3.0]]) { const l = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), K.flat('#ffd090'))); l.position.set(x, y, z); hc.add(l); lamps.push(l); }
  // simple shelves / pots / a sleeping mat
  const pot = K.toon('#9a6a44', '#3e2616'); for (const [x, z] of [[-1.6, -1.2], [-1.3, -1.5], [1.7, -1.6]]) { const p = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.35, 12), pot)); p.position.set(x, -0.35, z); hc.add(p); }
  const mat = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 0.8), K.toon('#6a7a4a', '#2a3418'))); mat.position.set(0.5, -0.47, -2.3); hc.add(mat);
  const folk = [];
  if (people) for (const [k, x, z, ry] of [['nalu', -0.7, -1.3, 0.5], ['toa', 0.9, -1.1, -0.6], ['old_woman', 0.2, -2.6, 0.1]]) { const p = tribesman(scene, k); hc.add(p.root); p.root.position.set(x, -0.5, z); p.root.rotation.y = ry; p.set({ shL: [0, 0, -0.1], shR: [0, 0, 0.1], elL: [0.2, 0, 0], elR: [0.2, 0, 0] }); folk.push(p); }
  const hp = new THREE.Vector3(); lamps.forEach(l => { l.getWorldPosition(hp); lampP.push([hp.x, hp.y, hp.z]); });
  const halos = addHalos(lampP, { size: 0.7, minPx: 5, col: '#ffb46a', intensity: 1.0 });
  // marine snow
  const NS = 1600, snow = addParticles(NS, { col: '#8fb6d0', soft: 0.6 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(R() - 0.5) * 40, (R() - 0.5) * 30, 0.5 + R() * 24, 0.02 + R() * R() * 0.08, R() * 6]);
  return { wall, caves, hc, lamps, folk, update(t, cam) {
    G.uNPL.value = 3; lamps.forEach((l, i) => { l.getWorldPosition(G.uPL.value[i]); G.uPL.value[i].z += 0.3; const fl = 0.85 + 0.15 * Math.sin(t * 13 + i * 2) * Math.sin(t * 7.3 + i); G.uPLc.value[i].setRGB(1 * fl, 0.62 * fl, 0.32 * fl); G.uPLr.value[i] = 3.2 * fl; });
    caves.forEach((c, i) => { const s = 0.9 + 0.1 * Math.sin(t * 9 + i * 1.7); c.scale.y = Math.abs(c.scale.y) * 0 + 0.35 * s * (c.userData.h0 || (c.userData.h0 = c.scale.y / 0.35)); });
    for (let i = 0; i < NS; i++) { const q = sp[i]; snow.pos[i * 3] = q[0] + Math.sin(t * 0.2 + q[4]) * 0.3; snow.pos[i * 3 + 1] = ((q[1] - t * 0.25 + 15) % 30 + 30) % 30 - 15; snow.pos[i * 3 + 2] = q[2]; snow.size[i] = q[3]; snow.alpha[i] = 0.55; }
    snow.commit();
  } };
}
