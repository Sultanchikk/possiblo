# STATUS: sets (branch `bx-sets`)

Built in chapter order (`shot_table.py lint`, type `set`). Each set: `engine3/scenes/lib/`, a test scene, an entry in `engine3/library.yml`.
All sets follow `docs/STYLE.md`: crisp look (`set_kit.crispLook`), cards never seen edge-on (camera look-down ≤ 45° with standing cards; steeper shots swap to `topView()` drawings from `topview2d.js`), no orbits around cards.
**Look:** every set applies its own look when built (`set_kit.crispLook` with per-set overrides: arena = dark, hard top light; doctor_office = sun through the blinds; gym_nana = warm, set by `setTime`). Do not call `applyLook` after building a set unless the shot needs a change; then pass overrides to `crispLook(E, {...})`. Every set exposes `person()`, `lightAt(x, z)` (for `shotkit.actor`), `update(t)`, `anchors`; floor y: arena −1 outside the ring (canvas 0), others 0.
**No clipping:** a character never cuts through a wall or prop. Props a character touches (chair, stool) turn to the camera with him and keep depth order (`set_kit.layer(camera, [x, z], [[card, d], ...])`; e.g. `A.seat(P)` in doctor_office). Test scenes call `set_kit.clipCheck(E.scene, [{P, name}])` every frame; it prints `[clip]` warnings into the render log. Chunk scenes should do the same.

| Chapter | Set | File / API | Test scene | State |
|---|---|---|---|---|
| c01 | `arena_ring` | `set_arena.js` → `arenaRing(E, o)` | `study_arena_ring` | done |
| c01 | `arena_corner` | `set_arena.js` → `arenaCorner(E, o)` | `study_arena_corner` | done |
| c01 | `arena_wide` | `set_arena.js` → `arenaWide(E, o)` | `study_arena_wide` | done |
| c01 | `doctor_office` | `set_doctor_office.js` → `doctorOffice(E, o)` | `study_doctor_office` | done |
| c02 | `gym_nana` | `set_gym_nana.js` → `gymNana(E, o)` | `study_gym_nana` | done |
| c02 | `gym_exterior` | `set_gym_exterior.js` → `gymExterior(E, o)` | `study_gym_exterior` | done |
| c02 | `school_field` | | | next |

**Chapters whose sets are all ready:** c01 (arena_ring, arena_corner, arena_wide, doctor_office). c02: gym_nana and gym_exterior done, school_field next.

## How to use a set in a chunk scene (arena example)
```js
import { arenaRing } from '/scenes/lib/set_arena.js'; import { topView } from '/scenes/lib/set_kit.js';
const A = arenaRing(E, { flashRate: 3, coins: 2, stool: false });   // o: focus, crowd, coins (0..3), stool, flashRate
const kir = A.person({ opts: {...rig opts}, pos: [x, z] });            // light picked from the position (A.lightAt): ring = hard top light + rim
// update(f): place the camera, camera.updateMatrixWorld(), then kir.face(camera) if needed, then A.update(t)
A.setCrowd({ stand: 0..1, bounce: 0..1, phones: 0..1, flashRate });   // 8,000 people stand up, cheer, phones, flashes
A.screen((g, W, H) => {...});                                          // repaint the centre-hung screen (Dex's stat card c11_s006)
A.anchors: centre, kiritoCorner, dexCorner, stool, nana (on step 2), coinStep, coins[], bell, rosin, screen, truss, floor
```
World: ring centre at the origin, canvas top y = 0, arena floor y = −1; Kirito's corner (−x, +z), Dex's (+x, −z). Stick figures ~1.5 m (sM 0.235).

## Notes for other branches
- Overhead / rafters shots (c11_s014, c11_s015, c01_s020 if steeper than 45°) need `topView()` figures: lie/guard poses exist in `topview2d.js` (bx-moves).
- The arena crowd in the stands is set dressing (seated silhouettes, phones, flashes, stand-up). Close shots of individual fans (c01_s021 "frozen screaming mouths") are the `crowd` character (bx-cast).
- Coins: three flat coins on Kirito's top step (`o.coins`); a spinning or falling coin is the chunk's prop (`drawCoin` is exported).

## doctor_office
```js
import { doctorOffice } from '/scenes/lib/set_doctor_office.js';
const A = doctorOffice(E);                    // room x ±2.1, z −2.5 (chart wall) … +2.5 (door wall), floor y 0, window on −x
const P = A.person({ opts, pos: [x, z] });    // key = sun through the blinds (stripes on floor and walls, beams in the dust); the rim side follows the camera automatically in A.update
A.seat(P);                                    // P sits in the exam chair; chair and P turn to the camera together, never cross
A.saturate({ '*': 0, plant: 1 });             // c10_s014: grey room, colours return per part (plant, extinguisher, chart, calendar, chair, door, desk, corridor, floor, …)
A.calendar(15);                               // circle another day in red (c10_s002)
A.anchors: chair, chartWall, chartLine5 (P E C F D, the red 20/40 line), doorway, window, plant, extinguisher, calendar, desk, stool, stand (ophthalmic stand at x −0.85, z 0.6: keep characters clear of it)
```
The exam chair has a front and a back drawing; `update` shows the right one for the camera (camera z < chair z = front).

## gym_nana
```js
import { gymNana } from '/scenes/lib/set_gym_nana.js';
const A = gymNana(E, { time: 'evening', coin: true });   // room x ±4.5, z −3.2 (street windows) … +3.2 (posters, photo, calendar), floor y 0; door on −x; ring on the right (centre 2.15, −0.45, platform 0.45)
A.setTime('evening' | 'dusk' | 'night' | 'day', { street: 'orange', rain: true });   // night = one bulb over the ring + street light; day = cool window beams, dust
const P = A.person({ opts, pos: [x, z] });          // light from A.lightAt(x, z) for the current time; re-lit on setTime
A.bag.set(swingX, swingZ);  A.radio({ needle, glow, knob });  A.photo({ dust: 0..1, wipe: 0..1 });  A.calendar(n crossed days);  A.door(0..1);  A.coin(true)
A.anchors: centre, coin, ring, apron, bag, bagHook, stool (Nana's), bench, radio, window, photo, calendar, notice, door, doorCrack, posters
```
Looking down more than 50°, the bag, bulbs, stool and broom switch to drawings from above by themselves. The photo of young Nana is small and grainy on purpose (no readable face).

## gym_exterior
```js
import { gymExterior } from '/scenes/lib/set_gym_exterior.js';
const A = gymExterior(E, { time: 'evening', car: true, sign: 1 });   // facade z = 0 facing +z; pavement z 0 … 3.2 (kerb), road to 11, far shops at 13; floors y 0 / 3.3 / 6.6
A.setTime('evening' | 'morning' | 'night');   A.sign({ lit: 0..1 }) (flicker by calling it per frame);   A.car(false) (the empty kerb, c13_s003);   A.steam(0..1)
const P = A.person({ opts, pos: [x, z] });                      // on the pavement: cool sky rim + warm laundromat rim near the window
const K = A.person({ opts, pos: [x, z], floorY: A.anchors.gymFloorY });   // inside the gym, seen through its windows (no floor shadow)
A.anchors: pavement, laundryWindow, dryers, gymDoor, plaque, sign, gymWindowL, gymWindowR, sweep, kerb, car, landlord, vent, lamp, gymFloorY
```
Matches gym_nana: seen from the street, the gym's door and stairs are on the right, the ring is behind the left window, and the radio sits on the right window's sill.

## Detail pass to the new bar (corner sample / hero_one_inch)
Reworked with painted materials (mat2d) and motivated light, each checked in at least 3 rounds; before/after sheets on the private review page:
- doctor_office: done (4 rounds)
- gym_nana: done (4 rounds). Weak spots: the bag is smooth from far away; the far brick wall is still even.
- gym_exterior: done (4 rounds). Weak spot: the car is still a box from cards (now with painted panels).
- arena: belongs to the lead (set_arena.js), not touched here.
- school_field and later sets: built straight at the new bar.
