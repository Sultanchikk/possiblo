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
