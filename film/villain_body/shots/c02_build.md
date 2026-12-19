# c02 build list ("The face")

Compared with the studio on 2026-12-19. Names match `c02.yml`. One module per task.

## Sets (built, `engines/descent/studio/sets/`, test scene `scenes/vb_c02_sets.js`, QA clean)
| Set | Shots | Module | Notes |
|---|---|---|---|
| `kirito_bedroom` | s001–s004 | `bedroom.js` | cup is a separate object (`cup`), lamp/neighbour window/phone via `set()`, curtain cloth, clock |
| `vale_penthouse`, `vale_penthouse_bath` | s005–s016 | `penthouse.js` | silk sheet grid (`set({float})`), coat on the chair (`coat`, pocket anchor), real mirror (Reflector) in the bathroom, door frame 1.95 m, city 190 m below at dawn |
| `downtown_street` | s017–s027 | `downtown.js` | coffee cart + steam, giant screen (`set({screen})`, banner text), traffic both ways, parked bus with seats, pedestrians (LOD), pigeons, flags, traffic lights, the tower at the avenue end |
| `hero_tower_ext` | s028–s033 | `herotower.js` | ivory spire, silver crest, laurel banners (cloth), 12 steps (`floorAt(x,z)` for climbing), fountain, statue with a cloth cape, tourists (LOD), drones, pigeons (`set({scatter})`) |

## Characters
- `kirito` (own body, costume `home`: the skyline outfit) — the 3D hero (user: 3D in every shot), scaled to 1.75 m as in `vb_c01b.js`.
- `vale` (Kirito inside): `createVale()`; costumes `sleep_shirt` (NEW: shirt and trousers without the coat) and `coat`.
- `vale_reflection`: the mirror renders him (Reflector); no second character needed.
- `coffee_seller` (60s, round, apron, cap): NEW preset for `cast/extras.js` (closest now: preset 7 'cook').
- `crowd_street`, `crowd_tourists`: `cast/extras.js` near, `crowdLOD` far.
- `tower_guard` (ivory riot armour, silver visor lines, green shoulder stripe, baton): NEW.
- `flicker` (s033 landing only): NEW (bible §2.6).

## FX (NEW unless noted)
`odometer` (exists in vb_c01b as a scene overlay: move to fx/ once), `match_cut`, `mirror_reflection` (set), `memory_flash`, `chalk_arrows`, `paper_unfold`, `head_turn_dominoes` (staging), `phone_labels` ("VILLAIN" pop with speed-line burst), `live_overlay`, `whip_pan`/`zoom_blur` (post), `screen_glitch`, `water_splash` (cup), `smear`, `speed_lines`, `flight_trail:lime`, `shock_ring`, `crater_cracks`, `debris`, `dust_ring` (dustBurst exists), `impact_frame` (post flash exists), `cam_shake` (rig exists), `lift` (cup, sheets), `steam` (smokeColumn exists), `bokeh`.

## Verbs (all NEW)
Kirito: reach_shelf, freeze_stare, hold_cup, hand_tremble, put_cup_down, rub_eyes, lie_down, lamp_off. Vale: eyes_open, sit_up, sit_on_bed, look_around, touch_jaw, lean_to_mirror, stare, stand_tall, duck_doorframe, look_at_hands, flex_fingers, small_smile, hand_in_pocket, pull_note, read_note, laugh, shake_head, toss_note, put_on_coat, walk_to_cart, stop_at_cart, smile_polite, flinch, raise_hands_slightly, look_up, stare_up, talk, hands_open, look_down_street, decide, walk_purposeful, climb_stairs, hands_raised, worried, flinch_back. Extras: walk, turn_head, stop_stare, film_phone (exists), back_away, part_way, photo, scream (exists), scatter, drop_map, pour_coffee, look_up, drop_cup. Guard: raise_baton, advance. Flicker: land_from_streak.

## Channel signatures in c02
Odometers: 60 floors (s006), 20 phones (s020), 19 attacks (s023). Phone label "VILLAIN" (bible 3.8). Live overlay on the phones. No FACT line, so no sticker fact. The CARD (the note) is the handwriting on the note in s013.

## Weak spots of the sets (honest)
- In the bedroom, a large dark shadow wedge falls on the upper left wall from the lamp; it needs a check in the real shots.
- In the bathroom, the vanity light strip still blooms near the sink.
- The penthouse rug has a red patch.
- The tower podium is plain where it meets the shaft.
- The downtown light is flat and the ink lines are thin on the far buildings.
