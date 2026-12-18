# Editing & camera rules measured from the reference

Two references by the same author: `ref/` ("1,000-pound weights", 15 min, 539 shots, action-heavy) and `ref2/` ("Infinite Cortisol", 13 min, 282 shots, story-heavy).
- **Pace differs by content:** action stretches cut fast (ref: median 1.2 s); story and explanation stretches breathe (ref2: median 2.0–2.2 s, mean 2.8 s, 7 % over 6 s, about 180 spoken words per minute). `shot_table.py timing` uses the ref2 pace; inside fights and chases, split shots toward the ref pace.
- Hero moments: `docs/STYLE.md`.

## Measured on ref/ (work/edit/analyze.py)
- Shot length: median 1.2 s, mean 1.65 s; 10 % <= 0.5 s, 90 % <= 3.3 s. Long shots only for wides/establishers; inserts 0.5-0.8 s.
- Camera move per shot (share of shots):
  - slow push-in 43 % (≈ +4 % magnification per second, eased): the default move;
  - static framing, subject moves 16 %; static with a tiny drift 17 %;
  - shake 9 % (impacts and stress only);
  - pan/track 7.5 % (follow the hero running, flying, falling);
  - tilt/crane 4.5 % (reveals); pull-out 3.7 % (reveals and "how small he is").
- Explanations happen INSIDE the shot, never on a separate graphic screen:
  - white hand-drawn chalk lines drawn on over the 3D scene: outlines for comparisons (car beside hero, ghost figures), schematics over objects ("50 TONS" + gauge), circles and arrows on the ground;
  - diegetic counters and signs: "FINALS: 21 DAYS" board in a corner, stopwatch/reaction boards, weight band "1000 LB" inserts as a repeated motif;
  - time passing = the same composition with the sky changing and the counter ticking;
  - stress = tunnel-vision vignette with radial tick marks; speed = speed lines and whip-pan blur; close-ups have a defocused background.
- Tool: post/chalk.py (Chalk.text / lines / arrow, draw-on via prog 0..1).
