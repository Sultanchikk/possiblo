---
name: "possiblo-script-style"
description: "Write \"What if…\" narrated YouTube scripts in the Possiblo style (stickman animation channel), in any genre: action saga, science power, social comedy. Use for a new Possiblo/Vozmozhno script, a rewrite, a chunk, its TTS sheets or its shot table."
---

# Possiblo script style (v3, Dec 9 2026: genres + fixed process + lint + critic)

Possiblo makes narrated "What if…" films with cinematic black stickmen; the hero Kirito wears clothes that fit the place (prison uniform in prison, work clothes at work, the purple hoodie at home; user 2026-12-16). **Every script names his outfit for each place** (`references/scene_breakdown.md` rule 6, and a `COSTUMES:` header line in `references/format.md`).
- **Languages.** The user writes Russian; answer in Russian. The script, on-screen text and voice-over are **English**. The Russian twin channel Vozmozhno gets a translation only after the English version is approved.
- **Production.** Voices are made with ElevenLabs (in the repo: `tools/voice_gen.py`, which also returns exact timing per sentence). The film is animated shot by shot: **every sentence is its own picture**.

The level is not reached by talent on the day. It is reached by doing **every step below, in order, every time**. Skipping a step is the usual reason a script comes out flat.

## 0. Files in this skill (read before writing)
| File | When |
|---|---|
| `genres/action_saga.md` | training / mentor / revenge / impossible body (ref: "1,000-Pound Weights"; our "Mariana Trench") |
| `genres/science_power.md` | a body or brain setting pushed to infinity, with a real cost (ref: "Infinite Cortisol") |
| `genres/social_comedy.md` | a social power with a visible stat: charisma, IQ, hearing thoughts (ref: IFNation, ConChaser) |
| `references/devices.md` | the core devices with short annotated examples from the references. **Always read.** |
| `references/format.md` | the exact script format, TTS sheets and shot table. **Always read.** |
| `references/scene_breakdown.md` | **how every scene is described**: shot-by-shot director's breakdown, 3–6 s beats, diegetic graphics, transitions, visual anchors. **Always read.** |
| `references/rubric.md` | how the critic scores a script |
| `scripts/script_lint.py` | the numeric checks; a script with lint errors is not finished |
| `scripts/retime.py` | rewrites the chunk header times from the estimate after every edit |
| `scripts/tts_sheets.py` | builds the ai33 TTS sheets from the script; lint them with `--tts` |
| `scripts/shot_table.py` | `skeleton`: one YAML per chunk with every line and beat; `lint`: coverage, fields, and the NEW build list against a library file (`--library`; skipped when there is none). A shot bible (`BIBLE.md` next to the tables) fixes the set, character and verb names before shot designers start, one agent per 2–3 chunks |

If a topic fits two genres, pick the one the **ending** belongs to: rescue/sacrifice → science_power, revenge/mastery → action_saga, a warm social lesson → social_comedy. Hybrids are fine: take the structure from one genre and the devices from both.

## 1. Core voice (every genre)
These rules come from the two references measured on Dec 9 2026. Both have a median sentence of 7 words, about 21 sentences per minute, about 10 % questions, and spoken numbers every 6–10 seconds.
- **Second person, present tense:** "You climb a thousand steps." First person past tense is allowed only for the ConChaser variant in `social_comedy`.
- **Short sentences:** a median of about 7 words, no more than about 20 words. One idea per sentence, and every sentence is a new picture.
- **Exact, odd numbers instead of adjectives:** "four hundred and twelve students", "eleven hundredths of a second".
- **Show first, then name it in one line.** Never describe what is already on screen; say the meaning, the number or the irony: "The stone has not noticed. Your knuckles have."
- **The "Yours" turn.** A real fact about normal people, then one short line that bends it to the hero: "The slow motion was only in their memory. / Yours is real."
- **Motifs.** Plant 2–3 small objects or phrases early, repeat them, and pay them off with a new meaning:
  - in the weights script: the plum stone, "Not ready." → "I'm ready.";
  - in the cortisol script: "in for two, out for four", "three flashes, then one", the inhaler.
- **Dry humour inside drama.** Understatement, not exclamation: "He is annoyed." "Subscribe. It weighs nothing."
- **Dialogue is rare and short:** 12 words or fewer per line, and every line changes something.
- **Silence carries the biggest moments.** The action plays, the narrator says nothing, then one line explains it.
- **Banned:**
  - the openers "Imagine…", "Have you ever wondered…", "Wow";
  - exclamation marks;
  - long comma chains;
  - explaining the joke;
  - real named public figures, brands or real tragedies with victims' names;
  - copying any competitor line, name or scene. Copy the engine, never the parts.

**Channel signatures (user, 2026-12-11):** every script leaves room for the channel set in `docs/SIGNATURES.md`: a cold-open freeze on the climax with the title question, a time-jump card after it, a `FACT:` line for every sticker fact, spoken stat numbers for the odometer, a premise subscribe gag in the middle and at the end, and the closing question to the viewer. A film's own special device is optional.

## 2. The process (do not skip, do not reorder)
0. **New film:** in the possiblo_cloud repo, run `python3 tools/new_film.py <slug> "<Title>" <genre>`. It creates `film/<slug>/` and points `film/CURRENT.md` at it. Never write a film's name into `CLAUDE.md` or `docs/`; the tool fails if the old one is still there. Outside the repo, for example on claude.ai, keep the same file names in one folder.
1. **Premise card.** The user approves it before anything else. It has:
   - the title;
   - the genre;
   - **the rule in one sentence with a number**;
   - **the cost**: what the power takes, and when;
   - what the hero wants;
   - 2–3 motifs with plant and payoff;
   - the cold-open image;
   - the final image;
   - the closing question to the viewer;
   - 3 alternative titles.
2. **Beat outline**, one line per chunk:
   - the question the chunk opens and the answer it gives;
   - the turn at its end;
   - its silent scenes;
   - the facts it needs.
   Use the genre's structure table. The user approves it.
3. **Verify every fact** by web search before writing it in. Record the source URL in a `FACT:` line (see `format.md`). A fact that cannot be verified is cut, not softened.
4. **Write the script** in the exact format of `references/format.md`, chunk by chunk, and describe every scene as the shot-by-shot breakdown in `references/scene_breakdown.md` (user, 2026-12-15).
5. **Lint:** `python3 scripts/script_lint.py <script.md>`. Fix every ERROR. Keep a WARN only with a reason written in the script header (`LINT-OK: <rule>: <reason>`).
6. **Critic, a fresh reader.**
   - In Claude Code, spawn a new agent. Give it only `references/rubric.md`, the genre file and the script: not the outline, and not your reasoning.
   - Without agents, do a separate pass, starting by rereading the rubric as if the script were someone else's.
   - Rewrite every criterion that scores below 4.
   - Run the critic at most 2 times, then show the user the final scores, including any honest weak spots.
   - The critic's suggested lines are not checked facts. Verify every number in them as in step 3 before using it: in the first trial run, a critic fix brought in a geometry error, and round 2 caught it. In round 2, send the same critic the rewrite and ask what landed and what got worse.
7. **Deliverables:**
   - TTS sheets;
   - the shot table, in the YAML of `format.md`, read by the animation pipeline;
   - with the final film: the YouTube title, the description with chapters, and the tags.

The user approves at steps 1 and 2 and sees the scores at step 6. Do not ask for approval in between; fix what you can.

## 3. Length and pace (all genres)
- **Reference pace (measured 2026-12-09, the user wants it matched):** about 180 spoken words per film minute, median shot 2.0–2.2 s, mean 2.8 s, 7 % of shots over 6 s, about 8.5 spoken words per shot. Keep wordless time short. After voicing, `shot_table.py timing` + `merge` enforce it.
- **Length:** 11–15 min. That is about **1,700–2,400 spoken words**, estimated at **145 words per minute**: the user found the narrator too fast on Dec 1 2026. Silent beats and holds add almost nothing on top (they are rare and 2 s or less).
- **Air:** 0.3–0.6 s between sentences.
- **Chunks:** 10–14 chunks of about 1 min each, one TTS file each.
- **Pictures:** a new picture every 1.5–3 s. Quiet emotional talks may run 4–6 s per shot.
- **The narrator runs on (user, 2026-12-16: "нужна пауза только если реплика начнется или немая сцена, а так пусть говорит").** No pauses between narrator sentences: after voicing run `python3 tools/tighten_narration.py film/<slug>` (shrinks every pause inside the narrator files to 0.15 s, keeps the originals in `lines/raw/`); `shot_table.py timing` adds no air between narrator sentences. Air only where a dialogue line starts or ends, or before a wordless beat.
- **Silent scenes: almost none (user, 2026-12-16: "слишком долгих немых сцен не надо… пусть весь экшен происходит пока голос звучит").** Action plays under the narration and dialogue. Wordless beats are rare (about one per chunk at most) and short (2 s or less: an impact, a freeze, a gag landing). Never a 5–20 s silent scene; the film must not get long.
- **A question every chunk.** It opens with a question the viewer wants answered and answers it at the end, opening the next one.
- **A turn every chunk.** It ends on a turn, a punchline or a quiet image, never mid-idea.
- **Laugh or shock by 10 s.** The rule, said plainly, by 0:45.

## 4. Writing for the animation
- **Scene descriptions follow `references/scene_breakdown.md`** (user, 2026-12-15): 3–6 s micro-beats, physics instead of abstractions, numbers inside the world, a named transition after every beat, 2–3 visual anchors planted early and paid off in the climax.
- Every verb and noun the narrator says is visible on screen. "Everyone laughs" means every visible character laughs.
- Every ACTION beat has a duration and an `SFX:`. Name the camera moments: wide, close-up, insert of hands, top-down, over-the-shoulder, slow-mo.
- Write all on-screen text explicitly: counters, captions, number tags, maps.
- Set up before paying off: a rule, object or person is shown clearly before it matters.
- Give a light source per scene (warm vs cool) and something small that always moves.
- Animation reality: the engine has a growing verb library (walk, stop, turn, talk, shrug, present, fist, push-ups, mount bike, ride, fight beats are being built). A new verb is fine, but list it in the shot table so the pipeline can flag it early.
