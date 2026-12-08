// c6 under the fleet: the hook world from below (hookworld water()), tinted grey-green, plus escort hulls and speedboats on the surface.
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; import * as F from '/scenes/lib/fleet.js'; const { THREE } = K;
export const SHIPS = [[-120, 150, 0.3, 80], [90, 170, -0.4, 70], [-40, 240, 0.1, 90], [160, 60, 1.2, 65], [-170, 40, -1.1, 75]];
export function underFleet(E, { boats = true } = {}) {
  const W = world(E, { extra: (M, R) => { const FM = F.mats(); Object.assign(M, { _fm: FM }); for (const [x, z, y, l] of SHIPS) M._lamps = (M._lamps || []).concat(F.ship(FM, { pos: [x, 0, z], yaw: y, len: l })); } });
  W.water(); const { G, SKY, scene } = E;
  G.uFogCol.value = K.hex('#203e46'); G.uFogEnd.value = 40; SKY.top = K.hex('#6f9c9c'); SKY.deep = K.hex('#122a30'); SKY.hor = K.hex('#9cc4bd');
  const FM = F.mats(); const B = [];
  if (boats) for (const [x, z, yaw] of [[-20, 75, 0.8], [12, 95, -0.5], [-45, 110, 2.0]]) { const b = F.speedboat(scene, FM); b.root.position.set(x, 0.2, z); b.root.rotation.y = yaw; B.push(b); }
  return { W, boats: B };
}
