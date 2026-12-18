# Frame critic: a fresh pair of eyes before the user sees anything (user, 2026-12-10)

The studio QA (`node studio/render.cjs <scene> --qa`) and the motion checks in `docs/MOTION_RULES.md` §2 catch what can be measured. The user also catches things that only look wrong to a human ("рука за головой", "голова повернулась крипово", "бьёт сам себя"). Before every video goes to the user, a **separate agent that has not seen the code or the plan** looks at the frames and answers one question: *would a living person, or a good cartoon character, do this?*

## How to run it
1. Render full-size stills: every key, every snap frame, the frame after every snap, and one frame every 0.5 s (`render.mjs --stills <dir> t1 t2 …`).
2. Start a subagent (Agent tool, no fork, so it has no context) with the prompt below, the folder path and a one-line description of what should happen in the clip (the story, not the code).
3. Fix every finding that is real; re-render the frames; run the critic again on the fixed frames if anything big changed.
4. Add each new kind of mistake it finds to the table in `docs/MOTION_RULES.md` §1 and, if it can be measured, to the motion QA.

## When a chunk is at reference
A chunk is at reference when a fresh critic finds no BLOCKER and the motion QA is clean. MINOR items are fixed if cheap and never hold a chunk back (each fresh critic always finds a few new ones, so a "zero items" bar never converges).
A BLOCKER counts toward the verdict only if it repeats across two fresh critic rounds, or is a clear story or contact failure (a beat missing, a hand that does not touch, a body through a body). A one-off new blocker that the next critic does not repeat is logged as MINOR (night 2026-12-11: every fresh critic added new blockers, and the lists did not converge).

## Prompt (copy as is, fill the two placeholders)
```
You are a strict animation director checking frames of a 2D cartoon fight before it goes to the client.
Frames: <folder with t_<seconds>.png files, 1920x1080>. Open every one at full size.
What should happen: <one line: the story of the clip>.
Characters are black-headed stickmen; faces are cartoon. By design, NOT bugs: the hero Kirito wears a purple hoodie with a small yellow star emblem on the chest and white cartoon gloves; when he absorbs a material only his skin (head, neck, bare hands) turns into it, while his clothes keep their colour; small permanent material marks on him are part of the story.
For every frame, look for anything a viewer would find illogical or creepy:
- limbs: an arm or leg bending the wrong way, too long, detached, crossing the body for no reason, a hand hidden where it should be visible, a fist that hits its own owner;
- poses: a body that would fall over (weight not over the feet), stiff straight legs, a pose no fighter would take, a guard that does not protect the face;
- heads and faces: a head turning on its own centre instead of the neck, an expression that reads wrong (laughing when hurt), eyes looking at nothing;
- contact and cause: a hit with no reaction, a reaction before the hit, an impact effect not on the contact point, things passing through each other;
- staging: characters overlapping so they do not read, important action hidden behind something, the eye not led to the action;
- continuity: a jump in position, size or direction between neighbouring frames.
- faces: a neutral or sad face that reads as a smirk; eyes or brows lost on a light material; a face that reads as a visor or mask;
- readability: a material that does not read lighter than black skin; an insert too dark or too tangled to read; a decorative prop that steals the eye; a mark that reads as a sticker;
- scale: a giant that does not read as giant (no reference next to it); a creature that reads as a blob;
- a 2-frame strike is easy to miss in a strip: check the frames around every impact.
Report ONLY real problems, most serious first, as: severity | time | what is wrong | why a viewer would notice | the fix (in pose terms: which limb, where to).
Severity: BLOCKER = a viewer at normal speed would notice it or lose the story (wrong cause/effect, unreadable action, broken body, a missing story beat); MINOR = only visible on a paused frame.
End with one line: VERDICT: AT REFERENCE (no BLOCKER) or NOT AT REFERENCE (n blockers).
If a frame is fine, do not mention it. Do not praise. Do not invent problems to have something to say.
```

## Lessons from absorb_touch (2026-12): running critics so they converge
- **Converge on repeats.** Each fresh critic finds new items. After two rounds, fix only blockers that repeat, plus clear story or contact failures. Log the rest as MINOR, let the lead render, and hand the user the remaining list.
- **Give the critic the real shot times** from the built scene (`shots.js`, or a dump per chunk), not the pre-merge yml `t0`. Otherwise it maps frames to the wrong shots. Before you fix a reported shot, check its time against the scene too.
- **Brief the critic on the design:** the chest star, the gloves, the material-on-skin rule and the permanent marks, so it does not report them as bugs.
- **Fast beats:** at 1 frame per second (or even 0.67 s) a critic misses 2-frame strikes and reports them as missing. Check the exact frames yourself before you act on "the beat is missing".
- **Contact sheets:** check that the sheet holds every frame of the grid (no cropped last row), and label each tile with its time.
- **Fix the cause, not the framing.** Items that came back across rounds were framing-only fixes of a staging problem: merged heads, hands behind props, faces turned away. Before you resubmit, check every story beat: both faces visible, the contact point in frame, nothing between the lens and the hands.
- **Show the right media:** polish from stills and 3 fps strips. Render the 30 fps video only once the chunk is at reference (clean critic and clean QA). The video goes to the user through the lead.
- **Check obscene or creepy reads first:** gestures, silhouettes and low angles. One such frame costs more than any other blocker.
