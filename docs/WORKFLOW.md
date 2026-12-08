# How a shot is made (and checked) at the required level

1. **Shot list first.** For the chunk, write every shot to the shot standard in `docs/STYLE.md` (size, angle, lens, action, camera move, sound, duration). Times follow the voice track: measure the TTS line timings with ffmpeg `silencedetect`.
2. **Build the scene** `engine3/scenes/<chunk>_sNN.js`. Reuse the `lib/` modules, and move anything reusable into `lib/`.
3. **Test frames.** Render the first, middle and last frame (plus the impact frame):
   ```bash
   for f in 0 15 29; do node run.mjs hook_s21 out/t21 --frames $f:$f; done
   python3 tools/sheet.py out/t21 out/strip.jpg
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
7. **Assemble and mix:** copy `post/hook_full.py` and `post/hook_audio.py` for the chunk. Use the voice stem, the hand-picked cue sheet and ducking. Encode with libx264, crf 16, yuv420p, AAC 192k.
8. **Final QA:**
   - a contact sheet of the encoded mp4, one frame per shot;
   - `python3 tools/voicecheck.py`: the narrator must be at least 12 dB above the background on every line;
   - loudness about −16 LUFS (`ffmpeg -af ebur128`).
9. **Report in Russian:** what was made, the path to the mp4, honest weak spots, and the next step.

Render cost: about 0.6 s per frame at 1080p on CPU; a 2 s shot is about 40 s. Iterate on single frames, not on full shots.
