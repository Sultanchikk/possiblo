// Glass Kirito, see-through (absorb_touch): transparent kmat materials render black, so glass is faked in 2D.
// //#include lib/glass.js, then  const GL2 = glassSee(group)  (group = a THREE.Group holding all of Kirito's meshes and marks).
// Per frame, when he is glass:  GL2.pass()  BEFORE the main gl.render (renders the world without him, then his depth-tested mask),
//   then the main render + drawImage, then  GL2.composite(alpha)  (alpha ~0.55-0.6: lays the blurred world back over his body).
// Cost: two extra renders per frame. Example: scenes/c03.js (s012-s013).
function glassSee(KGRP) {
  const BG = document.createElement('canvas'), MK = document.createElement('canvas'), TMP = document.createElement('canvas'); for (const c of [BG, MK, TMP]) { c.width = W; c.height = H; }
  const BLACK = new THREE.MeshBasicMaterial({ color: 0x000000 }), WHITE = new THREE.MeshBasicMaterial({ color: 0xffffff });
  function pass() { KGRP.visible = false; gl.render(scene, cam); BG.getContext('2d').drawImage(gl.domElement, 0, 0); KGRP.visible = true;
    const bg0 = scene.background, fog0 = scene.fog; scene.background = hex('#000000'); scene.fog = null; scene.overrideMaterial = BLACK; gl.render(scene, cam);
    const vis = scene.children.map(o => o.visible); scene.children.forEach(o => { if (o !== KGRP) o.visible = false; }); scene.overrideMaterial = WHITE; gl.autoClear = false; gl.render(scene, cam); gl.autoClear = true;
    scene.children.forEach((o, i) => o.visible = vis[i]); scene.overrideMaterial = null; scene.background = bg0; scene.fog = fog0;
    const m = MK.getContext('2d'); m.globalCompositeOperation = 'copy'; m.drawImage(gl.domElement, 0, 0); m.globalCompositeOperation = 'source-over'; }
  function composite(a) { const t2 = TMP.getContext('2d'); t2.globalCompositeOperation = 'copy'; t2.filter = 'blur(1.5px)'; t2.drawImage(BG, 0, 0); t2.filter = 'none';
    const mk = MK.getContext('2d'), id = mk.getImageData(0, 0, W, H), d = id.data; for (let i = 0; i < d.length; i += 4) d[i + 3] = d[i]; mk.putImageData(id, 0, 0);
    t2.globalCompositeOperation = 'destination-in'; t2.drawImage(MK, 0, 0); t2.globalCompositeOperation = 'source-over';
    g.save(); g.globalAlpha = a; g.drawImage(TMP, 0, 0); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.35 * a; g.drawImage(TMP, 0, 0); g.restore(); }
  return { pass, composite };
}
