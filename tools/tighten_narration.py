#!/usr/bin/env python3
"""Make the narrator run on: shrink the pauses inside the narrator files (user 2026-12-16: "a pause only where a line
starts or a silent scene; otherwise let him talk").

usage: python3 tools/tighten_narration.py film/<slug> [--max 0.15] [--min-silence 0.2] [--db -50]

Every silence longer than --min-silence inside lines/nNN.mp3 is cut down to --max seconds. The untouched files are
kept in lines/raw/ (never overwritten once there), and timing.json is remapped to the new times. The removed spans
(raw seconds) go to lines/cuts.json, so word times from nNN.align.json can be remapped too (tools/audio_sync.py). Pauses before a
dialogue line or a silent scene are added later at assembly (shot_table.py timing `gap`), so nothing is lost here.
Safe to rerun, and run it again after every re-voice: it always starts again from lines/raw/ and keeps fresh takes.
"""
import sys, os, json, glob, shutil, subprocess
import numpy as np

SR = 44100

def load(path):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']), np.float32)

def save(x, path):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                          '-c:a', 'libmp3lame', '-b:a', '128k', path], stdin=subprocess.PIPE)
    p.communicate(x.astype(np.float32).tobytes())

def tighten(x, keep, min_sil, db):
    """Return the new audio and a function old seconds -> new seconds."""
    hop = int(SR * 0.01)
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    quiet = 20 * np.log10(rms) < db
    cuts = []                                    # (start_s, end_s) of the removed middle part of each long silence
    i = 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            a, b = i * hop / SR, j * hop / SR
            if i > 0 and j < n and b - a > min_sil:  # inner silences only; leading and trailing silence stay
                mid = (a + b) / 2
                cuts.append((mid - keep / 2, mid - keep / 2 + (b - a - keep)))
            i = j
        else:
            i += 1
    parts, last = [], 0
    for a, b in cuts:
        parts.append(x[last:int(a * SR)]); last = int(b * SR)
    parts.append(x[last:])
    def remap(t):
        shift = 0.0
        for a, b in cuts:
            if t >= b: shift += b - a
            elif t > a: return a - shift
        return t - shift
    remap.cuts = [[round(a, 4), round(b, 4)] for a, b in cuts]
    return np.concatenate(parts), remap, sum(b - a for a, b in cuts), len(cuts)

def main():
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    fdir = a[0]
    opt = lambda k, d: float(a[a.index(k) + 1]) if k in a else d
    keep, min_sil, db = opt('--max', 0.15), opt('--min-silence', 0.2), opt('--db', -50)   # -40 dB ate quiet short words
    ldir = os.path.join(fdir, 'lines'); rdir = os.path.join(ldir, 'raw'); os.makedirs(rdir, exist_ok=True)
    tpath = os.path.join(ldir, 'timing.json'); traw = os.path.join(rdir, 'timing.json')
    cur = json.load(open(tpath, encoding='utf-8'))
    if not os.path.exists(traw): shutil.copy2(tpath, traw)
    old = json.load(open(traw, encoding='utf-8'))
    # After a re-voice, voice_gen rewrites timing.json for every file. A narrator file it re-voiced (its .align.json is
    # newer than the raw copy) is a new raw take: copy it to raw/ and keep its fresh timing. For the other narrator files
    # the fresh timing is wrong (measured on the tightened audio), so take theirs from raw/timing.json.
    fresh = set()
    for f in glob.glob(os.path.join(ldir, 'n[0-9][0-9].mp3')):
        name = os.path.basename(f); raw = os.path.join(rdir, name); al = f[:-4] + '.align.json'
        ral = os.path.join(rdir, os.path.basename(al))       # the alignment the raw copy was voiced with
        new_take = os.path.exists(al) and os.path.exists(ral) and open(al).read() != open(ral).read()
        if not os.path.exists(raw) or new_take:
            shutil.copy2(f, raw); fresh.add(name)
        if os.path.exists(al): shutil.copy2(al, ral)
    isn = lambda t: t['file'].startswith('n') and t['file'][1:3].isdigit()
    T = [t for t in cur if not isn(t) or t['file'] in fresh] + [t for t in old if isn(t) and t['file'] not in fresh]
    T.sort(key=lambda t: (t['chunk'], t['line'], t['start']))
    json.dump(T, open(traw, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    maps, total = {}, 0.0
    for f in sorted(glob.glob(os.path.join(ldir, 'n[0-9][0-9].mp3'))):
        name = os.path.basename(f); raw = os.path.join(rdir, name)
        x = load(raw)
        y, remap, cut, k = tighten(x, keep, min_sil, db)
        save(y, f); maps[name] = remap; total += cut
        print(f'{name}: {len(x) / SR:.1f} s -> {len(y) / SR:.1f} s ({k} pauses shortened)')
    for t in T:
        if t['file'] in maps:
            m = maps[t['file']]
            for k in ('start', 'end', 'start_raw', 'end_raw'):
                if k in t: t[k] = round(m(t[k]), 3)
    json.dump(T, open(tpath, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    # the cuts, so raw-time data (the .align.json word times) can be mapped to the tightened files exactly
    json.dump({n: m.cuts for n, m in maps.items()}, open(os.path.join(ldir, 'cuts.json'), 'w'), indent=0)
    print(f'narration {total:.1f} s shorter; timing.json remapped (originals in {rdir})')

if __name__ == '__main__':
    main()
