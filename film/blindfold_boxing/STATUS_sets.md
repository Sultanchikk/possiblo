# STATUS: sets (branch `bx-sets`)

Built in chapter order (`shot_table.py lint`, type `set`). Each set: `engine3/scenes/lib/`, a test scene, an entry in `engine3/library.yml`.
All sets follow `docs/STYLE.md`: crisp look (`set_kit.crispLook`), cards never seen edge-on (camera look-down ≤ 45° with standing cards; steeper shots swap to `topView()` drawings from `topview2d.js`), no orbits around cards.

| Chapter | Set | File / API | Test scene | State |
|---|---|---|---|---|
| c01 | `arena_ring` | `set_arena.js` → `arenaRing(E, o)` | `study_arena_ring` | done |
| c01 | `arena_corner` | `set_arena.js` → `arenaCorner(E, o)` | `study_arena_corner` | done |
| c01 | `arena_wide` | `set_arena.js` → `arenaWide(E, o)` | `study_arena_wide` | done |
| c01 | `doctor_office` | `set_doctor_office.js` → `doctorOffice(E, o)` | `study_doctor_office` | done |
| c02 | `gym_nana` | | | next |

**Chapters whose sets are all ready:** c01 (arena_ring, arena_corner, arena_wide, doctor_office).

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
const P = A.person({ opts, pos: [x, z] });    // soft window light; the rim side follows the camera automatically in A.update
A.saturate({ '*': 0, plant: 1 });             // c10_s014: grey room, colours return per part (plant, extinguisher, chart, calendar, chair, door, desk, corridor, floor, …)
A.calendar(15);                               // circle another day in red (c10_s002)
A.anchors: chair, chartWall, chartLine5 (P E C F D, the red 20/40 line), doorway, window, plant, extinguisher, calendar, desk, stool
```
The exam chair has a front and a back drawing; `update` shows the right one for the camera (camera z < chair z = front).
