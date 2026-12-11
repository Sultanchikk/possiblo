# SFX library: Mariana Trench film

All files are CC0 or public domain (Wikimedia Commons). Each file's licence and source page are in `LICENSES.tsv`.
- `fetch_all.sh` downloads everything listed in `wanted.txt`. It is slow on purpose, because Wikimedia limits the request rate.
- `_rejected/` holds files that must not be used, for example real-tragedy recordings.

Rules from the script:
- The voice is always on top, and effects duck under it. The mix script is `engine3/post/hook_audio.py`.
- A big hit follows anticipation → impact → aftermath. Before the hit the sound drops to a single heartbeat, the hit is loud, then the rain or room tone returns.
- Underwater sounds are the dry sound with a 600 Hz low-pass, plus bubbles and the hum of the deep (`water/` + synth).

## Cue → category

| Chunk | Cues | Categories |
|---|---|---|
| 1 Hook | wind, rain on steel, foghorn, wave crash, steel groan, splash→muffled, creak + glass tick, metal crunch, heartbeat, boom, sonar ping, alarm, whoosh, water explosion, rushing air, rotor, metal squeal, crash, fire, rain | wind rain ship water metal glass heartbeat impact sonar alarm whoosh helicopter fire debris |
| 2 Parents | birds, sprinkler, spoon clink, zoom whir, air-con hum, paper, footsteps on glass, rain + keyboard, fan hum, car engine stops, door, heartbeat, two muffled cracks, glass breaks | nature house ui engine door gun glass heartbeat |
| 3 Fall | generator hum, footsteps on grating, chain drag, wind, splash→muffled roar, bubbles, heartbeat slowing/stops, chain clink, knife on iron ×3, water rush, gasp, dripping, lamp crackle, scrape, drone whine, clamp, motor strain, three thuds on stone, rope creak | house metal wind water heartbeat fire drone mech impact rock |
| 4 Ten years | splashes, rush, thuds, drums, kids' laughter, strained breath, heartbeat, metal groan, baby gurgle, snap/crack, rumble, toddler giggle in bubbles, jaw thud, creak, whale-like groan, deep boom, choir hit | water impact drum crowd heartbeat metal rock whale (choir and stings are synthesised music) |
| 5 Scout | drone whine, muffled shout, drum, splash, lamp crackle, bone drum, rope | drone crowd drum water fire |
| 6 8 km up | crack, heartbeat, boom, roaring water, whoosh, engines muffled, rain + hydraulics, electric buzz/crack, splashes, heavy thud on steel, rising tone | rock heartbeat impact water whoosh ship hydraulic electric |
| 7 Battle | net clatter, hydraulics + heavy steps, whoosh + clang, metal snap + hiss, hit, rifles cocking, gunfire, muffled pings, engines, whistle + deep ring, shark wash, men yelling, squid plop, chain clank/groan, metal tearing, propellers, rock crunch, gun click, metal bend, door hiss, fridge hum, ship creaking | metal hydraulic mech impact gun engine water crowd ship rock door house |
| 8 Ending | huge clang, click, soft ding, news chatter, gentle water, soft choir, wind | metal ui news water wind |

Not available as ready-made recordings, so they are built from layers:
- **Squid "plop":** water drip pitched down.
- **Knife on iron:** metal scrape, shortened.
- **Toddler giggle in bubbles:** a laugh plus bubbles under a low-pass.
- **Bone drums:** wooden percussion pitched down.
- **Choir and stings:** music, synthesised.

## Film "absorb_touch" (2026-12-11)
Cue -> file mapping for that film lives in `film/absorb_touch/sound/map.yml` (400 names, library files plus procedural layers from `tools/sound_synth.py`). No files were added to the library for it: Freesound refused the cloud session (403).
