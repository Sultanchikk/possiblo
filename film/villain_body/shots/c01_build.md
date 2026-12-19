# c01 build list ("One finger")

What the studio needs before c01 can be animated, compared with what `engines/descent/studio/` has today (2026-12-19). Names match `c01.yml` and `BIBLE.md` §3. One module per task, per the studio rules.

## Sets
| Set | Shots | State |
|---|---|---|
| `plaza_night` | s001–s030 (32 shots) | **built** (`sets/plaza.js`, test scene `vb_plaza_test`). Torn-screen object `screen` (group with steel frame, LED face canvas, `setFace()`, `crack(k, point)`), 3 liftable `cars`, second street screen for s024, café TV + news-van monitors for s025. Crowd is placeholder figures (moving); near rows still need the real 3D extras (§2.11) |
| `laundromat_pell` | s031–s035 | NEW: rows of washers/dryers with turning drums, folding counter, cape rack on wheels with TOWER ORDER tags, corner TV, press with steam, tube lights (one flickering), ceiling fan, rainy window with the hero tower far away |
| `alley_bakery` | s037–s046, s048–s049 | NEW: brick walls, dumpster with a lid (liftable, s044), puddles (liftable drops), grate with steam, fire escape, pipes with a drip, bakery back door + flickering sign, bin bags, a cat on a bin, tyre marks (s048) |
| `street_night` | s036, s047 | NEW (can share the alley module as its street mouth): wet avenue, sodium lamps, passing cars with headlights, traffic light |

## Characters (each a full 3D build, bible §2)
- `vale`: costume `coat_torn` (cold open) and `coat` (alley, whole, wet). Hero detail: the hand and the long index finger (s015 insert at 0.4 m).
- `alden`: costume `ceremonial` with the ivory half cape (user, 2026-12-19; bible §2.3). Float pose (feet together, coat hanging still), wall-landing pose (s007, body at 90°).
- `kirito`: own body, costumes `apron` (laundromat) and `walk_home` (earbuds). 2D Kirito: `studio/scenes/lance/hero417.js` + `hero.mjs` + `rig.mjs` (user, 2026-12-19). `walk_home` = black hooded top, hood up (user: follow the script).
- `crowd_plaza`: ≥ 12 distinct 3D extras for the near rows; far rows as the set's placeholder figures.

## Props
News drones with red recording lights (s002, s022), phone with call timer (s043, s047), note scrap + pen (s046), glass bottles (s042), the tower cape with silver trim (s031), fan signs (s021), earbuds with cables.

## FX (existing in `fx/toonfx.js`: `smokePuffs`, `smokeColumn`, `fire`, `dustBurst`, `motes`, `sparks`, `lightShaft`)
Existing, reuse: `fire`, `embers` (via `fire`), `dust_puff`/`dust_ring` (`dustBurst`), `sparks`, `steam` (`smokeColumn` light colours), `motes`.

NEW, in order of how often c01 uses them:
1. `rain` (36 shots): layered streaks at three depths, splashes on surfaces, drips; `rain_bending` around a moving object, `rain_hanging` / `hanging_drops` (7) incl. the ring around the finger.
2. `bokeh` (10): night city lights for close-ups (could be post-side: a bokeh card layer).
3. `odometer` (6), `live_overlay` (3), `scope_pov`, `chalk_arrows`, `chalk_timer`: screen-space overlays (channel devices, bible §3.6/3.8).
4. `ice` + `frost_mist` (5), `lightning` (2), `wind_streaks` (2), `stone_lift`: Alden's powers.
5. `shell_ripple` (5) + `concentric_hit_rings`, `shell_flicker`: gravity shell (refraction bubble).
6. `screen_cracks` (5): cracks drawn into the LED face canvas from a point (the set's `screen.crack()` does a first version; the hero shot needs the white-glint look).
7. `hit_spark`, `hit_stop`, `impact_frame` (post `flash` exists), `sketch_frame` (post `flash:2` exists), `shock_ring`, `cam_shake` (rig `impacts` exists).
8. `skid_trench` (2), `crack_under_feet` (2), `debris` (5, low-poly with ink edges), `glass_dust`, `cables_whip`.
9. `speed_lines`, `swoosh`, `smear`, `speed_insert`, `flight_trail`, `radial_burst`, `whip_pan`, `zoom_blur` (post exists), `slowmo` (time remap in the scene).
10. `water_splash`, `water_sheet_hang` (fountain), `water_rise` (puddles lifting), `lift` + `dust_falling_off` (cars, bottle, dumpster lid).
11. `freeze_frame` (scene time hold + slight particle drift), `rewind` + `scan_lines` (VHS), `match_cut`.
12. `grey_soul_smoke` (3), `sweat_drop` (3), `sparkle_glint` (3), `eye_reflection`, `headlight_sweep`, `tail_lights`, `screen_glitch`, `camera_flashes`, `lens_warp_soft`.

## Verbs (new to the studio; all c01)
Fight: `brace_block`, `skid_back`, `skid_stop`, `rise_from_crouch`, `flick_two_fingers`, `gravity_lift`, `lower_hand`, `stand_braced`, `thrown_back`, `plank_flight`, `land_roll`, `look_up`, `glance_back`, `set_jaw`, `raise_one_finger`, `one_finger_catch`, `tremble`, `knees_tremble`, `knees_buckle_small`, `arm_shake`, `breathe_hard`, `eyes_dart`, `look_at_own_hand`.
Alden: `float`, `hover_idle`, `cast_ice_fist`, `cast_lightning`, `dive`, `fire_punch_windup`, `fire_punch`, `elements_curl_hands`, `elements_flare`, `land_on_wall`, `tear_screen`, `lift_overhead`, `throw_overhead`, `smile_for_cameras`, `talk_soft`.
Crowd: `cheer`, `point`, `film_phone`, `duck`, `cover_mouth`, `scream`, `cover_head`, `shield_child`, `shout`, `wave_alden_sign`, `child_on_shoulders`, `freeze_duck`, `freeze_scream`.
Kirito: `fold_cape`, `stack_cape`, `hang_cape_on_rack`, `push_rack`, `watch_tv`, `small_smile`, `walk_hands_in_pockets`, `turn_into_alley`, `walk`, `step_over_puddle`, `stop`, `pull_earbud`, `hesitate`, `crouch`, `phone_out`, `talk`, `flinch`, `held_by_wrist`, `run`, `phone_up`, `wave_arms`, `check_phone`, `walk_back`, `stand_still`, `look_around`.
Vale (alley): `sit_slumped`, `breathe_weak`, `head_loll`, `eyes_open`, `grab_wrist` (declared contact), `whisper`, `write_note`.
Edit: `rewind_motion` (scene-level time reversal).

## Channel signatures in c01 (`docs/SIGNATURES.md`)
Cold-open freeze s013 (no title), VHS rewind + card s030, odometer ×6 (50,000 / +38 / 20 t / 3:00 / 312 / 4 min), action editing set s001–s013 (speed insert s005, reaction close s012, 2-frame throw s009, impact frame s001, sketch frame s005b, hold s013–s015, plank flight s006, static camera), live-broadcast overlay s002/s022/s023. No `FACT:` line in c01, so no sticker fact.
