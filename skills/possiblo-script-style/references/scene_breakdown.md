# Scene breakdown: shot-by-shot director's breakdown (user, 2026-12-15)

The user's rule: whenever a script is written or a film is planned, scenes are described as a **detailed shot-by-shot director's breakdown**, not as a retelling of the plot. Style: stylized 2.5D action with motion-design elements, viral visual storytelling. Write the breakdown in **English** (like the script and voice-over); talk to the user in Russian.

Use it for every script (step 4 and the shot table in step 7 of `SKILL.md`) and for every scene plan made from an existing script.

## Strict rules

1. **Micro-beats of 3–6 seconds.** Every voice-over sentence gets its own visual shot. Never fold a whole minute into one paragraph. Silent stretches are split into beats too.
   **Action plays under the voice (user, 2026-12-16: "слишком долгих немых сцен не надо… пусть весь экшен происходит пока голос звучит").** Fights, chases and stunts happen while the narrator or a character is speaking; do not stop the story for a wordless beat. A beat with no voice is rare and short: at most 2 s (an impact frame, a freeze, a punch line landing), and at most about one per chunk. A longer wordless action is cut into the neighbouring spoken beats instead.
2. **No abstract descriptions.** Never write "he trained for a long time" or "he showed his strength". Write it through physics, scale and the world's reaction: how metal bends, how the ground cracks under the soles, how dust or petals react to the shockwave.
3. **Diegetic infographics (graphics inside the frame).** Every number, comparison, piece of biomechanics or time count lives inside the scene:
   - weight or speed comparisons: white chalk writing on the ground, or white outline "ghost blueprints" over the frame;
   - time counts: objects in the world (a scoreboard, a calendar, tally marks, a prop in the foreground).
   No title cards, intro cards or part-title screens (user, 2026-12-14: «без карточек в видео»). All text is part of the world.
4. **Creative transitions, no plain cuts.** Every beat ends with a concrete transition into the next one:
   - **Impact Frame:** for 2–3 frames the screen inverts into a black-and-white silhouette with radial lines at the moment of the hit.
   - **Whip-Pan / Motion Blur:** a hard camera jerk following a falling object, passing through the blur into another shot.
   - **Match Cut** (cut on shape or motion): a round object becomes the pupil of an eye, a blink opens a new place or time.
   - **Particle Wipe:** particles (petals, sparks, smoke, debris) fly across the whole screen and change the camera angle.
   - **POV / Vignette:** the field of view narrows with pain or shock, the edges pulse.
5. **Visual anchors (Chekhov's guns).** In the first act, introduce 2–3 small details (an object, a habit gesture, a crack, a mark) and always bring them back in the climax in a changed context. List them at the top of the breakdown with where they are planted and where they pay off.
6. **Kirito's outfit by place (user, 2026-12-16).** Kirito's clothes follow where he is: prison = prison uniform, work = work clothes, home = the purple hoodie, and so on. At the top of the breakdown, next to the visual anchors, list his **Costumes by place** (place, outfit, the parts or beats where he wears it). In every beat where his place changes, name the outfit in **Visual and action**. Face, head, lightning bolt and build never change.

Also keep the channel's pace rules: action from the first seconds ("очень эпично сразу, экстремально, быстро, экшен… драка за дракой, удар за ударом"), and every narrator pause is filled with action or a spoken line, never a static shot.

## Output format for every beat

```
### Beat 1.4
- **[0:10–0:14 / 4 s] | Shot size and camera move** (e.g. *Close-up, hard push in*)
- **Visual and action:** what exactly happens in frame, light, emotions, background details.
- **Graphics / FX:** chalk diagrams, outline projections, speed lines, vignettes.
- **Sound / SFX:** accent sounds (clang, crack, the vacuum before a hit, breathing).
- **Voice-over:** the exact narrator or character line (short, chopped phrases with numbers and contrasts).
- **Transition to next shot:** the exact mechanics of the cut.
```

Timecodes are estimates until the voice track is recorded; `shot_table.py timing` replaces them later. The shot-table YAML in `format.md` can be filled straight from these beats (one entry per beat).
