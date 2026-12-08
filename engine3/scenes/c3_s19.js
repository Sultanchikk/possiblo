// c3 s19 (1.0 s): black. Total darkness; the heartbeat stops (sound).
export async function build(E) { const { SKY, G, GLOW } = E; Object.assign(SKY, { under: true }); SKY.top.set(0, 0, 0); SKY.deep.set(0, 0, 0); SKY.hor.set(0, 0, 0);
  G.uFogCol.value.set(0, 0, 0); GLOW.amount = 0; return { frames: 30, update() {} }; }
