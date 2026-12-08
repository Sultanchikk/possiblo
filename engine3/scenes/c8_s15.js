// c8 s15 (23.3-24.8 s, 45 f): insert, 50 mm, top-down-ish on a café counter at dawn: five phones light up one after another with the
// headline HELIX HUNTED A HIDDEN TRIBE; a hand picks one up. Notification pings. Static with a tiny drift.
import * as K from '/core/kit.js'; import { screen, screenMat } from '/scenes/lib/human.js'; import { HEAD } from '/scenes/lib/c8/news.js'; const { THREE } = K;
function drawPhone(g, w, h, on, t, i) {
  g.fillStyle = '#05060a'; g.fillRect(0, 0, w, h); if (on <= 0) return;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a3a6a'); gr.addColorStop(1, '#6a4a7a'); g.globalAlpha = Math.min(1, on); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffffff'; g.font = `bold ${w * 0.22}px sans-serif`; g.fillText(['06:12', '06:13', '06:13', '06:14', '06:14'][i], w * 0.2, h * 0.2);
  const y = h * 0.32; g.fillStyle = 'rgba(245,245,250,0.95)'; g.beginPath(); g.roundRect(w * 0.06, y, w * 0.88, h * 0.26, 18); g.fill();
  g.fillStyle = '#d42a2a'; g.fillRect(w * 0.1, y + h * 0.02, w * 0.09, w * 0.09); g.fillStyle = '#666'; g.font = `${w * 0.06}px sans-serif`; g.fillText(['WNN · now', 'Daily Ledger · now', 'NewsBeat · now', 'WNN · now', 'Morning Post · now'][i], w * 0.22, y + h * 0.05);
  g.fillStyle = '#111'; g.font = `bold ${w * 0.082}px sans-serif`; const ws = HEAD.split(' '); g.fillText(ws.slice(0, 2).join(' '), w * 0.1, y + h * 0.11); g.fillText(ws.slice(2).join(' '), w * 0.1, y + h * 0.16);
  g.font = `${w * 0.058}px sans-serif`; g.fillStyle = '#444'; g.fillText('Leaked files show a ten-year hunt…', w * 0.1, y + h * 0.215); g.globalAlpha = 1;
}
export async function build(E) {
  const { scene, camera, G, SKY, INK, RAIN, GLOW } = E; RAIN.on = false;
  Object.assign(SKY, { under: true, top: K.hex('#2a2a3a'), deep: K.hex('#1a1a26'), hor: K.hex('#2a2a3a'), glowA: 0, cover: 0 });
  G.uSunL.value.set(-0.6, 0.5, 0.3).normalize(); G.uSunI.value = 0.9; G.uNPL.value = 0; G.uFogStart.value = 2; G.uFogEnd.value = 6; G.uFogMax.value = 0.6; G.uFogCol.value = K.hex('#3a2c34');
  Object.assign(INK, { col: K.hex('#1a1218'), far: K.hex('#3a2c34'), near: 2, farD: 10, width: 1.6 }); Object.assign(GLOW, { thresh: 0.6, amount: 0.6, radius: 1.0, tint: K.hex('#ffe2c0') });
  const wood = K.toon('#9a6a48', '#5a3a2a', { mid: '#7a5238' }), cupM = K.toon('#f0ece4', '#9a96a8'), dark = K.toon('#1a1b20', '#0a0a0c');
  K.box([0, -0.03, 0], [3, 0.06, 1.6], wood); for (let i = 0; i < 12; i++) K.box([-1.5 + i * 0.25, 0.0005, 0], [0.0025, 0.001, 1.6], dark);
  K.cyl([0.55, 0.05, -0.25], 0.045, 0.1, cupM); K.cyl([-0.6, 0.05, 0.3], 0.045, 0.1, cupM); K.flush(scene);
  const P = [[-0.13, 0.05, 0.3], [0.0, -0.05, -0.15], [0.13, 0.06, 0.2], [0.22, -0.09, -0.3], [-0.2, -0.1, -0.4]], ph = [];
  P.forEach(([x, z, a], i) => { const s = screen(360, 760, (g, w, h, on, t) => drawPhone(g, w, h, on, t, i)); s.update(0, 0);
    const grp = new THREE.Group(); grp.position.set(x, 0.006, z); grp.rotation.y = a; scene.add(grp);
    const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.009, 0.155), dark)); grp.add(b);
    const sc = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.069, 0.146), screenMat(s.tex, 1))); sc.rotation.x = -Math.PI / 2; sc.position.y = 0.0046; grp.add(sc); ph.push({ s, grp, on: 4 + i * 6 }); });
  camera.fov = 40;
  return { frames: 45, update(f) {
    const t = f / 30; G.uTime.value = 60 + t;
    ph.forEach((p, i) => { const on = K.ease((f - p.on) / 3); p.s.update(on, t); p.grp.position.y = 0.006 + (f >= p.on && f < p.on + 3 ? 0.004 * Math.sin((f - p.on) * 3) : 0); });
    const d = Math.sin(t * 0.7) * 0.01; camera.position.set(0.0 + d, 0.42, 0.22); camera.lookAt(0.0, 0, -0.02); camera.updateMatrixWorld();
  } };
}
