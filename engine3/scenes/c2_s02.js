// c2 s02 (2.4-4.6 s, 66 f): kitchen, morning. Medium, slight high angle, normal lens. Mom and Dad (Helix badges) whisper over the laptop;
// Kirito out of focus in the left foreground. Slow push-in. Small motion: steam from the mug, the curtain/palms in the window. Light: warm sun from the left window.
import * as K from '/core/kit.js'; import { breakfast } from '/scenes/lib/c2/breakfast.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, addParticles } = E;
  const S = breakfast(E); const { tx, ty, tz } = S; const kid = S.kid;
  const st = addParticles(60, { col: '#ffffff', soft: 0.85 });
  const isM = matte(E, [S.dad.root, S.mom.root, S.lt.grp], [st]);
  camera.fov = 32; const P0 = new THREE.Vector3(-0.3, 1.45, -1.98), P1 = new THREE.Vector3(-0.3, 1.43, -1.78), T = new THREE.Vector3(-0.5, 1.05, 0.45);
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camera.position.lerpVectors(P0, P1, K.ease(f / 65)); camera.lookAt(T); camera.updateMatrixWorld();
    const talk = Math.max(0, Math.sin(t * 9)) * 0.35 * (Math.sin(t * 2.3) > -0.2 ? 1 : 0);
    S.mom.face({ open: talk, look: [-0.6, -0.5], blink: f > 40 && f < 44 ? 1 : 0, brow: -0.2, tense: 0.3 }); S.dad.face({ look: [0.1, -0.6], blink: f > 12 && f < 16 ? 1 : 0, brow: -0.1 });
    kid.face({ lookX: 0.7, lookY: 0.2 });
    if (!isM) { for (let i = 0; i < 60; i++) { const a = ((i / 60) + t * 0.35) % 1; st.pos[i * 3] = tx + 0.42 + Math.sin(i * 3 + t * 2) * 0.02 * a * 3; st.pos[i * 3 + 1] = ty + 0.12 + a * 0.3; st.pos[i * 3 + 2] = tz + 0.3 + Math.cos(i * 5) * 0.02;
      st.size[i] = 0.012 + a * 0.03; st.alpha[i] = 0.12 * Math.sin(a * Math.PI); } st.commit(); }
  } };
}
