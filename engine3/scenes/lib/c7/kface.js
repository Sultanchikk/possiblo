// c7: Kirito's face with a speaking mouth. kirito_face.js draws a fixed mouth line; for his c7 lines we redraw the mouth on the same
// face canvas after k.face(E). (Request to lead: a mouth-open parameter in kirito_face.js; see docs/requests/c7.md.)
//   const say = kface(k); say({brow, open, lookX, lookY}, mouthOpen 0..1)
export function kface(k) {
  const hm = k.meshes.find(m => m.material && m.material.uniforms && m.material.uniforms.uFace); const tex = hm.material.uniforms.uFace.value, cv = tex.image;
  return (E = {}, mo = 0) => {
    k.face(E); if (mo < 0.06) return;
    const g = cv.getContext('2d'), S = cv.width; g.save(); g.scale(S / 2, -S / 2); g.translate(1, -1);
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(-0.13, -0.43, 0.26, 0.11); g.globalCompositeOperation = 'source-over';
    const ry = 0.012 + 0.055 * mo, rx = 0.075 + 0.015 * (1 - mo);
    g.beginPath(); g.ellipse(0, -0.385 - ry * 0.3, rx, ry, 0, 0, 7); g.fillStyle = '#f6f1f8'; g.fill();
    g.beginPath(); g.ellipse(0, -0.385 - ry * 0.3, rx * 0.72, Math.max(0.002, ry - 0.016), 0, 0, 7); g.fillStyle = '#2a0f1c'; g.fill();
    g.restore(); tex.needsUpdate = true;
  };
}
