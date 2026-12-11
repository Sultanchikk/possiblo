// Kirito's verb kit (bx-cast, for every absorb_touch chunk): each verb returns pose keys for KEYS.K, face keys for K_FACE, and events
// (bare/glove changes, contact times, a material driver, a floor-depth function), so all 13 chunks move him the same way.
// ============================================================================================================================
// LOAD (after //#include lib/kmat.js if you transform him):
//   const KV = (await import('./scenes/lib/kverbs.js')).kverbs({ P, add, V3, clamp, lerp, ss, setBare,
//     setMat: typeof setMat === 'function' ? setMat : null, SPREAD: typeof SPREAD === 'object' ? SPREAD : null, faceMaterial: typeof faceMaterial === 'function' ? faceMaterial : null });
// COMPOSE: every verb is verb(t0, opts) -> { keys, face, darts, blinks, events, end, last }. Chain them with KV.seq:
//   const A = KV.seq(0, KV.STAND, [ [KV.stand, { dur: 0.8 }], [KV.pull_glove_off, { side: 'R' }], [KV.touch, { at: [0.43, -0.31, 1.05], hold: 1.4 }], [KV.transform, { mat: 'steel', origin: () => handTip(ch) }] ]);
//   KEYS.K = A.keys; K_FACE = [A.face, A.blinks, A.darts];   per frame: KV.apply(A, ch, t, HOME.K); poseChar(ch, t); KV.after(A, ch, t);  (gloves, floor depth; then the material flood)
//   opts of every verb: base (the pose it starts from; KV.seq passes the last one), side 'L'|'R' (default 'R'), and the times listed below.
// POSE FIELDS (core, Kirito's metres; hands [forward, left, height]): LH RH, LF RF [forward, left], hx hy hz (hips), lean twist hp (head pitch, + = down) hyw (head yaw) hr,
//   hands: cL cR (curl 0 open .. 1 fist), ixL ixR (index straight 0..1), prL prR (palm turns down, rad), wfL wfR (wrist flex toward the palm, rad); air + LFa RFa (feet hang from the hips).
// SMEAR (core): fast hands leave a white streak above SMEAR_MIN m/s (default 4.5). Shots without real strikes (charge, run, pick_up, gloves) set SMEAR_MIN = 9; keep 4.5 for swing_fist, punch_ground, slam_door.
// STANCE: CALM = 1 in every absorb_touch scene; KV.STAND is the calm stand (lead's k_materials.js). Faces lead the body by 0.1-0.2 s (each verb keys its face early).
// VERBS (times in s): stand{dur} walk{steps, L, T} touch{at, hold} transform{mat, prev, origin, dur} revert{mat, origin, dur} pull_glove_off{} pull_glove_on{}
//   pick_up{at} drop{} look_up{dur} write_notebook{dur} write_chalk{at, strokes} open_door{handle} slam_door{at} step_aside{dir} let_go{dur} hold_to_chest{dur}
//   heat_in_forge{at, dur} grind_knife{at, dur} punch_ground{at} swing_fist{} charge{dist, steps} shoulder_ram{} roll_clear{dir} kick_bin{at} unroll_cloth{len}
//   sprinkle_water{flicks} float{h, dur} sink_into_floor{depth, dur} crash_through_floor{depth}
// EVENTS: { t, bare: [side, bool] } glove off/on (setBare); { t, glove: side|null } the pulled-off glove is carried by that hand (draw KV.looseGlove);
//   { t, hit: name } contact/impact (put your fx here); A.drive(t) material flood (setMat/SPREAD/faceMaterial); A.depth(t) metres below the floor (sink/crash).
// ============================================================================================================================
export function kverbs(E) {
  const { P, add, V3, clamp, lerp, ss, setBare } = E;
  const STAND = P({ cL: 0.35, cR: 0.35, hz: 0.81, lean: 0.04, twist: 0.0, hp: 0.04, hyw: 0, LF: [0.06, 0.13], RF: [-0.05, -0.13], LH: [0.04, 0.23, 0.75], RH: [0.04, -0.23, 0.75],
    poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1], idle: 1, air: 0, LFa: [0.06, 0.1, -0.84], RFa: [-0.04, -0.1, -0.84] });
  const RELAX = { cL: 0.35, cR: 0.35, ixL: 0, ixR: 0, prL: 0, prR: 0, wfL: 0, wfR: 0, LFz: 0, RFz: 0, stepH: 0.09, air: 0, roll: 0 };
  const K = side => { const s = side || 'R', o = s === 'R' ? 'L' : 'R', sd = s === 'L' ? 1 : -1; return { s, o, sd, H: s + 'H', OH: o + 'H', c: 'c' + s, oc: 'c' + o, ix: 'ix' + s, pr: 'pr' + s, wf: 'wf' + s, opr: 'pr' + o, owf: 'wf' + o, pole: 'pole' + s, opole: 'pole' + o, F: s + 'F', OF: o + 'F' }; };
  // a sequence of poses: steps [[dt, changes, ease], ...] applied cumulatively from base
  function run(t0, base, steps) { let t = t0, p = base; const keys = []; for (const [dt, kw, e] of steps) { t += dt; p = add(p, kw); keys.push([t, p, e || 'io']); } return { keys, end: t, last: p }; }
  const ft = (b, fwd, lat) => [b.hx + fwd, (b.hy || 0) + lat];   // a foot placed relative to where the hips are now
  const R = (t0, base, steps, extra = {}) => Object.assign({ face: [], darts: [], blinks: [], events: [] }, run(t0, base, steps), extra);
  const mir = (v, sd) => [v[0], v[1] * -sd, v[2]];   // write hand targets for the right hand; mirrored for the left

  const V = {};
  V.stand = (t0, o = {}) => { const b = o.base || STAND; return R(t0, b, [[Math.min(0.5, o.dur ?? 1), Object.assign({}, RELAX, { LH: STAND.LH, RH: STAND.RH, hz: STAND.hz, lean: STAND.lean, hp: STAND.hp, hyw: 0, twist: 0 }), 'io'], [Math.max(0, (o.dur ?? 1) - 0.5), {}, 'lin']]); };
  V.walk = (t0, o = {}) => { const b = o.base || STAND, L = o.L ?? 0.7, T = o.T ?? 0.5, n = o.steps ?? 4, sw = 0.12, keys = []; let lf = b.LF[0], rf = b.RF[0], t = t0; const x0 = b.hx;
    for (let i = 0; i < n; i++) { const left = i % 2 === 0, stance = left ? rf : lf, old = left ? lf : rf, tgt = i === n - 1 ? stance : stance + (i === 0 ? L * 0.5 : L), sg = left ? 1 : -1;
      keys.push([t + T * 0.5, add(b, Object.assign({}, RELAX, { hz: b.hz + 0.03, hx: x0 + stance + 0.03 - b.RF[0], LF: [left ? (old + tgt) / 2 : lf, (b.hy || 0) + sw], RF: [left ? rf : (old + tgt) / 2, (b.hy || 0) - sw], twist: 0, LH: [0.04, 0.24, 0.76], RH: [0.04, -0.24, 0.76] }))]);
      if (left) lf = tgt; else rf = tgt; t += T;
      keys.push([t, add(b, Object.assign({}, RELAX, { hx: x0 + (lf + rf) / 2 - b.RF[0], hz: b.hz - (i === n - 1 ? 0 : 0.03), LF: [lf, (b.hy || 0) + sw], RF: [rf, (b.hy || 0) - sw], twist: i === n - 1 ? 0 : -sg * 0.08,
        LH: [i === n - 1 ? 0.04 : -sg * 0.3 + 0.05, 0.24, i === n - 1 ? 0.75 : 0.8], RH: [i === n - 1 ? 0.04 : sg * 0.3 + 0.05, -0.24, i === n - 1 ? 0.75 : 0.8] }))]); }
    return { keys, face: [], darts: [[t0 - 0.1, 0.1, -0.1]], blinks: [], events: [], end: t, last: keys[keys.length - 1][1] }; };
  // touch: bare index fingertip to a point (Kirito-local [fwd, left, height] of the WRIST target), approach slows in the last 0.15 s, hold
  V.touch = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND, at = o.at || [0.43, k.sd * 0.31, 1.05], tw = -k.sd * 0.22, far = Math.max(0, at[0] - 0.5);
    const reach = { [k.c]: 0.85, [k.ix]: 1, [k.pr]: 1.45, [k.wf]: 0.75, [k.H]: at, twist: tw, lean: 0.14 + far * 0.4, hyw: -k.sd * 0.25, hp: 0.2, hx: b.hx + far, [k.pole]: [-0.3, k.sd, -0.5] };
    if (far > 0) reach[k.F] = [b[k.F][0] + far * 1.6, b[k.F][1]];
    const r = R(t0, b, [[0.25, { [k.c]: 0.7, [k.ix]: 0.6, [k.H]: [0.15, at[1] * 0.7, at[2] - 0.12], hp: 0.15, hyw: -k.sd * 0.2 }, 'io'],
      [0.35, Object.assign({}, reach, { [k.H]: [at[0] - 0.05, at[1], at[2] + 0.01] }), 'out'], [0.15, { [k.H]: at }, 'out'], [o.hold ?? 1.2, { hp: 0.12, hyw: -k.sd * 0.1, lean: reach.lean - 0.03, [k.ix]: 1, [k.c]: 0.85 }, 'io']]);
    r.face = [[t0, 'calm'], [t0 + 0.65, 'shock', 0.12]]; r.darts = [[t0 - 0.15, -k.sd * 0.5, -0.4]]; r.events = [{ t: t0 + 0.75, hit: 'touch' }]; return r; };
  // transform / revert: the body locks for a beat as the material floods from origin(t); drive(t) runs the flood
  const flood = (t0, o, name, prev) => { const dur = o.dur ?? 1.0;
    return (t, ch) => { if (t < t0 || !E.setMat || !E.SPREAD) return; ch = ch || o.ch; const u = clamp((t - t0) / dur, 0, 1); E.setMat(name, prev); if (o.origin) E.SPREAD.uOrigin.value.copy(o.origin(t));
      E.SPREAD.uRadius.value = 2.1 * (u * u * (3 - 2 * u)); E.SPREAD.uSeam.value = u < 1 ? 1 : 0; if (E.faceMaterial && ch) E.faceMaterial(ch, name === 'skin' ? 0 : ss((u - 0.6) / 0.4), name === 'skin' ? null : name); }; };
  V.transform = (t0, o = {}) => { const b = o.base || STAND, k = K(o.side);
    const r = R(t0, b, [[0.08, { hp: b.hp - 0.1, lean: b.lean - 0.07, [k.oc]: 0.0, hz: b.hz + 0.025, [k.OH]: [b[k.OH][0] + 0.05, b[k.OH][1] * 1.25, b[k.OH][2] + 0.06] }, 'snap'], [(o.dur ?? 1) - 0.08, { hp: b.hp - 0.06, hz: b.hz + 0.02 }, 'io'], [0.4, { hz: b.hz, lean: b.lean, hp: b.hp }, 'io']]);
    r.face = [[t0 - 0.12, 'shock', 0.08], [t0 + (o.dur ?? 1) + 0.2, o.after || 'calm', 0.4]]; r.darts = [[t0 - 0.12, 0, -0.6], [t0 + (o.dur ?? 1) * 0.6, 0.3, 0]]; r.drive = flood(t0, o, o.mat || 'steel', o.prev || null); return r; };
  V.revert = (t0, o = {}) => { const b = o.base || STAND;
    const r = R(t0, b, [[0.2, { hz: b.hz - 0.02, lean: b.lean + 0.04, cL: 0.4, cR: 0.4 }, 'io'], [(o.dur ?? 1.2), { hz: b.hz - 0.03, hp: b.hp + 0.06 }, 'io'], [0.5, Object.assign({}, RELAX, { hz: b.hz, hp: b.hp, lean: b.lean, LH: STAND.LH, RH: STAND.RH }), 'io']]);
    r.face = [[t0, 'calm', 0.3], [t0 + (o.dur ?? 1.2), 'joy', 0.4], [t0 + (o.dur ?? 1.2) + 0.7, 'calm', 0.4]]; r.blinks = [t0 + 0.4]; r.drive = flood(t0, o, 'skin', o.mat || 'steel'); return r; };
  // gloves: the other hand pinches the fingertips and pulls; bare at the pull, the glove stays in the other hand (event glove)
  V.pull_glove_off = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND;
    const r = R(t0, b, [[0.3, { [k.oc]: 0.85, [k.c]: 0.2, [k.pr]: 0.9, [k.OH]: mir([0.3, 0.02, 1.08], -k.sd), [k.H]: mir([0.32, 0.14, 1.02], -k.sd), twist: k.sd * 0.1, hp: 0.22, lean: 0.08 }, 'out'],
      [0.12, { [k.OH]: mir([0.31, 0.06, 1.06], -k.sd) }, 'io'], [0.3, { [k.OH]: mir([0.2, -0.3, 1.0], -k.sd), [k.H]: mir([0.34, 0.16, 1.0], -k.sd), [k.c]: 0.1 }, 'out'],
      [0.35, { [k.OH]: [0.17, 0, 0.98], [k.oc]: 0.6, [k.H]: mir([0.14, 0.27, 0.86], -k.sd), [k.pr]: 0.3, twist: 0, hp: 0.25, lean: 0.05, [k.c]: 0.35 }, 'io'], [0.35, { [k.OH]: STAND[k.OH], [k.oc]: 0.35, [k.H]: STAND[k.H], [k.pr]: 0, hp: 0.06 }, 'io']]);
    const tb = t0 + 0.52; r.events = [{ t: tb, bare: [k.s, true] }, { t: tb, glove: k.o }, { t: t0 + 1.07, glove: null }]; r.face = [[t0 - 0.1, 'calm']]; r.darts = [[t0 - 0.15, -k.sd * 0.2, -0.6], [t0 + 1.0, 0, 0]]; return r; };
  V.pull_glove_on = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND;
    const r = R(t0, b, [[0.3, { [k.OH]: mir([0.28, 0.06, 1.02], -k.sd), [k.oc]: 0.7, [k.H]: mir([0.3, 0.16, 1.0], -k.sd), [k.c]: 0.05, [k.pr]: 0.6, hp: 0.25, lean: 0.08 }, 'out'],
      [0.25, { [k.H]: mir([0.36, 0.06, 1.04], -k.sd) }, 'in'], [0.15, { [k.OH]: mir([0.25, 0.14, 0.98], -k.sd), [k.c]: 0.5 }, 'out'], [0.2, { [k.c]: 0.85 }, 'io'], [0.2, { [k.c]: 0.4 }, 'io'],
      [0.4, Object.assign({}, RELAX, { [k.OH]: mir([0.05, -0.27, 0.8], -k.sd), [k.H]: mir([0.05, 0.27, 0.8], -k.sd), hp: b.hp, lean: b.lean }), 'io']]);
    r.events = [{ t: t0, glove: k.o }, { t: t0 + 0.55, bare: [k.s, false] }, { t: t0 + 0.55, glove: null }]; r.darts = [[t0 - 0.15, 0, -0.6]]; return r; };
  // pick up from the floor: bend the knees (not the back alone), the hand closes on the object, rise with it at the chest
  V.pick_up = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND, at = o.at || [0.42, k.sd * 0.12, 0.08];
    const r = R(t0, b, [[0.4, { hz: 0.4, lean: 0.95, hp: 0.25, [k.H]: [at[0] - 0.03, at[1], at[2] + 0.1], [k.c]: 0.2, [k.OH]: [0.3, -k.sd * 0.3, 0.45], [k.F]: ft(b, 0.1, k.sd * 0.22), [k.OF]: ft(b, -0.06, -k.sd * 0.22), [k.pole]: [0.2, k.sd * 1.5, 0.3] }, 'io'],
      [0.15, { [k.H]: at }, 'out'], [0.15, { [k.c]: 0.85 }, 'snap'], [0.5, { hz: b.hz, lean: 0.08, hp: 0.2, [k.H]: [0.28, at[1] * 0.6, 1.02], [k.OH]: STAND[k.OH] }, 'io']]);
    r.events = [{ t: t0 + 0.65, hit: 'grab' }]; r.darts = [[t0 - 0.15, k.sd * -0.2, -0.8], [t0 + 0.9, 0, -0.3]]; return r; };
  V.drop = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND;
    const r = R(t0, b, [[0.2, { [k.c]: 0.95, [k.pr]: 1.4, [k.H]: [0.3, k.sd * 0.15, 1.0] }, 'io'], [0.06, { [k.c]: 0.05, [k.wf]: 0.2 }, 'snap'], [0.15, { [k.H]: [b[k.H][0] + 0.03, b[k.H][1], b[k.H][2] + 0.06], hp: b.hp - 0.06 }, 'out'], [0.6, { [k.H]: STAND[k.H], [k.c]: 0.45, [k.wf]: 0, hp: 0.25 }, 'io']]);
    r.events = [{ t: t0 + 0.26, hit: 'drop' }]; r.face = [[t0 + 0.1, 'shock', 0.06], [t0 + 0.9, 'calm', 0.4]]; r.darts = [[t0 + 0.28, 0, -0.8]]; return r; };
  V.look_up = (t0, o = {}) => { const b = o.base || STAND;
    const r = R(t0, b, [[0.15, { hp: b.hp - 0.15 }, 'io'], [0.35, { hp: -0.42, lean: b.lean - 0.1, hz: b.hz + 0.01, hx: b.hx - 0.06, RF: [b.RF[0] - 0.14, b.RF[1]] }, 'out'], [o.dur ?? 1.2, { hp: -0.48 }, 'lin']]); r.darts = [[t0 - 0.15, 0, 0.9]]; r.face = [[t0 - 0.05, 'shock', 0.2]]; return r; };
  // writing: notebook in the left hand (palm up), pencil in the right, short strokes; chalk: tally strokes on a wall at `at`
  V.write_notebook = (t0, o = {}) => { const b = o.base || STAND, dur = o.dur ?? 2, steps = [[0.35, { LH: [0.28, 0.1, 0.98], cL: 0.12, prL: -1.4, RH: [0.3, -0.03, 1.03], cR: 0.8, ixR: 0.3, prR: 0.9, hp: 0.45, lean: 0.08 }, 'io']];
    for (let i = 0; i < Math.floor(dur / 0.22); i++) steps.push([0.22, { RH: [0.29 + (i % 3) * 0.02, -0.05 + (i % 2) * 0.04, 1.03 + (i % 2) * 0.012] }, i % 2 ? 'snap' : 'io']);
    const r = R(t0, b, steps); r.darts = [[t0 - 0.1, 0, -0.8]]; r.face = [[t0 - 0.1, 'irrit', 0.3]]; return r; };
  V.write_chalk = (t0, o = {}) => { const b = o.base || STAND, at = o.at || [0.56, -0.14, 1.42], n = o.strokes ?? 5, steps = [[0.35, { RH: [at[0] - 0.04, at[1], at[2]], cR: 0.85, ixR: 0.4, prR: 0.4, twist: -0.1, hp: -0.1, lean: 0.06, LH: [0.05, 0.27, 0.82], cL: 0.45 }, 'io']];
    for (let i = 0; i < n; i++) { const y = at[1] + i * 0.035; steps.push([0.1, { RH: [at[0], y, at[2] + 0.06] }, 'io'], [0.12, { RH: [at[0], y - 0.01, at[2] - 0.08] }, 'in']); }
    steps.push([0.4, { RH: [at[0] - 0.15, at[1] + 0.1, at[2] - 0.2] }, 'out']);
    const r = R(t0, b, steps); r.darts = [[t0 - 0.12, 0.2, 0.3]]; r.face = [[t0 - 0.12, 'irrit', 0.3]]; return r; };
  // doors: open = grip the handle, turn the wrist, step back pulling; slam = 2-frame shove with the flat hand
  V.open_door = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND, h = o.handle || [0.45, -0.2, 1.0];
    const r = R(t0, b, [[0.35, { [k.H]: h, [k.c]: 0.75, [k.pr]: 0.3, lean: 0.12 }, 'out'], [0.15, { [k.pr]: 1.2 }, 'io'], [0.5, { [k.H]: [h[0] - 0.25, h[1] - k.sd * 0.15, h[2]], hx: b.hx - 0.18, [k.F]: [b[k.F][0] - 0.2, b[k.F][1]], lean: 0.0 }, 'io']]);
    r.events = [{ t: t0 + 0.5, hit: 'latch' }]; r.door = t => ss((t - t0 - 0.5) / 0.5); r.darts = [[t0 - 0.15, -k.sd * 0.3, 0]]; return r; };
  V.slam_door = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND, at = o.at || [0.62, k.sd * 0.12, 1.25];
    const r = R(t0, b, [[0.4, { [k.H]: [0.12, at[1], at[2] + 0.05], [k.c]: 0.05, [k.ix]: 0, [k.pr]: 0.0, [k.wf]: -1.1, twist: k.sd * 0.25, lean: -0.02 }, 'io'], [0.067, { [k.H]: at, twist: -k.sd * 0.2, lean: 0.24, hx: b.hx + 0.14, hz: b.hz - 0.06, [k.OF]: [b[k.OF][0] + 0.3, b[k.OF][1]] }, 'snap'],
      [0.5, { lean: 0.2 }, 'lin'], [0.5, Object.assign({}, RELAX, { [k.H]: STAND[k.H], lean: 0.06, hz: b.hz }), 'io']]);
    r.events = [{ t: t0 + 0.467, hit: 'slam' }]; r.face = [[t0 - 0.15, 'angry', 0.1], [t0 + 1.4, 'calm', 0.5]]; return r; };
  V.step_aside = (t0, o = {}) => { const b = o.base || STAND, d = o.dir ?? 1, lead = d > 0 ? 'LF' : 'RF', trail = d > 0 ? 'RF' : 'LF';
    const r = R(t0, b, [[0.12, { twist: -d * 0.2, hyw: d * 0.3 }, 'io'], [0.25, { [lead]: [b[lead][0] + 0.05, b[lead][1] + d * 0.42], hy: b.hy + d * 0.25, lean: 0.06, LH: [0.15, 0.2, 1.0], RH: [0.15, -0.2, 1.0] }, 'out'],
      [0.25, { [trail]: [b[trail][0], b[trail][1] + d * 0.45], hy: b.hy + d * 0.45, twist: 0 }, 'io'], [0.4, { LH: STAND.LH, RH: STAND.RH, hyw: 0 }, 'io']]);
    r.darts = [[t0 - 0.12, d * 0.6, 0]]; return r; };
  V.let_go = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND;
    const r = R(t0, b, [[0.4, { [k.H]: [0.38, k.sd * 0.12, 1.12], [k.c]: 0.85, [k.pr]: 0.3 }, 'io'], [0.5, { [k.c]: 0.5 }, 'io'], [0.5, { [k.c]: 0.05, [k.wf]: -0.25 }, 'io'], [0.8, { [k.H]: STAND[k.H], [k.c]: 0.4, [k.wf]: 0, hp: 0.3, lean: 0.08, hz: b.hz - 0.02 }, 'io']]);
    r.face = [[t0 - 0.1, 'calm', 0.5]]; r.darts = [[t0 + 0.6, 0, -0.7]]; r.blinks = [t0 + 1.0]; r.events = [{ t: t0 + 1.2, hit: 'release' }]; return r; };
  V.hold_to_chest = (t0, o = {}) => { const b = o.base || STAND;
    const r = R(t0, b, [[0.45, { LH: [0.2, -0.04, 1.18], RH: [0.18, 0.05, 1.12], cL: 0.8, cR: 0.8, prL: 0.6, prR: 0.6, lean: 0.14, hp: 0.3, hz: b.hz - 0.03, poleL: [-0.5, 1, -0.2], poleR: [-0.5, -1, -0.2] }, 'io'], [o.dur ?? 1.5, { hp: 0.34 }, 'lin']]);
    r.face = [[t0 - 0.1, 'calm', 0.4]]; r.darts = [[t0 + 0.2, 0, -0.8]]; return r; };
  // forge work: both hands forward on tongs into the fire; knife on a grindstone with strokes and body rock
  V.heat_in_forge = (t0, o = {}) => { const b = o.base || STAND, at = o.at || [0.62, 0, 0.9];
    const r = R(t0, b, [[0.4, { LH: [at[0] - 0.08, 0.04, at[2] + 0.06], RH: [at[0] - 0.2, -0.05, at[2] + 0.02], cL: 0.85, cR: 0.85, lean: 0.3, hp: 0.25, hz: b.hz - 0.06, hx: b.hx + 0.08, LF: [b.LF[0] + 0.25, b.LF[1]] }, 'io'],
      [0.2, { LH: [at[0] + 0.08, 0.04, at[2] - 0.02], RH: [at[0] - 0.04, -0.05, at[2] - 0.05], lean: 0.18, hyw: 0.35, hp: 0.1 }, 'out'], [o.dur ?? 1.5, { hyw: 0.4, hp: 0.12, LH: [at[0] + 0.06, 0.04, at[2]] }, 'lin'], [0.5, Object.assign({}, RELAX, { LH: STAND.LH, RH: STAND.RH, lean: 0.06, hp: 0.12, hz: b.hz }), 'io']]);
    r.face = [[t0, 'irrit', 0.3], [t0 + 0.4, 'pain', 0.15], [t0 + 0.4 + (o.dur ?? 1.5) + 0.3, 'calm', 0.4]]; r.darts = [[t0 - 0.12, 0, -0.5], [t0 + 0.45, 0.6, 0]]; return r; };
  V.grind_knife = (t0, o = {}) => { const b = o.base || STAND, at = o.at || [0.42, 0, 0.95], n = Math.floor((o.dur ?? 2) / 0.4), steps = [[0.35, { LH: [at[0], 0.04, at[2]], RH: [at[0] - 0.1, -0.06, at[2] - 0.02], cL: 0.3, cR: 0.9, prL: 1.2, lean: 0.2, hp: 0.35 }, 'io']];
    for (let i = 0; i < n; i++) steps.push([0.2, { LH: [at[0] + 0.1, 0.08, at[2] - 0.03], RH: [at[0], -0.02, at[2] - 0.05], hx: b.hx + 0.04, lean: 0.26, twist: 0.06 }, 'io'], [0.2, { LH: [at[0] - 0.06, 0.02, at[2] + 0.02], RH: [at[0] - 0.16, -0.08, at[2]], hx: b.hx - 0.01, lean: 0.2, twist: -0.06 }, 'io']);
    steps.push([0.4, Object.assign({}, RELAX, { LH: STAND.LH, RH: STAND.RH, lean: 0.06, twist: 0, hx: b.hx }), 'io']);
    const r = R(t0, b, steps); r.darts = [[t0 - 0.1, 0, -0.6]]; r.face = [[t0, 'irrit', 0.3]]; return r; };
  // strikes: wind-up past the ear, 2-frame blow, hold (MOTION_RULES §3)
  V.punch_ground = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND, at = o.at || [0.4, k.sd * 0.12, 0.06];
    const r = R(t0, b, [[0.45, { hz: 0.45, lean: 0.45, [k.F]: ft(b, -0.42, k.sd * 0.13), [k.OF]: ft(b, 0.28, -k.sd * 0.13), [k.H]: [-0.12, k.sd * 0.34, 1.0], [k.c]: 1, twist: k.sd * 0.35, hp: 0.3 }, 'io'],
      [0.35, { [k.H]: [-0.18, k.sd * 0.36, 1.12], hz: 0.43 }, 'io'], [0.067, { [k.H]: at, twist: -k.sd * 0.25, lean: 1.0, hz: 0.36, hp: 0.35 }, 'snap'], [0.1, { [k.H]: [at[0], at[1], at[2] + 0.05], hz: 0.38 }, 'out'], [0.8, { hz: 0.37 }, 'lin'],
      [0.7, Object.assign({}, RELAX, { hz: b.hz, lean: 0.06, hp: 0.12, twist: 0, LH: STAND.LH, RH: STAND.RH, [k.F]: ft(b, -0.06, k.sd * 0.13), [k.OF]: ft(b, 0.06, -k.sd * 0.13) }), 'io']]);
    r.events = [{ t: t0 + 0.867, hit: 'ground' }]; r.face = [[t0 - 0.15, 'grit', 0.1]]; r.darts = [[t0 + 0.4, 0, -0.8]]; return r; };
  V.swing_fist = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND;
    const r = R(t0, b, [[0.45, { [k.H]: [-0.25, k.sd * 0.4, 1.15], [k.c]: 1, [k.OH]: [0.24, -k.sd * 0.16, 1.14], [k.oc]: 1, twist: k.sd * 0.55, lean: 0.04, hz: b.hz - 0.06, [k.F]: [b[k.F][0] - 0.2, b[k.F][1]], [k.pole]: [-0.6, k.sd, -0.3] }, 'io'],
      [0.067, { [k.H]: [0.55, k.sd * 0.05, 1.22], twist: -k.sd * 0.5, lean: 0.2, hx: b.hx + 0.15, [k.OF]: [b[k.OF][0] + 0.3, b[k.OF][1]] }, 'snap'], [0.15, {}, 'lin'], [0.12, { [k.H]: [0.36, -k.sd * 0.24, 1.08], twist: -k.sd * 0.65 }, 'out'], [0.4, {}, 'lin'],
      [0.6, Object.assign({}, RELAX, { [k.H]: STAND[k.H], [k.OH]: STAND[k.OH], twist: 0, lean: 0.06, hz: b.hz, hx: b.hx + 0.15, [k.F]: [b[k.F][0] + 0.15, b[k.F][1]] }), 'io']]);
    r.events = [{ t: t0 + 0.517, hit: 'swing' }]; r.face = [[t0 - 0.15, 'angry', 0.08]]; return r; };
  // charge: a real run (planted stance foot, the other swings through with a high arc), 15-20 deg lean, big arm pumps, fists
  V.charge = (t0, o = {}) => { const b = add(o.base || STAND, RELAX), n = o.steps ?? 6, L = (o.dist ?? 4) / n, T = 0.2, keys = []; let lf = b.LF[0], rf = b.RF[0], t = t0, x0 = b.hx - (b.LF[0] + b.RF[0]) / 2;
    const run = { lean: 0.45, hz: b.hz - 0.06, cL: 1, cR: 1, stepH: 0.2, hp: -0.12 };
    keys.push([t + 0.18, add(b, Object.assign({}, run, { hz: b.hz - 0.1, LH: [-0.1, 0.24, 0.95], RH: [0.25, -0.2, 1.1] })), 'io']); t += 0.18;
    for (let i = 0; i < n; i++) { const left = i % 2 === 0, stance = left ? rf : lf, tgt = stance + (i === 0 ? L * 0.7 : L), sg = left ? 1 : -1;
      if (left) lf = tgt; else rf = tgt; t += T;
      keys.push([t, add(b, Object.assign({}, run, { hx: x0 + (left ? (tgt * 0.55 + stance * 0.45) : (tgt * 0.55 + stance * 0.45)), hz: b.hz - 0.04 + (i % 2) * 0.015, twist: -sg * 0.18,
        LF: [lf, (b.hy || 0) + 0.1], RF: [rf, (b.hy || 0) - 0.1], LH: [-sg * 0.36 + 0.08, 0.24, 0.9 + (sg < 0 ? 0.18 : -0.06)], RH: [sg * 0.36 + 0.08, -0.24, 0.9 + (sg > 0 ? 0.18 : -0.06)] })), 'lin']); }
    return { keys, face: [[t0 - 0.15, 'grit', 0.1]], darts: [[t0 - 0.15, 0, 0]], blinks: [], events: [], end: t, last: keys[keys.length - 1][1] }; };
  V.shoulder_ram = (t0, o = {}) => { const c = V.charge(t0, Object.assign({}, o, { steps: 3, dist: 1.8 })), b = c.last, k = K(o.side);
    const r = R(c.end, b, [[0.1, { twist: k.sd * 0.35, lean: 0.5, [k.H]: [0.12, k.sd * 0.05, 1.12], [k.OH]: [0.14, -k.sd * 0.12, 1.12], hp: 0.35, hyw: -k.sd * 0.2, hz: b.hz - 0.06 }, 'snap'],
      [0.08, { hx: b.hx + 0.22, [k.OF]: [b[k.OF][0] + 0.35, b[k.OF][1]] }, 'snap'], [0.35, { hx: b.hx + 0.1, lean: 0.2, twist: k.sd * 0.15, hyw: 0 }, 'out'], [0.5, Object.assign({}, RELAX, { lean: 0.06, twist: 0, hz: b.hz + 0.05, LH: STAND.LH, RH: STAND.RH, hp: 0.05 }), 'io']]);
    r.keys = c.keys.concat(r.keys); r.face = c.face.concat([[c.end, 'grit', 0.05], [c.end + 0.2, 'pain', 0.1], [c.end + 0.9, 'calm', 0.4]]); r.events = [{ t: c.end + 0.18, hit: 'ram' }]; return r; };
  // roll clear: dive to the side, tuck (feet hang from the hips), one turn of the torso, come up crouched
  V.roll_clear = (t0, o = {}) => { const b = o.base || STAND, d = o.dir ?? 1;
    const r = R(t0, b, [[0.2, { hz: 0.62, lean: 0.25, hy: b.hy + d * 0.1 }, 'io'], [0.2, { air: 1, hz: 0.55, hy: b.hy + d * 0.6, roll: d * 1.6, LFa: [0.25, 0.12, -0.45], RFa: [0.25, -0.12, -0.45], LH: [0.25, 0.18, 0.9], RH: [0.25, -0.18, 0.9], cL: 0.9, cR: 0.9 }, 'out'],
      [0.3, { hz: 0.5, hy: b.hy + d * 1.1, roll: d * 4.7 }, 'lin'], [0.2, { air: 0, hz: 0.5, hy: b.hy + d * 1.4, roll: d * 6.283, LF: [b.hx + 0.08, b.hy + d * 1.4 + 0.17], RF: [b.hx - 0.04, b.hy + d * 1.4 - 0.17], lean: 0.3, hp: 0.05 }, 'out'],
      [0.5, Object.assign({}, RELAX, { roll: 0, hz: b.hz - 0.05, lean: 0.08, hp: 0.04, LH: STAND.LH, RH: STAND.RH, LF: [b.hx + 0.08, b.hy + d * 1.4 + 0.15], RF: [b.hx - 0.04, b.hy + d * 1.4 - 0.15] }), 'io']]);
    r.face = [[t0 - 0.12, 'grit', 0.08], [t0 + 1.1, 'shock', 0.2]]; return r; };
  // kick: the shin swings through (core needs per-foot height for a high kick: docs/requests/bx-cast.md); low kick at a bin
  V.kick_bin = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND;
    const r = R(t0, b, [[0.25, { [k.F]: [b[k.F][0] - 0.25, b[k.F][1]], lean: -0.04, twist: -k.sd * 0.15, LH: [0.1, 0.32, 0.95], RH: [0.1, -0.32, 0.95] }, 'io'], [0.15, { [k.F]: [b[k.F][0] + 0.05, b[k.F][1]], [k.s + 'Fz']: 0.3, lean: -0.08 }, 'out'],
      [0.067, { [k.F]: [b[k.F][0] + 0.5, b[k.F][1]], [k.s + 'Fz']: 0.34, lean: -0.16, twist: k.sd * 0.1, hz: b.hz - 0.04 }, 'snap'], [0.12, {}, 'lin'], [0.25, { [k.F]: [b[k.F][0] + 0.25, b[k.F][1]], [k.s + 'Fz']: 0, lean: 0.02, hz: b.hz }, 'out'], [0.4, Object.assign({}, RELAX, { LH: STAND.LH, RH: STAND.RH, twist: 0, lean: 0.04, [k.F]: [b[k.F][0] + 0.2, b[k.F][1]] }), 'io']]);
    r.events = [{ t: t0 + 0.467, hit: 'kick' }]; r.face = [[t0 - 0.12, 'irrit', 0.1]]; return r; };
  V.unroll_cloth = (t0, o = {}) => { const b = o.base || STAND, L = o.len ?? 0.5;
    const r = R(t0, b, [[0.5, { hz: 0.47, lean: 0.62, hp: 0.3, LH: [0.45, 0.16, 0.3], RH: [0.45, -0.16, 0.3], cL: 0.4, cR: 0.4, prL: 1.4, prR: 1.4, LF: ft(b, -0.38, 0.15), RF: ft(b, -0.38, -0.15), LFz: 0.0, RFz: 0.0 }, 'io'],
      [0.9, { LH: [0.5 + L * 0.4, 0.16, 0.3], RH: [0.5 + L * 0.4, -0.16, 0.3], lean: 0.7 }, 'io'], [0.6, Object.assign({}, RELAX, { hz: b.hz, lean: 0.06, hp: 0.25, LH: STAND.LH, RH: STAND.RH, LF: ft(b, 0.06, 0.13), RF: ft(b, -0.05, -0.13) }), 'io']]);
    r.darts = [[t0 - 0.1, 0, -0.8]]; return r; };
  V.sprinkle_water = (t0, o = {}) => { const k = K(o.side), b = o.base || STAND, n = o.flicks ?? 3, steps = [[0.35, { hz: STAND.hz, lean: 0.04, LF: ft(b, 0.06, 0.13), RF: ft(b, -0.05, -0.13), [k.H]: [0.32, k.sd * 0.2, 1.22], [k.c]: 0.75, [k.pr]: 0.6 }, 'io']];
    for (let i = 0; i < n; i++) steps.push([0.15, { [k.wf]: 0.5, [k.H]: [0.3, k.sd * 0.2, 1.26] }, 'io'], [0.067, { [k.wf]: -0.6, [k.H]: [0.38, k.sd * 0.2, 1.16] }, 'snap']);
    steps.push([0.4, { [k.H]: STAND[k.H], [k.wf]: 0, [k.pr]: 0 }, 'io']); const r = R(t0, b, steps); r.events = Array.from({ length: n }, (_, i) => ({ t: t0 + 0.35 + i * 0.217 + 0.217, hit: 'flick' })); return r; };
  // float (rubber, helium): rises off the floor, legs dangle, arms out for balance
  V.float = (t0, o = {}) => { const b = o.base || STAND, h = o.h ?? 0.7, dur = o.dur ?? 2;
    const r = R(t0, b, [[0.5, { air: 1, hz: b.hz + h * 0.5, LFa: [0.06, 0.1, -0.76], RFa: [-0.02, -0.1, -0.74], LH: [0.1, 0.5, 1.2], RH: [0.1, -0.5, 1.18], cL: 0.2, cR: 0.2, lean: -0.04 }, 'out'],
      [dur * 0.5, { hz: b.hz + h, LFa: [0.08, 0.12, -0.78], RFa: [-0.1, -0.1, -0.82], LH: [0.05, 0.52, 1.26], RH: [0.15, -0.5, 1.12] }, 'io'], [dur * 0.5, { hz: b.hz + h * 0.9, LFa: [-0.02, 0.1, -0.83], RFa: [0.04, -0.12, -0.8], LH: [0.15, 0.5, 1.12], RH: [0.05, -0.52, 1.26] }, 'io']]);
    r.face = [[t0, 'shock', 0.1], [t0 + dur * 0.6, 'joy', 0.4]]; r.darts = [[t0 - 0.1, 0, -0.8]]; return r; };
  // sinking (tungsten, 540 kg): knees buckle, he sinks into the floor; depth(t) lowers HOME.K (scene: crack/dust fx at the feet)
  V.sink_into_floor = (t0, o = {}) => { const b = o.base || STAND, D = o.depth ?? 0.6, dur = o.dur ?? 1.6;
    const r = R(t0, Object.assign({}, b, RELAX), [[0.15, { hz: b.hz - 0.1, lean: 0.1, LH: [0.15, 0.4, 1.05], RH: [0.15, -0.4, 1.05], cL: 0.05, cR: 0.05 }, 'snap'], [dur * 0.4, { LH: [0.1, 0.32, 1.6], RH: [0.15, -0.3, 1.66], hp: -0.3, lean: 0.04, hz: b.hz - 0.12 }, 'out'], [dur * 0.6, { LH: [0.05, 0.3, 1.7], RH: [0.1, -0.28, 1.62], hp: -0.42 }, 'io'], [0.4, { LH: [0.05, 0.33, 1.66], RH: [0.08, -0.3, 1.7] }, 'io']]);
    r.depth = t => D * ss((t - t0 - 0.1) / dur); r.events = [{ t: t0 + 0.1, hit: 'crack' }]; r.face = [[t0 - 0.12, 'shock', 0.06]]; r.darts = [[t0 + 0.2, 0, -0.9]]; return r; };
  V.crash_through_floor = (t0, o = {}) => { const b = o.base || STAND, D = o.depth ?? 3;
    const r = R(t0, b, [[0.2, { hz: b.hz - 0.06 }, 'io'], [0.08, { air: 1, LFa: [0.05, 0.12, -0.8], RFa: [-0.05, -0.12, -0.8], LH: [0.0, 0.32, 1.65], RH: [0.0, -0.32, 1.62], cL: 0, cR: 0, hz: b.hz }, 'snap'], [0.6, { LH: [-0.05, 0.36, 1.7], RH: [0.05, -0.34, 1.68] }, 'lin']]);
    r.depth = t => { const u = Math.max(0, t - t0 - 0.2); return Math.min(D, 4.9 * u * u + 0.6 * u); }; r.events = [{ t: t0 + 0.2, hit: 'crash' }]; r.face = [[t0 + 0.05, 'shock', 0.05]]; r.darts = [[t0 + 0.1, 0, 0.9]]; return r; };

  V.settle = (t0, o = {}) => { const b = o.base || STAND, wantL = ft(b, 0.06, 0.13), wantR = ft(b, -0.05, -0.13), keys = []; let t = t0, p = b;
    const off = (F, w) => Math.hypot(F[0] - w[0], F[1] - w[1]);
    for (const [F, w] of [['RF', wantR], ['LF', wantL]].sort((x, y) => off(b[y[0]], y[1]) - off(b[x[0]], x[1]))) if (off(p[F], w) > 0.06) { t += 0.22; p = add(p, { [F]: w, hz: STAND.hz, stepH: 0.06 }); keys.push([t, p, 'io']); }
    return { keys, face: [], darts: [], blinks: [], events: [], end: t, last: p }; };
  // ------------------------------------------------------------------ composing and applying
  function seq(t0, base, list) {
    const A = { keys: [[t0, base]], face: [[t0, 'calm']], darts: [], blinks: [], events: [], drives: [], depths: [], doors: [] }; let t = t0, last = base;
    for (const [fn, o = {}] of list) { if (o.settle !== false && fn !== V.settle && last && t > t0) { const st = V.settle(t, { base: last }); if (st.keys.length) { A.keys.push(...st.keys); t = st.end; last = st.last; } }
      const r = fn(t, Object.assign({ base: last }, o)); A.keys.push(...r.keys); A.face.push(...((r.face && r.face.length) ? r.face : [[t, 'calm', 0.3]])); A.darts.push(...(r.darts || [])); A.blinks.push(...(r.blinks || []));
      A.events.push(...(r.events || [])); if (r.drive) A.drives.push(r.drive); if (r.depth) A.depths.push(r.depth); if (r.door) A.doors.push(r.door); t = r.end + (o.gap ?? 0); last = r.last; }
    A.face.sort((a, b) => a[0] - b[0]); A.darts.sort((a, b) => a[0] - b[0]); A.end = t; A.last = last;
    // natural blinks every 2.5-4 s where none is keyed
    for (let tb = t0 + 1.7; tb < t; tb += 2.6 + ((tb * 7.3) % 1.2)) if (!A.blinks.some(x => Math.abs(x - tb) < 1)) A.blinks.push(tb);
    A.drive = (tt, ch) => { for (const d of A.drives) d(tt, ch); }; A.depth = tt => A.depths.reduce((m, f) => Math.max(m, f(tt)), 0); A.door = tt => A.doors.reduce((m, f) => Math.max(m, f(tt)), 0);
    return A;
  }
  // per frame, BEFORE poseChar: glove state and floor depth (HOME.K z = floor - depth). AFTER poseChar: KV.after(A, ch, t) runs the material flood
  // (its origin is usually the fingertip, which must be posed for this frame first).
  function after(A, ch, t) { A.drive(t, ch); }
  function apply(A, ch, t, home = null) {
    for (const s of ['L', 'R']) { let bare = null; for (const e of A.events) if (e.bare && e.bare[0] === s && e.t <= t) bare = e.bare[1]; if (bare !== null && setBare) setBare(ch, s, bare); }
    if (home) home[0].z = (home.floorZ ?? (home.floorZ = home[0].z)) - A.depth(t);
    let carried = null; for (const e of A.events) if ('glove' in e && e.t <= t) carried = e.glove; return { carried };
  }
  // a pulled-off white glove hanging from the carrying hand (THREE + M + toon from the scene)
  function looseGlove(THREE, M, toon, geo, ellipGeo, capsuleGeo) {
    const W = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 }), g = new THREE.Group(); const add = m => { g.add(m); return m; };
    add(M(geo(...ellipGeo(0.022, 0.055, 0.06, 18, 10)), W, 0.006)).position.set(0, 0, -0.06);   // palm, upright (thin across x)
    add(M(geo(...capsuleGeo(0.035, 0.05, 0.045, 12, 3)), W, 0.005)).position.set(0, 0, -0.04);    // cuff
    for (let i = 0; i < 4; i++) { const f = add(M(geo(...capsuleGeo(0.07, 0.015, 0.013, 8, 3)), W, 0.004)); f.position.set(0.004 * i, (i - 1.5) * 0.026, -0.105); f.rotation.x = Math.PI + (i - 1.5) * 0.12; }
    const th = add(M(geo(...capsuleGeo(0.05, 0.016, 0.014, 8, 3)), W, 0.004)); th.position.set(0, 0.055, -0.06); th.rotation.x = Math.PI * 0.75;
    return g;
  }
  // motion QA for Kirito (core rig): reach, legs, hand in head
  function qaK(rig, DIM, R_HEAD, t0, t1, fps = 30) {
    const out = [];
    for (let f = Math.round(t0 * fps); f < Math.round(t1 * fps); f++) { const t = f / fps, J = rig('K', t);
      for (const s of ['L', 'R']) { const hd = J['wr' + s].distanceTo(J.hc) / R_HEAD; if (hd < 0.9) out.push(`HAND_IN_HEAD K ${s} t=${t.toFixed(2)}`);
        const leg = J['an' + s].distanceTo(J['hj' + s]); if (J['an' + s].z < -0.02 && !(J.p.air > 0.5)) out.push(`FOOT_UNDER_FLOOR K ${s} t=${t.toFixed(2)}`); } }
    const seen = new Map(); for (const l of out) { const k = l.split(' t=')[0]; seen.set(k, (seen.get(k) || []).concat(l.split(' t=')[1])); }
    const lines = [...seen].map(([k, v]) => `${k} t=${v[0]} (+${v.length - 1} frames)`); console.log(lines.length ? 'QA K:\n' + lines.join('\n') : 'QA K: NO PROBLEMS FOUND'); return lines;
  }
  return Object.assign({ STAND, seq, apply, after, looseGlove, qaK }, V);
}
