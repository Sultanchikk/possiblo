# Court v3

Standalone Canvas 2D engine and basketball sequence. Independent of Descent, Three.js and WebGL. Open Court-v3.html directly to scrub, slow down and step through 302 frames at 24 fps. Court-v3.mp4 is the original delivered video with sound.

Edit court.js for drawing, poses, ball trajectories and layered grips. Edit viewer.html for controls. Run node build.cjs to regenerate the offline player. Run node build.cjs --check to compare it byte for byte.

For a silent preview with Node 22+ and FFmpeg, run from this folder:

    npm ci
    node render.cjs
    ffmpeg -framerate 24 -i frames/%d.jpg -c:v libx264 -crf 15 -pix_fmt yuv420p preview.mp4

For selected frames run node render.cjs 75 76 77 132 133 159. Inspect contacts.json, the approach and release, and finger overlap at full resolution. The radial check measures anchors only. The HTML player and preview do not include the original audio.
