// close-up check of hands: open / half / fist, from front and side
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E;
  Object.assign(SKY, { under: false, top: K.hex('#a9a9b3'), hor: K.hex('#c9c9d0'), cover: 0, glowA: 0 }); RAIN.on = false; GLOW.amount = 0.2;
  G.uSunL.value.set(0.5, 0.7, 0.6).normalize(); G.uSunI.value = 1.0; G.uFogMax.value = 0; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#060408'), far: K.hex('#060408'), near: 30, farD: 100, width: 2.0 });
  const ks = [0, 0.5, 1, 1].map((c, i) => { const k = kirito(scene); k.set(POSES.stand); k.curl('R', c); k.root.position.x = i * 2.5; k.root.rotation.y = i === 3 ? -Math.PI / 2 : 0; k.ground(0); return k; });
  { const k = ks[0]; for (const n of ['elR','wrR','handR','th0R','th1R','th2R','thTR','idx0R','idxTR']) { const p = new THREE.Vector3(); k.J[n].getWorldPosition(p); p.x -= k.root.position.x; console.log(n, p.toArray().map(v => v.toFixed(3)).join(' ')); } }
  camera.fov = 22; const views = [[0, 'x'], [0, 'z'], [2, 'x'], [2, 'z'], [1, 'x'], [1, 'z']];
  return { frames: views.length, update(f) { const [i, ax] = views[f]; const h = new THREE.Vector3(); ks[i].J.handR.getWorldPosition(h); h.y -= 0.06;
    camera.position.copy(h).add(ax === 'x' ? new THREE.Vector3(0.5, 0.05, 0.1) : new THREE.Vector3(0.12, 0.05, 0.55)); camera.lookAt(h); } };
}
