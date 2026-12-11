// set_blueprint: test stills of sets/blueprint.js (c04_s020). t = shot time in seconds.
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
//#include sets/blueprint.js
DUR = 4.0;
function renderFrame(t) { g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); blueprintQuench(FX, t); }
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
