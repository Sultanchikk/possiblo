# Progress (update this file at the end of every session)

## Done: Chunk 1, the hook (`film/renders/hook_full.mp4`, 59 s)
- **Shots:** s01–s31 in `engine3/scenes/hook_sNN.js`. There is no s20 (the burst is inside s19). s10b is the vein insert; s31 is the sunrise after the "TEN YEARS EARLIER" card.
- **Rebuild:**
  ```bash
  for s in ...; do node run.mjs hook_sNN out/sNN --frames 0:<n-1>; done
  python3 post/hook_full.py
  ```
  - Frame counts per shot are listed in `post/hook_full.py` (the EDIT list) and in each scene's `frames`.
  - Shots 05, 06 and 08 have overlays: `post/s05_overlay.py`, `s06_overlay.py`, the `s08p` folder.
- **Known weak spots:**
  - s18: the underwater silhouette is still small;
  - s23: the fist grip is approximate;
  - the commander has a small hair fold at the temple;
  - the pilot gasp is synthetic;
  - s26 and s27 may show a different wreck yaw than s28–s30 (continuity).

## Next
- **Chunk 2, the parents (1:00–2:45):**
  - write the shot list to the standard;
  - build the house set (kitchen, hallway, study), the parents and the CEO with `human.js`, and Kirito at age 10 (smaller `D`, level brows);
  - night rain outside.
- **2D full-body drawing of Kirito:** not built in engine3 yet.
- **Music:** none yet. Chunks 4 and 6 need drums, stings and a choir.
