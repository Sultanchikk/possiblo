# Breakout • №417

A 15-second Three.js short. The new entry point is scenes/breakout417.js. The 450 frames use a fixed 30 fps time base. The face and clothing come from characters/protagonist417.js. Each shot uses a common timeline for the hand grip, the five opponents, the camera, the dust front and the screen effects.

## Standalone render

Use Node 20+, Chromium via Playwright, FFmpeg and Python 3. Run from the root of the extracted archive.

```sh
cd engine3
npm ci
npx playwright install chromium
cd ../proto/web3d
mkdir -p out
node render3d.mjs proof417 --stills out/proofs 0 1.4 3.55 5 6.8 8.47 9.22 11.76 12.86 14.55
node render3d.mjs breakout417 out/silent.mp4
python3 mix417.py out/silent.mp4 /path/to/34481.mp4 out/Breakout-417.mp4
```

The reference video supplies audio only. It is not bundled. The last command mixes the reference audio with generated impacts and swishes. Skip it for a silent render. The 640×360 proof scene is for fast review. The main scene uses 1280×720.

## Editing

- K and KEYS control poses. Distances are in model units and all times in seconds.
- shot417 controls camera cuts. hits controls the timing of impact holds, speed changes and flash accents. Adjust the sound cue list in mix417.py when retiming.
- atmosphere417 controls the large smoke front and debris. vfx/action417.js controls local effects. shaders/anime.js and postprocessing/composer417.js supply the material and image settings.
- The original film renderer still runs existing scenes. For a full repository use the patch instructions in LAB417.md. This archive contains a working subset only.
