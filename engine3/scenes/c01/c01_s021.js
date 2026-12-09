// c01_s021 (4.88 s, merged s021-s024) "They're screaming. You hear one breath. Five years in the dark. Two rounds with your eyes open."
// a 0-1.0 a row of frozen screaming mouths at ringside, lit from below by phones; b 1.0-2.1 one thin ring wave arrives at his ear,
// the crowd drops out; c 2.1-3.0 the ghost of 13-year-old Kirito with the black wrap dissolves over the 18-year-old face;
// d 3.0-4.88 two fast flash-cuts, rounds 1 and 2 at real speed: eyes open, jumping from flash to flash; the red glove lands; he goes down.
import { stage, ease, lerp3, cutAt, ringPulse, shake, fxCard, KX, DX, KGLOVE, K } from '/scenes/c01/_c01.js';
import { crowdCard } from '/scenes/lib/crowd2d.js'; import { drawCast, castHead } from '/scenes/lib/cast2d.js'; import { act } from '/scenes/lib/moves2d.js';
export const SFX = [[0.0, "crowd_roar_muffled", -4], [1.0, "sharp_breath_in_close", -2], [2.1, "heartbeat", -4], [3.0, "flash_pops", -6], [3.62, "heavy_impact", -2], [3.9, "flash_pops", -6], [4.42, "heavy_impact", 0]];
const CUTS = [0, 1.0, 2.1, 3.0, 3.9];
export async function build(E) {
  const S = await stage(E, {}); S.phase(0); S.hair = 1; S.kirC.set({}, true); S.drops.at(0);
  const row = crowdCard(E.scene, 3.4, 1.5, { mode: 'frozen', seed: 21, rows: 4, near: 120, far: 85, light: 0.9, dim: 0.4, phones: 0.6, pos: [0.3, -0.15, 4.9], rot: [0, Math.PI, 0], ppm: 700 });
  // the ghost: Kirito at 13, the black wrap over his eyes, drawn pale and added over the 18-year-old face
  const gh = fxCard(E, [0, 0, 0], 1.0, 0.95, 1400);
  const paintGhost = a => gh.paint((g, W, H) => { const h18 = S.headPx.kirC; if (!h18 || !h18.M) return; const oc = new OffscreenCanvas(W, H), og = oc.getContext('2d'), s = 0.235 * 1400;
    const ho = castHead(0, 0, s, { who: 'kirito', age: 13 }), k = (h18.hr * 1400 / 2600) / ho.r;   // match head sizes
    og.translate(W / 2, H / 2); og.scale(k, k); og.translate(-0, -ho.y); drawCast(og, 0, 0, s, { who: 'kirito', age: 13, pose: 'relaxed', turn: 1, face: 'closed, level, dash, wrap' });
    og.setTransform(1, 0, 0, 1, 0, 0); og.globalCompositeOperation = 'source-atop'; og.fillStyle = 'rgba(150,175,255,0.6)'; og.fillRect(0, 0, W, H);
    g.globalAlpha = a; g.drawImage(oc, 0, 0); g.globalAlpha = 1; });
  // the rounds at real speed (unfrozen)
  const KB = { turn: 1, glove: KGLOVE, face: 'normal, raised, o' };
  const kR1 = act([[0, 'guard'], [0.58, 'flinch']], KB), dR1 = act([[0, 'guard'], [0.2, 'jab'], [0.45, 'right_hand']], { turn: -1 });
  const kR2 = act([[0, 'guard'], [0.5, 'knockdown']], KB), dR2 = act([[0, 'guard'], [0.15, 'hook'], [0.38, 'right_hand', { stay: true }]], { turn: -1 });
  return { frames: 146, update(f) { const t = f / 30, c = cutAt(CUTS, t), u = c.u, lt = c.lt; S.chalk.clear(); gh.paint(() => {}); row.visible = c.i === 0; S.screen.flash(0);
    if (c.i === 0) { S.close(false); S.cam([0.1, 0.25, 3.25], [0.3, -0.2, 4.9], 34, shake(t, 0, 1, 0.004)); S.focus([0.3, -0.25, 4.9]); }
    else if (c.i === 1) { S.close(true); S.A.setCrowd({ phones: 0.1 }); const ear = S.headPt('kirC', -0.05, 0.08), n = S.headPt('dexC', 0.9, 0.12);
      S.cam([ear[0] + 0.06, ear[1] - 0.08, 0.6], [ear[0] + 0.05, ear[1], 0], 26); S.focus(ear);
      S.chalk.paint((g, P, m) => { const a = P(n), b = P(ear), d = Math.hypot(a[0] - b[0], a[1] - b[1]), q = Math.min(1, lt / 0.7);
        g.save(); g.strokeStyle = 'rgba(220,235,255,0.95)'; g.lineWidth = 0.003 * m; g.beginPath(); g.arc(a[0], a[1], d * q, Math.PI - 0.35, Math.PI + 0.35); g.stroke(); g.restore();
        if (q >= 1) ringPulse(g, b, 0.05 * m, Math.min(0.99, (lt - 0.7) / 0.4), 'rgba(220,235,255,1)', 0.004 * m); }); }
    else if (c.i === 2) { S.close(true); const hd = S.headPt('kirC', 0.1, 0); S.cam([hd[0] + 0.05, hd[1] - 0.12, 0.95 - 0.2 * ease(u)], hd, 30); S.focus(hd);
      const h18 = S.headPx.kirC, q = h18.M.transformPoint(new DOMPoint(h18.hx, h18.hy)), hw = S.kirC.toWorld([q.x, q.y]);
      gh.at([hw[0], hw[1], 0.05]); gh.face(E.camera); paintGhost(Math.sin(Math.min(1, u * 1.1) * Math.PI) * 0.85); }
    else { S.close(false); const r2 = c.i === 4, kA = r2 ? kR2 : kR1, dA = r2 ? dR2 : dR1, at = lt;
      S.kir.set(Object.assign({ face: 'normal, raised, o', lookX: Math.sin(Math.floor(at * 7) * 2.3) }, kA.at(at)));
      const dd = dA.at(at); S.dex.place(DX - 0.05, 0.03); S.dex.set(Object.assign({ face: 'rage, frown, zigzag', aim: { '-1': 0.6, 1: 0.5 } }, dd));
      S.A.setCrowd({ flashRate: 14, phones: 1, stand: 0.8 }); const hit = r2 ? 0.52 : 0.62;
      S.cam([0.25 + 0.05 * Math.sin(t * 9), 0.95 + 0.03 * Math.sin(t * 13), 2.6], [0.15, 1.0, 0], 36, shake(lt, hit, 0.3, 0.05)); S.focus([0.0, 1.2, 0]);
      S.screen.flash(lt < 0.07 ? 1 : Math.abs(lt - hit) < 0.04 ? 0.8 : 0); }
    S.update(t);
  } };
}
