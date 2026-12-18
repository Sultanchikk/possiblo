#!/usr/bin/env python3
"""Build the audio-sync data for one chunk: words, sentences and per-speaker loudness on the chunk's timeline.

usage: python3 tools/audio_sync.py film/<slug> <chunk> [--out engines/descent/studio/scenes/data/sync_<slug>_cNN.js]

Reads (all made earlier in the pipeline):
  film/<slug>/shots/cNN.yml      shots with t0 and audio [{file, start, end, at}] (shot_table.py timing)
  film/<slug>/lines/timing.json  sentences per clip (voice_gen.py, tighten_narration.py)
  film/<slug>/lines/*.align.json the TTS character alignment of every clip (word times)
  film/<slug>/lines/cuts.json    pauses removed from the narrator files (tighten_narration.py), to map raw word times
Writes an ES module a studio scene imports with `import {SYNC_<SLUG>_CNN} from './data/sync_<slug>_cNN.js'`. It exports
`SYNC_<SLUG>_CNN` with this schema (seconds on the chunk timeline, t = 0 at the chunk's first frame):
  { version: 1, film, chunk, fps: 30, duration,
    shots:     [{ id, t0, t1, kind, set, cast: [{ who, face }] }],   // face = the shot table's 'eyes, brows, mouth' words
    sentences: [{ speaker, text, start, end, shot }],
    words:     [{ word, start, end, speaker, sentence, p? }],  // word = the spoken token, punctuation stripped; p = trailing punctuation
    rms:       { <speaker>: [0..99 per frame] } }               // loudness per 1/30 s, 0 = silent, 99 = this clip's peak
The scene drives cuts, word cues and lip-sync (face uniform `talk`) from it.
"""
import sys, os, re, json, subprocess, math
import numpy as np
import yaml

FPS = 30
SR = 16000

def load(path):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']), np.float32)

def speaker_of(file):
    n = os.path.basename(file)[:-4]
    return 'narrator' if re.fullmatch(r'n\d\d', n) else re.sub(r'_\d+$', '', n)

def words_of(al):
    """Word tokens with start and end in clip seconds, from a character alignment."""
    ch, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    out, cur = [], None
    for c, a, b in zip(ch, st, en):
        if c.isspace():
            if cur: out.append(cur); cur = None
            continue
        if cur is None: cur = [c, a, b]
        else: cur[0] += c; cur[2] = b
    if cur: out.append(cur)
    res = []
    for w, a, b in out:
        clean = re.sub(r"^[^\w']+|[^\w']+$", '', w)
        if clean: res.append((clean, a, b, re.sub(r"^.*[\w']", '', w)))
    return res

def remapper(cuts):
    """raw seconds -> tightened seconds, given the removed spans [a, b] (raw seconds)."""
    def m(t):
        shift = 0.0
        for a, b in cuts:
            if t >= b: shift += b - a
            elif t > a: return a - shift
        return t - shift
    return m

def main():
    a = sys.argv[1:]
    if len(a) < 2: sys.exit(__doc__)
    fdir, n = a[0].rstrip('/'), int(a[1])
    slug = os.path.basename(fdir)
    root = os.path.dirname(os.path.dirname(os.path.abspath(fdir)))
    out = a[a.index('--out') + 1] if '--out' in a else os.path.join(root, 'engines', 'descent', 'studio', 'scenes', 'data', f'sync_{slug}_c{n:02d}.js')
    shots = yaml.safe_load(open(f'{fdir}/shots/c{n:02d}.yml', encoding='utf-8'))
    if not any(s.get('audio') for s in shots): sys.exit('no audio in the shot table: run shot_table.py timing first')
    T = [t for t in json.load(open(f'{fdir}/lines/timing.json', encoding='utf-8')) if t['chunk'] == n]
    cutp = f'{fdir}/lines/cuts.json'
    cuts = json.load(open(cutp)) if os.path.exists(cutp) else {}
    duration = round(max(float(s['t0']) + float(s['dur']) for s in shots), 3)
    nfr = int(math.ceil(duration * FPS)) + 1
    W, S, rms, clip_words, clip_audio = [], [], {}, {}, {}
    for s in shots:
        for seg in s.get('audio') or []:
            f = seg['file']; spk = speaker_of(f)
            base = float(s['t0']) + float(seg['at']) - float(seg['start'])      # chunk time = base + clip time
            if f not in clip_words:
                al = json.load(open(f'{fdir}/lines/{f[:-4]}.align.json'))
                m = remapper(cuts.get(f, []))
                clip_words[f] = [(w, m(x), m(y), p) for w, x, y, p in words_of(al)]
                x = load(f'{fdir}/lines/{f}'); hop = SR // FPS
                k = len(x) // hop
                r = np.sqrt(np.mean(x[:k * hop].reshape(k, hop) ** 2, axis=1) + 1e-12)
                db = 20 * np.log10(r); top = np.percentile(db, 97)
                clip_audio[f] = np.clip((db - (top - 36)) / 36, 0, 1)          # 0 below peak-36 dB, 1 at the peak
            s0, s1 = float(seg['start']), float(seg['end'])
            for t in T:
                if t['file'] == f and t['start'] >= s0 - 0.02 and t['start'] < s1 - 0.01:
                    S.append(dict(speaker=spk, text=t['text'], start=round(base + t['start'], 3), end=round(base + min(t['end'], s1), 3), shot=s['id']))
            for w, x, y, p in clip_words[f]:
                if x >= s0 - 0.03 and x < s1 - 0.01:
                    W.append(dict(word=w, start=round(base + x, 3), end=round(base + min(y, s1), 3), speaker=spk, **({'p': p} if p else {})))
            env = rms.setdefault(spk, np.zeros(nfr))
            e = clip_audio[f]; i0, i1 = int(s0 * FPS), min(len(e), int(math.ceil(s1 * FPS)))
            for i in range(i0, i1):
                j = int(round((base + i / FPS) * FPS))
                if 0 <= j < nfr: env[j] = max(env[j], e[i])
    S.sort(key=lambda x: x['start']); W.sort(key=lambda x: x['start'])
    for w in W:                                    # sentence index of each word
        w['sentence'] = max((i for i, s in enumerate(S) if s['speaker'] == w['speaker'] and s['start'] - 0.05 <= w['start'] < s['end'] + 0.05), default=-1)
    data = dict(version=1, film=slug, chunk=n, fps=FPS, duration=duration,
                shots=[dict(id=s['id'], t0=round(float(s['t0']), 3), t1=round(float(s['t0']) + float(s['dur']), 3), kind=s.get('kind'), set=s.get('set'),
                           cast=[dict(who=m.get('who'), face=m.get('face')) for m in s.get('cast') or [] if m.get('face')]) for s in shots],
                sentences=S, words=W, rms={k: [int(round(v * 99)) for v in e] for k, e in rms.items()})
    os.makedirs(os.path.dirname(out), exist_ok=True)
    name = f'SYNC_{slug.upper()}_C{n:02d}'
    with open(out, 'w', encoding='utf-8') as f:
        f.write(f'// generated by tools/audio_sync.py {fdir} {n}; do not edit\nexport const {name} = ')
        json.dump(data, f, separators=(',', ':'), ensure_ascii=False); f.write(';\n')
    print(f'{out}: {name}, {duration:.1f} s, {len(data["shots"])} shots, {len(S)} sentences, {len(W)} words, speakers {sorted(rms)}')

if __name__ == '__main__':
    main()
