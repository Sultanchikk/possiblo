// c2 s45 (107.8-110.2 s, 72 f): the kitchen wall, shadows only. The car's headlights come in through the window (left, out of frame);
// the two men stand by the window, out of frame, and their real shadows (projected 3D bodies, lib/c2/shadow.js) fall on the back wall.
// One shadow hand pushes down (the laptop is shut). A flash. A second flash. One shadow steps aside. A glass falls off the table. Static.
import * as K from '/core/kit.js'; import { silent, twoMen, zeroPose } from '/scenes/lib/c2/night.js'; import { camMove, V3, walk } from '/scenes/lib/c2/brshots.js';
import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { PLAN } from '/scenes/lib/c2/house.js'; import { castShadow } from '/scenes/lib/c2/shadow.js'; const { THREE } = K;
const LIGHT = [-6.0, 1.4, 0.6], WALL_Z = -2.125;
export async function build(E) {
  const { camera, G, scene } = E; const S = silent(E); S.kid.root.visible = false; S.lt.grp.visible = false; const [tx, ty, tz] = PLAN.table;
  // headlight wash through the window onto the back wall
  const pl = G.uNPL.value; const wash = () => { G.uPL.value[pl].set(-2.2, 1.3, -0.4); G.uPLc.value[pl].set(0.85, 0.82, 0.7); G.uPLr.value[pl] = 12.0; G.uNPL.value = pl + 1; };   // set every frame: the house update resets the light count
  const [m1, m2] = twoMen(E); const A = [[-2.3, -1.45], [-2.4, -0.95]], ry = -2.55;
  const sh = [m1, m2].map(m => castShadow(m.root, { light: LIGHT, n: [0, 0, 1], d: WALL_Z, col: '#2a2232', hole: [0.77, 1.73, -1, 2.13] }));
  const glass = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.11, 14), K.toon('#cfe4ee', '#5a7a8a'))); scene.add(glass); const g0 = V3([tx + 0.6, ty + 0.055, tz + 0.42]);
  const I0 = G.uSunI.value, A0 = G.uAmb.value;
  const up = (a, b, f) => K.ease(Math.min(1, Math.max(0, (f - a) / (b - a))));
  return { frames: 72, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); wash();
    camMove(camera, [[1.3, 1.3, 1.8], [0.75, 1.3, -2.2]], [[1.3, 1.3, 1.8], [0.75, 1.3, -2.2]], 0, 42);
    // man 1: reaches down (shuts the laptop) f4-14, raises the arm f18-24, recoils at the flashes (f26, f40)
    const reach = up(4, 10, f) * (1 - up(12, 17, f)), aim = up(18, 24, f), rc = Math.max(f >= 26 && f < 31 ? 1 - (f - 26) / 5 : 0, f >= 40 && f < 45 ? 1 - (f - 40) / 5 : 0);
    zeroPose(m1, { ...ADULT_POSES.stand, spine: [0.25 * reach, 0, 0], neck: [0.2 * reach - 0.05 * aim, 0, 0],
      shR: [-0.9 * reach - 1.45 * aim + 0.25 * rc, 0, 0.06], elR: [-0.4 * reach - 0.05 * aim, 0, 0], shL: [0.05, 0, -0.08], elL: [-0.3, 0, 0] });
    m1.root.position.set(A[0][0] + 0.03 * Math.sin(t * 1.1), 0, A[0][1]); m1.root.rotation.y = ry;
    // man 2: still, then steps aside after the second flash
    const st = up(44, 60, f); zeroPose(m2, st > 0 && st < 1 ? walk(st * Math.PI * 2, 0.7) : { ...ADULT_POSES.stand, neck: [0.05, 0.2 * up(26, 30, f), 0] });
    m2.root.position.set(A[1][0] + 0.55 * st, 0, A[1][1] + 0.15 * st + 0.02 * Math.sin(t * 1.4)); m2.root.rotation.y = ry + 0.9 * st;
    const fl = (f >= 26 && f < 29 ? 1 : 0) + (f >= 40 && f < 43 ? 1 : 0); G.uSunI.value = I0 + fl * 3; G.uAmb.value = A0 + fl * 0.6; E.GLOW.amount = 0.45 + fl * 1.5;
    const gt = Math.max(0, (f - 46) / 30); glass.position.set(g0.x + gt * 0.25, g0.y - 4.9 * gt * gt * (gt > 0 ? 1 : 0), g0.z); glass.rotation.z = -Math.min(1.6, gt * 5); if (glass.position.y < 0.04) glass.visible = false; } };
}
