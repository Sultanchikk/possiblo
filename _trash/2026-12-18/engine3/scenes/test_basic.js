import * as K from '/core/kit.js'; const { THREE } = K;
export async function build({ scene, camera, SKY, G, INK }) {
  const brick = K.toon('#a24c44', '#7c3a36'), trim = K.toon('#efe6d6', '#c2b3ab'), glass = K.toon('#7d93b6', '#5b6680'), car = K.toon('#4d5a51', '#2c3431'),
        rib = K.toon('#36403b', '#252c29'), track = K.toon('#8a3234', '#6a2629', { edge: 0.3 }), grass = K.toon('#5fae4a', '#468a3a'), leaf = K.toon('#93c070', '#3f6f47', { mid: '#62985a', edge: 0.55 });
  K.box([0, -0.05, -100], [600, 0.1, 400], grass); K.box([0, 0.0, -100], [14, 0.02, 400], track);
  // building block with windows
  K.box([20, 7, -60], [30, 14, 12], brick); K.box([20, 14.2, -60], [30.6, 0.4, 12.6], trim);
  for (let f = 0; f < 3; f++) for (let i = 0; i < 9; i++) { const x = 7 + i * 3.1, y = 2.6 + f * 4; K.box([x, y, -53.95], [1.5, 2.3, 0.1], trim); K.box([x, y, -53.88], [1.1, 1.9, 0.04], glass); K.box([x, y, -53.84], [0.06, 1.9, 0.03], trim); K.box([x, y, -53.84], [1.1, 0.07, 0.03], trim); }
  // boxcars
  for (let k = 0; k < 6; k++) { const z = -10 - k * 14; K.box([-12, 2.9, z], [2.9, 3.5, 13], car); for (let i = 0; i < 21; i++) K.box([-10.5, 2.9, z - 6.3 + i * 0.63], [0.07, 3.4, 0.09], rib);
    for (const dz of [-4.5, 4.5]) for (const s of [-0.9, 0.9]) K.cyl([-12 + 0.72 * Math.sign(s), 0.46, z + dz + s], 0.46, 0.14, rib, [0, 0, Math.PI / 2]); }
  for (let i = 0; i < 12; i++) K.sphere([-3 + (i % 4) * 1.6, 7 + (i >> 2) * 0.7, -80 - (i % 3)], 2.2, leaf, [1, 0.6, 1]);
  K.flush(scene);
  G.uSunL.value.set(0.45, 0.6, 0.65).normalize(); G.uSunI.value = 1.0; G.uFogStart.value = 30; G.uFogEnd.value = 260; G.uFogMax.value = 0.75; G.uFogCol.value = K.hex('#cccbd4');
  camera.position.set(0, 0.62, 1); camera.lookAt(-5.4, -1.0, -100); camera.fov = 40;
  INK.debug = (typeof location !== 'undefined' && location.search.includes('dbg')); return { frames: 1 };
}
