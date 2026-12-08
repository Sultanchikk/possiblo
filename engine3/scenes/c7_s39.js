// c7 s39: hold on black water. Far below, two huge eyes open. Silence, one heartbeat.
import * as K from '/core/kit.js'; import { megalodon } from '/scenes/lib/stubs/creatures.js';   // PLACEHOLDER: switch to /scenes/lib/creatures.js
const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles } = E, N = 60; const r = K.rnd(39);
  Object.assign(SKY, { under: true, top: K.hex('#03101a'), deep: K.hex('#000204'), hor: K.hex('#020a10'), glowA: 0, cover: 0 }); RAIN.on = false; GLOW.amount = 0.35; GLOW.thresh = 0.6;
  G.uSunL.value.set(0.1, 1, 0.2).normalize(); G.uSunI.value = 0.035; G.uAmb.value = 0.0; G.uNPL.value = 0;
  G.uFogCol.value = K.hex('#01060a'); G.uFogStart.value = 4; G.uFogEnd.value = 30; G.uFogMax.value = 0.9; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#000000'), far: K.hex('#01050a'), near: 10, farD: 60, width: 1.6 });
  const m = megalodon(scene); m.root.position.set(0, -30, 0); m.root.rotation.set(-0.75, 0, 0); m.M.shine.uniforms ? 0 : 0; const dk = K.toon('#16222b', '#040709'), dkb = K.toon('#28343c', '#06090b'); m.root.traverse(o => { if (o.isMesh) o.material = o.material === m.M.belly ? dkb : dk; });
  const shine = new THREE.MeshBasicMaterial({ color: '#8cc4ea' }); for (const p of m.eyeParts) { p.hl.scale.multiplyScalar(2.0); p.hl.material = shine; p.e.scale.setScalar(1.3); }
  m.M.eye.color && 0;       // nose up, toward the lens above
  const EG = addParticles(2, { col: '#a8dcff', additive: true, soft: 0.8 });
  const NS = 500, SI = addParticles(NS, { col: '#4f7f95', soft: 0.6 }); const si = []; for (let i = 0; i < NS; i++) si.push([(r() - 0.5) * 16, -2 - r() * 26, (r() - 0.5) * 16, 0.01 + r() * 0.04]);
  return { frames: N, update(f) {
    const t = f / FPS0; G.uTime.value = t; m.swim(t * 0.3); m.jaw(0.05); m.eyes(K.ease((f - 22) / 10));
    const hp = m.head.getWorldPosition(new THREE.Vector3()); camera.position.set(hp.x + 3, hp.y + 14, hp.z + 17); camera.lookAt(hp.x, hp.y - 0.5, hp.z); camera.fov = 22; camera.updateProjectionMatrix();
    for (let i = 0; i < NS; i++) { const q = si[i]; SI.pos.set([q[0], q[1] + Math.sin(t + i) * 0.03, q[2]], i * 3); SI.size[i] = q[3]; SI.alpha[i] = 0.5; } SI.commit();
    const o = K.ease((f - 22) / 10); m.root.updateMatrixWorld(true); m.eyeParts.forEach((p, i) => { const w = p.e.getWorldPosition(new THREE.Vector3()); w.lerp(camera.position, 0.12); EG.pos.set([w.x, w.y, w.z], i * 3); EG.size[i] = 0.42 * o; EG.alpha[i] = 0.7 * o; }); EG.commit();
  } };
}
const FPS0 = 30;
