// c3 s19 (1.0 s): black. Total darkness; the heartbeat stops (sound).
import * as K from '/core/kit.js';
export async function build(E) { const { SKY, G, GLOW, RAIN } = E; RAIN.on = false; GLOW.amount = 0;
  Object.assign(SKY, { under: true, top: K.hex('#000000'), deep: K.hex('#000000'), hor: K.hex('#000000'), glowA: 0, cover: 0 });
  G.uFogCol.value.set(0, 0, 0); return { frames: 30, update() {} }; }
