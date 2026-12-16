#!/usr/bin/env python3
"""Check a voiced film: transcribe every clip back and compare it with the script; check timing.json.

usage: python3 tools/voice_check.py   (on the user's Mac: ~/whisper-env/bin/python -I tools/voice_check.py) film/<slug> [--max-wpm 175]
Needs faster-whisper; on the user's Mac it is installed in ~/whisper-env.

Reports, worst first:
- clips whose transcript misses or adds words (word accuracy below 90 %);
- sentences with zero or negative length, or out of order, in timing.json;
- narration faster than --max-wpm (the user wants a calm narrator; about 145 words per minute is the target).
Exit code 1 if any clip is below 80 % accuracy. Re-voice it with: python3 tools/voice_gen.py film/<slug> --only <id>
"""
import sys, os, re, json, glob, difflib
from faster_whisper import WhisperModel

fdir = sys.argv[1].rstrip('/'); ldir = f'{fdir}/lines'
maxwpm = float(sys.argv[sys.argv.index('--max-wpm') + 1]) if '--max-wpm' in sys.argv else 175
T = json.load(open(f'{ldir}/timing.json'))
want = {}
for t in T: want.setdefault(t['file'], []).append(t)
words = lambda s: re.findall(r"[a-z0-9']+", s.lower().replace('-', ' '))
NUM = {'5': 'five', '18': 'eighteen', '20': 'twenty', '40': 'forty'}
m = WhisperModel('small.en', device='cpu', compute_type='int8')
import subprocess, numpy as np
def pcm(path):   # decode with ffmpeg: avoids PyAV version clashes inside faster-whisper
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-']), np.float32)
rows, bad = [], 0
for f, ts in sorted(want.items()):
    segs, _ = m.transcribe(pcm(f'{ldir}/{f}'), vad_filter=False)
    got = [NUM.get(w, w) for w in words(' '.join(s.text for s in segs))]
    exp = words(' '.join(t['text'] for t in ts))
    acc = difflib.SequenceMatcher(None, exp, got).ratio()
    spoken = sum(t['end'] - t['start'] for t in ts); wpm = len(exp) / max(spoken, 0.1) * 60
    rows.append((acc, f, wpm, ' '.join(got)[:90]))
    if acc < 0.8: bad += 1
probs = []
for a, b in zip(T, T[1:]):
    if a['file'] == b['file'] and b['start'] < a['end'] - 0.05: probs.append(f"overlap in {a['file']}: '{a['text'][:30]}' / '{b['text'][:30]}'")
for t in T:
    if t['end'] - t['start'] <= 0.05: probs.append(f"zero length: {t['file']} '{t['text'][:40]}'")
print('accuracy  wpm   clip')
for acc, f, wpm, got in sorted(rows):
    flag = '  <-- re-voice' if acc < 0.8 else ('  <-- check' if acc < 0.9 else '')
    fast = '  FAST' if re.match(r'n\d+\.mp3', f) and wpm > maxwpm else ''
    if flag or fast or acc < 0.95: print(f'{acc:6.0%}  {wpm:4.0f}  {f:18}{flag}{fast}  heard: {got}')
print(f'\n{len(rows)} clips; {sum(r[0] >= 0.95 for r in rows)} at 95 %+; {bad} below 80 %')
narr = [r for r in rows if re.match(r'n\d+\.mp3', r[1])]
if narr: print(f'narrator pace: {sum(r[2] for r in narr) / len(narr):.0f} words per minute while speaking, gaps excluded. '
          'After tools/tighten_narration.py the narrator runs on (pauses inside his files cut to about 0.15 s; air only where the speaker changes)')
for p in probs: print('TIMING', p)
sys.exit(1 if bad else 0)
