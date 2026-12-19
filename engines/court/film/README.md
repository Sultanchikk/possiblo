# Court film engine (PixiJS + Rive)

The film engine of the Court line (user, 2026-12-19): 2D, every character a stickman in the Court look
(`../promenade/rig.js`, `../court.js` are the style reference), PixiJS v8 for drawing, Rive for authored
fight/hero animations when `.riv` files exist. Renders headless in Chromium (software WebGL).

## Run
    npm ci                                   # in this folder (pixi.js, @rive-app/canvas)
    node render.mjs <scene> --stills <dir> 0 1.5 3       # stills at times in seconds
    node render.mjs <scene> --video out.mp4 [--from a --to b]

## Coordinates
- Frame 1920x1080. World units are pixels of the action plane at zoom 1.
- **Ground line y = 0** on the action plane; characters stand with their feet at y = 0. Up is negative y.
- **1 m = 240 px** on the action plane (Vale 1.93 m = 463 px, Kirito 1.75 m = 420 px).
- Camera `stage.cam = {x, y, zoom, rot, shake}`; default framing for a full-body shot: `cam.y = -330`.
- Parallax: `stage.layer(name, depth)`. depth 1 = action plane, 0 = infinitely far (sky), 0.2-0.8 = mid/far,
  > 1 = foreground passing in front of the camera. Each layer is scaled and shifted by the camera by its depth.

## Modules
| Folder | What | Contract |
|---|---|---|
| `lib/core.js` | boot, stage, camera, eased keys `C.key(t, [[t, v, ease]])`, noise, loader | lead only |
| `cast/` | stickman rig and every character | `Court.cast.<id>(stage, layer, opts) → actor` |
| `sets/<name>.js` | one set per file | `Court.sets.<name>(stage, opts) → {update(t), ground, anchors}`; creates its own layers with `stage.layer()`; `update(t)` animates its living background (time in seconds, deterministic: same t, same picture) |
| `fx/<name>.js` | effects | `Court.fx.<name>(layer, opts) → {update(t)}` |
| `fx/powers.js` | powers and elements (villain_body): ice fist, lightning, fire, wind, stone slabs, gravity shell + ripple (DisplacementFilter), lift, hanging drops, dust ring, black dot, rain with bending, screen cracks | `Court.fx.powers(layer,{refract,under})` → `.iceFist({...})…`, `update(t)`; test `scenes/vb_powers_test.js` |
| `scenes/<name>.js` | one scene or chunk | `Court.scene({duration, fps, includes:[files], build(ctx), draw(t, ctx)})` |

Rules: deterministic by time (never `Math.random()`, use `C.rand(seed)` / `C.noise(t)`); no linear motion between
keys (`C.key` eases); nothing passes through anything; every set has ≥ 5 parallax layers and ≥ 3 moving things.

## Rive
`@rive-app/canvas` is installed. A `.riv` file is authored in the Rive editor (rive.app); the runtime plays its
state machines. Put files in `rive/` and draw them into a canvas that becomes a Pixi texture.
