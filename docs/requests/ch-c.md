# Requests from ch-c (c05, c06) for the lead

1. **Lip sync data for web3d.** c05/c06 compute a 30 fps loudness envelope per line (ffmpeg + numpy) and paste it into the scene (`BLINE`, `LLINE`, `VLINE`, `KLINE`). A shared `film/<slug>/lines/lips.json` (or a generated `lib/lips_<slug>.js` to `//#include`) would let every chunk use the same data.
2. **Palm-up hand in the core rig.** `poseHand` (core) does not give a clean open palm facing up for the coal (c05_s025/s026): with `prL` from -2.4 to 1.5 the hand reads as a loose fist seen from the back. A `palmUp` pose or a roll that rotates about the forearm by a full ±π would fix it.
3. **sets/forge.js cellar hole.** The cellar ceiling hole is fixed around the trapdoor. c05 replaces the ceiling with its own hole under Kirito (hides the set's ceiling, the splinters near the trapdoor and the joist at x 2.1). An option `buildForgeCellar({ hole: [[x, y], ...] })` would make this clean.
4. **sets/square.js fountain.** Vey takes the fountain (c06); the scene finds the fountain meshes by position (r < 0.5 from the origin) and the spray `Points`. Exposing `SQUARE_SET.fountain` (meshes + spray on/off) would be safer.
5. **sets/home.js** has no kitchen table; c06's flashback adds a table, two chairs and a wall clock in the scene.
6. **render_par.sh**: works for c05/c06 (DUR is a literal at the top of the scene).
