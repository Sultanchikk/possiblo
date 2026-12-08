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
| Kirito age 10 | `lib/kirito_kid.js` | `kiritoKid(scene, {outfit:'pj'\|'day', hands})` → `{root, J, set, curl, face, ground, vein}`; also `KID_POSES`. Depends on `lib/c2/body.js` | c2 | **ready in main** |
| CEO | `lib/ceo.js` | `ceo(scene, opts)` → `{root, head, torso, arm, face(E)}`; also `ADULT_POSES`. Depends on `lib/c2/people.js`, `human_c2.js`, `body.js` | c2 | **ready in main** |
| Parents | `lib/c2/` (c2 only) | — | c2 | planned |
| Tribe | `lib/tribe.js` | **differs from plan:** `person(scene, 'nalu'\|'toa'\|'kai'\|'pipi'\|'old_woman'\|'crowdM'…, opts)` → `{root, J, set, face(E), ground}`; also `CAST`, `POSES`, `crowd(scene, n, place)`. Import as `import { person as tribesman } from '/scenes/lib/tribe.js'` | c3 | **ready in main** |
| Cave | `lib/cave.js` | `cave(E, opts)` → `{root, lamps:[points], update(t)}`; also `SPOTS`, `POOL`, `WATER_Y` | c3 | **ready in main** |
| Helix drone | `lib/drone.js` | `drone(scene, opts)` → `{root, claws(open 0..1), lamp, update(t)}` | c3 | **ready in main** |
| Megalodon Biscuit, giant squid | `lib/creatures.js` | `megalodon(scene)` → `{root, jaw(open 0..1), swim(t), tail}`; `squid(scene)` → `{root, arms(t, pose)}` | c4 | planned |
| Helix fleet | `lib/fleet.js` | **differs from plan:** `M = mats()` first; `exosuit(scene, M)` → `{root, J, set, lamp}`; `guard(scene, M)` → `{root, set, rifle}`; `cage(M, opts)`; `speedboat(scene, M)`; `net(scene)`; `ship(M, opts)`; `deckDressing(W, M)`. No `flagship()` yet: the deck is the hook platform (see `docs/requests/c7.md` #2, waiting for the user) | c6 | **ready in main** (flagship pending) |
| Adult Kirito | `lib/kirito.js` | `kirito(scene)` | lead | ready |
