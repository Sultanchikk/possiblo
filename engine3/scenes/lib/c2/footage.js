// Drone footage at 8,000 m (c2 s05, s06, s12): black water, the drone's lamp beam, silt, a man swimming with no tank.
// Rendered clean in 3D; post/c2_footage.py turns it into grainy teal drone video with a HUD.
import * as K from '/core/kit.js'; import { tribesman } from '/scenes/lib/stubs/tribe.js';   // PLACEHOLDER: switch to /scenes/lib/tribe.js
const { THREE } = K;
export function footage(E, { who = 'kai' } = {}) {
  const { scene, G, SKY, INK, GLOW, RAIN, addParticles, addBeams } = E; RAIN.on = false; const R = K.rnd(17);
  Object.assign(SKY, { under: true, top: K.hex('#020a0c'), deep: K.hex('#000304'), hor: K.hex('#03100f'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.2, 0.5, 0.85).normalize(); G.uSunI.value = 0.9; G.uAmb.value = 0.0; G.uNPL.value = 1;
  G.uFogCol.value = K.hex('#02090a'); G.uFogStart.value = 1.5; G.uFogEnd.value = 13; G.uFogMax.value = 0.97; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#000000'), far: K.hex('#02090a'), near: 3, farD: 14, width: 1.6 }); GLOW.amount = 0.3; GLOW.thresh = 0.8;
  const man = tribesman(scene, who); man.root.rotation.x = Math.PI / 2;               // lying along +z, face down
  // rock shelf far below and a wall on the left, barely seen
  const rock = K.toon('#3a4a48', '#0c1414', { mid: '#1e2a2a' });
  for (let i = 0; i < 26; i++) { const m = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + R() * 2, 1), rock)); m.position.set(-8 + R() * 16, -6.5 - R() * 1.5, -10 + R() * 26); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.y = 0.45; scene.add(m); }
  for (let i = 0; i < 22; i++) { const m = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(2 + R() * 2, 1), rock)); m.position.set(-7.5 - R() * 1.5, -6 + R() * 12, -10 + R() * 26); m.rotation.set(R() * 3, R() * 3, R() * 3); m.scale.x = 0.5; scene.add(m); }
  const NS = 1400, silt = addParticles(NS, { col: '#a9d8cc', soft: 0.5 }), sp = [];
  for (let i = 0; i < NS; i++) sp.push([(R() - 0.5) * 14, (R() - 0.5) * 9, -6 + R() * 22, 0.006 + R() * R() * 0.03, R() * 6.28]);
  const bubbles = addParticles(30, { col: '#cfeee6', ring: true });
  return { man, silt, bubbles, update(t, cam) {
    // the drone lamp: a point light riding with the camera
    G.uPL.value[0].copy(cam.position); G.uPLc.value[0].set(0.7, 1.0, 0.95); G.uPLr.value[0] = 9;
    for (let i = 0; i < NS; i++) { const q = sp[i]; silt.pos[i * 3] = q[0] + Math.sin(t * 0.3 + q[4]) * 0.15; silt.pos[i * 3 + 1] = q[1] + Math.cos(t * 0.25 + q[4]) * 0.1 - t * 0.05; silt.pos[i * 3 + 2] = q[2];
      const d = cam.position.distanceTo(new THREE.Vector3(silt.pos[i * 3], silt.pos[i * 3 + 1], silt.pos[i * 3 + 2])); silt.size[i] = q[3]; silt.alpha[i] = Math.max(0, 1 - d / 9) * 0.9; }
    silt.commit();
  }, swim(t, { speed = 0.6, z0 = 0, look = 0 } = {}) {
    // breaststroke-ish cycle; root moves along +z. look: 0..1 turns the head and shoulders up towards the camera
    const c = t * 2.2, a = Math.sin(c), k = Math.sin(c + 1.2);
    man.root.position.z = z0 + t * speed;
    man.set({ spine: [-0.08 * Math.sin(c - 0.8), look * 0.25, 0], neck: [-0.55 - look * 0.2, look * 0.9, 0],
      shL: [-2.95 + look * 1.2, 0, -0.12 - look * 0.4], shR: [-2.95 + look * 1.6, 0, 0.12 + look * 0.5], elL: [-0.15 - look * 0.6, 0, 0], elR: [-0.15 - look * 0.8, 0, 0],
      hipL: [0.18 * a, 0, -0.03], hipR: [0.18 * a, 0, 0.03], knL: [0.25 + 0.3 * Math.max(0, k), 0, 0], knR: [0.25 + 0.3 * Math.max(0, k), 0, 0], anL: [0.5, 0, 0], anR: [0.5, 0, 0] });
    man.face({ look: [look * -0.3, look * 0.6], brow: 0.1 * look, open: 0 });
  } };
}
