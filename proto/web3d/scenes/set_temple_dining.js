// Set study: temple_dining and temple_corridor (sets/temple_dining.js). 0-1 dining wide, 1-2 the shelf of forty bowls, 2-3 laptop, 3-4 corridor long.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/temple_dining.js
{
const w = 1280, h = 720; gl.setSize(w, h, false); cv.width = w; cv.height = h; K_BLIND = K_BAND = false; CALM = 1;
const grade = compose417(w, h), TD = buildTempleDining(), TC = buildTempleCorridor();
window.renderFrame = t => {
  const d = t < 3; TD.show(d); TC.show(!d); (d ? TD : TC).env(); (d ? TD : TC).live(t);
  TD.lidOpen(t > 1.5 ? 1 : 0); TD.screen({ cursor: [250, 260], click: t > 2.5 ? .5 : 0 });
  if (t < 1) look(...TD.cams.wide); else if (t < 2) look(...TD.cams.shelf); else if (t < 3) look(V3(.9, 3.6, .95), V3(.5, 4.5, .62), 40); else look(...TC.cams.long);
  grade(t);
};
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
