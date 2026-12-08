// c2 s45 (107.8-110.2 s, 72 f): the kitchen wall, shadows only, wide: the laptop's shadow shuts. A flash. A second flash. A glass falls off the table. Static.
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K; import { silent } from '/scenes/lib/c2/night.js';
export async function build(E) {
  const { camera, G, scene } = E; const S = silent(E); S.kid.root.visible = false; S.lt.grp.visible = false; const [tx, ty, tz] = PLAN.table;
  const lid = decal(scene, 0.9, 0.6, (g, w, h) => g.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8), { col: '#2a2232' }); lid.position.set(-0.55, 1.55, -2.12);
  const men = [0, 1].map(i => { const d = decal(scene, 1.0, 2.0, (g, w, h) => manShape(g, w, h, 0.1), { col: '#2a2232' }); d.position.set(-1.9 + i * 1.1, 1.3, -2.115 + i * 0.002); d.scale.set(1.3, 1.1, 1); return d; });
  const glass = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.11, 14), K.toon('#cfe4ee', '#5a7a8a'))); scene.add(glass); const g0 = V3([tx + 0.6, ty + 0.055, tz + 0.42]);
  const I0 = G.uSunI.value, A0 = G.uAmb.value;
  return { frames: 72, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t);
    camMove(camera, [[0.2, 1.3, 1.9], [-0.8, 1.2, -2.2]], [[0.2, 1.3, 1.9], [-0.8, 1.2, -2.2]], 0, 50);
    men.forEach((d, i) => { d.position.x = -1.9 + i * 1.1 + Math.sin(t * 1.3 + i) * 0.05 + (f > 43 ? (i ? 0.25 : -0.15) * Math.min(1, (f - 43) / 10) : 0); d.scale.set(1.3 + (f > 43 ? 0.15 : 0), 1.1 + 0.03 * Math.sin(t * 2 + i), 1); });
    const c = K.ease(Math.min(1, Math.max(0, (f - 4) / 10))); lid.scale.y = 1 - 0.93 * c; lid.position.y = 1.32 + 0.23 * (1 - c);
    const fl = (f >= 26 && f < 29 ? 1 : 0) + (f >= 40 && f < 43 ? 1 : 0); G.uSunI.value = I0 + fl * 3; G.uAmb.value = A0 + fl * 0.6; E.GLOW.amount = 0.45 + fl * 1.5;
    const gt = Math.max(0, (f - 46) / 30); glass.position.set(g0.x + gt * 0.25, g0.y - 4.9 * gt * gt * (gt > 0 ? 1 : 0), g0.z); glass.rotation.z = -Math.min(1.6, gt * 5); if (glass.position.y < 0.04) glass.visible = false; } };
}
