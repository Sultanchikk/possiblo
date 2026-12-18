# Requests from bx-sound

## tools/voicecheck.py counts hits in pauses as masking (lead: please decide)
`voicecheck.py` joins speech across pauses shorter than 0.6 s and measures (mix - voice) over the whole joined segment.
In the absorb_touch mixes (2026-12-11) it flags 13 of ~300 lines in 10 chunks; on every one of them the voice is
19-22 dB over the background on the words themselves, and 88-99 % of the flagged background energy sits in the pauses
(e.g. c10 "Round two. [drum hit] Diamond."). Proposal: measure only the 50 ms windows where the voice sounds
(as `tools/mix_chunk.py` does), or join across pauses under 0.25 s. Until then the mixer keeps the hits in pauses.
