# Script format (the lint and the animation pipeline read it, so keep it exact)

The house example is `film/blindfold_boxing/script.md` in the possiblo_cloud repo: a full film that passes the lint. Every film lives in its own folder `film/<slug>/` (`script.md`, `tts.md`, `shots/`), created by `tools/new_film.py`. That tool also updates `film/CURRENT.md`, the only file that names the current film.

## Header (top of the file)
```
# What If You …?
GENRE: action_saga | science_power | social_comedy
RULE: Most people have about 10 charisma. You have 500.
COST: (what the power takes, and when)
MOTIFS: plum stone; not ready; three flashes
COSTUMES: home = purple hoodie; office = work shirt and lanyard; prison = grey jumpsuit "417"
LINT-OK: <rule>: <reason>          (optional, one per kept warning)
```
`COSTUMES` lists Kirito's outfit for every place he appears, `place = outfit` separated by `;` (user, 2026-12-16: his clothes follow the place). `MOTIFS` lists short phrases separated by `;`. The lint checks that each phrase appears at least 3 times: plant, middle, payoff.

## Chunks
```
## Chunk 3 — The diagnosis (2:30–3:40)
QUESTION: What is this doing to his body?
```
Every chunk starts with `QUESTION:`, the question it opens. It must be answered by the end of the chunk.

## Beats, one per line
| Marker | Meaning |
|---|---|
| `NARRATOR: text` | one or more short sentences; each sentence becomes its own picture |
| `DIALOGUE (Name): text` | 12 words or fewer |
| `ACTION (3 s): what happens, camera. SFX: sounds` | a visible beat **with a duration and an SFX** |
| `SILENT SCENE (12 s): the action, shot by shot. SFX/MUSIC: …` | no narration; it must be followed by a NARRATOR line that explains it |
| `HOLD (2 s): image, music` | a pause on an emotion or a gag landing |
| `CARD: "ON-SCREEN TEXT"` | captions, counters, tags; the exact text in quotes |
| `FACT: claim, in one line | https://source` | it goes right after the NARRATOR line that says the fact. A verified source is mandatory |

## TTS sheets (ai33)
- **Narrator:** one box per chunk (`n1`…`n12`).
- **Characters:** one box per character, with all their lines in story order separated by `...`. Put the chunk numbers in the box title.
- **File names must match:** `n1.wav`… and `kirito.wav`, `mom.wav`…
- **ai33 rules:**
  - no exclamation marks;
  - numbers written as lowercase words ("four hundred and twelve");
  - 3–6 tags per film from `[laughter] [sigh] [whispering] [sniff] [gasp]`.
- **Lint:** `python3 scripts/script_lint.py --tts tts.md`.

## Shot table (YAML, for the animation pipeline)
One entry per narrator sentence, dialogue line, action, silent-scene shot and hold:
```yaml
- id: c3_s04
  line: "The doctor reads the sheet twice."      # or null for silent shots
  dur: 2.0                                        # seconds; filled from TTS later
  set: clinic_room
  size: medium            # extreme_wide | wide | medium | close | extreme_close | insert
  camera: push_in         # static | push_in | pull_out | pan | track | tilt | crane | handheld
  light: cool window left, warm lamp right
  cast:
    - who: doctor
      do: [read_paper, look_up]       # verbs from the engine library; new verbs get flagged
      face: worried
    - who: kirito
      do: [sit, fidget]
      face: blank
  fx: []                  # ring | sparkles | pop_text | glow | slowmo | flash
  text: null              # on-screen text
  sfx: [paper_rustle, clock_tick]
  music: tension_low
```
**Rules:**
- every person in frame has a `do`;
- every verb or noun the narrator says is visible in that shot or the next one.
