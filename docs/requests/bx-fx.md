# Requests from bx-fx (for lead)

## 1. Channel devices live in `proto/web3d/lib/fx.js` (no core change was needed)
A scene loads them with top-level await, after the core:
```js
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
```
`render3d.mjs` already serves `/lib/...` from `proto/web3d/`, so this works today on the Mac and in the cloud. Fonts are bundled in `lib/fonts/` (Inter Display Black, Inter Bold, JetBrains Mono Bold, OFL) so text is identical on both machines.
Every device is a pure function of time `FX.<device>(t, opts)` drawn on the output canvas after the 3D render; it returns what the scene syncs to (touch-count flood, shake, story-time warp). `FX.cues(name, opts)` gives sound-cue times for the mix.

| fx name (shot tables) | call | notes |
|---|---|---|
| `touch_count` (+ `:yellow` `:bram_orange` `:vey_grey` `:stall` `:empty` `:1/2/3`) | `touchCount(t, {t0, at, r, color, pace: slow/mid/snap, mode: fill/stall/empty/spin, tint})` | returns `{flood 0..1}` to drive the material spread; `:1/2/3` = set `t0` earlier so earlier ticks are already lit |
| `sticker_fact` | `sticker(t, {t0, t1, big, cap, src, at, ang, w, srcAt})` | scene freezes story time 0.6 s at `t0`; on screen ≥ 1.5 s; peels off at `t1` |
| `odometer` | `odometer(t, {t0, value, suffix, at, anchor, size, dur, hold})` | `at`/`anchor` take a V3 (tracks the thing) or [x, y] |
| `title_stamp` | `titleStamp(t, {t0, text, sub})` | returns shake |
| `rewind` | `rewind(t, {t0, dur})` over frames the scene renders at reversed story time; then `timeCard(t, {t0, text})` | |
| `end_card` | `endCard(t, {t0, next, other, thumb, thumb2})` | two video slots for YouTube's end-screen elements; no platform logos |
| `blueprint` | `const bp = blueprint(t, {t0, title, sub})` then `bp.line/rect/circle/arrow/dim/label/hatch(..., u)` (u = draw-on 0..1) | |
| `thermal` | `thermal(heatOf(mesh) -> 0..1, {spot, max, seed})` | re-renders the scene with flat heat materials, ironbow palette + HUD |
| `impact_frame` | `impactFrame(t, {t0, at})` | frame 0 inverted + radial lines, frame 1 white 60 %, ring, spikes, sparks; returns 0.3 s shake |
| `swoosh` | `swoosh(t, {t0, t1, path: s -> V3})` | white arc of the strike, fades in 0.45 s |
| `hold_after_impact` | `story = t => holdWarp(t, tHit, {hold: 1.0})` | |
| `speed_insert`, `reaction_insert` | `split(fgObjects, () => speedBG(t) / bokehBG(t))` + `windLines` | second alpha renderer: background blurred/streaked, subject sharp |
| `plank_flight` | `plank(t, {t0, from, vel})` + `rigid(objs, pivot, offset, quat)` after `poseChar` | |

## 2. Hero hand + material flood shader (please consider moving into the core)
In `scenes/fx_devices.js`: `makeHand(mat, cuffMat, {scale})` (palm, 4 three-bone fingers, nails, thumb, ribbed hoodie cuff; `poseAt(P, finger, contact)` puts a fingertip pad exactly on a contact point) and `floodMat(A, B, {inv})`: a cel material that turns A into B inside a sphere around a world contact point (`uC`, `uR`), with a ragged glowing front and triplanar grain (brass, steel, leather, concrete). This is what every `touch_count` insert needs (31 shots), and the same shader can drive Kirito's whole-body change from the contact point. It overlaps with your "Kirito's material look": if you build the body version, please keep the uniform names (`uC`, `uR`, `uInv`) so the inserts and the wide shots match.

## 3. Small things noticed
- `render_par.sh` reads `DUR` with a regex from the scene + core text; a scene that sets `window.DUR` from a computed value (like `fx_devices`) gets the core's `10.0`. Workaround: pass `f0 f1`. Suggestion: ask the page for `window.DUR` (as `render3d.mjs` does).
- The cloud's `engine3/node_modules/playwright` expects `chromium_headless_shell-1255`; the box has `-1243`. I linked `/opt/pw-browsers/chromium_headless_shell-1255 -> -1243` (outside the repo). `setup.sh` could do the same, or `render3d.mjs` could pass `executablePath` when the expected build is missing.
- `makeChar('K')` is still the boxing Kirito (white gloves, blindfold band). For this film: white cloth gloves over dark bare hands (user-approved 2026-12-11; your item). The hero-hand glove in `fx_devices.js` is now white cloth too.

## 4. Small sets (test scenes, first pass): `scenes/set_home.js`, `set_garage.js`, `set_square.js`, `set_school.js`, `set_lake.js`
Each is one scene file with its set, light, live details and 3–5 camera stills (`t = 0, 1, 2, …`, one camera per second; Kirito from the core for scale where the stills show him).
Known weak spots (not fixed yet): `apartment_home` the sun shaft is faint and the mirror goes black at grazing angles; `garage_night` the bulb makes a hard round pool on the floor (cel step), no day/driveway variant yet; `town_square` houses are textured boxes (no depth in windows/balconies), the road gap north shows grey sky; `school_corridor` hard round light pools on the ceiling; `lake_day` the rowboat reads as an egg from low angles. The sets need the chunk's own characters (age 6 Kirito, Lilia, townsfolk) from bx-cast.

## 5. Anti-aliased cel step in `toon()` (core)
Shadow and light-pool edges on walls look torn or saw-toothed (two independent critics flagged it on every set). It is not the shadow map: a 4096 PCF map and a VSM map with blur give the same ragged edge. The cause is `toon()`'s hard `lf > uStep ? base : …` threshold applied to a slightly noisy shadow/falloff value.
Proposal (keeps the cel look, removes the stair steps): replace the hard steps with a 1–2 px smooth step using screen-space derivatives:
```glsl
float aa = fwidth(lf) * 1.5;
float kB = smoothstep(uStep - aa, uStep + aa, lf), kM = smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf);
vec3 cc = mix(uHasMid > 0.5 ? mix(uShade, uMid, kM) : uShade, uBase, kB);
```
Old scenes change only at the light/shade borders (check with `check_core.sh`).
