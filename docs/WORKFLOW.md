# How a shot is made (and checked) at the required level

1. **Shot list first.** The shot table `film/<slug>/shots/cNN.yml` already holds every shot (size, camera, set, cast, fx, sound) with durations timed to the real voice (`shot_table.py timing`). Follow it; the standard is in `docs/STYLE.md`.
2. **Build the scene** `engines/descent/studio/scenes/<name>.js` (start from `_template.js`; full example `demo_warehouse.js`). Reuse the studio modules (`cast/`, `sets/`, `fx/`, `world.js`, `camera.js`), and move anything reusable into them.
3. **Test frames.** Render the first, middle and last frame (plus the impact frame):
   ```bash
   cd engines/descent
   node studio/render.cjs <scene> --qa                  # collision/camera QA; render nothing that fails
   node studio/render.cjs <scene> --stills out/t 0 1 2  # stills at seconds
   python3 ../../tools/sheet.py out/t out/strip.jpg
   ```
4. **QA: look at the image yourself.** Read the jpg. Check:
   - **Subject:** is it big enough, in frame and readable? Is the camera inside geometry?
   - **Seams and lines:** are there unwanted ink lines? Is anything floating?
   - **Hands and feet:** do they touch what they should?
   - **Faces:** make a crop at full resolution (`tools/crop.py`).
   - **Light:** does it match the scene?
   - **Composition:** compare with the reference frames in `ref/scenes` or `ref/sheet_*.jpg` that show the same kind of shot.
5. **Fix, retest, show the user 2–4 frames,** then render the full range.
6. **Post:** impacts, chalk explanations, colour grades and freezes, done as numpy passes on copies (`sNNp` folders). Never modify the raw render folder in place.
7. **Assemble and mix:** mix with `tools/mix_chunk.py` (chunk) and `tools/mix_film.py` (film); the voice is `film/<slug>/lines/` placed by each shot's `audio`. Use the voice stem, the hand-picked cue sheet and ducking. Encode with libx264, crf 16, yuv420p, AAC 192k.
8. **Final QA:**
   - a contact sheet of the encoded mp4, one frame per shot;
   - `python3 tools/voicecheck.py`: the narrator must be at least 12 dB above the background on every line;
   - loudness −14 LUFS (`ffmpeg -af ebur128`).
9. **Report in Russian:** what was made, a link from `tools/share.sh` (or the path on the Mac), honest weak spots, and the next step.

Render cost: about 0.3–1 s per frame in the cloud (software GL; `--video` splits over `--workers`, default the CPU count); add `--gpu` on the Mac. Iterate on single frames, not on full shots.
