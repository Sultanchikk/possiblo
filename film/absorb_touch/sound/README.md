# Sound of this film

| File | What |
|---|---|
| `map.yml` | every `sfx` name in `shots/c01..c13.yml` (400 names) -> library files and/or procedural layers, gain, trims (format in its header) |
| `cNN_cues.yml` | optional, written by the chunk sessions: exact times for a shot's sfx, extra or dropped cues, music gain (format in `tools/mix_chunk.py`) |
| `voc/` | Lilia's two non-script vocal effects (`lilia_shout` "Kirito!", `lilia_counting_whisper`), ElevenLabs `eleven_v4`, her voice from `voices.yml` |
| `out/` | renders (git-ignored) |

- Mix one chunk: `python3 tools/mix_chunk.py film/absorb_touch NN [out.wav] [--stems DIR]` (about 15 s per chunk).
- Mix the film as one timeline (music runs on across chunks): `python3 tools/mix_film.py film/absorb_touch [out.wav] [--video-dir DIR]`.
- Music: the 25 cues are composed in code in `tools/sound_synth.py` (`MUSIC`); no third-party music. Audition one: `python3 tools/sound_synth.py music piano_sad 20 /tmp/x.wav`.
- Every mix reports LUFS (target -14), true peak (<= -1.5 dBTP), clipped samples, and the voice-over-background margin per line (rule >= 12 dB; check independently with `tools/voicecheck.py`).
- Freesound was unreachable from the cloud on 2026-12-11 (the proxy answered 403 on every API path), so nothing new was downloaded: names the library lacks are layered from it or synthesised (`tools/sound_synth.py` SFX). When Freesound works again, replace the weakest procedural ones first (dogs, crows, pigeons, duck, sneeze, TV cartoons, mother humming).
