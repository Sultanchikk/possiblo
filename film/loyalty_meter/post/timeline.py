# Build the audio timeline of every chunk of loyalty_meter from script.md + lines/timing.json (no shot tables for this film).
# Speech runs back to back with 0.35 s air; SILENT SCENE and HOLD add their full length, an ACTION between two speech beats adds
# half its length (the narration usually covers actions). Output:
#   post/timeline.json                      {chunk: {dur, segs: [[t0, file, s0, s1, line, speaker, text]], beats: [[t0, t1, line, kind, text]]}}
#   proto/web3d/scenes/data/lm_tl.js        const LM_TL = {...}  (for //#include in the scenes)
import json, re, os
ROOT = '/home/user/possiblo'; F = f'{ROOT}/film/loyalty_meter'
T = json.load(open(f'{F}/lines/timing.json'))
lines = open(f'{F}/script.md').read().split('\n')
chunks = {}; cur = None
for ln in lines:
    m = re.match(r'^## Chunk (\d+)', ln)
    if m: cur = int(m[1]); chunks[cur] = [ln]; continue
    if cur: chunks[cur].append(ln)
OUT = {}
for c, body in chunks.items():
    sents = [t for t in T if t['chunk'] == c]
    t = 0.3; segs = []; beats = []; si = 0
    for li, ln in enumerate(body):
        kind = ln.split(':')[0].split(' (')[0].strip() if ':' in ln else ''
        dur = re.search(r'\((\d+(?:\.\d+)?) s\)', ln); dur = float(dur[1]) if dur else 0
        if kind in ('NARRATOR', 'DIALOGUE'):
            b0 = t
            while si < len(sents) and sents[si]['line'] == li:
                s = sents[si]; L = s['end'] - s['start']
                segs.append([round(t, 3), s['file'], s['start'], s['end'], li, s['speaker'], s['text']]); t += L + 0.35; si += 1
            beats.append([round(b0, 3), round(t - 0.35, 3), li, kind, ln[:120]])
        elif kind in ('SILENT SCENE', 'HOLD'):
            beats.append([round(t, 3), round(t + dur, 3), li, kind, ln[:160]]); t += dur + 0.2
        elif kind == 'ACTION':
            nxt = next((x for x in body[li + 1:] if x.strip()), '')
            add = dur * 0.5 if not nxt.startswith('NARRATOR') else 0.0
            beats.append([round(t, 3), round(t + max(add, 0.01), 3), li, kind, ln[:160]]); t += add
        elif kind == 'CARD':
            beats.append([round(t, 3), round(t, 3), li, kind, ln[:120]])
    OUT[c] = {'dur': round(t + 0.6, 2), 'segs': segs, 'beats': beats}
json.dump(OUT, open(f'{F}/post/timeline.json', 'w'), indent=1)
os.makedirs(f'{ROOT}/proto/web3d/scenes/data', exist_ok=True)
open(f'{ROOT}/proto/web3d/scenes/data/lm_tl.js', 'w').write('const LM_TL = ' + json.dumps(OUT) + ';\n')
for c in OUT: print(c, OUT[c]['dur'], len(OUT[c]['segs']))
