// Motion QA for box.html: walks every frame and flags the blunders the user caught.
//   node qa_box.mjs [page=box.html]
// Checks (per fighter, per frame):
//   HIDDEN_HAND  a glove centre lies inside its own head disc while that arm is drawn UNDER the head
//   FOOT_SLIDE   a planted foot (y=0) moves > 4 px in one frame outside a declared snap frame
//   OVERREACH    a hand target is > 1.25 x arm length from the shoulder (the arm will look broken)
//   HEAD_CLASH   the two heads overlap by > 15 % of a radius while nobody is being hit
//   OFF_BALANCE  the centre of mass (hips 50 %, chest 30 %, head 10 %, hands 10 %) is outside the feet + 6 % for > 4 frames
//                while both feet are planted and the body is not being hit or thrown
//   LEG_STRETCH  a foot is further from the hip than the leg is long (the leg would detach or lock straight)
//   FACING       the fighters stop facing each other (Kirito must be left of Dex while they fight)
//   NO_REACTION  the hit does not move the victim's head within 3 frames
import { createRequire } from 'module'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = (() => { for (const p of ['playwright', '../../engine3/node_modules/playwright', '/Users/sultan/Desktop/Possiblo 2.0/possiblo_engine/node_modules/playwright']) { try { return require(p); } catch (e) {} } throw new Error('playwright not found: run bash setup.sh'); })();
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch(); const p = await b.newPage();
await p.goto('file://' + path.join(here, process.argv[2] || 'box.html')); await p.waitForFunction(() => window.READY === true);
const res = await p.evaluate(() => {
  const R = 0.135, GL = 0.05, out = [], FPS = 30;
  const geo = (pose, X, Y, S, mir) => {
    const n = P(pose.hip.x + pose.lean * 0.29, pose.hip.y - 0.29);
    const hc = P(n.x + 0.008, n.y - R - 0.072 + (pose.headDy || 0));
    const w = q => P(X + (mir ? -q.x : q.x) * S, Y + q.y * S);
    const shF = P(n.x - 0.07, n.y + 0.028), shB = P(n.x + 0.064, n.y + 0.032);
    return { head: w(hc), r: R * S, hF: w(realHand(pose, 'handF')), hB: w(realHand(pose, 'handB')),
      reachF: dist(shF, pose.handF) / (UA + FA), reachB: dist(shB, pose.handB) / (UA + FA),
      fF: w(pose.footF), fB: w(pose.footB), fFy: pose.footF.y, fBy: pose.footB.y, gl: GL * S };
  };
  let prev = null; const bal = {};
  { const a0 = poseD(T_HIT - 0.04).headTilt, a3 = poseD(T_HIT + 0.1).headTilt; if (Math.abs(a3 - a0) < 0.2) out.push([T_HIT.toFixed(2), 'dex', 'NO_REACTION', '', `head tilt ${a0.toFixed(2)} -> ${a3.toFixed(2)} in 3 frames`]); }
  for (let f = 0; f < Math.round(window.DUR * FPS); f++) {
    const t = f / FPS, inserts = (t >= 3.0 && t < T_HOOK) || (t >= 5.0 && t < 5.55);
    if (inserts) { prev = null; continue; }
    const pk = poseK(t), pd = poseD(t), dx = dexXform(t);
    const flying = dx.rot !== 0 || dx.y !== FL;
    const F = { kirito: [pk, geo(pk, KX, FL, SK, false)], dex: [pd, geo(pd, dx.x, dx.y, SD, true)] };
    for (const [who, [pose, gm]] of Object.entries(F)) {
      if (who === 'dex' && flying) continue;
      for (const [hand, over] of [['hF', pose.armFOver], ['hB', pose.armBOver]]) {
        const d = dist(gm[hand], gm.head);
        if (!over && d < gm.r + gm.gl * 0.2 && ![T_HOOK, T_HIT].some(x => Math.abs(t - x) < 0.04)) out.push([t.toFixed(2), who, 'HIDDEN_HAND', hand, `glove ${Math.round(d)} px from head centre, head r ${Math.round(gm.r)}, drawn under head`]);
      }
      if (gm.reachF > 1.25) out.push([t.toFixed(2), who, 'OVERREACH', 'handF', gm.reachF.toFixed(2) + ' x arm']);
      if (gm.reachB > 1.25) out.push([t.toFixed(2), who, 'OVERREACH', 'handB', gm.reachB.toFixed(2) + ' x arm']);
      if (prev && prev[who]) {
        const snap = [T_HOOK, T_HIT].some(s => Math.abs(t - s) < 0.07);
        for (const k of ['fF', 'fB']) { const planted = gm[k + 'y'] === 0 && prev[who][k + 'y'] === 0; const mv = dist(gm[k], prev[who][k]);
          if (planted && !snap && mv > 4) out.push([t.toFixed(2), who, 'FOOT_SLIDE', k, mv.toFixed(1) + ' px/frame']); }
      }
    }
    for (const [who, [pose]] of Object.entries(F)) {
      if (who === 'dex' && (flying || t >= T_HIT - 0.05)) { bal[who] = 0; continue; }
      const n = P(pose.hip.x + pose.lean * 0.29, pose.hip.y - 0.29);
      const com = pose.hip.x * 0.5 + n.x * 0.3 + (n.x + 0.008) * 0.1 + (pose.handF.x + pose.handB.x) * 0.05;
      const lo = Math.min(pose.footF.x, pose.footB.x) - 0.06, hi = Math.max(pose.footF.x, pose.footB.x) + 0.06;
      const planted = pose.footF.y === 0 && pose.footB.y === 0, snapNear = [T_HOOK, T_HIT].some(x => Math.abs(t - x) < 0.1);
      bal[who] = planted && !snapNear && (com < lo || com > hi) ? (bal[who] || 0) + 1 : 0;
      if (bal[who] === 5) out.push([t.toFixed(2), who, 'OFF_BALANCE', '', `centre of mass ${com.toFixed(2)} outside feet ${lo.toFixed(2)}..${hi.toFixed(2)}`]);
      for (const k of ['footF', 'footB']) { const hj = k === 'footF' ? P(pose.hip.x - 0.03, pose.hip.y) : P(pose.hip.x + 0.026, pose.hip.y - 0.004), d = dist(hj, P(pose[k].x, pose[k].y - 0.028)); if (d > (TH + SH) * 1.02) out.push([t.toFixed(2), who, 'LEG_STRETCH', k, `${d.toFixed(3)} > leg ${(TH + SH).toFixed(3)}`]); }
    }
    if (!flying && t < T_HIT && F.kirito[1].head.x > F.dex[1].head.x) out.push([t.toFixed(2), 'both', 'FACING', '', 'Kirito is right of Dex']);
    const hk = F.kirito[1], hd = F.dex[1], ov = (hk.r + hd.r - dist(hk.head, hd.head)) / hk.r;
    if (!flying && ov > 0.15 && Math.abs(t - T_HIT) > 0.1) out.push([t.toFixed(2), 'both', 'HEAD_CLASH', '', `heads overlap ${(ov * 100) | 0}% of r`]);
    prev = { kirito: hk, dex: flying ? null : hd };
  }
  return out;
});
await b.close();
const by = {}; for (const r of res) { const k = r[1] + ' ' + r[2] + ' ' + r[3]; (by[k] ||= []).push(r); }
if (!res.length) console.log('QA: NO PROBLEMS FOUND');
for (const [k, rows] of Object.entries(by)) console.log(`QA ${k}: ${rows.length} frames, ${rows[0][0]}s..${rows.at(-1)[0]}s  e.g. ${rows[0][4]}`);
process.exit(res.length ? 1 : 0);
