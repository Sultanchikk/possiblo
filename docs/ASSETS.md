# Shared assets: registry and contracts

**Rule 1, the same API.** Every shared asset has a fixed function signature, listed below. The owner builds exactly this signature. Anyone who needs the asset before it exists makes a stub with the SAME signature in `engine3/scenes/lib/stubs/<asset>.js` (only for assets that are not ready yet; several chunks write the same stub file, so stubs are never merged into main: delete yours once the asset is ready): rough shapes are fine (capsules, boxes, the right size and colour). Shots always import through the stub path while it is a placeholder:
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
| Tribe | `lib/tribe.js` | `tribesman(scene, 'nalu'\|'toa'\|'kai'\|'pipi'\|'old_woman'\|'mother'\|'warrior'\|'crowdM'\|'crowdF'\|'crowdKid', opts)` → `{root, J, set, curl, face(E), ground, head, wet, weapon}`; warrior opts `weapon: 'spear'\|'club'\|null`, `paint`, `lod`; also `POSES` (incl. `holdSpear`, `sitCross`), `crowd(scene, n, place)` | c3 | **ready in main** |
| Cave | `lib/cave.js` | `cave(E, opts)` → `{root, lamps:[points], update(t, camera), focus(p)}`; the cave is static at the world origin; `focus(p)` lights the 7 nearest lamps | c3 | **ready in main** |
| Helix drone | `lib/drone.js` | `drone(scene)` → `{root, claws(open 0..1), lamp, update(t), reach(0..1)}`; `lamp` = Object3D at the headlights | c3 | **ready in main** |
| Megalodon Biscuit, giant squid | `lib/creatures.js` | `megalodon(scene, {len=18})` → `{root, jaw(open 0..1), swim(t), tail, eye}`, nose along +x, belly down, centre at the origin; `squid(scene, {len=2.4})` → `{root, arms(t, 'trail'\|'spread'\|'curl'), eye}`, mantle along +x. Depends on `lib/c2/body.js` | c4 | **ready in main** |
| Helix fleet | `lib/fleet.js` | `flagship(scene, opts)` → `{root, slots, deckTop, rail, netZone}` (deck dressing on the hook platform: call after `world(E)`); `speedboat(scene)` → `{root}`; `cage(scene, {pos, yaw})` → `{root, floor}`; `exosuit(scene)` → `{root, J, set, lamp}` (bevelled shell, hoses, vents since v2); guards: `person(scene, 'guard')` (human.js) for close-ups, `guard(scene)` here for wides; extras `net(scene)`, `escort(scene)` | c6 | **ready in main**. A sailing flagship for c7 waits for the user's decision |
| Adult Kirito | `lib/kirito.js` | `kirito(scene)` | lead | ready |

## Base-lib options added by the lead (2026-12-09, opt-in)
| Lib | Option | Effect |
|---|---|---|
| `lib/ocean.js` | `lod: true` | distant waves fade, foam broken up: no grid at the horizon |
| `lib/human.js` | `fem: true` | softer female face (from c2's `human_c2.js`) |
| `lib/human.js` | `softCheeks: true` | no dark shadow spot under the cheekbone |
| `lib/kirito_face.js` | `E.mouth` 0..1 | talking mouth (c8 design); below 0.08 the stock dash |
