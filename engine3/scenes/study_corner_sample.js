// SET SAMPLE (look_test 37): the ring corner at hero level of detail — the bar for every set (docs/STYLE.md "Maximum detail").
// Painted cards at real depths (lib/corner_sample.js), a concrete floor plane, truss light beams, floating dust; slow push-in.
import * as K from '/core/kit.js'; import { card, grain } from '/scenes/lib/flat2d.js';
import { drawArenaFar, drawCornerScene, drawKit } from '/scenes/lib/corner_sample.js';
const R = K.rnd;
function drawConcrete(g, W, H) { g.fillStyle = '#1b1a1f'; g.fillRect(0, 0, W, H); const r = R(12);
  for (let k = 0; k < 120; k++) { const x = r() * W, y = r() * H, s = 20 + r() * 90; const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(${r() > 0.5 ? '60,58,66' : '8,8,10'},0.35)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
  g.strokeStyle = '#0a0a0c'; g.lineWidth = 9; g.beginPath(); g.moveTo(0, H * 0.7); g.bezierCurveTo(W * 0.3, H * 0.6, W * 0.5, H * 0.85, W, H * 0.75); g.stroke();       // a cable
  g.fillStyle = 'rgba(40,40,46,1)'; for (const u of [0.25, 0.6]) { g.save(); g.translate(W * u, H * (0.67 + u * 0.1)); g.rotate(-0.1); g.fillRect(-30, -16, 60, 32); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(-30, -16, 60, 4); g.restore(); }   // gaffer tape over it
  grain(g, W, H, 0.05, 3); }
export async function build(E) {
  const { scene, camera, overlay, LOOK, applyLook, addBeams } = E;
  applyLook('night', { lift: '#000000', haze: 0, vig: 0.3, split: 0.08, hiTint: '#fff0dc', shdTint: '#5a60ff', bloomWide: 0.1, sat: 1.08, contrast: 1.12, grain: 0.015, soft: 0, dofAmt: 2.5, dofRange: 0.6 });
  E.GLOW.on = true;
  card(scene, 26, 14, (g, W, H) => { g.fillStyle = '#07060a'; g.fillRect(0, 0, W, H); drawArenaFar(g, W, H * 0.83); const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'); q.filter = 'blur(1.4px)'; q.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(c, 0, 0); }, { pos: [0, 3.2, -12], ppm: 100 });   // far crowd softened in the painting itself (screen DOF steps at card edges)
  card(scene, 7.2, 4.08, drawCornerScene, { pos: [0, 1.0, -2.2], ppm: 480 });
  card(scene, 14, 3, (g, W, H) => { g.fillStyle = '#141318'; g.fillRect(0, 0, W, H); }, { pos: [0, -1.9, -2.25], ppm: 20 });
  card(scene, 3.2, 1.94, drawKit, { pos: [1.45, 0.02, -1.4], ppm: 480 });
  // haze between the ring and the crowd: a soft warm-to-cool veil, densest low, lit where the rig light falls
  card(overlay, 30, 9, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(70,80,140,0)'); gr.addColorStop(0.6, 'rgba(70,80,140,0.10)'); gr.addColorStop(1, 'rgba(70,80,140,0.16)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);   // haze veil: additive (cards are cut-out only)
    const rg = g.createRadialGradient(W * 0.52, H * 0.55, 0, W * 0.52, H * 0.55, W * 0.25); rg.addColorStop(0, 'rgba(255,200,150,0.16)'); rg.addColorStop(1, 'rgba(255,200,150,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); }, { pos: [0, 2.2, -7], ppm: 40, overlay: true, depth: true, opacity: 0.22 });
  // warm halo around the corner post (additive, like the reference's light glows) + rig lamps glinting at the top of frame
  const halo = (sz, a, col) => (g, W, H) => { const rg = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); rg.addColorStop(0, `rgba(${col},${a})`); rg.addColorStop(0.4, `rgba(${col},${a * 0.35})`); rg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = rg; g.fillRect(0, 0, W, H); };
  card(overlay, 3.2, 3.2, halo(3.2, 0.16, '255,200,150'), { pos: [0.15, 1.4, -2.6], ppm: 60, overlay: true, opacity: 0.8 });
  const glint = (g, W, H) => { halo(0, 0.9, '255,246,228')(g, W, H); g.strokeStyle = 'rgba(255,248,235,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.moveTo(W / 2, H * 0.2); g.lineTo(W / 2, H * 0.8); g.stroke();
    g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.03, 0, 7); g.fill(); };
  for (const [x, y, z, sz] of [[-2.8, 3.75, -6, 0.45], [-0.8, 3.85, -7, 0.4], [1.7, 3.8, -6.5, 0.42], [3.6, 3.7, -6, 0.45]]) card(overlay, sz, sz, glint, { pos: [x, y, z], ppm: 200, overlay: true, opacity: 0.85 });
  addBeams([{ from: [1.2, 6, -3], to: [1.2, -0.6, -2.4], r0: 0.2, r1: 1.4 }, { from: [-1.5, 6, -4], to: [-1.2, -0.6, -3.0], r0: 0.2, r1: 1.2 }], { col: '#fff3e2', intensity: 0.07 });
  const dust = card(overlay, 6, 4, () => {}, { pos: [0.2, 1.2, -1.6], ppm: 220, overlay: true, opacity: 0.7 });
  const dd = t => (g, W, H) => { g.clearRect(0, 0, W, H); const r = R(5); for (let k = 0; k < 80; k++) { const x = (r() * W + t * 10 * (r() - 0.4) + W) % W, y = (r() * H + t * 5) % H; g.fillStyle = `rgba(255,240,220,${0.2 + 0.4 * r()})`; g.beginPath(); g.arc(x, y, 1 + r() * 2, 0, 7); g.fill(); } };
  return { frames: 120, update(f) { const t = f / 30, u = K.ease(t / 4);
    camera.fov = 40 - 3 * u; camera.position.set(-0.05 + 0.12 * u, 0.6, 3.15 - 0.35 * u); camera.lookAt(0.05, 0.75, -2.2); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    dust.quaternion.copy(camera.quaternion); dust.userData.redraw(dd(t)); LOOK.focusUV = [0.55, 0.5]; } };
}
