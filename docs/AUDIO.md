# Sound

**Model:** `engine3/post/hook_audio.py`. Copy it for each chunk.

## Rules
- **The voice is on top.**
  - Narration and dialogue go on a separate VOICE stem.
  - Every line is levelled to the same speech RMS, with a high-pass at 85 Hz, a +3 dB bump at 3.2 kHz and −2 dB at 250 Hz.
  - The user complained that the narrator was buried and sounded "lowered". The cause was effects masking him and saturation on the master. Never saturate the master: use a peak limiter, then `loudnorm I=-16 TP=-1.5`.
- **Ducking:** the SFX bus goes down 14 dB while anyone speaks (30 ms attack, 350 ms release). Check with `tools/voicecheck.py` that every line is at least 12 dB above the background.
- **Hand-pick every cue.** Never pick a sample by folder automatically: folders contain wrong things, for example cymbals in `metal/`. Use `S(file, t, gain, peak=(lo, hi))`, which starts the sample at its loudest point inside that window of the file, so the hit lands on the frame.
- **Underwater:** low-pass the dry sound at about 700 Hz, plus `water/` bubbles and a deep rumble bed.
- **Three beats:** before a big hit the sound drops to a single heartbeat (`heartbeat/fs232481_RWHeart`), then the hit (an explosion or impact layered with a 35–42 Hz sine thump), then the bed returns.

## Library (`sfx_library/`)
- **Licences:** only CC0 or public domain. Sources are in `LICENSES.tsv`. `MANIFEST.md` maps every script cue to its folder.
- **Missing sounds:** layer them from what is there. For example, a squid "plop" is a water drop pitched down.
- **Getting more:** `fetch_freesound.py` (needs a Freesound token in `~/.config/possiblo/freesound.json`, which is not shipped) and `fetch_commons.py`. Filter out junk such as pronunciation recordings, speeches and real accidents.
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
  - Narration per chunk: c2 `n2`, c3 `n3`+`n4`, c4 `n5`+`n6`, c5 `n7`, c6 `n8`, c7 `n9` + `n10_ending` 0.00–11.80 s (the last four chunk-7 lines: "You always wondered…" … "None of them lasted long."), c8 `n10_ending` from 12.00 s ("Helix kept your father's laptop.").
- Files are in `film/Trench_TTS/`.
- Narration is `n1_hook.mp3`, etc. Find each line with `silencedetect` and place lines by shot (see the placements in `hook_audio.py`).
- Dialogue clips are cut by time ranges. Lip-sync envelopes come from the same ranges (`lips.js`).

## Film score (one score for the whole film)
The library has no music, so the score is synthesised. Chunk 4 wrote the reference score; its instruments, reverb and key are now shared in `engine3/post/music.py` (lead file):
```python
import music; S = music.kit(L, SR)          # same L and SR as the chunk's mix
S.strings(t0, sec, S.ch('D3 A3 F4'), 0.2); S.motif(t0, S.HOME, 0.42, g=0.2); S.taiko(t_hit, 0.6)
MUS = S.render()                             # stereo, pre-duck
```
Each chunk writes its cues in `engine3/post/cN_music.py` (`score(T, D, L, SR)`, like `c4_music.py`) and mixes `MUS` as its own stem in `cN_audio.py`: normalise like c4 (RMS 0.1), duck about 24 dB under the voice, then voicecheck.

**Rules for one sound across chunks**
- Key D minor. Chords from D minor (Dm, Bb, Gm, F, C, A). The HOME motif `D5 C5 A4 F4 - G4 A4 -` is the tribe / home theme: use it when the tribe or the cave is on screen, never as wallpaper.
- D major only at the two arrivals: the end of c4 (already done) and the end of c8.
- Sparse: no music under fast dialogue; silence 0.5–1 s before a big hit; on an impact a stinger (`taiko` + a short `choir` chord).
- Instruments by mood: tender → `piano`, `mbox`, soft `strings`; dread / depth → `drone` low fifths, dark `strings` (cut 900); action → `ostinato` 100–120 bpm with `taiko` every 4; loss → `choir` and high thin strings.
- Chunk moods: c2 tender home, then threat (low drone under the CEO); c3 dread and the fall (drone, swell, silence under water), HOME the first time in the cave; c5 curiosity, light ostinato, HOME with the tribe; c6 ascent (rising strings), Nalu's death = choir, then silence; c7 battle (ostinato + taiko), the lab = drone only; c8 aftermath, quiet piano, the final HOME in D major.
