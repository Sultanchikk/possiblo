# Requests from the c10–c13 chunk session (branch claude/blindfold-c10-c13)

Nothing in shared files was changed by this session; these are requests to the lead.

1. **gym_exterior has no morning mood.** c13 s003 and s022 are "the next morning"; `set_gym_ext.js` is blue hour only.
   c13 fakes it with a daylight grade on top (`screen` + `soft-light`). A `mood: 'morning'` in `gymExtBG`/`gymExtLight` would fix it properly.
2. **Nana's hearing aid in a front view.** `nanaHead()` (proto/lib/cast.js) puts the aid at `-R * 0.5`, which is right for a profile
   but lands inside the face (in front of the glasses) when she faces the camera. c13 passes `head: { aid: false }` and draws
   two aids on the head outline itself (`nanaClose()` in c13/shots.js). A `front: true` option in `nanaHead` would let every chunk do this.
   In the back view (`back: true`) the aid sits in the middle of the hair; a critic flagged it as a hair clip.
3. **The cut over Kirito's eyebrow.** In c11 he is cut in round 2 (`browCut()` in c11/stage.js); c12 keeps the cut through round 3,
   including the frozen-moment shots that match c01. c01's frozen moment has no cut, so c01 and c12 differ by that one detail.
   Either add the cut to c01 or drop it from c11–c12; tell me which.
4. **Shared code in my folders that other chunks may want** (move to proto/lib if you like):
   c10/kit.js (QA registry, camera, lit-figure drawing, finish, dispatcher), c10/rooms.js (doctor's office, operating theatre,
   recovery room; wrappers that send gym shots to the c02 gym), c10/stage.js (bandages, doctor, skipping rope, wrap strip, talk face),
   c11/stage.js (rosin gloves `dexRosin`, brow cut, stool, spit bucket, rosin box, bell), c11/arena_kit.js (live arena with a running clock,
   camera flashes, knockdown, overhead canvas).
5. **Sharing videos from the cloud:** `tools/share.sh` fails here (HTTP 403: this session type may not create releases, and the
   release "previews" does not exist yet). I share previews on a private claude.ai artifact page instead.
