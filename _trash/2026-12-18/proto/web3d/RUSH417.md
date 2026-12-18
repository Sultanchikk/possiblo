# Rush 417

15 seconds, 450 frames, 960 × 540. Run from the extracted project root with Node 24, FFmpeg and Python 3.

```sh
cd engine3
npm ci
npx playwright install chromium
cd ../proto/web3d
node tests/motion.mjs
node tests/camera.mjs
node render3d.mjs cameraCheck --stills check 10.38 11.67
node render3d.mjs rushCheck --stills check 1.53 9.23 11.17 11.73 12.63
node render3d.mjs rush417 silent.mp4
python3 mixRush417.py silent.mp4 /path/to/34481.mp4 Rush-417.mp4
```

The supplied reference video is only needed for its soundtrack in the last command. It is excluded from the archive. The mixer assumes the original 15.89 second input.

## Scene controls

- scenes/spinFX.js controls the prop handoff, floor wake and temporal exposure. Five scene samples per fast frame at full size (three in rushProof). The shutter spans 24 ms during windup, 18 ms during flight and 13 ms in the dash and counter. rushContact bypasses accumulation.
- The release at 8.73 s and the two glancing collisions at 8.98 and 9.12 s keep the timeline moving. The counter at 11.17 s uses the tip of the prop as its contact anchor.

- scenes/rush417.js contains run cadence, cloth overrides, actor tracks, grip anchors, impact holds and camera cuts. Time is in seconds. When retiming a hit, update marks417, the corresponding actor poses, cast417 and mixRush417.py together.
- sets/fracture417.js builds a deterministic breakable partition. Its debris follows authored trajectories for repeatable frame seeks.
- rushProof renders a smaller preview. rushContact suppresses hit effects for inspection. rushCheck additionally asserts helmet and wrist distances at seven key poses. The throw and reactions are choreographed, with no runtime collision solver.
- The older breakout417 entry point remains available.

## Patches

The extracted source already includes all edits. For an existing checkout use only one patch, from the repository root. Camera417.patch updates Spin-417-Source. The cumulative 417.patch targets the original web3d snapshot. Check compatibility with git apply --check before applying.

## Combat camera

Use Node 24. The page builder strips types from TypeScript includes in memory. A warning about experimental type stripping is expected on some versions. The rig imports only Three.js types and accepts an existing PerspectiveCamera. The scene uses Z-up world coordinates and camera-local roll.

Tune src/animation/AnimeMotionConfig.js under camera and reload the scene.

| Parameter | Default | Meaning |
| --- | --- | --- |
| baseFov | 50 | Resting vertical field of view in degrees |
| anticipationFov | 42 | Narrowest anticipation angle |
| whipFovMax | 78 | Peak at full power, intended range 70–82 |
| punchIn | 5 | Maximum reduction in degrees during the hold |
| fovFrequency, fovDamping | 2.65, 12 | Zoom spring oscillations per second and decay per second |
| whipHold | 1/30 | Peak dwell time in seconds |
| shakeFrequency | 27 | Physical frequency in Hz. At 30 fps the sampled motion aliases. |
| shakeDistance, shakeDecay | 0.121, 7.2 | World displacement and trauma decay rate per second |
| rollMax | 0.046 | Peak local roll in radians |
| lagStiffness | 435 | Follow spring stiffness for unit mass |
| overshootAmount | 0.39 | Damping ratio reduction from critical. Zero gives critical damping. |
| lagLimit, followGain | 1.5, 0.68 | Maximum positional error in world units and applied fraction |
| closeupFrames | 8 | Anticipation insert length, clamped to 6–10 frames |

The scene registers hitStop(time, direction, trauma, holdSeconds) once for each authored freeze. The actor clock and camera read the same hold. The two glancing collisions during the overhead throw deliberately have no freeze. The cinematic inserts outside combat still use their authored lenses. The scene keeps its existing one-frame action sampling by default. Tracking reads SteppedMixer so overrides on twos or threes also work.

The preset timeline and subject anchors are in scenes/combatCamera.js. cutToPreset(name, startSeconds) resets the spring history boundary. apply evaluates the active shot in absolute time. Motion blur discards samples across a cut. To inspect contacts without blur, use rushContact. The cameraCheck scene validates the integrated camera and emits PASS messages to the renderer log.
