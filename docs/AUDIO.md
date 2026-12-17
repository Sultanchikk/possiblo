# Sound

**Model:** `engine3/post/hook_audio.py`. Copy it for each chunk.

## Rules
- **The voice is on top.**
  - Narration and dialogue go on a separate VOICE stem.
  - Every line is levelled to the same speech RMS, with a high-pass at 85 Hz, a +3 dB bump at 3.2 kHz and −2 dB at 250 Hz.
  - The user complained that the narrator was buried and sounded "lowered". The cause was effects masking him and saturation on the master. Never saturate the master: use a peak limiter, then `loudnorm I=-16 TP=-1.5`.
- **Ducking:** the SFX bus goes down 14 dB while anyone speaks (30 ms attack, 350 ms release). Check with `tools/voicecheck.py` that every line is at least 12 dB above the background.
  - `voicecheck.py` measures only where the voice sounds (lead, 2026-12-11): a hit in a short pause between words or lines is an editing device, not masking.
- **Hand-pick every cue.** Never pick a sample by folder automatically: folders contain wrong things, for example cymbals in `metal/`. Use `S(file, t, gain, peak=(lo, hi))`, which starts the sample at its loudest point inside that window of the file, so the hit lands on the frame.
- **Underwater:** low-pass the dry sound at about 700 Hz, plus `water/` bubbles and a deep rumble bed.
- **Three beats:** before a big hit the sound drops to a single heartbeat (`heartbeat/fs232481_RWHeart`), then the hit (an explosion or impact layered with a 35–42 Hz sine thump), then the bed returns.

## Library (`sfx_library/`)
- **Licences:** only CC0 or public domain. Sources are in `LICENSES.tsv`. `MANIFEST.md` maps every script cue to its folder.
- **Missing sounds:** layer them from what is there. For example, a squid "plop" is a water drop pitched down.
- **Getting more:** `fetch_freesound.py` (needs a Freesound token: env var `FREESOUND_TOKEN` in the cloud, `~/.config/possiblo/freesound.json` on the Mac; never in the repo). Only CC0 is downloaded; every file is logged in `LICENSES.tsv`. Commit new sounds with it, or the next session will not have them and `fetch_commons.py`. Filter out junk such as pronunciation recordings, speeches and real accidents.
- **Hook picks (good defaults):**

  | Sound | File |
  |---|---|
  | Rain | `rain/fs768870_heavy_rain_outside` |
  | Wind | `wind/fs518090_Strong_Wind_03` |
  | Foghorn | `ship/fs507471` |
  | Waves | `water/fs789510` |
  | Hull creak | `ship/fs452104`, `ship/fs452106` |
  | Deep bed | `water/fs875512` |
  | Sonar | `sonar/fs653896` |
  | Thunder | `thunder/fs840628` |
  | Alarm | `alarm/fs584287` |
  | Whoosh | `whoosh/fs812685`, `whoosh/fs812666` |
  | Explosion with debris | `debris/fs132929` |
  | Helicopter | `helicopter/fs546806` |
  | Metal rip | `metal/fs669692` |
  | Metal hit | `metal/fs726486` |
  | Fire | `fire/fs483323` |
  | Hit stinger | `impact/fs755054` |

## Voices
- **Character lines are already cut:** `film/lines/<who>_NN.mp3`, one clip per script line, 77 lines in all. `film/lines/INDEX.md` lists the chunk, script line, clip, text and duration for each. **Use these clips; do not re-cut the source files.**
  - Kirito age 10 is `kirito_kid_*` (script Kirito lines 1–15, chunks 2–4); the adult is `kirito_*`.
  - Narration per chunk: c2 `n2`, c3 `n3`+`n4`, c4 `n5`+`n6`, c5 `n7`, c6 `n8`, c7 `n9`, c8 `n10_ending`.
- Files are in `film/Trench_TTS/`.
- Narration is `n1_hook.mp3`, etc. Find each line with `silencedetect` and place lines by shot (see the placements in `hook_audio.py`).
- Dialogue clips are cut by time ranges. Lip-sync envelopes come from the same ranges (`lips.js`).

## Master level (updated)
- Master at **LUFS -14** (`loudnorm I=-14:TP=-1.5`): the reference channel measures -14.1 LUFS with LRA 2.4.
- **No silent holes:** a music or ambience bed runs under everything. Every narrator line must still be at least 12 dB above the background (`tools/voicecheck.py`).
- **Background music barely audible (user 2026-12-17: "уменьши фоновую музыку, чтобы еле слышно"):** the score sits about 16 dB under its old level (monk_crush mixes: `music * .15` in the final sum); SFX and ambience stay as they are.
- **Full film v1 notes (user 2026-12-17):** all sound effects quieter again and voices (narrator + lines) louder: final sum `voice * 1.25 + sfx * .2 + bed * .35 + music * .15` (sfx 12 dB under the first mixes).
- **Sound effects quieter (user 2026-12-17: "звуки уменьши громкость"):** SFX sit 6 dB under their old level (monk_crush mixes: `sfx * .4` in the final sum).
