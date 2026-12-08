// shared world for the hook (night storm at the Helix platform). Each hook_sNN.js builds this and drives its own camera.
import * as K from '/core/kit.js'; import { ocean } from '/scenes/lib/ocean.js'; import * as Rig from '/scenes/lib/rig.js'; const { THREE } = K;
export const FPS = 30;
export const LOOK = {
  sky: { top: K.hex('#121827'), hor: K.hex('#34405c'), cloud: K.hex('#1f2638'), cloudShd: K.hex('#0e121d'), cover: 0.38, soft: 0.16, scale: 0.35, speed: 0.04, horSharp: 0.22,
         glowPos: new THREE.Vector3(0, 40, 0), glowCol: K.hex('#c98a4a'), glowA: 0.55, glowW: 90 },
  fog: { col: '#2a3450', start: 60, end: 1400, max: 0.75, h: 140 },
  under: { col: '#0b2a3f', start: 0, end: 45, max: 1.0, top: '#2f6f8c', deep: '#081d30', shaft: '#5aa0b8' },
};
export function world(E, opts = {}) {
  const { scene, SKY, G, INK, RAIN, GLOW, addHalos } = E;
  const M = Rig.mats(); const R = Rig.rig(M, opts); if (opts.extra) opts.extra(M, R); K.flush(scene);
  const sea = ocean(scene, { lit: '#2b3b57', mid: '#1a2740', shadow: '#0d1525', foam: '#7487a3', glint: '#ffd27a', glintPos: [0, 36, 0], amp: 1.25, ...(opts.sea || {}) });
  Object.assign(SKY, LOOK.sky);
  G.uSunL.value.set(-0.3, 0.55, -0.75).normalize(); G.uSunI.value = 0.9; G.uAmb.value = 0.0;
  R.lights.forEach((p, i) => { G.uPL.value[i].set(...p); G.uPLc.value[i].set(K.hex('#ffd9a0')); G.uPLr.value[i] = 60; }); G.uNPL.value = R.lights.length;
  Object.assign(INK, { col: K.hex('#0b0d16'), far: K.hex('#2b3248'), near: 30, farD: 1500, width: 1.4 });
  Object.assign(RAIN, { on: true, angle: 0.55, len: 0.3, speed: 2.2, col: K.hex('#9fb0cc'), alpha: 0.32 });
  Object.assign(GLOW, { thresh: 0.5, amount: 1.1, radius: 1.3, tint: K.hex('#ffd7a0') });
  addHalos(R.lamps, { size: 4.0, minPx: 7, col: '#ffd59a', intensity: 0.8 });
  const air = () => { G.uFogCol.value = K.hex(LOOK.fog.col); G.uFogStart.value = LOOK.fog.start; G.uFogEnd.value = LOOK.fog.end; G.uFogMax.value = LOOK.fog.max; G.uFogH.value = LOOK.fog.h; RAIN.on = true; Object.assign(SKY, LOOK.sky); SKY.under = false; };
  const water = () => { G.uFogCol.value = K.hex(LOOK.under.col); G.uFogStart.value = LOOK.under.start; G.uFogEnd.value = LOOK.under.end; G.uFogMax.value = LOOK.under.max; G.uFogH.value = 1e9; RAIN.on = false; SKY.under = true; SKY.top = K.hex(LOOK.under.top); SKY.deep = K.hex(LOOK.under.deep); SKY.hor = K.hex(LOOK.under.shaft); SKY.glowA = 0; };
  air();
  return { M, R, sea, air, water, M4: K.M4 };
}
