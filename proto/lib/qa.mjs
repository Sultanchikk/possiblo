// Motion QA for any chapter page (docs/MOTION_RULES.md §2). The page exposes QA_FIGS(t) -> [{who, shot, X, Y, S, mir, pose, hit, snap}]
// for the full figures on screen at time t (inserts may return []). Prints NO PROBLEMS FOUND or the frames to fix.
//   node proto/lib/qa.mjs <page.html>
// HIDDEN_HAND  a hand inside its own head disc while that arm is drawn under the head (not on a hit frame)
// OVERREACH    a hand target > 1.25 x arm length from its shoulder
// FOOT_SLIDE   a planted foot moves > 4 px in one frame inside one shot, outside a snap
// HEAD_CLASH   two heads overlap > 15 % of a radius while nobody is being hit
// SELF_PUNCH   a hand crosses the puncher's own face at head height with the near arm (shoulder behind the neck)
import { createRequire } from 'module'; import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = (() => { for (const p of ['playwright', '../../engine3/node_modules/playwright']) { try { return require(p); } catch (e) {} } throw new Error('playwright not found'); })();
const b = await chromium.launch(); const p = await b.newPage();
p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('file://' + path.resolve(process.argv[2])); await p.waitForFunction(() => window.READY === true);
const res = await p.evaluate(() => {
  const out = [], N = Math.round(window.DUR * 30); let prev = {};
  for (let f = 0; f < N; f++) {
    const t = f / 30, figs = QA_FIGS(t), now = {};
    for (const F of figs) {
      const q = F.pose, w = v => figWorld(F, v), R = 0.135 * F.S, hd = w(rigHead(q));
      for (const [hand, over] of [['handF', q.armFOver], ['handB', q.armBOver]]) {
        const h = w(realHand(q, hand)), d = dist(h, hd), reach = dist(rigShoulder(q, hand), q[hand]) / (UA + FA);
        if (!over && d < R + 0.05 * F.S * 0.2 && !F.hit) out.push([t.toFixed(2), F.shot, F.who, 'HIDDEN_HAND', hand, `glove ${d | 0}px from head centre, r ${R | 0}`]);
        if (reach > 1.25) out.push([t.toFixed(2), F.shot, F.who, 'OVERREACH', hand, reach.toFixed(2) + ' x arm']);
        if (hand === 'handF' && over && !F.hit) { const lh = realHand(q, 'handF'), hc = rigHead(q); if (lh.y > hc.y - 0.1 && lh.y < hc.y + 0.12 && lh.x > hc.x + 0.03 && rigShoulder(q, 'handF').x < hc.x - 0.02 && dist(lh, hc) < 0.2) out.push([t.toFixed(2), F.shot, F.who, 'SELF_PUNCH', hand, 'near arm across own face']); }
      }
      const key = F.shot + ':' + F.who, P0 = prev[key];
      const feet = { fF: [w(q.footF), q.footF.y], fB: [w(q.footB), q.footB.y] };
      if (P0 && !F.snap) for (const k of ['fF', 'fB']) { const mv = dist(feet[k][0], P0[k][0]); if (feet[k][1] === 0 && P0[k][1] === 0 && mv > 4 * Math.max(1, F.S / 400)) out.push([t.toFixed(2), F.shot, F.who, 'FOOT_SLIDE', k, mv.toFixed(1) + ' px/frame']); }
      now[key] = feet; F._hd = hd; F._R = R;
    }
    for (let i = 0; i < figs.length; i++) for (let j = i + 1; j < figs.length; j++) { const A = figs[i], B = figs[j]; if (A.hit || B.hit || A.noClash || B.noClash) continue;
      const ov = (A._R + B._R - dist(A._hd, B._hd)) / Math.min(A._R, B._R); if (ov > 0.15) out.push([t.toFixed(2), A.shot, A.who + '+' + B.who, 'HEAD_CLASH', '', `overlap ${(ov * 100) | 0}% of r`]); }
    prev = now;
  }
  return out;
});
await b.close();
const by = {}; for (const r of res) { const k = r.slice(1, 5).join(' '); (by[k] ||= []).push(r); }
if (!res.length) console.log('QA: NO PROBLEMS FOUND');
for (const [k, rows] of Object.entries(by)) console.log(`QA ${k}: ${rows.length} frames, ${rows[0][0]}s..${rows.at(-1)[0]}s  e.g. ${rows[0][5]}`);
process.exit(res.length ? 1 : 0);
