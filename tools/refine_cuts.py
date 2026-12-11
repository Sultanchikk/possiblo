#!/usr/bin/env python3
"""Move every sentence boundary in lines/timing.json to the quietest point between two sentences.

usage: python3 tools/refine_cuts.py film/<slug>

Why: the ElevenLabs character alignment ends a sentence about 0.08 s before the next one starts, but the
real breath gap is somewhere else, so a cut at `end` (or at end + a margin) leaves a few milliseconds of the
next word's first letter at the tail of the clip (user, 2026-12-11: "в конце я слышу на миллисекунду буквы").
This tool finds, for each pair of neighbouring sentences in the same file, the 10 ms window with the least
energy between them and puts both cuts there. The first sentence of a file starts at the quietest point just
before it, the last one ends at the quietest point after it. Cut exactly at start..end and add a short fade
(8–10 ms); never add a margin past `end`.
Run automatically at the end of tools/voice_gen.py; safe to re-run (it keeps the raw alignment in start_raw/end_raw).
"""
import sys, os, json, subprocess
import numpy as np

SR = 44100
HOP = int(0.005 * SR); WIN = int(0.010 * SR)

def pcm(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def quietest(x, a, b):
    """time (s) of the centre of the quietest 10 ms window between a and b seconds"""
    i0, i1 = max(0, int(a * SR)), min(len(x) - WIN, int(b * SR))
    if i1 <= i0: return (a + b) / 2
    best, bt = None, i0
    for i in range(i0, i1, HOP):
        e = float(np.mean(x[i:i + WIN] ** 2))
        if best is None or e < best: best, bt = e, i
    return (bt + WIN / 2) / SR

def gap_centre(x, a, b):
    """centre (s) of the longest quiet run between a and b seconds. A real pause between sentences is longer than
    the silent closure inside a word (the "t" in "sixty"), so the longest run under (quietest + 10 dB) is the pause.
    Picking the single quietest window instead cut into first syllables (user, 2026-12-11: "обрезал на первых слогах")."""
    i0, i1 = max(0, int(a * SR)), min(len(x) - WIN, int(b * SR))
    if i1 <= i0: return (a + b) / 2
    idx = list(range(i0, i1, HOP))
    db = [10 * np.log10(float(np.mean(x[i:i + WIN] ** 2)) + 1e-12) for i in idx]
    thr = min(db) + 10
    best, run = (0, 0, 0), None
    for k, d in enumerate(db + [1e9]):
        if d <= thr:
            run = k if run is None else run
        elif run is not None:
            if k - run > best[0]: best = (k - run, run, k - 1)
            run = None
    _, r0, r1 = best
    return (idx[r0] + idx[r1] + WIN) / 2 / SR

def main():
    fdir = sys.argv[1].rstrip('/'); p = f'{fdir}/lines/timing.json'
    t = json.load(open(p)); moved = []
    for k, s in enumerate(t):
        s.setdefault('start_raw', s['start']); s.setdefault('end_raw', s['end'])
    files = {}
    for s in t: files.setdefault(s['file'], []).append(s)
    for f, ss in files.items():
        ss.sort(key=lambda s: s['start_raw']); x = pcm(f'{fdir}/lines/{f}'); dur = len(x) / SR
        ss[0]['start'] = 0.0 if ss[0]['start_raw'] <= 0.05 else round(quietest(x, max(0, ss[0]['start_raw'] - 0.15), ss[0]['start_raw']), 3)   # a file that opens on speech starts at 0
        for s, nxt in zip(ss, ss[1:]):
            b = gap_centre(x, max(s['end_raw'] - 0.40, (s['start_raw'] + s['end_raw']) / 2),   # the alignment end is sometimes late by 0.1-0.3 s
                            max(nxt['start_raw'] + 0.20, s['end_raw'] + 0.10))
            s['end'] = nxt['start'] = round(b, 3)
        last = ss[-1]
        last['end'] = round(quietest(x, last['end_raw'], min(dur, last['end_raw'] + 0.35)), 3) if last['end_raw'] + 0.02 < dur else round(dur, 3)
        moved += [abs(s['end'] - s['end_raw']) for s in ss]
    json.dump(t, open(p, 'w'), indent=1)
    print(f'{p}: {len(t)} sentences; ends moved by {np.mean(moved) * 1000:.0f} ms on average, at most {max(moved) * 1000:.0f} ms')

if __name__ == '__main__': main()
