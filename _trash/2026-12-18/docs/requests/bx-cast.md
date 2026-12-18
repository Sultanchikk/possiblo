# Requests from bx-cast (for lead)

## 1. Costume hooks in `engine3/scenes/lib/kirito2d_hoodie.js` (already made on bx-cast; please keep when merging)
The film's other characters (`scenes/lib/cast2d.js`) are drawn by the SAME rig, so every pose and verb the rig learns (bx-moves) works for them too.
To dress them, the rig got additive options. **With none of them set, the output is pixel-identical** (checked: `sheet_kirito_hoodie`, `sheet_kirito_motion`, `sheet_passers`, max pixel difference 0).
- `opts.costume = { sleeve: 'long'|'short'|'none', armW, sleeveLen, hood: false, pocket: false, hem: false, neckW,
   body(g, ctx), collar(g, ctx), hand(g, hs, side, kind, far, A) -> true to replace the hand, headBack(g, H), head(g, H) }`
- `opts.bodyK` (body length factor, default 0.95 / kid 0.66), `opts.headK` (head size, default 1 / kid 1.1): for ages.
If bx-moves edits the same lines, keep both: the hooks only wrap existing drawing calls.


## Anger = zigzag mouth for everyone
Done in main by lead (8d28d97); bx-cast took main's parseFace rule.


## Detail layer in the rig (user's rule "Maximum detail, everywhere", 2026-12-09)
`kirito2d_hoodie.js` now imports `lib/rig_detail.js` and, unless `opts.detail === false`, adds: fabric texture anchored to the figure (no swimming),
raglan seams, rib cuffs/hem, pocket topstitch, metal grommets, aglet glints, jogger rib cuffs, sneaker tread / sole edge / upper stitching / side heel tab.
Kirito's design is unchanged (the user asked to raise his finish). Costume keys for the cast: `fabric`, `pantsFabric`, `shortsFabric` ('satin' = sheen + side splits), `piping`,
`pantsCuff:false` (slacks), `cuffRib:false`, `crease:true`, `pantsStripe:'#hex'`, `shoe:'dress'`. Sheet: `sheet_detail_kirito.js`. Lead: please keep these lines when you edit the rig.


# absorb_touch (web3d), 2026-12-11: the cast kit

Everything is in **`proto/web3d/scenes/lib/cast.js`** (`castKit(core)`), tests `scenes/cast_lineup.js`, `scenes/cast_verbs.js`, `scenes/cast_giant.js`. No core file was changed.

## 1. How a scene loads the kit (works today, no core change)
A scene is a module, so it does `const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, ... })` (copy the line from any `cast_*.js`). render3d.mjs already serves `scenes/lib/`.
**Request (optional):** let `buildPage()` inline libraries with a line like `// @lib cast` so the long argument list goes away; or move the kit into `core/engine.js` as a whole.

## 2. Core candidates (general, would help every scene)
- `toonT(base, shade, {map, ts, emap, ecol, eAmt, spec})`: the cel material with **triplanar textures** (no UVs needed on `ellipGeo`/`capsuleGeo`) and an **emissive layer that survives the cel step** (lava cracks, hot metal, embers). The core `toon()` loses emissive light.
- **Hands with five fingers** (`makeHand`/`poseHand`, nails on bare hands, cloth gloves with a coloured cuff, curls `CURL.*`, pose keys `LHc/RHc`, `LHr`, `LHf`, `LHu`) and **grip mode** for tools (`ch.grip[side]`, key `<side>Ha` = tool pitch in the body frame). This film is about hands: Kirito's core hands are the big white mittens of the boxing film. For touch inserts, hold_hands and the glove rule (gloves on/off, left glove on Bram's nail) Kirito needs bare hands and leather gloves; the kit's hands can be posed on the core rig joints (`J.wrL`, `J.elL`) as they are: `poseHand(H, J.wrL, dir, inward, +1, pose, 'L', 1)`.
- **The core `EMO.angry`/`grit` still draw `teeth`**, against the user's rule (zigzag for every character). The kit has `mouthX(... 'zigzag')`; please switch the core faces too.
- `faceWords('normal, sad, dash')` turns shot-table face words into face params (+ `tears`, `lashes`, `eyeHuman`).
- Rig extras in `rigC`: any size (`ch.s`, also a function of t for growth), build dims per character (`ch.D`), **world targets for hands and feet** (`CK.hold`, `CK.foot`) for contact (holding hands, catching a wrist, levers, climbing holds), `stepH` for high steps, `<side>toe`.
- Motion QA in the page: `CK.qa([[ch, t0, t1], ...], 0, 0, preFn)` prints OVERREACH / LEG_STRETCH / HAND_IN_HEAD / FOOT_SLIDE into the render log.

## 3. Cloud note
In this container Playwright (engine3/node_modules, wants chromium 1255) did not find its browser; a symlink `/opt/pw-browsers/chromium_headless_shell-1255 -> chromium_headless_shell-1243` fixed it (outside the repo). If `setup.sh` should handle it, add the symlink there.

## 4. Gloves (lead's note 2026-12-11: white cloth, not leather)
Done in the kit: Lilia wears white cloth gloves with a yellow cuff (`spec.gloves`/`gloveCuff`), her bare hands are dark with nails. Glove state per side: `ch.gl[side] = { on, slide, by }` (each value can be a function of t): `on` 0/1, `slide` 0..1 pulls the glove toward the fingertips, `by: 'L'|'R'` = the other hand carries the pulled-off glove. A core `setBare(ch, side, bool)` for every character would simply set `ch.gl[side].on = !bool` for kit characters; no core change is needed for the cast.

## 5. Core: per-foot height (for kick_bin and high steps)
Kirito's feet can only leave the floor by the 0.09 m step arc or by `air` (both feet hang from the hips). A kick, a step over a box, climbing a stair need one foot up. The cast rig has it (`LFz`/`RFz` in metres added to the foot target, and `stepH` = the arc height per step); please add the same to core `rig()`: `fw.z += p[s + 'Fz'] || 0` and `Math.sin(Math.PI * st[2]) * (p.stepH ?? 0.09)`. kverbs.kick_bin will then lift the shin to the bin.
