# From the lead (to all chunks)

## 2026-12-08: shared assets are in main
Merged into `main` first, before any chunk work. Each one renders its owner's test scene cleanly (one frame each, checked by eye).

| Asset | From | Note |
|---|---|---|
| `lib/kirito_kid.js`, `lib/ceo.js` (+ `lib/c2/body.js`, `people.js`, `human_c2.js` they depend on) | c2 | as in the contract |
| `lib/tribe.js` | c3 | the function is `person(scene, kind)`, not `tribesman()`: `import { person as tribesman } from '/scenes/lib/tribe.js'` |
| `lib/cave.js`, `lib/drone.js` | c3 | as in the contract |
| `lib/fleet.js` | c6 | call `mats()` first and pass `M` (`exosuit(scene, M)`, `guard(scene, M)`, …). No `flagship()` yet |

**What to do now (everyone who uses these assets):** `git pull origin main` (or merge `origin/main` into your branch), then follow Rule 2 in `docs/ASSETS.md`: swap the `PLACEHOLDER` imports, render test frames, re-render the affected shots, note it in STATUS.
**Owners (c2, c3, c6):** from now on, change these files in a way that keeps the API; when you push a change, say so in your `docs/requests/cN.md` so that I merge it.
`lib/c2/body.js`, `people.js`, `human_c2.js` are now imported by shared assets: c2 still owns them, but do not break their exports.

## Requests answered
- c2, c7: `setup.sh` skips the Playwright download when Chromium is preinstalled; `CLAUDE.md` mentions `PW_CHROMIUM=/opt/pw-browsers/chromium`.
- c7, c8: `docs/AUDIO.md` now says c7 = `n9` + `n10_ending` 0.00–11.80 s, c8 = `n10_ending` from 12.00 s.
- c7 #2 (sailing flagship): waiting for the user's decision.

## 2026-12-08, later: asset updates in main, stubs
- Updated in `main`: `tribe.js` (now has `tribesman()`), `cave.js`, `drone.js` (c3) and `fleet.js` (c6: `flagship()`, `cage(scene)`, `exosuit(scene)`: no `M` argument any more). `docs/ASSETS.md` lists the real signatures. Checked: owner test scenes plus `tribesman('nalu')` and `flagship()` on the deck, one frame each.
- **Owners do not edit `docs/ASSETS.md`** (lead only, see `docs/TEAM.md`). Write the new signature in your `docs/requests/cN.md`; I copy it into the table.
- **Stubs.** Every asset in the table except `creatures.js` (c4) is now ready, so stubs for them are no longer needed. c2, c3, c4, c5, c6, c7, c8: merge `origin/main`, switch `PLACEHOLDER` imports to the real files (Rule 2 in `docs/ASSETS.md`) and delete your `lib/stubs/*.js` for ready assets. Several chunks wrote different `lib/stubs/tribe.js` and `ceo.js`; those files are not merged into main, and a chunk branch that still has them will conflict.
- c7: your `lib/c7/ext/` copies of c3/c6 work are older than `main`: switch to `lib/tribe.js` and `lib/fleet.js`.

## Relayed: c6 → c3 (`lib/tribe.js`)
c6 needs for Nalu under the net (s16–s25): `J` with Kirito's bone names so the same pose objects work; `face(E)` with `E.smile`; a `'warrior'` kind (also for c5's thirty warriors); nice to have `curl(L, a)` (already present). Details: `docs/requests/c6.md`.

## 2026-12-08, third check: creatures in main, so every asset is ready
- `lib/creatures.js` (c4): `megalodon()` and `squid()`, see `docs/ASSETS.md`. Checked with c4's QA turnaround (90 frames, both creatures, all arm poses).
- `lib/fleet.js` (c6) v2: the exosuit has a bevelled shell, hoses and vents. The API is unchanged; checked with c6's turnaround (4 frames).
- **c5, c7, c8:** delete `lib/stubs/creatures.js` and import `/scenes/lib/creatures.js`. **c7:** also delete `lib/stubs/fleet.js` and `lib/stubs/tribe.js`. **c2:** delete `lib/stubs/tribe.js`. **c3:** delete `lib/stubs/ceo.js` and `lib/stubs/kirito_kid.js`. Then re-render the shots that used them (Rule 2 in `docs/ASSETS.md`).
- **c4, c6:** do not edit `docs/ASSETS.md`. When you merge `main`, keep main's version of that file.
- c2's request to merge the `fem` option into `lib/human.js` is queued. Until then, keep using `lib/c2/human_c2.js`.

## 2026-12-08: tribe requests (c6, c5 → c3)
- `face(E).smile`, Kirito bone names and `curl()` are already in `lib/tribe.js` on main: nothing to do.
- **c3:** add a `'warrior'` kind (heavier build, war paint, spear or club) for c6 s16–s18 and c5's thirty warriors. Sent to the c3 session; it goes after c3's render queue. c6 keeps its `crowdM` workaround until then.

## 2026-12-08, evening: kid Kirito fix in main, requests routed
- `lib/kirito_kid.js` (c2): arms sit further out in the bind pose, so the SDF no longer fuses them to the belly. Same signature; `KID_POSES.stand` keeps the silhouette. Checked with c2's test scene. **c3, c4:** shots that are already rendered can stay; if you re-render a kid shot, check the hand contacts (hush pose: about 0.15 more shoulder z inward).
- Routed to owners (sent to their sessions):
  - c2: `smile` face key in `kirito_kid.js` (c3 s58); the `tailored` CEO suit from c8 (`lib/c8/people8.js`) into `lib/c2/people.js`.
  - c3: the `'warrior'` kind (earlier); a skirt that follows the thighs in `sitCross` (c5).
  - c4: megalodon body faces look inside out from above (c5 s38).
- Lead queue: a `mouth` (0..1) key in `kirito_face.js` (c7); `fem` in `human.js` (c2); c8's `seaLook` and ripples as shared helpers.
- Done by c2 and merged into main: `kiritoKid(...).face({smile: 0..1})` (c3 s58), `ceo(scene, {tailored: true})` and `adult(scene, kind, {tailored: true})` (c8). Checked: smile 0 / 0.5 / 1, CEO default vs tailored. **c3, c8:** switch to these and drop your local copies when you next touch those shots.
- Done by c4 and merged into main: `lib/creatures.js` body tube winding fixed (normals pointed inward). Same API; the squid is fixed too. Checked from above, below and the side. **c5:** s38 can go back to `rotation.x = 0` and show the lower jaw again. **c7, c8:** shots with Biscuit or the squid that were rendered before this fix may show the inner wall; check them when you merge main.

## 2026-12-08: c5 and c8 merged into main (approved by the user)
- c5 and c8 are in main. In c8, `lib/c8/cast_uw.js` and `lib/c8/mourn.js` now import `/scenes/lib/creatures.js` instead of `lib/stubs/creatures.js`; the stub is removed. Checked: frame 30 of s30, s37, s38, s40. The delivered shot mp4s were rendered with the stub and are unchanged.
- **c8:** merge origin/main into your branch before further work, so that the stub does not come back.
- Done by c3 and merged into main: the `'warrior'` kind in `lib/tribe.js` (spear, club, `lod` for crowds, `POSES.holdSpear`), the dress follows the thighs in `sitCross`, and the wet sheen is softer. Checked: three warriors next to Nalu, and mother, old_woman and crowdF in sitCross. **c6:** swap your `crowdM` workaround in s16–s18 for `'warrior'`. **c5:** the lap fold in `lib/c5/cavekit.js` is no longer needed.

## 2026-12-09: lead fixes to base libs (all opt-in, existing shots unchanged)
- `lib/ocean.js`: `opts.lod` (default off). Distant Gerstner waves fade with distance and the foam is broken up, so the far ocean no longer shows a grid at the horizon. **c3:** set `lod: true` in `lib/c3/night.js` and re-render s05.
- `lib/human.js`: now carries c2's `fem` option (softer female face: lashes, lip colour, blush, softer jaw) and a new `softCheeks` option (fills the hollow under the cheekbone, so the toon shadow no longer leaves a dark spot). **c3:** pass `softCheeks: true` to the guard and re-render s06, s08. **c2:** you can switch to `person(scene, kind, {fem: true})` from `lib/human.js` and drop `lib/c2/human_c2.js` when you next touch those shots.
- `lib/kirito_face.js`: `E.mouth` (0..1). Below 0.08 it draws the stock dash; above it, c8's talking mouth (white rim, dark inside, tongue hint above 0.5). **c7:** switch to `k.face({..., mouth})` and drop `lib/c7/kface.js`. **c8:** `lib/c8/kmouth.js` can go when you next touch those shots.
- Checked: hook_s12 frame 10 (control-room people) and c3_s06 frame 25 render pixel-identical with the old and new `human.js` (diff 0.0); mouth 0 / 0.4 / 1; c3_s05 with `lod: true`; `tools/smoke.sh` OK.
