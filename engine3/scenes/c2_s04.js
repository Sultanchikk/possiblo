// c2 s04 (6.2-7.8 s, 48 f): insert over Dad's shoulder, long lens. Dad's dark fingers on the trackpad drag the footage forward; the screen beyond is soft.
// Slow push-in. Small motion: the finger drag, the cursor. Light: warm morning sun from the left window, cold screen glow.
import * as K from '/core/kit.js'; import { breakfast } from '/scenes/lib/c2/breakfast.js'; import { insertArm, drawFeed } from '/scenes/lib/c2/sets.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E;
  const S = breakfast(E, { screenDraw: (g, w, h, t) => { drawFeed(g, w, h, t); const cx = w * (0.3 + 0.25 * Math.min(1, t / 1.4)), cy = h * 0.6; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 34); g.lineTo(cx + 10, cy + 25); g.lineTo(cx + 22, cy + 25); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(40, h - 90, w - 80, 6); g.fillStyle = '#ff5050'; g.fillRect(40, h - 92, (w - 80) * (0.3 + 0.25 * Math.min(1, t / 1.4)), 10); } });
  const { tx, ty, tz } = S; S.dad.root.visible = true;
  // the dad's own arms are hidden in this insert; a posed close-up forearm takes the right hand
  S.dad.H.L.visible = false; S.dad.H.R.visible = false;
  const L = S.lt.grp.position; const pad = new THREE.Vector3(L.x, ty + 0.03, L.z + 0.075);
  const A = insertArm(E.scene, S.dad, { s: -1, curl: [0.05, 0.55, 0.7, 0.8], thumb: 0.4 }); A.grp.position.set(pad.x + 0.03, pad.y + 0.022, pad.z + 0.1); A.grp.rotation.set(0.12, 0.35, 0);
  const isM = matte(E, [A.grp, S.lt.grp]);
  S.lt.sm.uniforms.uOn.value = 1;
  camera.fov = 24; const C0 = new THREE.Vector3(L.x + 0.05, ty + 0.4, L.z + 0.62), C1 = new THREE.Vector3(L.x + 0.04, ty + 0.37, L.z + 0.55);
  return { frames: 48, update(f) {
    const t = f / 30; G.uTime.value = t; S.H.update(t + 3.8); S.lt.scr.update(t);
    camera.position.lerpVectors(C0, C1, K.ease(f / 47)); camera.lookAt(L.x - 0.02, ty + 0.07, L.z - 0.02); camera.updateMatrixWorld();
    const d = K.ease(f / 42); A.grp.position.x = pad.x + 0.03 - 0.035 * d; A.grp.position.z = pad.z + 0.1 + 0.01 * Math.sin(d * 3);
  } };
}
