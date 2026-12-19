# villain_body status (lead)

## Critic / fix rounds per chunk (cap: 1 critic round per chunk, CLAUDE.md)
| Chunk | Part | Scene | Check passes | Critic rounds | State |
|---|---|---|---|---|---|
| c01 | s001-s030 (0-51.1 s) | `scenes/vb_c01a.js` | 1 (lead) | 0 | QA clean, review board inspected, video rendering |
| c01 | s031-s049 (51.1-83.5 s) | `scenes/vb_c01b.js` | - | 0 | helper c1 (branch studio/vb-c01b) |

## Sound
`sound/map.yml` covers c01 s001-s030; c01 part 2 names still missing (helper adds them).

## c01b (shots c01_s031–s049, scene `engines/descent/studio/scenes/vb_c01b.js`, helper c1, 2026-12-19)
- Rounds: 1 check pass (stills sheet → one fix pass → QA clean → `--review` board). Critic rounds: 0/1.
- QA: `node studio/render.cjs vb_c01b --qa` → fail:false, 0 issues. `--review` PASS 971 frames, 19 shots.
- Draft video: `/tmp/vb_c01b.mp4` (`--draft`, silent). No reference.json was saved: the weak spots below must be fixed before a strict render.
- Weak spots (open):
  1. s036 street wide: Kirito is too small and passing cars block the frame; needs a closer camera on the near sidewalk.
  2. s031 fold insert: the hands are mostly out of frame; the fold reads, the hands do not. s032: the arm goes straight when it reaches for the stack.
  3. s038 dolly in to Vale: Kirito walks through the foreground and hides Vale at the end of the shot.
  4. s040/s045 Vale close-ups: the camera sits a little high and crops the top of the head; the grey light from the eyes barely shows.
  5. s035 TV close-up: Kirito's face is fine, but the TV itself is never shown (only its light).
  6. Kirito (3D hero rig) stands about 2.2 m to the top of his head, taller than Vale (1.93 m); in the alley this shows only in s039.
  7. Kirito is the 3D studio hero in every shot; the 2D Kirito (scenes/lance/hero417.js) is not used: it has no apron or hood layer and no arm poses for folding.
  8. Lifted puddle drops read as white balls (too big and too bright when close: s044 and s045).
  9. s047: the odometer counts the minutes as 0:00→4:00; check that it reads as "four minutes".
  10. Passing traffic and the sign are generic; the cat is small.
