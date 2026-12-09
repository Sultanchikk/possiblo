# How a shot is made (and checked) at the required level

1. **Shot list first.** The shot table `film/<slug>/shots/cNN.yml` already holds every shot (size, camera, set, cast, fx, sound) with durations timed to the real voice (`shot_table.py timing`). Follow it; the standard is in `docs/STYLE.md`.
2. **Build the scene** `engine3/scenes/<chunk>_sNN.js`. Reuse the `lib/` modules, and move anything reusable into `lib/`.
3. **Test frames.** Render the first, middle and last frame (plus the impact frame):
   ```bash
   for f in 0 15 29; do node run.mjs <scene> out/t --frames $f:$f; done
   python3 tools/sheet.py out/t out/strip.jpg
   ```
4. **QA: look at the image yourself.** Read the jpg. Check:
   - **Subject:** is it big enough, in frame and readable? Is the camera inside geometry?
   - **Seams and lines:** are there unwanted ink lines? Is anything floating?
   - **Hands and feet:** do they touch what they should?
   - **Faces:** make a crop at full resolution (`tools/crop.py`).
   - **Light:** does it match the scene?
   - **Composition:** compare with the reference frames in `ref/scenes` or `ref/sheet_*.jpg` that show the same kind of shot.
5. **Fix, retest, show the user 2–4 frames,** then render the full range.
6. **Post:** impacts (`post/impact.py`), chalk explanations (`post/chalk.py`), colour grades and freezes, done as numpy passes on copies (`sNNp` folders). Never modify the raw render folder in place.
7. **Assemble and mix:** start from `post/style_bike_mix.py`; the voice is `film/<slug>/lines/` placed by each shot's `audio`. Use the voice stem, the hand-picked cue sheet and ducking. Encode with libx264, crf 16, yuv420p, AAC 192k.
8. **Final QA:**
   - a contact sheet of the encoded mp4, one frame per shot;
   - `python3 tools/voicecheck.py`: the narrator must be at least 12 dB above the background on every line;
   - loudness −14 LUFS (`ffmpeg -af ebur128`).
9. **Report in Russian:** what was made, a link from `tools/share.sh` (or the path on the Mac), honest weak spots, and the next step.

Render cost: about 2.7 s per frame on CPU (cloud: run several `--frames` ranges in parallel), 0.33 s with `--gpu` on the Mac. Iterate on single frames, not on full shots.
