# Frame critic: a fresh pair of eyes before the user sees anything (user, 2026-12-10)

The motion QA (`proto/boxing/qa_box.mjs`) catches what can be measured. The user also catches things that only look wrong to a human ("рука за головой", "голова повернулась крипово", "бьёт сам себя"). Before every video goes to the user, a **separate agent that has not seen the code or the plan** looks at the frames and answers one question: *would a living person, or a good cartoon character, do this?*

## How to run it
1. Render full-size stills: every key, every snap frame, the frame after every snap, and one frame every 0.5 s (`render.mjs --stills <dir> t1 t2 …`).
2. Start a subagent (Agent tool, no fork, so it has no context) with the prompt below, the folder path and a one-line description of what should happen in the clip (the story, not the code).
3. Fix every finding that is real; re-render the frames; run the critic again on the fixed frames if anything big changed.
4. Add each new kind of mistake it finds to the table in `docs/MOTION_RULES.md` §1 and, if it can be measured, to the motion QA.

## Prompt (copy as is, fill the two placeholders)
```
You are a strict animation director checking frames of a 2D cartoon fight before it goes to the client.
Frames: <folder with t_<seconds>.png files, 1920x1080>. Open every one at full size.
What should happen: <one line: the story of the clip>.
Characters are black-headed stickmen in hoodies; one is blindfolded on purpose; faces are cartoon.
For every frame, look for anything a viewer would find illogical or creepy:
- limbs: an arm or leg bending the wrong way, too long, detached, crossing the body for no reason, a hand hidden where it should be visible, a fist that hits its own owner;
- poses: a body that would fall over (weight not over the feet), stiff straight legs, a pose no fighter would take, a guard that does not protect the face;
- heads and faces: a head turning on its own centre instead of the neck, an expression that reads wrong (laughing when hurt), eyes looking at nothing;
- contact and cause: a hit with no reaction, a reaction before the hit, an impact effect not on the contact point, things passing through each other;
- staging: characters overlapping so they do not read, important action hidden behind something, the eye not led to the action;
- continuity: a jump in position, size or direction between neighbouring frames.
Report ONLY real problems, most serious first, as: time | what is wrong | why a viewer would notice | the fix (in pose terms: which limb, where to).
If a frame is fine, do not mention it. Do not praise. Do not invent problems to have something to say.
```
