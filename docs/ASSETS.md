# Shared assets: registry and contracts

**Rule 1, the same API.** Every shared asset has a fixed function signature, listed below. The owner builds exactly this signature. Anyone who needs the asset before it exists makes a stub with the SAME signature in `engine3/scenes/lib/stubs/<asset>.js`: rough shapes are fine (capsules, boxes, the right size and colour). Shots always import through the stub path while it is a placeholder:
```js
import { kiritoKid } from '/scenes/lib/stubs/kirito_kid.js';   // PLACEHOLDER: switch to /scenes/lib/kirito_kid.js
```

**Rule 2, the swap.** When an asset's status below becomes **ready in main**:
1. `git pull origin main`;
2. `grep -rn "PLACEHOLDER" engine3/scenes` and change those imports to the real path;
3. render 1–2 test frames per affected shot and check them (size, ground contact, hands);
4. re-render the affected shots and replace them in `deliver/cN/shots/`;
5. note it in `deliver/cN/STATUS.md`.

The owner sets the status to **ready** in this table only when the asset is done and checked. The lead merges it to main and confirms.

| Asset | File | Signature (returns) | Owner | Status |
|---|---|---|---|---|
| Kirito age 10 | `lib/kirito_kid.js` | `kiritoKid(scene)` → same object as `kirito()`: `{root, J, set, curl, face, ground, vein}`; height about 1.4 m, level brows | c2 | planned |
| CEO | `lib/ceo.js` | `ceo(scene)` → same object as `person()`: `{root, head, torso, arm, face(E)}`; age 74, silver suit | c2 | planned |
| Parents | `lib/c2/` (c2 only) | — | c2 | planned |
| Tribe | `lib/tribe.js` | `tribesman(scene, 'nalu'\|'toa'\|'kai'\|'pipi'\|'old_woman')` → `{root, J, set, face(E), ground}` (also `curl`, `head`, `wet`; extra kinds 'mother', 'crowdM', 'crowdF', 'crowdKid'; `POSES` exported) | c3 | ready (branch c3) |
| Cave | `lib/cave.js` | `cave(E, opts)` → `{root, lamps:[points], update(t)}` (`update(t, camera)` turns the flames; `focus(p)` picks the 7 nearest lamps as lights; the cave is static at the world origin) | c3 | ready (branch c3) |
| Helix drone | `lib/drone.js` | `drone(scene)` → `{root, claws(open 0..1), lamp, update(t)}` (`lamp` = Object3D at the headlights; also `reach(0..1)`) | c3 | ready (branch c3) |
| Megalodon Biscuit, giant squid | `lib/creatures.js` | `megalodon(scene)` → `{root, jaw(open 0..1), swim(t), tail}`; `squid(scene)` → `{root, arms(t, pose)}` | c4 | planned |
| Helix fleet | `lib/fleet.js` | `flagship(scene)`, `speedboat(scene)`, `cage(scene)` → `{root, ...}`; `exosuit(scene)` → `{root, J, set}`; guards via `person(scene, 'guard')` | c6 | planned |
| Adult Kirito | `lib/kirito.js` | `kirito(scene)` | lead | ready |
