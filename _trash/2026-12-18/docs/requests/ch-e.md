# Requests from ch-e (c10, c11)

## 1. `proto/web3d/scenes/kit_e.js` → core candidate
A shared kit both my chunks include (`//#include scenes/kit_e.js`). Parts that would help every chunk:
- **Function keys**: `keyed = (k, t) => typeof k === 'function' ? k(t) : keyed0(k, t)` — a character's keys can be a function of time (dispatch per shot, procedural gait). Gotcha found: feeding a `keyed()` output back in as a key crashes (`_stepL/_stepR` hold arrays of arrays) — strip them first.
- **Post-rig hook for Kirito** (`rig` wrapper → `postK`): per-foot ground height (`KGROUND(x, y)`, slopes and kerbs), foot lift fields `_lzL/_lzR`, whole-body rigid transform `KXF(t)` (carried on a shin, dive roll, plank flight).
- **`gait(t, o)`**: walk/run with planted feet in the world (duty 0.62 walk, 0.34 run), hip bob, arm swing; works for the core rig and `cast.js` people (`runKeysC`).
- **Kirito's mouths**: `zigzag` (anger rule), `grim`, `talkA/E/U` for lip-sync (core `mouth` has no zigzag; I wrap it).
- **Set registry** `registerSet(name, objs, api)` / `useSet(name, variant)`: several sets in one scene, one visible at a time (town + river + forge + school in c11).
- Heat shell (glowing metal that creeps from a contact point), toffee (curved) forearm, chest cracks, flames (any colour), steam emitters, pop text.

## 2. Core
- `setKVis`-style loops that set every part visible re-show the glove cuff `gcf` on a bare hand; after a visibility pass call `setBare` again (I do; a core `setVisible(ch, v)` that respects `bare` would avoid it).
- `cast.js` `CK.fit` calls `pose()` and so cannot be used on the lava giant (no hands); I added `fitGiant` in c10.
