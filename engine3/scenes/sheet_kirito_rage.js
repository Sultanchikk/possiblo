// Rage face options for Kirito (the hook only): several styles side by side.
import { card } from '/scenes/lib/flat2d.js'; import { drawHead } from '/scenes/lib/kirito2d.js';
export const RAGE = {
  A: { label: 'A  молча, без рта', F: { cut: 0.6, squint: 0.45, mouth: 'none', browJoin: 0.12 } },
  B: { label: 'B  крик', F: { cut: 0.55, squint: 0.2, mouth: 'shout', pupil: 'pin' } },
  C: { label: 'C  оскал', F: { cut: 0.5, squint: 0.3, mouth: 'snarl' } },
  D: { label: 'D  челюсть + вена', F: { cut: 0.5, squint: 0.3, mouth: 'zigzag', vein: true } },
  E: { label: 'E  светящиеся глаза', F: { cut: 0.55, squint: 0.3, mouth: 'grim', pupil: 'none', eyeCol: '#efe2ff', glow: '#a070ff' } },
  F: { label: 'F  тень на глазах', F: { cut: 0.55, squint: 0.35, mouth: 'grim', pupil: 'pin', shade: true, eyeCol: '#f4eefa', glow: '#ffffff' } },
  G: { label: 'G  зрачки-точки', F: { cut: 0.42, big: 1.15, squint: -0.1, mouth: 'zigzag', pupil: 'pin' } },
  H: { label: 'H  прежняя (зубы)', F: { cut: 0.5, squint: 0.25, mouth: 'teeth' } },
};
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c9c0d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2a2236'; g.textAlign = 'center'; g.font = `bold ${H * 0.026}px Helvetica, Arial, sans-serif`;
    Object.values(RAGE).forEach((r, i) => { const cx = W * (0.125 + (i % 4) * 0.25), cy = H * (0.27 + Math.floor(i / 4) * 0.47);
      drawHead(g, cx, cy, H * 0.15, r.F); g.fillStyle = '#2a2236'; g.fillText(r.label, cx, cy + H * 0.2); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
