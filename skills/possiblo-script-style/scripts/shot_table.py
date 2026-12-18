#!/usr/bin/env python3
"""Shot table tools.

  python3 shot_table.py skeleton script.md out_dir        one skeleton YAML per chunk (c01.yml …), in story order
  python3 shot_table.py timing table_dir lines/timing.json [--gap 0.2]   real durations from the voice, reference pace
  python3 shot_table.py merge table_dir [--target 6]   join short narrator shots (after timing; then timing again)
                                                       NOT for films from a shot-by-shot breakdown (user 2026-12-15): it folds designed shots
  python3 shot_table.py lint script.md table_dir [--library path/to/library.yml] [--only 1,2,3]

The skeleton has one entry per spoken sentence, dialogue line, ACTION, SILENT SCENE and HOLD, with its estimated duration.
It also carries `src` (the script text the shot must show) for whoever designs the shots.
A designer fills set, size, camera, light, cast, fx, text, sfx and music. They may merge a spoken sentence into the ACTION
shot that pictures it: move the text into that shot's `lines` list and delete the spoken entry. They may also split a
SILENT SCENE into several shots with `part: 2…` ids. Order must be kept.

Lint checks:
- every spoken sentence of the script appears exactly once, in order;
- required fields are present, and every person in frame has a `do`;
- size and camera names are valid;
- verbs, faces, sets, characters and fx missing from the library are reported as NEW (a build list), not as errors
  (without a library file, given by --library or a library.yml above the script, the library checks are skipped);
- chunk durations stay close to the script estimate.
"""
import re, sys, os, glob, json
import yaml
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import script_lint as L

def beats(script):
    text = open(script, encoding='utf-8').read()
    chunks = re.split(r'(?m)^## Chunk ', text)[1:]
    out = []
    for ch in chunks:
        num = int(re.match(r'\d+', ch)[0]); items = []
        for l in ch.split('\n'):
            m = re.match(r'^(NARRATOR|DIALOGUE \(([^,)]+)[^)]*\)|ACTION(?: \(([\d.]+) ?s\))?|SILENT SCENE(?: \(([\d.]+) ?s\))?|HOLD(?: \(([\d.]+) ?s\))?|CARD)[^:]*:\s*(.*)$', l)
            if not m: continue
            kind, body = m[1].split(' (')[0], m[6].strip()
            if kind == 'NARRATOR':
                for s in L.sentences(body): items.append(dict(kind='narrator', line=s, dur=round(L.wc(s) / L.WPM * 60 + 0.4, 1)))
            elif kind == 'DIALOGUE':
                items.append(dict(kind='dialogue', who=m[2].strip(), line=body, dur=round(L.wc(body) / L.WPM * 60 + 0.4, 1)))
            elif kind == 'ACTION': items.append(dict(kind='action', src=body, dur=float(m[3] or 2)))
            elif kind == 'SILENT SCENE': items.append(dict(kind='silent', src=body, dur=float(m[4] or 5)))
            elif kind == 'HOLD': items.append(dict(kind='hold', src=body, dur=float(m[5] or 1.5)))
            elif kind == 'CARD': items.append(dict(kind='card', text=body.strip('"“” ')))
        out.append((num, items))
    return out

def skeleton(script, outdir):
    os.makedirs(outdir, exist_ok=True)
    for num, items in beats(script):
        shots, k = [], 0
        for it in items:
            if it['kind'] == 'card':                      # cards ride on the previous shot
                if shots: shots[-1]['text'] = it['text']
                continue
            k += 1; sh = {'id': f'c{num:02d}_s{k:03d}', 'kind': it['kind']}
            if 'line' in it: sh['lines'] = [(f"{it['who']}: " if it['kind'] == 'dialogue' else '') + it['line']]
            else: sh['lines'] = []
            if 'src' in it: sh['src'] = it['src']
            sh.update(dur=it['dur'], set=None, size=None, camera=None, light=None, cast=[], fx=[], text=None, sfx=[], music=None)
            shots.append(sh)
        p = f'{outdir}/c{num:02d}.yml'
        with open(p, 'w', encoding='utf-8') as f: yaml.safe_dump(shots, f, sort_keys=False, allow_unicode=True, width=140)
        print(p, len(shots), 'shots')

def lint(script, tdir, libpath, only=None):
    lib = yaml.safe_load(open(libpath, encoding='utf-8')) if libpath and os.path.exists(libpath) else None
    if lib is None: print('no library file: size, camera and NEW asset checks skipped')
    lib = lib or {}
    VERBS = set(lib.get('verbs') or []); SETS = set(lib.get('sets') or []); CHARS = set(lib.get('characters') or []); FX = set(lib.get('fx') or [])
    FACES = set(sum((lib.get('faces') or {}).values(), [])); SIZES = set(lib.get('sizes') or []); CAMS = set(lib.get('cameras') or [])
    errs, new = [], {}
    def NEW(kind, name, where):
        if lib: new.setdefault((kind, name), []).append(where)
    script_beats = dict(beats(script)); total = 0.0
    for num, items in script_beats.items():
        if only and num not in only: continue
        p = f'{tdir}/c{num:02d}.yml'
        if not os.path.exists(p): errs.append(f'{p}: missing'); continue
        shots = yaml.safe_load(open(p, encoding='utf-8')) or []
        want = [((it['who'] + ': ') if it['kind'] == 'dialogue' else '') + it['line'] for it in items if 'line' in it]
        got = [l for s in shots for l in (s.get('lines') or [])]
        norm = lambda x: re.sub(r'\W+', ' ', x).strip().lower()
        if [norm(x) for x in got] != [norm(x) for x in want]:
            gi = next((i for i, (a, b) in enumerate(zip(got, want)) if norm(a) != norm(b)), min(len(got), len(want)))
            errs.append(f'{p}: spoken lines differ from the script at line {gi + 1}: got "{(got[gi:gi + 1] or ["<end>"])[0][:60]}" want "{(want[gi:gi + 1] or ["<end>"])[0][:60]}"')
        est = sum(it.get('dur', 0) for it in items); d = sum(float(s.get('dur') or 0) for s in shots); total += d
        if est and not any(x.get('audio') for x in shots) and not 0.75 * est <= d <= 1.35 * est: errs.append(f'{p}: shots sum to {d:.0f} s, script estimate {est:.0f} s')
        for s in shots:
            w = f"{s.get('id')}"
            for k in ('id', 'dur', 'set', 'size', 'camera', 'light'):
                if s.get(k) in (None, ''): errs.append(f'{w}: {k} is empty')
            if SIZES and s.get('size') and s['size'] not in SIZES: errs.append(f"{w}: size '{s['size']}' not in {sorted(SIZES)}")
            for c in re.split(r'\s*(?:->|→|\+)\s*', str(s.get('camera') or '')):
                if CAMS and c and c not in CAMS: errs.append(f"{w}: camera '{c}' not in {sorted(CAMS)}")
            if s.get('set') and s['set'] not in SETS: NEW('set', s['set'], w)
            if not s.get('cast') and s.get('size') != 'insert' and s.get('kind') != 'card': pass
            for c in s.get('cast') or []:
                who = c.get('who')
                if not who: errs.append(f'{w}: cast entry without who'); continue
                base = re.sub(r'_(kid|old|young|\d+)$', '', str(who))
                if base not in CHARS: NEW('character', base, w)
                if not c.get('do'): errs.append(f'{w}: {who} has no do (every person in frame acts)')
                for v in c.get('do') or []:
                    vb = str(v).split(':')[0]
                    if vb not in VERBS: NEW('verb', vb, w)
                for f in re.split(r'[ ,/+]+', str(c.get('face') or '')):
                    if f and f not in FACES: NEW('face', f, w)
            for f in s.get('fx') or []:
                if str(f).split(':')[0] not in FX: NEW('fx', str(f).split(':')[0], w)
    for e in errs: print('ERROR', e)
    if new:
        print('\nNEW (to build before animation; how often, first use):')
        for (kind, name), ws in sorted(new.items(), key=lambda kv: (kv[0][0], -len(kv[1]))):
            print(f'  {kind:9} {name:24} ×{len(ws):<3} first {ws[0]}')
    print(f'\ntotal {int(total // 60)}:{int(total % 60):02d}; {len(errs)} errors; {len(new)} new assets')
    return 1 if errs else 0

def timing(tdir, tpath, gap=0.2, prelap=2.0, action=0.7, silent=0.6):
    """Set every shot's dur from the real voice, paced like the reference (about 180 spoken words per film minute):
    - the narrator runs on without pauses (user 2026-12-16): no air between two narrator sentences (run
      tools/tighten_narration.py first, which shrinks the pauses inside the narrator files); `gap` seconds of air only
      where the speaker changes (a dialogue line starts or ends);
    - ACTION shots without lines do not stop the voice: the next narrator line starts under them (up to `prelap` s;
      a shot's own `prelap:` key overrides it, e.g. 0.5 when the line must land on that shot's picture);
    - DIALOGUE starts on its own shot (lip sync); SILENT, HOLD and CARD shots stop the voice;
    - a spoken shot lasts until its last sentence ends + gap (at least 1.5 s, or its planned dur for an action shot);
    - planned durs of ACTION shots are scaled by `action`, of SILENT and HOLD shots by `silent` (the reference keeps
      wordless time short). Measured on the reference: median shot 2.0-2.2 s, mean 2.8 s, 7 % over 6 s.
    Each shot gets `t0` and `audio: [{file, start, end, at}]`; `at` is seconds from the shot's start and may be negative
    (the line began under the previous shot). The first run saves the designer's dur as `dur_plan`, so reruns are stable."""
    T = json.load(open(tpath, encoding='utf-8')); norm = lambda x: re.sub(r'\W+', ' ', x).strip().lower()
    byc = {}
    for t in T: byc.setdefault(t['chunk'], []).append(t)
    run_on = {id(a) for a, b in zip(T, T[1:]) if a['speaker'] == b['speaker'] == 'narrator' and a['file'] == b['file']}
    total = words = 0.0
    for p in sorted(glob.glob(f'{tdir}/c[0-9][0-9].yml')):
        num = int(re.search(r'c(\d+)\.yml', p)[1]); shots = yaml.safe_load(open(p, encoding='utf-8')); q = list(byc.get(num, []))
        t = v = 0.0
        for sh in shots:
            sh.setdefault('dur_plan', float(sh.get('dur') or 0)); kind = sh.get('kind')
            plan = round(float(sh['dur_plan']) * (action if kind == 'action' else silent if kind in ('silent', 'hold') else 1), 2)
            sent = []
            for l in sh.get('lines') or []:
                cands = [norm(l), norm(re.sub(r'^[^:]{1,30}:\s*', '', l))]
                hit = None
                for k0 in range(min(4, len(q))):            # a shot line may span several voiced sentences
                    acc = ''
                    for k1 in range(k0, min(k0 + 8, len(q))):
                        acc = (acc + ' ' + norm(q[k1]['text'])).strip()
                        if acc in cands: hit = (k0, k1); break
                        if not any(c.startswith(acc) for c in cands): break
                    if hit: break
                if not hit: print(f"WARN {sh['id']}: no audio for '{l[:50]}'"); continue
                sent += q[hit[0]:hit[1] + 1]; del q[hit[0]:hit[1] + 1]
            sh.pop('audio', None); sh['t0'] = round(t, 2)
            if sent:
                s0 = max(v, t) if kind == 'dialogue' else max(v, t - float(sh.get('prelap', prelap)))   # per-shot `prelap:` overrides
                aud, x = [], s0
                for z in sent:
                    aud.append(dict(file=z['file'], start=z['start'], end=z['end'], at=round(x - t, 2)))
                    x += z['end'] - z['start'] + (0 if id(z) in run_on else gap); words += len(z['text'].split())
                end = max(x, t + (plan if kind not in ('narrator', 'dialogue') else 1.5))
                sh['audio'] = aud; sh['dur'] = round(end - t, 2); t = round(t + sh['dur'], 2); v = x
            else:
                sh['dur'] = plan; t = round(t + plan, 2)
                if kind != 'action': v = max(v, t)       # silent scenes, holds and cards stop the voice
        if q: print(f'WARN chunk {num}: {len(q)} voiced sentences not placed, first: {q[0]["text"][:50]}')
        with open(p, 'w', encoding='utf-8') as f: yaml.safe_dump(shots, f, sort_keys=False, allow_unicode=True, width=140)
        total += t; print(f'c{num:02d}: {len(shots)} shots, {int(t // 60)}:{t % 60:04.1f}')
    print(f'film: {int(total // 60)}:{total % 60:04.1f}; {words / (total / 60):.0f} spoken words per film minute (reference: about 180)')

def merge(tdir, target=6.0):
    """Join runs of short narrator shots: a narrator shot on the same set as the narrator shot before it is folded into
    that shot while the earlier one carries under `target` s of voice. Needs `audio` from a timing run; run timing again
    after. The kept shot gets the later lines, cast and fx, and a note `then (<id>, <size>, <camera>): <note>`."""
    vo = lambda sh: sum(a['end'] - a['start'] for a in sh.get('audio') or [])
    for p in sorted(glob.glob(f'{tdir}/c[0-9][0-9].yml')):
        shots = yaml.safe_load(open(p, encoding='utf-8')); out = []
        for sh in shots:
            pr = out[-1] if out else None
            if pr and sh.get('kind') == pr.get('kind') == 'narrator' and sh.get('set') == pr.get('set') and vo(pr) < target:
                pr['lines'] = (pr.get('lines') or []) + (sh.get('lines') or []); pr['audio'] = (pr.get('audio') or []) + (sh.get('audio') or [])
                who = {c.get('who') for c in pr.get('cast') or []}
                pr['cast'] = (pr.get('cast') or []) + [c for c in sh.get('cast') or [] if c.get('who') not in who]
                for k in ('fx', 'sfx'):
                    if sh.get(k): pr[k] = (pr.get(k) or []) + [x for x in sh[k] if x not in (pr.get(k) or [])]
                pr['note'] = (pr.get('note') or '') + f" | then ({sh['id']}, {sh.get('size')}, {sh.get('camera')}): {sh.get('note') or ''}"
                pr['dur_plan'] = float(pr.get('dur_plan', pr.get('dur', 0))) + float(sh.get('dur_plan', sh.get('dur', 0)))
                pr.setdefault('merged', []).append(sh['id'])
            else: out.append(sh)
        with open(p, 'w', encoding='utf-8') as f: yaml.safe_dump(out, f, sort_keys=False, allow_unicode=True, width=140)
        print(f'{os.path.basename(p)}: {len(shots)} -> {len(out)} shots')

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) >= 3 and a[0] == 'skeleton': skeleton(a[1], a[2])
    elif len(a) >= 2 and a[0] == 'merge':
        merge(a[1], float(a[a.index('--target') + 1]) if '--target' in a else 6.0)
    elif len(a) >= 3 and a[0] == 'timing':
        timing(a[1], a[2], float(a[a.index('--gap') + 1]) if '--gap' in a else 0.2)
    elif len(a) >= 3 and a[0] == 'lint':
        lp = a[a.index('--library') + 1] if '--library' in a else None
        d = os.path.dirname(os.path.abspath(a[1]))
        while lp is None and d != '/':                     # find library.yml above the script (optional)
            if os.path.exists(os.path.join(d, 'library.yml')): lp = os.path.join(d, 'library.yml')
            d = os.path.dirname(d)
        only = set(int(x) for x in a[a.index('--only') + 1].split(',')) if '--only' in a else None
        sys.exit(lint(a[1], a[2], lp, only))
    else: print(__doc__); sys.exit(2)
