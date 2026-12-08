import * as K from '/core/kit.js'; import { house, laptop, PLAN } from '/scenes/lib/c2/house.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; GLOW.amount = 0.4; GLOW.thresh = 0.85;
  Object.assign(SKY, { under: true, top: K.hex('#10131c'), deep: K.hex('#10131c'), hor: K.hex('#10131c'), glowA: 0, cover: 0 });
  G.uSunL.value.set(-0.3, 0.6, 0.5).normalize(); G.uSunI.value = 0.25; G.uAmb.value = 0.0; G.uFogStart.value = 50; G.uFogEnd.value = 100;
  const [tx, ty, tz] = PLAN.table;
  G.uNPL.value = 2; G.uPL.value[0].set(tx, 1.65, tz); G.uPLc.value[0].set(1, 0.8, 0.5); G.uPLr.value[0] = 4.5;
  G.uPL.value[1].set(tx - 0.2, 0.95, tz - 0.05); G.uPLc.value[1].set(0.5, 0.7, 1.0); G.uPLr.value[1] = 1.2;
  Object.assign(INK, { col: K.hex('#1a1020'), far: K.hex('#1a1020'), near: 3, farD: 20, width: 2.0 });
  const H = house(E, { night: true });
  const lt = laptop(scene, (g, w, h) => { g.fillStyle = '#0c1a26'; g.fillRect(0, 0, w, h); g.fillStyle = '#5fd0ff'; g.font = 'bold 48px monospace'; g.fillText('UPLOADING...', 80, 200); g.strokeStyle = '#5fd0ff'; g.lineWidth = 4; g.strokeRect(80, 300, 860, 60); g.fillRect(80, 300, 860 * 0.34, 60); g.fillText('34%', 80, 450); });
  lt.grp.position.set(tx - 0.2, ty, tz + 0.12); lt.grp.rotation.y = Math.PI; lt.scr.update();
  const dad = adult(scene, 'dad'); dad.set(ADULT_POSES.type); dad.root.position.set(tx - 0.35, 0, tz + 0.62); dad.root.rotation.y = Math.PI; dad.ground(0); dad.root.position.y = -0.0;
  const mom = adult(scene, 'mom'); mom.set(ADULT_POSES.sit); mom.root.position.set(tx + 0.35, 0, tz + 0.62); mom.root.rotation.y = Math.PI;
  for (const a of [dad, mom]) { a.root.updateMatrixWorld(true); const v = new THREE.Vector3(); a.J.hips.getWorldPosition(v); a.root.position.y += 0.56 - v.y; }
  camera.fov = 40;
  return { frames: 3, update(f) { H.update(f / 30);
    if (f == 0) { camera.position.set(1.6, 1.5, -1.9); camera.lookAt(-0.4, 0.9, 0.3); }
    if (f == 1) { camera.position.set(0.6, 1.15, 1.9); camera.lookAt(0.6, 1.1, -2.5); }
    if (f == 2) { camera.position.set(1.2, 1.3, -4.6); camera.lookAt(-2.0, 1.2, -3.0); }
  } };
}
