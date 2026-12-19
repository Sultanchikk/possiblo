# Directing fights like anime (Court film engine)

User, 2026-12-19: "камера должна приближаться и показывать их… как будто аниме смотрим… не как роботы… чтобы мы чувствовали интригу, крутость драки". A fight is never filmed from one far, locked camera. Each beat picks the shot that shows it best, and the camera moves like an operator inside the fight. The tool is `lib/shotcam.js` (`C.shot.frame`, `C.shot.rig`). The motion rules in `docs/MOTION_RULES.md` §3–4b still apply: pose to pose, 2-frame strikes, hit-stop, impact frames and real knockback.

Sources read (2026-12-19): the Demon Slayer visual-grammar breakdown (jbsiraudin.github.io/blog/demon-slayer-visual-grammar), the Drunken Anime Blog essays on framing, blocking and Dutch angles, and the StudioBinder and CineD guides to whip pans.

## 1. Shot by beat (choose the subject first, then the size)

| Beat | Shot | Camera |
|---|---|---|
| Two fighters at close range (trading blows, a grapple, a clinch) | **two-shot medium**, both bodies from the knees up, filling the frame | follows the pair. It bumps toward the strike direction on every hit. |
| Fighters far apart (a stand-off, a ranged attack) | **wide** for geography (0.8–1.5 s), then cut in | a slow push in during the stand-off, so the tension builds |
| Someone **casts or charges** an ability | **close-up on the caster**: face, or hand and face | a push in over the charge (0.6–1.2 s). Ease in, never linear. The light of the power is on the face. |
| The power **travels** | **follow** the projectile, or a **whip pan** from caster to target | motion blur and speed lines on the background during the pan |
| The power **hits** | **close-up on the contact** (impact frame) | 2–3 frames of hit-stop, a shake bumped in the strike direction that decays in about 0.3 s, then cut wider for the consequence |
| Consequence: knockback, wall break, skid | **medium/wide** along the flight line | follows the flying body (plank flight). It keeps screen direction. |
| Reaction, or a turn in the fight | **face close-up** over bokeh | slow push, or a short hold |
| Eyes before the decisive move | **extreme close-up of the eyes**, 0.3–0.6 s | still. This is the calm before the cut. |
| Power reveal, or the "who wins" moment | **low angle** on the winner, an optional Dutch tilt of 6–12° | a slow rise or push |

## 2. Rhythm
- **Cut on action.** Cut at the start of a swing or at contact, never in a dead pause.
- Shot lengths in a fight: **0.4–1.5 s**. Holds are longer, 0.8–1.5 s, and only after big hits or before a reveal. Example rhythm: five attacks in 8 s.
- **Prepare long, strike short, relax long.** The anticipation pose is held, the strike lasts 1–2 frames, and the aftermath is held while debris, cloth and dust move.
- **Slow motion** gives breathing room in hectic stretches: 2–3 per fight, at most, on the key beats.
- **Screen direction is kept.** Fighter A stays screen-left of B unless a shot shows the turn. Do not cross the line in a cut.

## 3. Camera behaviour (`C.shot.rig`)
- The camera **always** moves a little: handheld drift. It travels with a damped spring that eases in and settles, with a small overshoot. It never slides at a constant speed.
- **Push in** on tension, **pull back** on release. Zoom springs work in log space, so a push feels even.
- **Impact bump.** `rig.hit(t, k)` kicks the camera in the strike direction and decays fast. Big hits use k 1–1.5, small ones 0.4.
- **Cuts are cuts.** `rig.cut(t)` jumps to the new framing. The camera does not travel through the whole set between beats.
- Keep the action **compressed near frame centre** in fast exchanges, so the eye does not have to search.
- Every face in a shot stays sharp. Depth of field softens only the background (CLAUDE.md, user rule).

## 4. Background in fast moves
- During whip pans and follows, the background gets **speed lines and blur** along the motion, and parallax layers stretch.
- **Impact frame:** 1–2 frames of high contrast, made with an inverted or darkened background, character silhouettes and a white starburst at the contact.
- The power's colour lights the scene. Vale's gravity is violet-dark, and Alden's elements each have their own colour. Sparks are gold.

## 5. Acting (not robots)
- Faces lead the action by 0.1–0.2 s: brows drop before the swing.
- Each fighter has their own rhythm. Vale is economical: still until he moves, then sudden. Alden is showy: wide wind-ups, flourishes, hovering.
- Between exchanges, fighters **breathe and reposition**: circle, shift weight, wipe the mouth, crack the neck, taunt. They never stand frozen waiting for the next cue.
- Reactions have weight: the head snaps first, then the body. Feet skid. The coat flares and settles.

## 6. More from the research (2026-12-19)
- **Timing contrast** is what makes a fight feel epic. Build slowly: circling, a held stare, a charge. Then a chaotic, fast burst of 3–5 blows in 1–2 s. Then a hold. Jump between slow and ultra-fast. This is the signature of top fight animators such as Yutaka Nakamura.
- **Low camera at the feet.** Put the camera down at foot level for stance shifts, skids and landings. Debris and dust then fly toward the lens.
- **Abstract impact frame** at the moment of maximum force: 1–2 frames of black and white or inverted image, with character silhouettes and radial lines that burst in and snap away after 2 frames. **Keep the full black-and-white frame for the single biggest hit** of a sequence. Smaller hits get only a flash and a starburst.
- **Speed and focus lines are synced to the camera move.** They start and end with the push-in, whip pan or follow, never independently. Use radial focus lines on a push-in to a face or a charge. Use parallel streaks on a follow or whip pan.
- **Spacing:** smears and stretched in-betweens on the fastest frames, and wide spacing at the start of a strike. Follow-through on cloth and hair settles over 4–8 frames.
- **Key shots run on ones** (every frame new) and the rest on twos. Camera shake always runs on ones.

More sources: sakugabooru (Yutaka Nakamura posts), Wild Grounds "Another look at Anime", animetiger.com fight-choreography list, and the speed-line tutorials from Shutterstock, Adobe Video World and makemoonshot.
