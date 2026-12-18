// Hook shot 17: looking straight down the trench from the top. A white streak races up at the lens through bubbles and passes it. "It isn't a whale."
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import * as Deep from '/scenes/lib/deep.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, addHalos, addBeams, addParticles } = E; const r = K.rnd(17);
  const M = Deep.mats(); Deep.trench(M, { width: 70 }); K.flush(scene);
  Object.assign(SKY, { under: true, top: K.hex('#0a2536'), deep: K.hex('#010409'), hor: K.hex('#061826'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.2, 0.95, 0.1).normalize(); G.uSunI.value = 0.8; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#02080e'); G.uFogStart.value = 5; G.uFogEnd.value = 300; G.uFogMax.value = 1; G.uFogH.value = 1e9; G.uNPL.value = 1; G.uPLc.value[0].set(K.hex('#e8f6ff')); G.uPLr.value[0] = 60;
  Object.assign(INK, { col: K.hex('#020407'), far: K.hex('#0c1a24'), near: 30, farD: 500, width: 1.3 }); GLOW.amount = 1.4; GLOW.thresh = 0.55; GLOW.tint = K.hex('#e8f6ff');
  const X = 0, Z = 0, CY = 330; const PX = u => 14 - 30 * Math.pow(u, 3), PZ = u => 8 - 10 * Math.pow(u, 3);
  const head = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), K.flat('#ffffff', { ink: false }))); scene.add(head);
  const tail = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.9, 1, 16, 1, true), K.flat('#dff2ff', { ink: false }))); scene.add(tail);
  const halo = addHalos([[0, 0, 0]], { size: 14, minPx: 10, col: '#e8f6ff', intensity: 1.2 });
  // bubbles: a wake that trails the streak + bubbles rising everywhere in the column
  const NB = 2600, B = addParticles(NB, { col: '#bfe6f5', ring: true }), bb = []; for (let i = 0; i < NB; i++) { const a = r() * 6.283, rr = Math.pow(r(), 0.6) * 7; bb.push([Math.cos(a) * rr, Math.sin(a) * rr, r(), 0.15 + r() * 0.5, r() * 6]); }
  const NS = 1200, P = addParticles(NS, { col: '#7fa3b6', soft: 0.6 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 60, CY - r() * 320, (r() - 0.5) * 60, 0.05 + r() * 0.12]);
  camera.fov = 62; camera.up.set(0, 0, -1);
  const yOf = f => { const u = f / 44; return 20 + (CY + 8 - 20) * Math.pow(u, 2.6); };       // accelerates toward the lens
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = t; const y = yOf(f), yp = yOf(Math.max(0, f - 3));
    const u = f / 44, hx = PX(u), hz = PZ(u); head.position.set(hx, y, hz); head.scale.setScalar(1.2); halo.position.set(hx, y, hz);
    const L = Math.max(1, (y - yp) * 3 + 20); tail.position.set(hx, y - L / 2, hz); tail.scale.set(1.2, L, 1.2);
    G.uPL.value[0].set(hx, y, hz);
    for (let i = 0; i < NB; i++) { const q = bb[i]; const by = y - q[2] * 120; const age = Math.max(0, (y - by) / 40); B.pos[i * 3] = hx + q[0] * (0.3 + age); B.pos[i * 3 + 1] = by + age * 3; B.pos[i * 3 + 2] = hz + q[1] * (0.3 + age);
      B.size[i] = q[3] * (1 + age * 0.5); B.alpha[i] = by > 15 ? 0.7 * Math.exp(-age * 0.5) : 0; }
    B.commit();
    for (let i = 0; i < NS; i++) { const q = sp[i]; P.pos[i * 3] = q[0]; P.pos[i * 3 + 1] = q[1] + t * 0.2; P.pos[i * 3 + 2] = q[2]; P.size[i] = q[3]; P.alpha[i] = 0.5; }
    P.commit();
    camera.position.set(-24, CY, -4); camera.lookAt(10, 0, 10);
  } };
}
