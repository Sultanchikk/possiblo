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
