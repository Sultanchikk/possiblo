# Court · Promenade

Open index.html locally. The static viewer uses Canvas 2D and Web Audio. Press Start to play. Drag the slider to inspect a frame.

The shared rig exposes CourtRig(context) and stepFoot(phase, side, yaw). Pose numbers 0–5 select standing, walking, sitting, knee lift, raised hands and reaching. Character 0 wears the hoodie, character 1 is Tomas. Yaw ranges from -1 to 1. The side-view stance travels 156 local units per cycle. Match the root speed to the cycle duration and scale. The check tests side-view contact in world coordinates, excluding camera motion.

From engines/court run npm ci, then enter promenade. Use Node 22+ and FFmpeg.

```sh
node check.cjs
node render.cjs
node sound.js | ffmpeg -framerate 24 -i frames/%d.jpg -f f32le -ar 24000 -ac 1 -i pipe:0 -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -movflags faststart Court-Promenade.mp4
```

Pass frame numbers to render.cjs for stills. All background elements and sound are generated locally.
