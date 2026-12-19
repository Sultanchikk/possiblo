# villain_body status (lead)

## Critic / fix rounds per chunk (cap: 1 critic round per chunk, CLAUDE.md)
| Chunk | Part | Scene | Check passes | Critic rounds | State |
|---|---|---|---|---|---|
| c01 | s001-s030 (0-51.1 s) | `scenes/vb_c01a.js` | 1 (lead) | 0 | QA clean, review board inspected, video rendering |
| c01 | s031-s049 (51.1-83.5 s) | `scenes/vb_c01b.js` | 2 (c1: pass 1 + the lead's fix pass) | 0 | QA clean, review board inspected, reference saved, strict video /tmp/vb_c01b.mp4 (helper c1, branch studio/vb-c01b) |

## Sound
`sound/map.yml` covers c01 s001-s030; c01 part 2 names added by c1 (21 sounds, all from sfx_library + synth; no Freesound fetch needed); cues in `c01_cues.yml`; music in c01.yml: piano_low (laundromat), tension_low (alley), dread_drone_rising (s049).

## c01b (shots c01_s031–s049, scene `engines/descent/studio/scenes/vb_c01b.js`, helper c1, 2026-12-19)
- Rounds: pass 1 (stills sheet → fixes → QA → board), pass 2 = the lead's fix list (all at once → QA → board → small follow-ups from the same board → QA → board). Critic rounds: 0/1.
- QA: fail:false, 0 issues. `--review` PASS 971 frames, 19 shots. Reference: `studio/director/references/vb_c01b.json`. Video: strict render, `/tmp/vb_c01b.mp4`, silent.
- Pass 2 fixed: s036 camera inside the alley mouth (37 mm, Kirito > 1/3 of the frame height, traffic behind him); s031 both hands fold the cape at 0.8 m; s032 arm reach kept bent (cape and stack moved closer); s038 Kirito hidden, so he never crosses Vale; s040/s045 headroom; grey cel wisps from both eyes + a grey face rim (s038–s042); s035 starts over his shoulder on the TV (gala, then a hero tower ad), then arcs to his face; Kirito scaled to 1.75 m (rig uniform, poses in scaled space, feet planted); lifted drops 1.6–3.2 cm, stretched, cool tint, fewer in s044/s045.
- Still weak:
  1. In s032 the reaching arm is close to straight for a few frames at the end of the slide.
  2. The press steam puffs in front of the TV in s035 read as cotton balls.
  3. The cape is white and blooms a little in s031.
  4. (Resolved: the user decided Kirito is the 3D hero in every shot.)
  5. The traffic and the cat are generic.
