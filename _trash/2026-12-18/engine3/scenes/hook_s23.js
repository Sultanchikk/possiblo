// Hook shot 23: extreme close, dutch angle. His fists close on the skid; the metal bends under his fingers. Metal squeal.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito } from '/scenes/lib/kirito.js'; import { heli } from '/scenes/lib/heli.js'; import { HANG, hangFrom } from '/scenes/lib/grip.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles, GLOW } = E; const W = world(E); const [hx, hy, hz] = W.R.helipad; const r = K.rnd(23); GLOW.amount = 0.6;
  const H = heli(scene); H.root.position.set(hx + 4, hy + 14, hz + 2); H.root.rotation.set(0.05, 0, -0.06); H.root.updateMatrixWorld(true);
  const ZG = 1.0, P = new THREE.Vector3(1.35, 0, ZG).applyMatrix4(H.root.matrixWorld);
  const k = kirito(scene); k.set(HANG); k.curl('L', 0); k.curl('R', 0); hangFrom(k, P.clone().add(new THREE.Vector3(0, -0.1, 0)), -Math.PI / 2, 'R');
  const NR = 300, RN = addParticles(NR, { col: '#c9d6ea', stretch: 1 }), rn = []; for (let i = 0; i < NR; i++) rn.push([(r() - 0.5) * 3, r(), (r() - 0.5) * 3, 0.004 + r() * 0.006]);
  const CLOSE = 6, BEND = 13;
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = 35 + t; H.spin(t);
    const c = K.ease((f - CLOSE) / 7); k.curl('L', c, c); k.curl('R', c, c);
    const b = K.ease((f - BEND) / 16); H.bend(1, ZG, -0.9 * b); k.root.position.y -= 0; k.vein(c);
    const dy = -0.25 * b; hangFrom(k, P.clone().add(new THREE.Vector3(0, -0.1 + dy, 0)), -Math.PI / 2, 'R');      // hands sink with the bending tube
    const tw = Math.sin(f * 0.9) * 0.01 * b;
    const tgt = P.clone().add(new THREE.Vector3(0, dy - 0.03, 0));
    camera.fov = 34; camera.position.set(tgt.x + 0.7, tgt.y - 0.1, tgt.z + 0.45); camera.lookAt(tgt); camera.rotateZ(0.38 + tw); camera.updateMatrixWorld(); W.sea.follow(camera);
    for (let i = 0; i < NR; i++) { const q = rn[i], a = (t * 3 + q[1]) % 1; RN.pos[i * 3] = P.x + q[0]; RN.pos[i * 3 + 1] = P.y + 1.5 - a * 3; RN.pos[i * 3 + 2] = P.z + q[2]; RN.size[i] = q[3]; RN.alpha[i] = 0.5; RN.vel[i * 3] = 6; RN.vel[i * 3 + 1] = -14; RN.vel[i * 3 + 2] = 0; }
    RN.commit();
  } };
}
